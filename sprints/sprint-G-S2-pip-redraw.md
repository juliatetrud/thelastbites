# Sprint G-S2: Pip Redraw — Smooth Body, Translucency, Blink

## Goal
Redraw the canonical ghost-Pip sprite so he renders as a soft, slightly translucent ghost with a clean (un-banded) body, a periodic blink, and a slightly smaller silhouette — matching the approved target image — by editing the shared art source and rebuilding into the game.

## Definition of done
- Pip's body renders as **solid, smooth fills** with NO horizontal banding / scanline seams at any scale.
- Body is drawn at **`globalAlpha = 0.9`** (barely-there translucency; the soft halo does most of the "ghost" read).
- Pip **blinks**: eyes open by default, a single brief close (~0.12s) roughly every 4s.
- Pip's silhouette is **slightly smaller** than the current sprite (see Implementation notes for the specific reduction).
- **Mouth has exactly two states:** neutral (small round mouth, default) and speaking (existing animated cycle). No other expressions this sprint.
- Eyes, blush, and the soft glow halo are preserved from the current design.
- The change lives in **`art/galleries/art-source.js`** (the canonical source), the **gallery reflects it** when opened, and **`build.js`** inlines it into `game/index.html`.
- Extracted inline JS from `game/index.html` passes `node --check` after the build.
- In-game, ghost-Pip (cabin, hallway, dark corridor, observation deck) shows the new look; no banding, blink visible, body translucent.

## Context from design docs

**Why this is happening now.** Two reference screenshots were reviewed by Julia:
- *Current in-game Pip* shows hard horizontal lines running through his whole body — a venetian-blind / scanline look.
- *Target Pip* is a soft, clean, slightly translucent ghost: smooth body, simple dark eyes, pink blush, small round mouth, soft glow halo, scalloped hem. No internal lines.

The target is the second image. This sprint makes Pip match it.

**Root cause of the banding (diagnosed, not guessed).** The current `drawPip` draws the body as a **stack of 1px-tall `fillRect` rows** — the head is one `rect(...,1,...)` per row, and the body is `for (let r2 = 9; r2 <= 20; r2++) rect(ctx, 1, r2, 14, 1, b);`. The whole sprite is drawn under `ctx.scale(1.6, 1.6)`. The `rect` helper rounds **x and y** but passes **width and height through unrounded**:
```js
function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);   // w,h NOT rounded
}
```
At 1.6x, each 1px logical row becomes a 1.6px physical band landing on fractional pixel boundaries, leaving thin background seams between rows → the horizontal lines. **This is a scaling/rounding artifact, not a deliberate sheet texture.** The fix is to draw the body as a small number of **tall, solid fills** (regions spanning many rows at once) so there are no inter-row seams, rather than a stack of 1px slivers.

**Pipeline rule (from Sprint G-S1, Decisions Log 2026-06-17).** `drawPip` is now canonical in `art/galleries/art-source.js`. `build.js` (zero-dep Node, project root) reads `art-source.js` and inlines it into `game/index.html` between `/* @@ART-SOURCE-START@@ */` and `/* @@ART-SOURCE-END@@ */`. The gallery loads `drawPip` from `art-source.js`; the game uses a thin `renderPip()` wrapper. **Editing the game's copy of `drawPip` directly is wrong — it will be clobbered by the next build.** Edit `art-source.js`, then run `node build.js`.

**Tone (Story Bible).** Gentle horror, never cruel. Pip is a small, sweet ghost-boy. The redraw should make him read as *soft and a little sad*, not spooky or aggressive. The translucency and halo serve that — keep him approachable.

## Current sprite reference (the code to replace)

