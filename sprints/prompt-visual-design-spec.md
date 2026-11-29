# Claude Code task: build the master visual design specification

## What to build

Create **one** new design document — `design-docs/10-visual-design-spec.md` — that
defines the visual look of every character, monster, echo creature, port, and ship
location across all eight chapters of *The Last Bites*. This is a **specification
document only**. Do not write or modify any game code. The purpose is to give future
build sprints a single authoritative visual bible to draw procedural pixel art from.

## Before you write anything: read the sources

Read all of these first. The chapter outlines are the primary source of truth for
what exists; the other docs supply style rules and any designs already locked.

- `design-docs/01-story-bible.md` — characters, world, themes
- `design-docs/03-art-and-aesthetic.md` — visual registers (A/B/C), single-light-source
  rule, "7th Guest darkness," Pip's two registers, palette discipline
- `design-docs/08-character-reference-sheets.md` — character designs already locked
- `design-docs/visual-research-tracker.md` — period/place research per chapter
- `game/character-gallery.html` — canonical who-appears-in-which-chapter reference
- `design-docs/art-checklist.md` — Ch1 asset status (note: partly stale; verify against
  current `game/index.html` where it matters)
- All eight chapter outlines:
  `ch01-cabin-646-outline.md`, `ch02-tallinn-outline.md`, `ch03-southampton-outline.md`,
  `ch04-turkiye-outline.md`, `ch05-south-africa-outline.md`, `ch06-indonesia-outline.md`,
  `ch07-brazil-outline.md`, `ch08-greenpoint-outline.md`
  (confirm exact paths/filenames in the repo before reading)

## Document structure

Organize **by chapter**, with a shared ship section first, since the Mnemosyne recurs
across chapters and you'll want one place to look up each ship location.

```
# 10 — Visual Design Specification

## How to use this doc
(One paragraph: this is the visual source of truth for procedural pixel-art build
sprints. Specs serve the story. Conflicts with 01-story-bible.md resolve in the bible's
favor — flag them.)

## Style anchors (summary)
(Brief recap of the registers and rules from 03-art-and-aesthetic.md so a build sprint
doesn't have to re-read that doc. A few sentences, then point to doc 03 as authoritative.)

## The Mnemosyne (shared across chapters)
For each ship location that appears anywhere in the game:
- Cabin 646, the Hallway, Grandparents' Cabin, Dark Corridor/Stairwell, Kitchen,
  Observation Deck, plus any later-appearing locations the outlines name
  (e.g. Henrik's quarters, the dining room — include only if an outline references them).
- Note current build status where known (shipped procedural vs. not built).

## Chapter 1 — Cabin 646
## Chapter 2 — Tallinn
... through ...
## Chapter 8 — Greenpoint
```

Within **each chapter section**, cover:

- **Port / setting** — the environment(s) the chapter takes place in. Architecture,
  era, palette, dominant light source, mood, time of day, weather. Pull period and
  place detail from `visual-research-tracker.md` where it exists.
- **Characters introduced this chapter** — the chef, any humans, the recurring cast as
  they appear here. Silhouette, palette, key identifying features, sprite scale relative
  to Pip, animation notes if the outline implies movement.
- **Monster** — the chapter's folkloric figure. Its distinct visual register (per the
  decisions log, each monster must read differently — NOT a variant of Pocong's smoke).
  Silhouette, palette, signature visual marker, how it manifests and recedes.
- **Echo creatures** — the ambient ghost-animals/lore creatures for this chapter's
  traversal, if any.
- **Cinematics** — any chapter-specific cinematic compositions the outline calls for,
  at a visual level (not the dialogue).

## Three rules for handling source material

1. **When the outline specifies it, cite it.** Quote or summarize with the source
   filename so a build sprint can trace it back.
2. **When it's reasonably inferable from context, mark it `ASSUMPTION:`** so Julia can
   confirm or override. Do not present assumptions as settled canon.
3. **When it's genuinely undefined, mark it `OPEN QUESTION:`** rather than inventing
   story or character detail. Collect all open questions into a short list at the end of
   the doc as well, so they're easy to scan.

Do not invent characters, monsters, recipes, or places that aren't in the outlines or
bible. Chapters 6 and 7 in particular have open elements (port, recipe, folkloric
figure may be TBD) — where that's the case, say so and spec only what's defined.

## Cross-references and the decisions log

- At the end, add a short **cross-reference** note pointing to the docs this supersedes
  or complements (`art-asset-list.md`, `art-checklist.md`, `08-character-reference-sheets.md`,
  `visual-research-tracker.md`) and how they relate.
- Add a **Decisions Log entry** in `design-docs/06-roadmap-and-open-questions.md` recording
  that doc 10 was created, what it covers, and the date.
- Surface any **discrepancies** you find between the chapter outlines, the character
  gallery, and the reference sheets — don't silently reconcile them; list them as open
  questions for Julia.

## Standing constraints

**Do NOT download or install any packages.** No `npm install`, `pip install`,
`brew install`, `npx --yes`, or any third-party software — ever. As of mid-2026 the
supply-chain risk is acute: multiple widely-used npm and pip packages have been found
compromised, so assume anything not already on the system is potentially corrupted. This
task is a pure documentation task and needs nothing beyond `git`, `gh`, and standard
tools. If you think you need to install something, stop and ask Julia.

**Track this work in GitHub issues** against `juliatetrud/thelastbites` only, via `gh`:
- Open a parent issue at the start: title "Build master visual design spec (doc 10)",
  labels `design-doc` (create the label if it doesn't exist) and `documentation`.
- File each surfaced discrepancy or open question as its own issue with an
  `open-question` label, linked to the parent.
- Close the parent issue with the commit SHA when the doc is committed.
- File issues against this repo only — never any other repo.

## Definition of done

- `design-docs/10-visual-design-spec.md` exists, organized as above, covering the shared
  ship section plus all eight chapters to the extent the outlines define them.
- Specified detail is cited; inferred detail is marked `ASSUMPTION:`; undefined detail is
  marked `OPEN QUESTION:` and collected in an end-of-doc list.
- No game code was modified.
- Decisions Log entry added to doc 06.
- GitHub parent issue opened and open-question issues filed; parent closed on commit.
- Committed in a single commit. Commit message:
  `Add doc 10: master visual design specification (per-chapter, ship-shared section).`

## Then stop

Report back: the doc's section list, a count of ASSUMPTION and OPEN QUESTION markers,
the discrepancies you surfaced, and the issue numbers created. Do not start any other
work. Wait for Julia's direction.
