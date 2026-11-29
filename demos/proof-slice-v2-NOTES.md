# Proof slice v2 — notes (Sprint 53, issue #145)

`demos/proof-slice-v2.html` is a standalone demo. It is not the game and it does not change the game:
`game/index.html` is byte-identical before and after this sprint.

**Nothing here has been run.** The sprint allows syntax checks only, so every statement below about
how the slice behaves comes from reading the code. Julia's browser is the first place it runs.
If something throws, the message appears in a red bar under the buttons; please copy it into your notes.

Live address once pushed: `https://juliatetrud.github.io/thelastbites/demos/proof-slice-v2.html`

## 1. How to play it

| Key | Phone | Does |
|---|---|---|
| ← → | D-pad | Move Pip |
| Hold Space | Hold the round button | Float (up to 75 px) |
| Space, Enter, click | Tap the picture | Next line of narration |
| D | Difficulty button | Normal ↔ Gentle |
| T | Fight music button | Monster track A ↔ B |
| L | Light button | Dark 80% (spec) → dark 65% (game now) → lit |
| F | To the fight button | Skip the walk, start at her entrance |
| R | Restart button | Start again at the corridor's entrance |
| Tab | Feedback button | The 14-row panel |

## 2. Copied from `game/index.html`, verbatim

Each block is tagged in the demo's script with its source lines. Nothing in these blocks was edited.

### Functions

| Function | Game lines | Used for |
|---|---|---|
| `movingLeft`, `movingRight` | 3607, 3608 | Movement keys |
| `updateFloat` | 4519–4542 | Float |
| `showDialogue` | 4849–4896 | The one narrator line |
| `closeDialogue` | 4899–4919 | 〃 |
| `updateDialogue` | 4926–4964 | Typewriter |
| `skipTypewriter` | 4967–4977 | 〃 |
| `advanceDialogue` | 4980–5007 | 〃 |
| `showChoices`, `selectChoice`, `confirmChoice` | 5056–5083, 5086–5092, 5095–5111 | Needed by the three above; never reached |
| `gainStrength` | 5226–5229 | Strength meter (not called) |
| `loseStrength` | 5231–5237 | Every hit |
| `updateDialogueDOM` | 5240–5243 | Dialogue box |
| `rect`, `px` | 7231–7234, 7236–7239 | All new pixel drawing |
| `floorGlow` | 7249–7257 | Pip |
| `drawPip` | 7275–7350 | Pip, unchanged |
| `renderPip` | 7448–7491 | Pip, unchanged |
| `updateEchoSpiders` | 10418–10464 | The babies: skitter and contact test |
| `_drawDCSpider` | 10467–10505 | The babies |
| `drawEchoSpiders` | 10507–10527 | The babies |
| `unlockSfx` | 12845–12855 | Sound |
| `_playCelebratoryHorn` | 12909–12927 | The win |
| `_initMoveWhisper`, `startMoveSfx`, `stopMoveSfx` | 13035–13064, 13066–13074, 13076–13082 | Pip's movement whisper |
| `resolveSrc`, `playMusic`, `unlockMusic` | 13114–13119, 13121–13181, 13183–13193 | Fight music |
| `renderStomachIndicator` | 13590–13700 | Strength meter |
| `isMobile` | 14957–14961 | Touch detection |
| `initTouchControls` | 15010–15027 | The game's mobile controls |

### State and constants

`W`, `H`, `ROOM_W`, `FLOOR_Y` (1274–1277) · `PIP_HALF_W`, `PIP_H`, `PIP_SPEED` (1282–1284) ·
`FLOAT_MAX_ALT`, `FLOAT_RISE_ACCEL`, `FLOAT_GRAVITY`, `FLOAT_MAX_RISE_V` (1287–1290) ·
`canvas`, `ctx` (1304–1305) · `stomachCanvas`, `stomachCtx` (1312–1313) · `pip` (1323–1395) ·
`echoSpiders` (1477–1487) · `SQUAT_DURATION` (1773) · `mobileOverrideOn`, `mobileOverrideOff` (2863–2864) ·
`dialogue` (2884–2896) · `music` (2987–2996) · `sfx` (3006–3012) · `moveWhisper` (3015–3020) ·
`_sfxWasMoving` (3023) · `MUSIC_TRACKS` (3026–3029) · `MONSTER_TRACKS` (3030–3033) · `keysHeld` (3412) ·
`lastTimestamp` (3616) · `CHAR_BASE`, `CHAR_PAUSE` (4922–4924) · **`C`, the colour table (7132–7226)**

