# Patch: 03-art-and-aesthetic.md — Visual Registers

A clarifying patch that distinguishes the project's three visual registers, which were implicit in the doc but easy to miss. Surfaced when an existing prototype screenshot of Pip (small, sparse, true pixel-art) was compared against the painterly references (Owlboy, Hob's Barrow) and they read as belonging to different worlds — because they do.

## Why this patch exists

The current doc says:
- "Pixel art, 7th Guest darkness" (seven-word brief)
- "Roughly 16×24 pixels" for Pip's sprite
- References Owlboy, Hyper Light Drifter, Hob's Barrow, Thimbleweed Park for visual style

These are all individually correct, but together they imply a single register that doesn't actually exist in the prototype. The canvas-rendered Pip in the existing prototype is *much sparser* than the painterly references suggest — and that's correct, not a bug. The painterly references are for **cinematic** art. Pip's gameplay sprite is in a different register.

The Guide currently treats these as one thing. They are three things, and conflating them produces work in the wrong register (the way the Sprint 00 CSS Pätu came out higher-detail than the in-game Pip).

## Where to apply

Add a new section titled **"Visual Registers"** immediately after the "Top-line Direction" section and before "Resolution". The full new section is below.

Also add a clarifying note inside the existing "Pip Sprite Specification" section (patch text given separately at the end).

---

## NEW SECTION TO INSERT

```markdown
## Visual Registers

The game uses three distinct visual registers. They share a soul — the same color palette, the same warm-pool-in-cool-world logic, the same character designs — but they live at different scales, levels of detail, and rendering techniques. Confusing them produces work that looks "wrong" even when every individual rule was followed.

### Register A — Gameplay Sprite (the in-game register)

This is what the player sees 95% of the time. Pip walking through cabin 646. Pätu sitting on a brass fixture. Henrik at his counter.

- **Scale:** Tiny. Pip is ~16×24 pixels at 480×270 internal canvas. Pätu is ~28-36 pixels. NPCs scale similarly.
- **Rendering:** True pixel art. Hard pixel edges. Drawn procedurally to canvas using `ctx.fillRect` for placeholders, switched to image draws when art is commissioned.
- **Detail level:** Sparse. A face is two eye-dots and a single mouth pixel. A body is a silhouette with a hint of clothing color. No painterly shading. No fine ornament inside the sprite itself.
- **Animation:** Eyes blink. Body bobs. Mouth occasionally changes shape. Driven by the three-layer-rig pattern (see "Sprite-rig layering" section below for the canonical implementation).
- **Where the atmosphere comes from:** The *room* around the sprite. Ornate Victorian detail belongs in the room background, lamp halos, dust motes, vignette. The sprite itself is small and clean.
- **What this looks like in practice:** A 20-pixel-wide ghost-boy with two black dots for eyes, two pink dots for blush, a tiny dark mouth, a hint of beige apron, and a soft cool drop-shadow glow on the floor beneath him.

### Register B — Cinematic (the painterly register)

This is what the player sees during the ~9 emotionally-loaded story moments per chapter — the mirror, the kitchen reveal, Henrik's first reaction, the dock, the offer of the journal.

- **Scale:** Full canvas. 480×270 pixels of detail. Characters fill 40–60% of frame height in close-ups.
- **Rendering:** Static images, hand-painted or AI-generated then refined. Painterly, atmospheric.
- **Detail level:** Rich. Ornate Victorian detail. Painterly shading. Light catching on wood-grain, on metal, on skin. This is where the references (Owlboy, Hyper Light Drifter, Hob's Barrow, 7th Guest, Coraline) actually live.
- **Animation:** Reserved for highest-impact beats (mirror melt, shimmer-dissolve, dropped pan). Most cinematics are still images with code-driven motion (drifting particles, slow zoom, dissolve).
- **Where the atmosphere lives:** In the image itself. The whole frame is doing emotional work — light, composition, expression, detail.

The **same character** appears in both registers. Pip in Register A is a 20-pixel cool-glow shape; Pip in Register B is a small ghost-boy with visible eye color, individually-drawn hair strands, a recognizable expression, a chef's apron with shading and fold detail. Same boy. Different number of pixels of him.

### Register C — Puzzle/Cinematic-Hybrid (the CSS-div register, prototype-only)

A third register has emerged in prototype work (e.g. `three-doors-demo.html`). When a *puzzle screen* or *summary card* needs to show characters larger than the gameplay sprite but with less commissioned-art weight than a cinematic — a portrait in a door, a face on a summary option — they're built as CSS-positioned `<div>` stacks. Slightly rounded corners, two-stop linear gradients, hard-edged shapes. Falls between A and B in detail and labor.

- **Scale:** Medium. ~40-90 pixels of figure height inside an interactive UI element.
- **Rendering:** HTML + CSS. No images. No canvas. Pure positioned divs with box-shadow glow effects.
- **When to use:** Puzzle screens, summary cards, multiple-choice portraits, ornament-heavy UI moments where commissioning art would be overkill but the gameplay sprite would be too small.
- **When NOT to use:** In-game sprites (use Register A). Major emotional beats (use Register B). Any moment where the character should feel "real" rather than "schematic."

This is a prototype convenience, not a canonical visual layer of the game. It exists to let UI puzzles ship before commissioned art is ready. As art is commissioned, Register C work may migrate to Register B or be retired.

### Which register to use when

- **In a chapter room, the player is moving and exploring** → Register A
- **The screen darkens, a static image appears, narration plays** → Register B
- **A puzzle interface shows two or three faces to choose between** → Register C (until commissioned art replaces it)
- **A character is being introduced for the first time in a held moment** → Register B
- **A cat hisses to warn Pip about a bad ghost mid-room** → Register A (it's gameplay, in the room, the player has control)
- **The cat is shown in a cinematic introduction beat** → Register B

### References by register

The references in the "Reference Inventory" section apply differently to each register:

- **Register A references:** *Hollow Knight* sprite scale (the actual in-game knight, not the cutscenes), *Thimbleweed Park* in-game sprites, *Owlboy* in-game sprites (not its painted backgrounds). The Pip in the existing prototype is the locked Register A target.
- **Register B references:** *The 7th Guest*, *Coraline*, *Over the Garden Wall*, *Owlboy* painted backgrounds and key art, *Hyper Light Drifter* atmospheric shots, *The Excavation of Hob's Barrow*'s full-scene compositions, *Spirited Away* spirit-world imagery.
- **Register C has no formal references** — it's a prototype convenience. The `three-doors-demo.html` figures are the working pattern.

### What this means for commissioning

When commissioning art, specify the register:

- **"Gameplay sprite for Pätu, Register A, ~32 pixels, procedurally-drawable simplicity"** — gets you a small clean pixel-art cat
- **"Cinematic, Register B, the moment Henrik first sees Pip"** — gets you a painterly 480×270 image
- Without the register tag, an artist looking at the Guide's "Owlboy / Hob's Barrow" references will produce Register B work even when Register A was wanted. This was an undocumented hazard in the original brief.
```

