# genba.semantictime.net（現場あるある）

職場の「あるある」を1話1分の物語にした動画の、案内サイト。Astro 7（静的出力）を Cloudflare Workers で配信する。

## 作業の流れ

- 作業は `content/<slug>`（話の追加）か `fix/<topic>` のブランチで行い、push する。PR の作成と取り込みは GitHub Actions が行う。
- 人の承認や目視の印は待たない（semantictime-net とのちがい）。`ci-required` に通れば公開される。
- main へ直接 push しない。push の前に `npm run check` を通す。
- 話の情報は制作側の `tools/site_export.py` が作る。`src/data/episodes.json` を手で直さない。
- 動画を出した話だけを載せる。公開前の話の題やネタバレを、このリポジトリに入れない（公開リポジトリのため）。

## 書いてはいけないもの

- 実名と雇用先の名前。著者はペンネームで表記する。push の前と公開の前に自動で検査する。
- 実在の会社や人が分かる話。参考にした公開の話の文をそのまま写さない。