### Parts of larger blocks

| What | Game lines |
|---|---|
| Movement, movement whisper and room clamp, from inside `update()` | 3782–3804 |
| CSS: colour tokens | 25–57 |
| CSS: canvas | 95–103 |
| CSS: vignette and film grain | 105–137 |
| CSS: dialogue box | 204–302 |
| CSS: room fade | 382–390 |
| CSS: strength meter | 392–415 |
| CSS: touch buttons, D-pad, action button | 910–956 |
| CSS: touch overlay and positions | 969–990 |
| HTML: the two music elements | 1123–1124 |
| HTML: canvas, grain, room fade | 1134, 1162, 1166 |
| HTML: dialogue box | 1177–1181 |
| HTML: strength meter | 1185–1187 |
| HTML: touch controls | 1246–1253, 1256 |

Left out of the touch controls: the notebook and pause buttons (1254–1255). The slice has neither.

### Stubs (the game's own names, standing in for systems outside the slice)

| Stub | Game line | Why |
|---|---|---|
| `currentRoom = 'darkCorridor'` | 2850 | The copied spider code only runs in that room |
| `rooms.darkCorridor` | 2764 | One room, with the slice's width and limits |
| `chapterState.floatBoosted = true` | 1505, 1514 | Pip already has the full 75 px float |
| `setControlsStrip`, `setRoomStrip` | — | The game's hint strip; the slice shows one fixed hint |
| `triggerBlinkBack` → `fightRetry()` | 13909 | The game's blink-back takes 4.6 s and shows a line of text. The spec asks for under 2 s and no text |
| `boopPip` → `fightHurt()` | 10402 | Since Sprint 50 a spider's touch knocks Pip back. In a fight it is a hit instead |

## 3. Every new function

### 4. NEW TOKENS
| Function | Does |
|---|---|
| `ca` | A colour token at an alpha |
| `mulberry` | A repeatable random stream, so the corridor's wear is the same on every load |

34 colour tokens are added to the copied `C` table in one `Object.assign` block: `dcIron0`–`dcIron4`, `dcIronHi`,
`dcPaper0`–`dcPaper2`, `dcPaperMotif`, `dcPaperPeel`, `dcBoard0`–`dcBoard2`, `dcBoardHi`, `dcRunnerShade`, `dcPipeDark`,
`dcRivet`, `dcSea0`, `dcSea1`, `dcSeaGlint`, `dcMoon`, `dcWarm`, `dcFlame`, `dcFlameTip`, `dcWax`, `dcSilk`, `dcGlass`,
`dcDark`, `echoAmber`, `echoDeep`, `echoCore`, `echoHi`, `echoEye`. They are **proposals** for the Decisions Log
(doc 13, rule 4), not canon. No draw code in sections 5 to 9 contains a raw colour; the build checks this.

### 5. ART — CORRIDOR v2
| Function | Does |
|---|---|
| `artLayer` | Makes an off-screen canvas |
| `artMotif` | One faded wallpaper flower |
| `artWeb` | A corner cobweb |
| `artDrape` | A hanging sheet of old web |
| `artRing` | A riveted ring (portholes, hatch) |
| `artSea` | Far layer: night sea for the portholes |
| `artDeep` | Deep layer: the junction's back wall, far pipes, hatch, her great web |
| `artWall` | Wall layer: everything on Pip's plane, corridor and junction |
| `artFore` | Fore layer: web and chains near the camera |
| `artNear` | Near layer: dark shapes along the bottom edge |
| `artBuild` | Paints the five layers once at load |
| `artFlick`, `artSconce`, `artSpark` | Candle flicker, the erratic sconce, the broken wire |
| `artGlow` | A soft pool of one colour |
| `artDrawWorld` | Draws deep, far and wall layers, the drip, and the vent opening |
| `artLights` | The list of lights for this frame |
| `artDrawDarkness` | 80% dark on its own layer, cut away at each light |
| `artDrawLights` | Flames, sparks, glints, dust, moonlight, over the dark |
| `artDrawFront` | Draws the two layers nearer than Pip |

### 6. BOSS — MOTHER SPIDER
| Function | Does |
|---|---|
| `motherLeg` | One leg's hip, knee and foot for a pose |
| `motherEyes` | Her eyes: open, wide, smug, happy, dizzy, sheepish |
| `drawMother` | Draws her |
| `drawForeshadow` | The leg over the pipe and two eyes, on the walk in |

