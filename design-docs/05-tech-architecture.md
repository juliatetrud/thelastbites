> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. The rebuilt game's engine is described in `game/REBUILD-PROGRESS.md` ("Engine notes"). Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# Tech Architecture

How the prototype is built and how to extend it.

---

## Core Stack

- **Single HTML file** containing CSS, JS, and HTML
- **Vanilla JavaScript.** No frameworks, no dependencies (other than two Google Fonts).
- **Lightweight Node assembler (`build.js`).** A zero-dependency Node script inlines `art/galleries/art-source.js` into `game/index.html`, replacing the `/* @@ART-SOURCE-START@@ */` … `/* @@ART-SOURCE-END@@ */` marker block. Run `node build.js` from the project root after editing `art-source.js`. No npm, no package.json — uses only Node's built-in `fs` module.
- **HTML5 Canvas** for rendering.
- **Internal resolution: 480×270 pixels,** scaled up to fit the viewport with `image-rendering: pixelated` for crisp pixel art. *(Bumped from 320×180 in Sprint 01 — see `06-roadmap-and-open-questions.md` §Decisions Log 2026-05-07.)*
- **No external libraries** at the moment. If we need them later (e.g., a sound library), they should be CDN-loaded so the project stays single-file.

This stack was chosen because:
- It's trivially embeddable on any website (drop the HTML in an iframe or paste it into a page).
- The assembler (`node build.js`) is the only build step — zero dependencies, runs anywhere Node is installed. The deployed `game/index.html` remains self-contained (art-source.js content is inlined, not fetched at runtime).
- It's easy for Claude Code to extend.
- It works on mobile and desktop with the same code.

---

## File Structure (current)

The whole game is in one file: `game/index.html`. The prototype (`prototype/three-doors-demo.html`) is reference only — do not edit it.

**Current art structure (Sprint G-S1+):**

```
art/
└── galleries/
    ├── art-source.js          # shared canonical draw functions (source of truth)
    ├── character-gallery.html # character reference gallery (loads art-source.js)
    └── environment-gallery.html # environment/prop reference gallery
```

`build.js` (project root) inlines `art-source.js` into `game/index.html`. One-off reference pages (`scale-reference.html`, demos, etc.) stay in their original locations.

When the project grows, the recommended full structure is:

```
last-bites/
├── index.html             # main entry point
├── build.js               # art-source assembler (node build.js)
├── css/
│   └── style.css          # extracted styles
├── js/
│   ├── main.js            # game loop, input handling
│   ├── dialogue.js        # dialogue system
│   ├── cinematics.js      # cinematic registry and renderers
│   ├── rooms/
│   │   ├── cabin646.js
│   │   ├── hallway.js
│   │   ├── grandparents.js
│   │   ├── radio-room.js
│   │   ├── stairwell.js
│   │   └── kitchen.js
│   ├── pip.js             # player sprite and abilities
│   ├── inspect.js         # inspection logic
│   ├── journal.js         # journal system (including paired-memory inventory from Ch5+)
│   └── save.js            # localStorage save/load
├── art/
│   ├── galleries/
│   │   ├── art-source.js          # shared canonical draw functions
│   │   ├── character-gallery.html
│   │   └── environment-gallery.html
│   ├── cinematics/
│   │   ├── wakeup.png
│   │   ├── mirror.png
│   │   ├── grandparents.png
│   │   ├── kitchen.png
│   │   ├── henrik-sits.png
│   │   ├── first-taste-gravlaks.png   # 6a
│   │   ├── first-taste-lefse.png      # 6b
│   │   ├── dock.png
│   │   └── henriks-offer.png
│   ├── rooms/
│   │   └── ... background images
│   └── sprites/
│       ├── pip.png
│       └── ... NPCs
└── design-docs/
    ├── README.md
    ├── 01-story-bible.md
    ├── 02-game-design.md
    ├── 03-art-and-aesthetic.md
    ├── 04-chapter-01-cabin-646.md
    ├── 05-tech-architecture.md
    └── 06-roadmap-and-open-questions.md
```

For embedding on a recipe site, the final build can still concatenate to a single file if needed.

---

## The Prototype's Key Systems

