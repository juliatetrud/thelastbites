> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# Claude Code Prompt — Pip Observation-Lounge Side-Scroller Demo

Paste everything below into Claude Code. Place your chapter design docs
(`ch01-cabin-646-outline.md`, `ch02-tallinn-outline.md`, `03-art-and-aesthetic.md`,
etc.) in the project root first so the agent can read them.

---

## Project

Build a single-file, self-contained animated **side-scrolling** background demo for the
narrative game *The Last Bites*: the **observation lounge** of the ghost-ship *Mnemosyne*
at night, with the playable ghost **Pip** drifting through it. This is an art/animation
vertical slice — no gameplay logic, but built like a real game scene (parallax layers,
a defined ground plane, foot-anchored sprites, a tokenized art system) so it can grow.

Output: `index.html` (HTML + inline CSS + inline SVG/JS, no external deps, works offline,
respects `prefers-reduced-motion`). Target a **wide scene** (viewBox ~2600×800) that the
camera pans across horizontally, the way a side-scroller reveals a room.

Before writing code, read any `*-outline.md` and `03-art-and-aesthetic.md` files in the
repo and treat them as canon. If `03-art-and-aesthetic.md` is absent, use the
"Art tokens" section below as the source of truth.

## Step 1 — Codify the art style (do this first, as real files)

Create a small structured system, not one giant SVG:

1. `art/tokens.css` — CSS custom properties for the locked palette (below). Every color
   in the scene must reference a token; no raw hex in the scene markup.
2. `art/STYLE.md` — a short written spec: the cool-base/warm-pool rule, the depth-layer
   model, the anchoring rule, the animation philosophy (slow, overlapping, never synced).
3. `art/components/` — one file per reusable art piece (sofa, armchair, desk, bookshelf,
   globe, window-fjord, chandelier, pip, cat, mouse, treat, rug, curtains, mirror,
   portrait, bust, cigar). Each component is a function returning an SVG `<g>` that draws
   itself **anchored at its own local origin = the point where it meets the floor**
   (feet/base at y=0, x=0 centered), so placement is just `translate(x, FLOOR_Y)`.
4. `scene.js` (or inline) — places components along a single `FLOOR_Y` baseline with an
   explicit `depth` (0 = far wall, 1 = mid, 2 = foreground) and a `parallax` factor.

### Art tokens (locked — from `03-art-and-aesthetic.md`)
Cool-base world, rare warm-amber pools, deep textured blacks, Pip a small cool-white light.
```
--cool-base:#1c2858;     --cool-shadow:#5a4878;   --cool-deep:#0e1530;
--warm-pool-amber:#ffc868; --warm-pool-deep:#c87830; --warm-pool-glow:#ffe088;
--black:#000000; --black-2:#080604;
--shimmer:#8cc8ff;       --cream:#fff4d8;
--spirit-pip:#f0f8ff;    --periwinkle:#b9c4f0;   /* Pip: periwinkle→white gradient */
--gild:#cda64e; --mahog:#321f12; --mahog-hi:#503320;
--carpet:#6e2724; --velvet:#2c5240;
--aurora-green:#54d49a; --aurora-teal:#3ea6bc; --aurora-violet:#8a6cce;
```
Regional base hue for Ch1 (Norway) is deep moonlit blue `#1c2858` with twilight-purple
shadow `#5a4878`. Warm tokens stay constant across chapters; the cool base hue shifts.

## Step 2 — Build the scene with these rules

**Format & camera.** Wide world; camera pans left↔right slowly (CSS `translateX` on the
world group, or follow Pip). Parallax: far wall/window pans slowest, foreground fastest.

**Ground plane.** One `FLOOR_Y`. Every floor-standing object's base sits exactly on it.
No object floats. The cat sits **on the seat of a chair** — anchor it to the chair's seat
Y, not free space. Verify by eye that every base meets the floor or its support.

