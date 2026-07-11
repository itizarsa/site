---
label: wayfinder:map
title: Migrate site to the Rigellute/blog Astro theme
---

# Migrate site to the Rigellute/blog Astro theme

> **✅ Map complete (2026-07-11).** All 9 tickets closed; frontier empty; no fog
> remaining. The decision spec is fully charted — the way to the destination is
> clear. Next is the execution pass (out of scope; a separate effort).

## Destination

A **decision spec** — a handoff doc covering every change needed to turn the
Keliris theme (already copied into `src/`) into Arshath's personal site/blog.
No files are edited during this map; execution (editing files, writing article
bodies, deploying) is a separate effort that begins once the spec is complete.

## Notes

- **Planning only.** Each ticket resolves a decision; the map ends when every
  change is decided and ready to hand off. Do not edit site files while working
  the map.
- **Skills to consult:** `/grilling` + `/domain-modeling` for decision tickets;
  `/prototype` for shape/look questions; `/research` for docs/codebase sweeps.
- **Old site** lives in the `v1` branch (a static single-page portfolio:
  `index.html`, project screenshots, resume PDF). It is the source for carried-
  over assets. Theme author's git is the source for reviving anything removed.
- **Standing scope decisions** (made while charting — constraints, not tickets):
  - Keep the theme's look 1:1 — palette, fonts, cyan→teal hero gradient. No
    design changes.
  - Cut `/lute-search` entirely (page + search component + backend).
  - Remove the Photos strip from the home page (revivable from author git).
  - Wipe all 16 demo articles — the blog launches empty, seeded only by the
    "Hello world!" first post.
  - Carry v1 projects (COVID-19 dashboard, tic-tac-toe, URL shortener,
    portfolio) into the theme's project-card format.
  - Keep the `/uses` page.

## Decisions so far

<!-- one line per closed ticket; zoom the link for detail -->

- [Site identity & metadata](tickets/001-site-identity-and-metadata.md) — Arshath H, Senior Backend Engineer, Chennai; `SITE_TITLE`/`SITE_DESCRIPTION` set; socials all `itizarsa` (X icon replaces Twitter); portrait from `~/Documents/Arshath/Potrait.jpg`; favicon + OG image generated (cyan→teal "A" mark).
- [Projects content](tickets/002-projects-content.md) — one project only: Tic Tac Toe (live demo link, v1 description); Covid/Shorten/portfolio dropped; generated gradient grid icon; page heading "Things I've built".
- [Uses page content](tickets/003-uses-page-content.md) — four sections (Languages / Backend & Infra / Workstation / Dev Tools), one-line blurbs drafted for all 20 tools; full content swap, no component changes.
- [Resume & work history](tickets/004-resume-and-work-history.md) — four roles from LinkedIn (FYNXT / Emitrr / Superfans.io / Spritle), Zen Class dropped; company logos to be sourced in execution; no Download-CV button (stale PDF, default taken).
- [First blog post — "Hello world!"](tickets/009-first-blog-post-hello-world.md) — `.md`, genuine welcome-post angle. `src/content/article/hello-world.md`; frontmatter title/description/pubDate only (OG falls back to #1's default). Draft copy written, exercises headings/blockquote/list/inline+fenced-Java code (Shiki)/links/hr/emphasis; table + inline image flagged optional. Gotcha recorded: `heroImage`/`socialImage` aren't rendered in-body, only used for OG.
- [About page content](tickets/008-about-page-content.md) — H1 "I'm Arshath — a backend engineer who loves figuring out how things work."; five-paragraph narrative (self-taught origin → Spritle/Vajro/Emitrr/FYNXT arc from #4 → Java/Spring/distributed-systems focus → curious-generalist personal note → tech-invite closer); BaseHead title/desc localized; portrait + `itizarsa` social/mail row reuse #1. Full copy in ticket.
- [Home hero copy](tickets/007-home-hero-copy.md) — headline "Software engineer, lover of learning, and knows a little about **a lot in tech.**" (gradient on "a lot in tech"); intro is a first-person Senior Backend Engineer / Chennai / Java-Spring-distributed-systems / ~5yrs bio (facts from #4); social row reuses #1's `itizarsa` X/GitHub/LinkedIn set. Exact JSX in the ticket.
- [Domain & deployment config](tickets/006-domain-and-deployment-config.md) — domain = **arshath.me**; centralized, so only `astro.config.mjs` `site:` + `robots.txt` sitemap + `package.json` name change (RSS/sitemap/canonical/OG all derive from `site:`). Deploy = Vercel static, no adapter, build `astro check && astro build`→`dist/`; only build env var is `PUBLIC_EMAIL` (`PUBLIC_SITE_URL` is dead — drop it). `vercel.json`'s 6 redirects all point to wiped articles → clear them.
- [Removal spec — lute-search + Photos strip](tickets/005-removal-spec-lute-search-and-photos.md) — exact delete list. lute-search: delete `lute-search.astro`, `LuteSearch.tsx`, `public/lute-1.jpg`, `compose.yml`; drop 5 Meili/react-instantsearch/headlessui/clsx deps + 3 env vars (keep `PUBLIC_EMAIL`). React stack goes dead (only `.tsx` in repo) → also drop `@astrojs/react`+react+react-dom and `react()` in astro.config (overlaps #6). Photos: home-only — edit `index.astro`, delete `home/Photos.astro` + 5 images.

## Not yet specified

<!-- in-scope fog not yet sharp enough to ticket -->

_(none — all currently-visible decisions are ticketed)_

## Out of scope

<!-- ruled beyond the destination; never graduates -->

- **The execution pass** — actually editing files, writing article bodies, and
  deploying. A separate effort that starts once this spec is done.
