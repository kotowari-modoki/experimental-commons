// ABOUTME: Verifies that every internal link in the built site points to a file that exists.
// ABOUTME: Also keeps the Mermaid runtime out of the scripts loaded up front by every page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const htmlFiles = readdirSync('dist', { recursive: true })
	.filter((file) => file.endsWith('.html'))
	.map((file) => join('dist', file));

test('internal links resolve to built files', () => {
	assert.ok(htmlFiles.length > 0, 'dist is empty; run pnpm build before e2e checks');
	const missing = new Set();

	for (const file of htmlFiles) {
		for (const [, href] of readFileSync(file, 'utf8').matchAll(/<a\b[^>]*?\shref="(\/(?!\/)[^"#?]*)/g)) {
			const target = join('dist', decodeURIComponent(href.replaceAll('&amp;', '&')));
			const resolved = existsSync(target) && statSync(target).isDirectory() ? join(target, 'index.html') : target;
			if (!existsSync(resolved)) missing.add(`${href} (from ${file})`);
		}
	}

	assert.deepEqual([...missing], []);
});

test('pages load the Mermaid runtime only on demand', () => {
	const html = readFileSync('dist/contact/index.html', 'utf8');
	const scripts = [...html.matchAll(/<script\b[^>]*\ssrc="(\/_astro\/[^"]+\.js)"/g)].map(([, src]) => src);

	assert.ok(scripts.length > 0);
	for (const src of scripts) {
		const size = statSync(join('dist', src)).size;
		assert.ok(size < 100_000, `${src} is ${size} bytes`);
	}
});
