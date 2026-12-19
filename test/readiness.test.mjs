// Checks that the readiness data the badges are made from is well formed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readiness = JSON.parse(readFileSync(new URL('../src/data/readiness.json', import.meta.url), 'utf8'));

test('every scored repository has a score within its total', () => {
	const entries = Object.entries(readiness);
	assert.ok(entries.length > 0, 'no repository is scored');
	for (const [name, result] of entries) {
		assert.equal(result.repo, name);
		assert.ok(Number.isInteger(result.score) && Number.isInteger(result.total), `${name} has no score`);
		assert.ok(result.score >= 0 && result.score <= result.total, `${name} scores outside its total`);
	}
});

test('only X-Tech Laboratories repositories are scored', () => {
	for (const name of Object.keys(readiness)) assert.match(name, /^x-tech-laboratories\//);
});
