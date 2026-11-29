# Audio cue sheet

Written 29 Nov 2026 for the later audio pass (Sprint 55, issue #150). **No audio file was added or changed to make this.** It records what the game plays today, where each piece starts and stops, and where the gaps are.

## How to use it

- Every point in the code where sound starts, stops or changes carries a comment: `// AUDIO: M-…` for music, `// AUDIO: S-…` for a sound effect. The same ids are in this sheet. To find every place one sound is used, search `game/index.html` for its id.
- Sections 5 and 6 are **generated from the code** by `python3 tools/audio-cues.py`. Do not edit them by hand: change the code, run the tool, and they follow. `python3 tools/check.py` fails if a cue point has no comment or this sheet has fallen behind.
- Sections 1 to 4 and section 7 are written by hand.

## 1. The audio files

Five files, all music, in `game/assets/audio/`. Every sound effect is made in the browser (section 6).

| File | Name in the code | Where it plays |
|---|---|---|
| `title.mp3` | `title` | The title screen only |
| `chefs.mp3` | `chefs` | Every meal, and Henrik's galley in Chapters 4, 5 and 6 |
| `monster-1.mp3` | `monsterA` | The fights of Chapters 1, 3, 5 and 7 |
| `monster-2.mp3` | `monsterB` | The fights of Chapters 2, 4, 6 and 8 |
| `stowaway-polka.mp3` | `main` | The credits only |

## 2. How music moves

The game names what should be playing (`setMusic`), and one function moves toward it every frame.

| Cue | What happens |
|---|---|
| `M-unlock`, `M-prime` | The first key or tap at "Press any key to begin". Sound is unlocked, and both music players are started muted for an instant so that phones allow music to start later without a tap |
| `M-engine` | Every frame: compare what should be playing with what is |
| `M-start` | **From silence to a track: a hard start.** The file starts from its beginning at full music volume. There is no fade in. **From one track to another: a 1.2 second crossfade** (the old game's code). The incoming track picks up where it was last paused if its player still holds it; otherwise it starts from the top |
| `M-fade-out` | **To silence: a straight fade**, about half a second at the default volume (1.25 s at full), then both players stop. On an iPhone or iPad, where a page cannot set volume, the music plays on at full for 1.3 seconds and then stops dead |
| `M-room` | **Walking into a room** sets the music to what that room asks for. A room that asks for nothing means silence. The room is only asked at the moment Pip enters |
| `M-fight-start`, `M-fight-win` | A fight sets its monster track when it starts and silence when it is won. A retry does not restart the track |
| `M-hidden` | The browser tab is hidden: music is paused at once, no fade. When the tab comes back the wanted track starts again from the top |

Volumes: music starts at 0.4 (pause menu: five steps from 0 to 0.8). Sound effects start at full (pause menu: five steps). While the pause menu or the notebook is open nothing advances: music carries on as it was, and a new music volume takes hold when the menu closes.

## 3. Screens outside play

| Screen | Cue | What plays |
|---|---|---|
| "Press any key to begin" | none | Silence |
| Title | `M-title` | `title.mp3`, hard start |
| Chapter card and Henrik's hand-off | `M-card` | Fade to silence. Every chapter begins in silence |
| "To be continued" card (not reachable now that all eight chapters exist) | `M-end` | Fade to silence |
| Credits | `M-credits` | `stowaway-polka.mp3`. It follows the silent epilogue, so it is a hard start |

## 4. Sounds that belong to no one chapter

| When | Cues |
|---|---|
| Pip starts and stops moving | `S-move-start`, `S-move-stop` |
| ↑ to look at something, and each time the game's asked-for key is pressed | `S-inspect` |
| ↓ to take a treat (and pocketing the radio) | `S-collect`, then `S-horn` for a treat |
| Slipping into a thing · its trick · slipping out · being thrown out | `S-possess` · `S-trick` plus the thing's own sound · `S-leave` · `S-eject` |
| In any fight: an opening earned · Pip hit · Pip fades · Pip re-forms | `S-mark` · `S-hurt` · `S-fade` · `S-reform` |
| The seal (Chapters 5 to 7, and the practice in Chapter 4): entering · each right arrow · a wrong arrow · sealed | `S-possess` · `S-chantok` · `S-chantmiss` · `S-seal` |
| A bite of any meal | `S-eat` |

<!-- GENERATED:START (python3 tools/audio-cues.py) -->

## 5. Chapter by chapter

A scene with "no change" plays under whatever the room or an earlier scene set. "Pictures held over the room" are the cinematics.

### Chapter 1

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch1_hall` | silence | `M-room` (the general rule) | — |
| `ch1_gp` | silence | `M-room` (the general rule) | — |
| `ch1_cabin` | silence | `M-room` (the general rule) | — |
| `ch1_corridor` | silence | `M-room` (the general rule) | — |
| `ch1_junction` | silence | `M-room` (the general rule) | — |
| `ch1_kitchen` | chefs.mp3 while `G.flags.meal && !G.flags.story`; otherwise silence | `M-room-ch1_kitchen` | — |
| `ch1_deck` | silence | `M-room` (the general rule) | — |

**Fight: `spider`, in `ch1_junction`** · 3 phases · music: monster-1.mp3 (`M-fight-spider`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch1_wake` | `ch1_hall` | no change | drawTitleScene | — |
| `ch1_gp_door` | `ch1_hall` | no change | — | — |
| `ch1_gp_first` | `ch1_gp` | no change | — | — |
| `ch1_gp_call` | `ch1_gp` | no change | — | — |
| `ch1_radio` | `ch1_gp` | no change | — | `S-collect` |
| `ch1_radio_page` | `ch1_corridor` | no change | — | — |
| `ch1_mirror` | `ch1_cabin` | no change | drawMirrorCinematic | — |
| `ch1_mirror_after` | `ch1_cabin` | no change | drawMirrorCinematic | — |
| `ch1_bed` | `ch1_cabin` | no change | drawBedRevealCinematic | — |
| `ch1_corr_nudge` | `ch1_corridor` | no change | — | — |
| `ch1_sconce_pre` | `ch1_corridor` | no change | — | — |
| `ch1_wire_shock` | `ch1_corridor` | no change | drawWireShockCinematic | — |
| `ch1_janitor` | `ch1_corridor` | no change | — | — |
| `ch1_stairs` | `ch1_corridor` | no change | — | — |
| `ch1_spider_after` | `ch1_junction` | no change | — | — |
| `ch1_plate` | `ch1_kitchen` | no change | — | — |
| `ch1_meal` | `ch1_kitchen` | → chefs.mp3 (`M-ch1_meal`) | drawKitchenMeetingCinematic; drawHenrikSitsDownCinematic; dishView foodLefse; drawMemory6aScene drawMemoryMist; drawMemory6bScene drawMemoryMist; drawPostMemoryScene | `S-eat` |
| `ch1_henrik` | `ch1_kitchen` | → silence (`M-ch1_henrik`) | — | — |
| `ch1_farewell` | `ch1_deck` | no change | drawDockFarewellCinematic; drawNokkenGlimpse | — |
| `ch1_offer` | `ch1_deck` | no change | drawHenriksOfferCinematic | — |

### Chapter 2

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch2_lower` | silence | `M-room` (the general rule) | `S-clank` |
| `ch2_kasmu` | silence | `M-room` (the general rule) | — |
| `ch2_yard` | silence | `M-room` (the general rule) | — |
| `ch2_cottage` | chefs.mp3 while `G.flags.meal2`; otherwise silence | `M-room-ch2_cottage` | — |

**Fight: `haldjas`, in `ch2_yard`** · 3 phases · music: monster-2.mp3 (`M-fight-haldjas`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `onTrick` | `S-chime`, `S-gust`, `S-panring`, `S-pandull` |
| `p0_rest` | `S-chime`, `S-gust` |
| `p0_tell_rain` | `S-gust` |

**Scenes**

| Scene | Where | Music | Pictures held over the room | Sounds |
|---|---|---|---|---|
| `ch2_opening` | `ch2_lower` | no change | — | — |
| `ch2_pan` | `ch2_lower` | no change | drawObjectMemoryPanCinematic | — |
| `ch2_patu` | `ch2_lower` | no change | — | — |
| `ch2_leida_meets` | `ch2_yard` | no change | — | — |
| `ch2_cook` | `ch2_cottage` | no change | — | — |
| `ch2_meal` | `ch2_cottage` | → chefs.mp3 (`M-ch2_meal`) | dishView foodKotletid; drawLunchboxTasteCinematic | `S-eat` |
| `ch2_he_liked` | `ch2_cottage` | no change | — | — |
| `ch2_promise` | `ch2_cottage` | no change | — | — |
| `ch2_altar` | `ch2_cottage` | no change | — | — |

### Chapter 3

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch3_lower` | silence | `M-room` (the general rule) | — |
| `ch3_dock` | silence | `M-room` (the general rule) | — |
| `ch3_gate` | silence | `M-room` (the general rule) | — |
| `ch3_bevois` | silence | `M-room` (the general rule) | — |
| `ch3_kitchen` | chefs.mp3 while `G.flags.cooked3`; otherwise silence | `M-room-ch3_kitchen` | — |

**Fight: `shuck`, in `ch3_gate`** · 3 phases · music: monster-1.mp3 (`M-fight-shuck`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch3_sandy` | `ch3_kitchen` | no change | — | — |
| `ch3_cook` | `ch3_kitchen` | → chefs.mp3 (`M-ch3_cook`) | — | — |
| `ch3_michel` | `ch3_kitchen` | no change | — | — |
| `ch3_meal` | `ch3_kitchen` | no change | dishView foodCurry; drawCurryTasteMemoryCinematic | `S-eat` |
| `ch3_after_taste` | `ch3_kitchen` | no change | — | — |
| `ch3_farewell` | `ch3_kitchen` | no change | — | — |

### Chapter 4

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch4_alley` | silence | `M-room` (the general rule) | — |
| `ch4_square` | silence | `M-room` (the general rule) | — |
| `ch4_kitchen` | chefs.mp3 while `G.flags.meal4`; otherwise silence | `M-room-ch4_kitchen` | — |
| `ch4_galley` | chefs.mp3 | `M-room-ch4_galley` | — |

**Fight: `kara`, in `ch4_square`** · 3 phases · music: monster-2.mp3 (`M-fight-kara`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch4_cook` | `ch4_kitchen` | → chefs.mp3 (`M-ch4_cook`) | — | — |
| `ch4_meal` | `ch4_kitchen` | no change | dishView foodMuhammara; drawMuhamamaraOrchardCinematic | `S-eat` |
| `ch4_after_taste` | `ch4_kitchen` | no change | — | — |
| `ch4_omer` | `ch4_kitchen` | no change | — | — |
| `ch4_photo` | `ch4_galley` | no change | — | — |
| `ch4_henrik` | `ch4_galley` | no change | — | — |

### Chapter 5

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch5_lower` | silence | `M-room` (the general rule) | `S-land` |
| `ch5_storage` | silence | `M-room` (the general rule) | — |
| `ch5_saldanha` | silence | `M-room` (the general rule) | — |
| `ch5_courtyard` | chefs.mp3 while `G.flags.cooked5`; otherwise silence | `M-room-ch5_courtyard` | — |
| `ch5_galley` | chefs.mp3 | `M-room-ch5_galley` | — |

**Fight: `mamlambo`, in `ch5_storage`** · 2 phases · music: monster-1.mp3 (`M-fight-mamlambo`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch5_hold` | `ch5_storage` | no change | drawSwitchbladeMemoryCinematic | — |
| `ch5_send` | `ch5_storage` | no change | drawIrisDiningRoomCinematic | `S-eat` |
| `ch5_thud` | `ch5_storage` | no change | — | `S-land` |
| `ch5_mam_after` | `ch5_storage` | no change | — | — |
| `ch5_courtyard_in` | `ch5_courtyard` | no change | — | — |
| `ch5_messenger` | `ch5_courtyard` | no change | — | — |
| `ch5_cook` | `ch5_courtyard` | → chefs.mp3 (`M-ch5_cook`) | — | — |
| `ch5_meal` | `ch5_courtyard` | no change | dishView foodPotjie; drawPotjieChildFireCinematic | `S-eat` |
| `ch5_farewell` | `ch5_courtyard` | no change | — | — |
| `ch5_henrik` | `ch5_galley` | no change | — | — |
| `ch5_henrik_talk` | `ch5_galley` | no change | — | — |

### Chapter 6

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch6_lower` | silence | `M-room` (the general rule) | — |
| `ch6_grove` | silence | `M-room` (the general rule) | — |
| `ch6_kolonodale` | silence | `M-room` (the general rule) | — |
| `ch6_warung` | chefs.mp3 while `G.flags.cooked6`; otherwise silence | `M-room-ch6_warung` | — |
| `ch6_galley` | chefs.mp3 | `M-room-ch6_galley` | — |

**Fight: `pocong`, in `ch6_grove`** · 3 phases · music: monster-2.mp3 (`M-fight-pocong`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch6_cook` | `ch6_warung` | → chefs.mp3 (`M-ch6_cook`) | — | — |
| `ch6_meal` | `ch6_warung` | no change | dishView foodLemper; drawLemperFamilyCourtyardCinematic | `S-eat` |
| `ch6_after_taste` | `ch6_warung` | no change | — | — |
| `ch6_farewell` | `ch6_warung` | no change | — | — |
| `ch6_photo` | `ch6_galley` | no change | — | — |
| `ch6_henrik_talk` | `ch6_galley` | no change | — | — |

### Chapter 7

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch7_lower` | silence | `M-room` (the general rule) | — |
| `ch7_dock` | silence | `M-room` (the general rule) | — |
| `ch7_forest` | silence | `M-room` (the general rule) | — |
| `ch7_house` | chefs.mp3 while `G.flags.cooked7`; otherwise silence | `M-room-ch7_house` | — |
| `ch7_galley` | silence | `M-room-ch7_galley` | — |

**Fight: `boitata`, in `ch7_dock`** · 2 phases · music: monster-1.mp3 (`M-fight-boitata`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

| Moment in the fight (state or step) | Sounds |
|---|---|
| `phaseStart` | `S-roar` |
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
| `ch7_cook` | `ch7_house` | → chefs.mp3 (`M-ch7_cook`) | — | — |
| `ch7_meal` | `ch7_house` | no change | dishView foodMoqueca; drawMoquecaChainCinematic | `S-eat` |
| `ch7_after_taste` | `ch7_house` | no change | — | — |
| `ch7_departure` | `ch7_house` | no change | — | — |
| `ch7_erik` | `ch7_galley` | no change | — | — |
| `ch7_gift` | `ch7_galley` | no change | drawErikBirthdayMemoryCinematic | — |
| `ch7_erik_talk` | `ch7_galley` | no change | — | — |

### Chapter 8

**Rooms**

| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |
|---|---|---|---|
| `ch8_street` | silence | `M-room` (the general rule) | — |
| `ch8_hall` | silence | `M-room` (the general rule) | — |
| `ch8_kitchen` | chefs.mp3 while `G.flags.pierogi`; otherwise silence | `M-room-ch8_kitchen` | — |
| `ch8_babcia` | silence | `M-room` (the general rule) | — |

**Fight: `shadow`, in `ch8_kitchen`** · 3 phases · music: monster-2.mp3 (`M-fight-shadow`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.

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
| `ch8_well` | `ch8_kitchen` | no change | drawPierogiTableCinematic | `S-warm` |
| `ch8_release` | `ch8_kitchen` | no change | — | — |
| `ch8_henrik` | `ch8_kitchen` | no change | — | — |
| `ch8_cook` | `ch8_kitchen` | → chefs.mp3 (`M-ch8_cook`) | — | — |
| `ch8_veil` | `ch8_kitchen` | no change | drawParentsThroughVeilCinematic | — |
| `ch8_one_more` | `ch8_kitchen` | no change | — | — |
| `ch8_babcia_in` | `ch8_babcia` | no change | — | — |
| `ch8_babcia_look` | `ch8_babcia` | no change | — | — |
| `ch8_gift` | `ch8_babcia` | no change | — | `S-warm` |
| `ch8_final` | `ch8_kitchen` | no change | — | — |
| `ch8_last_bite` | `ch8_kitchen` | no change | dishView foodPierogi | `S-eat` |
| `ch8_epilogue` | `ch8_babcia` | no change | — | — |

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
| `S-chime` | `sfxChime` | triangle tone, 1320 Hz, 0.3 s; triangle tone, 1760 Hz, 0.3 s, after 0.1 s | fight `haldjas` · `onTrick`; fight `haldjas` · `p0_rest` |
| `S-chimes` | `sfxChimes` | three triangle notes going up, like bamboo knocking | fight `pocong` · `onTrick` |
| `S-chitter` | `sfxChitter` | four quick clicks of high noise | fight `spider` · `tick`; fight `spider` · `intro_look` |
| `S-clank` | `sfxClank` | square tone, 90 to 70 Hz, 0.1 s; noise around 500 Hz, 0.12 s | fight `spider` · `exit_scuttle`; room `ch2_lower`; `mlSlam()` |
| `S-collect` | `playCollectSfx` | two rising sine notes (the old game's pick-up chime) | `collectTry()`; scene `ch1_radio` |
| `S-creak` | `sfxCreak` | sawtooth tone, 180 to 120 Hz, 0.35 s; sawtooth tone, 130 to 190 Hz, 0.3 s, after 0.3 s | **nowhere: defined but never played** |
| `S-cup` | `sfxCup` | sine tone, 300 to 260 Hz, 0.2 s | fight `kara` · `onTrick` |
| `S-ding` | `sfxDing` | triangle tone, 1560 Hz, 0.6 s; sine tone, 3120 Hz, 0.3 s | **nowhere: defined but never played** |
| `S-eat` | `playEatSfx` | a soft low "mm" swallow | scene `ch1_meal`; scene `ch2_meal`; scene `ch3_meal`; scene `ch4_meal`; scene `ch5_send`; scene `ch5_meal`; scene `ch6_meal`; scene `ch7_meal`; scene `ch8_last_bite` |
| `S-eject` | `sfxEject` | square tone, 300 to 120 Hz, 0.12 s; noise around 900 Hz, 0.12 s | `possEject()` |
| `S-fade` | `sfxFade` | sine tone, 500 to 160 Hz, 0.4 s | `fightRetry()` |
| `S-flutter` | `sfxFlutter` | for (let i = 0; i < 4; i++) fxNoise(0.05, 0.08, 2600, 2, i * 0.09); } | **nowhere: defined but never played** |
| `S-growl` | `sfxGrowl` | sawtooth tone, 70 to 55 Hz, 0.5 s; noise around 200 Hz, 0.4 s | fight `shuck` · `intro_wait`; fight `shuck` · `p0_idle`; fight `kara` · `p0_idle`; fight `mamlambo` · `p0_rest`; fight `mamlambo` · `p0_tell_eye`; fight `boitata` · `p0_rest` |
| `S-gust` | `sfxGust` | sine tone, 300 to 900 Hz, 0.5 s; noise around 1200 Hz, 0.5 s | fight `haldjas` · `onTrick`; fight `haldjas` · `p0_rest`; fight `haldjas` · `p0_tell_rain` |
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
| `S-pandull` | `sfxPanDull` | square tone, 140 to 120 Hz, 0.08 s | fight `haldjas` · `onTrick` |
| `S-panring` | `sfxPanRing` | triangle tone, 620 to 600 Hz, 0.7 s; sine tone, 1240 to 1200 Hz, 0.5 s | fight `haldjas` · `onTrick` |
| `S-phase` | `playPhaseSfx` | a falling sine, 600 to 160 Hz (the old game's walk-through-a-wall sound) | **nowhere: defined but never played** |
| `S-pop` | `sfxPop` | sine tone, 500 to 900 Hz, 0.12 s; noise around 1500 Hz, 0.1 s | fight `spider` · `tangle` |
| `S-possess` | `sfxPossess` | sine tone, 420 to 980 Hz, 0.22 s; noise around 4200 Hz, 0.18 s | `possTry()`; `sealStart()` |
| `S-rattle` | `sfxRattle` | for (let i = 0; i < 5; i++) fxNoise(0.04, 0.14, 1800 + i * 300, 4, i * 0.06); } | **nowhere: defined but never played** |
| `S-reform` | `sfxReform` | sine tone, 300 to 900 Hz, 0.4 s | `fightRetryTick()` |
| `S-roar` | `sfxRoar` | sawtooth tone, 90 to 50 Hz, 0.6 s; noise around 500 Hz, 0.5 s | fight `boitata` · `phaseStart`; fight `boitata` · `p0_rest` |
| `S-rush` | `sfxRush` | noise around 900 Hz, 0.45 s | fight `spider` · `p1_tell`; fight `shuck` · `p0_tell_charge` |
| `S-seal` | `sfxSeal` | sine tone, 900 to 120 Hz, 0.9 s; sine tone, 90 to 60 Hz, 0.25 s, after 0.9 s; noise around 2400 Hz, 0.5 s, after 0.2 s | `sealKey()` |
| `S-sheepish` | `sfxSheepish` | sine tone, 600 to 420 Hz, 0.3 s | fight `spider` · `finish` |
| `S-shriek` | `sfxShriek` | sawtooth tone, 1400 to 500 Hz, 0.5 s; noise around 2400 Hz, 0.4 s | `kkReveal()`; fight `kara` · `rout_wait`; `mlSlam()`; fight `boitata` · `p0_lunge` |
| `S-skid` | `sfxSkid` | noise around 600 Hz, 0.16 s | fight `spider` · `p1_charge`; fight `shuck` · `p0_charge` |
| `S-snuff` | `sfxSnuff` | sine tone, 400 to 150 Hz, 0.2 s; noise around 1500 Hz, 0.15 s | `kkGustLands()`; fight `kara` · `p0_tell_gust`; fight `kara` · `p0_lurk_blow` |
| `S-spit` | `sfxSpit` | square tone, 500 to 200 Hz, 0.08 s; noise around 1800 Hz, 0.12 s | `spSpitFrom()` |
| `S-splat` | `sfxSplat` | noise around 700 Hz, 0.14 s | `spBlobTick()` |
| `S-squeak` | `sfxSqueak` | sine tone, 1500 to 2100 Hz, 0.09 s; sine tone, 1500 to 2100 Hz, 0.09 s, after 0.16 s | `sfxSqueak()` |
| `S-static` | `sfxStatic` | square tone, 60 to 58 Hz, 0.5 s; noise around 3200 Hz, 0.5 s | fight `shadow` · `begin`; fight `shadow` · `p0_rest` |
| `S-steam` | `sfxSteam` | noise around 2600 Hz, 0.5 s | `sfxSqueak()`; `btTip()`; fight `boitata` · `p0_lunge` |
| `S-stun` | `sfxStun` | sine tone, 700 to 350 Hz, 0.5 s; sine tone, 760 to 380 Hz, 0.5 s, after 0.12 s | `spSwing()`; fight `spider` · `p1_charge` |
| `S-swish` | `sfxSwish` | noise around 1000 Hz, 0.3 s | **nowhere: defined but never played** |
| `S-tangle` | `sfxTangle` | five falling triangle notes, then one rising sine | `spTangle()` |
| `S-tap` | `sfxTap` | square tone, 180 to 120 Hz, 0.04 s; noise around 2600 Hz, 0.05 s | fight `spider` · `p1_tell`; fight `shuck` · `p0_tell_charge` |
| `S-tick` | `sfxTick` | triangle tone, 990 Hz, 0.5 s, after 0.8 s | **nowhere: defined but never played** |
| `S-trick` | `sfxTrick` | triangle tone, 300 to 520 Hz, 0.12 s; noise around 1400 Hz, 0.1 s | `possTrick()` |
| `S-warm` | `sfxWarm` | sine tone, 440 to 660 Hz, 0.4 s; sine tone, 660 to 880 Hz, 0.5 s, after 0.12 s | `shRight()`; scene `ch8_well`; scene `ch8_gift` |
| `S-whistle` | `sfxWhistle` | sine tone, 1900 to 900 Hz, 0.45 s; noise around 5000 Hz, 0.3 s, after 0.05 s | fight `spider` · `p3_crawl` |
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

Nothing below was changed. Each is a place for the audio pass to look.

### Silent gaps

| # | Where | What is missing |
|---|---|---|
| G1 | Everywhere | **No ambience at all.** No ship hum, sea, rain in Southampton, wind in Istanbul, frogs or insects, street noise in Greenpoint. The walks are silent by design (the spec says so), but silent here means nothing but Pip's whisper and the look and take blips |
| G2 | Every line of text | **Text is silent.** No tick as it types, no voice sound for any speaker |
| G3 | Chapter 1 | **Every cinematic is silent:** the mirror (`ch1_mirror`), the bed reveal (`ch1_bed`), the wire shock (`ch1_wire_shock`, apart from the trick's own blip), the dock farewell and the Nøkken glimpse (`ch1_farewell`), Henrik's offer (`ch1_offer`). No sound and no music |
| G4 | Every meal | **The memory has no cue of its own.** It arrives and leaves under `chefs.mp3`, which started earlier. Only the bite (`S-eat`) marks it |
| G5 | Each creature's first glimpse | Silent by design in every chapter except Chapter 5, where the hull takes a knock (`S-land`) |
| G6 | Fight entrances | The Haldjas and the Pocong arrive with no sound of their own; the monster track carries it |
| G7 | The seal | Nothing sounds during the seconds Pip looks out through the creature's eyes |
| G8 | Scenes with no sound and no music | The janitor and his cart (`ch1_janitor`), the man from the sea (`ch3_man`), Iris (one blip in `ch5_iris`), the capuchin (`ch7_capuchin`), Erik's birthday (`ch7_erik`, `ch7_gift`, `ch7_erik_talk`), the bottom of the well apart from one chime, the Pocong's release (`ch8_release`), the veil opening (`ch8_veil`), Babcia's kitchen apart from one chime, the epilogue (`ch8_epilogue`) |
| G9 | Doors and walls | No sound for a door, a room change, or passing through the warm wall. `S-phase`, the old game's walk-through-a-wall sound, is still defined and is never played |
| G10 | Chapter 7, Henrik's galley | The one galley with no music (`M-room-ch7_galley` is silence). It reads as deliberate, for Erik's birthday; worth confirming |

### Odd transitions

| # | Where | What happens |
|---|---|---|
| T1 | Every start from silence | **Hard starts.** A fight's track, the cooks' track and the title track all begin at full volume from the top of the file, with no fade in. In a fight this lands on the first frame of the creature's entrance |
| T2 | Every fight | The track restarts from its beginning each time a fight begins after silence. Two tracks serve eight fights, by odd and even chapter |
| T3 | Winning a fight | The monster track fades in about half a second on the last opening. In Chapters 5 to 7 that is after the chant, so the same track plays through the possession and the chant. The scene that follows every fight plays in silence |
| T4 | Where the cooks' track begins | Not the same point in each chapter: at the meal in Chapters 1 and 2 (`M-ch1_meal`, `M-ch2_meal`), at the start of the cooking in Chapters 3 to 8 (`M-ch3_cook` and so on) |
| T5 | Where the cooks' track ends | Chapter 1: faded to silence by Henrik's talk (`M-ch1_henrik`). Chapter 2: it plays to the end of the chapter and fades under the next card. Chapters 3 and 7: it fades when Pip leaves the kitchen. Chapters 4, 5 and 6: it carries on into Henrik's galley, which asks for the same track. Chapter 8: it starts with the pierogi, fades when Pip goes out to Babcia and Dziadek's, hard-starts again when he comes home, and fades when the picture moves to Babcia's kitchen for the epilogue |
| T6 | Rooms whose music depends on a flag | The room is asked only when Pip walks in. If the flag changes while he stands there, nothing happens until a scene sets the music itself or he leaves and returns |
| T7 | The credits | The only place `stowaway-polka.mp3` is heard. It hard-starts out of the silent epilogue |
| T8 | Coming back to a hidden tab | The track starts again from the top, at full volume |
| T9 | iPhone and iPad | No fade of any kind is possible there. Fades become a 1.3 second wait and a dead stop; a crossfade becomes 1.2 seconds of both tracks at full volume. Untested on a device |
| T10 | Title to Chapter I | The title track fades to silence under the first chapter card. Continue from the title goes straight to the saved room's music, usually silence |
