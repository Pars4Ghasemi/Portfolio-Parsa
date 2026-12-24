# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal bilingual (EN/DE) portfolio for Parsa, an AI/ML engineer and TU Berlin CS master's student. It's aimed at Werkstudent applications now, AI/ML jobs later, and a blog. Next.js (App Router, TypeScript) and Tailwind v4, deployed as a **static export to GitHub Pages**. Supabase (admin, analytics) is a planned phase 2 and is not wired up yet.

## Read the bundled Next.js docs first

The installed Next.js (16.x) differs from older versions. Before using any Next API, read the matching guide in `node_modules/next/dist/docs/` (see [AGENTS.md](AGENTS.md)). Relevant ones: `app/guides/static-exports.md`, `app/guides/internationalization.md`, `app/getting-started/css.md`.

## Commands

```bash
npm run dev     # dev server
npm run build   # static export to ./out (this is the CI gate; must pass with no env vars set)
npm run lint    # eslint
```

There is no test runner yet. `npx serve out` (or similar) previews the export. For a GitHub Pages preview, build with `NEXT_PUBLIC_BASE_PATH=/Portfolio-Parsa`.

## Architecture

- **Static export constraints** ([next.config.ts](next.config.ts)): `output: "export"`, `trailingSlash`, `images.unoptimized`. No server features at runtime. That means no proxy/middleware, no cookies/headers, and no route handlers unless they are `force-static`. Anything dynamic must be client-side or resolved at build time.
- **`basePath`** comes from `NEXT_PUBLIC_BASE_PATH`. It is empty locally and on a custom domain, and `/Portfolio-Parsa` on GitHub Pages. `next/link` and `next/image` handle it, but raw `<a href>`, `public/` asset URLs and `fetch` do not, so prefix those manually.
- **Tailwind v4** is loaded through the Turbopack loader declared in `next.config.ts` (`@tailwindcss/turbopack`), not PostCSS. Design tokens (palette, fonts) are CSS variables in [src/app/globals.css](src/app/globals.css) mapped via `@theme inline`. Light/dark follows `prefers-color-scheme`, with no toggle.
- **i18n via route segment** (`en` default, `de`): there are two route groups with *separate root layouts*.
  - `src/app/[lang]/` is the real site. Its layout owns `<html lang>`, the fonts and metadata, and uses `generateStaticParams` with `dynamicParams = false`. Every page must validate `lang` with `isLocale()` and `notFound()` otherwise.
  - `src/app/(root)/` only serves `/`, with a client-side language redirect plus a `<noscript>` fallback. This is needed because GitHub Pages can't do `Accept-Language` negotiation.
- **Dictionaries are typed for parity**: `src/i18n/dictionaries/en.ts` defines the shape (`Dictionary`) and `de.ts` must satisfy it, so a missing German key fails the build. Add UI strings to both.
- **Personal info lives in one place**: [src/config/site.ts](src/config/site.ts) (name, URL, email, links). Localised copy lives in the dictionaries. Values marked `TODO` are placeholders. Never invent facts about the owner.

## Content decisions

- The page is one scrolling home page (Summary → Foundations → Projects → CV → Contact) plus per-project detail pages and a blog.
- The CV is rendered as a **structured on-site section from a data file, never an embedded PDF**. The source PDF is provided by the owner and extracted into data.
- Projects and posts are Markdown files with frontmatter, one per language (`src/content/projects/<slug>.<lang>.md`, same for `posts/`), read through `src/lib/content.ts`. Raw HTML is disallowed (`react-markdown`, no `rehype-raw`). A slug missing in one language fails the build by design. Keep content access behind that interface so Supabase can replace it in phase 2. The CV lives in `src/content/cv.ts`.
- `next.config.ts` enables `experimental.globalNotFound` so `out/404.html` can be styled despite the two root layouts. Re-check it on Next upgrades.
- Blog with zero posts emits an inert `_none` page (static export rejects empty `generateStaticParams`).
- Keep dependencies minimal. The only planned runtime additions are `react-markdown` and, in phase 2, `@supabase/ssr` and `@supabase/supabase-js`.
- Design direction is a dense technical dossier: cool paper/slate with one indigo accent, Space Grotesk for headings, Inter for body, JetBrains Mono for labels, card grids, little whitespace and substantial text. Avoid generic template or "AI slop" patterns.
- Project screenshots live in `src/assets/projects/` and are mapped by slug in `src/components/projects/images.ts`.

## Phase 2 (not built yet)

Supabase schema with RLS everywhere, an `admins` table for admin rights, insert-only page-view tracking, and `/admin`. This requires leaving GitHub Pages (Vercel), since it needs server code. Don't add server-only code to the export build before then.
