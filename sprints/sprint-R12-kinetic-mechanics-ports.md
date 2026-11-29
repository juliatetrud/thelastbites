# Sprint R12: Kinetic Mechanics — Port Chapters (Ch2–Ch7)

## Goal

Upgrade the GOAL-1 dialogue-choice stubs in chapters 2–7 into their specced kinetic
mechanics (issue #79's deferred design calls), so the port chapters play as designed rather
than as menus.

## Definition of done

Work through these in order, one commit + Julia verification note per mechanic. Each
upgrade preserves the existing narrative verb — the words and beats stay; the interaction
becomes physical.

- **Ch4 candle puzzle → real-time movement.** The Karakoncolos square puzzle becomes the
  specced real cleverness puzzle with 2D movement across the square (per
  `ch04-turkiye-outline.md`), replacing the 3-round dialogue stub. Failure/retry loop
  preserved; gentle, never cruel — losing costs a retry, not punishment.
- **Ch4 inventory hookup.** Matches + candle become visible inventory items using the
  existing item-system pattern (switchblade-iris precedent).
- **Ch4 cat alley float beat.** Add the small elevation-based traversal moment the alley
  was built to host (float over an obstacle to follow the echo-cats), replacing
  visual-only float particles.
- **Ch5 memory-gifting → journal traversal.** Gifting a memory opens the journal and the
  player selects the memory to send, per the paired-memory design in `02-game-design.md`,
  replacing the flat choice. This is the rehearsal interface for Ch8 — build it to be
  reusable there.
- **Ch5 echo-rat drain.** Echo-rat touch drains a small amount of strength on the lower
  deck (gentle pressure, not fail-state spam), per the outline.
- **Ch5 Brussels-bag float-and-grab** mini-beat implemented (was resolved narratively) —
  only if Julia confirms she wants it; otherwise log as permanently-narrative in the
  Decisions Log.
- **Ch2 sincerity puzzle + Ch3 Shuck conveyor mini-game:** audit against their specs
  (`ch02-sincerity-puzzle-spec.md`, `ch03-southampton-outline.md`); both were built with
  real interaction in GOAL-1 — upgrade only what the audit finds stubbed, otherwise mark
  verified.
- **Ch7:** audit the three-fires dock sequence against `ch07-brazil-outline.md`; upgrade
  only if stubbed.
- All affected saves keep working (`ch2State`–`ch7State` shapes may gain fields but not
  lose or rename them — schema stability for R15).
- One GitHub issue (referencing and checking off the corresponding #79 entries); root-cause
  /design note per mechanic before its implementation commit; Sprint History + Decisions
  Log same commit; pushed clean; `DEBUG_WARP` false; Julia verifies each mechanic
  in-browser.

## Context from design docs

- `ch{N}-build-audit.md` "Autonomous Design Calls" and "Gaps" tables — the authoritative
  list of what was stubbed and why.
- `02-game-design.md` — puzzle-type philosophy: cleverness puzzles, never reflex-punishing;
  the game is gentle horror, never cruel.
- `03b-ui-spec.md` — controls strip must always show the current verbs; every new mechanic
  updates the strip contextually.
- Mobile: every new mechanic must be operable with the D-pad + single action button model
  (doc 06 mobile philosophy). No new input verbs beyond arrows + space.

## Implementation notes

- One mechanic at a time; do not refactor shared systems mid-mechanic. If a mechanic
  demands an engine capability (e.g., a movable-object system), write the design note in
  the issue and get Julia's nod before building it.
- Real-time elements need pause-menu compatibility and must not break on tab-background
  (cap `dt`, per the Pocong-smoke precedent).
- Keep JS size discipline; no libraries, no downloads.

## Files to create or modify

- `game/index.html` (via pipeline), `ch2`–`ch7` build-audit files (record upgrades),
  `design-docs/06-roadmap-and-open-questions.md`, `design-docs/02-game-design.md` (only if
  a mechanic's final form differs from spec — flag first)

## Out of scope

- Ch8's three override phases (R13). Art changes. Save-schema migration (R15). New puzzles
  not in the outlines.

## Test checklist

1. Each mechanic playable with keyboard only, and mentally checked against the
   D-pad+button model.
2. Ch4: candle puzzle winnable and losable; retry works; matches/candle visible in
   inventory; alley float beat works.
3. Ch5: journal opens on gift, correct memory sends, rats drain, strength meter responds.
4. Ch2/Ch3/Ch7 audits recorded with verified-or-upgraded status per mechanic.
5. Save/load mid-chapter around each new mechanic — no state loss, no console errors.
6. Julia verifies each mechanic in-browser. Issue + #79 entries closed with SHAs; push
   verified empty.
