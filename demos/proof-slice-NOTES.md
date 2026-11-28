# Proof Slice — NOTES (Sprint 52, issue #142)

`demos/proof-slice.html` is a standalone demo, not the game. Open it by double-click. It makes no
network requests and installs nothing. `game/index.html` was not changed by this sprint
(SHA-256 before and after: `064c4697…b42938b`).

Everything below was established by reading code. **Nothing here has been seen in a browser.**

## 1. Copied from `game/index.html`

Copied verbatim and unedited. Each block in the demo's script is tagged with its game lines.

| Function | Lines | Function | Lines |
|---|---|---|---|
| `movingLeft` | 3607 | `unlockSfx` | 12845–12855 |
| `movingRight` | 3608 | `playCollectSfx` | 12893–12906 |
| `setChapterAmbient` | 3641–3661 | `_playCelebratoryHorn` | 12909–12927 |
| `showDialogue` | 4849–4896 | `playEatSfx` | 12983–12997 |
| `closeDialogue` | 4899–4919 | `playInspectSfx` | 13015–13028 |
| `updateDialogue` | 4926–4964 | `_initMoveWhisper` | 13035–13064 |
| `skipTypewriter` | 4967–4977 | `startMoveSfx` | 13066–13074 |
| `advanceDialogue` | 4980–5007 | `stopMoveSfx` | 13076–13082 |
| `showChoices` | 5056–5083 | `resolveSrc` | 13114–13119 |
| `selectChoice` | 5086–5092 | `playMusic` | 13121–13181 |
| `confirmChoice` | 5095–5111 | `unlockMusic` | 13183–13193 |
| `tryInspect` | 5114–5134 | `drawCollectAura` | 13438–13460 |
| `tryCollect` | 5137–5154 | `drawCollectAuras` | 13463–13477 |
| `pickupCollectible` | 5157–5223 | `drawTreatSprite` | 13481–13540 |
| `gainStrength` | 5226–5229 | `updateAndDrawTweens` | 13547–13581 |
| `updateDialogueDOM` | 5240–5243 | `renderStomachIndicator` | 13590–13700 |
| `drawObjectAura` | 7042–7084 | `renderNotebookIcon` | 13707–13735 |
| `rect` | 7231–7234 | `renderNotebookItems` | 13854–13901 |
| `px` | 7236–7239 | `showHUD` | 13992–13995 |
| `floorGlow` | 7249–7257 | `hideHUD` | 13997–14000 |
| `drawPip` | 7275–7350 | `triggerHaldjasIntro` | 15121–15134 |
| `drawPatu` | 7359–7441 | `drawHaldjas` | 15400–15428 |
| `renderPip` | 7448–7491 | `drawCh2LowerDeck` | 15661–15757 |
| `renderPatu` | 7494–7499 | `_ensureChapterCardEl` | 23692–23704 |
| `showCinematic` | 8208–8293 | `showChapterCard` | 23706–23722 |
| `startCinematicFadeOut` | 8315–8340 | `dismissChapterCard` | 23724–23733 |
| `drawMirrorCinematic` | 8838–9039 |  | |

State and constants (55): `W` 1274, `H` 1275, `ROOM_W` 1276, `FLOOR_Y` 1277, `PIP_HALF_W` 1282, `PIP_H` 1283, `PIP_SPEED` 1284, `canvas` 1304, `ctx` 1305, `tweenLayer` 1308, `tweenCtx` 1309, `stomachCanvas` 1312, `stomachCtx` 1313, `notebookIconCanvas` 1316, `notebookIconCtx` 1317, `pip` 1323–1395, `ch2State` 1531–1552, `patuState` 1555–1559, `cabinCollection` 1572–1574, `SQUAT_DURATION` 1773, `activeTweens` 1799, `treatFlash` 1802–1810, `notebook` 1816–1821, `openingSeq` 1929–1951, `dialogue` 2884–2896, `cinematic` 2915–2927, `music` 2987–2996, `sfx` 3006–3012, `moveWhisper` 3015–3020, `_sfxWasMoving` 3023, `MUSIC_TRACKS` 3026–3029, `MONSTER_TRACKS` 3030–3033, `keysHeld` 3412, `lastTimestamp` 3616, `gamePaused` 3624, `AMBIENT_PALETTE` 3631–3639, `chapterAmbient` 3640, `CHAR_BASE` 4922, `CHAR_PAUSE` 4923–4924, `C` 7132–7226, `wireShockCin` 8390, `mirrorCinState` 8800–8803, `MIRROR_HOLD_T` 8810, `MIRROR_MELT_T` 8811, `MIRROR_BLINK_1` 8812, `MIRROR_BLINK_2` 8813, `MIRROR_GHOST_END` 8815, `kitchenCin` 8818–8821, `henrikSitsDownCin` 8824–8827, `firstTasteCin` 8830–8836, `bedRevealCinState` 9048–9051, `ch2LowerDeckObjects` 15036, `lunchboxCin` 15578, `CHAPTER_CARDS` 23680–23688, `chapterCard` 23689.
Parts of larger blocks, also verbatim:

