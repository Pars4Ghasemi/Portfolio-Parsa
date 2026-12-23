# Portfolio — Parsa Ghasemi Dogaheh

Bilingual (English / German) personal portfolio: summary and links, projects, CV and a blog.

**Live demo: https://pars4ghasemi.github.io/Portfolio-Parsa/**

## Stack

Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · `react-markdown` · static export hosted on GitHub Pages.
No cookies, no analytics, no third-party requests (fonts are bundled at build time).

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to ./out
```

To preview the build the way GitHub Pages serves it (under `/Portfolio-Parsa`):

```bash
NEXT_PUBLIC_BASE_PATH=/Portfolio-Parsa npm run build && npx serve out
```

## Where things live

| What | Where |
|---|---|
| Name, email, links | `src/config/site.ts` |
| UI strings (EN + DE) | `src/i18n/dictionaries/` (`de.ts` must match the shape of `en.ts`) |
| CV (experience, education, skills, languages) | `src/content/cv.ts` |
| Projects | `src/content/projects/<slug>.<lang>.md` |
| Blog posts | `src/content/posts/<slug>.<lang>.md` |
| Imprint and privacy policy | `src/content/legal/<name>.<lang>.md` |
| Colours and fonts | `src/app/globals.css` |

### Add a project or post

Create one Markdown file per language with the same slug:

```markdown
---
title: My project
summary: One or two sentences.
date: 2026-01-15
stack: [Python, PyTorch]
repo: https://github.com/you/repo   # optional
demo: https://example.com           # optional
draft: true                         # optional, excluded from the build
---

Body in Markdown. Raw HTML is not rendered.
```

Save it as `my-project.en.md` and `my-project.de.md`. The build fails if one language is missing or the frontmatter is malformed. Posts use the same format with `tags` instead of `stack`, `repo` and `demo`.

## Deployment (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`: lint, static build, deploy. One-time setup: **Settings → Pages → Source: GitHub Actions**.

The workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>` and `NEXT_PUBLIC_SITE_URL` to `https://<owner>.github.io`. For a custom domain, remove both and set `NEXT_PUBLIC_SITE_URL` to the domain.

## Before relying on the legal pages

`src/content/legal/` contains an imprint and a privacy policy written for this site as it is today. Replace the highlighted address placeholder in both imprint and privacy files (EN and DE), and have the texts checked against current German requirements. Update the privacy policy whenever you add analytics, forms, embeds or a backend.

## Roadmap

A later phase adds Supabase (database, auth, `/admin`, privacy-friendly page-view statistics). That needs server code, so it requires leaving GitHub Pages. The content layer in `src/lib/content.ts` is the only place that reads project and post data, so that swap stays contained.
