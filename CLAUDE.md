# CLAUDE.md

考えたことを短く書いて公開するサイト。Markdown から静的 HTML を作り、Cloudflare Workers（静的アセットのみ）で公開している。

## Git 運用

- `master` に直接 commit・push してよい（オーナーの許可済み）。作業ブランチや PR は不要。
- `master` への push で GitHub Actions（`.github/workflows/deploy.yml`）が本番にデプロイする。push したら Deploy ワークフローの結果まで確認して報告する。
- 公開前に確認したいとオーナーが言ったときだけ、`master` に入れる前に見せる。

## よく使うコマンド

- `npm run build`：`posts/` から `dist/` に HTML を生成
- `npm run check`：ビルドして、アップロードせずにデプロイ内容を確認（dry-run）
- `npm run deploy`：本番に公開（通常は CI が行う）

## 構成

- 記事は `posts/YYYY-MM-DD-slug.md`。URL は `/YYYY-MM-DD-slug/`、タイトルは最初の `# ` 見出し
- Worker 名と互換日付は `cloudflare.config.ts`
