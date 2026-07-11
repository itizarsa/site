---
id: 9
title: First blog post — "Hello world!" feature showcase
type: wayfinder:prototype
status: closed
assignee: Arshath
blocked-by: []
---

## Question

Spec the "Hello world!" launch post, whose job is to exercise the theme's full
article feature set so the blog isn't empty and the formatting is proven.

- Decide which features it must demonstrate: headings, code blocks (Shiki custom
  theme), images/hero image, `.mdx` components, links, lists, blockquotes,
  tables — whatever the theme supports (see `src/content/config.ts` schema and
  the layouts).
- Decide format (`.md` vs `.mdx`), frontmatter values (title, description,
  pubDate, heroImage, socialImage), and the outline of what the post says.
- Output: a post spec / outline the execution pass can write from. Rough
  prototyping welcome (`/prototype`).

## Answer

Decided: **`.md`** (markdown-only) + **genuine welcome post** angle. Grounded in
the real schema (`src/content/config.ts`) and `ArticleLayout.astro`.

**Feature-set reality check (what actually renders):**

- Body styled by Tailwind Typography (`Prose.astro` → `prose dark:prose-invert`)
  → headings, lists, blockquotes, **tables**, links, inline code, `<hr>`,
  emphasis, images all styled for free.
- Code blocks → Shiki with the custom `syntax-theme.json`.
- **`heroImage`/`socialImage` are NOT rendered in the article body** —
  `ArticleLayout` uses them only for the OG/social preview image. A _visible_
  image must be an inline markdown `![alt](./img.png)`.
- MDX components are out of scope by the `.md` choice (pipeline untouched, so
  MDX still works; just not exercised by this post).

### Location & format

`src/content/article/hello-world.md` (flat `.md`, matching e.g.
`setup-rust-github-actions.md`). Promote to `hello-world/index.md` only if an
optional co-located image is added (see extras).

### Frontmatter (schema-valid; all required keys present)

```yaml
---
title: 'Hello, world!'
description: "My first post — why I'm starting this blog and what to expect."
pubDate: '2026-07-11' # set to actual launch date at execution
---
```

`heroImage`/`socialImage` omitted → the post's OG image falls back to the site
default from #1 (`og-default.png`). Add a co-located `socialImage` only if a
custom share card is wanted.

### Body — draft copy (ready to paste; do NOT add an `# h1` — the layout renders `title` as the h1)

> Every program a developer writes starts with two words, so it feels right to
> start this blog the same way.
>
> I'm Arshath, a backend engineer from Chennai. I spend my days building
> distributed systems in Java and Spring, and I've decided to start writing about
> the things I learn along the way. If you want the longer version of who I am,
> there's an [about page](/about) for that.
>
> ## Why start a blog?
>
> Mostly because writing forces me to actually understand things.
>
> > "Writing is nature's way of letting you know how sloppy your thinking is."
>
> Half the time I _think_ I understand a system until I try to explain it — and
> that gap is exactly what I want to close in public.
>
> ## What to expect
>
> No fixed schedule, but the topics will circle around:
>
> - Distributed systems and backend architecture
> - Java, Spring, and life on the JVM
> - Things I broke, and what fixed them
> - The occasional rabbit hole — I like knowing a little about a lot
>
> ## And, obligatorily
>
> It wouldn't be a first post without it. Here it is in the language I spend most
> of my time in — rendered with this site's custom syntax theme:
>
> ```java
> public class Main {
>     public static void main(String[] args) {
>         System.out.println("Hello, world!");
>     }
> }
> ```
>
> That one line — `System.out.println` — is where a lot of us started. This blog
> is where the next part goes.
>
> ---
>
> Thanks for reading. You can find me on [GitHub](https://github.com/itizarsa)
> and [X](https://x.com/itizarsa) — come say hi.

**Features this exercises:** `##` headings, paragraphs, blockquote, unordered
list, inline code, fenced Java code block (Shiki + custom theme), links (internal
`/about` + external socials), `<hr>`, and emphasis. That's the full markdown
surface bar two.

### Optional showcase extras (add only if you want 100% coverage — each is mildly forced for a genuine post)

- **Table** — the two elements not covered above are tables and inline images.
  For tables, a small "what/when" grid can be dropped into "What to expect", but
  it reads contrived; include only to prove table styling.
- **Inline image** — co-locate an image and `![alt](./img.png)` (this promotes
  the post to `hello-world/index.md`). Skip unless a natural image exists.
- **`### h3`** — nest a subsection under any `##` if depth is wanted.

Socials use the `itizarsa` handles settled in #1.
