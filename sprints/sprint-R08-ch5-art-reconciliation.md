# Sprint R08: Chapter 5 Art Reconciliation + Verification (Saldanha Bay / The Lethe)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R04 landed; Julia approved the Ch5 gallery assets.** One chapter only.

## Goal

Bring every Ch5 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get Ch5 its first in-browser verification.

## Definition of done

- Written Ch5 art audit in the issue, per the template.
- Every off-model asset replaced with gallery-derived art; no foreign style remains.
- Ch5 plays end-to-end (lower deck / echo-rats → storage room / Iris → Mamlambo porthole →
  Saldanha → Johannes → potjie → taste memory → return, `ch5State.tasteMemorySeen` gate
  intact; switchblade-iris inventory item and `pip.abilities.memoryGifting` grant intact —
  both are load-bearing for Ch6+).
- Julia checks off the Ch5 block of **#78** in-browser: lower deck (dark narrow, crates,
  darting echo-rats); storage room (moonlit, Iris emerging, Mamlambo porthole); Saldanha
  (red-ochre dusk, fire beacon, water left); Johannes's courtyard (three-legged potjie over
  fire, hanging herbs, spice shelf); drawIris (pinafore, stockings, ribbon, teal signature,
  translucent-when-sad); drawMamlamboPorthole (frame + iron clasp, serpent body, eye at
  glass); drawJohannes; drawEchoRat; switchblade-memory, iris-dining-room, and
  potjie-child-fire cinematics.
- Iris's **squeeze-and-pop** emergence SFX pairing untouched (reserved sound).
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch5-build-audit.md` (autonomous calls to leave alone this sprint: memory-gifting as
  choice not journal-traversal UI; Johannes cooking at 2 steps; Brussels-bag float-grab
  resolved narratively), `ch05-south-africa-outline.md`, `01-story-bible.md` Iris midpoint
  section, galleries, doctrine docs.

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via the pipeline; art
swaps must not alter collision, triggers, gates, inventory grants, or beat order; one
commit per asset group.

## Files to create or modify

- `game/index.html` (Ch5 only), `ch5-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; memory-gifting journal-traversal UI (R12); echo-rat strength-drain
mechanic (R12); Brussels-bag kinetic mini-beat (R12); new content.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch5 playthrough — on-model, beats intact, console clean.
3. Post-Ch5 state check in console: `pip.abilities.memoryGifting === true`, switchblade-iris
   in inventory, both surviving a save/load cycle.
4. Julia checks off the Ch5 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