### Display Pipeline
- One `<canvas>` for room/gameplay rendering
- One overlaid `<canvas>` for cinematic mode
- HTML overlays for dialogue, hints, controls, title screen
- CSS handles letterboxing/aspect-ratio (`16:9`)
- A film-grain CSS overlay sits on top of everything

### Scaling strategy and what we deliberately do not do

**Letterbox-only, capped at 3× internal resolution.** The `#game` element is sized by CSS to the largest 16:9 box that fits inside the viewport, with a hard cap at 1440×810 (3× internal resolution of 480×270). It never scales beyond that. On smaller displays the aspect-ratio math wins; on larger displays the cap wins.

**No DPR scaling.** We do not multiply by `devicePixelRatio`. The canvas renders at 480×270 physical pixels regardless of display DPI. Chunky pixels are the aesthetic; sub-pixel softening would fight it.

**`image-rendering: pixelated`.** CSS ensures the pixel art scales with hard edges, no interpolation. Firefox requires `crisp-edges` as an alias.

**Decorative padding-fx surround.** Whenever padding is visible — fullscreen on a display larger than 1440×810, or windowed at an off-aspect-ratio size — a `#padding-fx` layer renders behind `#game` with: extended film grain matching the game's grain pattern (same SVG noise, same opacity, same `grain-shift` animation), ~40 cold-white twinkling stars at fixed positions, and ~20 warm-amber drifting fireflies with occasional glow pulses. This is the project's standard surround treatment for all padding states. Stars sit at fixed positions and twinkle; fireflies drift via compounded sine motion and pulse occasionally. Fireflies are softly culled when they drift over the game area.

**Unified viewport vignette.** The vignette darkens the outer edges of the *full viewport*, not just the game area, so the boundary between game and padding reads as one continuous darkening rather than a hard seam. Both `#grain` (inside `#game`) and `#padding-fx` use the same radial-gradient: `ellipse 100vw 100vh` centered at the viewport center, `transparent 30%` to `rgba(0,0,0,0.85) 100%`. Because the gradient is identical on both sides of the game/padding boundary, no seam is visible.

**F-key fullscreen toggle.** Pressing F calls `#game-wrap.requestFullscreen()`. Pressing F again or Escape exits fullscreen. The fullscreen hint in the controls strip updates accordingly. The hint is omitted during dialogue and cinematics to avoid cluttering context-specific keys. M key toggles music at any time (undocumented quality-of-life shortcut). The music toggle button lives inside `#game-wrap` so it remains visible in fullscreen.

### Game Loop
Standard `requestAnimationFrame` loop. Each frame:
1. Calculate `dt` since last frame
2. If player can move and no dialogue is active, apply input to Pip's position
3. Update bobbing animation
4. Update dialogue typing animation
5. Draw the room (or cinematic if active)
6. Draw Pip
7. Draw foreground shadow gradient

### Input
- `keydown` and `keyup` listeners track held keys for movement
- `keydown` for one-shot actions (inspect, advance dialogue)
- Supports arrows, WASD, and click-to-advance

### Dialogue System
- Lines are queued in an array
- Each line has `{ speaker, text }`
- Typewriter effect (~28ms per character)
- Press space to skip typing or advance to next line
- Optional `onEnd` callback runs when queue empties

### Cinematic System
- Triggered by `showCinematic(name, lines, onEnd)`
- Fades in a separate canvas overlay
- Calls a draw function for the named cinematic (procedural placeholder, will be replaced with image draw calls)
- Plays the dialogue queue
- Fades out and returns control

### Inspection System
- Each room has an array of objects: `{ id, x, lines, triggerCinematic, inspected }`
- When Pip is within 18 pixels of an object's x position, a sparkle is drawn and inspection is enabled
- Pressing up triggers either dialogue or a cinematic based on the object's properties

### Sprite Rig (Pip and all characters)
Character sprites are rendered as a **stack of independent layers**, drawn back to front in the same `requestAnimationFrame` pass. Each layer is its own draw call (procedurally drawn for placeholders, switched to image draws when art is commissioned).

