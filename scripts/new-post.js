/*
 * pnpm np "文章名"         创建 posts/文章名.md
 * pnpm npd "技术/文章名"   创建 posts/技术/文章名/index.md
 * 也可使用 pnpm new-post "文章名"（加 --dir 创建目录文章）。
 * 自动生成 8 位十六进制 slug，发布后请保留该值以保持链接不变。
 */
import { randomBytes } from "node:crypto"
import fs from "fs"
import path from "path"

function getDate() {
  // 使用北京时间，保留时分秒以区分同一天发布的文章。
  return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 19) + "+08:00"
}

const options = process.argv.slice(2)
const directoryMode = options.includes("--dir")
const args = options.filter(arg => arg !== "--dir")
if (args.length !== 1 || !args[0].trim()) {
  console.error('用法：pnpm np "文章名" 或 pnpm npd "文章名"')
  process.exit(1)
}

const targetDir = "./src/content/posts/"
const name = args[0]
const extension = name.match(/\.mdx?$/i)?.[0] || ".md"
const stem = name.replace(/\.mdx?$/i, "")
if (!stem.trim() || path.isAbsolute(stem) || stem.split(/[\\/]/).some(part => !part.trim() || part === "." || part === "..")) {
  console.error("请使用 posts 目录下的有效相对路径")
  process.exit(1)
}

const fileName = directoryMode ? path.join(stem, "index" + extension) : stem + extension
const fullPath = path.join(targetDir, fileName)

// 同名的单文件和目录文章会生成相同的网址。
const conflict = [".md", ".mdx", "/index.md", "/index.mdx"]
  .map(suffix => path.join(targetDir, stem + suffix))
  .find(file => fs.existsSync(file))
if (conflict) {
  console.error("文章已存在：" + conflict)
  process.exit(1)
}

// recursive mode creates multi-level directories
const dirPath = path.dirname(fullPath)
if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
}

// 同时检查文件路径和已有文章中的短 ID，避免与默认路径或手动填写的 slug 冲突。
function createSlug() {
  const used = new Set()
  for (const file of fs.readdirSync(targetDir, { recursive: true })) {
    if (!/\.mdx?$/i.test(file)) continue
    const text = fs.readFileSync(path.join(targetDir, file), "utf8")
    const header = text.split(/^---\s*$/m, 2)[1] ?? ""
    for (const id of (file + "\n" + header).match(/[a-f0-9]{8}/gi) ?? []) {
      used.add(id.toLowerCase())
    }
  }
  let slug
  do {
    slug = randomBytes(4).toString("hex")
  } while (used.has(slug))
  return slug
}

const content = `---
title: ${JSON.stringify(directoryMode ? path.basename(stem) : name)}
slug: "${createSlug()}"
published: ${getDate()}
description: ''
image: ''
tags: []
category: ''
draft: false 
lang: ''
---
`

fs.writeFileSync(fullPath, content, { flag: "wx" })

console.log(`Post ${fullPath} created`)
