# Sprint 29: Cinematics 7 + 8 (Chapter 1 Close)

## Goal
Build the two closing cinematics of Chapter 1 — the dock farewell (Cinematic 7, with the scripted Nøkken glimpse) and Henrik's notebook offer (Cinematic 8) — replacing the observation deck's placeholder end-card with the real emotional close of the chapter.

## Status & dependencies
- **Depends on Sprint 27** (the observation deck must exist and be built). This sprint replaces the deck's right-edge placeholder end-card with the Cinematic 7 → Nøkken glimpse → Cinematic 8 sequence.
- These are the **last two unbuilt Ch1 cinematics**. Cinematics 1–6b are shipped; 7 and 8 close the chapter. Tracked in GitHub issue #38.
- Both are **bespoke-composition cinematics** (a different space from the rooms Pip walks) — composed independently, not camera-zoom-on-current-room. See the camera convention below.
- Documentation-faithful to `beats.md` (Beats 12 and 13), `design-docs/03-art-and-aesthetic.md` (§ Cinematic 7, § Cinematic 8), and `design-docs/art-checklist.md`. Read all three before starting.

## Definition of done
- **Cinematic 7 (dock farewell)** plays when Pip reaches the observation deck's right edge (the trigger Sprint 27 left as a placeholder). Wide shot from the ship's deck looking down at the Bergen dock; grandparents walk away with a small wooden coffin; Babcia stops, looks up toward the ship, almost catches Pip's eye, then turns and continues; Dziadek does not turn; Pip waves from the railing, translucent. Cold blue-gray morning light, "frozen photograph" stillness. Space advances the three narration lines (verbatim below).
- **Nøkken glimpse** plays automatically after the farewell, with a ~3-second player-input lockout: a dark rooted shape with two amber eyes rises slightly in the harbor water, faint disturbed-water ring, then submerges. Sepia-monochrome painterly register. **NOT the humanoid Nøkken form** (that's Ch4+) — rooted-water-shape only. One italic narration line after.
- **Cinematic 8 (Henrik's offer)** triggers when Pip approaches Henrik on the deck (Henrik has come up from the kitchen). Two-shot at sunset, warm orange-pink horizon with distant port lights; Henrik offers the empty leather-bound notebook; three Henrik lines + final narration (verbatim below). Accepting ends Chapter 1.
- State flags set correctly across the sequence (listed below); `cinematic.played` updated; `chapter1Complete` set.
- The sequence reuses the existing cinematic system (`CINEMATIC_SCRIPTS`, `showCinematic`, `drawCinematic`, the Space-to-advance dialogue), matching how Cinematics 4–6b were built.
- Doc 06 Sprint History row + Decisions Log entry if any new decision is settled. Per CLAUDE.md: GitHub parent issue opened at start, closed with SHA. Commit AND push to origin.

## Context from design docs

### Cinematic 7 — the dock farewell

From `design-docs/03-art-and-aesthetic.md` § Cinematic 7:
> Wide shot from the ship's deck. Below, the dock at the first port. Pip's grandparents walking away with a small wooden box (the coffin). Babcia stops. Looks up toward the ship. Almost catches Pip's eye. Then turns and continues. Pip on the railing, translucent, waving with one small hand.

From `art-checklist.md`: *Cold blue-gray morning light. Frozen photograph quality.*

Beat 12 choreography (from `beats.md`), in order:
1. Wide shot from the ship's deck. Below, the dock at Bergen. Grandparents walk away with the coffin.
2. Babcia stops. She looks up toward the ship.
3. She almost catches Pip's eye — one held beat where the player should feel she *might* see him. She does not.
4. Babcia turns and continues. Dziadek does not turn.
5. Pip at the railing, translucent, waving with one small hand.

Cinematic 7 narration (verbatim, Space-advanced):
> *Babcia stops. She turns. She looks up toward the ship.*
> *Babcia is going to leave him. Pip knows this.*
> *He waves. He does not know if it is for her or for himself.*

### Nøkken glimpse (scripted, auto-plays after farewell)

From `beats.md` Beat 12, in order:
1. Farewell fades to room-mode briefly. Pip on the deck. Player input NOT yet returned.
2. Scene focuses on the harbor water below.
3. A shape rises slightly in the water — visible at the surface. Dark rooted form, two glowing amber eyes peering up, mostly submerged. Faint ring of disturbed water around it. (Per visual research: the rooted dark water-shape register — **NOT** the full humanoid Nøkken form.)
4. The glimpse lasts ~3 seconds.
5. The shape submerges. Ring settles. Gone.
6. Italic narration (Pip's thought, no spoken line):
> *Pip thinks of Henrik's story. He does not say its name.*
7. Player control returns.

From `art-checklist.md` (Nøkken glimpse): *~3 seconds. Sepia-monochrome painterly register. NOT the humanoid form — that's Ch4+.* Function: `drawNokkenGlimpse`.

### Cinematic 8 — Henrik's offer

From `design-docs/03-art-and-aesthetic.md` § Cinematic 8:
> Pip and Henrik on the deck at sunset (after the dock scene). Henrik is offering Pip an open recipe journal — pages blank. Behind them, the sun setting on dark water. The next port is implied — distant lights.

From `art-checklist.md`: *Warm orange-pink horizon. Intimate composition.* Notebook prop: *small leather-bound, Not built — Cinematic 8 prop.*

Beat 13 (from `beats.md`):
- Trigger: after Beat 12, Pip has room-mode control on the deck. **Henrik appears on the deck** (he came up from the kitchen after Pip left). Pip approaches Henrik; `↑` triggers Cinematic 8.
- Two-shot at sunset, distant port lights on the horizon, warm orange-pink light fills the frame.
- Henrik offers the empty leather-bound notebook (blank pages).

Cinematic 8 dialogue (verbatim, Space-advanced):
> HENRIK: *This was meant for you. Or someone like you.*
> HENRIK: *Fill it. Eat what you can. Listen to what you taste.*
> HENRIK: *And come back, if you can. I'll be in the kitchen.*

Final narration line (ends the chapter):
> *And so the mission begins.*

### Scale & composition conventions (from `design-docs/03-art-and-aesthetic.md`)
- **Bespoke cinematic compositions** (a different space — the dock farewell qualifies) are composed independently but respect canonical character scales relative to one another: adult ~0.55–0.65 door-heights, child ~0.35–0.45. The door itself need not appear.
- Babcia: elderly, kerchief, soft features, dark coat, grief in her shoulders. Dziadek: by her, back to us. Both already shipped as procedural sprites (`drawBabcia` / `drawDziadek` exist from Sprint 04) — reuse/adapt their established look at canonical scale.
- Cinematic 8 is a two-shot of Henrik + Pip — Henrik's procedural sprite already exists (Sprint 26). Reuse it.

## Implementation notes
- **Read the live `game/index.html` first.** Cinematics 4–6b are shipped — study `CINEMATIC_SCRIPTS`, `showCinematic(name, onEnd)`, `drawCinematic`, the `cinematic` state object, `cinematic.played`, and the Space-to-advance dialogue flow. Cinematics 7 and 8 follow that exact pattern. The art-checklist's "render order" list already anticipates `drawCinematic('dock-farewell')`, `drawNokkenGlimpse`, `drawCinematic('henriks-offer')`, and a notebook prop — use those names.
- **Trigger wiring:** Sprint 27 left the deck's right-edge as a placeholder end-card. Replace that trigger with `showCinematic('dock-farewell', onEnd)`. The farewell's `onEnd` chains into the Nøkken glimpse (input-locked ~3s), whose completion returns room-mode control on the deck and sets `nokkenGlimpsed`/`grandparentsLeft`.
- **Henrik on the deck:** after the glimpse, spawn Henrik as an inspectable on the deck (mirror the kitchen-Henrik inspectable pattern from Sprint 26 Stage 3 — gated so he only appears post-glimpse). `↑` near him fires `showCinematic('henriks-offer', onEnd)`. That `onEnd` sets `notebookReceived` and `chapter1Complete`.
- **Nøkken glimpse:** new `drawNokkenGlimpse` — a water-surface scene with a rooted dark shape and two amber eye-dots, a faint expanding/settling ring, sepia-monochrome palette. Use the existing time accumulator; ~3s scripted timeline with an input lockout flag. Do NOT draw the humanoid form. (Visual reference register: the rooted dark water-shape, not a figure.)
- **Notebook prop:** small leather-bound, blank — a procedural prop drawn within the Cinematic 8 composition (Henrik extends it toward Pip). The notebook is already Pip's HUD tool; this is the diegetic handoff of it.
- **Memory-mist:** these are NOT memory cinematics — do **not** set `cinematic.isMemory`. Cinematic 7 is cold/present-tense (blue-gray morning); Cinematic 8 is warm/present-tense (sunset). The memory-mist treatment is reserved for 6a/6b-style flashbacks.
- **Chapter end:** after Cinematic 8's final line, the chapter is complete. For this sprint, a clean end-card / fade ("End of Chapter 1") is the acceptable terminus — Ch2 does not exist yet. Set `chapter1Complete = true`.

## State changes (from `beats.md`)
- After Cinematic 7 + glimpse: `cinematic.played.add('dock-farewell')`; `chapterState.nokkenGlimpsed = true`; `chapterState.grandparentsLeft = true`.
- After Cinematic 8: `cinematic.played.add('henriks-offer')`; `chapterState.notebookReceived = true`; `chapterState.chapter1Complete = true`.

## Files to create or modify
- `game/index.html` — `CINEMATIC_SCRIPTS['dock-farewell']` + `drawCinematic('dock-farewell')`; `drawNokkenGlimpse` + its scripted timeline/lockout; deck right-edge trigger rewire (replacing Sprint 27 placeholder); post-glimpse Henrik-on-deck inspectable; `CINEMATIC_SCRIPTS['henriks-offer']` + `drawCinematic('henriks-offer')`; notebook prop; chapter-complete state.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row; Decisions Log entry if a new decision is settled.
- `beats.md` — flip Beats 12 and 13 status from "Not yet shipped" to shipped (with SHA).
- `art-checklist.md` — flip Cinematics 7, 8, the Nøkken glimpse, and the notebook prop from "Not built" to "Shipped procedural."

## Out of scope
- Chapter 2 and the actual port transition — Cinematic 8 ends on a clean "End of Chapter 1" terminus.
- Wind/ambient audio (the deck wind, the sob breath) — deferred to a sound-design sprint.
- Any Henrik-noticed-the-Nøkken reveal — `beats.md` explicitly flags this as unspoken / possibly-Ch4; do NOT define or visualize it here.
- The full humanoid Nøkken form — Ch4+ only. This glimpse is rooted-water-shape only.
- Aurora-line rotation, telescope inspect, or any Sprint 27 deck polish.

## Test checklist
- From the observation deck, walking off the right edge triggers Cinematic 7 (not the Sprint 27 placeholder end-card).
- Cinematic 7: wide deck-down composition, grandparents + coffin, Babcia's stop-and-almost-look held beat, she turns away, Dziadek doesn't turn, Pip waving translucent at the railing. Cold blue-gray light. Three narration lines advance on Space.
- Immediately after, the Nøkken glimpse plays: rooted dark shape, two amber eyes, water ring, ~3s, input locked, sepia register, NOT a humanoid figure. One italic line after. Control then returns on the deck.
- Henrik is now present on the deck; approaching him and pressing `↑` fires Cinematic 8.
- Cinematic 8: warm sunset two-shot, distant port lights, notebook offered; three Henrik lines + "And so the mission begins." advance on Space.
- Accepting ends the chapter cleanly; `chapter1Complete` is set.
- Clear localStorage, full run from chapter start: confirm the entire Ch1 sequence now plays end-to-end through both closing cinematics in canonical order.
