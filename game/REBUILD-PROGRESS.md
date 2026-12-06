# Rebuild progress (Sprint 54, issue #148)

Resume from this file and `design-docs/sprint-54-full-rebuild.md` (the spec, with Julia's possession
addendum at its end), not from memory. Update this file after every stage.

## Where things stand

| Stage | What | Status |
|---|---|---|
| 0 | Canon and setup | **Done** 2026-11-28 |
| 1 | Engine, title screen, credits shell | **Done** 2026-11-28 |
| 2 | Chapter 1, Bergen / the ship | **Done** 2026-11-28 |
| 3 | Chapter 2, Käsmu | **Done** 2026-11-28 |
| 4 | Chapter 3, Southampton | **Done** 2026-11-28 |
| 5 | Chapter 4, Istanbul, and the chant | **Done** 2026-11-28 |
| 6 | Chapter 5, Saldanha Bay | **Done** 2026-11-28 |
| 7 | Chapter 6, Kolonodale | **Done** 2026-11-28 |
| 8 | Chapter 7, Alter do Chão | **Done** 2026-11-28 |
| 9 | Chapter 8, Greenpoint | **Done** 2026-11-28 |
| 10 | Whole-game pass | **Done** 2026-11-28 |
| — | Julia's first rulings (#149) | **Done** 2026-11-29 |
| — | Tidy pass before the first playtest | **Done** 2026-11-29 |
| — | Sprint 55: denser rooms, toys, cinematics in the rooms (#150) | **Done** 2026-11-29 |
| — | Sprint 56: the music map and the ship's horn (#151) | **Done** 2026-11-29 |
| — | Sprint 57: title music back; fights made fair (#152) | **Done** 2026-11-29 |
| — | Sprint 58: a test mode behind `?dev` (#153) | **Done** 2026-11-29 |
| — | Chapter 3 family renamed (#155) | **Done** 2026-11-29 |
| — | Sprint 59: the ship between ports (#156) | **Done** 2026-11-29 |
| — | Sprint 60: snacks and special moves (#157) | **Done** 2026-11-29 |

**The build is finished and waiting for Julia's playthrough in a browser.** Nothing here has been seen on a real screen or a phone.

**Next:** Julia plays it with `design-docs/PLAYTEST.md`, then rules on the questions at the top of `design-docs/RULINGS.md` (37 open, 6 ruled). Issue #148 stays open until then.

## Sprint 60: snacks make Pip stronger, and special moves (29 Nov 2026, issue #157)

The request is `design-docs/sprint-60-snacks-and-moves.md`. How things stood before it is on the issue.

| Thing | Where |
|---|---|
| Hits per snack | `snack` in each row of `const DIFF`. `snacksEaten(ch)` counts that chapter's treats in `G.treats`; `fightLife(ch)` is what `fightHurt()` empties the meter over |
| The lights of life | `drawLife(t)`, called by `drawHud()`: beside the stomach meter, one per hit, warm for a snack's. `LIFEFX` times the flare and the meter's swell after a snack |
| The first snack | `collectTry()` says `DRAFT_TEXT.snackFirst` once (`G.flags.snack`) |
| The moves | `const MOVES` (key, first chapter, cost, wind-up, the hint line, the touch button). `moveTry(code)` from `onKey()`; `moveTickSpecial(dt)` from `fightTick()`; `drawMoves()` and `drawPower()` |
| Power | `F.power`, set to `snacksEaten(ch)` by every `fightStart()` |
| The slip | `F.slip`: `fightHurt()` does nothing while it runs |
| The held trick | `F.charge` (3 s, armed) and `F.hold` (2 s): `fightMark()` turns one into the other; `fightTick()` stops the creature's states and what it has thrown while `F.hold` runs |
| The cold push | `shove(x, dir, reach)` on the Pocong, the Boitatá and the Shadow |
| Teaching | `fightTick()` says a move's line the first time Pip has the power for it in a fight that has it (`G.flags['knows-…']`) |
| Touch | three `.touch-move` buttons; `movesUi()` shows and dims them |
| Test mode | `devSnacks()`, `devPower()`, `devApply()` in `game/dev.js` |

**How it is checked.** The walk wins every fight twice in each mode. Round one: none of the chapter's snacks, so base hits, no power and no move (asserted). Round two: the game is put back to the moment before the fight with every snack of the chapter eaten, and the bot tries each move the fight has: the slip must move Pip, cost one light and stop a hit only while it lasts; the held trick must hold the creature still for two seconds and no longer; the cold push must clear what was thrown. With no power the key must only say so, and in Chapter 1 the keys must do nothing. The deliberate losses take the larger number of hits.

**Not checked.** How any of it feels, and whether the lights read on a phone.

**Could not do.** A full set of snacks cannot help in Chapters 5, 6 and 7, because two of the three are past the fight there (question 39).

## Sprint 59: the ship between ports (29 Nov 2026, issue #156)

The request is `design-docs/sprint-59-family-and-ship.md`, Part B. What happened before it is on the issue: Chapters 4 to 7 ended in a kitchen the player could not leave, Chapters 2 and 3 did not return to the ship at all, and the hand-off was a voice over the next card.

| Thing | Where |
|---|---|
| The seven visits | `shipVisit(n)` in the section "THE SHIP BETWEEN PORTS", after Chapter 8. It makes `s<n>_cabin` and `s<n>_hall` for every n, and `s<n>_galley` for n = 1 to 3. Chapters 4 to 7 keep `ch<n>_galley`, which now has a way out to the passage |
| Getting aboard | `toShip()`. Each port's last scene calls it where it used to call `endChapter()` or go straight to the galley |
| The hand-off | `handOff(later)`, a generator a kitchen scene ends with: a night passes (for 4 to 7), ↑, the next chapter's `handoff` lines, then `G.flags.off = n` |
| Leaving | the prop `s<n>-stairs` in the passage, or walking on into the stairs (`blocked.right`). Both play `s<n>_leave`, which calls `endChapter()`. A prop may carry its own hint now (`hint()`), which `hintTick()` shows |
| The sea and the light | `VOYAGE[n]` and `shipFar()`: the next port's colours on open water, horizon at y 74 so a porthole holds sky and sea. The rooms' darkness comes from the same table |
| The painters | Chapter 1's own. `ch1_cabin`'s `paint(L, voyage)` makes the bed and takes the voyage's sea when it is given one. Nothing new is painted except a card by the stairs |
| Cabin 646 | jars from `G.jars`, and `drawKeepsakes()`: one more thing after each port |
| The cards | `cardTick()` no longer speaks |

**How it is checked.** The walk crosses all seven visits in both modes. In each it quits to the title in the passage and must come back there. Every hand-off must be said in that visit's kitchen and none on a card. Each visit must have three things to look at that are new for it (they have 8 to 11), all looked at, and no fight. In the second visit the bot leaves by walking into the stairs. The test mode's beats were recorded again: 256.

**Not checked.** Whether a visit is worth the walk seven times, and whether Henrik's three new scenes sound like him.

## Chapter 3 family renamed (29 Nov 2026, issue #155)

Julia: the Chapter 3 family is based on real people and must not be identifiable. Her request is `design-docs/sprint-59-family-and-ship.md`, Part A, with the old names left out.

- **The cook is Sam; the other adult is Kate; no surname.** "Sam and Kate's house", "Sam and Kate's kitchen", "Sam and Kate's table".
- **The children** are Hugh, Owen, Nell, Finn and Will: DRAFT, question 37 in `RULINGS.md`. In the game the three who are named aloud are `DRAFT_TEXT.ch3.kid1`, `kid2`, `kid3`, and each line that names one is built from those.
- **The dedication is gone**: the scene `ch3_end` fades and ends the chapter.
- **One other detail went**: a real workplace named on a hoodie in the docs and the galleries.
- **Where:** 48 tracked files: the game, the docs, the outlines, the sprint notes, the three galleries, the art lists, the shot scripts and the archived old game (which is otherwise never edited). Scene, actor and function names changed with them (`ch3_sam`, `drawSam`, `drawKate` and so on), so `game/dev-beats.js` and the cue sheet were rebuilt.
- **The check:** step 7a of `tools/check.py` fails if one of the old names is in any tracked file. It knows them as fingerprints, so the checker does not spell them.
- **Not undone:** git history is not rewritten, so old commits still contain the old names.

## Sprint 58: a test mode so Julia can skip through the game (29 Nov 2026, issue #153)

The request is saved verbatim as `design-docs/sprint-58-test-mode.md`. The controls are in `design-docs/PLAYTEST.md`.

| Thing | Where |
|---|---|
| The switch | `const DEV` in `game/index.html`: true only when the address has `?dev`. The game names it in three lines and no more: where it reads the address, where it picks the save key (`tlb-save-v3-dev`), and where `boot()` fetches `dev.js`. `tools/check.py` (step 6b) fails if the game names it anywhere else |
| The mode itself | `game/dev.js`. It is never fetched without `?dev`. Its last line, `if (DEV) devBoot();`, is the only thing it runs as it loads |
| What a beat is | `devHooks(emit)` in `dev.js`, by wrapping the game's own `enterRoom`, `playScene`, `fightStart`, `fightNextPhase`, `cutTo`, `vigShow`, `vigTo`, `viewTo` and `endChapter`. The game is not changed. The walk and the page both use it, so they agree |
| The beats | `game/dev-beats.js`, written by `python3 tools/dev-beats.py`: the walk's Normal run, recording. A room, a scene, a fight and a phase keep what changed in the saved game since the beat before. A cinematic, a memory, a meal and a chapter's end are inside a scene: they keep which scene and how far into it. A scene's later run is kept as its own beat only when something new happens in it (four of Henrik's talks) |
| A jump | `devJump(i)`: the recorded save is written under the test mode's key, then the game's own `showTitle()` and `titleContinue()` load it. A scene or a fight is then started by its own function; a beat inside a scene is reached by running that scene forward |
| Running forward | `devFF(done)`: `update()` without drawing, narration ended, the first choice taken, a wanted key pressed, the chant said, sound effects off. It stops when the player has the controls, so it never fights |
| N, K, J | `devSkip()`, `devWin()` (the last phase's checkpoint, then the fight's own `finish()`), `devPhase()` (the next phase's checkpoint: the Sprint 57 path) |
| On the page | a corner label and a list, built by `dev.js` outside the game's frame. While the list is open the game hears no key and time stands still |

**How it is checked.** At the end of the walk: every beat in `dev-beats.js` is jumped to and must land in the bot's room and mode; every scene is skipped to its end with N and must be done; every fight is taken to phase 2 with J and won with K by its own ending. Then the mode is started on the stand-in page and each key is pressed; fifteen of the game's own keys must pass through untouched. If the beats the bot met differ from the file, the check says to run `tools/dev-beats.py`.

**Not checked.** The label, the list and the touch buttons have not been seen in a browser or on a phone.

## Sprint 57: title music, and fights that are fair (29 Nov 2026, issue #152)

The request is saved verbatim as `design-docs/sprint-57-title-music-and-fair-fights.md`. Julia had played Chapter 1 on Normal and lost to the spider repeatedly. The spider's numbers as they were are on the issue.

| Thing | Where |
|---|---|
| The title's music | `title: { file: 'title.mp3' }` in `const MUSIC`; `showTitle()` asks for it. The polka still comes in at the hallway wake (`ch1_wake`) |
| The difficulty table | `const DIFF` in the fights section: one row per chapter, `hits`, `tell`, `speed`. `fight()` refuses a fight whose chapter has no row |
| Hits | `fightHurt()` counts `F.hits` and sets the meter to what is left of `DIFF[ch].hits` |
| Tells | every tell is `tell(seconds)`: never shorter than `DIFF[ch].tell` on the player's clock, half as long again in Gentle. The chant's beat is not a tell and is unchanged |
| Speed | `fightTick()` runs the creature's states and what it has thrown on `dt × DIFF[ch].speed` while its state name starts with `p` (up and fighting). Entrances, tangles and exits keep real time |
| Safe after a hit | `INVULN = 1.2` |
| Checkpoints | `G.fstat[id]` (`fightStat(id)`) is saved with the game: `phase`, `lost`, `asked`, `hinted`. `fightNextPhase()` saves the phase. `fightStart(id, true)` begins the fight and then calls `phaseStart(n, true)`: the arena as it stood when that phase began, and nothing said |
| Hints | `hints: [...]` on each fight, one line per phase, from `DRAFT_TEXT.chN.fightHintN`. `fightTick()` says the line the first time a phase is live |
| The pulse | `F.stall` counts seconds in live states since the last mark. Past `STALL` (10), `fightDrawBack()` pulses everything `goal()` returns. The Shadow's dark memory pulses in its own drawing |
| The Gentle offer | `gentleOffer()`, called when a retry has re-formed: after two losses, once. Yes in a phase Gentle leaves out calls the fight's own `finish()` |

**How it is checked.** In every fight the walk loses on purpose three times (the Shuck: twice): once at the start, once after a mark in a later phase, once more. Each retry must take under 2 s and come back at the start of the same phase with a full meter. The second loss must bring the offer and the third must not. The spider's bot says yes and plays on; the Shuck's says yes in the last phase and the fight must end; the others say no. Each phase's hint must come up exactly once per run. Each fight must have something to pulse. A quit to the title and Continue must come back at the phase reached.

**Not checked.** How any of it feels. Whether Chapter 1 is now fair, and whether the later chapters ramp at the right pace, needs Julia's hands.

## Sprint 56: music and a new ship horn (29 Nov 2026, issue #151)

The request is saved verbatim as `design-docs/sprint-56-music-and-horn.md`. The cue sheet, `design-docs/AUDIO-CUES.md`, opens with the music map.

**Why there was no music.** The four mp3s were present, tracked and correctly named. The music *player* had been carried into the rebuild, but the old game's music *map* had not: the old game played the polka in every room by default, and the rebuild followed one spec line ("silence on wordless walks") and made silence the default. The polka was asked for only by the credits; the title played `title.mp3`. A second fault could silence a phone altogether: a touch button opens the gate inside `touchstart`, which browsers do not count as a gesture, and the unlock ran once and never again.

**What was built**

| Thing | Where |
|---|---|
| The music map | `const MUSIC` in `game/index.html`: twelve slots, one line each. Six are stand-ins (`standIn: true`). To give a slot its own track, change the file name on its line |
| The engine | `setMusic(slot)` names what is wanted; `musicTick(dt)` moves toward it with two players. A different file crosses over in 1.2 s; the same file under another slot plays straight on; a player that still holds a piece resumes it; `loop: false` plays once; `then: 'room'` hands back to `roomMusic()` |
| Every room names a slot | `music:` on each room; `validateRooms()` refuses to boot without one. `'none'` is silence and is used on purpose in five places (cue sheet, section 3) |
| Memory places | a stage whose id starts `mem` plays `memory`; `cutBack()` restores what was playing |
| Fights | `fightStart` sets the fight's slot, the chant sets `seal`, `fightWin` sets `resolved` |
| The `dark` slot | `droneSet(level)`: a Web Audio drone on the music volume |
| The unlock | `audioWake()` runs on every real key, click and lifted finger: wakes the sound context, opens each player once, retries a refused start. The gate starts the title's music inside its own gesture |
| The ship's horn | `sfxShipHorn()` and `sfxDeparture(sec)` in the sound building blocks; played by `ch1_wake`. Smoke is drawn by `drawTitleScene` from `HORN.t0`. The cold open's picture holds about 3 s longer than before |
| The horn alone | open `game/index.html?horn`, pass the gate, press **H** or click the picture. The title is silent in that mode. This was the one dev switch in the game until Sprint 58 added the test mode; both were added at Julia's request |
| Removed | the carried-over `playMusic`, `resolveSrc`, `MUSIC_TRACKS`, `MONSTER_TRACKS`, and the unused `<audio id="title-track">`, which made every visitor download `title.mp3` |

**How it is checked**

- `tools/music-test.js` (run by `check.py`): the engine's own code against two stand-in players that behave like a browser's. Fourteen checks, among them a refused start and its retry, a piece that plays once, a phone's hard cut.
- `tools/walk-driver.js`, `musicCheck()`: every frame of the walk, the wanted slot's file is on the player that should be sounding; and every slot must be asked for at least once in a playthrough.
- `tools/audio-cues.py` rebuilds the sheet's Music section from `const MUSIC` and fails if the table and its descriptions name different slots.

**Not checked.** Nothing has been heard. The horn, the drone, every fade, and the phone unlock need Julia's ears, in a browser and on her phone.

## Sprint 55: Julia's proof-slice notes (started 29 Nov 2026, issue #150)

The request is saved verbatim as `design-docs/sprint-55-proof-slice-notes.md`. Resume from that file and this section.
**Rules:** no installs; no change to story, creature roster, fight outcomes, the final line or the epilogue; every new line of
text tagged DRAFT (and given a row in `RULINGS.md`); `python3 tools/check.py` must end WALK OK after every commit and the bot must
win every fight. **Protect:** the spider's look, the foreshadow, the tells, all three phases, winning by tangling her silk.
**Do not change:** retry feel, Normal vs Gentle, her exit and the hand-off to the meal. Commit after each part; push at the end.

| Part | What | Status |
|---|---|---|
| A1 | Remove the "F = fight" key and its hint (game and `demos/proof-slice-v2.html`) | **Done** |
| A2 | The hand radio goes into Pip's pocket, shows in the notebook, is used from the pocket at the cart | **Done** |
| A3 | `design-docs/AUDIO-CUES.md` and `// AUDIO:` comments in the code | **Done** |
| D9 | Open question in `RULINGS.md`: options for extra fight controls (log only) | **Done** (question 33; done early because it is small and stands alone) |
| B4 | Chapter 1 rooms: denser art, at least 5 things to look at, at least 2 things to slip into outside the fight | **Done** |
| B5 | The mirror cinematic redone | **Done** |
| B6 | The other Chapter 1 cinematics | **Done** |
| B7 | Before and after pictures and a contact sheet in `tools/shots/review-ch1/` | **Done** |
| C | The same pass for Chapters 2 to 8, one commit each, contact sheet in `tools/shots/review-chN/` | **Done**, Chapters 2 to 8 |

### Part C: the pass for one chapter (do these in order, then commit)
1. Write `tools/shots/review-chN.js` (copy `review-ch1.js`: every room with `view()`, every scene that holds a picture with
   `storyboard()`), and render the **before** set from `3a124ec` (see below).
2. Rooms: read each room; add dressing with the kit painters; bring things to look at to five or more (new lines in
   `DRAFT_TEXT.chN`, tagged DRAFT, in the narrator's voice, saying nothing the picture shows and no new story fact); add two
   toys or more with `toy()` (add a kind to `TOY` and `PROP_ART` when the room wants one that does not exist yet, and its word
   to `DRAFT_TEXT.toys`). In a fight room the toys carry `when: () => !!G.done['fight-…']` if the fight starts on entry.
3. Cinematics: restage each scene that used `cine(...)` or `vigShow/vigTo(old drawing)` in the room with `S.view`, or on a
   `stage()` for a memory. Keep every old line, in order, and the same key prompts. `dishView` (the plate) stays as it is.
4. Raise `WALK_DENSE` in `tools/walk-driver.js` to N. Run `python3 tools/audio-cues.py`, then `python3 tools/check.py`.
5. Render the **after** set, run `tools/contact.py`, look at the sheet, fix what is wrong.
6. Add the chapter's rows to `RULINGS.md` (new lines, toys, what was restaged), update this table, commit.

### Part C: what was done, chapter by chapter
- **Chapter 2.** Rooms dressed; 8 new lines (C2.17); 8 toys (C2.18; new kinds `vane`, `cloth`); new painters `kitBarrel, kitCoil,
  kitLadder, kitBucket, kitSack, kitCreel, kitAnchor, kitWheelbarrow, kitCabbages, kitChopBlock, kitPlateRack, kitLoaf, kitBoots`.
  `ch2_pan` and `ch2_meal` restaged on stages `mem2_kitchen` (the cottage's own paint) and `mem2_school`; `drawMemChild` (C2.19).
  Engine: a room's toys are rebuilt after a fight's win is recorded. Bot: toys are tried first in a room, and one out of
  reach for now is left for later. Review: `tools/shots/review-ch2/`.

- **Chapter 3.** Rooms dressed; 10 new lines (C3.16); 10 toys (C3.17; new kinds `keg`, `rope` as a toy, `sign`, `bottles`; words
  "wobble", "clink"); new painters `kitDustbin, kitBike, kitRailings, kitNetPile`. `ch3_meal` restaged at the table and on stage
  `mem3_dinner` (the kitchen's own paint, 720 wide: the camera pans by easing `CAM.lock` and `VIEW.x` together in an `S.timed`).
  Review: `tools/shots/review-ch3/`.

- **Chapter 4.** Rooms dressed (the galley rooms of Chapters 4 to 7 reuse Chapter 1's kitchen painter, so they are already
  dressed and only need their own lines and toys); 8 new lines (C4.16); 8 toys (C4.17); new painters `kitAmphora, kitFruitCrate,
  kitCarpetRoll, kitPepperString, outBareTree, outWalnut`; `drawMemAdult` (grown-ups in memories) and a `bare` option on
  `drawMemChild`. `ch4_meal` restaged; stage `mem4_orchard` (C4.18). Bot: walks right up to what it looks at.
  Review: `tools/shots/review-ch4/`.

- **Chapter 5.** Rooms dressed; 9 new lines (C5.15); 10 toys (C5.16). The storage room's two toys have no `when`: Pip never
  comes back after the fight, so they are there before it (C5.17). New painters `outThorn, kitDecanter`; `memAt(sx, flip, fn)`
  draws a memory figure in a stage's `live` (so it can stand behind furniture drawn after it); `drawMemChild` takes `ground`.
  `ch5_hold` and `ch5_send` restaged on one stage, `mem5_dining` (`MEM5.real` switches it from memory to the real room, with
  Pip and Iris in it); `ch5_meal` restaged, stage `mem5_veld` (C5.18, C5.19). Review: `tools/shots/review-ch5/`.

- **Chapter 6.** Rooms dressed; 9 new lines; 10 toys. New toy kind `chime` (the grove's chimes, after the fight; the room's
  `live` stops drawing those two once they are toys). New painters `kitCoconuts, kitFishLine, kitHen, kitSandals,
  kitBananaHand, kitLemper`. `ch6_meal` restaged; stage `mem6_yard` (w 720; people drawn in `live` behind the table, clipped
  at its top; the scene pans with `S.timed`, moving `CAM.lock` and `VIEW.x` together). Review: `tools/shots/review-ch6/`.

- **Chapter 7.** Rooms dressed; 9 new lines; 10 toys (the dock's two after the fight; its planks left clear). Forest has a
  `live` now (leaf-cutter ants). `ch7_meal` restaged on stage `mem7_chain` (w 960, five kitchens; `chainPan(i, sec)` is a
  scene step that moves `CAM.lock` and `VIEW.x` to kitchen i). `ch7_gift` restaged on stage `mem7_birthday`
  (`drawPapaLeaning`, a large figure drawn in `live`; `MEM7.tear`), and its last two lines play back in the galley.
  Review: `tools/shots/review-ch7/`.

- **Chapter 8.** Rooms dressed; 8 new lines; 8 toys. Pip's kitchen has its toys only before the Shadow fight (they sit at
  x < 110, where the fight has not started yet) and Babcia's only until `G.flags.gifted`; each room's `live` draws them as
  furniture afterwards. `ch8_well`: only its middle was replaced, by stage `mem8_table` (the kitchen's own painter; everyone
  drawn in `live`; `MEM8.dough`, `MEM8.glass`). `ch8_veil`: the old picture is replaced by the close camera on the pantry.
  No scene calls `cine()` any more. `WALK_DENSE` is 8: every room in the game is under the five-and-two rule.
  Review: `tools/shots/review-ch8/`.

**Left over, on purpose:** the old cinematic drawing functions (`draw…Cinematic`, carried over in Sprint 54) are no longer
called. They are still in the file so a picture can be brought back if Julia asks for one (RULINGS question 34); they can be
deleted in one pass once she has ruled. The cinematics are still silent (AUDIO-CUES gap G3).

### Part B: what was done in Chapter 1
- Rooms: 15 new things to look at, 15 toys, new dressing in all seven rooms (RULINGS C1.27, C1.28).
- Cinematics, all in the rooms now (RULINGS C1.29 to C1.33): `ch1_gp_first`, `ch1_mirror` (+ `ch1_mirror_after`), `ch1_bed`,
  `ch1_wire_shock`, `ch1_meal` (stages `mem1_cottage`, `mem1_lefse`), `ch1_farewell` (stages `ch1_quay`, `ch1_water`),
  `ch1_offer`. The gallery's `drawHumanPip` was carried in for the mirror. The old game's cinematic drawing functions are
  no longer called (dead carried-over code; a later tidy can remove them).
- Review: `tools/shots/review-ch1/contact-sheet.png` (129 pictures, 6.4 MB for the folder).

### Part B: how it is being done (read this before going on)
- **Before pictures.** The game as it stood before the art pass is commit `3a124ec`. For a chapter's "before" set:
  `git show 3a124ec:game/index.html > <tmp>/old.html` then `jsc tools/shot.js -- <tmp>/before tools/shots/review-chN.js <tmp>/old.html`.
  "After" is the same spec with no third argument. Then `python3 tools/contact.py <before> <after> tools/shots/review-chN "Chapter N"`.
  `tools/shots/review-ch1.js` is the model: `view()` for each room, `storyboard()` for each scene that holds a picture.
- **Toys** (things to slip into for fun): `toy(kind, id, x, y, extra)` in a room's `possess: [...]`. Kinds and their sounds are the
  `TOY` table; drawings are `PROP_ART[kind]` and read `p.k` (0 to 1 while the trick plays). The word the hint shows is in
  `DRAFT_TEXT.toys`. A toy must be reachable with the float Pip has in that room (the bot checks). `↑` goes to the nearer of a
  toy and a thing to look at (`lookFirst()`).
- **Dressing painters** (new in the art kit, before the Chapter 1 banner): `kitRug, kitHooks, kitBooks, kitPot, kitTrunk, kitShoes,
  kitTableLamp, kitCup, kitChart, kitHoseReel, kitBasket, kitHandrail, kitVent, kitPaper, kitDesk, kitChair, kitCurtains,
  kitUmbrellas, kitBackpack, nearShape`.
- **Cinematics** are restaged with two new engine pieces, not drawn as separate pictures:
  the close camera (`S.view({ z, x, y, bars }, sec)`: the same room, nearer, eased; whole-number zooms keep pixels square) and
  stages (`stage({...})`, `S.cut(id)`, `S.back()`: a place built from the room painters that Pip does not walk into, for
  memories and the quay). `S.tween(obj, key, to, sec)` eases any number. A scene that ends puts the camera and the room back.
- **The bot's rule**: `WALK_DENSE` in `tools/walk-driver.js` is the number of chapters whose rooms must have five things to look at
  and two toys. Raise it as each chapter is finished.
- After any new sound: `python3 tools/audio-cues.py`.

### Part A: what was done
- **A1.** The game never had the key. In the slice: the handler, the words in the hint line and the "To the fight" button are gone.
  `tools/check.py` fails if a `KeyF` handler appears in the game.
- **A2.** `G.flags.radio`. `ch1_radio` (the coat) ends with **↓ pocket the radio**; `ch1_radio_page` now plays at the cart
  (`dc-cart` prop) and no longer at the armchair. The radio in the coat is drawn in the room's `live()` until taken. Notebook
  section `nbPocket`. RULINGS C1.26. The walk checks that the radio was pocketed and used.
- **A3.** `tools/audio-cues.py` marks every cue point in the game with `// AUDIO: <id>` and writes sections 5 and 6 of the sheet
  from the code; `check.py` runs it with `--check`. **After adding or moving any sound, run `python3 tools/audio-cues.py`.**
  Carried-over blocks are never edited: their cue comment sits on a line above the block's tag.
- The walk bot now walks a room's way back first when two ways are untried (a room entered by a door still has its own exit
  crossed), and accepts a door that leads straight out.

## Tidy pass before the first playtest (29 Nov 2026, issue #148)
No change to the game's behaviour or story, and no new DRAFT lines. `game/index.html` is byte-for-byte what it was after the rulings.
1. **Retired names.** The grandparents' first names are out of every design doc, outline and gallery label. They remain only where
   the retirement is recorded (spec, RULINGS, roadmap log, `tools/check.py`, `CLAUDE.md`), in Julia's Chapter 1 playscript (hers),
   and in old sprint specs and the dated audit (history).
2. **One source of truth.** `README.md`, `CLAUDE.md` and the roadmap's opening describe the rebuilt game (fights, possession, the
   creature table, the Shadow finale, Sam, the retired names). 30 older docs carry a SUPERSEDED banner and 10 a PARTLY
   SUPERSEDED one; none was deleted. Where a still-current doc disagrees with the spec it is listed in RULINGS section E, not changed.
3. **Tools kept.** `tools/closure.py`, `tools/jsc-probe.js` and `tools/insert-parts.sh` came out of the temp folder; `tools/README.md`
   says what everything is. `python3 tools/check.py` was run in a clean export of the tracked files (`git archive`), with nothing
   else present, and ended WALK OK; `tools/shot.js` ran there too. The per-chapter part files and base snapshots were not kept:
   the game file and git history replace them.
4. **Rulings.** `RULINGS.md` opens with every open question (32), most important first, each with what the game does now, a
   suggested answer and what changes otherwise. Nothing was decided.
5. **Playtest sheet.** `design-docs/PLAYTEST.md`.

Found on the way and listed in RULINGS, not changed:
- The jar shelf in Cabin 646 cannot be reached after Chapter 1, so the player only sees the jars on Henrik's counter and in the
  notebook (question 3, E12). The stage 10 note below said only that the jars "sit on the shelf".
- On phones the hint words under the picture are hidden; only the wanted arrow is drawn (A16).
- ~~The game says Babcia's "son" sat across the table.~~ Ruled 29 Nov 2026: Babcia is Pip's mother's mother, and the line now says "her daughter".
- Two different files are called `08-character-reference-sheets.md` (question 30, E7).

## After stage 10: Julia's rulings of 29 Nov 2026 (issue #149)
- The Chapter 3 cook's name was corrected everywhere. *(Replaced the same day: the family was renamed and the dedication removed. See "Chapter 3 family renamed" below.)*
- "Dziadku" / "Babciu" kept (C8.7 closed; tagged `RULED` in `DRAFT_TEXT`). The epilogue after the last line kept (C8.16 closed).
- The rulings are appended to the spec as Addendum 2. Closed rows are listed at the top of `RULINGS.md` under "Ruled".

## Stage 10: what was done
- Walked title → credits in both modes; no debug switch exists; the archive is not linked; the locked last line is exact.
- An independent review of the engine and all chapters found 14 defects the walk could not see; all are fixed (RULINGS D1 to D14):
  no leaving a room in a fight or in the beat after one (`afterOwed()`), after-fight scenes and the epilogue survive a reload,
  `saveGame()` saves the room Pip is on his way to and nothing once the credits are up, Back to the title mid-scene does not save,
  the title ignores stray clicks, music stops on its own timer (iOS), the Chapter I card goes on by itself.
- The walk bot now also: leans on the left edge in every fight, checks each save made on the way out of a room, checks no save is
  left after the credits, quits and continues in the beat after a fight. Removing either of the first two fixes makes it fail.
- RULINGS.md opens with "Start here: the twelve that matter most".

### Not checked (needs Julia, in a browser)
- How anything looks or feels on a real screen: pacing, fight difficulty, whether tells read, text size, the touch buttons.
- Sound and music, on any device. The iOS music fix (D11) is untested.
- A true page reload in the middle of things (the walk tests quit-and-Continue, which shares the save but not a fresh page).
- The eight recipe links are placeholders (A12).

## Stage 9: what was done
- Chapter 8: rooms `ch8_street`, `ch8_hall`, `ch8_kitchen` (the fight and everything after), `ch8_babcia`; fight `shadow` (answers
  chosen through dialogue opened from fight states; `need` is a getter: 3, 4, 3); the Pocong's release sets `G.flags['free-pocong']`;
  3 treats; `CREDITS` filled. Finishing clears the save. Rulings: C8 (the spec's corrections are C8.1 to C8.8).
- The game is whole: title → eight chapters → credits. `python3 tools/check.py` walks all of it in both modes.

## Stage 8: what was done
- Chapter 7: rooms `ch7_lower`, `ch7_dock` (the fight), `ch7_forest`, `ch7_house`, `ch7_galley`; fight `boitata` (sealed, dark jar);
  `JARS.boitata`; 3 treats. Henrik's answer and "they drowned" are here (C7.1). The finale's answer is trimmed to a hint (C7.2).
- Engine fix found by the walk: a fight's after-scene now waits until the player is free (it could start on top of a prop the
  player had just looked at). The four-line error now says how many lines and whether the player was free.
- New for the last chapter: `outBigTree`, `fungiGlow`, palette `PAL.amazon`.
- Chapter 8 must: fight the Shadow by throwing joyful memories (the eight meals' memories exist as `CHAPTERS[n].memory` and the old
  cinematics); let the Pocong out (`G.flags['free-pocong'] = true`, Iris's switchblade is `G.flags.blade`); cook pierogi with Henrik;
  Pip takes the last bite; the locked last line is "Mmmm. That was a perfect last bite."; then `showCredits()` (fill `CREDITS.line`
  and `CREDITS.blocks`; the eight recipe links come from each chapter's `recipe`).

## Stage 7: what was done
- Chapter 6: rooms `ch6_lower`, `ch6_grove` (the fight), `ch6_kolonodale`, `ch6_warung`, `ch6_galley`; fight `pocong` (three
  riddles answered through a dialogue choice opened from a fight state; then the seal); `JARS.pocong` (glows; `freed` text ready
  for Chapter 8, which should set `G.flags['free-pocong']`); 3 treats. Rulings: C6.
- New for later chapters: `outBanana`, `outPalm`, `hazeOver`, palette `PAL.jungle`, a `{ run, x0, x1, when }` trigger used to leave
  a street for Henrik's kitchen.
- What Pip carries into the last chapters: `G.flags.blade` (Iris's switchblade), `G.flags.matches`, `G.jars` = mamlambo, pocong.

## Stage 6: what was done
- Chapter 5: rooms `ch5_lower`, `ch5_storage` (Iris, then the fight), `ch5_saldanha`, `ch5_courtyard`, `ch5_galley`; fight
  `mamlambo` with the first full seal; `JARS.mamlambo`; 3 treats. The mid-game mention of Pip's parents is here (C5.8). Rulings: C5.
- How a seal is wired (copy this for Chapters 6 and 7): `finish()` shows up to four lines and sets a `found` state; that state sets
  `UI.wantKey`/`UI.wantHint` (a key the player must press, which restarts the four-line count); the next state waits for
  `UI.wantKey === null`, then calls `sealStart({ x, y, count, jar: Object.assign({ id }, JARS[id]), eyes: { tint, lines },
  drawCreature, onDone: fightWin })`. The eyes lines go through `say()`, so they count toward the four.
- New for later chapters: `outOchreWall`, `outJacaranda`, palette `PAL.veld`, `G.flags.blade` (Iris's switchblade, for Chapter 8).
- `port.py` pulls in a gallery constant when a drawing needs one the game lacks (it brought `CANVAS_W = 150` for the Mamlambo).
  Don't define such a name in a chapter part as well.

## Stage 5: what was done
- Chapter 4: rooms `ch4_alley`, `ch4_square` (the fight), `ch4_kitchen`, `ch4_galley` (Henrik's kitchen again: it reuses
  `ROOMS.ch1_kitchen.paint/light/glow`); fight `kara`; 3 treats. The chant is taught with `sealStart({ practice: true, count: 4 })`.
  Rulings: C4 (C4.1: two of Henrik's lines changed for the dates).
- New for later chapters: `outStoneHouse`, `iznikTiles`, `snowOver(camX, t, n)`, palette `PAL.iznik`.
- From Chapter 5 on, fights end with possess → eyes → chant → seal: call `sealStart({ x, y, eyes: {tint, lines}, count, jar:
  Object.assign({ id }, JARS[id]), drawCreature, onDone: fightWin })` from the fight's `finish()`, and define `JARS[id]` first
  (RULINGS A11: Ch5 chutney jar, Ch6 sambal jar, Ch7 dendê oil bottle). Sealed jars show on the shelf in `ch1_cabin`.
- Still owed by a later chapter: the one mid-game mention of Pip's parents (the spec asks for it before Chapter 8).

## Stage 4: what was done
- Chapter 3: rooms `ch3_lower`, `ch3_dock`, `ch3_gate` (the fight), `ch3_bevois`, `ch3_kitchen`; fight `shuck`; 3 treats. Rulings: C3
  (C3.1, the dedication, needed Julia's eyes; it has since been removed).
- New for later chapters: `outBrickRow`, `rainOver(camX, t)`, palette `PAL.dock`, `askUntil(line, options, wrong)` (a cook's question
  that is asked again on a wrong answer; use with `yield*`). A room's `noPatu` may be a function. `G.flags.matches` is set here and is
  needed by Chapter 4's candle.
- A pattern that works for fights: one prop unlocked per phase (`phaseStart` sets `locked`), each prop's `onTrick` does the marking,
  `cheat()` calls that same `onTrick`, live states are named `p0_…` so the marks show and the walk can win.

## Stage 3: what was done
- Chapter 2: rooms `ch2_lower`, `ch2_kasmu`, `ch2_yard` (the fight), `ch2_cottage`; fight `haldjas`; 3 treats. Rulings: C2.
- New for later chapters: outdoor painters `outSky, outSea, outGround, outHouse, outFence, outBirch, outBoulder, outGeraniums`,
  palette `PAL.shore`; Pätu as a companion (`G.flags.patu`, a room may set `noPatu`); `dishView(g, t, food, wood)`.
- `cine(draw)` now gives each old cinematic a clock that starts at zero. A chapter card restarts the four-line count.
- The old game keeps every cinematic's lines in `CINEMATIC_SCRIPTS` (archive line 8019): look there first for a chapter's memory text.
- How a chapter is put in: write part files in the scratchpad, copy `game/index.html` aside, `port.py insert` each part at its marker
  (DRAFT-TEXT, TOKENS, PALETTES, CHARACTERS, CHAPTERS), run `check.py`, then `tools/shot.js` with a new `tools/shots/chN.js`.

## Stage 2: what was done
- Chapter 1 is in `game/index.html` (now about 7,600 lines): rooms `ch1_hall`, `ch1_gp`, `ch1_cabin`, `ch1_corridor`, `ch1_junction`
  (the fight), `ch1_kitchen`, `ch1_deck`; 20 scenes; fight `spider`; 4 treats. Play runs title → card → Chapter 1 → "to be continued".
- Every playscript line is in the game word for word (`tools/check.py` step 9 checks all 110). Exceptions and all new text: RULINGS C1.
- Carried over verbatim: the gallery's Henrik, Babcia, Dziadek, janitor, passenger and echo-spider; the old game's eight Chapter 1
  cinematic drawings (1,499 lines); the Sprint 53 corridor art and mother spider.
- New for every chapter to reuse: `dishView(g, t, food)` (the meal close-up; each chapter writes one `foodX(g, cx, cy, t)`),
  `kitEllipse`, `softGlowOn`, furniture painters (`kitWindow, kitBed, kitArmchair, kitSuitcase, kitNightstand, kitWardrobe, kitMirror,
  kitTable, kitStool, kitCounter, kitStove, kitHangingPots, kitJarRow, kitPendantLamp, kitTrolley, kitBoard, kitRailing, kitBench,
  kitLifeRing, kitTelescope`), palettes `PAL.cabin` and `PAL.galley`.
- `tools/shot.js` added: pictures of any room or painter with no browser (see "How to check a stage").
- The chapter was assembled from part files in the scratchpad; they are gone after this stage. `game/index.html` is the only source.

## Stage 1: what was done
- `game/index.html` is the new engine (about 3,800 lines): the old game's core carried over verbatim (Pip, dialogue, strength meter, sound, the `C` table), then save, rooms, scenes, possession, the fight framework, chant and seal, treats, notebook, pause menu, title, chapter cards, credits shell, and the art kit.
- With no chapter built, Play shows the "to be continued" card.
- `tools/port.py`, `tools/chunks.py`, `tools/check.py`, `tools/walk.js`, `tools/walk-driver.js` added. The walk passes on the engine fixture.

## Stage 0: what was done
- Spec and addendum saved to `design-docs/sprint-54-full-rebuild.md`. `research-redesign-references.md` was already in `design-docs/` (Julia put it there) and is now committed.
- `01-guide.md`, `02-game-design.md`, `06-roadmap-and-open-questions.md` (Decisions Log, 15 rows dated 2026-11-28) and `08-character-reference-sheets.md` updated. Each has a dated redesign section; overridden lines are struck through in place.
- `design-docs/RULINGS.md` created.
- Old game moved to `archive/game-v1/index.html` (byte-identical, SHA-256 `064c4697…`). Its audio paths do not resolve from there; it is kept as source, not as a playable page.
- `game/index.html` is a short "being rebuilt" placeholder until stage 1 lands.
- 108 untracked files committed. The 5 licence PDFs in `game/assets/Licenses/` were left out (public repo) and git-ignored: RULINGS B1.

## Rules to hold to (from the spec; re-read it for the rest)
- One file for the game. No installs, no frameworks, no Node. Commit and push to `main` after every stage.
- Don't stop for story gaps: write it, tag it `DRAFT`, list it in `RULINGS.md`.
- Ch1 dialogue follows `design-docs/ch01-playscript.docx` verbatim (text copy: `design-docs/ch01-playscript-extracted.md`).
- Babcia and Dziadek only. Pip is 11. Sam and Kate, no surname (Julia, 29 Nov 2026). Käsmu.
- Pip's art is the unchanged smooth ghost (`drawPip`). New draw code names `C` tokens only. Ported gallery draws keep their own colours.
- Run `tools/walk.js` after every stage.

## Sources to port from
- Old game: `archive/game-v1/index.html` (24,713 lines). Dialogue, cinematics, room layouts, audio code.
- Character and creature art: `art/galleries/character-gallery.html` (source of truth for appearance). Every draw is `drawX(ctx, cx, floor, t, speaking)`.
- Environment art: `art/galleries/environment-gallery.html`.
- Engine base: `demos/proof-slice-v2.html` (Sprint 53).
- The 27 Nov plan is a Claude Doc: https://claude.ai/artifact/G6cubZfP9iR5EvnG7CTFFk

## How to check a stage
```
python3 tools/check.py        # static checks and the locks, then the headless walk; must print "LOCKS OK" and end "WALK OK" and "DEV OK"
```
`tools/walk.js` + `tools/walk-driver.js` play the game in the Mac's JavaScript shell (`jsc`). The bot looks at
everything, takes every treat, possesses every prop, crosses every edge, times one retry per fight, leaves and
resumes mid-fight, wins each fight through the fight's own `cheat()`, and repeats the run in Gentle mode.
The driver's stage-1 fixture (rooms `fx_a`, `fx_b`) is no longer used now that `CHAPTERS[1]` is real.
Everything the check needs is in the repo (`tools/README.md`); it was proved on a clean export on 29 Nov 2026.

To look at a room without a browser:
```
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
$JSC tools/shot.js -- <out-dir> tools/shots/ch1.js       # writes <out-dir>/<name>.png at twice size
```
A spec (`tools/shots/*.js`) calls `place(room, entry, {flags, done, x, alt})`, `tick(n)`, `runOn(n)`, `snap(name)`, `paint(name, fn)`.
It is a software canvas: layout is right, edges are not smoothed, text is not drawn. It is not the browser check.

## How code gets into the game
`game/index.html` is the one source. Markers in it take new blocks:
`@@DRAFT-TEXT@@` (text), `@@TOKENS@@`, `@@PALETTES@@`, `@@PROP-ART@@`, `@@CHARACTERS@@`, `@@CHAPTERS@@`.
```
python3 tools/port.py insert game/index.html CHAPTERS part.js     # expand part.js and insert it above the marker
sh tools/insert-parts.sh <folder> <prefix>                        # the same for a whole batch of part files, then the check
python3 tools/closure.py <names…>                                 # what porting these from the old game would bring along
```
Part files are used once and thrown away: after they are inserted, the game file is the only source.
A part file may hold `@@GALLERY drawHenrik drawLeida@@` (gallery drawings, with the helpers they need) or
`@@ARCHIVE name …@@` / `@@ARCHIVE-LINES a-b@@` (old game code, verbatim). Ported blocks carry a source tag;
`tools/check.py` skips them when it looks for raw colours.

## Engine notes (section 3 of the script)
- **State:** `G` is the save (`chapter, room, entry, done{}, flags{}, seen{}, treats[], meals[], jars[], fightAt`).
  `SET` is settings (`gentle, music, sfx`). Saved to `tlb-save-v3` at room entry, fight start, scene end, treat pickup.
  `CH_START` is the snapshot Restart Chapter returns to.
- **Rooms:** `room({ id, ch, w, minX, maxX, entry: {left, right, start}, exits: {left|right: {to, entry, gate()}},
  paint(L), live(camX,t), glow(camX,t), light: {dark, aura, lights(camX,t)}, props[], treats[], possess[], actors[],
  triggers[], tick(dt), onEnter() })`. `paint(L)` draws once into `L.far/deep/wall/fore/near` (parallax 0.35, 0.75,
  1, 1.25, 1.6). A gate returns a line in Pip's voice when shut. `goRoom(id, entry)` changes room with a fade.
- **Props to look at:** `{ id, x, y, text: [..] | fn, scene?, when? }`. **Treats:** `{ id, x, y?, name, note, kind, a, b }`
  with kind `twist | bar | bun | tin | cone`.
- **Speaking:** `say(id, lines, onEnd)`, at most 4 lines or it throws. `'Narration.'`, `'*Pip's thought.'`, `'HENRIK| "Aloud."'`.
- **Scenes:** `scene(id, function* () { yield S.say([..]); yield S.wait(1); yield S.walk(x); yield S.move(actor, x);
  yield S.rise(alt); yield S.fade(a, sec); yield S.until(fn); })`. Marked done only when the generator ends.
  Triggers: `{ scene, x0, x1, when }`, `{ fight, x0, x1 }`, `{ run, x0, x1 }`. `vigShow(paint)` / `vigHide()` hold a picture over the room.
- **Possession:** `possess: [{ id, kind, x, y, trick: 'swing', onTrick(p), reach, w, h, tick(p,dt), when }]`. Kinds drawn by
  `PROP_ART`: lamp, crate, candle, valve, pot, lantern, hatch, rope, barrel. ↑ in, Space trick, ↓ out. `hitPossessed(x,y,r)` throws Pip out.
- **Fights:** `fight({ id, ch, arena: {camX, minX, maxX, start}, phases, need, boss(), props(), begin(resume), states: {name(dt,t)},
  tick(dt), phaseStart(n), finish(), cheat(), drawBack/drawBoss/drawFront(camX,t), lights(camX,L), after: 'scene' })`.
  Phase states are named `p…` (the marks show then). Helpers: `fightSet, fightMark() → true when the phase is won, fightNextPhase,
  fightHurt, fightWin, touchesPip(cx,cy,r), puff, shake, tellK()` (1.5 in Gentle), `F.B` (the creature), `F.v` (scratch), `F.slowT`.
  Every fight must have `cheat()`: grant one opening through the same code a real trick uses, return true if it did.
- **Seal:** `sealStart({ x, y, eyes: {tint, lines}, count, jar: {id, …JARS[id]}, drawCreature(sx,sy,scale,alpha,t), onDone })`;
  `practice: true` runs the chant alone. `JARS[id] = { name, note, freed, dark, glow }`.
- **Chapters:** `chapter({ n, num, place, sub, room, entry, handoff: [lines], dish, recipe, memory })`. A chapter's last scene
  pushes its number onto `G.meals` and calls `endChapter()`, which opens the next card, or "to be continued", or the credits.
- **Added in stage 2:**
  - A room may also have `music` (id or function; silence otherwise), `pipAlpha()`, `blocked: {left|right: () => line}` (a wall the
    art shows as a way), named entries beyond left/right (`entry: {left, right, door: 60}`).
  - Props: `go: {to, entry}` + `gate()` makes a door (↑ uses it). `down: true` answers to ↓ (a plate). `again()` true keeps a prop
    bright and lets it be used again. `scene` may be a function returning a scene id or null (then `text` is used).
  - Scenes: `S.ask(lines, options)` → `S.answer`; `S.press(code, hint)` waits for one key and restarts the text count;
    `S.timed(sec, fn(t, dt))`. `cine(draw, state)` holds an old cinematic drawing; `vigTo(paint, sec)` cross-fades to the next picture.
  - **The four-line rule is enforced across a whole scene**: lines are counted from the last moment the player had the controls,
    chose, or pressed a key a scene asked for. A fifth line throws.
  - Nothing can be looked at during a fight. `sceneStop()` is the one teardown used by the title and Restart Chapter.
  - `fight.states` are called without `this`: a state that reuses another calls `FIGHTS.id.states.name(dt, t)`.
- **Art kit (section 4):** `PAL.ship`, `kitInterior(g, x0, x1, PAL, {cover: paper|panel|plate, floor: boards|plates|tiles, seed, wear})`,
  `kitPipe, kitDownpipe, kitValve, kitPorthole, kitSconce, kitNiche, kitCrate, kitDoor, kitFrame, kitShelf, kitRunner, kitWeb,
  kitDrape, kitRing, kitDisc, kitFloorFade, drawFlame, flick, softGlow, glyph, drawTreat, drawJar`.

## Added in stage 10
- `afterOwed()`: the after-scene of a fight won in this room that has not played yet. While it is owed, `edgeTick` and
  `lookables` hold still, and `afterFightTick` plays it once the player is free.
- `saveGame()` writes `TRANS.to` as the room while a fade-out is under way, and does nothing in the credits.
- Every chapter card closes itself after 4 s and says nothing (Sprint 59). `handoff` on a chapter is what Henrik says about it in his kitchen, in the visit before.

## Open DRAFT items
All in `design-docs/RULINGS.md`: the 32 open questions are at its top, the detail rows below them.

## 30 Nov 2026: the script rewrite, and Chapter 8's rooms (issue #160)

- 941 of 1,486 lines rewritten with the voice skill. Old and new are side by side in `design-docs/SCRIPT-REWRITE.md`; the machine-readable copy is `design-docs/script-rewrite.json`, which `tools/check.py` reads for its playscript check.
- Scene text is no longer written inside the scenes. A scene reads `D3.s_edie[2]` and the words are in `DRAFT_TEXT.ch3.s_edie`. To read the script in order, run `python3 tools/script-dump.py --md out.md`.
- Chapter 8: the room `ch8_babcia` is a laundromat now (its id is unchanged). The game ends in `ch8_kitchen`, where the scene `ch8_epilogue` walks Babcia and Dziadek in. New flags: `lmStopped`, `lmSheet`, `bagHome`, `bigPot`.

## 30 Nov 2026: secret passages and hidden finds (issue #161)

- One block of code, headed SECRETS, just above the `@@CHAPTERS@@` marker. One table, `const X_PLAN`, has a row for each chapter: the room the way is in, its kind, where the eight finds sit. `chapterSecrets(n, row)` builds the hidden room, the way and the finds from it. `shipNook(n)` builds the cubby behind the lighthouse in each visit.
- The save has one new list, `G.finds`. An opened way is a flag, `way-<id>`.
- A treat or a find may say `high: n`: it cannot be taken unless Pip has floated that far up.
- The walk runs three times now. `python3 tools/dev-beats.py` records the third walk, the one that goes everywhere, so every hidden room has a beat in the test mode.

## 1 Dec 2026: Pip's eyes, on whatever he is inside (issue #165)

- The eyes and their clock are one pair of functions beside the possession code: `pipEyesDraw()` and `pipBlinking()`. `drawPip` calls them (the one change inside that carried-over block), and so does `possEyes()` for a possessed thing, and `sealDraw()` for a creature in the ring.
- `const POSS_EYES` is the table: for each kind of thing, where the eyes sit, from the thing's own middle. How big they are is not in the table since 3 Dec 2026 (Julia's ruling R28, issue #170): `possEyeSpot(p)` works it out from the thing's own `w` and `h`, as the share of its narrower side that his eyes take of his own head (11 of 24), and never less than one pixel each with one between. A row's third number, where there is one, is the width of the part his face is on (a candle's wax). The creatures in the ring are in `RING_EYES`, with their own sizes and the pale rim. `pipEyeBox(s)` says what `pipEyesDraw` draws at a size, in pixels; the lock `eyes` in `tools/locks.json` uses it.
- Pip's eyes have two states today: open, and the blink (0.12 s every 4 s, or when asked). A new state added to `pipEyesDraw` reaches Pip and every possessed thing at once.

