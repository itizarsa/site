# Wayfinder tracker (local-markdown)

This repo has no external issue tracker configured, so wayfinder uses local
markdown files. This file documents the convention so any session can operate
the map the same way.

## Layout

- `map.md` — the map. Labelled `wayfinder:map` in its frontmatter. The canonical
  index. Loaded once per session. Open tickets are **not** listed here — find
  them by query (see below).
- `tickets/NNN-slug.md` — one file per ticket (child issue of the map).

## Ticket frontmatter

```yaml
---
id: 3
title: Uses page content
type: wayfinder:grilling # research | prototype | grilling | task
status: open # open | closed
assignee: # empty = unclaimed; a name = claimed
blocked-by: [] # list of ticket ids that must be closed first
---
```

Body is `## Question` (+ `## Answer` appended on resolution).

## Wayfinding operations

- **Claim a ticket:** set `assignee:` to the dev's name, _before_ any work.
- **Blocking:** `blocked-by: [1, 2]`. A ticket is **unblocked** when every id in
  its `blocked-by` points at a ticket whose `status: closed`.
- **Frontier query** (takeable now):
  `open` tickets that are `unclaimed` (`assignee:` empty) and `unblocked`.
  ```sh
  grep -L 'status: closed' tickets/*.md   # then filter by empty assignee + closed blockers
  ```
- **Resolve:** append `## Answer` to the ticket body, set `status: closed`, and
  add a one-line pointer under the map's "Decisions so far".
