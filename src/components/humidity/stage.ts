// ABOUTME: Runs a WebGL2 canvas with sizing, visibility, theme, reduced-motion and context-loss handling.
// ABOUTME: Provides an instanced rounded-shape batch and a shader compiler shared by the humidity scenes.

/** Scenes draw in a fixed 160×90 space with y pointing down. */
export const WIDTH = 160;
export const HEIGHT = 90;

export type Color = [number, number, number];
export type Palette = { paper: Color; ink: Color; rule: Color; wash: Color; dark: boolean };
export type Painter = (dt: number, palette: Palette) => void;

export function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
	const program = gl.createProgram();
	for (const [type, source] of [
		[gl.VERTEX_SHADER, vertex],
		[gl.FRAGMENT_SHADER, fragment],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) throw new Error('Could not create a shader');
		gl.shaderSource(shader, `#version 300 es\nprecision highp float;\n${source}`);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
			throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader compilation failed');
		}
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
		throw new Error(gl.getProgramInfoLog(program) ?? 'Program linking failed');
	}
	return program;
}

const FLOATS = 10;

export class ShapeBatch {
	private data = new Float32Array(FLOATS * 1024);
	private count = 0;
	private program: WebGLProgram;
	private vao: WebGLVertexArrayObject;
	private buffer: WebGLBuffer;

	constructor(private gl: WebGL2RenderingContext) {
		this.program = createProgram(
			gl,
			`layout(location=0) in vec4 box; layout(location=1) in vec4 color; layout(location=2) in vec2 edge;
			out vec2 p; flat out vec2 h; flat out vec4 c; flat out vec2 e;
			void main() {
				vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
				float pad = edge.y + .5;
				p = q * (box.zw + pad); h = box.zw; c = color; e = edge;
				gl_Position = vec4((box.xy + p) / vec2(${WIDTH / 2}., -${HEIGHT / 2}.) + vec2(-1., 1.), 0., 1.);
			}`,
			`in vec2 p; flat in vec2 h; flat in vec4 c; flat in vec2 e; out vec4 o;
			void main() {
				vec2 d = abs(p) - h + e.x;
				float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - e.x;
				float w = max(e.y, fwidth(s));
				float a = c.a * (1. - smoothstep(-w, w, s));
				o = vec4(c.rgb * a, a);
			}`,
		);
		this.vao = gl.createVertexArray();
		this.buffer = gl.createBuffer();
		gl.bindVertexArray(this.vao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		[4, 4, 2].reduce((offset, size, index) => {
			gl.enableVertexAttribArray(index);
			gl.vertexAttribPointer(index, size, gl.FLOAT, false, FLOATS * 4, offset * 4);
			gl.vertexAttribDivisor(index, 1);
			return offset + size;
		}, 0);
	}

	/** Adds a rounded box from its top-left corner. */
	rect(x: number, y: number, w: number, h: number, color: Color, alpha = 1, radius = 0, soft = 0) {
		this.push(x + w / 2, y + h / 2, w / 2, h / 2, color, alpha, radius, soft);
	}

	dot(x: number, y: number, r: number, color: Color, alpha = 1, soft = 0) {
		this.push(x, y, r, r, color, alpha, r, soft);
	}

	private push(
		x: number, y: number, hx: number, hy: number,
		color: Color, alpha: number, radius: number, soft: number,
	) {
		if (hx <= 0 || hy <= 0) return;
		if ((this.count + 1) * FLOATS > this.data.length) {
			const larger = new Float32Array(this.data.length * 2);
			larger.set(this.data);
			this.data = larger;
		}
		this.data.set(
			[x, y, hx, hy, ...color, alpha, Math.min(radius, hx, hy), soft],
			this.count++ * FLOATS,
		);
	}

	flush() {
		const { gl } = this;
		gl.useProgram(this.program);
		gl.bindVertexArray(this.vao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		gl.bufferData(gl.ARRAY_BUFFER, this.data.subarray(0, this.count * FLOATS), gl.DYNAMIC_DRAW);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.count);
		this.count = 0;
	}
}

function readPalette(element: Element): Palette {
	const style = getComputedStyle(element);
	const read = (name: string): Color => {
		const hex = style.getPropertyValue(name).trim();
		return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Color;
	};
	return {
		paper: read('--paper'),
		ink: read('--ink'),
		rule: read('--rule'),
		wash: read('--wash'),
		dark: document.documentElement.dataset.theme === 'dark',
	};
}

const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Starts the canvas. `create` runs again after a lost context is restored.
 * Returns null when WebGL2 is unavailable, so callers can show their text fallback.
 */
export function startStage(
	canvas: HTMLCanvasElement,
	create: (gl: WebGL2RenderingContext) => Painter,
) {
	const context = canvas.getContext('webgl2', { alpha: false, antialias: false });
	if (!context) return null;
	const gl = context;

	let paint: Painter | null = create(gl);
	let palette = readPalette(canvas);
	let playing = !motionQuery.matches;
	let visible = false;
	let last = 0;
	let request = 0;

	const draw = (dt: number) => {
		if (!paint) return;
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.clearColor(...palette.paper, 1);
		gl.clear(gl.COLOR_BUFFER_BIT);
		paint(dt, palette);
	};
	const loop = (time: number) => {
		draw(Math.min((time - last) / 1000, 0.05));
		last = time;
		request = requestAnimationFrame(loop);
	};
	/** While paused, jump ahead so a changed setting still shows its settled result. */
	const settle = () => {
		if (!visible || playing) return;
		for (let i = 0; i < 240; i++) paint?.(0.05, palette);
		draw(0);
	};
	const update = () => {
		cancelAnimationFrame(request);
		if (!visible || !paint) return;
		if (playing) {
			last = performance.now();
			request = requestAnimationFrame(loop);
		} else {
			draw(0);
		}
	};

	new ResizeObserver(() => {
		const scale = Math.min(devicePixelRatio, 2);
		canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
		canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
		if (visible) draw(0);
	}).observe(canvas);
	let settledOnce = false;
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		update();
		if (visible && !playing && !settledOnce) settle();
		settledOnce ||= visible;
	}).observe(canvas);
	new MutationObserver(() => {
		palette = readPalette(canvas);
		if (visible) draw(0);
	}).observe(document.documentElement, { attributeFilter: ['data-theme'] });
	canvas.addEventListener('webglcontextlost', (event) => {
		event.preventDefault();
		paint = null;
		cancelAnimationFrame(request);
	});
	canvas.addEventListener('webglcontextrestored', () => {
		paint = create(gl);
		update();
		settle();
	});

	return {
		settle,
		get playing() {
			return playing;
		},
		toggle() {
			playing = !playing;
			update();
		},
	};
}

const COLD: Color = [0.2, 0.5, 0.86];
const MILD: Color = [0.45, 0.72, 0.62];
const HOT: Color = [0.93, 0.5, 0.22];

export const mix = (a: Color, b: Color, t: number) =>
	a.map((value, i) => value + (b[i] - value) * Math.min(1, Math.max(0, t))) as Color;

/** Blue at 10℃ or below, green around 21℃, orange at 32℃ or above. */
export function temperatureColor(celsius: number): Color {
	return celsius < 21 ? mix(COLD, MILD, (celsius - 10) / 11) : mix(MILD, HOT, (celsius - 21) / 11);
}

export const WATER: Color = [0.13, 0.46, 0.85];
export const vapourColor = (palette: Palette): Color =>
	palette.dark ? [0.82, 0.93, 1] : [0.1, 0.36, 0.56];