### 7. FIGHT — FLOW & RETRY
| Function | Does |
|---|---|
| `tellK` | 1 on Normal, 1.5 on Gentle |
| `fightSet` | Changes her state |
| `fxTone`, `fxNoise` | The two sound building blocks |
| `sfxTap`, `sfxDropTell`, `sfxGlow`, `sfxChitter` | The four tells |
| `sfxCharge`, `sfxSkid`, `sfxBonk`, `sfxDizzy`, `sfxLand`, `sfxSpit`, `sfxSplat` | Her moves |
| `sfxHurt`, `sfxKnot`, `sfxTangle`, `sfxPop`, `sfxSheepish`, `sfxVent`, `sfxFade`, `sfxReform` | Hit, knot, tangle, exit, retry |
| `fightShake`, `fightDust`, `fightParticles`, `fightLand` | Screen shake, dust, landing |
| `segCross` | Where two lines cross |
| `fightAddThread` | Keeps the line a move left, counts a knot if it crosses |
| `fightHurt` | One hit: flicker, sound, strength |
| `fightContact` | Does she touch Pip this frame |
| `fightBabies` | Sends baby pairs in phase 3, with their tell |
| `babiesMove` | Moves running babies (phase 3 pairs, shy ones on the walk) |
| `fightPhase`, `fightBegin`, `fightCrawlTo`, `fightTangleStart`, `fightWin` | Flow |
| `fightRetry`, `fightRetryUpdate` | The retry |
| `fightUpdate` | Her whole state machine, one frame |
| `walkUpdate` | Foreshadow trigger and fight trigger on the walk in |
| `fightLights` | Light she and hers give off |
| `fightLiveLine` | The line she is spinning now |
| `fightDrawBack`, `fightDrawBoss`, `fightDrawFront` | Draws lines, knots, tells, her, the blob, the knot count |

### 8. PANEL
`v2SaveVotes`, `v2NotesText`, `v2BuildPanel`, `v2CopyNotes`, `v2Panel`.

### 9. SLICE HARNESS
`sliceFlag`, `sliceShowError` (the red bar) · `showSliceCard`, `hideSliceCard` · `v2Later` · `sliceResize`, `v2Layout` ·
`v2MusicTick`, `v2PrimeAudio`, `v2PaintTrack`, `v2ToggleTrack` · `v2PaintGentle`, `v2ToggleGentle` · `v2PaintLight`, `v2ToggleLight` · `v2Start` ·
`v2Camera`, `v2Update`, `v2Render`, `v2Loop` · `v2Begin`, `v2Advance`, `v2KeyAction`.

## 4. The fight as built

**The rule.** Pip has no attack. Every move she makes leaves a line of silk, from where she anchored on the
pipe to where the move ended. A new line that crosses an old one makes a knot. Three knots tangle her and
the phase ends. Three diamonds on the deck show the count.

| | Her move | Tell (Normal / Gentle) | Counter | What hurts |
|---|---|---|---|---|
| Phase 1 | Charges across the floor at 280 px/s, to 70 px past Pip | Rears up, two scratchy taps: 0.6 s / 0.9 s | Float over her | Her body, if Pip is under 24 px up |
| Phase 2 | Drops at a slant from the pipe onto the spot, bobs twice | A thread, falling dust and a ring on the spot: 0.7 s / 1.05 s | Leave the spot; pass her at the top of a bob | Her body while dropping and bobbing |
| Phase 3 | Spits a web blob at Pip; babies cross the floor in pairs | Abdomen glows, a dotted line finds Pip: 0.5 s / 0.75 s. Babies peek and chitter: 0.6 s / 0.9 s | Get off the blob's line; float over the babies | Babies. The blob slows Pip and stops him rising for 2.5 s; it does not drain |

- **Opening:** after each charge she is dizzy for 1.5 s and cannot hurt Pip. While climbing back up a line she cannot hurt him either.
- **Hits:** four lose the fight. One second of flicker follows each hit, in which nothing can hit.
- **Retry:** Pip fades in 0.45 s, re-forms at the arena's entrance in 0.55 s. Strength is full, the room is cleared, phase 1 starts. No text.
- **Gentle:** tells are half as long again, and the fight ends after phase 2.
- **Fastest possible win:** about 65 s on Normal.

## 5. Where the slice departs from the spec, and why