---

## ALSO PATCH — clarifying note inside the existing "Pip Sprite Specification" section

In the existing section that begins:

```markdown
## Pip Sprite Specification

- Roughly 16×24 pixels at 480×270
- Translucent body (alpha ~0.85)
- ...
```

Insert at the top of the bulleted list, *before* the "Roughly 16×24 pixels" bullet, the following note:

```markdown
**Register: A (gameplay sprite).** Pip's gameplay sprite is in the sparse register — true pixel art, drawn procedurally to canvas, with detail level appropriate to a ~20-pixel-wide figure. The painterly references in this doc (Owlboy, Hob's Barrow) apply to **cinematic Pip (Register B)**, not gameplay Pip. The cinematic Pip is "more pixels of the same boy," not a redesign. See "Visual Registers" section above.
```

---

## ALSO PATCH — clarifying note inside "Echo-creature Specifications"

Add at the top of the section, before the existing bulleted list of echo-creature types:

```markdown
**Register: A (gameplay sprite).** All echo-creatures live in Register A — small, procedural, drawn to canvas at room scale. They are never the subject of cinematics; the cinematics frame the *room* containing them, not the creatures themselves.
```

---

## ALSO PATCH — clarifying note inside "Forward Reference: Pätu the Cat"

Add at the top of the section, before the existing bulleted list:

```markdown
**Registers needed: A and B.** Pätu's standing gameplay presence is Register A — small procedural pixel-art sprite, ~28-36 pixels. Her introductory cinematic in Chapter 2 (when the Haldjas first reveals her) is Register B. The hissing pose specifically must read clearly in Register A, at room scale, when the player is mid-traversal and may only glance at her.
```

---

## ALSO PATCH — clarifying note inside "Production Strategy for Art"

In the existing "Production Strategy for Art" section, replace the line:

> 2. Commission cinematic graphics first. They have the highest emotional impact and are the easiest to swap in (they're just static images).

with:

> 2. Commission **Register B (cinematic) graphics first.** They have the highest emotional impact and are the easiest to swap in (they're just static images). Register A (gameplay sprites) can stay procedural for far longer — the existing canvas-drawn Pip is good enough to ship a whole chapter prototype, and only needs commissioning when polish work begins.

---

## Decisions Log entries to add to `06-roadmap-and-open-questions.md`

```markdown
- **Three visual registers, not one.** The game has Register A (gameplay sprite — sparse procedural pixel art, ~16-36px characters), Register B (cinematic — painterly 480×270 commissioned art), and Register C (CSS-div prototype convenience — used for puzzle screens like `three-doors-demo.html`). The painterly references (Owlboy, Hob's Barrow, etc.) are Register B references and were previously not flagged as such. Documented in `03-art-and-aesthetic.md` §"Visual Registers".
- **The canvas-rendered Pip in the existing prototype is the locked Register A reference.** Future Register A work (Pätu, Henrik, Leida, NPCs) targets the same sparse register, not the painterly one.
- **AI art generation (Gem) is scoped to Register B only.** Register A is procedural code. Register C is hand-written CSS. AI tools should not be asked to produce gameplay sprites.
```
