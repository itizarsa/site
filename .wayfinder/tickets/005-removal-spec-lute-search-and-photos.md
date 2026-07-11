---
id: 5
title: Removal spec — lute-search + Photos strip
type: wayfinder:task
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Produce the exact deletion checklist for the two confirmed removals, so the
execution pass can delete cleanly without leaving dangling imports or routes.

**lute-search (cut entirely):**

- Enumerate every file/route/component/dependency it touches — starting from
  `src/pages/lute-search.astro`, `src/components/LuteSearch.tsx`, the
  `lute-search-refinements` article, and any nav links pointing to it.
- Identify the search backend it uses (e.g. Meilisearch — see the
  `meilisearch` article and any config/env/`store.ts`) and what removing it
  entails. Overlaps with ticket #6 (deployment/config).

**Photos strip (home only):**

- Identify the home Photos component/import (`src/components/home/Photos.astro`,
  its use in `src/pages/index.astro`) and the image assets it references.
- Confirm removal is home-only and note what the author-git revival would need.

This is AFK codebase inspection — no decision to make, just an accurate list.

## Answer

Full sweep done (`rg` over `src/`, `package.json`, config). Two verified facts
shaped the list: **`LuteSearch.tsx` is the site's only `.tsx` / React component**
(so the whole React stack goes dead with it), and the **5 Photos images are
referenced nowhere but `Photos.astro`**. `PUBLIC_EMAIL` is shared with
`about.astro` — it survives.

### A. lute-search — cut entirely

**Delete outright:**

1. `src/pages/lute-search.astro` — the `/lute-search` route.
2. `src/components/LuteSearch.tsx` — the React search component.
3. `public/lute-1.jpg` — OG image, referenced only by `lute-search.astro`
   (`image="/lute-1.jpg"`).
4. `compose.yml` — whole file is just the Meilisearch docker service.

**Edit:** 5. `.env.example` — delete 3 lines: `PUBLIC_MEILISEARCH_API_KEY`,
`PUBLIC_MEILISEARCH_HOST`, `MEILI_MASTER_KEY`. **Keep** `PUBLIC_EMAIL`
(used by `about.astro`) and `PUBLIC_SITE_URL`. 6. `package.json` — remove 5 deps used **only** by `LuteSearch.tsx`:
`@meilisearch/instant-meilisearch`, `react-instantsearch`,
`react-instantsearch-dom` (already dead — imported nowhere), `@headlessui/react`,
`clsx`. Then re-run `npm install` to regenerate `package-lock.json`.

**Backend (Meilisearch):** no hosted backend to decommission in this repo — it
was a local docker service (`compose.yml`) reading `MEILI_MASTER_KEY`. Deleting
the file + env vars is the full removal. The live index the demo pointed at is
the theme author's, not ours. → Nothing extra for ticket #6.

**React stack goes dead (overlaps #6 — config):** `LuteSearch.tsx` is the only
React component. After it's gone, remove `@astrojs/react`, `react`, `react-dom`
from `package.json`, and drop `react()` (line 23) + its import (line 4,
`import react from '@astrojs/react'`) from `astro.config.mjs`.

**Dangling refs that die with other tickets (no action here):**

- `src/pages/projects.astro` links `/lute-search` (the "Lute Music Search"
  project entry) and imports `logoMusic` (`../images/logos/music.svg`) for it —
  both vanish when **ticket #2** rewrites projects to Tic Tac Toe only. Ensure
  the rewrite drops the link + the now-unused `logoMusic` import.
- `/lute-search` prose links in the `meilisearch` and `aws-apigw-https-proxy`
  articles — both articles are wiped by the standing "wipe all 16 demo articles"
  scope, so the links die with them.
- `vercel.json` has **no** lute-search redirect (only a typo'd `/meiliesearch`
  article redirect — that's ticket #6's concern, not this one).

### B. Photos strip — home only (confirmed home-only)

`Photos` is imported/used **only** in `src/pages/index.astro`.

**Edit:**

1. `src/pages/index.astro` — remove line 5
   (`import Photos from '../components/home/Photos.astro'`) and line 53 (`<Photos />`).

**Delete:** 2. `src/components/home/Photos.astro`. 3. Five images referenced only by `Photos.astro` (verified used nowhere else):
`src/images/photos/{fashion-sd,portrait-female-sd,portrait-fashion-sd,portrait-beard,portrait-sd}.png`.

**Do NOT delete blind:** `src/images/photos/` also holds 6 unrelated images
(`keyboard.jpeg`, `lute-1.jpeg`, `pen-code.jpeg`, `portrait-female-sd-1.png`,
`rledger.png`, `spotify-tui-1.png`) — likely article assets, out of scope here.

**Revival:** `Photos.astro` + the 5 images live in the Rigellute/blog author
git — revivable from there (matches map Notes).
