# Sprint R15: Save + Persistence Hardening

## Goal

Make the `tlb-save-v2` localStorage save system provably reliable across all eight
chapters — every resume point sane, every flag restored, corrupt saves handled gracefully —
so a player can put the game down anywhere and come back.

**Prerequisite: R12 and R13 landed (the state schema is final).**

## Definition of done

- A **written save-coverage matrix** exists in the sprint issue: for each chapter, every
  persisted field (`ch2State` … `ch8State`, `ch4WalnutsHeld`, `pip.abilities.*`, inventory
  items, journal entries, strength, current room, beat flags like `bedRevealed`) with its
  save trigger and restore behavior — filled in by reading the code, then verified by test.
- **Resume sanity per chapter:** saving and reloading at each chapter's key checkpoints
  (chapter start, mid-traversal, pre-monster, pre-taste, post-taste) restores the player to
  a coherent, progress-safe position. Where mid-beat resume is unsafe, resume at the
  nearest prior checkpoint — document each such rollback point.
- **Non-skippable beats stay non-skippable across save/load:** e.g., reloading can never
  put Pip past the bed reveal with `bedRevealed` unset, or into Ch6 without the switchblade.
  A dependency audit confirms no load path can create a stuck or sequence-broken state.
- **Corrupt/partial save handling:** malformed JSON, missing keys, and unknown-extra keys
  all load without crashing — missing keys get schema defaults; the v1-drop behavior from
  R02 (#24) confirmed still correct.
- **Chapter-select / continue UI** confirmed against `03b-ui-spec.md` (title screen's
  continue behavior); if spec'd elements are missing, implement to spec; if the spec is
  silent, flag as an open question rather than inventing UI.
- The save version constant and schema documented in `05-tech-architecture.md`.
- One GitHub issue; root-cause note for every defect found before its fix; Sprint History +
  Decisions Log same commit; pushed clean; `DEBUG_WARP` false. (`warp(n)` is a legitimate
  local tool for reaching test checkpoints — confirm it's flag-gated in anything pushed.)

## Context from design docs

- `05-tech-architecture.md` — save architecture; `sprint-17-save-state.md` — the original
  implementation pattern.
- `goal-run-state.md` Architecture globals — the authoritative list of cross-chapter
  load-bearing state (memoryGifting, switchblade-iris, chNState wiring).
- `03b-ui-spec.md` — title screen, pause menu, death sequence, game-over screen.

## Implementation notes

- Test by scripted localStorage manipulation in the console plus real play — not static
  trace alone ("function exists ≠ reachable in play").
- Fix defects one at a time, diagnosis first. Do not restructure the schema; additive
  changes only, version constant bumped only if unavoidable (and then with a v2→v3
  migration mirroring the #24 pattern).
- Watch the known-risk spots: `pip.abilities.memoryGifting` before Ch5,
  `muhamamaraJarHeld` gates, Ch6 infection flags into Ch8, journal memory list feeding the
  R13 Phase 1 minimum-memory path.

## Files to create or modify

- `game/index.html` (save/load paths, via pipeline)
- `design-docs/05-tech-architecture.md` (schema doc)
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Cloud saves, multiple slots, or export/import (post-release ideas at most — log, don't
  build). Any content or art change. Mobile-specific issues (R17).

## Test checklist

1. The coverage matrix in the issue is complete and every row marked verified.
2. For each chapter: save at the listed checkpoints, hard-refresh, resume — coherent state,
   correct room, correct flags, journal intact.
3. Corrupt-save battery: `"{"`, `"{}"`, v1 payload, v2 payload with 3 random keys deleted,
   v2 payload with junk keys added — all load without crash, with documented behavior.
4. Sequence-break attempts via load fail safely (bed reveal, switchblade, infection flags).
5. Julia does one real-world test: play into Ch3+, close the browser fully, return next
   day, continue. Issue closed with SHA; push verified empty.
