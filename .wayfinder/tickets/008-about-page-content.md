---
id: 8
title: About page content
type: wayfinder:grilling
status: closed
assignee: Arshath
blocked-by: [1]
---

## Question

Write the long-form `/about` page (`src/pages/about.astro`) — the theme's is a
multi-paragraph personal narrative with a portrait.

- Decide the narrative: who you are, background, what you do, personal notes.
- Reuse the portrait/identity settled in ticket #1.
- Prototyping the structure/voice is welcome (`/prototype`) before drafting.

Blocked on ticket #1 (identity): needs name, framing, and portrait decided
first.

## Answer

Grilled three forks: origin = **self-taught**, personal close = **curious
generalist**, H1 = **curiosity-led**. Career arc drawn from resume #4 (Spritle →
Vajro/Superfans → Emitrr → FYNXT, all Chennai, Java/Spring/distributed systems);
no fabricated anecdotes. Full replacement content for `src/pages/about.astro`.

### H1 (curiosity-led)

> I'm Arshath — a backend engineer who loves figuring out how things work.

Replaces the Keliris H1 (line 37); keep the wrapper `<h1>` classes.

### Narrative — five paragraphs (replace lines 40–68 verbatim)

> I got into software the self-taught way — following my curiosity into code,
> then teaching myself whatever the next problem demanded. That habit of pulling
> things apart to understand them from first principles is still how I work today.

> My first full-time role was as a software engineer at Spritle Software in
> Chennai, where I cut my teeth shipping real products. From there I moved into
> senior engineering roles at a run of SaaS companies — Vajro (now Superfans.io)
> and Emitrr — building and scaling the backends behind products used by
> thousands of businesses.

> Today I'm a Senior Software Engineer at FYNXT, a fintech platform, where I work
> on the backend systems and APIs at the core of the product. What I care about
> most is distributed systems — making them reliable, correct, and fast at
> scale — mostly with Java and Spring.

> Outside the day job I'm an incurable generalist. I like knowing a little about
> a lot: I'll happily fall down a rabbit hole on something with no bearing on my
> work, just to see how it fits together. Learning is the part of this job — and
> this life — I enjoy most.

> Talk to me about Java, Spring, distributed systems, APIs, databases, and system
> design — or honestly, whatever you're currently obsessed with.

### BaseHead (lines 13–17)

- `title="About - Arshath"`
- `description="I'm Arshath, a backend engineer from Chennai, India who loves figuring out how things work."`

(Page-local props — separate from the site-wide `consts.ts` values #1 set.)

### Portrait (lines 5, 27) — owned by #1

- `import portraitImage from '../images/portrait2-bw.jpeg'` → point at the new
  portrait #1 specified (from `~/Documents/Arshath/Potrait.jpg`, copied into
  `src/images/` during #1's execution). Retire `portrait2-bw.jpeg`.
- `alt="Portrait of Alexander Keliris"` → `alt="Portrait of Arshath"`.

### Social + mail row (lines 73–96) — reuse #1

Same `itizarsa` set as the hero (#7), X icon replacing Twitter, plus the existing
mail link (unchanged mechanism — `mailto:${email}` from `PUBLIC_EMAIL`):

```astro
<SocialLink href="https://x.com/itizarsa" icon={'x'}>Follow on X</SocialLink>
<SocialLink href="https://github.com/itizarsa" icon={'github'} class="mt-4">
  Follow on GitHub
</SocialLink>
<SocialLink
  href="https://www.linkedin.com/in/itizarsa"
  icon={'linkedin'}
  class="mt-4"
>
  Follow on LinkedIn
</SocialLink>
<SocialLink
  href={`mailto:${email}`}
  icon={'mail'}
  class="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
>
  {email}
</SocialLink>
```

The `icon={'x'}` swap depends on #1's `SocialLink.astro` icon change (X replaces
Twitter) — owned there, not repeated. `PUBLIC_EMAIL` must be set at build (see #6).
