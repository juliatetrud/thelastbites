# Sprint G4+: Per-Chapter Art Reconciliation (Ch2 → Ch8) — TEMPLATE

This is a **reusable template**, not a single sprint. Run it once per chapter, in order
(G4 = Ch2, G5 = Ch3, … G10 = Ch8), as a separate issue and a separate Julia in-browser
review each time. The specific off-model assets are unknown until each chapter is audited —
that audit is the first step of each run. **Do not batch chapters.**

> Why per-chapter and not one mega-sprint: Ch2–Ch8 were built fast in the GOAL-1 full-draft
> push and never went through the gallery-first workflow. A blanket "fix all art everywhere"
> pass would be unverifiable in one session and would risk inventing art that was never
> gallery-approved — the exact original sin. One chapter per sprint keeps each pass auditable
> and keeps Julia's in-browser review meaningful.

## Goal (per chapter)
Bring Chapter N's art onto the codified pixel-art doctrine by deriving every sprite, room,
and cinematic from the canonical galleries, replacing any off-model art the audit finds.

## Definition of done (per chapter)
- A written **chapter art audit** exists (in the issue): every Ch N asset listed, each marked
  on-model or off-model, and each off-model asset paired with the canonical gallery draw
  function it must be derived from. (Cross-reference `design-docs/art-asset-master-list.md`
  for the canonical `CH#-TYPE-##` IDs and `ch{NN}-build-audit.md` for what was built.)
- Every off-model asset in Ch N is replaced with gallery-derived art (no black outlines,
  locked palette, value-step + soft contour, single warm interior light).
- No non-codified style remains anywhere in Ch N.
- Chapter N still plays through correctly after the art changes (no beat broken by an art
  swap).
- Julia confirms Ch N in-browser (Command-Shift-R).

## Context from design docs
- `art-asset-master-list.md` — canonical 91-asset inventory with stable `CH#-TYPE-##` IDs,
  organized by chapter of first appearance. Use it to enumerate Ch N's assets.
- `ch{NN}-build-audit.md` — what was actually built for Ch N in the GOAL-1 push (kinetic
  mechanics stubbed as dialogue; visual confirmation pending). Use it to find what exists.
- `character-gallery.html` / `environment-gallery.html` — the source of truth for appearance.
  Appearance is derived from these draw functions, never from prose.
- Doctrine: `03-art-and-aesthetic.md`, `11-pixel-craft-and-elaboration.md`,
  `12-character-pixel-anatomy.md`.

## Implementation notes (per chapter)
- **Audit before any edit.** Walk Ch N's assets, classify each, map each off-model one to its
  gallery draw function. If a needed asset is NOT yet in the gallery, STOP: gallery-first
  rules mean it must be designed and approved in the gallery before porting. Flag it for a
  gallery sprint rather than improvising in-game.
- Derive from gallery draw functions; do not redraw to eye or to prose.
- Keep gameplay intact: an art swap must not change collision, triggers, or beat order.
- One commit per asset group is a reasonable rollback granularity for large chapters.

## Files to create or modify (per chapter)
- `game/index.html` (Ch N art only).
- `ch{NN}-build-audit.md` (record the audit result and the reconciliation).
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row + Decisions Log per
  chapter pass).
- Possibly `character-gallery.html` / `environment-gallery.html` — ONLY if the audit finds an
  asset missing from the gallery, in which case that gallery work is its own prerequisite
  sprint, not folded into this one.

## Out of scope (per chapter)
- Any other chapter. One chapter per sprint.
- Kinetic-mechanic conversion (the dialogue-choice stubs from GOAL-1, issue-tracked
  separately). This template is **art only** — not gameplay re-implementation.
- New story, characters, rooms, or cinematics.
- Designing brand-new art directly in-game (must go through the gallery first).

## Test checklist (per chapter)
1. Read the chapter art audit: is every asset classified and every off-model one mapped to a
   gallery function?
2. Play through Ch N; every sprite, room, and cinematic is on-model.
3. No foreign styles, black outlines, or off-palette colors remain.
4. The chapter still plays correctly — no beat broken by an art change.
5. Confirm via Command-Shift-R.
6. `git log origin/main..HEAD --oneline` empty after push.

## Running order
- G4 → Ch2 (Estonia / Käsmu)
- G5 → Ch3 (Southampton)
- G6 → Ch4 (Istanbul)
- G7 → Ch5 (South Africa / Saldanha Bay)
- G8 → Ch6 (Indonesia / Kolonodale)
- G9 → Ch7 (Brazil / Alter do Chão)
- G10 → Ch8 (Greenpoint, Brooklyn)

Write each as its own spec file (`sprint-G4-ch2-art-reconciliation.md`, etc.) once the prior
one has landed and Julia has reviewed — because each spec depends on what its audit finds.
