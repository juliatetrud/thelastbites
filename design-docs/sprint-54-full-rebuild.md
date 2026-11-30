# Sprint 54: Full Rebuild — The Last Bites, Title to Credits

## Goal
Write the whole redesigned game, from title screen to credits, as a new single-file game built on the Sprint 53 proof-slice engine, with a creature fight in every chapter, the meal-and-memory reward after each, possess-and-seal from Chapter 5, and the Shadow finale, replacing the live game chapter by chapter.

## How to run this sprint
- This is one long run in **11 stages** (0–10), done in order. Commit after each stage and push to `main`. The live game changes as each chapter lands (Julia's choice), so the title screen must always reach the newest finished chapter and then end on a "to be continued" card.
- **Keep a progress file**, `game/REBUILD-PROGRESS.md`: stage, what's done, what's next, open DRAFT items. Update it after every stage. If the session compacts or a new session starts, resume from that file and this spec, not from memory.
- **Don't stop for story gaps.** Where a line, fight beat or detail isn't settled by the docs, write it, tag it `DRAFT`, list it in `design-docs/RULINGS.md`, and keep going. Stop and ask only if something can't be undone (deleting files that aren't in git, rewriting git history) or if two locked rules contradict so that building either way breaks one.
- **Ponytail rules hold:** smallest change that fully works, no frameworks, no installs (Node included), one file for the game.

