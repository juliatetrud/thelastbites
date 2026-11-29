# /goal — Shared Art Source: One Canonical Module for All Game Art

## The goal
Establish a single shared art source that BOTH the gallery pages and `game/index.html` draw
from, so that changing a sprite once changes it everywhere. This permanently ends the art
drift that has plagued the project (duplicate `drawBabcia`, the recurring Cabin 646 door,
off-model characters), by making "the gallery is the source of truth" mechanically true
instead of a discipline we keep failing to enforce.

## The architecture decision being committed to (LOG THIS)
This goal RETIRES the "single-file, no-build" constraint. `game/index.html` becomes an
ASSEMBLED/GENERATED file: a small assembly script stitches the shared art source into the
deployed HTML. The shared source lives in `art/galleries/`. This is a deliberate, logged
change to `design-docs/05-tech-architecture.md` plus a Decisions Log entry. It is effectively
irreversible — do not start the migration until this decision is written into the docs.

What does NOT change: vanilla JS, HTML5 Canvas, 480×270 internal resolution, no frameworks, no
runtime dependencies, GitHub Pages deploy. The build step is a local assembly script only; the
DEPLOYED artifact is still a self-contained HTML file with no external runtime imports.

## Why staged, never one big sprint
A prior attempt to do whole-file art work in one session read 50+ times and TIMED OUT after 17
hours with nothing shipped. This migration touches an 825k-char file and all 8 chapters'
foundation. It MUST be done in small, ordered, individually-verified slices. One asset group
per sprint. Julia verifies each in-browser before the next.

## Known landmines (confirmed, not hypothetical)
1. **Two different drawing conventions.** `character-gallery.html` uses `rect/px/floorGlow`
   primitives with `(ctx, cx, floor, t, speaking)` signatures and a 1.6× scale + translate.
   `environment-gallery.html` uses `...Cell` functions on a grid/cell convention. The game's
   own draw functions use `(screenX, groundY, camX)` screen-space conventions. A shared
   function must either expose parameters that work in all contexts, or each call site adapts.
   **This coordinate reconciliation is the crux and must be solved on ONE asset first (G-S1)
   before any bulk migration.**
2. **Two separate `C` color-constant blocks** (one per gallery). The shared source needs ONE
   unified `C` that both galleries and the game import; reconcile any value differences.
3. **Drifted duplicates.** The game holds its own copies of some draw functions (e.g.
   `drawBabcia`/`drawDziadek`) that differ from the gallery. Each must be reconciled to one
   canonical version, then the duplicate removed.

## Download policy for this goal (READ CAREFULLY)
The assembly step may require ONE thing not already present (a tiny build runner). Therefore:
- **G-S1 ONLY** is permitted to install/download the minimum needed for the assembly script —
  and ONLY if the script cannot be written in plain Node with zero dependencies. The strong
  preference is a ZERO-DEPENDENCY plain-Node assembly script (string concatenation of source
  files into the output HTML), which needs NO download at all.
- If a download is unavoidable, Claude Code must (a) name exactly what it wants to download and
  why, (b) STOP and get Julia's explicit approval before downloading, (c) record it in the
  Decisions Log.
- After G-S1 establishes the pipeline, **downloading is LOCKED AGAIN.** Every subsequent sprint
  (G-S2 onward) installs NOTHING. No npm, pip, brew, curl, wget, git clone, gh extension
  install. The default and the expectation is: the assembly script is plain Node, nothing is
  downloaded, ever.

## Order of operations (do NOT reorder)
0. **PREREQUISITE — Chapter 1 playable.** Sprint G1c-1 (three known fixes) must land and be
   Julia-verified FIRST, so the migration targets a working baseline.
1. **Folder move.** Move `character-gallery.html` and `environment-gallery.html` into
   `art/galleries/`. Update any path references. (The one-off pages `patu-animation-test.html`,
   `pip-eating-lefse.html`, `pip-patu-register-a.html`, `scale-reference.html` are NOT galleries
   — leave them where they are; do not treat them as sources.) Write the source-of-truth rule
   into `05-tech-architecture.md`.
2. **G-S1 — Prove the pipeline on ONE asset (`drawPip`).** Create `art/galleries/art-source.js`
   holding the unified `C` + `drawPip` (ghost). Make BOTH a gallery page AND `game/index.html`
   render Pip from that single source via the assembly script. Solve the coordinate
   reconciliation here. Verify Pip renders correctly in gallery AND game. This sprint proves
   the build step, the shared `C`, and the coordinate model on one cheap sprite before any
   bulk work.
3. **G-S2… — Migrate one asset group per sprint**, each Julia-verified before the next:
   characters → furniture/props → scenery/rooms → cinematic sprites. Each migrated function is
   moved into `art-source.js`, reconciled to canonical, and the game's duplicate removed.
4. **Harness (parallel).** Build the no-install Node state-trace harness alongside the
   migration (it is most valuable here, where "did it still render + stay reachable" matters
   most). Spec'd separately.

## Standing rules (every sprint)
- No automated browser testing. Julia's Command-Shift-R is the only valid final verification.
- Diagnose before fixing. Scope discipline. One issue per sprint, closed with SHA. Sprint
  History row + Decisions Log entry in the same commit.
- After every push, confirm `git log origin/main..HEAD --oneline` is empty.
- "Function exists" ≠ "renders correctly" ≠ "reachable." Only Julia confirms render.
- After G-S1: NO downloads, ever.

## Done when
- One `art/galleries/art-source.js` is the single source for all game art.
- Both galleries and the game render from it via the assembly script.
- No duplicate/drifted draw functions remain in `game/index.html`.
- The deployed `index.html` is still a self-contained, dependency-free HTML file.
- `05-tech-architecture.md` documents the build step; every sprint is logged.
