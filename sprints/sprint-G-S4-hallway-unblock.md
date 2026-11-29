# Sprint G-S4: Chapter 1 Hallway → Corridor → Kitchen — Unblock (self-bisecting)

## Goal
Make Chapter 1 traversable past the hallway: the player must be able to walk from the hallway, down to the dark corridor, and through to the kitchen where Henrik is. Right now the player gets permanently stuck in the hallway and the game cannot progress.

## Definition of done
- From a fresh game start, playing the canonical Ch1 beats, the player reaches the hallway and can proceed forward/down to the dark corridor — no silent wall, no dead-end.
- The dark corridor → stairwell → kitchen descent chain completes and lands the player in the kitchen with Henrik.
- The root cause is identified **in writing** (in the GitHub issue and the commit message) before the fix is applied — even though this sprint authorizes fixing in the same session.
- Julia confirms full hallway → corridor → kitchen traversal in-browser (Cmd-Shift-R).

## Background (diagnosis already done — this is the confirmed shortlist)
A prior diagnostic session traced the blocker to the hallway→corridor transition gate at approximately `game/index.html:3235`, gated on `cabinState.beatStage === 'post-bed'`. The player gets stuck in the hallway because that gate is not satisfied when expected. The cause is ONE of two scenarios, which this sprint will distinguish by direct state inspection, then fix accordingly:

- **Scenario (b) — early cabin exit dead-end.** `beatStage` is `'pre-mirror'` or `'pre-bed'` when the player is in the hallway: they entered Cabin 646 but left (via the left door at ~`:3222`) before the bed-reveal cinematic completed, so `beatStage` never advanced to `'post-bed'`. The beat is genuinely incomplete and the player is in an unwinnable state with no signposting.
- **Scenario (c) — real transition defect.** `beatStage` IS `'post-bed'` (the bed reveal finished) but the hallway→corridor transition at `:3235` still won't fire — a genuine gate/transition bug.

(Two earlier scenarios (a)/(b) about signposting collapse into (b) for fix purposes; the live distinction that matters is "beat incomplete" vs "beat complete but transition broken.")

## Step 1 — Self-bisect (do this first, report findings)
Add a temporary debug probe (a one-line `console.log` or an on-canvas debug readout, your choice) that surfaces, at the moment the player is in the hallway pressing toward the corridor:
- `cabinState.beatStage`
- `cabinState.bedRevealed`
- `pip.x` (confirm the player actually reaches the transition threshold, ~1312)

Then trace **statically** (you do not need a live browser — read the code) the full flag path from a fresh start to the hallway:
1. What sets `beatStage = 'post-bed'`, and in which cinematic/callback `onEnd`?
2. Is that callback actually reached in normal play, or can it be skipped (e.g. by exiting the cabin early via `:3222`)?
3. Does the bed-reveal cinematic's `onEnd` reliably fire, or can it be interrupted/stalled so the flag never sets?

**Report which scenario the code supports** (with file/line evidence) before writing the fix. If the static trace is genuinely ambiguous between (b) and (c), leave the debug probe in, state that Julia needs to read the probe values once in-browser, and stop. Otherwise proceed to the matching fix.

## Step 2 — Apply the matching fix

**If Scenario (b) — early cabin exit / incomplete beat:**
The defect is that the player can leave Cabin 646 before the bed reveal and strand themselves. Smallest robust fix, in priority order — pick the one that best matches the existing code structure and explain your choice:
- Prevent the premature exit: gate the Cabin 646 left-door exit (`:3222`) so it does not return the player to the hallway until the bed-reveal beat has completed (`bedRevealed` / `beatStage === 'post-bed'`). The cabin's required beat must finish before the player can leave.
- OR, if blocking the exit conflicts with intended movement, ensure re-entering Cabin 646 re-arms and completes the bed-reveal beat so the player can recover rather than being permanently stuck.
Do NOT change the canonical beat order or the meaning of `post-bed`; just make the beat non-skippable / recoverable.

**If Scenario (c) — real transition defect at :3235:**
Fix the hallway→corridor transition so that when `beatStage === 'post-bed'` and the player reaches the threshold, the transition fires and descends toward the dark corridor. Diagnose the specific failure (wrong flag name, wrong threshold, a second condition that never satisfies, a transition target that doesn't exist) and apply the minimal correction. Confirm the downstream chain (corridor float boost → janitor cart removal → stairwell descent → kitchen) is wired and reachable; if a link past the hallway gate is also broken, note it but do not expand scope beyond reaching the kitchen.

## Step 3 — Verify the full path
After the fix, statically confirm the entire chain is reachable: hallway → dark corridor → (electricity/float/janitor as already built) → stairwell → kitchen with Henrik. Remove the temporary debug probe before committing (or leave a single guarded `DEBUG` flag, off by default — your call, state which).

## Out of scope
- The `IndexSizeError` audio-volume bug (a fade computes volume ≈ -0.016, outside [0,1]). Real but separate — log it as a known issue / open question; do not fix here.
- Pip art (done in G-S3).
- Any chapter past Ch1.
- Rebuilding the dark corridor's electricity/float/janitor mechanics — preserve existing Sprint 41/46/G1/G1b work; only repair what blocks reaching the kitchen.
- Pushing. There are unpushed commits (G1c-1, G-S2, G-S3); do not push, rebase, or alter them.

## Governance (same commit as the fix)
- Sprint History row + Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md`: record the confirmed root cause (scenario b or c), the exact fix, and — if Scenario (b) — the standing rule that **Cabin 646's bed-reveal beat must be non-skippable / recoverable so the hallway gate can never strand the player.**
- Add an open-questions / known-issues note for the `IndexSizeError` volume bug.
- Open a GitHub issue for the sprint; close it with the resolving SHA.
- Run `node build.js` if any change touched `art-source.js` (unlikely here — this is game-logic, edited directly in `game/index.html`). Extract inline JS and `node --check` → must be PARSE OK.
- Commit locally; **do not push.** Stop for Julia's browser verification.

## Test checklist (Julia, Cmd-Shift-R)
1. Fresh start → play through the cold-open and Cabin 646 beats → bed reveal completes.
2. In the hallway, walk toward the descending stairs / dark corridor — the player proceeds; no silent wall.
3. Dark corridor completes (lights, float, janitor/cart) as already built.
4. Descending the stairwell transitions to the kitchen; Henrik is there.
5. (If Scenario b fix) Try to leave Cabin 646 *before* the bed reveal — confirm the player can no longer strand themselves.
