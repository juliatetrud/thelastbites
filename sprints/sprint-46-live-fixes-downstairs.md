# Sprint 46: Live-Game Fixes — Downstairs Cluster (Dark Corridor, Kitchen, Ending)

## Goal
Fix the actual playable game (`game/index.html`) against Julia's problem list — the downstairs half: light the dark corridor, add the echo-spiders Pip floats past, fix the Skillingsboller, and make the kitchen → deck → farewell sequence actually reachable and playable so Chapter 1 plays to its real end instead of dead-ending.

## This sprint fixes the live game. No gallery, no audit, no foundation.
Every change lands in `game/index.html` and is verifiable by playing.

## Prerequisite
Sprint 45 (upstairs) should land first — it unlocks float at the bed reveal, which this sprint's corridor depends on (Pip floats *past* the spiders here; he already has the ability by the time he arrives).

## Tone & creative license
Spooky, humorous, warm; gentle, never cruel (Aesthetic Rule 11). The echo-spiders are **bouncy and mischievous**, not scary. License in the *how*; flag conflicts.

---

## CRITICAL FIRST STEP — establish what's actually there
Julia reports the chapter "ends in the dark hallway — no kitchen, nothing." The Sprint 38 audit (a static code read, not a play-test) claimed the kitchen/deck/farewell functions *exist and are wired*, dead-ending only because of the dark overlay, an invisible stairwell, and a gated transition with no cue. **These two accounts may not agree, and Julia's play experience is the ground truth.**

So **before fixing anything**, trace and report the real state of the downstairs path in `game/index.html`:
1. Does the stairwell from the hallway to the dark corridor actually work — can Pip get down?
2. Inside the dark corridor: is it navigable, or is the overlay too dark to find the exit?
3. Does the dark corridor → kitchen transition exist and fire?
4. Does the kitchen scene (Henrik, the plate, cinematics 4/5/6a/6b, the Nøkken story, the Bamsemums tutorial) actually *play*, or are the functions stubs?
5. Does kitchen → observation deck → dock farewell (Cin 7) → Nøkken glimpse → Henrik's offer (Cin 8) → chapter end actually run?

**Report this trace first.** Then fix per the findings: if the back half exists but is unreachable, the fix is reachability + lighting; if pieces are stubs or missing, build them per the Ch1 outline and `04-chapter-01-cabin-646.md`. Do not assume the audit was right; verify against the running code.

---

## Julia's problem list — the downstairs items

### A. Dark corridor: too dark → lit but atmospheric
The corridor is near-black (96% overlay) — genuinely unnavigable. **Add portholes and candles so it's dark but not black** — the player must be able to see the room, the path, the cart, and the stairwell. Gentle-dark, never frustrating-dark (the locked Decision D / Aesthetic Rule on visibility). The puzzle's lighting change can still brighten it further, but the floor of visibility must rise so the player can always navigate.

### B. Echo-spiders → design in-game + float-to-avoid
Port the approved gallery echo-spider into the dark corridor (warm-amber translucent, bouncy/mischievous). **Two staging types:** floor-skitterers and ceiling-danglers that bob up and down on their threads. **Pip floats past them to avoid them** — bumping one drains a small breath of strength; floating over the floor ones and timing the rise between the bobbing ceiling ones is the mechanic. Sparse (one or two of each — unattended, not infested). This is the per-chapter echo-creature traversal pattern.

### C. Stairwell visible/navigable
The stairwell down to the kitchen must be **visible and usable** once the player should be able to descend (per the gate). No walking into a blank dark wall with no cue.

### D. Kitchen → deck → farewell reachable and playable
Whatever the trace finds: make the full back half **reachable and play correctly** — the kitchen scene (Henrik sees Pip, feeds him, the doubled first-taste memory cinematics, the Nøkken story, the journal, the candle), then the observation deck, then the dock farewell, the Nøkken glimpse, Henrik's offer, and the chapter-end card. Surface any invisible gates (e.g. kitchen→deck gated on `nokkenStoryHeard`) with a visible cue so the player knows the way is open.

### E. Skillingsboller uncollectable → fix + universal collect flow
The dark-corridor Skillingsboller can't be collected (the risk-window/gate closes before the collect verb is usable). **Fix it so it's collectable**, and use the **same universal treat-collect flow as Sprint 45** — wrapper flash on screen → drops to notebook → celebratory horn. All treats behave identically.

### F. Candle payoff (from outline)
Per the Ch1 outline, Henrik gives Pip a **candle** at the journal beat (Beat 13) — "the corridors get dark." If the corridor lighting and the candle are meant to connect, wire it sensibly; at minimum ensure the candle is received in the kitchen ending beat as the outline specifies.

---

## Definition of done
- [ ] Trace report delivered first: the true state of stairwell → corridor → kitchen → deck → farewell.
- [ ] Dark corridor is navigable — portholes + candles, dark but not black; player can always see the path, cart, and stairwell.
- [ ] Echo-spiders present (floor + bobbing ceiling), bouncy/mischievous, warm-amber; Pip floats to avoid; bumping drains a little strength; sparse.
- [ ] Stairwell visible and usable when the gate allows.
- [ ] The full kitchen → deck → farewell sequence is reachable and plays to the chapter-end card; invisible gates given visible cues.
- [ ] Skillingsboller collectable, using the universal wrapper-flash + horn flow.
- [ ] Candle handled per the outline.
- [ ] Chapter 1 plays start (after the Sprint 44 cold-open) to finish without dead-ending.

## Files to modify
- `game/index.html` — dark-corridor lighting (portholes/candles, raise the visibility floor); echo-spider in-game draw + float-avoidance behavior; stairwell visibility/gate; reachability + cue fixes across corridor→kitchen→deck→farewell; build any stubbed back-half pieces the trace reveals; Skillingsboller collect fix + universal treat flow (shared with Sprint 45); candle receipt.
- `dark-corridor.md`, `04-chapter-01-cabin-646.md`, `beats.md` — reconcile to what's built (corridor lit; spiders only; float used not taught here; reachability).
- `06-roadmap-and-open-questions.md` — Sprint 46 row; Decisions Log (corridor visibility floor; echo-spiders in game; back-half reachability resolution).
- `art-checklist.md` — status updates.

## Out of scope
- **Upstairs items** — Sprint 45 (characters, cabin, mirror/bed cinematics, tears, apron, upstairs treats).
- **The departure cold-open** — Sprint 44.
- **New Bergen scenery art** — Sprint 43 (the corridor's portholes reveal whatever scenery exists).
- **Janitor/Doctor full redesign** — the janitor's scripted walk and the doctor's cinematic should *work*, but a from-scratch gallery redesign of those two is a later pass; use what's there unless the trace shows they're broken.

## Test checklist
- [ ] Read the trace report — it states plainly what existed vs. what was built.
- [ ] From the hallway (post bed-reveal), descend the stairwell — it's visible and works.
- [ ] In the dark corridor: you can see; navigate it; spiders skitter on the floor and bob from the ceiling; floating avoids them; bumping costs a little strength.
- [ ] Collect the Skillingsboller: wrapper flash → notebook → horn.
- [ ] Reach the kitchen: Henrik sees Pip, the meal/cinematics/Nøkken story/Bamsemums tutorial all play.
- [ ] Continue to the observation deck, then the dock farewell, Nøkken glimpse, Henrik's offer, and the End of Chapter 1 card — no dead-end.
- [ ] `git diff` confined to the listed files; committed and pushed; SHA reported.
