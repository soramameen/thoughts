# thoughts

考えたことを短く書いて公開する場所。

- `posts/` に `YYYY-MM-DD-slug.md` を置くと記事が増える（URL は `/YYYY-MM-DD-slug/`）
- `npm run build` で `dist/` に HTML を生成
- `npm run deploy` で Cloudflare Workers に公開（初回のみ `npx cf auth login`）
