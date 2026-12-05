# 个人博客

用 Next.js App Router 搭建的个人博客。首页是深蓝双栏布局：左侧是名字、简介、导航和 GitHub，右侧是 About 文案和文章列表；文章内容由 Markdown 驱动，新增一篇只需要添加一个 `.md` 文件。

**在线预览：** https://nextjs-learning-wcr3.vercel.app/

## 功能

- **双栏首页**：左侧 sticky 个人信息与导航，右侧 About 与文章列表；移动端自动上下堆叠
- **文章列表与详情**：首页展示全部文章，点标题进入文章详情
- **Markdown 驱动**：文章放在 `content/posts/*.md`，解析 frontmatter，`marked` 渲染正文
- **静态生成**：`generateStaticParams` 在构建时预生成全部文章页
- **独立 SEO**：每篇文章通过 `generateMetadata` 输出自己的标题和描述
- **缓存**：`"use cache"` + `cacheLife("days")`，文章内容一天更新一次
- **深色主题**：深蓝背景 + 青色强调色，Tailwind CSS 4 完成响应式布局

## 技术栈

- **框架**：Next.js 16（App Router / Turbopack）
- **UI**：React 19 + TypeScript
- **样式**：Tailwind CSS 4
- **内容**：marked（Markdown → HTML）、自定义 frontmatter 解析
- **部署**：Vercel

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000

生产构建：

```bash
npm run build
npm start
```

## 写一篇文章

在 `content/posts/` 下新建 `文章名.md`，写入 frontmatter 和正文：

```markdown
---
title: 文章标题
date: 2026-12-01
tag: AI
summary: 一句话摘要，会显示在文章列表里
---

## 小标题

正文内容……
```

刷新页面，文章会自动出现在首页和 `/blog` 列表里；`date` 越新越靠前。

## 目录结构

```
app/
├─ layout.tsx              # 全站外壳、字体和默认 metadata
├─ page.tsx                # 首页：左侧个人信息 + 右侧 About / 文章列表
├─ globals.css             # 深色主题、配色变量、正文排版
└─ blog/
   ├─ page.tsx             # 文章归档列表
   └─ [slug]/page.tsx      # 文章详情（动态路由）
components/
├─ ArticleCard.tsx         # 首页文章卡片
├─ HomeNav.tsx             # 首页左侧导航
└─ PostCard.tsx            # /blog 归档卡片
content/posts/             # 每篇文章一个 markdown 文件
lib/posts.ts               # 读文件、解析 frontmatter、渲染 markdown
public/                    # 静态资源
```

## 修改首页文案

首页右侧的 About 文案在 `app/page.tsx` 的 `<section id="about">` 里，直接改文字即可；左侧名字、职位和 tagline 也在同一个文件。

## 部署

推送到 `main` 分支后，Vercel 会自动构建并部署。

## 联系

- GitHub：[macoto-wcr](https://github.com/macoto-wcr)
- 邮箱：1336530171@qq.com
