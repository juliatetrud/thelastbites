# Audio cue sheet

First written 29 Nov 2026 (Sprint 55, issue #150). Brought up to date the same day for Sprint 56 (issue #151): the music map, and the ship's horn; and for Sprint 57 (issue #152): `title.mp3` back on the title, in its own slot. **No audio file has been added, edited, re-encoded or renamed.** It records what the game plays today, where each piece starts and stops, and where the gaps are.

<!-- MUSIC:START (python3 tools/audio-cues.py) -->

## Music

Julia's music map of 29 Nov 2026, as it is wired. The whole map is one table in `game/index.html`, `const MUSIC`, one line per slot. **To give a slot its own track,** put the mp3 in `game/assets/audio/` and change the file name on that slot's line; nothing else needs to change. This section is rebuilt from that table and from the code by `python3 tools/audio-cues.py`, so it cannot fall behind.

| Slot | Plays | File now | Stand-in? |
|---|---|---|---|
| `title` | The title screen | `title.mp3` | No. This is its own track |
| `main` | The main theme, Julia's "Stowaway Polka". From the hallway wake on: ship rooms between chapters | `stowaway-polka.mp3` | No. This is its own track |
| `chefs` | Galley cooking, and every meal | `chefs.mp3` | No. This is its own track |
| `fightA` | The fights of the odd chapters: 1, 3, 5 and 7 | `monster-1.mp3` | No. This is its own track |
| `fightB` | The fights of the even chapters: 2, 4 and 6 | `monster-2.mp3` | No. This is its own track |
| `memory` | Every memory place, and the memory inside each meal | `chefs.mp3`, at 50% of the music volume | **STAND-IN.** Waiting for its own track |
| `shadow` | The Shadow fight in Chapter 8 | `monster-2.mp3` | **STAND-IN.** Waiting for its own track |
| `ending` | The last bite through the epilogue. Plays once, no loop | `stowaway-polka.mp3` | **STAND-IN.** Waiting for its own track |
| `seal` | The chant and the seal in Chapters 5 to 7. A sting of 5 to 8 seconds | no file: silence | **STAND-IN.** Waiting for its own track |
| `resolved` | Just after each creature leaves. About 3 seconds, then the room's own music | no file: silence | **STAND-IN.** Waiting for its own track |
| `ashore` | Port exploration: every room ashore | `stowaway-polka.mp3` | **STAND-IN.** Waiting for its own track |
| `dark` | Five places only (Julia, 2 Dec 2026): the dark corridor, the landing under it, the hold, its storage room, and Pip’s kitchen before the Shadow | no file: a quiet low drone made in the browser | No. Nothing is waiting |
| `intro` | The departure cold open: no music, only the horn, the water and the engines | no file: silence | No. Nothing is waiting |

Silence (`none`) is not a slot. It is still asked for in a few places on purpose; they are listed in section 3.

### Style notes: the main theme, and what each new track wants to be

| Slot | Style note | Length and shape |
|---|---|---|
| `main` | Playful | Loops |
| `memory` | Slow waltz, music box or solo accordion, the polka melody softened | Loops |
| `shadow` | The main theme in a minor key, fractured, coming back together | Loops |
| `ending` | The main theme warm and complete; it ends | Plays once |
| `seal` | Low voices or bowed glass rising to a soft cork | Plays once |
| `resolved` | Relief, not triumph | Plays once; when it ends the room's music returns (after 3 s while the slot is silent) |
| `ashore` | One loop, with a lead instrument that can be swapped per country | Loops |

### Where the code asks for each slot

| Slot | Asked for by |
|---|---|
| `title` | `M-title` |
| `main` | `M-credits`, `M-room-ch1_hall`, `M-ch1_wake`, `M-room-ch1_gp`, `M-room-ch1_cabin`, `M-room-ch1_kitchen`, `M-room-ch1_deck`, `M-room-ch2_lower`, `M-room-ch3_lower`, `M-room-ch6_lower`, `M-room-ch7_lower`, `M-room-ship-cabin`, `M-room-ship-hall` |
| `chefs` | `M-room-ch1_kitchen`, `M-ch1_meal`, `M-room-ch2_cottage`, `M-ch2_meal`, `M-room-ch3_kitchen`, `M-ch3_cook`, `M-room-ch4_kitchen`, `M-ch4_cook`, `M-room-ch4_galley`, `M-room-ch5_courtyard`, `M-ch5_cook`, `M-room-ch5_galley`, `M-room-ch6_warung`, `M-ch6_cook`, `M-room-ch6_galley`, `M-room-ch7_house`, `M-ch7_cook`, `M-room-ch8_kitchen`, `M-ch8_cook`, `M-room-ship-galley` |
| `fightA` | `M-fight-start`, `M-fight-spider`, `M-fight-shuck`, `M-fight-mamlambo`, `M-fight-boitata` |
| `fightB` | `M-fight-start`, `M-fight-haldjas`, `M-fight-kara`, `M-fight-pocong` |
| `memory` | every memory stage, through `M-stage`: `mem1_cottage`, `mem1_lefse`, `mem2_kitchen`, `mem2_school`, `mem3_dinner`, `mem4_orchard`, `mem5_dining`, `mem5_veld`, `mem6_yard`, `mem7_chain`, `mem7_birthday`, `mem8_table` |
| `shadow` | `M-fight-shadow` |
| `ending` | `M-room-ch8_kitchen`, `M-ch8_last_bite` |
| `seal` | `M-seal` |
| `resolved` | `M-fight-win` |
| `ashore` | `M-room-ch2_kasmu`, `M-room-ch2_yard`, `M-room-ch2_cottage`, `M-room-ch3_dock`, `M-room-ch3_gate`, `M-room-ch3_bevois`, `M-room-ch3_kitchen`, `M-room-ch4_alley`, `M-room-ch4_square`, `M-room-ch4_kitchen`, `M-room-ch5_saldanha`, `M-room-ch5_courtyard`, `M-room-ch6_grove`, `M-room-ch6_kolonodale`, `M-room-ch6_warung`, `M-room-ch7_dock`, `M-room-ch7_forest`, `M-room-ch7_house`, `M-room-ch8_street`, `M-room-ch8_hall` |
| `dark` | `M-room-ch1_corridor`, `M-room-ch1_junction`, `M-room-ch5_lower`, `M-room-ch5_storage`, `M-room-ch8_kitchen` |
| `intro` | `M-title`, `M-room-ch1_hall` |

<!-- MUSIC:END -->

## How to use it

- Every point in the code where sound starts, stops or changes carries a comment: `// AUDIO: M-…` for music, `// AUDIO: S-…` for a sound effect. The same ids are in this sheet. To find every place one sound is used, search `game/index.html` for its id.
- The **Music** section above and sections 5 and 6 are **generated from the code** by `python3 tools/audio-cues.py`. Do not edit them by hand: change the code, run the tool, and they follow. `python3 tools/check.py` fails if a cue point has no comment or this sheet has fallen behind.
- Sections 1 to 4 and section 7 are written by hand.

## 1. The audio files

Five files, all music, in `game/assets/audio/`. Every sound effect, the ship's horn and the `dark` drone are made in the browser.

| File | Slots that play it today |
|---|---|
| `stowaway-polka.mp3` | `main`. Stand-in for `ashore` and `ending` |
| `chefs.mp3` | `chefs`. Stand-in for `memory`, at half volume |
| `monster-1.mp3` | `fightA` |
| `monster-2.mp3` | `fightB`. Stand-in for `shadow` |
| `title.mp3` | The title screen, in its own slot, `title` (Julia, Sprint 57). It is her track |

## 2. How music moves

A room, a fight or a scene names a slot (`setMusic`). One function compares what is wanted with what is playing, every frame, and moves toward it. There are two players, so that one piece can fade out while the next fades in.

| Cue | What happens |
|---|---|
| `M-unlock` | The first key, click or tap at "Press any key to begin". The sound context is made, and the title's music is started inside that same gesture |
| `M-wake` | **Every real key, click and lifted finger after that.** The sound context is woken if the browser put it to sleep; each music player is opened once, which is what lets a phone start it later without a tap; and a start the browser refused is tried again. This is the fix for the gate leaving a phone silent |
| `M-engine` | Every frame: compare what should be playing with what is |
| `M-cross` | **A different piece is wanted: a crossfade of about 1.2 seconds.** The idle player takes the new piece. If it still holds that piece from earlier it picks it up where it left off; otherwise the piece starts from the top |
| `M-start` | A player that should be sounding and is not is started, and **fades in over about 1.2 seconds**. There are no hard starts any more |
| `M-fade-out` | A player that is no longer wanted fades out over about 1.2 seconds and is then paused |
| (no cue) | **Two slots on the same file** (for example `main` and `ashore` today): the piece plays straight on. Nothing restarts. A slot with its own share of the volume (`memory`) glides to it |
| `M-then` | A piece that hands back: when `resolved` is over (three seconds, while it has no file), the room's own music returns |
| `M-drone` | The `dark` slot. Three low sawtooth reeds (55, 55.3 and 82.6 Hz) through a slow-breathing lowpass, at a tenth of the music volume. It follows the Music row of the pause menu, not the Sound row |
| `M-room` | **Walking into a room** sets the music to that room's slot. Every room names one; the game will not start if a room does not. The room is only asked at the moment Pip enters |
| `M-fight-start`, `M-fight-win` | A fight sets its slot when it starts. A retry does not restart the piece. Winning sets `resolved` |
| `M-seal` | Chapters 5 to 7: when the chant begins, the fight's piece gives way to the `seal` slot |
| `M-stage`, `M-stage-back` | A scene cuts to a memory place: the `memory` slot. Back in the room: whatever was playing before the cut |
| `M-hidden` | The browser tab is hidden: both players and the drone stop at once. When the tab comes back they carry on from where they were, with a fade in |

Volumes: music starts at 0.4 (pause menu: five steps from 0 to 0.8). Sound effects start at full (pause menu: five steps). While the pause menu or the notebook is open the game stands still, but the music still follows its volume row, so the Music row can be judged by ear.

A piece that plays once (`ending`, and `seal` and `resolved` when they have files) starts from the top each time it is asked for and is not repeated when it ends.

## 3. Screens outside play, and the silences that are left

| Screen | Cue | What plays |
|---|---|---|
| "Press any key to begin" | none | Silence |
| Title | `M-title` | `title`, faded in: `title.mp3`. It fades out when Play is chosen; the polka (`main`) comes in when Pip wakes in the hallway. (Opened with `?horn` on the address, the title stays silent so the horn can be heard alone) |
| Chapter card | `M-card` | Fade to silence. Every chapter begins in silence. (Henrik's hand-off used to be spoken here; since Sprint 59 it is said in his kitchen) |
| "To be continued" card (not reachable now that all eight chapters exist) | `M-end` | Fade to silence |
| Credits | `M-credits` | The `ending` piece is left to finish. Arriving any other way, `main` |

**Silence is still asked for in these places. None of them is in the map, so each was left as it was:**

| Where | Cue | Why it was left |
|---|---|---|
| Every chapter card | `M-card` | A breath between chapters. Chapter 1's card leads into the horn |
| Henrik's kitchen, from the end of his story until Pip leaves the room | `M-ch1_henrik` | The scene stops the music on his last line |
| Henrik's galley in Chapter 7 (Erik's birthday) | `M-room-ch7_galley` | The one galley that was silent before. The birthday itself is a memory place and plays `memory` |
| The hidden room under the hatch in Chapter 2 (the Nøkken behind glass, 2 Dec 2026) | `M-room-nook` | Mine, not Julia's: the narration says a violin is playing, and no slot fits it. It is never the drone (R18). A violin for it would be hers to add |
| Pip's kitchen in Chapter 8, after the Shadow and before the pierogi are made | `M-room-ch8_kitchen` | The Pocong's release and Henrik's arrival. Before the Shadow the room plays `dark` |
| The laundromat, where Babcia and Dziadek are | `M-room-ch8_babcia` | Pip gives his memory here. (The ending piece plays on in 2B when they come home: `M-room-ch8_kitchen`) |

### The ship between ports (Sprint 59)

After each of Chapters 1 to 7 Pip is back aboard before the next chapter's card. The rooms are made by one function, `shipVisit()`, so they are listed here and not in the chapter tables.

| Room | Music when Pip walks in | Cue |
|---|---|---|
| Cabin 646 (`s1_cabin` … `s7_cabin`) | `main`: the polka | `M-room-ship-cabin` |
| The passage outside it (`s1_hall` … `s7_hall`) | `main`: the polka | `M-room-ship-hall` |
| Henrik's kitchen after Chapters 1 to 3 (`s1_galley` … `s3_galley`) | `chefs` | `M-room-ship-galley` |
| The hidden rooms (30 Nov 2026): the cubby behind the lighthouse in each visit (`s1_nook` … `s7_nook`) and one in each chapter (`x1_nook` … `x8_nook`) | Whatever the room it is reached from is playing | `M-room-nook` |
| Henrik's kitchen after Chapters 4 to 7 | The rooms those chapters already had: `chefs` in `ch4_galley`, `ch5_galley`, `ch6_galley`; silence in `ch7_galley` | in each chapter's table |

Henrik's hand-off for the next port is spoken in his kitchen now. The chapter card that follows is silent, as every card is.

## 4. Sounds that belong to no one chapter

| When | Cues |
|---|---|
| The departure cold open (Chapter 1, before Pip wakes) | `S-departure` (engines and water, 12 seconds), then `S-shiphorn` one second in. Smoke rises from both funnels on the first blast |
| Pip starts and stops moving | `S-move-start`, `S-move-stop` |
| ↑ to look at something, and each time the game's asked-for key is pressed | `S-inspect` |
| ↓ to take a treat (and pocketing the radio) | `S-collect`, then `S-horn` for a treat |
| Slipping into a thing · its trick · slipping out · being thrown out | `S-possess` · `S-trick` plus the thing's own sound · `S-leave` · `S-eject` |
| In any fight: an opening earned · Pip hit · Pip fades · Pip re-forms | `S-mark` · `S-hurt` · `S-fade` · `S-reform` |
| The seal (Chapters 5 to 7, and the practice in Chapter 4): entering · each right arrow · a wrong arrow · sealed | `S-possess` · `S-chantok` · `S-chantmiss` · `S-seal` |
| A bite of any meal | `S-eat` |

**The ship's horn (`S-shiphorn`).** Two blasts of about four seconds with 0.9 seconds between them. Each blast is three sawtooth reeds: 62 Hz, a second one ten cents sharp, and a third a major third above. A lowpass opens from 170 to 560 Hz as the note swells, so it is warm and not buzzy. There is a breath of band-passed noise as the note starts, and the pitch scoops up into the note from seven per cent flat. Three feedback delays (0.53, 0.89 and 1.37 seconds, each darker than the last) are the echo off the fjord walls; it fades over three to four seconds. It goes through the Sound row of the pause menu and the first-gesture unlock like every other effect. **To hear it alone:** open `game/index.html?horn`, press a key at the gate, then press **H** (or click the picture). The title stays silent in that mode.

<!-- GENERATED:START (python3 tools/audio-cues.py) -->

## 5. Chapter by chapter

A scene with "no change" plays under whatever the room or an earlier scene set. "Pictures held over the room" are the cinematics.

### Chapter 1

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch1_hall` | `main` (stowaway-polka.mp3) while `G.done.ch1_wake`; otherwise `intro` (silence) | `M-room-ch1_hall` | — |
| `ch1_gp` | `main` (stowaway-polka.mp3) | `M-room-ch1_gp` | — |
| `ch1_cabin` | `main` (stowaway-polka.mp3) | `M-room-ch1_cabin` | — |
| `ch1_corridor` | `dark` (drone) | `M-room-ch1_corridor` | — |
| `ch1_junction` | `dark` (drone) | `M-room-ch1_junction` | — |
| `ch1_kitchen` | `main` (stowaway-polka.mp3) while `G.flags.story`; otherwise `chefs` (chefs.mp3) | `M-room-ch1_kitchen` | — |
| `ch1_deck` | `main` (stowaway-polka.mp3) | `M-room-ch1_deck` | — |

**Fight: `spider`, in `ch1_junction`** · 3 phases · music: `fightA` (monster-1.mp3) (`M-fight-spider`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `finish` | `S-sheepish` |
| `tick` | `S-chitter` |
| `intro_look` | `S-chitter` |
| `intro_swing` | `S-land` |
| `p1_idle` | `S-hum` |
| `p1_tell` | `S-tap`, `S-rush` |
| `p1_charge` | `S-skid`, `S-bonk`, `S-stun` |
| `p3_crawl` | `S-whistle`, `S-hum` |
| `p2_drop` | `S-land` |
| `tangle` | `S-land`, `S-pop` |
| `exit_scuttle` | `S-clank` |
| helper `spSwing()` | `S-stun` |
| helper `spTangle()` | `S-tangle` |
| helper `spSpitFrom()` | `S-spit` |
| helper `spBlobTick()` | `S-splat` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch1_wake` | `ch1_hall` | → `main` (stowaway-polka.mp3) (`M-ch1_wake`) | drawTitleScene | `S-departure`, `S-shiphorn` |
| `ch1_gp_door` | `ch1_hall` | no change | — | — |
| `ch1_gp_first` | `ch1_gp` | no change | — | — |
| `ch1_gp_call` | `ch1_gp` | no change | — | — |
| `ch1_radio` | `ch1_gp` | no change | — | `S-collect` |
| `ch1_radio_page` | `ch1_corridor` | no change | — | — |
| `ch1_mirror` | `ch1_cabin` | no change | — | — |
| `ch1_mirror_after` | `ch1_cabin` | no change | — | — |
| `ch1_bed` | `ch1_cabin` | no change | — | — |
| `ch1_corr_nudge` | `ch1_corridor` | no change | — | — |
| `ch1_sconce_pre` | `ch1_corridor` | no change | — | — |
| `ch1_wire_shock` | `ch1_corridor` | no change | — | — |
| `ch1_janitor` | `ch1_corridor` | no change | — | — |
| `ch1_stairs` | `ch1_corridor` | no change | — | — |
| `ch1_spider_after` | `ch1_junction` | no change | — | — |
| `ch1_plate` | `ch1_kitchen` | no change | — | — |
| `ch1_meal` | `ch1_kitchen` | → `chefs` (chefs.mp3) (`M-ch1_meal`) | dishView foodLefse; a picture | `S-clank`, `S-eat` |
| `ch1_henrik` | `ch1_kitchen` | → silence (`M-ch1_henrik`) | — | — |
| `ch1_farewell` | `ch1_deck` | no change | — | — |
| `ch1_offer` | `ch1_deck` | no change | — | — |

### Chapter 2

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch2_lower` | `main` (stowaway-polka.mp3) | `M-room-ch2_lower` | `S-clank` |
| `ch2_kasmu` | `ashore` (stowaway-polka.mp3) | `M-room-ch2_kasmu` | — |
| `ch2_yard` | `ashore` (stowaway-polka.mp3) | `M-room-ch2_yard` | — |
| `ch2_cottage` | `chefs` (chefs.mp3) while `G.flags.meal2`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch2_cottage` | — |

**Fight: `haldjas`, in `ch2_yard`** · 3 phases · music: `fightB` (monster-2.mp3) (`M-fight-haldjas`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `onTrick` | `S-chime`, `S-gust`, `S-panring`, `S-pandull` |
| `p0_rest` | `S-chime`, `S-gust` |
| `p0_tell_rain` | `S-gust` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch2_opening` | `ch2_lower` | no change | — | — |
| `ch2_pan` | `ch2_lower` | no change | — | — |
| `ch2_patu` | `ch2_lower` | no change | — | — |
| `ch2_leida_meets` | `ch2_yard` | no change | — | — |
| `ch2_cook` | `ch2_cottage` | no change | — | — |
| `ch2_meal` | `ch2_cottage` | → `chefs` (chefs.mp3) (`M-ch2_meal`) | dishView foodKotletid | `S-eat` |
| `ch2_he_liked` | `ch2_cottage` | no change | — | — |
| `ch2_promise` | `ch2_cottage` | no change | — | — |
| `ch2_altar` | `ch2_cottage` | no change | — | — |

### Chapter 3

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch3_lower` | `main` (stowaway-polka.mp3) | `M-room-ch3_lower` | — |
| `ch3_dock` | `ashore` (stowaway-polka.mp3) | `M-room-ch3_dock` | — |
| `ch3_gate` | `ashore` (stowaway-polka.mp3) | `M-room-ch3_gate` | — |
| `ch3_bevois` | `ashore` (stowaway-polka.mp3) | `M-room-ch3_bevois` | — |
| `ch3_kitchen` | `chefs` (chefs.mp3) while `G.flags.cooked3`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch3_kitchen` | — |

**Fight: `shuck`, in `ch3_gate`** · 3 phases · music: `fightA` (monster-1.mp3) (`M-fight-shuck`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `onTrick` | `S-inline-shuck-1`, `S-inline-shuck-2` |
| `finish` | `S-bark` |
| `intro_wait` | `S-growl` |
| `p0_idle` | `S-growl` |
| `p0_fall` | `S-land` |
| `p0_tell_charge` | `S-tap`, `S-rush` |
| `p0_charge` | `S-skid` |
| `fetch` | `S-land` |
| `happy` | `S-bark` |
| helper `skFetch()` | `S-bark` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch3_opening` | `ch3_lower` | no change | — | — |
| `ch3_man` | `ch3_dock` | no change | — | — |
| `ch3_shuck_after` | `ch3_gate` | no change | — | — |
| `ch3_edie` | `ch3_bevois` | no change | — | — |
| `ch3_matches` | `ch3_bevois` | no change | — | — |
| `ch3_end` | `ch3_bevois` | no change | — | — |
| `ch3_sam` | `ch3_kitchen` | no change | — | — |
| `ch3_cook` | `ch3_kitchen` | → `chefs` (chefs.mp3) (`M-ch3_cook`) | — | — |
| `ch3_michel` | `ch3_kitchen` | no change | — | — |
| `ch3_meal` | `ch3_kitchen` | no change | dishView foodCurry | `S-eat` |
| `ch3_after_taste` | `ch3_kitchen` | no change | — | — |
| `ch3_farewell` | `ch3_kitchen` | no change | — | — |

### Chapter 4

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch4_alley` | `ashore` (stowaway-polka.mp3) | `M-room-ch4_alley` | — |
| `ch4_square` | `ashore` (stowaway-polka.mp3) | `M-room-ch4_square` | — |
| `ch4_kitchen` | `chefs` (chefs.mp3) while `G.flags.meal4`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch4_kitchen` | — |
| `ch4_galley` | `chefs` (chefs.mp3) | `M-room-ch4_galley` | — |

**Fight: `kara`, in `ch4_square`** · 3 phases · music: `fightB` (monster-2.mp3) (`M-fight-kara`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `onTrick` | `S-match`, `S-cup` |
| `p0_idle` | `S-growl`, `S-breath` |
| `p0_tell_gust` | `S-snuff`, `S-breath` |
| `p0_tell_sweep` | `S-breath` |
| `p0_hide` | `S-breath` |
| `p0_tell_lurk` | `S-breath` |
| `p0_lurk_blow` | `S-snuff` |
| `rout_wait` | `S-shriek` |
| helper `kkGustLands()` | `S-snuff` |
| helper `kkReveal()` | `S-shriek` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch4_opening` | `ch4_alley` | no change | — | — |
| `ch4_bolt` | `ch4_alley` | no change | — | — |
| `ch4_square_in` | `ch4_square` | no change | — | — |
| `ch4_kara_after` | `ch4_square` | no change | — | — |
| `ch4_door` | `ch4_square` | no change | — | — |
| `ch4_walnuts` | `ch4_kitchen` | no change | — | — |
| `ch4_cook` | `ch4_kitchen` | → `chefs` (chefs.mp3) (`M-ch4_cook`) | — | — |
| `ch4_meal` | `ch4_kitchen` | no change | dishView foodMuhammara | `S-eat` |
| `ch4_after_taste` | `ch4_kitchen` | no change | — | — |
| `ch4_omer` | `ch4_kitchen` | no change | — | — |
| `ch4_photo` | `ch4_galley` | no change | — | — |
| `ch4_henrik` | `ch4_galley` | no change | — | — |

### Chapter 5

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch5_lower` | `dark` (drone) | `M-room-ch5_lower` | `S-land` |
| `ch5_storage` | `dark` (drone) | `M-room-ch5_storage` | — |
| `ch5_saldanha` | `ashore` (stowaway-polka.mp3) | `M-room-ch5_saldanha` | — |
| `ch5_courtyard` | `chefs` (chefs.mp3) while `G.flags.cooked5`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch5_courtyard` | — |
| `ch5_galley` | `chefs` (chefs.mp3) | `M-room-ch5_galley` | — |

**Fight: `mamlambo`, in `ch5_storage`** · 2 phases · music: `fightA` (monster-1.mp3) (`M-fight-mamlambo`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `p0_rest` | `S-inline-mamlambo-1`, `S-growl` |
| `p0_tell_eye` | `S-growl`, `S-inline-mamlambo-2` |
| `p0_tell_ram` | `S-land` |
| helper `mlSlam()` | `S-clank`, `S-shriek` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch5_opening` | `ch5_lower` | no change | — | — |
| `ch5_iris` | `ch5_storage` | no change | — | `S-inline-ch5_iris-1` |
| `ch5_iris_talk` | `ch5_storage` | no change | — | — |
| `ch5_hold` | `ch5_storage` | no change | — | — |
| `ch5_send` | `ch5_storage` | no change | — | `S-eat` |
| `ch5_thud` | `ch5_storage` | no change | — | `S-land` |
| `ch5_mam_after` | `ch5_storage` | no change | — | — |
| `ch5_courtyard_in` | `ch5_courtyard` | no change | — | — |
| `ch5_messenger` | `ch5_courtyard` | no change | — | — |
| `ch5_cook` | `ch5_courtyard` | → `chefs` (chefs.mp3) (`M-ch5_cook`) | — | — |
| `ch5_meal` | `ch5_courtyard` | no change | dishView foodPotjie | `S-eat` |
| `ch5_farewell` | `ch5_courtyard` | no change | — | — |
| `ch5_henrik` | `ch5_galley` | no change | — | — |
| `ch5_henrik_talk` | `ch5_galley` | no change | — | — |

### Chapter 6

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch6_lower` | `main` (stowaway-polka.mp3) | `M-room-ch6_lower` | — |
| `ch6_grove` | `ashore` (stowaway-polka.mp3) | `M-room-ch6_grove` | — |
| `ch6_kolonodale` | `ashore` (stowaway-polka.mp3) | `M-room-ch6_kolonodale` | — |
| `ch6_warung` | `chefs` (chefs.mp3) while `G.flags.cooked6`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch6_warung` | — |
| `ch6_galley` | `chefs` (chefs.mp3) | `M-room-ch6_galley` | — |

**Fight: `pocong`, in `ch6_grove`** · 3 phases · music: `fightB` (monster-2.mp3) (`M-fight-pocong`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `onTrick` | `S-chimes` |
| `p0_tell` | `S-hop` |
| `p0_hop` | `S-land` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch6_opening` | `ch6_lower` | no change | — | — |
| `ch6_grove_in` | `ch6_grove` | no change | — | — |
| `ch6_pocong_after` | `ch6_grove` | no change | — | — |
| `ch6_soothe` | `ch6_grove` | no change | — | — |
| `ch6_flash` | `ch6_kolonodale` | no change | — | — |
| `ch6_tirta` | `ch6_warung` | no change | — | — |
| `ch6_cook` | `ch6_warung` | → `chefs` (chefs.mp3) (`M-ch6_cook`) | — | — |
| `ch6_meal` | `ch6_warung` | no change | dishView foodLemper | `S-eat` |
| `ch6_after_taste` | `ch6_warung` | no change | — | — |
| `ch6_farewell` | `ch6_warung` | no change | — | — |
| `ch6_photo` | `ch6_galley` | no change | — | — |
| `ch6_henrik_talk` | `ch6_galley` | no change | — | — |

### Chapter 7

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch7_lower` | `main` (stowaway-polka.mp3) | `M-room-ch7_lower` | — |
| `ch7_dock` | `ashore` (stowaway-polka.mp3) | `M-room-ch7_dock` | — |
| `ch7_forest` | `ashore` (stowaway-polka.mp3) | `M-room-ch7_forest` | — |
| `ch7_house` | `chefs` (chefs.mp3) while `G.flags.cooked7`; otherwise `ashore` (stowaway-polka.mp3) | `M-room-ch7_house` | — |
| `ch7_galley` | silence | `M-room-ch7_galley` | — |

**Fight: `boitata`, in `ch7_dock`** · 2 phases · music: `fightA` (monster-1.mp3) (`M-fight-boitata`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `phaseStart` | `S-roar` |
| `shove` | `S-steam` |
| `p0_rest` | `S-growl`, `S-roar` |
| `p0_tell_spit` | `S-inline-boitata-1` |
| `p0_tell_sweep` | `S-inline-boitata-2` |
| `p0_lunge` | `S-shriek`, `S-steam` |
| helper `btTip()` | `S-inline-btTip-1`, `S-steam` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch7_opening` | `ch7_lower` | no change | — | — |
| `ch7_dock_in` | `ch7_dock` | no change | — | `S-match` |
| `ch7_boitata_after` | `ch7_dock` | no change | — | — |
| `ch7_capuchin` | `ch7_forest` | no change | — | — |
| `ch7_arrival` | `ch7_house` | no change | — | — |
| `ch7_two_things` | `ch7_house` | no change | — | — |
| `ch7_cook` | `ch7_house` | → `chefs` (chefs.mp3) (`M-ch7_cook`) | — | — |
| `ch7_meal` | `ch7_house` | no change | dishView foodMoqueca | `S-eat` |
| `ch7_after_taste` | `ch7_house` | no change | — | — |
| `ch7_departure` | `ch7_house` | no change | — | — |
| `ch7_erik` | `ch7_galley` | no change | — | — |
| `ch7_gift` | `ch7_galley` | no change | — | — |
| `ch7_erik_talk` | `ch7_galley` | no change | — | — |

### Chapter 8

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch8_street` | `ashore` (stowaway-polka.mp3) | `M-room-ch8_street` | — |
| `ch8_hall` | `ashore` (stowaway-polka.mp3) | `M-room-ch8_hall` | — |
| `ch8_kitchen` | `ending` (stowaway-polka.mp3) or `chefs` (chefs.mp3) or silence or `dark` (drone): `() => (G.flags.epilogue ? 'ending' : G.flags.pierogi ? 'chefs' : G.done['fight-shadow'] ? 'none' : 'dark')` | `M-room-ch8_kitchen` | — |
| `ch8_babcia` | silence | `M-room-ch8_babcia` | — |

**Fight: `shadow`, in `ch8_kitchen`** · 3 phases · music: `shadow` (monster-2.mp3) (`M-fight-shadow`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `begin` | `S-static` |
| `p0_rest` | `S-static` |
| helper `shRight()` | `S-warm` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch8_opening` | `ch8_street` | no change | — | — |
| `ch8_street2` | `ch8_street` | no change | — | — |
| `ch8_stoop` | `ch8_street` | no change | — | — |
| `ch8_walk_babcia` | `ch8_street` | no change | — | — |
| `ch8_hallway` | `ch8_hall` | no change | — | — |
| `ch8_kitchen_in` | `ch8_kitchen` | no change | — | — |
| `ch8_well` | `ch8_kitchen` | no change | — | `S-warm` |
| `ch8_release` | `ch8_kitchen` | no change | — | — |
| `ch8_henrik` | `ch8_kitchen` | no change | — | — |
| `ch8_cook` | `ch8_kitchen` | → `chefs` (chefs.mp3) (`M-ch8_cook`) | — | — |
| `ch8_veil` | `ch8_kitchen` | no change | — | — |
| `ch8_one_more` | `ch8_kitchen` | no change | — | — |
| `ch8_babcia_in` | `ch8_babcia` | no change | — | — |
| `ch8_babcia_look` | `ch8_babcia` | no change | — | — |
| `ch8_gift` | `ch8_babcia` | no change | — | `S-warm` |
| `ch8_final` | `ch8_kitchen` | no change | — | — |
| `ch8_last_bite` | `ch8_kitchen` | → `ending` (stowaway-polka.mp3) (`M-ch8_last_bite`) | dishView foodPierogi | `S-eat` |
| `ch8_epilogue` | `ch8_kitchen` | no change | — | — |

## 6. Every sound effect

All of these are made in the browser from tones and filtered noise. None is an audio file.

| Cue | Function | What it is made of | Where it is played |
|---|---|---|---|
| `S-bark` | `sfxBark` | sawtooth tone, 150 to 80 Hz, 0.16 s; noise around 500 Hz, 0.1 s | `skFetch()`; fight `shuck` · `finish`; fight `shuck` · `happy` |
| `S-boil` | `sfxBoil` | sine tone, 1700 to 2300 Hz, 0.8 s, after 0.3 s; noise around 3200 Hz, 0.9 s | **nowhere: defined but never played** |
| `S-bonk` | `sfxBonk` | sine tone, 140 to 50 Hz, 0.18 s; noise around 400 Hz, 0.08 s | fight `spider` · `p1_charge` |
| `S-breath` | `sfxBreath` | noise around 700 Hz, 0.6 s | fight `kara` · `p0_idle`; fight `kara` · `p0_tell_gust`; fight `kara` · `p0_tell_sweep`; fight `kara` · `p0_hide`; fight `kara` · `p0_tell_lurk` |
| `S-chantmiss` | `sfxChantMiss` | square tone, 160 to 110 Hz, 0.18 s | `sealMiss()` |
| `S-chantok` | `sfxChantOk` | one triangle note per arrow, each a whole tone above the last | `sealKey()` |
| `S-charge` | `sfxCharge` | a triangle tone climbing two octaves, then a tick of bright noise: the held trick takes | `moveTickSpecial()` |
| `S-chime` | `sfxChime` | triangle tone, 1320 Hz, 0.3 s; triangle tone, 1760 Hz, 0.3 s, after 0.1 s | fight `haldjas` · `onTrick`; fight `haldjas` · `p0_rest` |
| `S-chimes` | `sfxChimes` | three triangle notes going up, like bamboo knocking | fight `pocong` · `onTrick` |
| `S-chitter` | `sfxChitter` | four quick clicks of high noise | fight `spider` · `tick`; fight `spider` · `intro_look` |
| `S-clank` | `sfxClank` | square tone, 90 to 70 Hz, 0.1 s; noise around 500 Hz, 0.12 s | fight `spider` · `exit_scuttle`; scene `ch1_meal`; room `ch2_lower`; `mlSlam()` |
| `S-collect` | `playCollectSfx` | two rising sine notes (the old game's pick-up chime) | `collectTry()`; scene `ch1_radio`; `takeFind()` |
| `S-creak` | `sfxCreak` | sawtooth tone, 180 to 120 Hz, 0.35 s; sawtooth tone, 130 to 190 Hz, 0.3 s, after 0.3 s | **nowhere: defined but never played** |
| `S-cup` | `sfxCup` | sine tone, 300 to 260 Hz, 0.2 s | fight `kara` · `onTrick` |
| `S-departure` | `sfxDeparture` | under the horn: noise through a 140 Hz lowpass, throbbing at 1.7 Hz (the engines), and noise around 800 Hz that comes and goes (water) | scene `ch1_wake` |
| `S-ding` | `sfxDing` | triangle tone, 1560 Hz, 0.6 s; sine tone, 3120 Hz, 0.3 s | **nowhere: defined but never played** |
| `S-eat` | `playEatSfx` | a soft low "mm" swallow | scene `ch1_meal`; scene `ch2_meal`; scene `ch3_meal`; scene `ch4_meal`; scene `ch5_send`; scene `ch5_meal`; scene `ch6_meal`; scene `ch7_meal`; scene `ch8_last_bite` |
| `S-eject` | `sfxEject` | square tone, 300 to 120 Hz, 0.12 s; noise around 900 Hz, 0.12 s | `possEject()` |
| `S-fade` | `sfxFade` | sine tone, 500 to 160 Hz, 0.4 s | `fightRetry()` |
| `S-flutter` | `sfxFlutter` | for (let i = 0; i < 4; i++) fxNoise(0.05, 0.08, 2600, 2, i * 0.09); } | **nowhere: defined but never played** |
| `S-growl` | `sfxGrowl` | sawtooth tone, 70 to 55 Hz, 0.5 s; noise around 200 Hz, 0.4 s | fight `shuck` · `intro_wait`; fight `shuck` · `p0_idle`; fight `kara` · `p0_idle`; fight `mamlambo` · `p0_rest`; fight `mamlambo` · `p0_tell_eye`; fight `boitata` · `p0_rest` |
| `S-gust` | `sfxGust` | sine tone, 300 to 900 Hz, 0.5 s; noise around 1200 Hz, 0.5 s | fight `haldjas` · `onTrick`; fight `haldjas` · `p0_rest`; fight `haldjas` · `p0_tell_rain` |
| `S-held` | `sfxHeld` | four quick, high triangle notes, each higher than the last, like ice forming: a creature is caught and held | `fightMark()` |
| `S-hop` | `sfxHop` | sine tone, 110 to 60 Hz, 0.14 s; noise around 400 Hz, 0.06 s | fight `pocong` · `p0_tell` |
| `S-horn` | `_playCelebratoryHorn` | a short brassy fanfare, three notes | `collectTry()` |
| `S-hum` | `sfxHum` | triangle tone, 220 to 660 Hz, 0.45 s | fight `spider` · `p1_idle`; fight `spider` · `p3_crawl` |
| `S-hurt` | `sfxHurt` | triangle tone, 520 to 180 Hz, 0.25 s | `fightHurt()` |
| `S-inspect` | `playInspectSfx` | one small falling sine blip | `useProp()`; `onKey()` |
| `S-land` | `sfxLand` | sine tone, 160 to 45 Hz, 0.22 s; noise around 300 Hz, 0.1 s | fight `spider` · `intro_swing`; fight `spider` · `p2_drop`; fight `spider` · `tangle`; fight `shuck` · `p0_fall`; fight `shuck` · `fetch`; room `ch5_lower`; scene `ch5_thud`; fight `mamlambo` · `p0_tell_ram`; fight `pocong` · `p0_hop` |
| `S-leave` | `sfxLeave` | sine tone, 900 to 380 Hz, 0.18 s | `possLeave()` |
| `S-mark` | `sfxMark` | triangle tone, 880 Hz, 0.12 s; triangle tone, 1320 Hz, 0.2 s, after 0.09 s | `fightMark()` |
| `S-match` | `sfxMatch` | sine tone, 500 to 900 Hz, 0.1 s, after 0.05 s; noise around 3000 Hz, 0.12 s | fight `kara` · `onTrick`; scene `ch7_dock_in` |
| `S-move-start` | `startMoveSfx` | filtered noise, faded in: the whisper of Pip moving | `moveTick()` |
| `S-move-stop` | `stopMoveSfx` | the whisper faded out over 0.22 s | `moveTick()`; `possTry()`; `pauseOpen()`; `noteOpen()`; `dropKeys()`; `update()` |
| `S-nopower` | `sfxNoPower` | one short low square note: not enough power for that move | `moveTry()` |
| `S-pandull` | `sfxPanDull` | square tone, 140 to 120 Hz, 0.08 s | fight `haldjas` · `onTrick` |
| `S-panring` | `sfxPanRing` | triangle tone, 620 to 600 Hz, 0.7 s; sine tone, 1240 to 1200 Hz, 0.5 s | fight `haldjas` · `onTrick` |
| `S-phase` | `playPhaseSfx` | a falling sine, 600 to 160 Hz (the old game's walk-through-a-wall sound) | **nowhere: defined but never played** |
| `S-pop` | `sfxPop` | sine tone, 500 to 900 Hz, 0.12 s; noise around 1500 Hz, 0.1 s | fight `spider` · `tangle` |
| `S-possess` | `sfxPossess` | sine tone, 420 to 980 Hz, 0.22 s; noise around 4200 Hz, 0.18 s | `possTry()`; `sealStart()` |
| `S-push` | `sfxPush` | a burst of low noise with a falling sine: a shove of cold air | `moveTickSpecial()` |
| `S-rattle` | `sfxRattle` | for (let i = 0; i < 5; i++) fxNoise(0.04, 0.14, 1800 + i * 300, 4, i * 0.06); } | **nowhere: defined but never played** |
| `S-reform` | `sfxReform` | sine tone, 300 to 900 Hz, 0.4 s | `fightRetryTick()` |
| `S-roar` | `sfxRoar` | sawtooth tone, 90 to 50 Hz, 0.6 s; noise around 500 Hz, 0.5 s | fight `boitata` · `phaseStart`; fight `boitata` · `p0_rest` |
| `S-rush` | `sfxRush` | noise around 900 Hz, 0.45 s | fight `spider` · `p1_tell`; fight `shuck` · `p0_tell_charge` |
| `S-seal` | `sfxSeal` | sine tone, 900 to 120 Hz, 0.9 s; sine tone, 90 to 60 Hz, 0.25 s, after 0.9 s; noise around 2400 Hz, 0.5 s, after 0.2 s | `sealKey()` |
| `S-sheepish` | `sfxSheepish` | sine tone, 600 to 420 Hz, 0.3 s | fight `spider` · `finish` |
| `S-shiphorn` | `sfxShipHorn` | the ship's horn: two blasts of about 4 s, 0.9 s apart. Each is three sawtooth reeds (62 Hz, one 10 cents sharp, one a major third above) through a lowpass that opens from 170 to 560 Hz; band-passed noise for the breath; a scoop up into the pitch; three feedback delays (0.53, 0.89 and 1.37 s) for the echo off the fjord walls | `onKey()`; `dropKeys()`; scene `ch1_wake` |
| `S-shriek` | `sfxShriek` | sawtooth tone, 1400 to 500 Hz, 0.5 s; noise around 2400 Hz, 0.4 s | `kkReveal()`; fight `kara` · `rout_wait`; `mlSlam()`; fight `boitata` · `p0_lunge` |
| `S-skid` | `sfxSkid` | noise around 600 Hz, 0.16 s | fight `spider` · `p1_charge`; fight `shuck` · `p0_charge` |
| `S-slip` | `sfxSlip` | a rush of high noise with a rising sine under it: Pip darts through | `moveTickSpecial()` |
| `S-snuff` | `sfxSnuff` | sine tone, 400 to 150 Hz, 0.2 s; noise around 1500 Hz, 0.15 s | `kkGustLands()`; fight `kara` · `p0_tell_gust`; fight `kara` · `p0_lurk_blow` |
| `S-spit` | `sfxSpit` | square tone, 500 to 200 Hz, 0.08 s; noise around 1800 Hz, 0.12 s | `spSpitFrom()` |
| `S-splat` | `sfxSplat` | noise around 700 Hz, 0.14 s | `spBlobTick()` |
| `S-squeak` | `sfxSqueak` | sine tone, 1500 to 2100 Hz, 0.09 s; sine tone, 1500 to 2100 Hz, 0.09 s, after 0.16 s | `sfxSqueak()` |
| `S-static` | `sfxStatic` | square tone, 60 to 58 Hz, 0.5 s; noise around 3200 Hz, 0.5 s | fight `shadow` · `begin`; fight `shadow` · `p0_rest` |
| `S-steam` | `sfxSteam` | noise around 2600 Hz, 0.5 s | `sfxSqueak()`; `btTip()`; fight `boitata` · `shove`; fight `boitata` · `p0_lunge` |
| `S-stronger` | `sfxStronger` | three rising triangle notes (520, 660, 880 Hz), half a second after a snack is eaten: the meter has grown | `collectTry()` |
| `S-stun` | `sfxStun` | sine tone, 700 to 350 Hz, 0.5 s; sine tone, 760 to 380 Hz, 0.5 s, after 0.12 s | `spSwing()`; fight `spider` · `p1_charge` |
| `S-swish` | `sfxSwish` | noise around 1000 Hz, 0.3 s | **nowhere: defined but never played** |
| `S-tangle` | `sfxTangle` | five falling triangle notes, then one rising sine | `spTangle()` |
| `S-tap` | `sfxTap` | square tone, 180 to 120 Hz, 0.04 s; noise around 2600 Hz, 0.05 s | fight `spider` · `p1_tell`; fight `shuck` · `p0_tell_charge` |
| `S-tick` | `sfxTick` | triangle tone, 990 Hz, 0.5 s, after 0.8 s | **nowhere: defined but never played** |
| `S-trick` | `sfxTrick` | triangle tone, 300 to 520 Hz, 0.12 s; noise around 1400 Hz, 0.1 s | `possTrick()` |
| `S-warm` | `sfxWarm` | sine tone, 440 to 660 Hz, 0.4 s; sine tone, 660 to 880 Hz, 0.5 s, after 0.12 s | `shRight()`; scene `ch8_well`; scene `ch8_gift` |
| `S-whistle` | `sfxWhistle` | sine tone, 1900 to 900 Hz, 0.45 s; noise around 5000 Hz, 0.3 s, after 0.05 s | fight `spider` · `p3_crawl` |
| `S-wind` | `sfxWind` | a short rising sine, 260 to 520 Hz: the wind-up of any special move | `moveTry()` |
| `S-inline-boitata-1` | `(inline)` | noise around 1200 Hz, 0.2 s | fight `boitata` · `p0_tell_spit` |
| `S-inline-boitata-2` | `(inline)` | noise around 800 Hz, 0.4 s | fight `boitata` · `p0_tell_sweep` |
| `S-inline-btTip-1` | `(inline)` | noise around 900 Hz, 0.3 s | `btTip()` |
| `S-inline-ch5_iris-1` | `(inline)` | sine tone, 200 to 700 Hz, 0.25 s; noise around 1800 Hz, 0.06 s, after 0.26 s | scene `ch5_iris` |
| `S-inline-mamlambo-1` | `(inline)` | sawtooth tone, 50 to 38 Hz, 0.8 s | fight `mamlambo` · `p0_rest` |
| `S-inline-mamlambo-2` | `(inline)` | a low sine, 90 to 60 Hz, held for as long as the pull lasts | fight `mamlambo` · `p0_tell_eye` |
| `S-inline-shuck-1` | `(inline)` | noise around 300 Hz, 0.6 s | fight `shuck` · `onTrick` |
| `S-inline-shuck-2` | `(inline)` | sine tone, 400 to 900 Hz, 0.3 s | fight `shuck` · `onTrick` |

<!-- GENERATED:END -->

## 7. Flags: silent gaps and odd transitions

Brought up to date for Sprint 56. Struck-through rows were closed by the music map.

### Silent gaps

| # | Where | What is missing |
|---|---|---|
| G1 | Everywhere | **Almost no ambience.** The five dark places now have the `dark` drone and the cold open has engines and water. There is still no ship hum in the lit rooms, no sea, no rain in Southampton, no wind in Istanbul, no frogs or insects, no street noise in Greenpoint |
| G2 | Every line of text | **Text is silent.** No tick as it types, no voice sound for any speaker |
| G3 | Chapter 1 | The cinematics have no sound of their own: the mirror (`ch1_mirror`), the bed reveal (`ch1_bed`), the wire shock (`ch1_wire_shock`, apart from the trick's own blip), the dock farewell and the Nøkken glimpse (`ch1_farewell`), Henrik's offer (`ch1_offer`). They now play under their room's music |
| ~~G4~~ | Every meal | ~~The memory has no cue of its own.~~ It now plays the `memory` slot (a stand-in: `chefs.mp3` at half volume, so today it is heard as the cooks' piece dropping back) |
| G5 | Each creature's first glimpse | Silent by design in every chapter except Chapter 5, where the hull takes a knock (`S-land`) |
| G6 | Fight entrances | The Haldjas and the Pocong arrive with no sound of their own; the fight's piece carries it |
| G7 | The seal | Nothing new sounds during the seconds Pip looks out through the creature's eyes; the fight's piece plays on until the chant |
| G8 | Scenes with no sound of their own | The janitor and his cart (`ch1_janitor`), the man from the sea (`ch3_man`), Iris (one blip in `ch5_iris`), the capuchin (`ch7_capuchin`), Erik's birthday (`ch7_erik`, `ch7_gift`, `ch7_erik_talk`), the Pocong's release (`ch8_release`), the veil opening (`ch8_veil`), the epilogue (`ch8_epilogue`). Most now sit under their room's music; the ones in the rooms listed in section 3 are still in silence |
| G9 | Doors and walls | No sound for a door, a room change, or passing through the warm wall. `S-phase`, the old game's walk-through-a-wall sound, is still defined and is never played |
| G10 | Chapter 7, Henrik's galley | Still the one galley with no music (`M-room-ch7_galley`). It reads as deliberate, for Erik's birthday; worth confirming |
| G11 | The `seal` and `resolved` slots | **Stand-ins of silence.** After every win there are three seconds of nothing and then the room's music; in Chapters 5 to 7 the chant and the seal are heard over silence |

### Odd transitions

| # | Where | What happens |
|---|---|---|
| ~~T1~~ | Every start from silence | ~~Hard starts.~~ Every start now fades in over about 1.2 seconds |
| T2 | Every fight | A fight's piece usually starts from its beginning: two players hold the last two pieces, and by the next fight neither holds the fight's. Two pieces serve seven fights, by odd and even chapter; the Shadow borrows the even one |
| T3 | Winning a fight | The fight's piece fades over 1.2 seconds into `resolved` (silence today), and the room's own music comes back three seconds later. In Chapters 5 to 7 the fight's piece gives way to `seal` (silence today) when the chant begins. If the scene after a fight cuts to a memory place inside those three seconds, the room's music returns when the memory ends |
| T4 | Where the cooks' piece begins | Not the same point in each chapter: at the meal in Chapters 1 and 2 (`M-ch1_meal`, `M-ch2_meal`), at the start of the cooking in Chapters 3 to 8 (`M-ch3_cook` and so on). In Chapter 1 Henrik's kitchen now plays it from the moment Pip walks in, until his story |
| T5 | Where the cooks' piece ends | Chapter 1: stopped by Henrik's story (`M-ch1_henrik`). Chapter 2: it plays to the end of the chapter and fades under the next card. Chapters 3 and 7: it crosses to the port's piece when Pip leaves the kitchen. Chapters 4, 5 and 6: it carries on into Henrik's galley. Chapter 8: it starts with the pierogi, crosses to the street's piece when Pip goes out to Babcia and Dziadek's, comes back when he comes home, and gives way to `ending` at the last bite |
| T6 | Rooms whose music depends on a flag | The room is asked only when Pip walks in. If the flag changes while he stands there, nothing happens until a scene sets the music itself or he leaves and returns |
| T7 | The ending and the credits | `ending` plays once, from the last bite. The stand-in is the whole polka (3 minutes 21 seconds), so it normally runs through the epilogue and into the credits; a player who lingers will hear it stop. Back at the title, the title's own piece starts |
| ~~T8~~ | Coming back to a hidden tab | ~~The track starts again from the top, at full volume.~~ It carries on from where it was, with a fade in |
| T9 | iPhone and iPad | A page cannot set volume there. A change of piece is now a clean cut (it used to be 1.2 seconds of both at full volume), the Music row can only switch music off, and `memory` cannot be played quieter than `chefs`. Untested on a device |
| T10 | Title to Chapter I | The title's piece fades to silence under the first chapter card. Then the cold open (`intro`: no music), and the theme returns when Pip has appeared in the hallway |
| T11 | One piece in three slots | `main`, `ashore` and `ending` are all the polka today, so stepping ashore does not change the music, and most of the game is that one piece until the new tracks arrive |
| T12 | The second horn blast | It begins while the ship is still in the picture and finishes after the cut to the hallway, with its echo under Pip appearing. The cold open's picture holds about three seconds longer than it did, to give the first blast room |
