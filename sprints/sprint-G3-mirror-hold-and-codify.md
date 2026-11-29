# Sprint G3: Mirror Cinematic — Hold on the Ghost Reflection & Codify

## Goal
Make the Cabin 646 mirror-melt cinematic hold for several seconds on Pip's ghostly reflection
before returning control, and confirm the entire cinematic is rendered in the codified
pixel-art doctrine derived from the canonical gallery.

## Definition of done
- A written check exists (in the issue) confirming the resolving ghost reflection is derived
  from the canonical `drawPip` (ghost form) in `character-gallery.html`, not from prose.
- The mirror cinematic plays: Pip approaches the mirror, his human face melts away to reveal
  his ghost form, and the cinematic **holds on the ghostly reflection for several seconds**
  (a deliberate beat, not an instant flip) before returning control.
- The mirror surface shows the ghost reflection permanently afterward.
- The cinematic **runs to completion and returns control — it does NOT freeze** (this has
  regressed before; it is a regression target).
- Every frame of the cinematic uses the codified pixel-art doctrine (no black outlines,
  locked palette, value-step + soft contour, single warm interior light).
- Julia confirms in-browser (Command-Shift-R).

## Context from design docs

From `ch01-canonical-beat-order.md`, step 6 (Cabin 646 — mirror melt):
> Inside Cabin 646, Pip approaches the mirror. Looking at his reflection, his **human face
> melts away to reveal his ghost form** (Cinematic 2 — the mirror melt). The mirror surface
> shows the ghost reflection permanently afterward. **This cinematic must run to completion
> and return control — it must NOT freeze.**

Regression note from the same doc: the mirror freeze was fixed once (commit `069388d`) and
returned. The fix is not just to re-patch but to ensure it cannot drift again.

**Canonical source for the ghost reflection:** the ghost form must be derived directly from
`drawPip` in `character-gallery.html`. The off-model ghost in a prior sprint came from
building to a written description instead of `drawPip`. Derive from the draw function. The
human face and the melt mechanic stay as they are; only the resolving ghost end-state must
match `drawPip`, and the hold timing is added.

## Implementation notes

Diagnose first: confirm (a) the cinematic currently completes and returns control (if it
freezes, that's the priority fix and must be root-caused, not band-aided), and (b) whether
the resolving ghost reflection already derives from `drawPip` or from prose. Report both
before editing.

Add the hold as a timed phase in the existing cinematic sequence — after the melt resolves
to the ghost, hold the frame for several seconds, then return control. Use the existing
cinematic timing pattern; do not introduce a new animation system. Ensure the hold cannot
become a freeze: the timer must always elapse and hand back control.

Codification check: the melt and the resolved ghost must use the codified palette and
doctrine. If any part of the cinematic uses a foreign style, replace it with gallery-derived
rendering.

## Files to create or modify
- `game/index.html` (mirror cinematic: hold phase, ensure control returns, ghost derived from
  `drawPip`, codified rendering).
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row + Decisions Log: mirror
  hold added, ghost confirmed derived from `drawPip`, freeze-regression guarded).

## Out of scope
- The body-reveal cinematic (step 8) — that's G2's neighborhood / already handled; not
  re-touched here unless it shares the freeze cause, in which case note it but keep scope to
  the mirror.
- The dark corridor (G1) and grandparents/bed art (G2).
- Chapters 2–8.
- Redesigning the melt mechanic or the human face. Only the hold and codification of the
  resolved ghost.

## Test checklist
1. Read the issue check: is the resolved ghost confirmed derived from `drawPip`?
2. Approach the mirror in Cabin 646; the melt plays.
3. The cinematic holds on the ghost reflection for several seconds — a real beat.
4. Control returns; the cinematic does not freeze.
5. The mirror surface keeps showing the ghost reflection afterward.
6. The whole cinematic is in codified pixel art — no foreign style, no black outlines.
7. Confirm via Command-Shift-R.
8. `git log origin/main..HEAD --oneline` empty after push.
