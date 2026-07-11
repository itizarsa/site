---
id: 6
title: Domain & deployment config
type: wayfinder:research
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Find every place the site's domain/deployment identity is hard-coded to
Keliris's, and specify the change to yours.

- **Domain:** `astro.config.mjs` sets `site: 'https://keliris.dev'`. Decide your
  domain and sweep for all other `keliris.dev` / `keliris` references (RSS
  `src/pages/rss.xml.js`, sitemap, canonical URLs, `BaseHead`, social/OG image
  URLs, `package.json` name "blog").
- **Deployment:** `vercel.json` exists — confirm target (Vercel?), and what the
  deploy needs (build command, env vars).
- **Search backend:** if lute-search used a hosted backend (Meilisearch), note
  the env/config to strip once it's cut (coordinate with ticket #5).
- Output: a checklist of files + values to change for the domain/deploy swap.

## Answer

**Domain chosen: `arshath.me`.** The domain is **centralized** — RSS reads
`context.site`, `BaseHead.astro` builds canonical + OG/Twitter URLs from
`Astro.site`/`Astro.url`, and `@astrojs/sitemap` reads `site`. So one config
change propagates everywhere; no per-page canonical/OG edits.

### Domain swap — checklist

1. `astro.config.mjs:22` — `site: 'https://keliris.dev'`
   → `site: 'https://arshath.me'`. **This is the only real change** — it drives
   RSS, sitemap, canonical, and all OG/Twitter URLs automatically.
2. `public/robots.txt:4` — `Sitemap: https://keliris.dev/sitemap-index.xml`
   → `https://arshath.me/sitemap-index.xml`. (The only hardcoded domain string
   outside the config.)
3. `package.json:2` — `"name": "blog"` → `"arshath-me"` (cosmetic; not user-facing).

**Domain-in-labels (overlaps #2 — no action here):** `projects.astro:22`
(`keliris.dev/lute-search`, dies with #5) and `:63`
(`keliris.dev/articles/deep-note`, dies with the #2 rewrite). Any surviving
project card that shows a URL label must read `arshath.me/...`.

**Not this ticket (identity, overlaps #1/#8):** the `keliris` sweep also hit page
title strings ("… - Alexander Keliris"), the about bio, `Footer.astro`
copyright, `consts.ts` SITE_TITLE/DESCRIPTION, `Resume.astro` "Keliris
Consulting", and socials still pointing to `twitter.com/alexkeliris` +
`linkedin.com/…alexander-keliris` in `index.astro`/`about.astro`. These are
name/identity, not domain/deploy — covered by #1 (metadata, socials→`itizarsa`)
and #8 (about page). Flagged so the execution pass doesn't miss the socials.

### Deployment

- **Target: Vercel, static.** No `@astrojs/vercel` adapter and no `output` mode
  in `astro.config.mjs` → default static build to `dist/`; Vercel serves the
  static output. **No adapter to add.**
- **Build:** `npm run build` = `astro check && astro build` (Vercel auto-detects
  Astro). Output dir `dist/`. No custom build config needed in `vercel.json`.
- **Env vars (set in Vercel dashboard):** `PUBLIC_EMAIL` — read at **build time**
  by `about.astro` (mailto link); must be set for the prod build or the link is
  empty. That's the only required var. All Meili vars are stripped by #5.
  `PUBLIC_SITE_URL` in `.env.example` is **dead** — no code reads it (Astro uses
  `site:` from config, not env) → remove it (adds one line to #5's env cleanup).
- **`vercel.json` redirects are all dead:** the 6 redirects point at demo
  articles (`/aws-apigw-https-proxy`, `/meiliesearch` [note the typo],
  `/improving-spotify-tui`, `/spotify-tui`, `/rigel-theme`,
  `/shades-of-purple-vim`) that the article-wipe deletes. Clear them — set
  `redirects: []` or delete `vercel.json`. Re-add real shortlinks later if a post
  needs one.

### Search backend

Fully specified in #5: local Meilisearch docker only (`compose.yml`), no hosted
backend, `compose.yml` + `PUBLIC_MEILISEARCH_*` + `MEILI_MASTER_KEY` all deleted.
Nothing further here.
