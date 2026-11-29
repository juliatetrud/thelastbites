# Sprint C: Chapter 1 — Gallery Art Pass

## Goal
Design every undrawn Chapter 1 asset (characters, rooms, backgrounds, props) as a real, reviewable cell in the galleries, and confirm every already-designed Ch1 asset matches its canon — so the Ch1 section of both galleries is fully drawn and Julia-approved before any of it ports into the game.

## Definition of done
- Every Ch1 `CHAR` cell in `character-gallery.html` is `designed: true` with a real draw function, OR explicitly confirmed already-designed-and-correct (no regressions to existing designed characters).
- Every Ch1 `ROOM`, `BG`, and `PROP` cell in `environment-gallery.html` is `designed: true` with a real draw function rendering a reviewable representation of that asset.
- All Ch1 art follows the locked craft doctrine: `ctx.fillRect` pixel art, the locked palette, value-step + soft-contour shading (no black feature outlines), single-warm-light-per-scene for interiors. Characters derive from canon (see Context) — never from prose alone.
- Each cell still shows its `CH#-TYPE-##` ID (from Sprint B scaffold) — IDs unchanged.
- No `game/index.html` changes. This is gallery-only. (Porting is Sprint D.)
- Sprint History row + Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md`.

## Context from design docs

### What's already designed (confirm, don't redraw)
Per the project history, many Ch1 characters already have approved gallery draw functions: **Pip, Pätu, Henrik, Babcia, Dziadek, the Janitor, the Passenger, the Doctor, Erik**, and the **echo-spider**. For these, the task is **verification, not redrawing**: confirm each renders correctly and matches its locked canon (color signatures, silhouette tells, the doc-12 face/silhouette rules). Do not modify a designed character's draw function unless it visibly diverges from canon — and if it does, flag it to Julia before changing it rather than silently editing.

### The gallery is ground truth (hard rule)
Character appearance derives from the `character-gallery.html` draw functions and the canon docs (`08-character-reference-sheets.md`, `12-character-pixel-anatomy.md`), **never from prose descriptions alone**. Prose causes drift. Any new character cell must be built from the canonical draw conventions, not invented from the outline's text.

### Locked Ch1 canon (from story bible / 08 / 12)
- **Pip:** bald ghost-boy, no hair/apron in ghost form; muted sea-green human iris (melts away to dark eye-dots in ghost form); eyes/blush/mouth constant across forms. Ghost-Pip is a silhouette (round bald head + three-wave tail, cool-white `#f0f8ff`, cool halo `#a8c0ff`), not a white face.
- **Pätu:** gray tabby, yellow eyes.
- **Color signatures (locked):** Henrik amber-cream; Babcia kerchief-red; Dziadek wool deep-blue with quilted patches; Erik warm-amber translucent + blond (Decision B); echo-spider warm-amber translucent.
- **Tone:** spooky lives in the world and monsters; human characters warm with small spooky ambient accents (Aesthetic Rule 11). Gentle, never cruel.

### Ch1 rooms (six) and their craft references
Cabin 646, the hallway, the grandparents' cabin, the dark corridor/stairwell, the kitchen, the observation deck. Room-level detail lives in the Ch1 room docs (`cabin-646.md`, `hallway.md`, `dark-corridor.md`, `grandparents-cabin.md`, `kitchen.md`, `observation-deck.md`) and the master list's Ch1 PROP entries. Environment craft doctrine is in `11-pixel-craft-and-elaboration.md` (clusters, dithering, selective AA, noise texture, single warm light, rim light) and the mirror-craft demo is the reference implementation for that doctrine.

### Resolved design questions for Ch1
Chapter 1 has **no** unresolved design-question OQs blocking it — its cast and rooms are specified. (The taste-memory-character and Shadow-phase OQs are Ch4–Ch8 concerns.) Proceed without gating on decisions. If you hit an asset whose treatment genuinely isn't specified anywhere, flag it rather than inventing.

## Implementation notes
- Work in `character-gallery.html` (characters) and `environment-gallery.html` (rooms/backgrounds/props). Flip each Ch1 cell from `designed: false` to `designed: true` and add its draw function, following the existing designed-cell pattern in each file.
- For environment cells, render at the gallery's scene-cell scale (the landscape cells Sprint B established), using the doc-11 primitives where they apply. A room cell should read as that room's layout/look — not a finished playable room, but a clear design Julia can approve or correct.
- Where a Ch1 asset already exists as a draw function *in the game* (`game/index.html`) but not in the gallery, port the *design* into the gallery cell (do not import game code wholesale; reproduce the design in the gallery's cell context). The game stays untouched.
- Batch the work so Julia can review the whole Ch1 section at once. Group your report by CHAR / ROOM / BG / PROP.

## Files to create or modify
- **Modify:** `character-gallery.html` — Ch1 character cells
- **Modify:** `environment-gallery.html` — Ch1 room/background/prop cells
- **Modify:** `design-docs/06-roadmap-and-open-questions.md` — Sprint History + Decisions Log
- **Touch nothing else.** No `game/index.html`.

## Out of scope
- Any chapter other than Ch1.
- Porting anything into `game/index.html` (that's Sprint D).
- Building playable rooms or game logic.
- Redrawing already-approved characters that match canon (verify only; flag divergence).
- Resolving Ch4–Ch8 design-question OQs.

## Test checklist
- [ ] Every Ch1 CHAR cell is designed and renders without console errors; already-designed ones unchanged (or divergence flagged, not silently edited).
- [ ] Every Ch1 ROOM/BG/PROP cell is designed and renders a reviewable representation.
- [ ] All Ch1 art uses `ctx.fillRect`, locked palette, value-step shading (no black outlines), single warm light for interiors.
- [ ] Ghost-Pip reads as the canonical silhouette; human-Pip iris is sea-green; eyes/blush/mouth constant across forms.
- [ ] IDs still shown on every cell; no ID changes.
- [ ] Both galleries open cleanly; no regressions to non-Ch1 cells.
- [ ] No `game/index.html` change (git diff shows only the two galleries + roadmap doc).
- [ ] Sprint History row + Decisions Log entry added.
