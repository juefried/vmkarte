import test from 'node:test';
import assert from 'node:assert/strict';

import {
	BROUTER_BASE_URL,
	DEFAULT_PROFILE,
	buildBrouterUrl,
} from '../../docker/webserver/www_data/js/brouter.js';

test('buildBrouterUrl opens the destination with the Velomobil profile', () => {
	assert.equal(
		buildBrouterUrl({ destination: { lat: 50, lon: 11 } }),
		`${BROUTER_BASE_URL}#map=14/50/11/standard`
		+ `&profile=${DEFAULT_PROFILE}&lonlats=11,50`,
	);
	assert.equal(DEFAULT_PROFILE, 'vm-forum-velomobil-schnell');
});

test('buildBrouterUrl puts the start before the destination', () => {
	assert.equal(
		buildBrouterUrl({
			start: { lat: 50, lon: 11 },
			destination: { lat: 51, lon: 12 },
		}),
		`${BROUTER_BASE_URL}#map=9/50.5/11.5/standard`
		+ `&profile=${DEFAULT_PROFILE}&lonlats=11,50|12,51`,
	);
});

test('buildBrouterUrl writes coordinates as lon,lat', () => {
	const url = buildBrouterUrl({ destination: { lat: 48.137154, lon: 11.576124 } });
	assert.ok(url.endsWith('&lonlats=11.576124,48.137154'));
});

test('buildBrouterUrl accepts strings and strips trailing zeros', () => {
	assert.equal(
		buildBrouterUrl({ destination: { lat: '50.000000', lon: '11.500000' } }),
		`${BROUTER_BASE_URL}#map=14/50/11.5/standard`
		+ `&profile=${DEFAULT_PROFILE}&lonlats=11.5,50`,
	);
});

test('buildBrouterUrl supports a custom profile', () => {
	assert.ok(
		buildBrouterUrl({ destination: { lat: 50, lon: 11 }, profile: 'trekking' })
			.includes('&profile=trekking&'),
	);
});

test('buildBrouterUrl ignores an invalid start but keeps the destination', () => {
	assert.equal(
		buildBrouterUrl({ start: { lat: 'nope', lon: 11 }, destination: { lat: 50, lon: 11 } }),
		`${BROUTER_BASE_URL}#map=14/50/11/standard`
		+ `&profile=${DEFAULT_PROFILE}&lonlats=11,50`,
	);
});

test('buildBrouterUrl returns null without a valid destination', () => {
	for (const destination of [null, undefined, {}, { lat: 'x', lon: 1 }, { lat: 91, lon: 1 }, { lat: 50, lon: 181 }])
		assert.equal(buildBrouterUrl({ destination }), null);
});
