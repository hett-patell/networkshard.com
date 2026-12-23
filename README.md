# networkshard.com

Personal site and blog of Het Patel — cybersecurity engineer focused on penetration testing, VAPT, and security research.

Live at [networkshard.com](https://networkshard.com).

## Stack

- [Astro 7](https://astro.build/) static site generator (Node.js 22.23.4+, npm 9.6.5+; development and deployment target Node.js 24)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Satori](https://github.com/vercel/satori) + [sharp](https://sharp.pixelplumbing.com/) for OG image generation
- [giscus](https://giscus.app/) for post comments (GitHub Discussions)
- [GoatCounter](https://www.goatcounter.com/) for cookieless analytics
- Deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`)

## Commands

Run `npm run check && npm run build && npm run smoke` locally before submitting a pull request. Pull requests run the same checks without deployment permissions.

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run check`   | Check Astro and TypeScript diagnostics      |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run smoke`   | Check built links, RSS and search offline (Python 3) |
| `npm run preview` | Preview the production build locally        |

## Project layout

```
src/
├── content/blog/          Markdown blog posts (schema in content.config.ts)
├── layouts/BaseLayout.astro
├── pages/
│   ├── index.astro        Latest post, linked topic map, projects and writing archive
│   ├── about.astro        Bio, experience, credentials and contact
│   ├── research.astro     Recognition, advisories and case studies
│   ├── now.astro          Dated update and latest published notes
│   ├── projects.astro     Featured projects, small tools and earlier work
│   ├── blog/              Reading picks, series, archive, tags and search
│   ├── categories/        Category archives
│   ├── og/[...slug].png.ts   Per-post Open Graph images
│   └── rss.xml.ts         RSS feed
├── styles/global.css      Theme tokens, navigation and prose
└── env.d.ts
public/                    Fonts, favicon, photos, CV, CNAME
```

## Writing a post

Drop a Markdown file in `src/content/blog/`. Frontmatter:

```yaml
---
title: "Post title"
description: "Short summary used in meta tags and social cards"
date: 2026-04-20
tags: ["tag-one", "tag-two"]
readTime: "5 min read"        # optional
category: "research"          # required: research, guides, or threat-intel
pinned: false                 # optional; pins to top of blog index
draft: false                  # optional; hides from listings and RSS
---
```

OG images are generated at build time from the title, tags, and date — no manual image work needed.

## Deploying

Every push to `main` triggers a build and deploy to GitHub Pages. The deploy workflow sets `PUBLIC_COMMIT_SHA` so the footer shows the live commit.
