> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# The Last Bites — Format A Build Checklist (paste one step at a time)

A single framed observation-lounge scene (Ch1, the Mnemosyne at night), built in Claude
Code. **Format A: one fixed 1120×800 frame, no camera, no scrolling, no parallax.**

How to use: paste each numbered step to Claude Code as its own message. Let it finish that
one file, review, then paste the next. Never let it batch — one file per turn keeps it
under the output limit. If any single file would still be long, tell it to split further.

Already done: `art/tokens.css` (locked palette), `art/STYLE.md` (replace with the Format-A
version), `art/components/window-fjord.html`.

Standing rule to repeat as needed:
> One file per turn, reference art/STYLE.md, name which rules the file touches, keep the
> response under ~8000 tokens, tokens-only (no raw hex), then stop.

---

## Phase 0 — fix the spec

**0.** Replace `art/STYLE.md` with the Format-A version I'm pasting (single framed scene;
no side-scroller/camera/parallax language). Save it verbatim, then stop.

## Phase 1 — foundation helpers (build the kit before more furniture)

**1.** Create `art/lib/primitives.js` (or `.html` partial) with small shared, tokens-only
helper functions every component will reuse: `halo(x,y,r)` (radial warm glow fading to
transparent), `contactShadow(x,w)` (thin dark ellipse where an object meets the floor),
`gradientPlane(...)` (a rect filled with a named gradient), `softFlame(x,y)` (flickering
flame + halo), `woodPanel(...)`, `giltLine(...)`. Each returns an SVG string/group. No
component-specific art here — just primitives. One file, then stop.

**2.** Create `art/lib/place.js` with the scene scaffold: define `FLOOR_Y` (e.g. 560), a
`place(component, x, depth)` helper that translates a component to `(x, FLOOR_Y)` and
applies a depth scale (depth 0 = wall plane, 1 = Pip plane, 2 = foreground — larger), and
the three ordered layer groups (`wall`, `pip`, `foreground`) so draw order = depth order.
One file, then stop.

## Phase 2 — components (one per turn; anchor each at base = local 0,0)

Each: "Build `art/components/<name>.html`, anchored at its base (local origin where it meets
its support), tokens only, reference STYLE.md and name the rules it touches. One file, stop."

**3.** `pip` — the hero. Periwinkle→white gradient body, scalloped hem, blue-charcoal eyes
with catch-lights, pink blush cheeks, carries a candle with a warm halo. Anchored by his
hem-bottom. Float-bob + blink animations, reduced-motion still. (Build this second after
window so you can judge the mood early.)

**4.** `wall-and-floor` — the room shell: cool wall plane with a gilt cornice, deep floor
band, and a patterned **area rug** in the foreground. Establishes `FLOOR_Y` visually.

**5.** `curtains` — heavy velvet drapes with gold tiebacks and a valance, framing the
window. Drawn on the wall plane.

**6.** `desk` — mahogany writing desk for the wall plane, in front of the window. Holds the
blank **recipe journal**, **Henrik's candle** (flame casts a flickering shadow on the desk),
a **cigar in an ashtray** with a glowing ember and a thin rising smoke wisp, an inkwell.
Contact shadow at base.

**7.** `sofa` — green velvet chesterfield, against the wall, deep diamond tufting, rolled
arms, carved feet, contact shadow. (Pip will drift in front of it.)

**8.** `bookshelf` — glazed mahogany case on the wall plane: rows of book spines plus
curiosities — a **marble bust**, a **ship-in-a-bottle**, a small skull, a brass clock.

**9.** `mirror` — oval gilt-framed wall mirror that shows a **clipped, dimmed (~35%),
horizontally-mirrored** reflection of the room/aurora. No free-floating shapes inside it.

**10.** `wall-art` — a finished framed **fjord seascape** and a dim **ancestral portrait**:
each with a mat, a gilt frame with corner detail, and a faint glass highlight.

**11.** `armchair` — green velvet wingback for the foreground, with a seat surface the cat
can sit on. Build it so other components can anchor to its seat Y.

**12.** `cat` — Pätu, curled and breathing, **anchored to the armchair seat** (not floating).
Include a second "running" pose used during the chase.

**13.** `coffee-table` — low foreground table on the rug, holding a **deck of cards** and a
**music box** (the interactable). Plain objects, no pulsing aura.

**14.** `globe` — brass-and-globe stand on a tripod, foreground, contact shadow.

**15.** `side-table` — small foreground table with a curiosity (a little oil lamp) and a
treat (the **Smørbukk** in its yellow wrapper) drawn as a plain object.

**16.** `mouse` — a small echo-mouse that runs across the floor on a long timer; pair it
with the cat's chase (cat leaps from the seat, chases, returns to curl).

## Phase 3 — compose the single frame

**17.** Create `scene.js` that places every component into the three layer groups on the one
`FLOOR_Y`, in a balanced 1120×800 composition: window centered on the back wall with desk in
front of it; sofa against the wall left; bookshelf, mirror, art on the walls; rug +
armchair(+cat) + coffee table + globe + side table in the foreground; Pip on his plane with
a small drift between desk → sofa → foreground → back. Data-driven: a list of
`{component, x, depth}`. One file, then stop.

**18.** Create `index.html` — a thin entry file that loads tokens.css, the lib, the
components, and scene.js into one fixed `viewBox="0 0 1120 800"` SVG, with the
`prefers-reduced-motion` static fallback. One file, then stop.

## Phase 4 — finish pass (run the STYLE.md self-check)

**19.** Render/screenshot and run the section-9 self-check: nothing floats (cat on seat),
wall furniture reads against the wall vs. foreground forward, no stray glows, mirror reflects
coherently, art looks finished, Pip layers correctly, tokens only, one fixed frame,
reduced-motion still works. Fix anything that fails, one file per turn.

**20.** Add a short `README.md`: the token system, the FLOOR_Y/anchor rule, the three depth
layers, and how to compose a new room by adding components to the `{component, x, depth}`
list.

---

### If it overflows again
Tell it: "You exceeded the limit because you tried to write too much at once. Make this file
smaller or split it; emit only this one file, under 8000 tokens, then stop." And confirm it
launched from `~/Documents/the-last-bites` so files land in the project.
