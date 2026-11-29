# Sprint 44: Departure Cold-Open Cinematic (Cinematic 0)

## Goal
Open Chapter 1 with a wordless establishing cinematic — the Mnemosyne pulling away from the Bergen pier at night, smoke and a low horn — that pushes through a lit porthole and hands off to Pip waking in the hallway.

## Tone & creative license
*The Last Bites* is spooky, humorous, and warm (Aesthetic Rule 11). This is the chapter's overture: a grand old liner leaving port in the dark, a mournful horn across the water. The register is **quiet, a little lonely, faintly grand** — the voyage beginning, something unspoken in the horn. No dialogue. Let the image and sound carry it. Bring real craft to the ship silhouette and the smoke; this is the player's first impression of the whole game. License in the *how*; flag conflicts.

## Prerequisite
Sprint 43 (Bergen interior scenery) should ideally be merged first, so the cinematic's exterior palette and the interior window views feel like the same night. Not a hard block, but coordinate the night-sea/fjord palette between them.

---

## Locked decisions (this session)

1. **This is a cold open — Cinematic 0, before Pip wakes.** It precedes everything else in Chapter 1. The chapter's first frame is the ship, not Pip.

2. **Exterior = the title-screen ship, extended (decision a).** Reuse/extend the title-screen Mnemosyne silhouette: long dark hull, tall funnels, rows of lit portholes, the early-1900s grand-liner profile (Cunard/White Star era). Now positioned at the Bergen pier with a gangway, beginning to move. Consistent with the title screen by design.

3. **In frame: the ship and the port only.** Bergen pier at night — the pier, dock lights, fjord/mountain silhouettes behind, dark water, a low moon. **No people on the dock**, no grandparents, no coffin in this shot. Just the ship and the port.

4. **The ship pulls away from the pier, with smoke + horn.** As the low horn blasts, **smoke rises from the funnels** (the visual beat paired with the sound). The ship begins to move off the pier. A bit of rumble.

5. **Horn + rumble are synthesized** (Web Audio, per the Sprint 30 SFX system — no audio files). The "low horn" is a synth approximation: a low sustained tone with shaping/swell, not a sampled ship's horn. The rumble is low-frequency synth texture.

6. **Hand-off: camera zooms into a lit porthole → open on Pip in the hallway, yawning.** The camera pushes toward one lit porthole on the moving ship, in through it, and dissolves to the interior — **Pip in the hallway, yawning.** (Per locked canon: Pip wakes in the *hallway*, not in a cabin — the cabin doors 636–646 are off the hallway. See "Doc drift to fix" below.)

---

## The cinematic beat (sequence)

