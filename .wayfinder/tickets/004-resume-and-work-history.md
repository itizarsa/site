---
id: 4
title: Resume & work history
type: wayfinder:grilling
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Specify the home-page Resume/work-history block and the downloadable resume.

- The theme's home `Resume` component (`src/components/home/Resume.astro`) lists
  work entries with company logos + dates. Decide your entries (company, role,
  logo, start/end) or whether to simplify the block.
- Which **resume PDF** to link/download. v1 shipped `assets/Arshath-Resume.pdf`
  (commit history mentions "Resume v4"); decide the current file and where it
  lives in `public/`.

## Answer

**Source:** work history taken from Arshath's LinkedIn (`in/itizarsa`) —
authoritative and current (the git `Arshath-Resume.pdf` is from 2021 and stale).
LinkedIn was fetched-blocked (HTTP 999); Arshath supplied the Experience section
directly.

### Work-history entries — **four roles**, most-recent-first

Replace Keliris's 10-entry `resume` array in `src/components/home/Resume.astro`
with these. The `Role` component shows **year granularity only**.

```js
const resume = [
  {
    company: 'FYNXT',
    title: 'Senior Software Engineer',
    logo: logoFynxt,
    start: '2025',
    end: { label: 'Present', dateTime: new Date().getFullYear().toString() },
  },
  {
    company: 'Emitrr',
    title: 'Senior Software Engineer',
    logo: logoEmitrr,
    start: '2024',
    end: '2025',
  },
  {
    company: 'Superfans.io',
    title: 'Senior Software Development Engineer',
    logo: logoSuperfans,
    start: '2021',
    end: '2024',
  },
  {
    company: 'Spritle Software',
    title: 'Software Engineer',
    logo: logoSpritle,
    start: '2020',
    end: '2021',
  },
]
```

Precise dates (for reference; not shown by the component): FYNXT Mar 2025–Present ·
Emitrr Aug 2024–Feb 2025 · Superfans.io (formerly Vajro) Dec 2021–Jul 2024 ·
Spritle Software Jul 2020–Nov 2021. All Chennai/India.

- **Dropped:** Zen Class (Dec 2019–Apr 2020 bootcamp trainee) — not on LinkedIn,
  omitted to keep the list to real employment.
- **Title note:** LinkedIn shows the FYNXT title as "Senior Software Engineer";
  used verbatim. Arshath's self-framing "Senior Backend Engineer" (identity
  ticket #1) is a separate descriptor and stays as-is on the hero/about.

### Company logos (all four need sourcing — none of the repo's Keliris logos apply)

Execution must add logos to `src/images/logos/` and wire the imports
(`logoFynxt`, `logoEmitrr`, `logoSuperfans`, `logoSpritle`). Source each from the
company's site/press kit or high-res favicon:

- **FYNXT** — navy square wordmark (fynxt.com).
- **Emitrr** — black/gold dot-grid "r" mark (emitrr.com).
- **Superfans.io** — purple "S" hexagon (superfans.io; formerly Vajro).
- **Spritle** — "SPRITLE" wordmark (spritle.com).

Use the theme's `iconStyle` (white bg + `3px` padding, as Keliris did for the
fintech/Hive logos) for any logo that needs a light backdrop. **Fallback** if a
clean logo can't be sourced: a generated monogram tile (company initial) in the
site's zinc/gradient style, matching the favicon treatment.

### Downloadable résumé — **no button** (theme default kept)

The theme's Resume block has no "Download CV" button; not adding one.
Rationale: the only existing PDF (`Arshath-Resume.pdf`, 2021) is stale — wrong
title and missing 3 of the 4 current roles — so linking it would mislead, and no
fresh PDF was provided. The work-history list plus the LinkedIn social link
(settled in identity ticket #1) cover the need. **Reversible:** if Arshath
provides an updated PDF later, drop it in `public/` and add a button — decision
was deferred (AskUserQuestion timed out; default taken).
