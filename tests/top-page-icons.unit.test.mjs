// ABOUTME: Verifies top-page Starlight icon names resolve to bundled icon definitions.
// ABOUTME: Prevents homepage cards and action buttons from silently losing their icons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

function extractIconNames(content) {
	const frontmatterIcons = [...content.matchAll(/^\s*icon:\s*['"]?([^'"\s]+)['"]?\s*$/gm)].map(
		(match) => match[1]
	);
	const cardIcons = [...content.matchAll(/\bicon=(['"])([^'"]+)\1/g)].map((match) => match[2]);

	return [...new Set([...frontmatterIcons, ...cardIcons])];
}

test('top page only uses Starlight icons that exist', async () => {
	const [topPage, { Icons }] = await Promise.all([
		readFile(new URL('src/content/docs/index.mdx', root), 'utf8'),
		import(new URL('node_modules/@astrojs/starlight/dist/components-internals/Icons.js', root)),
	]);

	const usedIcons = extractIconNames(topPage);
	const missingIcons = usedIcons.filter((icon) => !(icon in Icons));

	assert.deepEqual(missingIcons, []);
});