Pip's rig has three layers:
- **Body** — silhouette, hair, apron, glow. Driven by movement state (idle bob, walk frame, float pose).
- **Eyes** — two eye-dots. Driven by an eye-state object: `{ openness, scaleX, scaleY, offsetX, offsetY }`. Enables blinks, widening, side-glances, and held-stare moments.
- **Mouth** — small mouth-shape. Driven by a mouth-state object: `{ shape, openness, offsetX, offsetY }`. Enables small smiles, gasps, neutral, etc. Used sparingly — most of the time the mouth is a single neutral pixel.

Each layer maintains its own animation timeline. Blinks happen on a randomized 3–6 second cadence by default; specific story beats override (the mirror cinematic should freeze the blink, taste-memory should hold the eyes wide, etc.).

**Direction (facing).** Sprites face the direction of movement. Flip is performed at draw time:

```javascript
ctx.save();
if (pip.facing === 'left') {
  ctx.translate(pip.x + spriteWidth, pip.y);
  ctx.scale(-1, 1);
} else {
  ctx.translate(pip.x, pip.y);
}
drawPipBody();
drawPipEyes();
drawPipMouth();
ctx.restore();
```

No separate left/right sprite art needed. This rule applies to every character whose silhouette has no asymmetric tells.

**Why this matters.** Most of the game's emotional bandwidth from sprites lives in the eyes and the mouth — Pip widening his eyes at the mirror, his small smile when tasting Henrik's gravlaks, his eyes filling with the held-still grief on the dock. Treating those layers as independent rigs gives every future cinematic and gameplay beat the room to do that work without a new sprite commission. Same pattern extends to NPCs (Henrik's weary patience in the eyes, Babcia's grief in the mouth).

---

## Shared-Source Pipeline (Sprint G-S1+)

Character art functions live in `art/galleries/art-source.js` as the canonical source of truth. The gallery HTML files load this file via `<script src="art-source.js">` for live preview. The game gets it inlined by `build.js`.

### Coordinate convention

All draw functions in `art-source.js` use **local space**:

- `(0, 0)` = horizontal centre of the sprite at its foot/floor anchor
- Functions take `(ctx, t, speaking)` — no position parameters
- Bob is applied internally by the draw function

The **caller** positions the character:

```javascript
ctx.save();
ctx.translate(anchorX, anchorY);     // screen or world position
ctx.scale(-1, 1);                    // optional: facing left
ctx.scale(1, scaleY);               // optional: squat, etc.
drawCharacter(ctx, t, speaking);
ctx.restore();
```

The **game** wraps each art-source function in a thin `renderX()` wrapper that handles game-specific state (camera offset, facing direction, squat) before calling the art-source function.

The **gallery** wraps each call after drawing the cell background.

### Source-of-truth rules

- **Edit art in `art-source.js`, not in `game/index.html`.** The inlined block in the game is generated output; it is overwritten by every `node build.js` run.
- **After any `art-source.js` change, run `node build.js`** before browser-testing the game.
- **Gallery functions that are not yet migrated** (drawHenrik, drawBabcia, etc.) continue to work unchanged — they use the shared `C`, `rect`, `px`, `floorGlow` primitives provided by `art-source.js`.
- **Migration happens per-sprint**: one asset migrates per sprint (sprint G-S1 = drawPip). Future sprints migrate other assets.

### Build process

```
node build.js           # inlines art-source.js into game/index.html
node --check /tmp/extracted.js   # optional syntax check
```

`build.js` validates that `drawPip` and `const C` are present in `art-source.js` before writing. It fails loudly rather than silently producing a broken game file.

---

## How to Add a New Room

When adding (e.g.) the hallway:

1. **Define the room data:**
   ```javascript
   const hallwayObjects = [
     { id: 'bulletin', x: 30, lines: [...] },     // Mnemosyne reinforcement
     { id: 'luggage', x: 60, lines: [...] },
     { id: 'sconce', x: 140, lines: [...] },
     { id: 'grandparents-door', x: 240, triggerCinematic: 'grandparents' },
   ];
   ```

2. **Write the room's draw function:** `drawHallway(now)` — draws the background, walls, lighting, props.

