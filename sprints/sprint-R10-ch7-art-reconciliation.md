# Sprint R10: Chapter 7 Art Reconciliation + Verification (Alter do Chão, Brazil)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R04 landed; Julia approved the Ch7 gallery assets (including Erik at the
#41-locked age).** One chapter only.

## Goal

Bring every Ch7 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get Ch7 its first in-browser verification.

## Definition of done

- Written Ch7 art audit in the issue, per the template.
- Every off-model asset replaced with gallery-derived art; no foreign style remains.
- Ch7 plays end-to-end (lower deck → river dock / Boitatá / three fires → forest path /
  capuchin → Joana's house / Beatriz → moqueca → moqueca-chain → ship-side Erik birthday
  kitchen scene); the gift-to-Henrik beat (memory-gifting rehearsal for Ch8) untouched.
- Julia checks off the Ch7 block of **#78** in-browser: lower deck (tropical humid, amber
  mosquito clouds, wood panelling); dock (night river, three lit fires —
  rope/plank/sailcloth — bucket, Boitatá rising); forest path (dense canopy,
  phosphorescent fungi, capuchin ahead, far house light); Joana's house (hearth + clay
  moqueca pot, ingredient counter, window with Pätu, table candle); drawBoitata (coil,
  dinner-plate lantern eyes); drawJoana; drawBeatriz; drawErik (locked age, opaque,
  bouncing energy); drawCapuchin; moqueca-chain cinematic (6 ghost kitchens, dendê-orange
  signature); erik-birthday-memory cinematic (child's POV, blue gift).
- The Ch7 audit's `drawPatu` note resolved: `drawCh7ForestPath` must call the shared global
  `drawPatu`, not a local copy — verify, fix if needed.
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch7-build-audit.md`, `ch07-brazil-outline.md`, galleries, doctrine docs.
- Boitatá is full-threat register with its own distinct fire treatment (not smoke; not a
  Karakoncolos or Shuck variant).

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via the pipeline; art
swaps must not alter collision, triggers, fire-lighting sequence state, or beat order; one
commit per asset group.

## Files to create or modify

- `game/index.html` (Ch7 only), `ch7-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; any fire-lighting mechanic changes (R12 if flagged); new content.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch7 playthrough — on-model, beats intact, console clean.
3. Erik's age matches #41 in art and dialogue; Pätu draws from the shared function.
4. Julia checks off the Ch7 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
