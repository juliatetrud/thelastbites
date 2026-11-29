# Sprint 30: Mirror-Scene Craft Demo

## Goal
Build a standalone demo HTML file that re-does the Chapter 1 mirror cinematic — close-up of Pip's melting reflection *plus* the cabin wall around the mirror — using the new pixel-craft techniques from `11-pixel-craft-and-elaboration.md`, so Julia can review the techniques in isolation before any of them touch the live game.

## Definition of done
- A single self-contained file `demos/mirror-craft-demo.html` exists and opens in a browser with no build step, no install, no external assets (Google Fonts CDN allowed, consistent with the live game).
- The demo shows a **Register-B close-up**: Pip's face/reflection in the mirror, framed by a **visible slice of the cabin wall** around the mirror (so both registers are exercised in one scene).
- The melt animation plays: Pip's human face melts downward into his ghost reflection over ~2s (per the locked Sprint 11 spec), then holds on the ghost reflection.
- The scene demonstrably uses, and visibly labels (see below), at least these techniques from doc 11: **dithering** (graded shadow / mirror-surface gradient), **clusters** (face and frame shading), **selective AA** (the curve of the face and/or mirror frame), **noise texture** (the cabin wall and/or mirror glass), and **single-warm-light modeling** (one lamp, upper-left, everything else falling to shadow).
- A small on-screen **technique legend** (toggleable with a key, default on) lists which doc-11 techniques are in play, so Julia can evaluate each deliberately.
- A **replay control** (press `R` or a button) re-runs the melt from the start without a page reload.
- The file does **not** import from, modify, or depend on `game/index.html`. It is a sandbox.

## Context from design docs

### The scene is canonically Register B (`03-art-and-aesthetic.md`)
The mirror is the first listed example of a Register-B cinematic moment — painterly, full-canvas, character filling 40–60% of frame height, single warm light. This demo is a Register-B craft test with a Register-A wall slice around it. Do not render the mirror face as a sparse Register-A sprite.

### The locked melt (Sprint 11 / `04-chapter-01-cabin-646.md` Beat 3 / `beats.md` Beat 5)
> Pip approaches the mirror. […] His human face melts downward over ~2s — the liquid-drip effect — resolving into his ghost-face in the mirror's surface. […] The mirror's reflective surface now permanently shows the ghost-face.

Cinematic close-up direction (from `beats.md` Beat 5):
> a close-up of Pip's face in the mirror, melting on one side, single warm lamplight from upper-left, half in deep shadow, sunken eye sockets with pinprick highlights.

Tone (from `01-story-bible.md`): **gentle horror, never cruel.** The melt is unsettling-that-earns-sympathy, not body-horror grotesque. Do not make it gory.

### Pip's two forms (`03-art-and-aesthetic.md`)
- **Human Pip** (what the mirror shows *before* the melt): dark hair, chef's apron, human face — the memory/living register.
- **Ghost Pip** (what it resolves to): bald, no hair, no apron, cool-white translucent (`#f0f8ff`), two dark eye-dots, cool glow. Present-day Pip in a cinematic is "more pixels of the same ghost," not a redesign.

### Locked palette tokens (`03-art-and-aesthetic.md`) — use these, do not invent
```
bgDeep   #0e1a3a    bgBase   #1c2858    bgShadow #5a4878
floor    #1a2848    floorEdge#0a1428
warmAmber#ffc868    warmDeep #c87830    warmGlow #ffe088
pipBody  #f0f8ff    pipBodyDeep #c8d8ff pipApron #e8d8b0
pipApronDark #a89868 pipHair #4a3020    pipEye   #1a1428
pipBlush #ff9888    pipGlow  #a8c0ff
```
(These match the `C` object already used in `pip-patu-register-a.html` — reuse that structure.)

### Doc 11 techniques (full text in `11-pixel-craft-and-elaboration.md` — read it first)
Clusters not scatter; dithering (Bayer matrix for graded gradients, best ≥32px); selective AA (large curves only, never sprites, never global); single-warm-light modeling; noise texture (offscreen ImageData, **quantized to palette**, cached, blitted); chunky-distance pixels for far layers. The wall slice is the place to show parallax/noise; the face is the place to show clusters + dither + selective AA.

