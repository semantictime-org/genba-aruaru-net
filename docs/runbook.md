# 運用の手順書

## 最初の1回（人が行う）

2027-01-01 に設定ずみ。作り直すときのために残す。公開を始めるときは `DEPLOY_PAUSED` を `false` にして、deploy を手動で1回動かす。

1. Cloudflare のダッシュボードで Worker `genba` を作り、その Worker 専用のトークンを作る。
2. Domains で `genba.semantictime.net` を Worker `genba` に付ける。
3. GitHub の Environment `production` に `CLOUDFLARE_API_TOKEN_PROD`（secret）と `CLOUDFLARE_ACCOUNT_ID`（variable）を置く。
4. リポジトリの secret に `REAL_NAME_PATTERNS`、`BOT_APP_PRIVATE_KEY`、variable に `BOT_APP_CLIENT_ID` を置き、GitHub App をこのリポジトリにも入れる。
5. ruleset で `ci-required` を必須の検査にする。承認の人数は 0 にする。Allow auto-merge を有効にする。

## 止める・戻す

- 止める：リポジトリ変数 `DEPLOY_PAUSED` を `true` にする。
- 戻す：`npx wrangler rollback <version-id> --config wrangler.jsonc`。原因の変更は `fix/revert-…` で取り消す。

## 動画のリンクを入れる（制作側のフォルダで行う）

```bash
python tools/publish_link.py 1 --short <YouTube の URL> --tiktok <TikTok の URL>
python tools/publish_link.py matome --youtube <まとめ版の URL>
python tools/publish_link.py channel --youtube <チャンネルの URL> --tiktok <アカウントの URL>
```

片方だけでもよい。終わったら `content/ep01` のようなブランチで push する。

## ジャンルを増やす

- トップはフロア案内。1つのジャンルが1つの階になる。
- `src/lib/series.ts` に階を1つ足し、`src/pages/<slug>/` にそのジャンルのページを作る。トップの写真は `src/pages/index.astro` の `photo` に足す。
- 各話のデータ（`episodes.json`）と `EpisodeList` は今は IT だけ。2つ目のジャンルを足すときに、話ごとのジャンルを持たせる。

## 広告を入れる

- `src/data/ads.json` に、AdSense の番号（`ca-pub-…`）と広告枠の番号を書く。枠は各話のページの読み物の下にだけ出る。
- `affiliate` に話の番号ごとの紹介を書くと、「広告」の表示とリンクの印（`rel="sponsored"`）が自動で付く。
- `ads.txt` はルートの semantictime.net に置く。このサイトには置かない。
- AdSense を入れると CSP は外れる（Google が対応する方式が、静的なサイトでは使えないため）。
- ヨーロッパの閲覧者に向けて、AdSense の「プライバシーとメッセージ」で Google の同意画面を有効にする。
