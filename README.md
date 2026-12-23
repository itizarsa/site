# arshath.me

My personal site and blog — [arshath.me](https://arshath.me).

Built with [Astro](https://astro.build), styled with [Tailwind CSS](https://tailwindcss.com),
articles in Markdown/MDX with [Shiki](https://shiki.style) syntax highlighting.

## Credits

This site is a fork of [Rigellute/blog](https://github.com/Rigellute/blog) by
[Alexander Keliris](https://keliris.dev). The original theme has been
personalized (content, identity, projects, and a dark-only theme); the design
and structure are his.

## Dev

Install deps:

```bash
npm install
```

Create a local env file (only `PUBLIC_EMAIL` is used — it powers the about-page
mailto link at build time):

```bash
cp .env.example .env.local
```

Run the dev server:

```bash
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build   # runs `astro check` then `astro build` → ./dist
```

## Deploy

Static site on **Cloudflare Pages** (direct upload), infra in `alchemy.run.ts`:

```bash
npm run deploy      # arshath.me (CI runs this on every push to main)
npm run deploy:v1   # v1.arshath.me, from the v1 branch (manual)
```

## Tech

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [MDX](https://mdxjs.com)
- [Shiki](https://shiki.style)

## Updating syntax highlighting

I use a script to quickly test different Shiki themes.

- Find a VS Code theme in `.json` form (e.g. [Night Owl](https://github.com/sdras/night-owl-vscode-theme/blob/main/themes/Night%20Owl-color-theme.json)).
- Paste it into the theme file: `pbpaste > syntax-theme.json`
- Run the script to darken the background to match the site: `node scripts/syntax-theme.mjs`
