# Sprint R03: Gallery Population — Chapters 2–4

## Goal

Design every Ch2–Ch4 character, creature, and environment that is missing from the
canonical galleries, so the galleries become the complete source of truth those chapters'
art-reconciliation sprints (R05–R07) derive from.

## Definition of done

- Every asset below exists in `character-gallery.html` or `environment-gallery.html` as a
  named, namespaced draw function, rendered on the gallery page, marked `designed: true`,
  and tagged with its canonical `CH#-TYPE-##` ID from `design-docs/art-asset-master-list.md`.
- All gallery art obeys the codified doctrine: no black outlines, locked palette,
  value-step + soft contour shading, single warm interior light, correct scale per the
  Scale Anchor table in `03-art-and-aesthetic.md` (echo-creature exceptions: echo-fish
  0.25–0.30 H, echo-deer 0.35–0.40 H, echo-cats 0.20–0.22 H).
- Function names are chapter-namespaced where a character or variant is chapter-specific
  (e.g. `drawLeidaStanding`, `drawFrozenPatuCh4`) — no duplicate base names.
- `node --check` passes on gallery-extracted JS; galleries render with no console errors.
- **Julia reviews both galleries in-browser and approves each asset** before R05–R07 run.
  Off-model notes become fix-commits inside this sprint, not deferred.
- One GitHub issue; per-chapter asset checklists inside it; Sprint History row + Decisions
  Log in the same commit as the final gallery state. Pushed clean.

## Asset list (from the ch2/ch3/ch4 build audits)

**Chapter 2 — Käsmu, Estonia** (`ch2-build-audit.md`)
- Characters: **Haldjas** (amber sparkle cluster, drift animation), **Leida** (elderly
  Estonian grandmother, blue headscarf, cream apron). Pätu already canonical (Sprint 00).
- Environments: Ch2 lower deck (portholes, candles, pan aura); Käsmu village (coastal fog,
  birch, altar stone, cottage door, geraniums); cottage interior (pine, stove, table,
  window geraniums, dried herbs).
- Cinematic frames: object-memory-pan; lunchbox-taste (winter schoolhouse).

**Chapter 3 — Southampton, England** (`ch3-build-audit.md`)
- Characters: **Sandy** (brash, ghost-translucent, brighter than Pip), **Caitlin** (blond
  pixie cut), **Robert** (tallest, muscular, brown hair), **Archie** (tall, skinny),
  **Bibi** (shortest, long brown hair), **Max & Gus** (pair), **Edie** (ghost-translucent,
  apron, headscarf), **Michel pair**, **Black Shuck** (massive, glowing red eyes),
  **fish-echo**, **echo-deer**.
- Environments: Ch3 lower deck (crimson carpet, sea-blue portholes); dockyard (streetlamp
  amber, cranes, moored boat, Edie's wine shop); Bevois Street (row houses, Dundee house
  glow, newsstand); Sandy's kitchen (yellow walls, range, pine table, fridge drawing,
  hoodie on chair).
- Cinematic frame: curry-taste-memory (warm yellow POV, family at table, Sandy ghost).

**Chapter 4 — Istanbul, Türkiye** (`ch4-build-audit.md`)
- Characters: **Muhittin** (young, curly dark hair, apron), **Omer**, **Brian**,
  **Karakoncolos** (tall shadow figure, hollow face, cold-breath pulse), **frozen-Pätu**
  variant (ice-encased tabby, frost glint), **echo-cat**.
- Environments: cat alley (narrow stone, amber window beacon); frozen square (cobblestone,
  snow, dying brazier, frozen fountain, snowfall); Muhittin's kitchen (wood-fired oven,
  İznik tile, roasted peppers, rising bread, spice shelf).
- Cinematic frame: muhammara-orchard (autumn orchard, golden glow, grandmother + two boys,
  walnuts).

## Context from design docs

- Doctrine: `03-art-and-aesthetic.md`, `11-pixel-craft-and-elaboration.md`,
  `12-character-pixel-anatomy.md`, `patch-03-art-aesthetic-registers.md` (threat vs. warm
  registers — Black Shuck and Karakoncolos are full-threat register; chefs and families are
  warm register).
- `08-character-reference-sheets.md` — existing prose refs; gallery draw functions become
  the visual canon that supersedes prose once approved.
- Pipeline: gallery functions live in the shared art source
  (`gallery-shared-source-design-spec.md`, `art-source.js` → `node build.js`).

## Implementation notes

- Work chapter by chapter; one commit per character/environment group.
- Where GOAL-1 already produced in-game draw code for these (it did, unaudited), the
  gallery version may *start* from that code but must be brought fully on-doctrine in the
  gallery. The gallery version then becomes canonical; the in-game copy gets replaced in
  R05–R07, not here.
- Monsters get their register treatment designed here (per the Pocong-smoke precedent:
  each monster's threat treatment is distinct — no smoke-variant reuse).
- No downloads, no reference-image fetching. Work from the reference sheets and outlines.

## Files to create or modify

- `character-gallery.html`, `environment-gallery.html` (via `art-source.js` +
  `node build.js` per the shared-source pipeline)
- `design-docs/art-asset-master-list.md` (mark designed IDs)
- `design-docs/08-character-reference-sheets.md` (note "gallery canonical" per entry)
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History + Decisions Log)

## Out of scope

- Porting anything into `game/index.html` (that's R05–R07).
- Ch5–Ch8 assets (R04).
- Kinetic mechanics, dialogue, story.

## Test checklist

1. Open both galleries: every listed asset renders, animated where specced, labeled with
   its `CH#-TYPE-##` ID.
2. No black outlines, off-palette colors, or scale violations (spot-check against
   `scale-reference.html`).
3. No duplicate draw-function base names (`grep "^function draw"` across galleries — all
   unique, namespaced).
4. `node --check` clean; consoles clean.
5. Julia approves each asset in-browser. Issue closed with SHA; push verified empty.
