# Sprint R17: Mobile Playtest + Polish

## Goal

Verify the whole game on a real phone against the locked mobile philosophy and fix what
the playtest surfaces, so mobile is a first-class way to play — not desktop with touch
grafted on.

**Prerequisites: R13 (new mechanics exist to test), R14, R16.**

## Definition of done

- **Julia's real-phone playtest** (her device, both orientations) across all 8 chapters —
  a structured pass, not a full replay: title screen, save/continue, one traversal + the
  chapter's main puzzle/mechanic per chapter, all R12/R13 kinetic mechanics, recipe unlock
  flow, credits.
- Every defect found gets a GitHub issue label `mobile`, a root-cause diagnosis, and a fix
  in this sprint (or an explicit Julia-approved deferral).
- The locked mobile model verified intact (doc 06 mobile philosophy, Sprints M1/M1.1):
  - D-pad left band (all four arrows), single large action button right band; taps and
    holds only, no swipes.
  - Portrait supported; landscape is the premium experience.
  - Dialogue placement orientation-aware: overlay in landscape, below-canvas band in
    portrait.
  - Bluetooth keyboard still works with touch controls visible; pause-menu override to
    force controls on/off works.
- **R12/R13 mechanics on touch:** Ch4 candle movement, Ch5/Ch8 journal traversal, Ch8
  Phase 1 pong and Phase 3 trace all fully operable via D-pad + action button, with
  hold-input behaving correctly on touch.
- Performance: no chapter drops below playable frame rate on Julia's phone; worst
  offenders (particle-heavy scenes — Pocong smoke, Boitatá, snowfall, aurora) profiled and
  trimmed if needed (patch-count reduction is the sanctioned lever, per the Pocong spec's
  12-patch floor).
- Text legibility at phone scale spot-checked in both orientations (typewriter dialogue,
  controls strip, journal).
- One parent GitHub issue + child issues per defect; Sprint History + Decisions Log same
  commit as the final fix batch; pushed clean; `DEBUG_WARP` false.

## Context from design docs

- `06-roadmap-and-open-questions.md` Mobile philosophy paragraph (locked, Sprint M1).
- `sprint-m1-mobile-support.md`, `sprint-m1_1-portrait-control-polish.md`,
  `sprint-14-7-mobile-design-intent.md` — the implemented model and its intent.
- `03b-ui-spec.md` — mobile tap layer direction.

## Implementation notes

- Julia drives the playtest; Claude Code prepares a **per-chapter mobile test script**
  (checklist she can follow on the phone, ~10 items per chapter) as the sprint's first
  deliverable, before any code changes.
- Fixes follow the usual rules: diagnosis first, one defect per commit, no speculative
  rewrites of the touch layer.
- If auto-detection of touch devices misfires, prefer fixing detection over adding UI
  prompts; the pause-menu override already covers edge cases.

## Files to create or modify

- `mobile-test-script.md` (new, repo root or design-docs)
- `game/index.html` (fixes only, via pipeline)
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Native apps, PWA/installability, haptics, or gesture input. Desktop changes except where
  a shared defect demands it. New features.

## Test checklist

1. Test script exists and covers all 8 chapters + system screens.
2. Julia completes the script on her phone in both orientations; every check either passes
   or has a closed (or explicitly deferred) issue.
3. All kinetic mechanics operable by touch; no interaction requires a keyboard.
4. No frame-rate complaints on particle-heavy scenes after tuning.
5. Issues closed with SHAs; push verified empty.
