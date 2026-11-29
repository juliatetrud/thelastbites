# Sprint R11: Chapter 8 Art Reconciliation + Verification (Greenpoint, Brooklyn)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R04 landed; Julia approved the Ch8 gallery assets.** One chapter only.
This is the finale — take extra care: nothing here may weaken the ending's beats.

## Goal

Bring every Ch8 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get the finale its first in-browser verification.

## Definition of done

- Written Ch8 art audit in the issue, per the template.
- Every off-model asset replaced with gallery-derived art. The in-game grandparents use the
  **namespaced Ch8 gallery functions** (`drawBabciaCh8...`, `drawDziadekCh8...`) — confirm
  the old Ch1/Ch8 `drawBabcia` collision is fully resolved and cannot recur.
- Ch8 plays end-to-end: street → apartment hall → Pip's kitchen → shadow encounter →
  override phases 1–3 → "It's not fair." → bottom-of-well memory gift to Babcia → pierogi
  fold → parents through veil → **"Mmmm. That was a perfect last bite."** → Henrik epilogue
  → Babcia epilogue ("Filipek.") → fade. Every foreshadow payoff in the ch8 audit's table
  still fires.
- Julia checks off the Ch8 block of **#78** in-browser: street (brick walk-ups, Polish shop
  signs, fire escapes, vermin, infection flickers); apartment hall (watermarks, wallpaper,
  wood stairs, door 2B); Pip's kitchen (linoleum, 4-chair table, pantry curtain, sink
  window); Babcia's apartment (oil-cloth table, windowsill plants, TV, photograph of Pip);
  drawPipShadow (Pip's face inside, knotted black wires, static/purple channel noise);
  drawBabciaCh8; drawDziadekCh8; drawPipsParents; pierogi-table and parents-through-veil
  cinematics.
- The shadow's **TV-static-with-whispers** SFX pairing untouched (reserved sound).
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch8-build-audit.md` (incl. foreshadowing-payoff table — treat it as a regression
  checklist), `ch08-greenpoint-outline.md`, `01-story-bible.md` final-chapter and
  final-line sections, galleries, doctrine docs.
- The final line is locked verbatim: *"Mmmm. That was a perfect last bite."* If any art or
  staging change would touch its delivery, STOP and flag.

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via the pipeline; art
swaps must not alter override-phase logic, dialogue, epilogue flow, or beat order; one
commit per asset group. `showGameEnd()`'s bare canvas render stays as-is (credits are R16).

## Files to create or modify

- `game/index.html` (Ch8 only), `ch8-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; kinetic override phases (R13); credits screen and any Pätu-epilogue line
addition (R16); new content.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch8 playthrough — on-model, all payoffs fire, final line and both epilogues intact,
   console clean.
3. `grep "^function draw"` — Ch8 grandparents namespaced, no duplicate base names.
4. Julia checks off the Ch8 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
