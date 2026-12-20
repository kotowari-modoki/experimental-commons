// ABOUTME: Checks the favicon SVG uses the project palette rather than the default monochrome mark.
// ABOUTME: Keeps the icon visually aligned with the site's paper, ink and mint palette.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

test('favicon uses the experimental commons palette', async () => {
	const favicon = await readFile(new URL('public/favicon.svg', root), 'utf8');

	assert.match(favicon, /#182F38/i);
	assert.match(favicon, /#FCFAF5/i);
	assert.match(favicon, /#8FDBCC/i);
});
