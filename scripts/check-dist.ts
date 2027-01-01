// 公開の前の自動検査：サイト内のリンク切れと、実名の混入。人の承認のかわりに、ここで止める。
// 使い方: REAL_NAME_PATTERNS="（1行1パターン）" node scripts/check-dist.ts [--require-patterns]
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir: string): readonly string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
const all = files('dist');
const text = (p: string): boolean =>
  /\.(html|css|js|xml|txt|svg|json|md|ts|astro|ya?ml|jsonc)$/.test(p);

const broken = all
  .filter((p) => p.endsWith('.html'))
  .flatMap((p) =>
    [...readFileSync(p, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)]
      .map((m) => m[1] ?? '/')
      .filter((u) => !existsSync(join('dist', u.endsWith('/') ? `${u}index.html` : u)))
      .map((u) => `${p} → ${u}`),
  );
if (broken.length > 0) {
  console.error(`リンク切れ ${broken.length} 件:\n${broken.join('\n')}`);
  process.exit(1);
}

const patterns = (process.env['REAL_NAME_PATTERNS'] ?? '')
  .split('\n')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);
if (patterns.length === 0 && process.argv.includes('--require-patterns')) {
  console.error('実名のパターンが設定されていないので、公開を止めた');
  process.exit(1);
}
const tracked =
  patterns.length > 0
    ? execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean)
    : [];
const hit = [...all, ...tracked].filter(
  (p) => text(p) && patterns.some((x) => readFileSync(p, 'utf8').toLowerCase().includes(x)),
);
if (hit.length > 0) {
  // パターンそのものはログに出さない
  console.error(`禁止パターンを含むファイル ${hit.length} 件:\n${hit.join('\n')}`);
  process.exit(1);
}
console.log(
  `検査 OK: ${all.length} ファイル、リンク切れ 0、実名のパターン ${patterns.length} 件で該当なし`,
);
