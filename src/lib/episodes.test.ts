import assert from 'node:assert/strict';
import test from 'node:test';
import { isPublished, matomeUrl, visible, type Episode } from './episodes.ts';

const base: Episode = {
  n: 1,
  title: '題',
  lead: '',
  question: '',
  aruaru: '',
  clue: '',
  source: null,
  date: null,
  matomeAt: 16,
  short: null,
  tiktok: null,
};

test('日付と URL の両方がそろった話だけが公開ずみ', () => {
  assert.equal(isPublished(base), false);
  assert.equal(isPublished({ ...base, date: '2027-01-10' }), false);
  assert.equal(isPublished({ ...base, short: 'abcdefghijk' }), false);
  assert.equal(isPublished({ ...base, date: '2027-01-10', tiktok: 'https://example.com' }), true);
});

test('本番では公開前の話を出さない', () => {
  assert.equal(visible([base], false).length, 0);
  assert.equal(visible([base], true).length, 1);
});

test('まとめ版のリンクは、その話の時刻から始まる', () => {
  assert.equal(matomeUrl('abcdefghijk', 81), 'https://www.youtube.com/watch?v=abcdefghijk&t=81s');
});