3. **Add a room manager** that switches between rooms based on Pip's position (when he reaches the right edge of the cabin, swap to the hallway).

4. **Add the cinematic** (if any) to the cinematic registry.

5. **Update the journal** when story beats are completed.

The existing prototype's structure makes each of these straightforward.

---

## How to Add a Cinematic

1. Define a draw function: `drawGrandparentsCinematic()` that draws the static scene to `cineCtx`.
2. Add it to `drawCinematic(name)`'s switch statement.
3. Trigger it from a story beat: `showCinematic('grandparents', [...lines], onEnd)`.
4. Later, when commissioned art arrives:
   ```javascript
   const grandparentsImg = new Image();
   grandparentsImg.src = 'art/cinematics/grandparents.png';
   function drawGrandparentsCinematic() {
     cineCtx.drawImage(grandparentsImg, 0, 0, W, H);
   }
   ```

---

## How to Add an Ability

1. Add the ability to Pip's state object:
   ```javascript
   pip.abilities = {
     walkThroughWalls: false,
     radio: false,
     electricity: false,
     tasteMemory: false,
     possessSmallObjects: false,
     memoryGifting: false,    // earned Ch5 from Iris
     hearTheSea: false,
     beSeenByGrieving: false,
     crossWater: false
   };
   ```
2. Trigger the ability unlock at the right story beat:
   ```javascript
   pip.abilities.walkThroughWalls = true;
   updateJournal('I can pass through wood. Not metal — that still feels solid.');
   ```
3. Use the ability as a puzzle gate:
   ```javascript
   if (puzzle === 'sconce' && pip.abilities.electricity) { ... }
   ```

---

## Saving and Loading

**Shipped Sprint 17. This section reflects the implementation as of 2026-05-17.**

Single auto-save slot in `localStorage` under the key `tlb-save-v2`. The doc's earlier `lastbites-save` and `tlb-save-v1` keys are superseded (the beat-order correction of 2026-05-18 bumped the schema v1 → v2).

### Key and schema

```javascript
const SAVE_KEY     = 'tlb-save-v2';
const SAVE_VERSION = 2;

// Save shape (v2 — the illustrative subset below predates the full GOAL-1 chapter fields;
// see buildSaveObject() in game/index.html for the current complete shape)
{
  version:         2,
  savedAt:         "<ISO timestamp>",
  currentRoom:     "hallway" | "cabin" | "grandparents",
  pip: {
    x:             <number>,
    facing:        "left" | "right",
    stomachValue:  <number 0–100>,
    floatUnlocked: <boolean>,
  },
  cabinState:      { bedRevealed, beatStage, mirrorRevealed, doctorSeen },
  chapterState:    { openingPlayed },
  cinematicPlayed: [<array of cinematic name strings>],
  passenger:       { thoughtBeatFired: <boolean> },
  notebookItems:   [{ id, name, annotation, kind, sprite }],
}
```

Paired-memory inventory and port history (Ch5+) are not yet persisted — fields will be added in a future sprint.

### Version-mismatch behavior (R02, #24)

