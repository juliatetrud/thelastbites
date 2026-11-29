# Sprint 50: Mirror-Scene Craft Demo (face-system pilot)

## Goal
Build a standalone demo HTML file that re-does the Chapter 1 mirror cinematic — a close-up of Pip's reflection melting from human-boy to ghost, framed by a slice of the cabin wall — built on the new face system (`12-character-pixel-anatomy.md`) and environment craft (`11-pixel-craft-and-elaboration.md`), so Julia can review both before anything touches the live game.

## Definition of done
- A single self-contained file `demos/mirror-craft-demo.html` exists, opens by double-click with no build step / no install, no external assets except the Google Fonts CDN.
- The demo shows a **Register-B close-up**: Pip's face/reflection in the mirror, framed by a visible slice of the cabin wall around the mirror frame.
- **Two face token-grids** are authored in-file per doc 12: **human-Pip** (memory register — brown hair, warm skin, soft contour, apron-collar hint) and **ghost-Pip** ("more pixels of the same ghost" — bald, cool-white, no apron). The **constant features (eyes, blush, mouth) occupy the same grid cells in both** — this is locked canon, not a style choice.
- The **melt** plays over ~2s (liquid-drip, per locked Sprint 11 spec): the *surround* (hair, warm skin, apron) dissolves/drips downward toward the ghost values while the **constant features persist through the melt** and remain at the end. Resolves and holds on ghost-Pip.
- The face uses the **value-step + soft-contour doctrine** (doc 12), NOT black feature outlines.
- The scene demonstrably uses, and labels in a legend, at least: **token-grid face authoring**, **clusters** (hair/skin shading), **dithering** (graded shadow + mirror-surface gradient), **selective AA** (one large curve — mirror frame or face contour), **noise texture** (cabin wall and/or mirror glass), **single-warm-light modeling** (one lamp upper-left, rest to dithered shadow), and at least one **rim-light** edge on Pip's reflection separating it from the dark glass.
- The build visibly **avoids soft radial glows** as the primary light treatment (doc 11 reference-study rule): the warm pool has a readable dithered/clustered shape, not a fuzzy circle.
- A toggleable on-screen **technique legend** (key `L`, default on) lists which doc-11 / doc-12 techniques are in play.
- A **replay control** (`R`) re-runs the melt from human-Pip without a page reload.
- The file does NOT import from, modify, or depend on `game/index.html`. It is a sandbox.

## Context from design docs

### The scene is canonically Register B (`03-art-and-aesthetic.md`)
The mirror is the first listed Register-B cinematic moment — painterly, full-canvas, character filling 40–60% of frame height, single warm light. Render the reflection face with the doc-12 face system, NOT as a sparse Register-A sprite.

### The locked melt (Sprint 11 / `04-chapter-01-cabin-646.md` Beat 3 / `beats.md` Beat 5)
> His human face melts downward over ~2s — the liquid-drip effect — resolving into his ghost-face in the mirror's surface. […] The mirror's reflective surface now permanently shows the ghost-face.
Close-up direction: a close-up of Pip's face in the mirror, melting on one side, single warm lamplight from upper-left, half in deep shadow.
Tone (`01-story-bible.md`): **gentle horror, never cruel.** Unsettling that earns sympathy, never gory.

### Pip's two faces — the thematic spine (`01-story-bible.md`, `08-character-reference-sheets.md`, doc 12)
- **Human-Pip (pre-melt, memory register):** brown hair (kid-cut, small stray fringe), warm skin + one shadow step, soft contour (no black line), warm-brown/hazel eyes, soft low brows, 1px shadow nose, small neutral mouth, 2 blush pixels, single pink ear accent each side, a hint of beige chef's-apron collar (`#e8d8b0`) at the bottom edge.
- **Ghost-Pip (post-melt, present-day):** bald, no apron, no ear detail, cool-white translucent (`#f0f8ff`), soft cool halo contour, edges may blur slightly. The SAME eyes (now dark dots against cool-white), the SAME 2 blush pixels (now faint — the last warm thing), the SAME small mouth.
- **CANON, do not break:** eyes + blush + mouth are identical cells across both grids. The melt dissolves only the surround. What runs off is "the soft particulars of being a person."

### Locked palette tokens (`03-art-and-aesthetic.md`) — use these, invent nothing
```
bgDeep #0e1a3a  bgBase #1c2858  bgShadow #5a4878  floor #1a2848  floorEdge #0a1428
warmAmber #ffc868  warmDeep #c87830  warmGlow #ffe088
pipBody #f0f8ff  pipBodyDeep #c8d8ff  pipApron #e8d8b0  pipApronDark #a89868
pipHair #4a3020  pipEye #1a1428  pipBlush #ff9888  pipGlow #a8c0ff
```
Human-Pip skin/eye tones not in this list (warm skin base, skin-shadow, hazel iris) are **new face tokens** — propose them at the top of the file with a comment and keep them few; they get logged after review, not scattered.

### Doc 11 (environment) & doc 12 (faces) — read both first
Doc 11: clusters, dithering (Bayer ≥32px), selective AA (large curves only, never global), single-warm-light, noise (offscreen, palette-quantized, cached, blitted), rim light, **kill soft radial glows / push contrast**. Doc 12: the value-step face doctrine, the feature vocabulary, the token-grid `drawGrid` helper, Pip's two grids and how the melt relates them.