| What | Game lines |
|---|---|
| `rooms.ch2LowerDeck` room data | 15996–16005 |
| Mirror script lines, from `CINEMATIC_SCRIPTS` | 8031–8034 |
| Pip movement and room clamp, from `update()` | 3782–3804 |
| Squat timer, from `update()` | 4453–4456 |
| Treat-flash timer, from `update()` | 4461–4473 |
| Treat-flash drawing, from `render()` | 5344–5365 |
| CSS: colour tokens, canvas, grain, dialogue box, room fade, HUD, tween layer, chapter card | 25–57, 95–103, 105–137, 204–302, 382–390, 392–461, 636–688 |
| Markup: audio elements, canvas, grain, room fade, dialogue box, stomach, notebook icon, tween layer | 1123–1124, 1134, 1162, 1166, 1177–1181, 1185–1187, 1191–1193, 1196 |

The demo's own `sliceUpdate()`, `sliceRender()`, `sliceLoop()` and `sliceKeyAction()` are new code
that follows the game's `update()` (3734), `render()` (5260), `loop()` (3718) and
`handleKeyAction()` (3436), calling the copied functions in the same order.

### The one edit to a copied function

`getCameraX()` (game 5252) is copied with one added line: in render modes 2 and 3 it rounds its
result. That is recommendation 10. In mode 1 it returns exactly what the game returns.

### Stand-ins (stubs)

These keep the game's names so the copied code runs unedited, but do nothing or hold one field:
`rooms` (empty, then filled with the copied lower-deck room), `currentRoom`, `autoSave`,
`setControlsStrip`, `setRoomStrip`, `startTransition`, `heldButtonPuzzle`, `cabinState`,
`blinkBack`, and `CINEMATIC_SCRIPTS` (holds only the mirror entry).

## 2. New in the slice

| Rec. | What was added | Where in the demo |
|---|---|---|
| 1 | Henrik hand-off line, spoken over the chapter card | `startSceneA()` |
| 2 | "Notebook · 1 of 8" on the chapter card | `startSceneA()`, `#cc-count` |
| 3 | No music on the walk; only the game's Ch2 ambient noise and Pip's movement whisper | `startSceneA()`, `sliceMusicTick()` |
| 4 | Monster track starts at the Haldjas intro; T or the button swaps A and B | `sliceUpdate()`, `sliceToggleTrack()` |
| 5 | Gold-amber sparks gather and fade in the far corner once Pip passes x = 210 | `drawHaldjasGlimpse()` |
| 6 | The outline's three lost objects, each with two DRAFT lines: photograph behind the pipe (x 150), mitten between deck plates (x 290), button on the baseboard (x 500). Inspect only, as the outline says Pip cannot retrieve them | `sliceInspectables`, `drawSliceLostObjects()` |
| 7 | One treat at x 420, using the game's flash, horn and notebook tween unchanged | `sliceTreat` |
| 8 | A check that flags, on the page, any beat over 4 lines or any line over 4 rows | `sliceCheckCap()` |
| 9 | Space, Enter, click and tap all advance narration | `sliceAdvance()` |
| 10 | Camera rounded once; frame snapped to a whole multiple of 480×270 in device pixels | `getCameraX()`, `sliceResize()` |
| 11 | Ordered-dither palette snap, world-anchored, output limited to the hex tokens in `C` | `sliceDither()` |
| 12 | G or the button switches the inspect glow between amber and cool | `sliceToggleGlow()` |

All new in-game wording is in the `DRAFT_TEXT` table at the top of the script, each line tagged
`/* DRAFT */`. Button and panel labels on the demo page itself are tool labels, not game text, and
are not in that table.

