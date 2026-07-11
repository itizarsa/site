---
id: 1
title: Site identity & metadata
type: wayfinder:grilling
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Decide the core identity values that the whole site keys off, currently set to
Keliris's:

- **Name** and how it's displayed (site owner, author byline).
- **`SITE_TITLE`** and **`SITE_DESCRIPTION`** (`src/consts.ts`).
- **Social links** — which platforms (Twitter/X, GitHub, LinkedIn, …), the
  handles/URLs, and which icons the theme's `SocialLink` supports.
- **Favicon** and any logo/avatar.
- **Portrait image** — the theme uses a portrait on home/about
  (`src/images/portrait*.jpg`). Which image, sourced from where.

This ticket collects the values and names the assets to provide. It is the root
decision — the Home hero copy and About page both draw on the name, framing,
and voice settled here.

(Domain lives in ticket #6; long-form bio in #8; hero tagline in #7.)

## Answer

**Identity framing (the line everything keys off):**

> Software engineer, lover of learning, and knows a little about a lot of things.

Role: **Senior Backend Engineer**. Location: **Chennai, India**.

### Name & byline

- Full name: **Arshath H**.
- Author byline / site owner: **Arshath H** (short form **"Arshath"** acceptable
  where a single word reads better, e.g. the hero headline — see ticket #7).

### `src/consts.ts` values (replace Keliris's verbatim)

- `SITE_TITLE = 'Arshath — Software Engineer'`
  - Used as: browser tab `<title>` on every page (`RootLayout` → `BaseHead`),
    social-preview title (`og:title` / `twitter:title`), and RSS feed title
    (`src/pages/rss.xml.js`).
- `SITE_DESCRIPTION = "I'm Arshath, a Senior Backend Engineer based in Chennai, India. I love learning and knowing a little about a lot of things."`
  - Used as: meta description, social-preview description, RSS feed description.

### Social links

Handle is **`itizarsa`** everywhere. The theme's `SocialLink` currently supports
exactly three icons (`twitter`, `github`, `linkedin` — see
`src/components/home/SocialLink.astro` and `about/SocialLink.astro`).

| Platform    | URL                                    | Icon                    |
| ----------- | -------------------------------------- | ----------------------- |
| GitHub      | `https://github.com/itizarsa`          | `github` (exists)       |
| X (Twitter) | `https://x.com/itizarsa`               | **new `x` icon needed** |
| LinkedIn    | `https://www.linkedin.com/in/itizarsa` | `linkedin` (exists)     |

**Execution change:** replace the Twitter icon with an **X icon**. Add
`src/components/icons/X.astro` (or rename `Twitter.astro`) and update the `icons`
map key from `twitter` to `x` in **both** `SocialLink.astro` files, then update
the `icon={'twitter'}` prop usages (home `src/pages/index.astro`; about page).
The old `alexkeliris` / `Rigellute` / `alexander-keliris` hrefs are fully
replaced by the `itizarsa` URLs above.

### Portrait image

- Source file: **`/Users/arsa/Documents/Arshath/Potrait.jpg`** (studio headshot,
  black shirt, grey backdrop — provided by Arshath).
- Execution: copy into `src/images/`, replacing the Keliris portraits used on
  home and About. Retire `portrait.jpg`, `portrait2.jpeg`, `portrait2-bw.jpeg`.

### Favicon + default OG image — **generate** (not carried over)

Match the theme's hero gradient `#00e1ff → #00ffc4` (cyan→teal) on a zinc-900
(`#18181b`) ground. Design assets produced during this ticket:

- Favicon: **[.wayfinder/assets/favicon.svg](../assets/favicon.svg)** — "A"
  monogram in the gradient on a rounded dark tile. Execution: rasterize to
  `public/favicon.ico` (16/32/48) + a 180×180 `apple-touch-icon.png`; replace
  Keliris's `public/favicon.ico`.
- OG default share image: **[.wayfinder/assets/og-card.svg](../assets/og-card.svg)**
  — "Arshath / Senior Backend Engineer" text card, 1200×630. Execution:
  rasterize to `public/og-default.png` and update `BaseHead.astro`'s default
  `image` prop (currently `/helmet.png`, Keliris's) to point at it. Retire
  `public/helmet.png`.

### Downstream unblocks

This closes the root identity dependency for **Home hero copy (#7)** and
**About page content (#8)** — both may now proceed (name, framing, socials,
portrait all settled here).
