# Sprint G1c-1 — Three Known Ch1 Fixes (do this BEFORE the art migration)

## Why this runs first
The shared-art migration must migrate TOWARD a working Chapter 1. Right now Ch1 has three
known bugs from Julia's browser walk. Fix them on the current setup so there is a clean,
playable baseline to migrate against. This is a SMALL, scoped session — not an exploration.

## Run as ONE continuous session
Do not re-explore the whole file. The findings below are from a prior diagnostic pass —
trust them as starting points, verify the specific lines, fix, commit, push, confirm the push
landed, STOP for Julia's browser check. "node --check passes" is NOT "done."

## NO DOWNLOADS / NO INSTALLS
This sprint installs nothing. No npm, pip, brew, curl, wget, git clone, gh extension install.
Node (already present) is the only runtime. If you think you need to download something, you
are off-track — stop and report instead.

## Fix A — Wire-shock dead-end (the blocker)
**Finding from prior pass:** `chapterState.floatBoosted` is DECLARED (`floatBoosted: false //
true after wire-shock; raises altitude cap (G1b)`) but the prior search did not find where it
is ever SET to true. The wire/sconce interaction is not flipping it, so the altitude cap is
never raised and the corridor dead-ends.

Trace the chain and fix the broken link(s):
- The broken-sconce held-button puzzle completes (`startHeldButtonPuzzle` →
  `startLightsOnSequence`). Confirm whether `triggerLightningFlash()` and
  `chapterState.floatBoosted = true` are actually called at completion. If not, add them at
  the sconce-puzzle completion point (the `onEnd`/`onComplete` after lights come on).
- Confirm the float altitude cap is gated on `floatBoosted` (low cap ~30px before, full
  ceiling ~75px after). If the cap logic isn't reading the flag, fix it.
- Confirm the stairwell becomes reachable: `janitorWalked` must end up true after the
  janitor-walk sequence, activating `dc-stairwell-descend`.

End state: wire-shock fires → lightning flash → `floatBoosted=true` → cap raised → Pip floats
to ceiling → reaches the lit kitchen doorway → Henrik. No dead-end.

## Fix B — Mirror: add the blink, match the gallery ghost
**Source of truth:** `character-gallery.html` `drawPip` (ghost). Eyes are 2×2 blocks at grid
(col 4, row 7) and (col 10, row 7) in `C.pipEye`; blush at (3,10)/(11,10); mouth 2×1 at
(7,10). The mirror's resolved ghost and blink must use these positions.
- Verify the G1b const-cell fade actually runs (it may not be reached).
- Add a single blink AFTER the melt completes: replace the 2×2 eye blocks with a thin closed
  line for ~0.2s, once. Julia confirmed no blink currently happens.
- Cinematic must hold on the ghost, blink once, return control, never freeze.

## Fix C — Grandparents are off-model (match the gallery)
**Finding:** `game/index.html` contains its OWN `drawBabcia(screenX, groundY, now)` and
`drawDziadek(screenX, groundY, now)` that have DRIFTED from the canonical
`character-gallery.html` versions. (NOTE: the canonical characters are **Babcia** and
**Dziadek** — not "Marta"/"Jan".)

For THIS sprint (pre-migration), reconcile the game's copies to match the gallery's pixel
layout and palette — same proportions, same `C` colors, same features. This is a temporary
manual match; the shared-source migration (next arc) will replace both copies with one
canonical function. Do NOT attempt the full import here — just make the game's Babcia/Dziadek
look like the gallery's.

## Governance (same commit)
- GitHub issue for G1c-1, opened with the Fix A diagnosis.
- `06-roadmap-and-open-questions.md`: Sprint History row + Decisions Log entries for the three
  fixes. Also mark the stale G1 "float discovered in corridor" Decisions entry as **SUPERSEDED
  BY G1b** so the log has one source of truth (current canon: two-stage float — gained at bed
  reveal, boosted at wire-shock).
- Note in the log: game's `drawBabcia`/`drawDziadek` are a manual match pending shared-source
  migration (tech debt, tracked).

## Files
- `game/index.html` (Fixes A, B, C).
- `design-docs/06-roadmap-and-open-questions.md`.

## Out of scope
- The shared-art migration (that is the next `/goal`). The folder move. The harness. Any
  install. Chapters 2–8.

## Definition of done (Julia verifies in browser, Command-Shift-R)
1. Wire-shock fires (lightning flash), Pip floats to the ceiling, reaches the kitchen doorway
   → Henrik. No dead-end.
2. Mirror ghost matches the gallery and blinks once; cinematic returns control, no freeze.
3. Grandparents read as the gallery's Babcia and Dziadek.
4. Push landed: `git log origin/main..HEAD --oneline` empty.

## Before push
Plain report: what changed, what did NOT, exact browser sequence for Julia. Request push
confirmation, push, confirm clean, STOP.