1. **Establishing hold** — the Mnemosyne at the Bergen pier at night. Title-screen silhouette, gangway down, dock lights, fjords behind, dark water, low moon. Still, quiet. A held breath.
2. **Horn + smoke** — a low synthesized horn swells; smoke rises/puffs from the funnels in time with it; a low rumble. The ship is waking up.
3. **Cast off** — the ship begins to drift away from the pier (slow lateral movement, gangway no longer connecting, a little churn at the waterline if it reads well). The port begins to slip past.
4. **Porthole push** — the camera moves toward one lit porthole on the hull, pushing in until the porthole fills the frame.
5. **Dissolve** — through the porthole's light into the interior. Cut/dissolve to:
6. **Pip in the hallway, yawning** — the existing Chapter 1 opening state. Player control resumes per the existing flow (hallway → grandparents' cabin → …).

Keep it brief — an overture, not a long film. A handful of seconds. Skippable per whatever the game's existing cinematic-skip convention is.

## Doc drift to fix (surfaced this session)
The opening canon is **Pip wakes in the hallway**, not in a cabin. If any design doc (e.g. `04-chapter-01-cabin-646.md`, `beats.md`, `01-story-bible.md`, the opening-cinematic references) says or implies Pip *wakes in the cabin* / *in Cabin 646*, correct it to: **Pip wakes in the hallway; the cabin doors (636–646) are off the hallway.** Verify and reconcile this as part of the sprint — it's a latent drift that has caused confusion. If the docs are already correct, note that and move on.

## Definition of done

- [ ] Chapter 1 opens on the exterior cold-open cinematic before any interior/Pip content.
- [ ] The ship reads as the title-screen Mnemosyne (consistent silhouette), at the Bergen pier with a gangway.
- [ ] In frame: ship + port only (pier, dock lights, fjords, water, moon) — no people/grandparents/coffin.
- [ ] A low synthesized horn sounds; smoke rises from the funnels paired with it; a low rumble plays.
- [ ] The ship visibly pulls away from the pier.
- [ ] The camera pushes into a lit porthole and dissolves to the interior.
- [ ] The cinematic hands off to Pip in the hallway, yawning — the existing Ch1 opening flow continues correctly.
- [ ] The cinematic is brief and skippable per the existing convention.
- [ ] Any "Pip wakes in the cabin" doc drift is corrected to "wakes in the hallway."
- [ ] Exterior night palette feels consistent with the Sprint 43 interior scenery.

## Implementation notes
- Build as a new cinematic (e.g. `drawDepartureCinematic` / a `'departure'` cinematic id) that runs as the very first thing in Chapter 1's flow, ahead of the current opening.
- Reuse the title-screen ship draw code where practical so the silhouette matches exactly — extract or share it rather than redrawing a different ship.
- Smoke: procedural puffs from the funnel tops, drifting and dissipating, timed to the horn swell.
- Horn: synth — a low fundamental with a slow attack/swell and a long decay; layer a fifth or octave for body if it helps it read as a ship's horn. Rumble: low-frequency noise/tone bed under it. Both respect the SFX mute toggle and the first-keypress audio-unlock gate.
- Porthole push: scale/translate the scene toward a chosen porthole, then crossfade to the interior opening. Reuse the game's existing transition/fade machinery if there is one.
- Respect the save system: a returning player who has seen the opening shouldn't be forced to re-watch it (per the autosave-at-end-of-beat convention) — gate it so it plays on a fresh start, not on every load into Ch1.

## Files to create or modify
- `game/index.html` — the departure cinematic; its placement as Ch1's first beat; the porthole-push transition; the synth horn + rumble; the smoke; the hand-off to the hallway-wake; the save/skip gating. Possibly factor the title-screen ship draw into a shared function.
- `04-chapter-01-cabin-646.md`, `beats.md`, `01-story-bible.md` — add Cinematic 0 (departure cold-open) to the opening; fix any "wakes in cabin" drift to "wakes in the hallway."
- `art-checklist.md` — add Cinematic 0 (departure) and flip to shipped.
- `06-roadmap-and-open-questions.md` — Sprint 44 Sprint History row; Decisions Log entry (Ch1 opens with the Bergen departure cold-open: title-screen ship, ship+port only, smoke+synth horn+rumble, porthole-push to Pip waking in the hallway; resolves the Bergen-departure open thread; confirms wake-in-hallway canon).

## Out of scope
- **Interior Bergen scenery** — Sprint 43 (this is the exterior cold-open only).
- **A new ship exterior design** — reuse the title-screen ship; no redesign.
- **People/grandparents/coffin on the dock** — not in this shot.
- **The Cabin 646 rework** (door removal, big window, mirror-melt redo) — separate sprint.
- **The full reachability/lighting fixes, character port, furniture** — separate sprints.

## Test checklist
- [ ] Start a fresh game — the departure cold-open plays first: ship at Bergen pier, horn + smoke, ship pulls away, porthole push, dissolve to Pip yawning in the hallway.
- [ ] The ship matches the title-screen silhouette.
- [ ] Only ship + port are in frame.
- [ ] Horn and rumble play (synth), respect the mute toggle, and don't fire before the audio-unlock gate.
- [ ] Smoke rises from the funnels with the horn.
- [ ] The hand-off lands correctly in the hallway and normal play resumes.
- [ ] The cinematic is skippable; a returning save doesn't force a re-watch.
- [ ] Docs no longer say Pip wakes in the cabin (if they ever did).
- [ ] `git diff` confined to the cinematic, its wiring, and the noted docs.