For orientation — this is the body of the existing `drawPip` (locate it **by name** in `art-source.js`; do not trust these line numbers, they're from a pre-G-S1 gallery copy). Palette tokens come from `const C`:
- `C.pipBody` = `#f0f8ff`, `C.pipBodyDeep` = `#c8d8ff`, `C.pipEye` = `#1a1428`, `C.pipBlush` = `#ff9888`, `C.pipGlow` = `#a8c0ff`.

```js
// scale = 1.6; ctx.scale(scale, scale) wraps everything below
// Head (rows 0–8) — drawn as one 1px rect per row, tapering in:
rect(ctx, 4, 0,  8, 1, b);
rect(ctx, 3, 1, 10, 1, b);
rect(ctx, 2, 2, 12, 1, b);
rect(ctx, 1, 3, 14, 1, b);
// ...rows 4–8 are full-width 1px rects...
// Body (rows 9–20) — the 1px-stack that causes banding:
for (let r2 = 9; r2 <= 20; r2++) rect(ctx, 1, r2, 14, 1, b);
// Waves / hem (rows 21–22):
rect(ctx, 1, 21, 4, 1, b); rect(ctx, 6, 21, 4, 1, b); rect(ctx, 11, 21, 4, 1, b);
rect(ctx, 1, 22, 3, 1, b); rect(ctx, 7, 22, 2, 1, b); rect(ctx, 12, 22, 3, 1, b);
rect(ctx, 1, 9, 2, 11, bd);              // deep-shadow column on left
rect(ctx, 4, 7, 2, 2, C.pipEye);         // eyes
rect(ctx, 10, 7, 2, 2, C.pipEye);
rect(ctx, 3, 10, 2, 1, C.pipBlush);      // blush
rect(ctx, 11, 10, 2, 1, C.pipBlush);
// mouth: neutral = rect(ctx, 7, 10, 2, 1, C.pipEye); speaking = 4-phase animation
```

## Implementation notes

Redraw the body of `drawPip` in `art/galleries/art-source.js`. Keep the function signature, the bob, the floor glow, and the halo. Replace the **body construction** and add **alpha + blink**. Do not touch `drawHumanPip` or any other character.

**1. Smooth body (kill the banding).** Replace the 1px-row stack with a small number of **tall, solid fills** that together form the ghost silhouette. Concretely:
- Draw the head/upper as **one or two `fillRect` regions** that are several logical px tall each (e.g. a full-width torso block spanning rows ~3–20 in one fill, plus narrower top blocks for the rounded crown), instead of one rect per row.
- The rounded top can be a few stacked-but-*tall* tiers (e.g. a 1–2px crown, a wider 2px shoulder, then the tall body block) — the key is **each fill is ≥2 logical px tall and full of its region**, so no 1px seams survive the 1.6x scale.
- Keep the scalloped hem at the bottom (the wave rects) — those read fine; the banding is in the body, not the hem.
- One subtle form cue is fine: a single soft vertical shadow column on the lit-away side using `C.pipBodyDeep` (as the current `bd` column does). **No horizontal shading bands.**

**2. Translucency.** Wrap the body+hem fills in `ctx.globalAlpha = 0.9` (set before the body, restore to `1.0` before drawing eyes/blush/mouth so the face stays crisp — OR keep face at 0.9 too if it reads better; Julia's target shows a soft face, so 0.9 throughout is acceptable). Eyes should stay clearly dark. The halo is already a translucent gradient — leave it.

**3. Slightly smaller silhouette.** Make Pip read a touch smaller and rounder than now. Pick ONE of:
- reduce `scale` from `1.6` to ~`1.45`, **or**
- trim the body region by ~1–2 logical px on each side and ~2px shorter.
Prefer the scale reduction (simplest, preserves proportions). Re-center horizontally so he doesn't drift (the `ctx.translate(cx - 8*scale, ...)` half-width term must use the new scale).

**4. Blink.** Eyes open by default. Add a blink driven by `t`:
```
// pseudocode — one brief blink every ~4s
const blinkPhase = t % 4.0;
const blinking = blinkPhase < 0.12;   // ~0.12s closed
```
When `blinking`, draw the eyes as a **thin closed line** (e.g. a 2px-wide × 1px-tall `C.pipEye` rect at the lower edge of the eye position) instead of the open 2×2 blocks. When not blinking, draw the normal open eyes. Keep it subtle — one frame's worth of close, not a long squint.

**5. Mouth — neutral + speaking only.** Keep the existing two-state logic exactly:
- `!speaking` → neutral small round mouth (the current `rect(ctx, 7, 10, 2, 1, C.pipEye)`).
- `speaking` → the existing 4-phase animated cycle.
Do not add frown/other expressions this sprint.

**6. Build.** After editing `art-source.js`:
- Run `node build.js` from the project root to inline into `game/index.html`.
- Confirm the inlined region updated (check `drawPip` inside `game/index.html` matches the new source).
- Extract the inline `<script>` and run `node --check` on it — must be `PARSE OK`.

## Files to create or modify
- `art/galleries/art-source.js` — edit `drawPip` (body, alpha, scale, blink). **Primary change.**
- `game/index.html` — regenerated by `node build.js` (do not hand-edit `drawPip` here).
- `art/galleries/character-gallery.html` — no edit needed if it already loads `drawPip` from `art-source.js`; just open it to verify the new render.
- `design-docs/06-roadmap-and-open-questions.md` — add a Sprint History row and a Decisions Log entry **in the same commit** (per standing rule): note the banding root cause, the α=0.9 / smaller-scale / blink decisions, and "ghost-Pip mouth = neutral + speaking only for now."

## Out of scope
- `drawHumanPip` (memory form) — untouched.
- Any other character sprite.
- Additional mouth expressions (frown/sad) — explicitly deferred.
- The mirror-melt cinematic's Pip-ghost rows — if they reference `drawPip`'s body shape they may shift slightly; **do not redesign the mirror cinematic here.** If the melt visibly breaks, note it for a follow-up sprint rather than fixing it in this one.
- The `art/galleries/` vs `design-docs/` gallery-location question (separate housekeeping decision).
- Pushing — commit locally; Julia verifies in browser (Cmd-Shift-R) before push.

## Test checklist
1. Open `art/galleries/character-gallery.html` (hard refresh): Pip body is **smooth, no horizontal lines** at the gallery's display scale.
2. Pip looks **slightly translucent** (you can sense the halo through/around him) but still clearly solid-white, not washed out.
3. Pip is **a touch smaller / rounder** than the previous sprite and stays centered (no horizontal drift).
4. Watch ~10s: Pip **blinks** — a single brief eye-close roughly every 4 seconds.
5. Mouth: neutral small round mouth at rest; in a speaking context the animated cycle still plays.
6. Run `node build.js`; confirm no errors and `game/index.html`'s `drawPip` region updated.
7. Extracted inline JS passes `node --check` (`PARSE OK`).
8. In-game hard refresh: ghost-Pip in cabin/hallway/dark corridor/observation deck shows the new look — no banding, blink present, translucent body.
9. Mirror cinematic still plays without freezing (sanity check only; redesign is out of scope).
