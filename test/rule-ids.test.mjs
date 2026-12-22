// Checks that every rule of the Application Standard carries an id, and that the ids are well formed and unique.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const folder = new URL('../src/content/docs/standards/application/', import.meta.url);
const pages = readdirSync(folder).filter((name) => name.endsWith('.mdx'));

// Top-level bullets in the rule sections that are not rules, by how they start.
const NOT_RULES = ['**Under Development:**', '**Experimental:**', '**Beta Testing:**', '**Stable:**', 'Current choices:'];

const ID_FORM = /^[a-z0-9]+(-[a-z0-9]+)*\/[a-z0-9]+(-[a-z0-9]+)*$/;

// The top-level bullets after the page's first section heading, leaving out code blocks, folded reasons and checklist items.
function rule_bullets(text) {
	const bullets = [];
	let in_sections = false;
	let in_code = false;
	let in_reasons = false;
	for (const line of text.split('\n')) {
		if (line.startsWith('```')) in_code = !in_code;
		if (line.trim() === '<details>') in_reasons = true;
		if (line.trim() === '</details>') in_reasons = false;
		if (in_code || in_reasons) continue;
		if (line.startsWith('## ')) in_sections = true;
		const bullet = line.match(/^(?:[*-]|\d+\.) (.*)$/);
		if (in_sections && bullet && !bullet[1].startsWith('[ ]')) bullets.push(bullet[1]);
	}
	return bullets;
}

test('the standard has its seven pages', () => {
	assert.equal(pages.length, 7);
});

test('every rule id has the form <section>/<rule> and is used once', () => {
	const seen = new Map();
	for (const page of pages) {
		const text = readFileSync(new URL(page, folder), 'utf8');
		for (const [, id] of text.matchAll(/<Rule id="([^"]*)" \/>/g)) {
			assert.match(id, ID_FORM, `${page}: ${id} is not of the form <section>/<rule>`);
			assert.ok(!seen.has(id), `${id} is used in ${seen.get(id)} and ${page}`);
			seen.set(id, page);
		}
	}
	assert.ok(seen.size > 0, 'no rule has an id');
});

test('every rule bullet carries an id', () => {
	for (const page of pages) {
		const text = readFileSync(new URL(page, folder), 'utf8');
		for (const bullet of rule_bullets(text)) {
			if (NOT_RULES.some((start) => bullet.startsWith(start))) continue;
			assert.match(bullet, /<Rule id="[^"]*" \/>/, `${page}: a rule has no id: ${bullet.slice(0, 80)}`);
		}
	}
});
