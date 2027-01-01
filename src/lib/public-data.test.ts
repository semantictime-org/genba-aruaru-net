import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import data from '../data/episodes.json' with { type: 'json' };
import { isPublished, type Episode } from './episodes.ts';

// 公開リポジトリなので、公開前の話の題・読み物・絵が混ざったら止める（手元の試作のときだけ飛ばす）
test('公開前の話が入っていない', { skip: process.env['PUBLIC_SHOW_DRAFTS'] === '1' }, () => {
  const list = data as readonly Episode[];
  assert.deepEqual(
    list.filter((e) => !isPublished(e)).map((e) => e.n),
    [],
  );
  const names = list.map((e) => `ep${String(e.n).padStart(2, '0')}`);
  const files = (dir: string) =>
    readdirSync(dir)
      .filter((f) => f.startsWith('ep'))
      .map((f) => f.slice(0, 4));
  assert.deepEqual(files('src/articles'), names);
  assert.deepEqual(files('src/assets/thumbs'), names);
});
