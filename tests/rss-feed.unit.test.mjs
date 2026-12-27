// ABOUTME: Verifies RSS 2.0 feed generation without external dependencies.
// ABOUTME: Checks reverse-chronological ordering, draft exclusion, and XML escaping.
import test from 'node:test';
import assert from 'node:assert/strict';

import { buildRssXml } from '../src/lib/rss.js';

const SITE = new URL('https://experimental.geeknees.com/');
const BASE = '/';

test('buildRssXml generates valid RSS 2.0 items sorted by date descending and escapes XML', () => {
	const xml = buildRssXml(
		[
			{
				id: 'guides/old',
				data: {
					title: 'Old & <Guide>',
					description: 'Desc with "quotes" & <tags>',
					date: new Date('2026-01-10T00:00:00.000Z'),
					status: 'evergreen',
					tags: ['guide'],
				},
			},
			{
				id: 'guides/new',
				data: {
					title: 'New Article',
					description: 'Latest update',
					date: new Date('2026-06-15T00:00:00.000Z'),
					status: 'seed',
					tags: ['ai', 'agents'],
				},
			},
			{
				id: 'guides/draft',
				data: {
					title: 'Hidden Draft',
					description: 'Should not appear',
					date: new Date('2026-09-01T00:00:00.000Z'),
					status: 'seed',
					draft: true,
					tags: [],
				},
			},
			{
				id: '404',
				data: {
					title: '404',
					description: 'Not found',
					date: new Date('2026-09-01T00:00:00.000Z'),
					status: 'seed',
					tags: [],
				},
			},
		],
		SITE,
		BASE,
	);

	assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
	assert.match(xml, /<rss version="2\.0" xmlns:atom="http:\/\/www\.w3\.org\/2005\/Atom">/);
	assert.match(xml, /<title>Old &amp; &lt;Guide&gt;<\/title>/);
	assert.match(xml, /Desc with &quot;quotes&quot; &amp; &lt;tags&gt;/);
	assert.match(xml, /<category>ai<\/category>/);
	assert.doesNotMatch(xml, /Hidden Draft/);
	assert.doesNotMatch(xml, /\/404\//);

	const newIndex = xml.indexOf('New Article');
	const oldIndex = xml.indexOf('Old &amp; &lt;Guide&gt;');
	assert.ok(newIndex > -1 && oldIndex > -1 && newIndex < oldIndex, 'newer item should come first');
});

test('buildRssXml keeps the publication date and order when an older article is updated', () => {
	const xml = buildRssXml(
		[
			{
				id: 'guides/revised',
				data: { title: 'Revised', date: new Date('2026-01-10'), updated: new Date('2026-12-27') },
			},
			{ id: 'guides/new', data: { title: 'Newer', date: new Date('2026-06-15') } },
		],
		SITE,
		BASE,
	);

	assert.ok(xml.indexOf('Newer') < xml.indexOf('Revised'));
	assert.match(xml, /<pubDate>Sat, 10 Jan 2026/);
	assert.doesNotMatch(xml, /27 Dec 2026/);
});
