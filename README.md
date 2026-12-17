## MY BLOG

```sh
pnpm install

pnpm new-post "文章名"

Remove-Item -Recurse -Force dist,.astro

pnpm run build

pnpm run dev
pnpm run dev --host 127.0.0.1  

pnpm exec astro preview

git push


pnpm new-post "post-1"

pnpm new-post "post-2" --dir

pnpm new-post "技术/Astro教程" --dir

/*
 * pnpm np "文章名"         创建 posts/文章名.md
 * pnpm npd "技术/文章名"   创建 posts/技术/文章名/index.md
 * 也可使用 pnpm new-post "文章名"（加 --dir 创建目录文章）。
 * 自动生成 8 位十六进制 slug，发布后请保留该值以保持链接不变。
 */
```