**Furniture against the wall.** Back-wall pieces (sofa, desk, bookshelf) are drawn flat
against the wall plane with a thin contact shadow where they meet the floor, so they read
as *along the wall*, not floating in the room. Foreground pieces sit forward on the rug
with larger scale and stronger shadows.

**Depth layers (back→front):**
1. Sky/window (fjords + aurora), far wall, wall art, mirror, curtains, bookshelf, sofa, desk
2. Pip (drifts here — in front of wall furniture)
3. Foreground: rug, armchairs, coffee table, globe, side table, cat-on-chair, mouse
Pip must pass **behind** foreground furniture and **in front of** wall furniture.

**Fix these specific bugs from the previous version:**
- **No floating yellow blobs.** Remove ambient "collect auras." Treats may have a *subtle*
  warm rim only, and per `ch01` the collect glow should be gated to Pip's `↓` ability —
  for this demo, draw treats as plain objects with no pulsing aura.
- **Mirror.** A mirror reflects a *clipped, dimmed, horizontally-mirrored copy* of whatever
  is actually in front of it (the room + a faint aurora through the window), at ~35%
  opacity inside the glass. No free-floating shapes appearing/disappearing inside it.
- **Cat anchored to the chair seat**, curled and breathing; on a timed loop a mouse runs
  along the floor and the cat leaps down, chases, and returns to the seat.
- **Finish the wall art.** Real framed paintings: a moody fjord seascape and a dim
  ancestral portrait, each with a mat, a gilt frame with corner detail, and a subtle
  glass highlight — not flat silhouettes.

**Required scene contents (Ch1 canon — set-dress, don't label):**
- Window: steep Norwegian **fjords**, snow-capped, cold mist on the water, aurora above.
- Desk in front of the window: blank **recipe journal**, **Henrik's candle** (flame casts
  a flickering shadow), a **cigar in an ashtray** trailing a thin smoke wisp with a glowing
  ember, an inkwell.
- Green chesterfield **sofa** against the wall. **Bookshelf** with books, a **marble bust**,
  a **ship-in-a-bottle**, a small skull, a brass clock. **Mirror** + framed **portrait** +
  fjord **painting**. Heavy velvet **curtains** w/ gold tiebacks. A grand **chandelier**.
- Foreground on a patterned **area rug**: two **armchairs**, a **coffee table** with a
  **deck of cards** and a **music box**, a **globe** on a stand, a side table.
- **Pätu the cat** curled on an armchair seat. A **mouse**. **Babcia's red apron** over a
  chair. (Optional quiet set-dressing: a dropped child's **mitten**.)

**Pip (the hero sprite).** Periwinkle→white translucent gradient, rounded body, scalloped
hem, big cool eyes (blink), soft pink cheeks, carries Henrik's candle. He **floats**
(gentle bob, no footsteps). Anchor him by his hem-bottom. Walk path: desk → sofa →
foreground seating → globe → back, pausing at each, flipping to face travel direction,
scaling subtly larger when forward (nearer) and smaller at the back wall.

**Animation philosophy.** Slow, overlapping, never-synced loops. Aurora drifts and breathes;
mist rolls; chandelier sways; candle/cigar flicker; cat breathes; mouse-and-cat chase on a
long timer; Pip drifts. Everything has a different duration. Provide a static fallback for
`prefers-reduced-motion`.

## Step 3 — Quality bar & self-check

After building, render/screenshot and verify:
- Every object's base meets the floor or its support; nothing floats (especially the cat).
- Furniture reads as against the wall vs. forward on the rug (contact shadows + scale).
- No stray glows; the mirror reflects coherently.
- Wall art looks finished (frames, mats, highlights).
- Pip passes behind foreground furniture and in front of wall furniture as he moves.
- Palette uses only tokens; mood is cool-with-rare-warmth, spooky-but-cozy.

Keep it one self-contained `index.html` at the end (inline the art system), but develop it
in the structured files above so it stays maintainable. Add a short `README.md` explaining
the token system and how to add a new room in the same style.