**`DRAFT_TREAT` is a placeholder.** `02-game-design.md` says Ch2 has "Estonian confections" but
neither it nor doc 10 names one. The treat has no sprite of its own, so the game's generic
fallback (a small amber diamond) is what you see.

## 3. Could not be reproduced, or differs from the game

| Difference | Root cause |
|---|---|
| Text is not in the game's fonts unless they are installed on the device | The game loads Special Elite and Cormorant Garamond from Google Fonts (line 23). The demo may make no external requests, so the import is not copied. |
| Music is silent if the HTML file is opened on its own (for example sent to a phone by AirDrop) | The game keeps music as separate MP3 files in `game/assets/audio/`. The demo reads them from there. It needs the repo folder beside it, or the hosted copy. A note appears on the page when the files are missing. |
| The game's two-line Ch2 opening narration is left out | The plan calls for a wordless walk. The line also describes echo-mice that `drawCh2LowerDeck()` never draws. |
| The pan is drawn but cannot be inspected; the slice stops when Pip reaches it | Out of scope (the Haldjas puzzle). Also `ch2PanObject` (15041) has no `sparkleY`, so `drawObjectAura()` would throw on every frame once the pan becomes inspectable. This is one of the plan's hard stops. |
| Pätu appears beside the Haldjas | Pätu is drawn by the copied `drawCh2LowerDeck()` and named in the copied intro lines. No new Pätu work was done. |
| No scenery behind the portholes | The room sets `portholeScene: null` and paints solid dark portholes, so `drawSceneryBackground()` would be invisible. Not copied. |
| No bottom hint strip, no float, no notebook screen, no pause menu | Not under test. Tab opens the recommendations panel instead of the notebook. |
| Scene B is silent | In the game the Ch1 polka plays under the mirror. Not needed to judge render modes. |
| Scene B stops after the fade-out | The panic glide that follows the cinematic in the game is gameplay, not part of the cinematic. |
| The dither does not touch the flying treat | The game draws that on a separate canvas (`#tween-layer`). |
| The vignette is centred on the window, not on the frame | The game's `#grain` CSS is sized in viewport units and the demo's frame is not full-window. |
| The chapter card waits for you instead of closing after 6 s | It now carries a line to read, so the demo cancels the game's auto-advance timer. |

## 4. Found while building

1. **The flying treat misses the notebook in the game.** `#tween-layer` (CSS line 456) has no
   width or height, so the canvas stays 480×270 CSS pixels in the top-left corner whenever the
   game is shown larger than 480 px wide. The demo adds a two-line fix so recommendation 7 can be
   judged. Filed as a bug.
2. **The lower deck is barer than its spec.** Doc 10 (line 120) and the Ch2 outline
   (`chapter-specs/ch02-tallinn-outline.md`, lines 35 and 45) describe deep crimson carpet,
   sea-blue light through the portholes, echo-mice and small lost objects.
   `drawCh2LowerDeck()` draws a steel-blue wall, a pipe, dark portholes and five candles.
   Filed as design drift.
3. **The sprint spec gives the outline's path as a design doc.** It lives at
   `chapter-specs/ch02-tallinn-outline.md`, and the build audit at
   `design-docs/audits/ch2-build-audit.md`. Read from there.
4. **The game's Ch2 ambient is labelled "Käsmu coastal wind"** (3632), and the game starts it on
   the lower deck. There is no ship ambient. The demo uses it as it is.
5. **Issue numbers collide.** This sprint's issue is #142, but older commits already cite #142,
   #143 and #144, which were never opened as issues. GitHub now links those commits here.

## 5. How two rules were read

- **Four-line cap.** Read both ways and both are enforced: no beat holds more than four lines
  (the longest in the slice is the copied Haldjas intro, exactly four), and no single line may
  wrap past four rows of the dialogue box.
- **Inspect glow.** Amber is the default because it is locked canon. Cool is the plan's proposal.
  The game already supports both through `coolAura` (7057); the toggle only flips that flag.

## 6. Checked, and not checked

Checked: the script parses (macOS JavaScript shell, syntax only); every game name the copied code
uses is defined in the demo; no identifier in the script is undeclared; every element id the
script asks for exists, except two notebook-screen ids on a path the demo cannot reach; no
external URL appears in the file; `git diff --stat game/index.html` is empty.

Not checked: anything that needs a screen or a speaker. That is the whole test checklist, and it
is Julia's to run.
