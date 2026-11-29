# Sprint R09: Chapter 6 Art Reconciliation + Verification (Kolonodale, Indonesia)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R04 landed; Julia approved the Ch6 gallery assets.** One chapter only.

## Goal

Bring every Ch6 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get Ch6 its first in-browser verification.

## Definition of done

- Written Ch6 art audit in the issue, per the template.
- Every off-model asset replaced with gallery-derived art; the in-game Pocong is confirmed
  identical to the canonical gallery `drawPocong` + `drawPocongMist` (15-patch orbiting
  smoke per Sprint 09 polish r3) — if the game has an older or divergent copy, replace it
  with the gallery version.
- Ch6 plays end-to-end (lower deck / tarsiers → banana grove / Pocong → infection →
  Kolonodale → Tirta's warung → lemper → cooperative resolution → return); the infection
  state and its Ch8 payoff hooks untouched.
- Julia checks off the Ch6 block of **#78** in-browser: lower deck (humid, condensation on
  brass pipes, ceiling tarsiers, flickering light); banana grove (broad leaves, old graves,
  dusk sky, Pocong clearing); Kolonodale (stilt houses, palms, warm windows, evening
  smoke); warung (thatched roof, charcoal grill, prep counter, rice + chicken bowls, banana
  leaves); drawPocong (shroud, closed eyes, knot-cords, hop, orbiting smoke); drawTirta;
  drawEchoTarsier (sequential blink, ceiling cling); lemper-family-courtyard cinematic;
  infection-darkening visual effect.
- If Julia wants it (small, optional, decide at handoff): render the Erik photograph as a
  simple in-room portrait in the ship kitchen (currently dialogue-only), derived from
  Erik's gallery art at the #41-locked age.
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch6-build-audit.md`, `ch06-indonesia-outline.md`, galleries, doctrine docs.
- Pocong reads visually as full-threat; the Ch6 cooperative arc reframes him narratively —
  do not soften his visual register.

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via the pipeline; art
swaps must not alter collision, triggers, infection flags, or beat order; one commit per
asset group.

## Files to create or modify

- `game/index.html` (Ch6 only), `ch6-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; any Pocong-encounter mechanic changes (R12 if needed); new content beyond
the optional photograph render Julia explicitly approves.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch6 playthrough — on-model, beats intact, infection effect visible, console clean.
3. Pocong's smoke: thick, orbiting, non-pinwheel, silhouette legible (30-second watch).
4. Julia checks off the Ch6 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