## Implementation notes
- **Start from `pip-patu-register-a.html`'s structure** (single file, `C` palette object, `px()`/`rect()` helpers, draw loop, `image-rendering: pixelated`). Use **480×270** internal canvas (cinematic register), scaled up cleanly.
- **Build the doc-12 `drawGrid(grid, ox, oy, scale, palette)` helper in-file**, and author the two face grids as readable 2D arrays of single-char tokens. Keep the grids legible in source — they should look like the face. The constant cells (eyes/blush/mouth) must sit at identical coordinates in both grids.
- **Build the doc-11 primitives in-file** as a reference implementation: `ditherFill(x,y,w,h,colorA,colorB,bayerMatrix)` (provide a 4×4 Bayer constant); `makeNoiseTexture(w,h,palette,params)` returning an offscreen canvas, noise values **quantized to the supplied palette**, generated **once**, cached, blitted per frame; selective-AA as hand-placed intermediate pixels on one named curve (comment each as AA). One rim-light pass on Pip's lit edges.
- **Composition:** mirror roughly centered, face filling ~40–60% of frame height inside it; lamp warm-pool upper-left built as dithered/clustered shape (not a soft circle); deep dithered shadow lower-right; cabin wall slice (riveted panel + noise texture, cool base palette) around the frame at a pixel density matching the face — do not let the wall go painterly and orphan the reflection.
- **Melt:** drive with normalized `t` 0→1 over ~2s. Implement as a structured grid transition (doc 12): surround cells drip/sag downward and shift warm→cool / hair→bald; constant cells persist. Keep it gentle and readable — not gory. Hold ghost-Pip when `t` completes.
- **Legend + replay:** small fixed overlay listing techniques; `L` toggles, `R` replays. Keep this chrome visually distinct from the scene so it doesn't read as art.
- Real demo code (it's a demo, not the game), but single-file, vanilla, dependency-free, within no-install / no-download rules.

## Files to create or modify
- **Create:** `demos/mirror-craft-demo.html` (the only file this sprint produces).
- **Do NOT modify:** `game/index.html`, any file in `design-docs/`, any existing demo.

## Out of scope
- Any change to the live game. Nothing migrates into `index.html` this sprint — that's a later sprint, after review.
- Sound/music.
- The bed-reveal, panic-float, panic-glide that follow the mirror. Demo ends when the melt resolves and holds.
- Parallax *scrolling* / camera motion (fixed cinematic frame; depth is shown via static layering, not motion).
- Faces for any character other than Pip (human + ghost). Henrik/Iris/monsters are forward notes in doc 12, not this sprint.
- Generalizing the doc-11/doc-12 primitives into the live game's shared code — the in-file versions are a reference implementation only.

## Test checklist
- [ ] `demos/mirror-craft-demo.html` opens by double-click; no console errors; no network calls except Google Fonts.
- [ ] On load (and on `R`) the reflection melts human → ghost over ~2s via liquid-drip, then holds.
- [ ] Human-Pip reads as the memory boy (brown hair, warm skin, apron-collar hint, soft contour — no black outlines).
- [ ] Ghost-Pip reads as canon present-day Pip (bald, cool-white `#f0f8ff`, no apron, cool halo).
- [ ] The eyes, blush, and mouth are visibly the SAME features before and after — they persist through the melt; only the surround dissolves.
- [ ] The melt is gentle/unsettling, not gory (tone check).
- [ ] Faces use value-step shading + soft contour, NOT black feature outlines.
- [ ] The two faces are authored as readable in-file token-grids rendered by `drawGrid`.
- [ ] A single warm light sits upper-left with a readable (dithered/clustered) shape — NOT a fuzzy radial glow; the opposite corner falls into dithered deep shadow.
- [ ] Mirror surface and/or cabin wall show palette-quantized noise texture that stays crisply pixelated.
- [ ] Hair and skin read as clusters (regions), not scattered pixels.
- [ ] At least one large curve shows selective AA; the rest keeps hard edges; nothing globally smoothed.
- [ ] At least one rim-light edge separates Pip's reflection from the dark glass.
- [ ] Cabin-wall pixel density matches the face (wall not painterly next to it).
- [ ] All colors trace to locked tokens or the few commented new face tokens; nothing else invented.
- [ ] `L` toggles the legend; `R` replays without reload.
- [ ] `game/index.html` is byte-for-byte unchanged.

## After this sprint (for Julia, not Claude Code)
Review the demo against docs 11 and 12. Approve / modify / reject each technique and Pip's two grids. Then:
- Adopted techniques + face rules → Decisions Log entry in `06-roadmap-and-open-questions.md`; docs 11 and 12 flip from provisional to canonical; cross-ref stubs into `03-art-and-aesthetic.md`, `07-sprite-and-animation-guide.md`, `08-character-reference-sheets.md`; the approved Pip grids become locked reference grids for all future Pip cinematics.
- A separate later sprint migrates approved primitives into `index.html`, re-does the live mirror, and rolls technique out across rooms / the boat exterior.
