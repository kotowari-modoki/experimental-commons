// ABOUTME: Draws the three humidity scenes: a closed box of air, an indoor unit, and a winter window.
// ABOUTME: Reads simulation state each frame and contains no humidity calculations of its own.
import {
	HEIGHT,
	ShapeBatch,
	WATER,
	WIDTH,
	createProgram,
	mix,
	temperatureColor,
	vapourColor,
	type Painter,
} from './stage';

export type BoxState = { temperature: number; vapour: number; liquid: number; capacity: number };
export type UnitState = {
	/** Temperatures of intake, cooled and outlet air. */
	temperatures: [number, number, number];
	intakeWater: number;
	/** Share of vapour removed at the coil, 0 to 1. */
	removed: number;
	reheat: boolean;
	/** Relative airflow; 0 when the unit is stopped. */
	speed: number;
};
export type WindowState = { fog: number };

const PARTICLES_PER_GRAM = 8;
const MAX_GRAMS = 40;

export function boxScene(gl: WebGL2RenderingContext, state: BoxState): Painter {
	const shapes = new ShapeBatch(gl);
	const box = { x: 8, y: 6, w: 100, h: 78 };
	const bar = { x: 126, y: 6, w: 20, h: 78 };
	const floor = box.y + box.h;
	const particles = Array.from({ length: MAX_GRAMS * PARTICLES_PER_GRAM }, () => {
		const angle = Math.random() * Math.PI * 2;
		return {
			x: box.x + 2 + Math.random() * (box.w - 4),
			y: box.y + 2 + Math.random() * (box.h - 4),
			dx: Math.cos(angle),
			dy: Math.sin(angle),
			fall: 0,
			wet: false,
		};
	});
	let level = 0;
	let shown = { vapour: state.vapour, liquid: state.liquid, capacity: state.capacity };

	return (dt, palette) => {
		const ease = 1 - Math.exp(-dt * 5);
		shown = {
			vapour: shown.vapour + (state.vapour - shown.vapour) * ease,
			liquid: shown.liquid + (state.liquid - shown.liquid) * ease,
			capacity: shown.capacity + (state.capacity - shown.capacity) * ease,
		};
		const vapourCount = Math.round(state.vapour * PARTICLES_PER_GRAM);
		const total = Math.round((state.vapour + state.liquid) * PARTICLES_PER_GRAM);
		const speed = 7 + Math.max(0, state.temperature) * 0.45;
		const air = temperatureColor(state.temperature);
		level += (state.liquid * 0.5 - level) * (1 - Math.exp(-dt * 1.5));
		const surface = floor - level;

		shapes.rect(box.x, box.y, box.w, box.h, mix(palette.paper, air, 0.28), 1, 2);
		shapes.rect(box.x, surface, box.w, level, WATER, 0.75, 1);
		const color = vapourColor(palette);
		for (let i = 0; i < total; i++) {
			const p = particles[i];
			if (i < vapourCount) {
				if (p.wet) {
					// Evaporate from the surface back into the air.
					p.wet = false;
					p.y = surface - 1;
					p.dy = -Math.abs(p.dy);
				}
				p.x += p.dx * speed * dt;
				p.y += p.dy * speed * dt;
				if (p.x < box.x + 2 || p.x > box.x + box.w - 2) p.dx = -p.dx;
				if (p.y < box.y + 2) p.dy = Math.abs(p.dy);
				if (p.y > surface - 1.5) p.dy = -Math.abs(p.dy);
				p.x = Math.min(box.x + box.w - 2, Math.max(box.x + 2, p.x));
				p.y = Math.min(surface - 1.5, Math.max(box.y + 2, p.y));
				shapes.dot(p.x, p.y, 0.75, color, 0.9);
			} else {
				if (!p.wet) {
					p.wet = true;
					p.fall = 0;
				}
				if (p.y < surface) {
					p.fall += 60 * dt;
					p.y += p.fall * dt;
					shapes.dot(p.x, p.y, 1.3, WATER);
				}
			}
		}

		// The gauge: outline height is the capacity, fill is the vapour actually present.
		const scale = bar.h / MAX_GRAMS;
		const bottom = bar.y + bar.h;
		const cup = Math.min(bar.h, shown.capacity * scale);
		shapes.rect(bar.x - 1, bottom - cup - 1, bar.w + 2, cup + 2, palette.ink, 1, 1.5);
		shapes.rect(bar.x, bottom - cup, bar.w, cup, palette.paper, 1, 1);
		shapes.rect(bar.x, bottom - shown.vapour * scale, bar.w, shown.vapour * scale, color, 0.75, 1);
		const spilled = shown.liquid * scale;
		shapes.rect(bar.x + bar.w + 4, bottom - spilled, 5, spilled, WATER, 1, 1);
		shapes.flush();
	};
}

