# Arshath's personal site — agent guide

Personal site + blog built with **Astro 7**, styled with **Tailwind v4**,
deployed on **Cloudflare Pages**.

## Toolchain

- **Node `24.18.0`**, pinned in `.node-version` (read by mise / nvm / fnm and by
  Cloudflare Pages). There is no `.mise.toml` — the version file is the single
  source of truth. Astro 7 requires Node ≥ 22.12.
- Install with `npm install`.

## Commands

- `npm run dev` — local dev server.
- `npm run build` — `astro check` then `astro build` (what Cloudflare runs).
- `npm run check` — typecheck only (`astro check`).
- `npm run fmt` — format with Prettier.

## Before committing

A **pre-commit hook** (`.githooks/pre-commit`, wired via `core.hooksPath` in the
`prepare` script) runs `npm run check`. Keep it green; bypass only with
`git commit --no-verify`. This replaces the old CI lint (there is no CI).

## Formatting

Use **Prettier** (`prettier-plugin-astro` + `prettier-plugin-tailwindcss`).
Do **not** switch to Biome — its `.astro` support is experimental and this repo
is overwhelmingly `.astro` files.

## Content collections

- Articles live in `src/content/article/*.{md,mdx}`.
- The collection is defined in `src/content.config.ts` using the **Content Layer
  API** (`glob()` loader). Use `entry.id` (not `entry.slug`) and render bodies
  with `render(entry)` from `astro:content`.

## Social / OG images

- Cards are generated at build by **Satori + resvg** in `src/lib/og.ts`, served
  from the `/og-default.png` and `/og/[slug].png` endpoints. Every article gets
  its own card automatically; override per-article via `socialImage` frontmatter.
- All page `<head>` meta (OG, Twitter, JSON-LD, RSS discovery) is centralized in
  `src/components/BaseHead.astro`; brand constants live in `src/consts.ts`.

## Caching

- `src/lib/asset-version.ts` hashes the branded-asset sources and appends
  `?v=<hash>` to favicon / icon / OG URLs so redesigns bust caches automatically.
- `public/_headers` serves content-hashed `/_astro/*` assets as `immutable`
  (overrides Cloudflare Pages' `must-revalidate` default).

## Icons

After editing `public/favicon.svg`, regenerate the raster icons with
`node scripts/gen-icons.mjs`.
