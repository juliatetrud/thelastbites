# Sprint B1: Pip Pilot — Moonlit Storybook Gallery

## Goal
Build the first asset of the new `game/moonlit-gallery.html` reference file —
ghost-Pip rendered in the new Moonlit Storybook SVG/vector style — so Julia can
approve his look, motion, and colors in the browser before any other asset is
drawn or any live-game conversion begins.

## Definition of done
- A new single file `game/moonlit-gallery.html` exists and opens cleanly in a browser.
- It renders **ghost-Pip only**, at a clear, inspectable size, in the new
  Moonlit Storybook style described below.
- Pip shows his **always-on minimal arms** (resting/gentle at his sides).
- Pip **drifts** — gentle vertical bob, slow and not mechanically looping; not a walk cycle.
- Pip's translucent body shows the **periwinkle-to-white radial gradient**, crown
  highlight, thin near-white-blue edge, tall blue-charcoal oval eyes with offset
  catch-lights, tiny upward mouth, and soft pink blush cheeks.
- The page has a deep, calm background appropriate to viewing him (so the
  translucency and glow read), and a small caption labeling the asset and its
  asset-list ID.
- A `prefers-reduced-motion` static fallback is present.
- No game logic, no other assets, no changes to `game/index.html`.

## Context from design docs

**The pivot (just-reconciled canon):** The game's entire art direction has moved
from "pixel art, 7th Guest darkness" / `ctx.fillRect` to **"Moonlit Storybook"** —
layered SVG/vector illustration, soft gradients, glow halos, translucency, gentle
unsynchronized motion. Style changes; content does not. Single-file is preserved.
The three-register system (A/B/C) is retired in favor of one unified style.

**Pip's canonical ghost form (from `Lantern_Ghost_Art_Bible.docx`, adopted
literally for Pip, with our overrides):**
- Rounded dome head flowing into a body ending in soft scalloped waves
  (three or four), like a draped sheet / melting marshmallow.
- Head ≈ 60–65% of total height. Big head, small drape. Baby-like proportion.
- Body semi-transparent (≈90–94% opacity), radial gradient bright white at top
  center fading to cool periwinkle at edges. Faint highlight ellipse near the
  crown for "glowing from within."
- Thin, slightly-lighter near-white-blue outline so he doesn't dissolve into dark.
- **Eyes:** two tall oval eyes in deep blue-charcoal (NOT pure black), each with a
  tiny offset white catch-light. Wide-set, placed slightly high → innocent look.
- **Mouth:** a single small upward curve. Tiny.
- **Cheeks:** two soft pink blush ovals at low opacity. Do not skip them — this is
  what turns "spooky" into "cozy."
- **Default mood:** content and a little sleepy.

**Overrides to the bible (LAW — from this session's decisions):**
- **Arms: always on, minimal.** The bible says no arms by default; we override.
  Pip always has simple, minimal arms used to pick things up and resting/swinging
  gently at his sides. Keep them soft and in-style, but always present.
- **No lantern.** The bible's ghost holds a lantern; ours does not. The lantern is
  not part of our story. Do not add it.
- **Drift, not walk.** Pip floats with a gentle vertical bob and a touch of
  independent drift. He does not walk. (He also does not sit/kneel/lie/perch.)

**Asset-list ID:** Pip's present-day ghost form. Use his existing
`CH#-CHAR-##` ID from `art-asset-master-list.md` (look it up; do not invent one).

## Implementation notes
- **Inline SVG**, hand-authored in the HTML. Single self-contained file — all
  markup, CSS, and any JS inline. No external assets, no libraries, no installs.
- Build Pip back-to-front per the bible's layer logic: cast shadow → body gradient
  → crown highlight → eyes + catch-lights → cheeks → mouth → arms.
- **Gradients:** `radialGradient` for the body (white center → periwinkle edge) and
  the crown highlight; soft, no hard edges anywhere.
- **Motion technique:** this is an *ambient/reference* view, so CSS-driven motion on
  grouped SVG elements is appropriate here (the gallery is not gameplay). Use a
  gentle vertical bob with a long duration and ease-in-out; if the waves/arms get
  any secondary motion, give them a *different* duration so nothing syncs. Reserve
  the code-driven motion approach for the live game later — not needed here.
- `transform-origin` set deliberately so the bob doesn't look like sliding.
- Include a `@media (prefers-reduced-motion: reduce)` block that freezes him on a
  clean static frame.
- Background: a calm deep field (deep blue-violet or near-black is fine — our docs
  allow black) so translucency and the soft edge read correctly.
- Page chrome: title, the asset label + ID caption, nothing else. This is a
  reference artifact, not a game screen.

## Files to create or modify
- **Create:** `game/moonlit-gallery.html`
- Do **not** modify `game/index.html`, the old galleries, or any other doc/code.

## Out of scope
- Any asset other than ghost-Pip (no other characters, rooms, props — later sprints).
- Memory-Pip (the human boy) — present-day ghost only this sprint.
- Any expression set / sprite-sheet states beyond the default content-and-sleepy
  pose (expression range is a later pass).
- Any change to the live game's render layer.
- Archiving the old galleries / moving files (handled in the doc-reconciliation
  sprint or a dedicated follow-up).
- Building the full gallery scaffold/grid for all 91 assets (comes after Pip is approved).

## Test checklist
- Open `game/moonlit-gallery.html` in a browser (hard refresh).
- Pip reads as the new soft, translucent ghost — periwinkle-to-white body, glowing
  crown, thin light edge, NOT a hard pixel sprite.
- Tall blue-charcoal oval eyes with catch-lights; tiny upward mouth; soft pink
  blush cheeks all visible.
- Minimal arms are present and resting/gentle at his sides. No lantern.
- He bobs/drifts gently — calm, not a mechanical loop, not a walk.
- A soft cast shadow grounds him; the background lets his glow read.
- Caption shows the asset name + correct `CH#-CHAR-##` ID.
- With OS "reduce motion" on, he holds a clean static frame.
- `game/index.html` is untouched.

## After approval
Once Julia confirms Pip looks right in-browser, the next sprints expand
`moonlit-gallery.html` to the rest of the Chapter 1 cast, then environments/props,
reusing this file's proven pipeline. Live-game render conversion is a separate
sprint series and does not begin until the gallery look is locked.
