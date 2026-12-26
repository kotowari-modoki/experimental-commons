// ABOUTME: Models moist air, condensation on surfaces, and simplified air-conditioner dehumidification.
// ABOUTME: Keeps the humidity simulators' physics pure so results can be tested without a browser.

const KELVIN = 273.15;
const ATMOSPHERE_HPA = 1013.25;

/** Saturation vapour pressure over water in hPa (WMO CIMO Guide 2008). @param {number} celsius */
export function saturationPressure(celsius) {
	return 6.112 * Math.exp((17.62 * celsius) / (243.12 + celsius));
}

/** Water vapour density in g/m³. @param {number} pressure hPa @param {number} celsius */
export function vapourDensity(pressure, celsius) {
	return (216.7 * pressure) / (KELVIN + celsius);
}

/** @param {number} density g/m³ @param {number} celsius */
export function pressureFromDensity(density, celsius) {
	return (density * (KELVIN + celsius)) / 216.7;
}

/** Most water vapour 1 m³ can hold at this temperature, in g/m³. @param {number} celsius */
export function capacity(celsius) {
	return vapourDensity(saturationPressure(celsius), celsius);
}

/** @param {number} pressure hPa */
export function dewPoint(pressure) {
	const ratio = Math.log(pressure / 6.112);
	return (243.12 * ratio) / (17.62 - ratio);
}

/** Splits the water in a closed 1 m³ box into vapour and liquid. @param {number} celsius @param {number} water g */
export function closedBox(celsius, water) {
	const max = capacity(celsius);
	const vapour = Math.min(water, max);
	return { capacity: max, vapour, liquid: water - vapour, humidity: (vapour / max) * 100 };
}

/** Temperature at which a closed 1 m³ box starts to condense. @param {number} water g */
export function condensationTemperature(water) {
	let low = -40;
	let high = 60;
	for (let i = 0; i < 40; i++) {
		const middle = (low + high) / 2;
		if (capacity(middle) < water) low = middle;
		else high = middle;
	}
	return (low + high) / 2;
}

/** Humidity ratio in g per kg of dry air. @param {number} pressure hPa */
export function humidityRatio(pressure) {
	return (622 * pressure) / (ATMOSPHERE_HPA - pressure);
}

/** @param {number} ratio g/kg */
export function pressureFromRatio(ratio) {
	return (ATMOSPHERE_HPA * ratio) / (622 + ratio);
}

/** @param {number} celsius @param {number} ratio g/kg */
export function relativeHumidity(celsius, ratio) {
	return (pressureFromRatio(ratio) / saturationPressure(celsius)) * 100;
}

/** @param {number} celsius @param {number} humidity percent */
export function ratioFromHumidity(celsius, humidity) {
	return humidityRatio((saturationPressure(celsius) * humidity) / 100);
}

/**
 * Representative thermal transmittance in W/(m²K). These are model assumptions, not product values.
 * @type {Record<string, { label: string; u: number }>}
 */
export const GLAZING = {
	single: { label: '一枚ガラス', u: 6.0 },
	double: { label: '複層ガラス', u: 2.9 },
	lowE: { label: 'Low-E複層', u: 1.6 },
};
const INDOOR_SURFACE_RESISTANCE = 0.11;

/** @param {number} indoor @param {number} outdoor @param {number} u W/(m²K) */
export function surfaceTemperature(indoor, outdoor, u) {
	return indoor - u * INDOOR_SURFACE_RESISTANCE * (indoor - outdoor);
}

/**
 * @typedef {'cooling' | 'weak' | 'reheat'} Mode
 * @typedef {{ temperature: number; humidity: number }} Air
 */

/** @type {Record<Mode, { label: string; airflow: number; coil: number; reheat: boolean; power: string }>} */
export const MODES = {
	cooling: { label: '冷房', airflow: 600, coil: 11, reheat: false, power: '中' },
	weak: { label: '弱冷房除湿', airflow: 180, coil: 11, reheat: false, power: '小' },
	reheat: { label: '再熱除湿', airflow: 300, coil: 11, reheat: true, power: '大' },
};
export const COOLING_SETPOINT = 26;
export const TARGET_HUMIDITY = 50;
const COIL_BYPASS = 0.15;

/**
 * Follows air through the indoor unit: intake, after the cold coil, and at the outlet.
 * @param {Mode} mode @param {number} temperature @param {number} ratio g/kg
 */
export function treatAir(mode, temperature, ratio) {
	const { coil, reheat } = MODES[mode];
	const coilTemperature = Math.min(coil, temperature);
	const mix = (/** @type {number} */ air, /** @type {number} */ surface) =>
		air * COIL_BYPASS + surface * (1 - COIL_BYPASS);
	const cooled = {
		temperature: mix(temperature, coilTemperature),
		ratio: mix(ratio, Math.min(ratio, humidityRatio(saturationPressure(coilTemperature)))),
	};
	return {
		intake: { temperature, ratio },
		cooled,
		outlet: { temperature: reheat ? temperature : cooled.temperature, ratio: cooled.ratio },
	};
}

const clamp01 = (/** @type {number} */ value) => Math.min(1, Math.max(0, value));

/**
 * How hard the unit runs, from 0 to 1. Cooling watches temperature; dehumidifying watches humidity.
 * @param {Mode} mode @param {number} temperature @param {number} ratio
 */
export function runningLevel(mode, temperature, ratio) {
	if (mode === 'cooling') return clamp01(temperature - COOLING_SETPOINT);
	return clamp01((relativeHumidity(temperature, ratio) - TARGET_HUMIDITY) / 5);
}

/**
 * Runs a 40 m³ room for the given time with simple heat and moisture balances.
 * @param {Mode} mode @param {Air} start @param {Air} outdoor @param {number} [minutes]
 */
export function simulateRoom(mode, start, outdoor, minutes = 60) {
	const airMass = 40 * 1.2;
	const heatCapacity = airMass * 1005 * 5; // Furniture and walls slow the change (assumed 5×).
	const heatLeak = 60; // W/K
	const heatGain = 200; // W, people and appliances
	const moistureGain = 80; // g/h, about two people
	const ventilation = airMass * 0.5; // kg/h
	const outdoorRatio = ratioFromHumidity(outdoor.temperature, outdoor.humidity);
	const step = 10; // seconds

	let temperature = start.temperature;
	let ratio = ratioFromHumidity(start.temperature, start.humidity);
	let water = 0;
	for (let time = 0; time < minutes * 60; time += step) {
		const flow = MODES[mode].airflow * 1.2 * runningLevel(mode, temperature, ratio); // kg/h
		const { outlet } = treatAir(mode, temperature, ratio);
		const removed = (flow * (ratio - outlet.ratio) * step) / 3600;
		const heat =
			heatLeak * (outdoor.temperature - temperature) +
			heatGain +
			(flow / 3600) * 1005 * (outlet.temperature - temperature);
		water += removed;
		ratio +=
			(((ventilation * (outdoorRatio - ratio) + moistureGain) * step) / 3600 - removed) / airMass;
		temperature += (heat * step) / heatCapacity;
	}
	return { temperature, humidity: relativeHumidity(temperature, ratio), water };
}
