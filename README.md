# website

Personal website and blog, built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
bun install
cp .env.example .env.local
bun dev
```

| Script | Description |
| --- | --- |
| `bun dev` | Start the dev server |
| `bun run build` | Production build |
| `bun start` | Serve the production build |
| `bun run lint` | Lint with ESLint |
| `bun run typecheck` | Type-check with TypeScript |

## Configuration

Site-wide settings live in [`src/config/site.ts`](src/config/site.ts). The domain is read from an environment variable, so changing it does not require code changes:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, sitemap, RSS and Open Graph. Defaults to `https://deuzivan.com`. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Form endpoint (e.g. Formspree) for the contact form. When empty, the form validates but sends nothing. |

## Content

- Projects, tools, `/now` and notes: [`src/data`](src/data)
- Blog posts: [`content/blog`](content/blog), one file per post. The file name is the slug.
  - `.mdx` supports JSX components; curly braces outside code and math must be escaped (`\{`).
  - `.md` is plain Markdown, the safest choice for posts pasted from other platforms.
  - Math works in both: `$inline$` and `$$block$$` (LaTeX, rendered with KaTeX).

```mdx
---
title: "Post title"
description: "One or two sentences used as the lede, meta description and RSS summary."
date: "2026-11-26"
updated: "2026-12-01" # optional
topic: "code"
tags: ["rust", "learning"]
lang: "pt" # optional, defaults to the site language
draft: false # optional, true hides the post
---
```

Each post gets a static page, metadata, an Open Graph image, JSON-LD and entries in `/sitemap.xml` and `/rss.xml`.

## Structure

```
content/blog/        Markdown/MDX posts
public/images/       Project and tool screenshots
src/app/             Routes, metadata, sitemap, robots, RSS, OG images
src/components/      UI, grouped by home, blog and layout
src/config/site.ts   Site name, URL, links
src/data/            Projects, tools, now, notes
src/lib/             Blog loader and helpers
```
