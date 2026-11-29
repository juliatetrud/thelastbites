# Sprint 40: Gallery Character Design — Dziadek, Janitor, Passenger, Doctor

## Goal
Design the four undesigned Chapter 1 characters as real, reviewable sprites in `character-gallery.html`, so Julia can approve them before any port into the game.

## Tone & creative license
*The Last Bites* is **spooky, humorous, and warm** — gentle horror, never cruel (Aesthetic Rule 11). These are the cast of Pip's tender first chapter. Bring warmth and specific personality to each face within the locked wardrobe and scale below — Dziadek's stillness should read as grief, the passenger's obliviousness can have a touch of dry humor, the doctor carries tired compassion. Creative license lives in the *how* (the pixel craft, the small tells), not the *what* (the locked descriptions). If something in the canon descriptions feels wrong as you draw it, flag it rather than changing it silently.

## Why gallery-first
The character gallery is Julia's source of truth for character art — she reviews and approves designs there before they enter the game. Four Ch1 characters (**Dziadek, Janitor, Passenger, Doctor**) currently exist only as `designed: false` placeholders in the gallery, which is why their in-game versions render as blobs (no approved design to work from). This sprint creates the approved designs. **A separate later sprint** ports these (plus fixes to Babcia, Pip, and Henrik) into `game/index.html` — that is NOT this sprint.

**This sprint touches `character-gallery.html` only. No changes to `game/index.html`.**

---

## What to build

For each of the four characters, write a real `draw<Name>(ctx, cx, floor, t, speaking)` function in `character-gallery.html` following the existing pattern of the *designed* sprites (`drawPip`, `drawBabcia`, `drawHenrik`, `drawErik`) — same helper functions (`drawHumanEye`, `drawMouth`, `drawFloorGlow`, etc.), same procedural pixel-art register (Register A), same level of finish as the approved four. Then flip each character's `designed: false` → `designed: true` in the gallery's character array.

The gallery already has placeholder entries for all four with the correct `frac`, `colorSig`, and `tells` fields — you are replacing the placeholder render with a real draw function, not creating new entries.

### Dziadek (Jan)
*(Reference: `08-character-reference-sheets.md` § Dziadek)*
- Small elderly figure, **stooped slightly, quiet posture.** Door-fraction 0.55–0.65 (~60–72px).
- **Wool flat cap.** Beard. 
- **Deep-blue wool** base (his color signature).
- **Visible patches on vest and pants in a quilted-square pattern** — these are locked canon (Babcia patches his clothes; the patches are "the visual echo of the family bond, his wife's hand on him every day"). The patches read as warm-square shapes against the darker base wool. *Do not draw Dziadek without the patches* — their absence breaks the family-textile motif.
- Carriage reads as grief — still, contained.

### The Janitor (J. Henriksen)
*(Reference: `08-character-reference-sheets.md` § The Janitor)*
- ~24×40px crew-uniform NPC; door-fraction 0.55–0.65.
- **Crew uniform** (coverall or work shirt with ship insignia), **cap**, work boots. Slate color signature.
- **Brass name-tag glint** (the tag reads *J. Henriksen* in lore; at sprite scale, a small brass glint suffices).
- **Weary face / weary expression.** Walks with purpose. A working-class period figure.

### The Passenger
*(Reference: `08-character-reference-sheets.md` § The Passenger)*
- ~24×40px; door-fraction 0.55–0.65.
- **Evening wear** — formal collar, white shirt-front, dark coat (tuxedo or formal dress). Evening-wear-black color signature.
- The formal silhouette must **distinguish sharply from the janitor** in the same hallway — the white shirt-front is the key tell.
- **Oblivious carriage** — this is the figure who walks straight through Pip without seeing him. A touch of dry obliviousness is welcome.

### The Doctor
*(Reference: `08-character-reference-sheets.md` § The Doctor / gallery entry)*
- Door-fraction 0.60–0.65 (a middle-aged adult).
- **Dark formal coat, cream/white shirt.** 
- **Small medical bag** (the key tell — distinguishes him from the passenger).
- **Middle-aged adult, tired posture.** Tired compassion, not coldness.

---

## Definition of done

- [ ] Real `draw` functions exist for Dziadek, Janitor, Passenger, and Doctor in `character-gallery.html`, at the same finish level as the approved Pip/Babcia/Henrik/Erik sprites.
- [ ] Dziadek has the flat cap, beard, deep-blue wool, and the quilted-square patches.
- [ ] The Janitor reads as crew (uniform, cap, name-tag glint, weary).
- [ ] The Passenger reads as formal evening wear, clearly distinct from the janitor.
- [ ] The Doctor reads as a tired middle-aged figure with a dark coat and medical bag.
- [ ] All four `designed:` flags flipped `false` → `true`.
- [ ] All four render correctly in the gallery view alongside the existing sprites.
- [ ] No changes to `game/index.html`.

---

## Implementation notes
- Match the existing gallery draw-function signature and helpers; don't introduce a new rendering approach.
- Use the door-fraction scales above so the four sit correctly next to the existing cast (the gallery already stores each one's `frac`).
- Keep them in the same procedural pixel register as the approved sprites — these are gameplay-scale sprites (Register A), not painterly cinematics.
- These four are the design targets; the *game* port is a later sprint. Do not edit the game's `drawDziadek` / `drawJanitor` / `drawPassenger` / `drawDoctor` here.

## Files to create or modify
- `character-gallery.html` — four new draw functions; four `designed:` flag flips.
- `08-character-reference-sheets.md` — optionally note that the four now have gallery designs (status update), if there's a status field; otherwise no change.
- `06-roadmap-and-open-questions.md` — Sprint 40 Sprint History row. No Decisions Log entry unless a canon question surfaces while drawing.

## Out of scope
- **No game changes.** The port into `game/index.html` (these four + Babcia blob fix + Pip apron removal + Henrik pipe/beard) is a separate later sprint.
- **No other characters** — not Pip's parents, not Ch2+ chefs, not monsters. Only the four undesigned Ch1 characters.
- **No room/prop/cinematic work.**

## Test checklist
- [ ] Open `character-gallery.html` — Dziadek, Janitor, Passenger, and Doctor each render as finished sprites, not placeholders.
- [ ] Dziadek's quilted-square patches are visible; he has the flat cap and beard; deep-blue wool reads.
- [ ] Janitor and Passenger are clearly distinguishable from each other (crew uniform vs. formal evening wear).
- [ ] The Doctor has a visible medical bag and tired posture.
- [ ] Each sits at the right scale relative to the existing cast.
- [ ] `git diff` shows only `character-gallery.html` (and the doc row) — `game/index.html` untouched.
- [ ] Julia reviews all four in the gallery and approves (or requests changes) before the port sprint is written.
