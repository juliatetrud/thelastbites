# Sprint R06: Chapter 3 Art Reconciliation + Verification (Southampton, England)

Instance of `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R03 landed; Julia approved the Ch3 gallery assets.** One chapter only.

## Goal

Bring every Ch3 sprite, room, and cinematic onto the codified doctrine, derived verbatim
from the approved galleries, and get Ch3 its first in-browser verification.

## Definition of done

- Written Ch3 art audit in the issue (every asset from `art-asset-master-list.md` +
  `ch3-build-audit.md`, classified, off-model items mapped to gallery functions).
- Every off-model asset replaced with gallery-derived art; no foreign style remains.
- Ch3 plays end-to-end (lower deck → dockyard → Edie → Bevois Street → Shuck → Sam's
  kitchen → curry taste → closing card); no beat broken.
- Julia checks off the Ch3 block of **#78** in-browser: lower deck (crimson carpet,
  sea-blue portholes, fish echoes); dockyard (streetlamp pool, cranes, moored boat, wine
  shop); Bevois Street (row houses, echo deer, the house's glow, newsstand); kitchen (yellow
  walls, range, fridge drawing, hoodie on chair); drawSam, drawKate, drawHugh,
  drawOwen (incl. looking-shift when `sonShiver3` active), drawNell, drawFinnWill,
  drawEdie, drawMichelPair, drawBlackShuck, drawFishEcho, drawEchoDeer; Shuck mini-game
  visuals (conveyor, scroll, throw zone, feed counter); curry-taste-memory cinematic;
  closing card in `showChapter3End` (removed 29 Nov 2026).
- Known audit item to verify while in-file: the `ch3BevoisStreet → ch3Kitchen` gate
  (`edieMet` AND `shuckDefeated`) — confirm the Edie trigger zone can't be walked past;
  widen the x-range if Julia's playthrough shows a miss. (Traversal fix allowed here since
  it's a verification blocker, with root-cause note in the issue.)
- Governance: issue with SHA, doc-06 rows same commit, pushed clean, `DEBUG_WARP` false.

## Context from design docs

- `ch3-build-audit.md`, `ch03-southampton-outline.md`, galleries,
  `art-asset-master-list.md`, doctrine docs. Echo-deer scale exception: 0.35–0.40 H.
  Fish-echo: 0.25–0.30 H. Black Shuck is full-threat register with its own distinct
  treatment (no smoke-variant reuse).

## Implementation notes

Audit first; STOP on any missing gallery source; derive verbatim via pipeline; art swaps
must not alter collision/triggers/beat order; one commit per asset group.

## Files to create or modify

- `game/index.html` (Ch3 only), `ch3-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

Other chapters; Shuck mini-game mechanics changes beyond visuals (R12); new content.

## Test checklist

1. Audit in issue before first art commit.
2. Full Ch3 playthrough — on-model, beats intact, console clean.
3. Edie trigger zone can't be missed en route to the kitchen gate.
4. Julia checks off the Ch3 block of #78 (Cmd-Shift-R).
5. `node --check` clean; push verified empty.
