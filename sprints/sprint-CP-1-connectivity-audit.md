# Sprint CP-1: Connectivity Audit — Map Every Scene Transition

## Goal
Produce a complete, evidence-backed punch-list of every place the game's scenes fail to connect into one continuous walkable path — Chapter 1 first, then a lighter pass across Chapters 2–8 — so the wiring sprints that follow target real gaps, not guesses.

## This is READ-ONLY. No code changes, no fixes, no commits to game logic. Diagnosis only.

## Definition of done
- A written audit document exists listing, for every scene/room in Chapter 1: its scene id/name, the scenes it *should* connect to (entry and exit), and whether each transition is actually wired, with file/line evidence.
- Every **gap** (a transition that should exist but doesn't, or exists but doesn't fire, or has no target) is listed explicitly as a punch-list item.
- A lighter same-format pass covers Chapters 2–8: for each chapter, list its scenes and flag obvious connectivity gaps (don't trace every flag, but identify where scenes are clearly islands).
- The audit names, for Chapter 1 specifically, the **single continuous path** Pip should be able to walk start→finish, and marks where that path is currently broken.
- Saved as `design-docs/audits/connectivity-audit-2026-06.md` (create the `audits/` dir if needed). This is a doc deliverable — it may be committed (doc-only), but NO game-logic changes.

## Context from design docs
The game is a continuous, connected side-scrolling map: Pip travels an unbroken path through each chapter, and chapters hand off in sequence (Ch1 Bergen/ship → Ch2 Tallinn → … → Ch8 Greenpoint). Chapter 1's canonical room order (`design-docs/ch01-canonical-beat-order.md`): cold-open → hallway → grandparents' cabin → Cabin 646 → dark corridor → kitchen → observation deck. The recently-fixed transitions: hallway→corridor (Sprint G-S4) and the corridor→kitchen cart puzzle (Sprint signposting fix `16bbb66`). The `warp()` debug tool (DEBUG_WARP) has jump targets that encode each scene's expected entry state — these are a useful map of what scenes exist.

## What to investigate (Chapter 1, in depth)
For each Ch1 scene, document with file/line evidence in `game/index.html`:
1. **Scene inventory.** Every distinct room/scene/state the player occupies in Ch1, by its in-code id/flag/state name.
2. **Intended connections.** For each scene, which scene(s) it should lead *to* and come *from*, per the canonical beat order.
3. **Actual wiring.** For each intended transition: is there a real transition in code? What triggers it (position threshold, flag, interaction)? Does it point at a real target scene, or is it missing/stubbed/null?
4. **Gaps.** Flag every transition that: doesn't exist, exists but its trigger condition can't be satisfied in normal play, or points at no valid target. These are the punch-list items.
5. **The continuous path.** State the full intended foot-path through Ch1 and mark exactly where it breaks today.

## What to investigate (Chapters 2–8, lighter)
For each of Ch2–8: list the scenes that exist (per the chapter outlines `ch02-…` through `ch08-…` and the GOAL-1 build), and flag where scenes are clearly disconnected islands. Do NOT exhaustively trace every flag for Ch2–8 — just identify the obvious structural gaps so the later wiring sprints have a map. Also flag each **chapter→chapter hand-off** (Ch1→Ch2, etc.): does a transition exist between chapters, or do they not connect at all?

## Out of scope
- Any fix. No wiring, no code edits to game logic. (Doc creation only.)
- Dialogue/pacing — that's CP-4/CP-5, not this sprint.
- Art.
- Pushing; the unpushed-commit backlog stays untouched.

## Deliverable format
A markdown table per chapter:

| Scene | Should connect FROM | Should connect TO | Wired? | Trigger | Gap? |
|-------|--------------------|--------------------|--------|---------|------|

…followed by a prose punch-list of every gap, ordered by where it falls on the critical path (blockers first), and a closing statement of Ch1's continuous-path break-points.

## Governance
- Doc-only deliverable. If committed, it's a docs commit (the audit file + a Sprint History row noting the audit ran). No game-logic changes in the commit.
- Open a GitHub issue for the audit; close it with the doc-commit SHA.
- Do not push.

## Why read-only
This audit's output is the input to Sprints CP-2 (Ch1 wiring) and CP-3 (chapter hand-offs). Writing those wiring sprints before the gaps are enumerated would repeat this project's recurring failure: a spec written ahead of the diagnosis. Audit first, wire second.