`loadSave()` compares the stored `version` to `SAVE_VERSION`. On a mismatch (an older-schema
save, e.g. a `v1` save, or any future bump) it **starts fresh** — the older save is not
migrated, because the 2026-05-18 cabin/grandparents spatial reordering would leave a saved
`pip.x` in an inconsistent position. As of R02 this is no longer silent: `loadSave()` sets
`saveWasDropped = true`, and the title screen shows a one-line notice ("*Your voyage was from
an earlier version — starting anew.*") so a returning player understands why their progress
reset. The `tlb-save-v2` key itself is stable.

As of **R15 (save + persistence hardening)**, `applySave()` is defensive against
*well-formed-JSON-but-wrong-shape* saves — the class `loadSave()`'s parse/version guards do
not catch. Guard variables at the top (`data||{}`, `data.pip||{}`, `data.passenger||{}`,
`Array.isArray(data.notebookItems)?…:[]`) let any missing key fall back to a live schema
default instead of throwing mid-restore, and the whole body is wrapped in a try/catch backstop:
any unforeseen malformed save logs a warning, calls `clearSave()`, sets `saveWasDropped`, and
starts fresh rather than crashing on load. This makes future additive schema changes safe —
new `chNState` fields absent from an old save simply take their defaults; only genuinely
incompatible bumps (a `SAVE_VERSION` change) hit the hard-drop path. Real-time puzzle state
(R12 candle/douse, R13 trace) is intentionally **transient** — not in `buildSaveObject()`, so a
reload restarts an in-progress puzzle from its chapter entry rather than persisting a partial.

### Save-at-exit principle

Saves fire at the **end** of a beat, never at the start. A returning player never re-watches content they have already seen. Specifically, `autoSave()` is called from:

1. `startTransition()` — after the fade-in completes and `transition.active` is cleared
2. `startCinematicFadeOut()` — inside the 600ms callback, after `onEnd()` fires
3. `pickupCollectible()` — inside the tween `onComplete`, after the notebook pulse
4. Opening narration `onEnd` callback — after `showHUD()`
5. Blink-back `narrating` phase completion — after `setRoomStrip()`

### Schema version handling

On load, if `data.version !== SAVE_VERSION`, a console warning is logged and the save is treated as non-existent. The orphan data remains in localStorage (for potential future migration). JSON parse failures are caught and treated the same way.

### Incognito / storage disabled

All `localStorage` calls are wrapped in `try/catch`. If storage is unavailable, `autoSave()` silently no-ops and `loadSave()` returns `null`. Game plays normally without persistence.

### Title screen integration

- `initGate()` calls `loadSave()`. A valid save → `titleState.savedGame` is set and the gate auto-dismisses.
- `initTitleScreen()` reads `titleState.savedGame` to switch the menu between 2-item (Play/About) and 3-item (Continue/About/Start over) layouts.
- `startContinueToGameplay()` calls `applySave()` then fades into gameplay at the saved room.
- `Start over` calls `clearSave()` and `startTitleToGameplay()` immediately, no confirmation prompt.

### Pause menu Save and quit

Fourth pause item. Calls `autoSave()` then `window.location.reload()`. Disabled (faint, `pointer-events:none`) when `cinematic.active`, `transition.active`, or `openingSeq.state !== 'complete'` — prevents mid-beat saves that would violate the save-at-exit principle.

---

## Parallax Scenery Engine (Sprint 42)

*(Shipped Sprint 42. The single most-reused visual system in the game — every chapter's windows use it.)*

### Overview

The parallax scenery engine renders ship exterior scenery through every room's windows and portholes. All windows in a room reveal the **same unified scenery state** — the world outside is consistent, not a per-porthole mini-scene.

### Architecture

**`shipTravel` state object** (global, driven by game clock):
- `chapter`: which `SCENERY_SETS` entry to use (e.g. `'ch1-bergen'`)
- `progress`: 0.0–1.0 scroll position within the current state
- `stateIdx`: which state in the set's `states` array is active
- `speed`: progress units per second (slow ambient drift; ~62s per state at default 0.016)

`updateShipTravel(dt)` is called each frame to advance `progress` and transition between states when `progress` reaches 1.0.

**`SCENERY_SETS` registry** (per-chapter swappable data, no engine changes needed):
```javascript
SCENERY_SETS['ch1-bergen'] = {
  states: [
    { id: 'harbor',     label: 'Bergen harbor — at anchor'       },
    { id: 'open-water', label: 'Open water — Mnemosyne underway' },
  ],
  layers: [
    { kind: 'sky-base',         parallaxFactor: 0    },  // static deep sky
    { kind: 'aurora-ch1',       parallaxFactor: 0    },  // faint aurora (static)
    { kind: 'stars-ch1',        parallaxFactor: 0.04 },  // very slow star drift
    { kind: 'fjord-silhouette', parallaxFactor: 0.06 },  // distant mountains, slowest
    { kind: 'midground-bergen', parallaxFactor: 0.16 },  // houses, docks
    { kind: 'water-ch1',        parallaxFactor: 0.32 },  // foreground water, fastest
  ],
};
```

Layers are ordered back-to-front. `parallaxFactor` scales the effective horizontal scroll per W-of-progress. Factor 0 = static; factor 1 = shifts a full canvas width per state.

**Adding a new chapter** = define a new `SCENERY_SETS` entry. No engine code changes.

### Render order (each frame, room mode)

1. `drawSceneryBackground(now)` — renders the full scenery stack to the full canvas (480×270). Room walls will cover most of this; windows will reveal it.
2. `rooms[currentRoom].draw(camX, now)` — draws room interior over the scenery background.
3. For each porthole: `drawSceneryInPorthole(x, y, r, now)` — clips to the circular brass porthole and re-renders the scenery stack inside.
4. For each rectangular window: `drawSceneryInWindow(x, y, w, h, now)` — clips to the rect and re-renders.
5. Porthole brass frames and window frames draw after the clip, on top.
6. Props, Pip, collect auras, etc. draw above everything.

### Window reveal: "cutouts in the wall"

Windows are not independent mini-scenes. They are **cutouts that reveal the same background world**. The scenery renders full-canvas first; the room walls paint over it; porthole/window clip calls re-draw the scenery inside each glass shape. All windows show the same parallax state simultaneously.

### Aurora integration

The Ch1 faint aurora (originally Sprint 35's `aurora-faint` per-porthole layer) is now the `aurora-ch1` layer in the scenery stack. All windows receive it automatically via `_drawSceneryStack`. The `AURORA_GREEN_BASE` / `AURORA_VIOLET_BASE` constants are still used. The observation deck's full aurora (`drawAuroraCurtain`) is a separate dedicated system and is not part of `SCENERY_SETS`.

### State sequencing

Scenery sets define ordered states the ship travels through. `updateShipTravel(dt)` advances `stateIdx` when `progress >= 1.0`. Per-layer rendering can condition on `stateIdx` and `progress` (e.g., the `midground-bergen` layer fades out as the ship leaves harbor). Future port-departure beats will hook into this by adjusting `shipTravel.speed` or triggering a state advance at a story beat.

### Key functions

| Function | Purpose |
|---|---|
| `updateShipTravel(dt)` | Advance progress; transition states |
| `drawSceneryBackground(now)` | Full-canvas back-of-frame draw |
| `_drawSceneryStack(now, cx, cy, cw, ch)` | Draw all layers into a rect (clip set by caller) |
| `_drawSceneryLayer(kind, factor, now, cx, cy, cw, ch)` | Draw one layer inside a rect |
| `drawSceneryInPorthole(x, y, r, now)` | Circular porthole with brass frame + scenery |
| `drawSceneryInWindow(x, y, w, h, now)` | Rectangular window + scenery (frame by caller) |

---

## Performance Notes

- Internal canvas resolution is 320×180 — extremely cheap to render.
- No physics, no complex collision — just position checks.
- Procedural drawing in the prototype is fine, but when you replace with images, drawing is even faster (`drawImage` is GPU-accelerated).
- Animations use `requestAnimationFrame` which throttles to display refresh rate.
- This game can run on a potato. Mobile, low-end laptops, anything.

---

## Embedding on the Recipe Site

When ready to ship:
- The simplest option: an `<iframe src="game/index.html">` on a dedicated page of the recipe site.
- The slightly fancier option: a popup modal that loads the game.
- The most integrated option: build the game directly into the site's pages, sharing the same nav so the journal can deep-link to recipe pages.

Recommend starting with the iframe option for simplicity, then upgrading once the integration with the recipe pages becomes important.

---

## Recipe Site Integration

The journal-to-recipe link is the project's commercial heart. Two integration approaches:

### Approach A: localStorage shared
Game and recipe site live on the same domain. Game writes to localStorage when a recipe is unlocked. Recipe site reads localStorage to show "unlocked" state and allow access.

### Approach B: URL-based unlock
Game completes a chapter → opens a unique URL on the recipe site (e.g., `/recipes/lefse-and-gravlaks?unlocked=ch1abc`). Recipe site validates the unlock token. This works even if the game is on a different domain.

Approach A is simpler. Approach B is more secure but requires backend logic.

For a fun project that doesn't need to actually gate content, **just unlocking the journal entry in-game and letting players visit the recipes whenever they want** is also totally fine. The "unlock" is a narrative reward, not a paywall.