## Definition of done
- `game/index.html` is the new game. A fresh save plays from the title screen to the credits on desktop and on a phone with no console errors.
- All 8 chapters are built, each with: its rooms, a foreshadow of the creature, one boss fight, the cook, the meal, the memory, ≥3 inspectables per room, 3–6 treats, and Henrik's hand-off line at the start.
- Chapters 1–4 are survive-and-outwit fights. Henrik teaches the chant at the end of Chapter 4. Chapters 5–7 are weaken → possess → chant → seal. Chapter 8 is the Shadow fight with joyful memories as Pip's attacks, ending in reintegration.
- Sealed jars appear on a shelf in Cabin 646.
- Losing any fight re-forms Pip at the fight's start in under 2 s. Quitting mid-scene or mid-fight resumes cleanly.
- The headless walk (`tools/walk.js`, run in the Mac's built-in JavaScript shell) crosses every room edge, plays every scene, simulates every fight to a win, and reaches the credits with zero errors.
- Pip is the unchanged smooth bezier ghost everywhere.
- Doc 06, the story bible, `02-game-design.md` and `08-character-reference-sheets.md` describe the new game. `design-docs/RULINGS.md` lists every DRAFT for Julia.
- The old game is preserved at `archive/game-v1/index.html` and nothing links to it.

## Context from design docs

### Decisions made by Julia, 28 Nov 2026 (these override older locked entries)
- **Combat.** Pip fights the creatures: one real-time, side-scrolling boss fight per chapter. This replaces "no combat, no fail states."
- **Losing.** Pip fades and re-forms at the fight's start. No lives, no lost progress. **(Addendum 3, Sprint 57: at the start of the phase he was in.)**
- **The midpoint.** At the end of Ch4, Henrik teaches Pip the sealing chant. From Ch5, Pip weakens a creature, possesses it, chants, and seals it in a container.
- **Meals stay.** After each fight the cook feeds Pip and he gains the memory. The ending and the locked final line are kept: "Mmmm. That was a perfect last bite."
- **The Shadow (Ch8)** is a real-time fight where Pip's attacks are the joyful meal memories. It ends in reintegration, not sealing ("answered, not killed").
- **Pip's art** is unchanged: the smooth arc/bezier silhouette, round bald head, four-foot base, faint coral blush, small dark mouth.
- **The world** is a detailed side-scroller at the density of the Sprint 53 corridor (*Owlboy*-like "hi-bit").
- **Build path.** A new file grown from `demos/proof-slice-v2.html`. Replace the live game as chapters land.
- **Testing.** A headless walk in the Mac's built-in JavaScript shell is allowed (no installs, no browser). Look, feel and sign-off stay Julia's.

### Creature roster and how each fight ends

| Ch | Creature | Type | Resolution |
|---|---|---|---|
| 1 | Mother echo-spider (Sprint 53) | Mischievous | Tangled in her own silk; scuttles off sheepishly. Reuse the Sprint 53 fight with Julia's notes. |
| 2 | Haldjas | Misguided | She guards Leida's family line and thinks Pip is a threat (to Pätu and the family). The fight ends when she sees he isn't; she softens to gold and stays with Leida. |
| 3 | Black Shuck | Mischievous | A huge frightening dog who is mostly playing. The fight ends with him bounding off, pleased with himself. |
| 4 | Karakoncolos | Misguided | Keep the candle mechanic inside the fight (keep a candle lit while he blows) and Pätu charging to rout him. His line "I don't remember" must stay; it returns in the Shadow's voice. Then the midpoint: Henrik teaches the chant. |
| 5 | Mamlambo | Evil | The first seal. Keep the bible beat: its pull fails because Pip is already dead, and Pip sends the warm Iris-family memory into it ("warmth is a thing the bad creature cannot hold"). Sealed for good; its jar stays dark. Iris subplot on ship. |
| 6 | Pocong | Misguided | Seen through his eyes during possession, the seal reads as rest. Released at peace in Ch8. |
| 7 | Boitatá | Evil | Sealed for good. Keep "burns in home's own amber, which is why Chapter 7 unsettles." Erik's birthday subplot on ship. |
| 8 | The Shadow | Pip himself | Tangled black wires, never settles, memories flicker inside like TV channels. Each joyful memory Pip lands overrides a painful one; the final dissolve is into Pip. Not stabbed, not sealed. After it, Pip releases the Pocong, cooks pierogi with Henrik, and takes the last bite. |

Creature visuals and colours: `08-character-reference-sheets.md` and `character-gallery.html`. Gallery draw functions are the source of truth for appearance, never prose. Pocong's thick orbiting smoke is locked. Each other creature needs its own visual register, not a smoke variant.

### Fight rules (from the Sprint 53 slice; tune with Julia's slice notes if `demos/proof-slice-v2-NOTES.md` or the issue thread has them)
- Every attack has a visible and audible wind-up (≥0.5 s). Phases change form and pattern as the fight goes. If the player fails, they should know why.
- 2–3 phases per creature, plus a possession phase from Ch5.
- Pip's meter: a hit takes 25, so 4 hits lose. Brief invulnerability after a hit. **(Replaced by Addendum 3, Sprint 57: hits by chapter, 1.2 s safe after a hit.)**
- Floating is never a safe hiding place.
- Gentle mode: drops the last phase and lengthens tells by 50%. It's a setting in the pause menu, not a key that collides with movement.
- Target: 60–150 s for a first win, most players winning within 3 tries. Fights get longer and richer chapter by chapter.
- Tone: frightening, never cruel. No gore, no jump scares; fear from anticipation. Mischievous creatures can be funny.

### Possess, chant, seal (Ch5–7)
1. **Weaken:** the fight phases.
2. **Possess:** when the creature is stunned, Pip slips inside. Show a short beat (3–6 s) seeing through its eyes, which reveals one thing about it. For the misguided, this is why it went wrong.
3. **Chant:** a short input sequence the player performs, shown as a ring of symbols (forgiving timing, retry on miss without losing the fight).
4. **Seal:** the creature is drawn into a container from that chapter's kitchen (Claude Code chooses; DRAFT). Evil jars go dark; misguided jars glow faintly. All jars go on the Cabin 646 shelf.

### Story spine and fixes to build in (from the 27 Nov plan, "Story" section)
- Pip is an 11-year-old from Greenpoint who dies in his sleep on the first night of a world cruise and wakes as a ghost. Henrik, the ship's chef and the only one who sees him, gives the rule. **Update the rule** to include the creatures (DRAFT): taste the world properly, and stand up to what stands between you and each cook, and the door will open.
- State the goal clearly in Ch1 (Henrik).
- Cause of death: use the bible's undiagnosed heart condition, say it once in Ch1, and change the Shadow's "murdered" line (game line ~23318). DRAFT; listed in RULINGS.
- Seed Pip's parents twice before Ch8: a photograph to inspect in the grandparents' cabin, and one mid-game mention.
- Answer "how can you see me?": Henrik answers it in Ch7 after Erik; each cook gets half a line when first noticing Pip.
- Henrik's loss: settle the dates once, and let him say plainly in Ch7 that they drowned. DRAFT; list the chosen dates in RULINGS.
- In the finale, Pip takes the last bite (the bible).
- Remove design labels leaking into narration ("the matches from Ch3", "the boy from Ch6", "the Ch1 mirror").
- Fix the small slips: Pip is 11 everywhere; Sam everywhere *[as pasted this said "Sam everywhere"; corrected by Julia's ruling of 29 Nov 2026, see the end of this file]*; the port is Käsmu (the chapter is Estonia); "six chairs" matches the people listed; the Ch8 riddle answers describe the real earlier chapters.
- Names: Babcia and Dziadek are canonical. Marta and Jan are retired and must not appear.
- Ch1 dialogue follows `ch01-playscript.docx` verbatim, except the new fight, the goal line and the cause-of-death line, which are DRAFT additions listed in RULINGS. Don't reword Julia's lines.
- Pacing: Henrik hand-off line at each chapter's start (port, cook, what Pip is still missing), and the notebook count on every chapter card ("3 of 8"). **(Sprint 59, Julia: the hand-off is said in Henrik's kitchen, in a ship visit after every port. See `design-docs/sprint-59-family-and-ship.md`, Part B.)**
- Ch7 currently gives away the finale's answer; trim it to a hint.

### Gameplay rules carried over from the plan
- ≥3 inspectables per room, hung on drawn props; inspect text is where the narrator's humour lives. 3–6 treats per chapter, with the wrapper flash and horn.
- Each chapter runs wordless walk → creature → cook → meal → Henrik.
- Music: silence on wordless walks, a monster track for fights, the chef track for meals. **(Replaced by Julia's music map of 29 Nov 2026, Sprint 56: see the Music section at the top of `design-docs/AUDIO-CUES.md`.)**
- Show each creature once before the fight (foreshadow).
- No more than 4 lines of text before the player moves or chooses. Narration advances on Space, click or tap.
- Warm-amber glow means Pip can pass through; no glow means inert.
- Continuous map: no hard dead ends; blocked exits always say why in Pip's voice.
- Target 15–30 min per chapter.

### Art rules
- 480×270, whole-pixel positions, camera rounded once, canvas at whole multiples.
- All colours are tokens in the `C` table. Shade by hue: shadows lean blue-violet, highlights lean yellow, no grey ramps.
- Three colour roles: cool for the place, warm for food/hearth/home, one reserved colour for danger (blood-iron `#7a1418`, first seen Ch5).
- Chapter palettes: the table in the 27 Nov plan, "Art direction" section, mirrored in `10-visual-design-spec.md`. Make Ch8 a faded blue-violet, not grey. Ch6 warm pool: the lemper on its fire (DRAFT).
- Every room at Sprint 53 density with ≥3 parallax layers. The food in each meal scene is the most detailed, warmest thing in the chapter.

### Known bugs not to carry over (from the old game)
Rooms storing one entry point while the code reads a left/right pair; Ch2 and Ch5 unable to end; `keysHeld` misnamed references; a trap room with an autosave; missing `sparkleY`; silent gates; scene flags set at the start instead of the end; the Ch8 stoop flag set before it's tested; the tween layer with no size (#143); the aura erasing walls (#146); the dangler hit-box 70 px off (#147). The new engine must not reproduce any of these.

## Implementation notes

**Source material.** Port from the old `game/index.html` (moved to `archive/game-v1/` in stage 0): room layouts, character draw functions, cinematics, dialogue scripts, audio. Port behaviour and content, not structure. Use `demos/proof-slice-v2.html` as the engine base.

**Engine (stage 1) needs:**
- A room table with explicit left/right entries and exits.
- A scene system that marks a scene done only when it ends.
- Save at room entry and at fight start (key `tlb-save-v3`). A reload mid-fight resumes at the fight's start. **(Addendum 3, Sprint 57: at the start of the phase reached.)**
- A pause menu with Gentle mode, volume, and Restart Chapter (in place, no page reload).
- Pause when the tab is hidden.
- Mobile controls.
- A fight framework (phases, telegraphs, hits, retry, win), the possession/chant/seal module (built in stage 1, first used in Ch5), dialogue with the 4-line cap, the treat/notebook system, and the jar shelf.

**Headless walk (`tools/walk.js`).** Run the game script against a stub canvas, DOM and audio in the Mac's JavaScript shell (`/System/Library/Frameworks/JavaScriptCore.framework/.../jsc`). Drive Pip through every room edge, trigger every scene, auto-win every fight by simulating hits, and assert: no exceptions, no lost position, every chapter's completion flag is set, credits reached. Run it after every stage. The scripts left in the temp scratchpad from earlier sessions can be a starting point; move anything reused into `tools/`.

**Chapter stage pattern (stages 2–9):**
1. Rooms at v2 density.
2. Inspectables and treats.
3. Foreshadow.
4. Fight.
5. Cook and meal cinematic.
6. Memory.
7. Henrik hand-off.
8. Chapter card.
9. Headless walk passes from title to the end of this chapter.
10. Commit and push.
11. Update REBUILD-PROGRESS.md.

## Stages
0. **Canon and setup.**
   - Copy `research-redesign-references.md` and this spec into `design-docs/`.
   - Update `01-story-bible.md`, `02-game-design.md`, `06-roadmap-and-open-questions.md` (Decisions Log: every decision above, dated 2026-11-28) and `08-character-reference-sheets.md` (creature types and resolutions).
   - Create `design-docs/RULINGS.md`.
   - Move the old game to `archive/game-v1/` and commit the 107 untracked files so nothing can be lost.
1. **Engine.** Everything under "Engine" above, plus the title screen and credits shell. Push.
2. **Chapter 1, Bergen / the ship.** Cabin 646 (bed reveal non-skippable), grandparents' cabin (parents' photo), hallway, mirror cinematic, dark corridor with the mother echo-spider fight, Henrik's kitchen (lefse and gravlaks), observation deck.
3. **Chapter 2, Käsmu.** Haldjas fight; Leida; kodused kotletid.
4. **Chapter 3, Southampton.** Black Shuck fight; Sam; red curry.
5. **Chapter 4, Istanbul.** Karakoncolos fight; Muhittin; muhammara. Then Henrik teaches the chant.
6. **Chapter 5, Saldanha Bay.** Mamlambo fight and first seal; Johannes Delport; potjiekos; Iris subplot.
7. **Chapter 6, Kolonodale.** Pocong fight and seal; Tirta; lemper.
8. **Chapter 7, Alter do Chão.** Boitatá fight and seal; Joana and Beatriz; moqueca; Erik's birthday; Henrik's "how can you see me" answer.
9. **Chapter 8, Greenpoint.** Shadow fight with memory attacks; reintegration; Pocong released; pierogi with Henrik; Pip's last bite; the locked final line; credits; the eight real recipe links.
10. **Whole-game pass.**
    - Headless walk title to credits.
    - Remove every debug switch (`?dev=1`, `?debug=…`, `DEBUG_WARP`, Shift+Minus) or confirm each is off. **(Since then Julia has asked for two switches of her own: `?horn`, Sprint 56, and the test mode `?dev`, Sprint 58. Neither does anything without its word in the address.)**
    - Run a correctness review of the full file.
    - Finish RULINGS.md and REBUILD-PROGRESS.md.
    - Push.

## Files to create or modify
- `game/index.html` (new game, replacing the old)
- `archive/game-v1/index.html` (the old game, moved)
- `tools/walk.js` and any stubs it needs
- `game/REBUILD-PROGRESS.md`
- `design-docs/RULINGS.md`, `design-docs/research-redesign-references.md`, `design-docs/sprint-54-full-rebuild.md`
- `design-docs/01-story-bible.md`, `02-game-design.md`, `06-roadmap-and-open-questions.md`, `08-character-reference-sheets.md`
- Audio and asset paths as needed. No new dependencies.

## Out of scope
- New chapters or ports beyond the eight.
- Multiplayer, monetization (beyond the recipe links), accounts.
- Redesigning Pip.
- Installing anything. Automated browser testing (the headless walk is not a browser).
- Changing Julia's Ch1 playscript lines.

## Test checklist
- [ ] Headless walk: title → credits, zero errors, every chapter flag set (Claude Code, after every stage and at the end).
- [ ] `archive/game-v1/index.html` exists; nothing in the site links to it.
- [ ] No debug switch is on; no external URLs except the recipe links.
- [ ] Julia, desktop: one sitting from title to credits on a fresh save, Normal mode.
- [ ] Julia, phone: the same on the live site.
- [ ] Every fight has readable tells; each loss retries in under 2 s; Gentle mode works.
- [ ] The seals in Ch5–7 work; the jars sit on the Cabin 646 shelf; the Pocong is released in Ch8.
- [ ] The Shadow fight uses memories as attacks and ends in reintegration; Pip takes the last bite; the final line is exact.
- [ ] Someone who has read none of the docs can answer: What is Pip trying to do? How did he die? Why can Henrik see him? What happened to his parents? What does the title mean?
- [ ] For each chapter, the player can name one moment that scared, one that amused and one that warmed.
- [ ] Julia reads RULINGS.md and rules on every DRAFT.

---

## Addendum — how Pip fights (Julia's decision, 28 Nov 2026)

This overrides anything in the spec that leaves Pip's attack undefined.

Pip's one core power is POSSESSION. It grows across the game:

1. Ch1–4: possess objects.
- Pip slips into nearby props that glow when possessable (lamps, pots, hatches, ropes, candles, crates) and "tricks" them with one action: drop, swing, slam, spill, light, snuff.
- Each trick stuns or traps the creature for a few seconds. Stuns are the openings, and each creature has its own winning trick tied to its resolution:
  - Mother spider: pull a pipe or lamp so her silk lines cross and knot.
  - Haldjas: show her he means the family no harm, e.g. relight the family hearth or return a lost heirloom.
  - Black Shuck: a thrown or swinging object he chases.
  - Karakoncolos: keep the candle lit; Pätu charges.
- While Pip is inside an object, his ghost form is safe but the object can be hit, which throws him out. Possessing is never a safe hiding place.
- Possessable props use a distinct cool glow, so they don't clash with the warm-amber "can pass through" rule.

2. End of Ch4 (midpoint): Henrik teaches the chant, and Pip's possession grows strong enough to enter a creature.

3. Ch5–7: possess creatures.
- Weaken by stunning the creature with object tricks.
- When it's stunned, Pip possesses it: a 3–6 s view through its eyes.
- Then the chant (the input ring) and the seal into a container.

4. Ch8: Pip throws joyful meal memories at the Shadow. Each hit overrides one painful memory, ending in reintegration (unchanged).

Rules:
- Pip never punches, shoots or hurts anything directly. All damage comes from objects, memories or the seal.
- Teach possession in Ch1 before the spider fight, at the broken glass or an earlier prop, with no text beyond one DRAFT hint line.
- Every possessable object in a fight room must be readable at a glance.
- Log any per-creature trick you invent as DRAFT in RULINGS.md.

---

## Addendum 2 — rulings from Julia (29 Nov 2026), Sprint 54 follow-up

Verbatim. These override the spec above where they differ.

1. Marta and Jan stay retired. Keep "Dziadku" and "Babciu" in the Ch8 kitchen scene and close that ruling in RULINGS.md. Where 08-character-reference-sheets.md or the Ch8 outline still call the grandparents Marta and Jan, update them to match.

2. *(A ruling on the Chapter 3 cook's name. Replaced on 29 Nov 2026: the Chapter 3 family was renamed. The cook is Sam, the other adult is Kate, there is no surname and no dedication. The request is `design-docs/sprint-59-family-and-ship.md`.)*

3. Keep the epilogue after the final line (Henrik alone, then Babcia's "Filipek."). Close that ruling.

Run the headless walk and check.py, commit, push.

## Addendum 3 — fights made fair (Julia, 29 Nov 2026), Sprint 57

Julia played Chapter 1 on Normal and lost repeatedly. Her request is saved verbatim in `design-docs/sprint-57-title-music-and-fair-fights.md`. These override the fight rules above where they differ.

a. **Checkpoints.** Losing restarts the current phase, not the whole fight. The retry is still under 2 s, with Pip's hits refilled.
b. **A difficulty table by chapter**, in one place in the code (`const DIFF`): hits allowed, minimum tell length, attack speed. Chapter 1: 8 hits, tells at least 0.9 s, attacks about 25% slower. The values ramp to Chapter 7, which is about where every fight was before. Chapter 8 sits near Chapter 2: it is a story fight, not a skill test. Gentle mode still applies on top.
c. **Invulnerability.** About 1.2 s after each hit, with Pip flickering.
d. **Teaching the fight.** A one-line hint on the first attempt of each phase (DRAFT, in `RULINGS.md`). After about 10 s without progress, the prop or target that advances the phase pulses brighter. No arrows, no new UI.
e. **The Gentle offer.** After 2 losses in the same fight, offered once, in Pip's gentle register. If the answer is no, it is not asked again in that fight.

Also in Sprint 57: `title.mp3` plays on the title screen in its own `title` slot; the polka starts when Pip wakes in the hallway.
