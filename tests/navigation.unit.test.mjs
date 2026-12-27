// ABOUTME: Verifies breadcrumb generation, related-article ranking, and tag directory aggregation.
// ABOUTME: Protects site navigation helpers without requiring a full Astro runtime.
import test from 'node:test';
import assert from 'node:assert/strict';

import {
	buildBreadcrumbs,
	buildTagDirectory,
	getRecentDocs,
	getTaggableDocs,
	selectRelatedDocs,
} from '../src/lib/navigation.js';

const BASE = '/';

test('buildBreadcrumbs returns empty array for home and 404 pages', () => {
	assert.deepEqual(buildBreadcrumbs({ id: '' }, BASE), []);
	assert.deepEqual(buildBreadcrumbs({ id: 'index' }, BASE), []);
	assert.deepEqual(buildBreadcrumbs({ id: '404' }, BASE), []);
});

test('buildBreadcrumbs links parent research index and project page for journal entries', () => {
	const crumbs = buildBreadcrumbs(
		{ id: 'research/conspiracy-family-transmission/journal/2026-07-13-v11-to-v12' },
		BASE,
	);

	assert.deepEqual(crumbs, [
		{ label: 'Top', href: '/' },
		{ label: 'Research & Papers', href: '/research/' },
		{
			label: 'conspiracy-family-transmission',
			href: '/research/conspiracy-family-transmission/',
		},
	]);
});

test('buildBreadcrumbs links topic landing page for standard articles', () => {
	const crumbs = buildBreadcrumbs({ id: 'ai/agents/openclaw-setup' }, BASE);

	assert.deepEqual(crumbs, [
		{ label: 'Top', href: '/' },
		{ label: 'AI & Agents', href: '/topics/ai-agents/' },
	]);
});

test('selectRelatedDocs ranks by tag overlap then date descending and excludes drafts/system pages', () => {
	const docs = [
		{ id: 'current', data: { title: 'Current', date: new Date('2026-05-01'), tags: ['ai', 'agents'] } },
		{ id: 'draft', data: { title: 'Draft', date: new Date('2026-09-01'), draft: true, tags: ['ai', 'agents'] } },
		{ id: '404', data: { title: '404', date: new Date('2026-09-01'), tags: ['ai'] } },
		{ id: 'one-match-new', data: { title: 'One New', date: new Date('2026-08-01'), tags: ['ai'] } },
		{ id: 'two-match-old', data: { title: 'Two Old', date: new Date('2026-02-01'), tags: ['ai', 'agents'] } },
		{ id: 'two-match-new', data: { title: 'Two New', date: new Date('2026-06-01'), tags: ['ai', 'agents'] } },
		{ id: 'no-match', data: { title: 'No Match', date: new Date('2026-09-01'), tags: ['cooking'] } },
	];

	const related = selectRelatedDocs(docs, 'current', ['ai', 'agents'], 3);
	assert.deepEqual(
		related.map((entry) => entry.id),
		['two-match-new', 'two-match-old', 'one-match-new'],
	);
});

test('buildTagDirectory counts published tags and sorts by count descending then alphabetically', () => {
	const docs = [
		{ id: 'a', data: { tags: ['ai', 'math'] } },
		{ id: 'b', data: { tags: ['ai', 'agents'] } },
		{ id: 'draft', data: { draft: true, tags: ['secret'] } },
		{ id: '404', data: { tags: ['site'] } },
	];

	assert.deepEqual(buildTagDirectory(docs), [
		{ tag: 'ai', count: 2 },
		{ tag: 'agents', count: 1 },
		{ tag: 'math', count: 1 },
	]);
});

test('getTaggableDocs keeps only docs that tag pages can link to', () => {
	const docs = [
		{ id: 'index', data: { tags: ['garden'] } },
		{ id: '404', data: { tags: ['site'] } },
		{ id: 'draft', data: { draft: true, tags: ['secret'] } },
		{ id: 'research/journal-template', data: { tags: ['template'] } },
		{ id: 'a', data: { tags: ['ai'] } },
	];

	assert.deepEqual(
		getTaggableDocs(docs).map((entry) => entry.id),
		['research/journal-template', 'a'],
	);
});

test('getRecentDocs lists newest articles without drafts or site guidance pages', () => {
	const docs = [
		{ id: 'index', data: { date: new Date('2026-12-31') } },
		{ id: 'contact', data: { date: new Date('2026-12-30') } },
		{ id: 'privacy', data: { date: new Date('2026-12-30') } },
		{ id: 'guides/contributing', data: { date: new Date('2026-12-30') } },
		{ id: 'reference/content-schema', data: { date: new Date('2026-12-30') } },
		{ id: 'draft', data: { date: new Date('2026-12-29'), draft: true } },
		{ id: 'old', data: { date: new Date('2026-01-01') } },
		{ id: 'guides/new', data: { date: new Date('2026-06-01') } },
		{ id: 'mid', data: { date: new Date('2026-03-01') } },
	];

	assert.deepEqual(
		getRecentDocs(docs, 2).map((entry) => entry.id),
		['guides/new', 'mid'],
	);
});

test('getRecentDocs places an updated older article ahead of newer untouched ones', () => {
	const docs = [
		{ id: 'guides/new', data: { date: new Date('2026-06-01') } },
		{ id: 'guides/revised', data: { date: new Date('2026-01-01'), updated: new Date('2026-07-01') } },
	];

	assert.deepEqual(
		getRecentDocs(docs, 2).map((entry) => entry.id),
		['guides/revised', 'guides/new'],
	);
});

test('getRecentDocs puts the newest publication first when updates share a day', () => {
	const updated = new Date('2026-12-27');
	const docs = [
		{ id: 'arts/older', data: { date: new Date('2026-07-05'), updated } },
		{ id: 'science/newer', data: { date: new Date('2026-12-26'), updated } },
	];

	assert.deepEqual(
		getRecentDocs(docs, 2).map((entry) => entry.id),
		['science/newer', 'arts/older'],
	);
});
