---
id: 2
title: Projects content
type: wayfinder:grilling
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Specify the `/projects` page content, carrying the v1 portfolio projects into
the theme's project-card format.

- Confirm the project list: COVID-19 dashboard, tic-tac-toe, URL shortener
  ("short"), portfolio site — add/drop/reorder as needed.
- For each: **name, one-line description, link (live/repo), and image or logo**.
  Screenshots exist in the `v1` branch (`assets/covid-19-dash.png`,
  `assets/tic-tac-toe.png`, `assets/short.png`, `assets/portfolio.png`) — decide
  which to reuse vs. refresh.
- Note how the theme's card expects images/logos (see `src/pages/projects.astro`
  and `src/images/logos/`) so the execution pass knows the target format.

## Answer

**Scope decision: one project.** Of the v1 portfolio, only **Tic Tac Toe** is
carried over. Covid 19 Dashboard, Shorten (dead Heroku link), and the
self-referential "portfolio" card are **dropped**. No new projects added — the
page launches with a single card.

### The `projects` array (replaces Keliris's 6 entries in `src/pages/projects.astro`)

```js
const projects = [
  {
    name: 'Tic Tac Toe',
    description: 'Pure and simple — Tic Tac Toe with JavaScript.',
    link: { href: 'https://ttt.arshath.me/', label: 'ttt.arshath.me' },
    logo: logoTicTacToe,
  },
]
```

- **Link:** live demo (playable), not the repo. Repo
  `github.com/itizarsa/tic-tac-toe` is intentionally not surfaced (card shows one
  link only).
- **Description:** v1 wording kept verbatim.

### Card icon (theme uses a 32×32 logo in a circle — NOT a screenshot)

- Generated: **[.wayfinder/assets/project-tic-tac-toe.svg](../assets/project-tic-tac-toe.svg)**
  — a tic-tac-toe grid with an X and O in the theme's cyan→teal gradient
  (`#00e1ff → #00ffc4`), matching the favicon mark.
- Execution: place at `src/images/logos/tic-tac-toe.svg`; import as
  `logoTicTacToe` and reference in the array above. The v1 screenshots
  (`assets/*.png`) are **not** used — wrong format for this card.

### Page copy (`SimpleLayout` props + `BaseHead` on `src/pages/projects.astro`)

- `BaseHead title`: **"Projects - Arshath"** (was "Projects - Alexander Keliris").
- `SimpleLayout title`: **"Things I've built"** (was "Things I've made and working on.").
- `SimpleLayout intro`: **"A small project I built while learning."**
  (replaces Keliris's long "tons of little projects…" paragraph, which
  overpromises for a single-card page).

### Execution cleanup

- Remove the now-unused logo imports for the dropped Keliris projects
  (`logoSpotify`, `logoStar`, `logoRledger`, `logoRedis`, `logoMusic`,
  `logoSound`) and their `src/images/logos/*` files if not reused elsewhere.
- Note: the Keliris "Lute Music Search" card linked `/lute-search` — its removal
  is covered by the **Removal spec (#5)** ticket; here it simply isn't in the
  new array.
