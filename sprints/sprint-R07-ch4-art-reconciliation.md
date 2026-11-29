# Sprint R07: Chapter 4 Art Reconciliation + Verification (Istanbul, Türkiye)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R03 landed; Julia approved the Ch4 gallery assets.** One chapter only.

## Goal

Bring every Ch4 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get Ch4 its first in-browser verification.

## Definition of done

- Written Ch4 art audit in the issue, per the template.
- Every off-model asset replaced with gallery-derived art; no foreign style remains.
- Ch4 plays end-to-end (cat alley → frozen square → Karakoncolos candle puzzle →
  Muhittin's kitchen → jar → return to ship kitchen → Henrik photograph beat); the
  `muhamamaraJarHeld` gate and `ch4State.returnedToShip` flag behavior untouched.
- Julia checks off the Ch4 block of **#78** in-browser: cat alley (narrow stone, amber
  window beacon, drifting echo cats); frozen square (cobblestone, snow, dying brazier,
  frozen fountain, snowfall); Muhittin's kitchen (wood-fired oven, İznik tile, roasted
  peppers, rising bread, spice shelf); drawKarakoncolos (tall shadow, hollow face,
  cold-breath pulse); drawFrozenPatu (ice-encased, frost glint); drawEchoCat (translucent
  amber, gentle pulse); drawMuhittin; drawOmer + drawBrian visible post-Omer beat;
  muhammara-orchard cinematic; candle-puzzle choice visuals (3 rounds, wrong/right
  responses shown).
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch4-build-audit.md` (incl. autonomous calls: candle puzzle is a 3-round dialogue stub;
  Henrik photograph reuses the `kitchen` room via chapter flag — both stay as-is this
  sprint), `ch04-turkiye-outline.md`, galleries, `art-asset-master-list.md`, doctrine docs.
- Echo-cat scale exception: 0.20–0.22 H. Karakoncolos is full-threat register, distinct
  treatment.

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via the pipeline; art
swaps must not alter collision, triggers, gates, or beat order; one commit per asset group.

## Files to create or modify

- `game/index.html` (Ch4 only), `ch4-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; upgrading the candle puzzle to real-time movement (R12); wiring
matches/candle as visible inventory items (R12); the cat-alley elevation traversal puzzle
(R12); new content.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch4 playthrough — on-model, beats intact, gates work, console clean.
3. Henrik photograph beat still triggers in the ship kitchen on return.
4. Julia checks off the Ch4 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
