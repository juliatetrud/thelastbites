# Sprint 51: Mirror Demo — green eyes + true ghost reflection

## Goal
Two demo-only corrections to `demos/mirror-craft-demo.html`: give human-Pip green eyes, and make the melt resolve to Pip's actual ghost *silhouette* (round bald ghost with three-wave tail, cool halo, eye-dots) instead of a generic white face.

## Definition of done
- Human-Pip's iris is **green** (a muted sea-green in the project's cool register, not a bright/saturated green). A new commented token, e.g. `pipEyeGreen`.
- The melt **resolves to ghost-Pip's full silhouette** filling the glass: a round bald ghost head continuing into a body with **three downward waves at the base** (classic ghost-tail), a soft cool halo (`#a8c0ff`), two **dark eye-dots** (`#1a1428`), two faint blush pixels, and a small mouth. It is NOT a white face, NOT a head-only crop.
- The **eye-dots stay put**: the ghost's eye-dots sit at the same screen position the human eyes occupied. Through the melt the eyes appear to persist in place while everything around them dissolves; only the iris *color* changes (green → dark dot).
- The green iris is **removed by the melt** (it's a warm human particular) — ghost-Pip's eyes are the dark dots, not green.
- Blush (fainter) and mouth persist through to the ghost, as before.
- The human face still melts via the ~2s liquid-drip; the *end state* is now the ghost silhouette rather than a white face, so the ghost half is reauthored to the silhouette shape.
- Everything else in the demo (wall, lamp, frame, dithering, noise, selective AA, rim light, legend, replay) stays as-is and still passes its checklist items.
- `game/index.html` remains byte-for-byte unchanged. This is a demo-only patch.

## Context from design docs

### Ghost-Pip is a silhouette, not a face (`03-art-and-aesthetic.md`, `08-character-reference-sheets.md`, doc 12 — corrected)
Ghost-Pip has **no face**. Canon form: round bald ghost shape, three soft waves at the base, cool-white translucent (`#f0f8ff` ~0.85 alpha), two dark eye-dots (`#1a1428`), two pink blush pixels (`#ff9888`), one small dark mouth, soft cool halo. No hair, no apron, no skin, no human-face structure. "More pixels of the same ghost, not a redesign" means more pixels of *this silhouette* — not a white version of the human face. The existing demo drew a white face where the human face was; that's the bug.

### Eyes/blush/mouth are constant across both forms (`01-story-bible.md`, doc 12)
The constant features persist through the melt — "the face is the constant." Eye *position* stays fixed; only the iris color is a warm particular that melts away. Blush and mouth carry through to the ghost.

### Green is now locked (doc 12, this sprint)
Human-Pip's iris was previously "hazel/warm-brown (not locked)." It is now **green** (muted sea-green). It is a warm human particular and is removed by the melt.

### Locked palette (`03-art-and-aesthetic.md`)
Ghost: `#f0f8ff` body, `#a8c0ff` halo/glow, `#1a1428` eye-dots, `#ff9888` blush. The new `pipEyeGreen` token is the only addition — keep it muted and commented.

## Implementation notes
- **Green eyes:** add `pipEyeGreen` to the face token set with a comment. Apply it to the iris cells of `HUMAN_GRID` only. Do NOT apply green to the ghost — ghost eye-dots stay `#1a1428`. Through the melt, the iris color transitions green → dark dot at the fixed eye position.
- **Ghost silhouette resolve:** the ghost end-state currently appears to be a face-shaped white form. Replace it with the canonical ghost silhouette:
  - The bald round head + body + three-wave tail does not grid cleanly — it's fine to author the ghost *body shape* with `fillRect`/curve shaping (the existing demo already has a `drawGhostFace`-style routine that did arcs and quadratic bumps — repurpose that, but make it the actual three-wave ghost, cool-white, cool halo).
  - Keep the eye-dots, blush, and mouth at the **same screen coordinates** the human face's eyes/blush/mouth used, so the "eyes stay put" reading holds.
  - The ghost fills the glass at cinematic size (eyes at roughly the human-eye height; wavy tail extending down into the lower glass).
- **Melt geometry:** human face dissolves downward (existing row-by-row sag is fine) while the ghost silhouette resolves beneath/behind it. The constant cells (eye position, blush, mouth) remain at full opacity at the fixed position throughout, transitioning only in color where applicable (green iris → dark dot). End: hold the full ghost silhouette.
- **Keep:** the rim-light pass now applies to the ghost silhouette's lit edges (top + left); the cool halo replaces any soft-radial ghost glow if one remains (per doc-11 "no soft radial as primary" — a faint halo is OK, but the form should read from the silhouette + dither, not a blur).

## Files to create or modify
- **Modify:** `demos/mirror-craft-demo.html` (the only file this sprint touches).
- **Do NOT modify:** `game/index.html`, any file in `design-docs/`, any other demo.

## Out of scope
- Any live-game change. Nothing migrates into `index.html`.
- Any other technique change — wall/lamp/frame/dither/noise/AA stay as built.
- Flipping docs from provisional to canonical — still pending Julia's final approval of the demo.

## Test checklist
- [ ] Human-Pip's irises are visibly green (muted, not neon).
- [ ] The melt resolves to a recognizable Pip **ghost silhouette** — round bald head, three-wave tail, cool halo — NOT a white face and NOT a head-only crop.
- [ ] The ghost's eye-dots are dark (`#1a1428`), sitting at the same screen position the human eyes were (eyes appear to stay put through the melt).
- [ ] Green does not carry into the ghost; the ghost eyes are dark dots.
- [ ] Blush (fainter) and mouth persist into the ghost.
- [ ] Melt still ~2s liquid-drip; gentle, not gory.
- [ ] Wall, lamp, frame, dithering, noise, selective AA, rim light, legend (`L`), replay (`R`) all still work.
- [ ] `game/index.html` is byte-for-byte unchanged.

## After this sprint (for Julia)
Review the corrected demo. If the ghost reflection and green eyes read right, this is the version to judge docs 11 and 12 against for promotion to canonical.
