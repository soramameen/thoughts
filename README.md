# thoughts

考えたことを短く書いて公開する場所。

- `posts/` に `YYYY-MM-DD-slug.md` を置くと記事が増える（URL は `/YYYY-MM-DD-slug/`）
- `npm run build` で `dist/` に HTML を生成
- `npm run check` でビルドして、アップロードせずにデプロイ内容を確認（dry-run）
- `npm run deploy` で Cloudflare Workers（静的アセットのみ）に公開（初回のみ `npx cf auth login`）

## Cloudflare の設定

Worker 名と互換日付は `cloudflare.config.ts` にある（Worker 名: `thoughts`）。

`master` に push すると GitHub Actions（`.github/workflows/deploy.yml`）が自動でデプロイする。
リポジトリの Settings → Secrets and variables → Actions に次を登録しておく:

| Secret | 内容 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 「Edit Cloudflare Workers」テンプレートで作った API トークン |
| `CLOUDFLARE_ACCOUNT_ID` | アカウント ID（トークンが 1 アカウントしか触れないなら省略可） |
