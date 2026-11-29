# Sprint 47: Four Play-Test Bug Fixes (Upstairs)

## Goal
Fix four specific bugs Julia found playing the live game after Sprint 45 — three are regressions/misfires in recent work, one is a character pose. All in `game/index.html`.

## This is a targeted bug-fix sprint. No new features, no redesign.
Four surgical fixes. Each is verifiable by playing. Before changing each, read the current code for it so the fix is precise, not a guess.

## Tone
Spooky, humorous, warm; gentle never cruel (Aesthetic Rule 11).

---

## The four bugs

### 1. Bulletin board fires before the passenger walk-through (gate not working)
Sprint 45 added `get node()` returning `null` until `passenger.thoughtBeatFired` — but the bulletin board **still triggers before the passenger walks through Pip.** The gate isn't doing its job.
- **Diagnose:** is `passenger.thoughtBeatFired` ever set to `true`? Where, and does it fire *after* the passenger passes through Pip and the "they didn't see me" beat plays? Or is the flag never set / set too early / not the flag the board actually checks?
- **Fix:** the bulletin board must be non-interactable (no sparkle, no inspect) until the passenger has walked through Pip and that beat has resolved. Confirm the flag is set at the right moment and the board's gate reads it.

### 2. Cold-open hand-off: "Pip yawns" narration plays over the port scenery instead of in the hallway
The Sprint 44 departure cold-open is supposed to: show the ship at port → horn/smoke → pull away → **zoom through a porthole → dissolve → land on Pip in the hallway, yawning.** Currently the "Pip yawns" narration is firing **over the port/exterior scene**, not after the dissolve into the hallway.
- **Diagnose:** the yawn narration/beat is being triggered too early — during or before the porthole-push/dissolve rather than after the transition completes into the hallway interior.
- **Fix:** the yawn (and any "Pip wakes in the hallway" narration) must play **only after** the cold-open fully dissolves into the hallway interior — Pip visible in the hallway first, *then* the yawn. The exterior cold-open should carry no Pip narration.

### 3. Grandparents'-room entry cinematic: remove the first (blob) angle
Entering the grandparents' room plays a **two-angle cinematic**: first angle (a beat — shows the old/blob versions), then a second angle (correct, designed art). Remove the **first angle** so the scene opens directly on the second (correct) angle.
- **Fix:** cut the first beat/angle of the grandparents'-room entry cinematic. The cinematic now begins on what is currently the second angle, with the correct character art. Keep the rest of the cinematic and its hand-off to room play intact.
- Verify no state the first angle used to set is lost (if the first angle advanced a flag or timer the rest depends on, preserve that; only the *visual first beat* is removed).

### 4. Babcia is standing on the bed → she must sit, hunched, head in hands, sobbing
Babcia currently renders standing (on/at the bed). The narration says *"Babcia is on the bed with her head in her hands… She is sobbing."* Her pose must match.
- **Fix:** pose Babcia **seated on the bed, hunched forward, head in her hands** — the grieving pose the text describes. Keep the sob-bob animation (the small shake of sobbing). She is not standing, not full-height; she's collapsed inward with grief.
- Use the approved gallery Babcia design (kerchief, coat, the design ported in Sprint 45) but in the *seated head-in-hands* posture for this scene.

---

## Definition of done
- [ ] The bulletin board cannot be triggered until the passenger has walked through Pip and that beat resolves; the flag is confirmed to set at the right moment.
- [ ] The "Pip yawns" narration plays only after the cold-open dissolves into the hallway, with Pip visible in the hallway — never over the port scene.
- [ ] The grandparents'-room entry cinematic opens directly on the correct-art angle; the blob first-angle is gone; no dependent state lost.
- [ ] Babcia is seated on the bed, hunched, head in hands, sobbing — matching the narration; sob animation intact.

## Files to modify
- `game/index.html` — the bulletin-board gate + `passenger.thoughtBeatFired` wiring; the departure-cinematic → hallway-yawn hand-off timing; the grandparents'-room entry cinematic (remove first angle); Babcia's seated head-in-hands pose for the grief scene.
- `beats.md` / `04-chapter-01-cabin-646.md` — only if a beat's described sequence changes (e.g. note the grandparents' entry cinematic is now single-angle); otherwise no doc change.
- `06-roadmap-and-open-questions.md` — Sprint 47 Sprint History row.

## Out of scope
- **Downstairs cluster** (dark corridor, echo-spiders, kitchen, deck, farewell) — Sprint 46.
- **Any new art or redesign** beyond Babcia's pose.
- **Re-porting characters** — they're in from Sprint 45; this only fixes Babcia's *pose*, not her design.

## Test checklist
- [ ] Start fresh: the cold-open plays (ship, horn, smoke, pull away, porthole zoom), dissolves to the hallway, and *then* Pip yawns — no yawn text over the port scene.
- [ ] In the hallway: walk so the passenger approaches and passes through Pip; the "they didn't see me" beat plays; only *after* that can the bulletin board be inspected. Before it, the board does nothing / no sparkle.
- [ ] Enter the grandparents' room: the cinematic opens on the correct designed art immediately — no blob angle first.
- [ ] In the grandparents' room / bed-reveal: Babcia is seated, hunched, head in hands, sobbing — not standing.
- [ ] `git diff` confined to the listed files; committed and pushed; SHA reported.
