# /goal: Chapter 1 — Walkable Start-to-Finish + Playtest Fixes

## The goal
Make Chapter 1 playable from the very start to the finale on foot (no `warp()`),
with every scene connected, and fix all six issues from Julia's 2026-07-03
playtest — so the next session is a clean full-chapter playthrough for logging
any remaining issues.

## Why this goal / honest status
CP-1 (connectivity audit) ran and CP-2 (Ch1 wiring) was CLOSED as "verify-only" —
but Julia's playtest proved Ch1 is NOT walkable: she dead-ends in the dark
corridor. CP-2 was closed on a static trace, not a playthrough. **The playtest is
the real verification and it overrides the audit's paper "PASS."** CP-3/4/5 never
ran. This goal supersedes the earlier CP plan for Chapter 1: it finishes the
traversal work CP-2 didn't land, then fixes the cosmetic issues, and it does NOT
close until Julia has walked the whole chapter herself.

## The six issues (from the playtest, in fix order)

### Traversal blockers — fix FIRST (these are why Ch1 can't be finished)
- **B1 (was Issue #5) — Wire-shock float cinematic missing (dark corridor).**
  Interacting with the hanging live wire does nothing. It should: fire Pip's
  interior thought *"Hmm. Is that a live wire?"* (italic), then play a big
  lightning-bolt electrocution cinematic, then grant/boost float
  (`floatBoosted = true`). This is the second stage of the two-stage float unlock
  and part of what gates the corridor. Currently absent → float never boosts.
- **B2 (was Issue #6) — Corridor dead-ends; scenes not connected.** Pip reaches
  the dark corridor's right edge (`pip.x ≈ 948`) and the game ends. Two parts:
  (a) the corridor's internal puzzle chain never engages — at the dead-end ALL
  flags were `no` (`lights lit`, `sconceFixed`, `cartFound`, `janitorPaged`,
  `cart gone`), meaning the sconce→lights→cart→radio→janitor→stairs sequence never
  started, so the gated exit correctly refused; and (b) the rooms are discrete
  boxes that hard-cut at their edges instead of connecting, so even when wired it
  doesn't read as one continuous ship.
  **Connection requirement (from Julia):** Pip must get from each scene to the
  next — connect them edge-to-edge OR add short connective transition space,
  Claude Code's choice per seam. The requirement is *connected and walkable*, not
  a specific method. Every Ch1 scene→scene seam must be traversable on foot.

### Cosmetic / content — fix AFTER the chapter is walkable
- **C1 (was Issue #1) — Uncollectable gold object (cabin).** A gold object on the
  cabin side table can't be interacted with; pressing down (collect) does nothing,
  no key interacts. It should be collectable (the collect verb, per `02-game-design.md`).
- **C2 (was Issue #2) — Mirror replays reveal content on re-interaction (Cabin 646).**
  After the face-melt reveal cinematic has played (`mirrorRevealed` true),
  re-interacting shows fourth-wall / reveal narration again. Once revealed, the
  mirror should behave like an ordinary mirror — Pip just sees his ghost
  reflection. No melt replay, no meta narration.
- **C3 (was Issue #3) — Bed-reveal cinematic: art + line (Cabin 646).**
  (a) The bed doesn't read as a bed — the pale shape isn't legible as a child in a
  bed. (b) The line *"The boy in the bed does not move."* is flat third-person
  narration; it should be Pip's interior thought, first person, italic — e.g.
  *"Is that… me?"* (italic = interior thought, per the beat-order convention).
- **C4 (was Issue #4) — Cabin bed art + room contrast.** (a) The in-room bed
  (distinct from the C3 cinematic bed) also doesn't read as a bed. (b) Overall
  cabin contrast is too flat/murky — props (bed, dish, table) don't separate from
  the wall/floor. Needs enough tonal separation that objects are legible.

## Cross-issue notes (likely shared roots — diagnose before fixing)
- **C3a + C4a** are both "bed doesn't read as a bed" — likely one shared
  bed-drawing function used in both the cinematic and the room. Fixing the shared
  function may resolve both.
- **C2 + C3b** and B1's line are all Pip's interior-thought voice / italic
  styling — check whether interior thoughts have a consistent italic treatment.
- **B1** (wire-shock missing) may share a root with the long-standing "float never
  boosts" corridor trouble — verify whether the corridor's whole cinematic/gate
  chain is one broken system.

## How to run this (order matters)
1. **Diagnose the traversal blockers in writing first** (B1, B2) — root cause
   before any fix, per project rule. Why does the corridor puzzle never engage?
   Is the wire-shock beat missing/unwired? Where does each Ch1 seam dead-end?
2. **Fix B1 then B2** — make the corridor puzzle engageable and connect every
   Ch1 seam so Pip can walk start→finish.
3. **STOP and have Julia walk the full chapter on foot** to confirm it's traversable
   before touching cosmetics. (Do not skip this — CP-2 was closed without it and
   that's why we're here.)
4. **Then fix C1–C4** (cosmetics), diagnosing shared roots (beds, italic thoughts) first.
5. **STOP for Julia's final full playthrough.**

## Definition of done
- Julia can walk Chapter 1 from the very start through the finale on foot, no
  `warp()`, no dead-end, every scene connected.
- The corridor puzzle chain engages and completes (wire-shock → float; sconce →
  lights → cart → radio → janitor → stairs → kitchen).
- All six playtest issues resolved and confirmed by Julia in-browser.
- No cosmetic fix was made before the chapter was confirmed walkable.

## Standing constraints
- **Written root-cause before any fix.** CP-2 closing on a static trace instead of
  a playthrough is exactly the failure this rule prevents.
- **Julia's in-browser walk is the only "done" signal.** Claude Code does not
  self-certify traversal. STOP at the two checkpoints above.
- One GitHub issue per sub-sprint, closed with SHA; Sprint History row + Decisions
  Log entry in `design-docs/06-roadmap-and-open-questions.md` in the same commit.
  Log: the CP-2 "verify-only" closure was premature (Ch1 was not walkable); the
  corridor puzzle/wire-shock was the real blocker.
- **`DEBUG_WARP` stays `true`** for testing; **flip `false` before any push.**
- **Commit locally; DO NOT push** until Julia says so. Backlog is ~11 unpushed
  commits (G1c-1 `9dc855a` → latest); at push time show
  `git log origin/main..HEAD --oneline` and confirm `9dc855a` is in it.
- Single-file vanilla JS; art via `art-source.js` → `node build.js`;
  `node --check` PARSE OK after edits.
- **Tone is canon** (`01-story-bible.md`): gentle horror, warmth cutting grief,
  never cruel. The interior-thought lines (B1, C3b) and the bed-reveal must land
  as tender recognition, not shock or narration.

## Out of scope
- Chapters 2–8 (this goal is Ch1 only; roll forward after Ch1 is clean).
- Pacing/dialogue-trimming pass (that's the later CP-4/CP-5 work — except the two
  specific interior-thought line fixes called out in B1 and C3b).
- New story, characters, or mechanics beyond canon.
- Pip's sprite (settled as the arc ghost).
