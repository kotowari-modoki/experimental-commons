// ABOUTME: Connects each humidity simulator's controls to the shared model, text results and WebGL2 scene.
// ABOUTME: Text results are updated independently of the canvas so they remain usable without WebGL2.
import {
	COOLING_SETPOINT,
	GLAZING,
	MODES,
	TARGET_HUMIDITY,
	closedBox,
	condensationTemperature,
	dewPoint,
	pressureFromDensity,
	ratioFromHumidity,
	runningLevel,
	saturationPressure,
	simulateRoom,
	surfaceTemperature,
	treatAir,
	vapourDensity,
	type Mode,
} from '../../lib/humidity.js';
import { boxScene, unitScene, windowScene } from './scenes';
import { startStage, type Painter } from './stage';

type Create = (gl: WebGL2RenderingContext) => Painter;

const format = (value: number, digits = 0) => {
	const text = value.toFixed(digits);
	return (Number(text) === 0 ? (0).toFixed(digits) : text).replace('-', '−');
};
const degrees = (value: number, digits = 0) => `${format(value, digits)}℃`;

const OUTDOOR = {
	summer: { temperature: 33, humidity: 65, room: [30, 70] },
	rainy: { temperature: 22, humidity: 85, room: [24, 75] },
} as const;

class HumiditySimulator extends HTMLElement {
	private started = false;

	connectedCallback() {
		if (this.started) return;
		this.started = true;
		const setup = { basics: this.basics, aircon: this.aircon, winter: this.winter }[
			this.dataset.scene as 'basics' | 'aircon' | 'winter'
		];
		const { create, update } = setup.call(this);
		update();
		this.start(create, update);
	}