export function unitScene(gl: WebGL2RenderingContext, state: UnitState): Painter {
	const shapes = new ShapeBatch(gl);
	const top = 22;
	const bottom = 66;
	const coil = 56;
	const heater = 104;
	const parcels = Array.from({ length: 170 }, () => ({
		x: Math.random() * WIDTH,
		y: top + 3 + Math.random() * (bottom - top - 6),
	}));
	const vapour = Array.from({ length: 200 }, (_, i) => ({
		x: Math.random() * WIDTH,
		y: top + 2 + Math.random() * (bottom - top - 4),
		rank: (i * 0.618034) % 1,
		lost: false,
	}));
	const drops: { x: number; y: number; v: number }[] = [];
	const clinging = Array.from({ length: 26 }, (_, i) => ({
		x: coil + (i % 4) * 3.4 - 1,
		y: top + 3 + Math.random() * (bottom - top - 5),
		size: Math.random(),
	}));
	let ripple = 0;

	const temperatureAt = (x: number) => {
		const [intake, cooled, outlet] = state.temperatures;
		const ramp = (from: number, to: number) => Math.min(1, Math.max(0, (x - from) / (to - from)));
		return intake + (cooled - intake) * ramp(coil - 2, coil + 14) + (outlet - cooled) * ramp(heater - 2, heater + 14);
	};

	return (dt, palette) => {
		const speed = state.speed * 34;
		shapes.rect(0, top, WIDTH, bottom - top, mix(palette.paper, palette.wash, 0.6));
		for (const p of parcels) {
			p.x = (p.x + speed * dt) % WIDTH;
			shapes.dot(p.x, p.y, 5, temperatureColor(temperatureAt(p.x)), 0.3, 3);
		}
		shapes.rect(0, top - 2, WIDTH, 2, palette.ink);
		shapes.rect(0, bottom, coil - 6, 2, palette.ink);
		shapes.rect(coil + 18, bottom, WIDTH - coil - 18, 2, palette.ink);

		const cold = temperatureColor(8);
		for (let i = 0; i < 5; i++) shapes.rect(coil + i * 3.4 - 1.2, top, 1.3, bottom - top, cold, 1, 0.4);
		const hot = temperatureColor(34);
		if (state.reheat) {
			for (let i = 0; i < 5; i++) shapes.rect(heater + i * 3.4 - 1.2, top, 1.3, bottom - top, hot, 1, 0.4);
		}

		const active = state.speed > 0 && state.removed > 0.01;
		for (const p of vapour) {
			if (p.rank * 25 > state.intakeWater) continue;
			const before = p.x;
			p.x += speed * dt;
			if (p.x >= WIDTH) {
				p.x -= WIDTH;
				p.lost = false;
			}
			if (before < coil + 6 && p.x >= coil + 6) {
				// Uses a changing threshold so removal matches the computed share on average.
				p.lost = Math.random() < state.removed;
				if (p.lost && drops.length < 80) drops.push({ x: p.x + Math.random() * 6 - 3, y: p.y, v: 0 });
			}
			if (!p.lost) shapes.dot(p.x, p.y, 0.8, vapourColor(palette), 0.95);
		}
		if (active) {
			for (const c of clinging) {
				c.size += dt * 0.35 * state.speed;
				if (c.size > 1) c.size = 0.2;
				shapes.dot(c.x, c.y, 0.5 + c.size * 0.7, WATER);
			}
		}

		// Drain tray below the coil.
		for (let i = drops.length - 1; i >= 0; i--) {
			const drop = drops[i];
			drop.v += 70 * dt;
			drop.y += drop.v * dt;
			if (drop.y > 81) {
				drops.splice(i, 1);
				ripple = 1;
			} else {
				shapes.dot(drop.x, drop.y, 1.1, WATER);
			}
		}
		ripple *= Math.exp(-dt * 4);
		shapes.rect(coil - 9, 74, 30, 12, palette.ink, 1, 2);
		shapes.rect(coil - 8, 72, 28, 13, palette.paper, 1, 1.5);
		if (active) shapes.rect(coil - 8, 81 - ripple * 0.6, 28, 4 + ripple * 0.6, WATER, 0.85, 1);
		shapes.flush();
	};
}