| Spec says | Slice does | Root cause |
|---|---|---|
| "Each drop leaves her thread hanging… 3 per phase" | Every move leaves a line, in all three phases | Phase 1 has no drops, so the drop rule gives it no way to end. One rule for all phases was the smallest fix |
| Phase 2: she "drops on threads" | She drops at a slant, from across the room | Straight-down threads are parallel and can never cross |
| "Each hit drains 1 strength (existing meter)" | Each hit takes 25 | The game's meter runs 0 to 100 and its hazards take 1. At that rate Pip cannot lose. 25 is one band of the meter's face |
| "Floor spiders drain 1 strength" | A baby's touch is one hit, in the fight only | Since Sprint 50 the game's spiders knock Pip back instead (`boopPip`, :10402). The doc line the spec quotes is from Sprint 46 |
| "Overlay 80% black, Pip aura radius 55 px" | 80% and 55 px by default, plus an `L` key that switches to the game's present 65% and 72 px, and to fully lit | The game moved to 65% and 72 px in Sprint 50 (:10930, :1296) for legibility. At 80% most of the wall is black, and I could not look at it to judge. The switch lets Julia judge the art under all three |
| "`D` key" for difficulty | D switches difficulty; A and D do not move Pip | In the game D is also "move right" (:3608). Arrow keys move Pip here |
| "Copy the game's mobile controls" | CSS, markup and `initTouchControls` copied; body classes set by new `v2Layout` | The game's `applyMobileLayout` (:14963) also resizes `#game` and moves the dialogue box for its own page, which has no button bar |
| "Web blobs that slow Pip" | Slowed to 45% and unable to rise | Without that, a Pip who simply holds Space is safe from everything in phase 3 |
| Phase 1 | She will not start a charge while Pip is more than 10 px up; she bounces and chitters | Same reason: hovering forever would win phase 1 with no timing |
| Babies "skitter away toward the arena" | Three floor babies bolt when Pip is 74 px away. The game's two ceiling danglers are not placed | Their contact test hits Pip about 70 px below where they are drawn (issue filed). Unfair in a slice that is judged on fair tells |

## 6. Could not be done, or could not be checked

| What | Root cause |
|---|---|
| The art has not been seen | No browser run is allowed. All of it is drawn by code, from the docs' numbers. Density, colour and readability are unverified |
| The fight has not been played | Same. Timings are starting values from arithmetic, not from play |
| Sound and music have not been heard | Same |
| `research-redesign-references.md` | Not in the repo. The slice follows the spec's quotes from it |
| The game's two fonts | The game loads them from Google Fonts. The slice makes no external request, so text falls back |
| Music from a lone HTML file | The page reads the MP3s from `../game/assets/audio/`. Opened from the repo folder or the live site it finds them. A copy of the HTML alone is silent, and says so |
| The frame is smaller than the game's on some screens | It is sized to a whole multiple of 480×270 in device pixels, so every art pixel is the same size |
| Lights-on puzzle, float discovery, janitor's cart, the treat | Outside the slice. Pip arrives already able to float |
| A real meal | Out of scope. One stand-in card |

## 7. Found while building

- **Game bug, by reading:** `drawDarkOverlay()` (:10925) cuts Pip's aura with `destination-out` on the main canvas. That erases the wall and the props under the aura instead of revealing them. The slice builds its darkness on a separate layer. Issue filed.
- **Game bug, by reading:** the ceiling danglers' contact test (:10455–10457) compares Pip's feet on screen with the spider's height above the floor. It fires when Pip is 24 to 64 px up, about 70 px below the drawn spider. Issue filed.
- **Doc conflict:** `dark-corridor.md` says "No portholes" under Porthole scenes and "2 small service portholes always visible" under Ambient life. The slice has the two service portholes, as the spec lists.
- **`About` text in the game** still says "no fail states and no combat" (:1156). Left alone; doc 06 and the game change in the rewrite.

## 8. Checked, and not checked

Checked on all four stage builds:
- the script parses (`jsc` `checkSyntax`);
- every game name a copied block uses is defined in the file;
- no identifier is undeclared (one browser built-in, `KeyboardEvent`, aside);
- every element the script asks for by id is in the page;
- no external URL; no function defined twice;
- no raw colour in new draw code;
- no debug switch;
- `game/index.html`: `git diff --stat` empty, SHA-256 unchanged.

Not checked: anything that needs the page to run.
