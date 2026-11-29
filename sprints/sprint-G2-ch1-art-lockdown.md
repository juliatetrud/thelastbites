# Sprint G2: Ch1 Art Lockdown — Grandparents, Pip's Room, Orphan Cinematic

## Goal
Bring Chapter 1's grandparents, Pip's-room bed/door, and the bedroom-mismatch cinematic onto
the codified pixel-art doctrine by deriving every appearance from the canonical galleries —
and delete the orphan cinematic that no longer belongs.

## Definition of done
- A written diagnosis exists (in the issue) listing each off-model asset and naming the
  exact gallery draw function it must be derived from, before any code changes.
- The grandparents (Marta / Babcia and Jan / Dziadek) render matching their
  `character-gallery.html` draw functions — same proportions, palette, and pixel doctrine.
- In Pip's room (Cabin 646): the **door erroneously drawn over the bed is removed**, and the
  **bed renders as a bed with a small body under the sheets** (legible as occupied), derived
  from the canonical room/character art — not a flat shape that "looks terrible."
- The **orphan bedroom-mismatch cinematic is deleted** with a clean cut to the next canonical
  beat (no replacement cinematic). After deletion, the Ch1 beat sequence still flows per
  `ch01-canonical-beat-order.md` with no gap the player can fall into.
- No non-codified art style remains in any of the touched assets (no black outlines, locked
  palette, value-step + soft contour, single warm interior light).
- Julia confirms in-browser (Command-Shift-R).

## Context from design docs

**Appearance is derived from gallery draw functions, never prose.** This is the standing
root-cause fix: off-model assets have repeatedly come from building to written description
instead of to `character-gallery.html` / `environment-gallery.html`. Those galleries are the
source of truth for this sprint.

From `ch01-canonical-beat-order.md`:
- Step 4 — grandparents' cabin: *"Marta (Babcia) is weeping on the bed; Jan (Dziadek) stands
  at the window, back turned… They cannot see Pip."*
- Step 7 — *"Pip notices the bed; something is under the sheets. The bed's aura intensifies."*
- Step 8 — *"Pip lifts the sheets and sees his own small, motionless body. The body is shown
  in the cinematic only; the room reverts to its prior state afterward."*
- Room requirement: *"Cabin 646 renders as a CABIN (a room), not a hallway… bed, mirror,
  porthole, the defined furnishings from `cabin-646.md`."*

**The orphan cinematic.** Julia's standing instruction is to delete the Ch1 cinematic whose
characters do not match the bedroom (an earlier delete instruction was lost to chat history
and never executed). This sprint executes it: remove the cinematic, cut cleanly to the next
canonical beat. **If Claude Code cannot unambiguously identify which cinematic this is, STOP
and ask Julia before deleting anything** — deleting the wrong cinematic is worse than
waiting. Candidate identification: the cinematic in Ch1 whose character sprites differ from
the bedroom/gallery sprites.

## Implementation notes

Diagnose first: enumerate each off-model asset (grandparents sprites, Pip's-room door,
Pip's-room bed, the orphan cinematic's contents) and pair each with its canonical gallery
draw function. Report that mapping in the issue before editing.

Derive, don't redraw from scratch: reuse the gallery draw functions / their pixel logic as
the basis for the in-game sprites so they match by construction, not by eye. The body-under-
sheets should read as occupied at gameplay scale; the reveal of Pip's actual body stays a
cinematic-only image per step 8 (room reverts afterward).

The door-over-bed is almost certainly a layout/draw-order or stray-asset bug — diagnose
whether it's a misplaced door object, a wrong room template, or a draw-order overlap, and fix
the cause, not the z-index symptom.

For the cinematic deletion: remove the trigger and the cinematic code path, and ensure the
beat that preceded it now hands directly to the beat that followed it, with no soft-lock.

## Files to create or modify
- `game/index.html` (grandparents sprites, Pip's-room door removal + bed sprite, cinematic
  deletion + clean cut).
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row + Decisions Log: art
  lockdown outcome, orphan cinematic removed).
- Possibly `cabin-646.md` / `grandparents-cabin.md` if a canon note needs updating to reflect
  the removed cinematic — only if it currently references it.

## Out of scope
- The mirror cinematic (that is Sprint G3).
- The dark corridor (Sprint G1).
- Chapters 2–8 art (per-chapter passes, G4+).
- Any new room furnishings beyond fixing the named bed/door problems.
- Inventing replacement cinematic content. The cut is clean; nothing new is authored.

## Test checklist
1. Read the diagnosis: is each off-model asset mapped to a gallery draw function?
2. Enter the grandparents' cabin — Marta and Jan match the gallery (proportion, palette,
   doctrine).
3. In Pip's room: no door over the bed; the bed reads as occupied (small body under sheets).
4. Play through the spot where the orphan cinematic used to fire — it's gone, the sequence
   flows to the next beat with no gap or soft-lock.
5. No black outlines, off-palette colors, or foreign styles in the touched assets.
6. Confirm via Command-Shift-R.
7. `git log origin/main..HEAD --oneline` empty after push.