const WINDOW_SHADER = `
in vec2 uv; out vec4 o;
uniform float fog, time, aspect, night; uniform vec3 frame;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
vec3 outside(vec2 p, float blur) {
	vec3 sky = mix(mix(vec3(.78, .87, .93), vec3(.45, .64, .8), p.y), mix(vec3(.2, .28, .42), vec3(.05, .09, .18), p.y), night);
	float e = .004 + blur * .05;
	float hill = .34 + .09 * sin(p.x * 3.1 + .5) + .03 * sin(p.x * 9.);
	sky = mix(sky, mix(vec3(.55, .66, .73), vec3(.1, .16, .26), night), smoothstep(e, -e, p.y - hill));
	for (int i = 0; i < 4; i++) {
		float k = float(i);
		vec2 c = vec2(.25 + k * .42 + .1 * sin(k * 5.), .17 + .02 * k);
		vec2 q = abs(p - c - vec2(0, .05)) - vec2(.09, .07);
		sky = mix(sky, mix(vec3(.36, .42, .48), vec3(.04, .06, .11), night), smoothstep(e, -e, max(q.x, q.y)));
		vec2 w = abs(p - c - vec2(.03, .05)) - vec2(.02, .025);
		sky = mix(sky, vec3(1., .8, .42), smoothstep(e, -e, max(w.x, w.y)) * (.5 + .5 * night));
	}
	sky = mix(sky, mix(vec3(.95, .97, .98), vec3(.42, .5, .62), night), smoothstep(e, -e, p.y - .17 - .015 * sin(p.x * 5.)));
	for (int i = 0; i < 3; i++) {
		float s = 14. + float(i) * 9.;
		vec2 q = p * s + vec2(sin(time * .4 + float(i)) * .7, time * (1.6 - float(i) * .3));
		vec2 id = floor(q);
		float d = length(fract(q) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .6);
		sky += step(.72, hash(id + 3.)) * smoothstep(.12, .03, d) * .55 * max(0., 1. - blur * 4.);
	}
	return sky;
}
/* Returns lens offset in xy and coverage in z. */
vec3 drops(vec2 p, float scale, float amount, float slide) {
	vec2 q = p * scale; q.y *= .8;
	float column = floor(q.x);
	q.y += slide * time * (.05 + .12 * hash(vec2(column, 1.)));
	vec2 id = floor(q), f = fract(q) - .5;
	float r = hash(id + 11.);
	if (r > amount) return vec3(0);
	vec2 d = f - (vec2(hash(id + 2.), hash(id + 5.)) - .5) * .5;
	float size = .12 + .2 * hash(id + 9.) * (.5 + .5 * amount);
	return vec3(d / size, smoothstep(size, size * .75, length(d)));
}
void main() {
	vec2 p = vec2(uv.x * aspect, uv.y);
	vec2 wall = min(uv, 1. - uv) * vec2(aspect, 1.);
	float border = min(wall.x, wall.y);
	float mullion = abs(uv.x - .5) * aspect;
	if (border < .045 || mullion < .022) {
		float light = border < .045 ? smoothstep(.0, .045, border) : smoothstep(.022, .0, mullion);
		o = vec4(frame * (.86 + .14 * light), 1); return;
	}
	/* Glass is colder near the frame and sill, so mist gathers there first. */
	float edge = smoothstep(.55, .0, min(border - .045, uv.y * .6)) ;
	float mist = smoothstep(0., .5, fog * (.75 + edge * .7) - .28 * noise(p * 6.) * (1. - fog)) * step(.001, fog);
	vec3 a = drops(p, 34., fog * .9, 0.), b = drops(p + 3.7, 15., fog * .65 - .08, 1.), c = drops(p + 8.1, 8., fog * .5 - .2, 2.);
	vec3 lens = c.z > .01 ? c : b.z > .01 ? b : a;
	vec3 color = outside(p, mist * .8);
	color = mix(color, mix(vec3(.88, .92, .94), vec3(.5, .58, .66), night), mist * .62);
	vec3 seen = outside(vec2(p.x - lens.x * .12, clamp(.42 - lens.y * .3, 0., 1.)), .1);
	seen *= .82 + .3 * smoothstep(-1., 1., lens.y);
	seen += .5 * smoothstep(.35, .1, length(lens.xy - vec2(-.35, .4)));
	o = vec4(mix(color, seen, lens.z * .92), 1);
}`;

export function windowScene(gl: WebGL2RenderingContext, state: WindowState): Painter {
	const program = createProgram(
		gl,
		`out vec2 uv; void main() { uv = vec2(gl_VertexID & 1, gl_VertexID >> 1); gl_Position = vec4(uv * 2. - 1., 0, 1); }`,
		WINDOW_SHADER,
	);
	const vao = gl.createVertexArray();
	const uniform = (name: string) => gl.getUniformLocation(program, name);
	const locations = {
		fog: uniform('fog'),
		time: uniform('time'),
		aspect: uniform('aspect'),
		night: uniform('night'),
		frame: uniform('frame'),
	};
	let fog = 0;
	let time = 0;

	return (dt, palette) => {
		time += dt;
		fog += (state.fog - fog) * (1 - Math.exp(-dt * 1.2));
		if (fog < 0.004 && state.fog === 0) fog = 0;
		gl.useProgram(program);
		gl.bindVertexArray(vao);
		gl.disable(gl.BLEND);
		gl.uniform1f(locations.fog, fog);
		gl.uniform1f(locations.time, time);
		gl.uniform1f(locations.aspect, WIDTH / HEIGHT);
		gl.uniform1f(locations.night, palette.dark ? 1 : 0);
		gl.uniform3fv(locations.frame, palette.dark ? [0.36, 0.33, 0.3] : [0.72, 0.6, 0.46]);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	};
}
