// ABOUTME: Decides which built pages belong in the sitemap.
// ABOUTME: Reads each page's own robots meta tag so the sitemap never contradicts it.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The sitemap integration filters after the build, so the HTML already exists.
 *
 * @param {string} pageUrl
 * @param {string} [outDir]
 */
export function isIndexablePage(pageUrl, outDir = 'dist') {
	const pathname = decodeURIComponent(new URL(pageUrl).pathname);
	const html = readFileSync(join(outDir, pathname, 'index.html'), 'utf8');
	return !/<meta name="robots" content="noindex/.test(html);
}
