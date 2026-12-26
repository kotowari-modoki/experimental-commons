// ABOUTME: Checks the moist-air model used by the humidity simulators against known reference values.
// ABOUTME: Protects the qualitative differences between cooling, weak-cooling and reheat dehumidification.
import test from 'node:test';
import assert from 'node:assert/strict';

import {
	GLAZING,
	capacity,
	closedBox,
	condensationTemperature,
	dewPoint,
	humidityRatio,
	pressureFromRatio,
	saturationPressure,
	simulateRoom,
	surfaceTemperature,
	treatAir,
	ratioFromHumidity,
} from '../src/lib/humidity.js';

const near = (actual, expected, tolerance) =>
	assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);

test('saturation matches standard reference values', () => {
	near(saturationPressure(20), 23.4, 0.1);
	near(capacity(20), 17.3, 0.1);
	near(capacity(30), 30.3, 0.2);
});

test('dew point and humidity ratio invert their forward functions', () => {
	for (const t of [-10, 0, 15, 30]) near(dewPoint(saturationPressure(t)), t, 1e-9);
	near(pressureFromRatio(humidityRatio(14)), 14, 1e-9);
	near(dewPoint(saturationPressure(20) * 0.6), 12, 0.1);
});

test('a closed box conserves water and condenses only the excess', () => {
	assert.equal(closedBox(25, 10).liquid, 0);
	const cold = closedBox(5, 10);
	near(cold.vapour + cold.liquid, 10, 1e-9);
	assert.equal(cold.humidity, 100);
	near(capacity(condensationTemperature(10)), 10, 1e-6);
});

test('lower indoor humidity or better glazing prevents window condensation', () => {
	const dew = (humidity) => dewPoint((saturationPressure(20) * humidity) / 100);
	const single = surfaceTemperature(20, 0, GLAZING.single.u);
	assert.ok(single < dew(60));
	assert.ok(single > dew(40));
	assert.ok(surfaceTemperature(20, 0, GLAZING.double.u) > dew(60));
});

test('only reheat returns air at the intake temperature, and dry coils remove no water', () => {
	const ratio = ratioFromHumidity(24, 75);
	assert.equal(treatAir('reheat', 24, ratio).outlet.temperature, 24);
	assert.ok(treatAir('weak', 24, ratio).outlet.temperature < 15);
	assert.ok(treatAir('weak', 24, ratio).outlet.ratio < ratio);
	assert.equal(treatAir('weak', 24, 3).outlet.ratio, 3);
});

test('modes differ in a mild rainy season and in midsummer', () => {
	const rainy = (mode) =>
		simulateRoom(mode, { temperature: 24, humidity: 75 }, { temperature: 22, humidity: 85 });
	assert.equal(rainy('cooling').water, 0);
	assert.ok(rainy('weak').temperature < rainy('reheat').temperature - 1);
	assert.ok(rainy('reheat').humidity < 60);

	const summer = (mode) =>
		simulateRoom(mode, { temperature: 30, humidity: 70 }, { temperature: 33, humidity: 65 });
	assert.ok(summer('cooling').temperature < summer('weak').temperature);
	assert.ok(summer('cooling').water > summer('weak').water);
});
