import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { series, seriesAt } from './series.ts';

test('案内板の階には、行き先のページがある', () => {
  for (const s of series) assert.ok(existsSync(`src/pages/${s.slug}/index.astro`), s.slug);
  assert.equal(new Set(series.map((s) => s.slug)).size, series.length);
});
test('ページの場所から、ジャンルが分かる', () => {
  assert.equal(seriesAt('/it/3/')?.slug, 'it');
  assert.equal(seriesAt('/'), undefined);
});
