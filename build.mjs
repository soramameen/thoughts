import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { marked } from "marked";

const page = (title, body) => `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>body{max-width:40rem;margin:3rem auto;padding:0 1rem;font-family:system-ui,sans-serif;line-height:1.8;color:#222}a{color:#06c}h1{line-height:1.4}</style>
</head><body>${body}</body></html>`;

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");

const posts = readdirSync("posts").filter((f) => f.endsWith(".md")).sort().reverse().map((file) => {
  const md = readFileSync(`posts/${file}`, "utf8");
  const slug = file.replace(/\.md$/, "");
  const title = md.match(/^# (.+)$/m)?.[1] ?? slug;
  mkdirSync(`dist/${slug}`);
  writeFileSync(`dist/${slug}/index.html`, page(title, `<p><a href="/">← 一覧</a></p>${marked(md)}`));
  return { slug, title };
});

const list = posts.map((p) => `<li><a href="/${p.slug}/">${p.title}</a></li>`).join("");
writeFileSync("dist/index.html", page("Thoughts", `<h1>Thoughts</h1><ul>${list}</ul>`));