	private input(name: string) {
		return this.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
	}
	private value(name: string) {
		return this.input(name).valueAsNumber;
	}
	private checked(name: string) {
		return this.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)!.value;
	}
	private out(name: string, text: string) {
		const element = this.querySelector(`[data-out="${name}"]`)!;
		if (element.textContent !== text) element.textContent = text;
	}

	private start(create: Create, update: () => void) {
		const canvas = this.querySelector('canvas')!;
		let stage: ReturnType<typeof startStage> = null;
		try {
			stage = startStage(canvas, create);
		} catch (error) {
			console.error('Humidity simulator could not draw', error);
		}
		const toggle = this.querySelector<HTMLButtonElement>('[data-toggle]')!;
		if (stage) {
			const running = stage;
			const label = () => {
				toggle.textContent = running.playing ? '動きを止める' : '動かす';
			};
			toggle.hidden = false;
			toggle.addEventListener('click', () => {
				running.toggle();
				label();
			});
			label();
		} else {
			canvas.hidden = true;
			canvas.style.display = 'none';
			this.querySelector<HTMLElement>('.fallback')!.hidden = false;
		}
		const refresh = () => {
			update();
			stage?.settle();
		};
		this.addEventListener('input', refresh);
		this.addEventListener('simulator-change', refresh);
	}

	private changed() {
		this.dispatchEvent(new Event('simulator-change'));
	}

	private basics() {
		const state = { temperature: 0, vapour: 0, liquid: 0, capacity: 0 };
		for (const button of this.querySelectorAll<HTMLButtonElement>('[data-set]')) {
			button.addEventListener('click', () => {
				const [temperature, water] = button.dataset.set!.split(',');
				this.input('temperature').value = temperature;
				this.input('water').value = water;
				this.changed();
			});
		}
		const update = () => {
			const temperature = this.value('temperature');
			const water = this.value('water');
			const box = closedBox(temperature, water);
			Object.assign(state, box, { temperature });
			this.out('temperature', degrees(temperature));
			this.out('water', `${format(water, 1)} g`);
			this.out('humidity', `${format(box.humidity)}%`);
			this.out('capacity', `${format(box.capacity, 1)} g`);
			this.out('vapour', `${format(box.vapour, 1)} g`);
			this.out('liquid', `${format(box.liquid, 1)} g`);
			const limit = condensationTemperature(water);
			this.out(
				'summary',
				box.liquid > 0.05
					? `${degrees(temperature)}の空気に入れる水蒸気は${format(box.capacity, 1)}gまで。入りきらない${format(box.liquid, 1)}gが水滴になりました。湿度は100%です。`
					: `入れる量${format(box.capacity, 1)}gのうち${format(box.vapour, 1)}gが入っているので、湿度は${format(box.humidity)}%。水の量が同じまま約${degrees(limit)}より冷えると、水滴ができます。`,
			);
		};
		return { create: (gl: WebGL2RenderingContext) => boxScene(gl, state), update };
	}

	private aircon() {
		const state = {
			temperatures: [0, 0, 0] as [number, number, number],
			intakeWater: 0,
			removed: 0,
			reheat: false,
			speed: 0,
		};
		const season = () => OUTDOOR[this.checked('season') as keyof typeof OUTDOOR];
		for (const input of this.querySelectorAll('input[name="season"]')) {
			// Runs before the host's input listener, so results use the new season's room.
			input.addEventListener('input', () => {
				const [temperature, humidity] = season().room;
				this.input('temperature').value = String(temperature);
				this.input('humidity').value = String(humidity);
			});
		}
		const update = () => {
			const mode = this.checked('mode') as Mode;
			const start = { temperature: this.value('temperature'), humidity: this.value('humidity') };
			const ratio = ratioFromHumidity(start.temperature, start.humidity);
			const { intake, cooled, outlet } = treatAir(mode, start.temperature, ratio);
			const running = runningLevel(mode, start.temperature, ratio) > 0;
			Object.assign(state, {
				temperatures: running
					? [intake.temperature, cooled.temperature, outlet.temperature]
					: [intake.temperature, intake.temperature, intake.temperature],
				intakeWater: ratio,
				removed: running ? 1 - cooled.ratio / ratio : 0,
				reheat: MODES[mode].reheat,
				speed: running ? 0.45 + (0.55 * MODES[mode].airflow) / MODES.cooling.airflow : 0,
			});
			this.out('temperature', degrees(start.temperature));
			this.out('humidity', `${format(start.humidity)}%`);
			const describe = (air: { temperature: number; ratio: number }) =>
				`${degrees(air.temperature)}\n水蒸気 ${format(air.ratio, 1)}g/kg`;
			this.out('intake', describe(intake));
			this.out('cooled', running ? describe(cooled) : '停止中');
			this.out('outletLabel', MODES[mode].reheat ? '温め直して戻す' : '冷たいまま戻す');
			this.out('outlet', running ? describe(outlet) : '停止中');

			for (const key of Object.keys(MODES) as Mode[]) {
				const row = this.querySelector(`tr[data-mode="${key}"]`)!;
				const room = simulateRoom(key, start, season());
				const cells = row.querySelectorAll('td');
				cells[0].textContent = degrees(room.temperature, 1);
				cells[1].textContent = `${format(room.humidity)}%`;
				cells[2].textContent = `${Math.round(room.water / 10) * 10} mL`;
				if (key === mode) row.setAttribute('aria-current', 'true');
				else row.removeAttribute('aria-current');
			}
			const removes = running && intake.ratio - cooled.ratio > 0.05;
			this.out(
				'summary',
				!running
					? mode === 'cooling'
						? `室温がもう設定の${COOLING_SETPOINT}℃以下なので、冷房は休んでいます。冷やさないので、水も取れません。`
						: `湿度がもう目標の${TARGET_HUMIDITY}%以下なので、除湿は休んでいます。`
					: !removes
						? '熱交換器の温度が露点より高いので、空気は冷えても水は取れません。'
						: {
								cooling: '強い風でたくさんの空気を冷やします。水も取れますが、目的は温度なので、設定温度に届くと弱まります。',
								weak: '少ない風でゆっくり冷やして水を取ります。冷えた空気がそのまま戻るので、部屋を冷やす力が残ります。',
								reheat: '冷やして水を取ったあと、元の温度まで温め直して戻します。部屋を冷やさずに湿度だけを下げます。',
							}[mode],
			);
		};
		return { create: (gl: WebGL2RenderingContext) => unitScene(gl, state), update };
	}

	private winter() {
		const state = { fog: 0 };
		const initial = { indoor: 20, humidity: 60, outdoor: 0 };
		const outdoorHumidity = 60;
		// Vapour pressure is the real state: heating the room changes humidity, not the water in the air.
		let pressure = saturationPressure(initial.indoor) * (initial.humidity / 100);

		this.input('humidity').addEventListener('input', () => {
			pressure = saturationPressure(this.value('indoor')) * (this.value('humidity') / 100);
		});
		for (const button of this.querySelectorAll<HTMLButtonElement>('[data-action]')) {
			button.addEventListener('click', () => {
				const indoor = this.value('indoor');
				const step = pressureFromDensity(2, indoor);
				const outside = (saturationPressure(this.value('outdoor')) * outdoorHumidity) / 100;
				switch (button.dataset.action) {
					case 'add':
						pressure += step;
						break;
					case 'dry':
						// Stops at 30% so repeated presses do not suggest over-drying the room.
						pressure = Math.min(pressure, Math.max(pressure - step, saturationPressure(indoor) * 0.3));
						break;
					case 'vent':
						pressure = (pressure + outside) / 2;
						break;
					default:
						for (const [name, value] of Object.entries(initial)) this.input(name).value = String(value);
						pressure = saturationPressure(initial.indoor) * (initial.humidity / 100);
				}
				this.changed();
			});
		}
		const update = () => {
			const indoor = this.value('indoor');
			const outdoor = this.value('outdoor');
			pressure = Math.min(pressure, saturationPressure(indoor) * 0.95);
			const humidity = (pressure / saturationPressure(indoor)) * 100;
			this.input('humidity').value = String(Math.round(humidity));
			const surface = surfaceTemperature(indoor, outdoor, GLAZING[this.checked('glass')].u);
			const dew = dewPoint(pressure);
			const gap = dew - surface;
			state.fog = gap > 0 ? Math.min(1, 0.3 + gap / 10) : 0;

			this.out('indoor', degrees(indoor));
			this.out('outdoor', degrees(outdoor));
			this.out('humidity', `${format(humidity)}%`);
			this.out('surface', degrees(surface, 1));
			this.out('dew', degrees(dew, 1));
			this.out('vapour', `${format(vapourDensity(pressure, indoor), 1)} g/m³`);
			this.out('surfaceHumidity', `${format(Math.min(100, (pressure / saturationPressure(surface)) * 100))}%`);
			for (const [name, value] of [['surface', surface], ['dew', dew]] as const) {
				const position = Math.min(100, Math.max(0, ((value + 10) / 30) * 100));
				this.querySelector<HTMLElement>(`[data-mark="${name}"]`)!.style.left = `${position}%`;
			}
			this.out(
				'summary',
				gap > 0
					? `窓の表面が露点より${degrees(gap, 1)}低いので、結露します。${surface < 0 ? '表面が0℃を下回っているため、霜や氷になることもあります。' : '水蒸気を減らして露点を下げるか、窓を冷えにくくすると止まります。'}`
					: `窓の表面が露点より${degrees(-gap, 1)}高いので、結露しません。${-gap < 2 ? 'ただし余裕は小さく、窓枠や家具の裏など、もっと冷たい場所では結露するかもしれません。' : ''}`,
			);
		};
		return { create: (gl: WebGL2RenderingContext) => windowScene(gl, state), update };
	}
}

customElements.define('humidity-simulator', HumiditySimulator);