## Implementation notes
- **Start from the existing demo pattern.** `pip-patu-register-a.html` is the canonical standalone-demo shape: a single HTML file, internal canvas, `image-rendering: pixelated`, a `C` palette object, `px()`/`rect()` helpers, a draw loop. Mirror that structure. (Note: that file uses a 320×180 internal canvas; this demo should use the game's **480×270** internal resolution since it's a cinematic-register test. Scale up cleanly to the viewport.)
- **Build the doc-11 primitives in-file** so the demo is also a reference implementation:
  - `ditherFill(x, y, w, h, colorA, colorB, matrix)` — Bayer-threshold ordered dither. Provide a 4×4 Bayer matrix constant.
  - `selectiveAA(...)` or hand-placed intermediate pixels along the one or two curves that need it — comment each placement as AA so it's findable.
  - `makeNoiseTexture(w, h, palette, params)` → returns an offscreen canvas; quantize each noise value to the nearest supplied palette color; **generate once**, cache, blit per frame. Use for the wall and/or the mirror glass.
  - Reuse the warm-light radial-gradient approach already in `drawCabin`/`pip-patu-register-a.html` for the single lamp.
- **Composition:** mirror roughly centered, face filling ~40–60% of frame height inside it, lamp warm-pool upper-left, deep dithered shadow lower-right. Cabin wall slice visible around the mirror frame — riveted panel + noise texture, in the cool base palette, kept at a pixel density that matches the mirror (don't let the wall go painterly and orphan the face).
- **Melt animation:** drive it with a normalized `t` from 0→1 over ~2s. Liquid-drip primary: the human face's lower edge sags/drips downward, the ghost form revealed beneath. Keep it readable and gentle. Pinprick highlights in the eye sockets per the spec. Hold on the resolved ghost reflection when `t` completes.
- **Legend + replay:** a small fixed-position overlay (HTML or canvas-drawn) listing the techniques; `L` toggles it, `R` replays. Keep this chrome visually separate from the scene so it doesn't read as part of the art.
- **No pseudocode-to-production shortcuts:** this is real demo code (it's a demo, not the game), but it must stay single-file, vanilla, dependency-free, and within the no-install / no-download rules.

## Files to create or modify
- **Create:** `demos/mirror-craft-demo.html` (new; the only file this sprint produces).
- **Do NOT modify:** `game/index.html`, any file in `design-docs/`, any existing demo. This sprint is additive and sandboxed.

## Out of scope
- Any change to the live game. Nothing migrates into `index.html` this sprint — that's a later sprint, *after* Julia reviews.
- Sound/music.
- The bed-reveal, panic-float, and panic-glide that follow the mirror in the real beat. Demo ends when the melt resolves and holds.
- Parallax *scrolling* (no camera movement here — it's a fixed cinematic frame). Depth is shown via layered/chunky static wall treatment, not motion. (Parallax-in-motion gets its own future demo if the boat exterior is piloted.)
- Generalizing the doc-11 primitives into the live game's shared code. The demo's in-file primitives are a reference implementation only.
- Grid-authoring convention (technique 8) — not needed for this scene; leave for a sprite-touching sprint.

## Test checklist
- [ ] `demos/mirror-craft-demo.html` opens in a browser by double-click, no console errors, no network calls except the Google Fonts CDN.
- [ ] On load (or on `R`), the human-Pip reflection melts downward over ~2s into the ghost reflection, then holds.
- [ ] The ghost reflection is correct present-day Pip: bald, no apron, cool-white `#f0f8ff`, two dark eye-dots, cool glow.
- [ ] The melt reads as gentle/unsettling, not gory (tone check).
- [ ] A single warm light sits upper-left; the opposite corner falls into deep shadow that **grades via dithering**, not a flat fill.
- [ ] The mirror surface and/or cabin wall show **noise texture** that is still crisply pixelated (palette-quantized), not smooth/blurry.
- [ ] Face and frame shading read as **clusters** (highlight region + shadow region), not scattered single pixels.
- [ ] At least one large curve shows **selective AA**; the rest of the image keeps hard pixel edges; nothing is globally smoothed.
- [ ] The cabin wall's pixel density visually matches the mirror — the background does not look painterly next to the face.
- [ ] All colors trace to the locked palette tokens; no invented colors.
- [ ] `L` toggles the technique legend; `R` replays the melt without reload.
- [ ] `game/index.html` is byte-for-byte unchanged.

## After this sprint (for Julia, not Claude Code)
Review the demo against doc 11. Approve / modify / reject each technique. Then:
- Adopted techniques → Decisions Log entry in `06-roadmap-and-open-questions.md`; doc 11 status flips from provisional to canonical; cross-reference stubs added to `03-art-and-aesthetic.md` and `07-sprite-and-animation-guide.md`.
- A *separate* later sprint migrates the approved primitives into `index.html` and re-does the live mirror (and rolls the techniques out across rooms / the boat exterior).
