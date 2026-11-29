# Design Spec — Shared Art Source & Gallery Structure

This is the design reference for the shared-art-source goal. It defines what the galleries
contain, what the shared module must hold, and the rules that keep the gallery the single
source of truth. It is NOT a sprint; sprints reference it.

## Folder structure (target)
```
art/
  galleries/
    art-source.js          ← THE single source of truth (all C constants + all draw functions)
    character-gallery.html ← renders characters FROM art-source.js
    environment-gallery.html ← renders furniture/decor/scenery FROM art-source.js
```
One-off pages stay OUT of art/galleries/ and are NOT sources: `patu-animation-test.html`,
`pip-eating-lefse.html`, `pip-patu-register-a.html`, `scale-reference.html`.

## What art-source.js must contain (the complete inventory)
The shared module is the home for EVERY drawable. Cross-reference
`design-docs/art-asset-master-list.md` for the canonical `CH#-TYPE-##` IDs. Confirmed current
contents to migrate:

**Primitives / helpers (from character-gallery.html):**
`rect`, `px`, `floorGlow`, `drawMouth`, `drawHumanEye`, `drawGlowingEye`.

**Unified color constants:** ONE `C` object merged from both galleries' `C` blocks, with any
divergent values reconciled (document each reconciliation).

**Characters (from character-gallery.html — 20 draw functions):**
`drawPip` (ghost), `drawHumanPip`, `drawBabcia`, `drawDziadek`, `drawHenrik`, `drawErik`,
`drawDoctor`, `drawJanitor`, `drawPassenger`, `drawPatu`, `drawPocong`, `drawPocongMist`,
`drawEchoSpider`, plus helper/cell drawers present there.

**Environment / furniture / decor / scenery (from environment-gallery.html — Cell convention):**
`drawCabin`, `drawCabinMirrorCell`, `drawBedBodyLumpCell`, `drawBedsideLampCell`,
`drawGrandparentsCell`, `drawGPWindowCell`, `drawHallwayCell`, `drawBulletinBoardCell`,
`drawDarkCorridorCell`, `drawBrokenSconceCell`, `drawSconcesPairCell`, `drawCandleCell`,
`drawJanitorCartCell`, `drawTrolleyCell`, `drawPortholeCell`, `drawKitchenCell`,
`drawHenrikStoolCell`, `drawObsDeckCell`, `drawTelescopeCell`, `drawAuroraViewportCell`,
`drawBergenBgCell`, `drawSuitcaseCell`, `drawWallDecorCell`, `drawCrayonDrawingCell`,
`drawPhotoPipCell`, and the Norwegian-treat sprites (`drawBamsemums`, `drawKvikkLunsjCell`,
`drawSkillingsbollerCell`, `drawSmorbukkCell`, `drawGravlaksPlateCell`, `drawKvikkLunsjCell`,
etc.), plus `drawAssetPlaceholder`.

(This list reflects what exists in the galleries TODAY. Future chapters' assets get added to
art-source.js as they are designed — the module grows to hold all 8 chapters.)

## The coordinate-reconciliation problem (solve in G-S1)
Three conventions exist today and must be unified:
- Character gallery: `draw___(ctx, cx, floor, t, speaking)`, internal `translate(cx - 8*scale,
  floor - 24*scale - bob)` + `scale(1.6)`. Origin bottom-center, 1.6× scale.
- Environment gallery: `draw___Cell(...)` grid/cell convention.
- Game: `draw___(screenX, groundY, camX, now)` screen-space, camera-relative.

**Resolution principle:** the shared draw functions should take a normalized signature that
both contexts can satisfy — pass an explicit `ctx`, a world/screen anchor, and a time value;
let the CALLER handle camera offset (game) vs. fixed position (gallery). The function draws in
its own local space; the caller positions it. G-S1 proves exactly one mapping that works for
both gallery and game, and every later sprint follows that proven pattern. Do NOT invent a new
pattern per asset.

## Source-of-truth rules (write into 05-tech-architecture.md)
1. `art/galleries/art-source.js` is the ONLY definition of any draw function or color constant.
2. `game/index.html` MUST NOT contain its own copy of any migrated draw function. After an
   asset is migrated, its in-game duplicate is deleted.
3. The gallery pages and the game both obtain art via the assembly script that includes
   art-source.js. Changing art-source.js changes both.
4. The deployed `index.html` remains self-contained and dependency-free (the assembly inlines
   art-source.js; no runtime import, no external fetch).
5. Any new art is designed in art-source.js + shown in a gallery page FIRST, then appears in
   the game via assembly — preserving gallery-first approval.

## Assembly script requirements
- Plain Node, ZERO dependencies, no download. It reads `art-source.js` + the game's
  source template and writes the deployed `game/index.html` with art-source.js inlined.
- One command to run (document it). Idempotent. Fails loudly if a referenced function is
  missing.
- The game's hand-authored logic (state machine, dialogue, rooms) stays in a game source file;
  ONLY the art layer comes from art-source.js. Decide and document the split clearly so future
  edits know which file to touch.

## Out of scope for the whole goal
- No framework, no bundler beyond the trivial plain-Node assembler.
- No gameplay/logic changes — this is an ART-PLUMBING migration only.
- No new art content (migrate what exists; new chapters' art comes later).
