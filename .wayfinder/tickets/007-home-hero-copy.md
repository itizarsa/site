---
id: 7
title: Home hero copy
type: wayfinder:grilling
status: closed
assignee: Arshath
blocked-by: [1]
---

## Question

Write the home-page hero: the theme's big headline + intro paragraph + social
row (`src/pages/index.astro`).

- The **tagline** — Keliris's is "Software engineer, musician, lover of
  learning." with a gradient-highlighted word. Decide yours and which word gets
  the accent.
- The **intro paragraph** — a short first-person bio (his names focus areas:
  Rust/Zig/Go/TS/AWS + music). Decide yours.
- The **social row** — reuse the icons/handles settled in ticket #1.

Blocked on ticket #1 (identity): needs the name, professional framing, and
socials decided first.

## Answer

Grilled two forks (headline shape + intro focus); social row reused verbatim
from #1. Full replacement copy for the hero in `src/pages/index.astro`
(lines ~16–52).

### Headline (H1) — "Learner-forward", accent on "a lot in tech"

> Software engineer, lover of learning, and knows a little about **a lot in tech.**

The gradient span wraps **"a lot in tech."** (the trailing period lives inside
the span, same as Keliris's "learning."). Keep the existing classes:

```astro
<h1
  class="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl"
>
  Software engineer, lover of learning, and knows a little about <span
    class="inline-block bg-gradient-to-r from-[#00e1ff] to-[#00ffc4] bg-clip-text text-transparent"
  >
    a lot in tech.
  </span>
</h1>
```

### Intro paragraph — focus: Java / Spring / distributed systems

Facts sourced from resume ticket #4 (career start Spritle Jul 2020 → ~5 years;
all roles at SaaS companies) and identity #1 (Senior Backend Engineer, Chennai).
No fabricated specifics.

> I'm Arshath, a senior backend engineer based in Chennai, India. For the past
> five years I've built the backend systems and APIs behind SaaS products —
> mostly with Java and Spring — and I care most about making distributed systems
> reliable at scale. Outside the day job I'm endlessly curious, happiest when I'm
> learning a little about a lot.

Replace the `<p class="mt-6 …">` body verbatim; keep the wrapper classes.

### Social row — reuse #1 (three links, X replaces Twitter)

Replace the three `<SocialLink>`s (Keliris's `alexkeliris` / `Rigellute` /
`alexander-keliris` hrefs) with the `itizarsa` set. Order: X, GitHub, LinkedIn.

```astro
<SocialLink href="https://x.com/itizarsa" aria-label="Follow on X" icon={'x'} />
<SocialLink
  href="https://github.com/itizarsa"
  aria-label="Follow on GitHub"
  icon={'github'}
/>
<SocialLink
  href="https://www.linkedin.com/in/itizarsa"
  aria-label="Follow on LinkedIn"
  icon={'linkedin'}
/>
```

**Depends on #1's execution step:** the `icon={'x'}` prop needs the new `x` icon
wired in `SocialLink.astro` (X icon replacing Twitter) — that change is owned by
ticket #1, not repeated here.

### Cross-refs (no action in this ticket)

- The `<Photos />` between the hero and the Resume block is deleted by **#5**
  (home Photos removal) — the same `index.astro` edit pass drops its import + tag.
- The hero's headline uses the short name **"Arshath"** (per #1, single-word form
  allowed here); page `<title>`/metadata identity stays as #1 specified.
