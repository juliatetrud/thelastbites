# Sprint G-S1 — Prove the Shared-Source Pipeline on ONE Asset (drawPip)

## Goal
Create `art/galleries/art-source.js` containing the unified `C` constants and the single
canonical `drawPip` (ghost), and make BOTH a gallery page AND `game/index.html` render Pip
from that one source via a zero-dependency Node assembly script — proving the build step, the
shared constants, and the coordinate model before any bulk migration.

## PREREQUISITE
Sprint G1c-1 (three Ch1 fixes) must already be landed and Julia-verified. Do not start G-S1
until Ch1 is playable.

## Run as ONE continuous session
This is deliberately scoped to ONE asset so it cannot balloon. Do the folder move, the
assembler, the one-asset migration, verify syntax, commit, push, confirm push landed, STOP for
Julia's browser check of BOTH the gallery page and the game.

## Download policy (the ONE allowed exception, then locked)
- STRONGLY PREFERRED: write the assembly script in plain Node with ZERO dependencies (string
  concatenation / file inlining). This needs NO download.
- A download is permitted in THIS sprint ONLY if the assembler genuinely cannot be written in
  zero-dependency Node — which it can, so the expected number of downloads is ZERO. If you
  believe you need one: name it, say why, STOP and get Julia's explicit approval, log it.
- After G-S1, downloading is LOCKED. No installs in any later sprint.

## Steps
1. **Folder move.** Create `art/galleries/`. Move `character-gallery.html` and
   `environment-gallery.html` into it. Update any path references to them (READMEs, links).
   Leave the one-off pages (`patu-animation-test.html`, `pip-eating-lefse.html`,
   `pip-patu-register-a.html`, `scale-reference.html`) where they are.
2. **Create `art/galleries/art-source.js`.** Put in it: the drawing primitives
   (`rect`, `px`, `floorGlow`), ONE unified `C` object (start with the character gallery's `C`;
   note any values that will need merging from the environment gallery later — do NOT merge
   everything now, just what `drawPip` needs), and the canonical `drawPip` (ghost) copied
   verbatim from `character-gallery.html`.
3. **Solve the coordinate model.** Define the normalized call convention (see design spec):
   the function draws in local space; the caller positions it. Make `drawPip` in art-source.js
   work when called by (a) the gallery page at a fixed position and (b) the game with a
   camera-relative anchor. Document the convention in a comment block at the top of
   art-source.js — every future asset follows it.
4. **Write the assembler.** `build.js` (plain Node, zero deps) that inlines `art-source.js`
   into the deployed `game/index.html`, replacing the game's own `drawPip` + the `C`/primitive
   definitions it now shares. Decide the split: art-source.js owns art; the game source owns
   logic. Document the one run command. The assembler must fail loudly if `drawPip` or a
   referenced constant is missing.
5. **Point one gallery page at the source.** Make `character-gallery.html` load `drawPip` from
   `art-source.js` (via a `<script src="art-source.js">` for the gallery, which CAN use a
   script tag since it's not the deployed single-file artifact). Confirm the gallery still
   renders Pip identically.
6. **Assemble + syntax check.** Run `build.js`, then `node --check` on the extracted JS of the
   generated `game/index.html`.

## Definition of done (Julia verifies BOTH in browser)
1. `node build.js` runs with no install and regenerates `game/index.html`.
2. The character gallery renders Pip from `art-source.js` (open the gallery page, Pip looks
   correct).
3. The game renders Pip from the SAME `art-source.js` (Command-Shift-R, Pip looks correct,
   right size, right position — coordinate reconciliation worked).
4. `game/index.html` no longer contains its own `drawPip`.
5. Deployed `index.html` is still self-contained (art-source.js is inlined, not fetched at
   runtime).
6. Push landed: `git log origin/main..HEAD --oneline` empty.

## Governance (same commit)
- Issue for G-S1, opened with the chosen coordinate convention + assembler design.
- `05-tech-architecture.md`: document the build step, the art/logic split, and the
  source-of-truth rules from the design spec.
- `06-roadmap-and-open-questions.md`: Sprint History row + Decisions Log entries: build step
  adopted (single-file-no-build retired); `art/galleries/` established; coordinate convention
  chosen; downloading locked post-G-S1.

## Files
- New: `art/galleries/art-source.js`, `build.js`.
- Moved: `character-gallery.html`, `environment-gallery.html` → `art/galleries/`.
- Modified: `game/index.html` (drawPip removed, art-source inlined via assembler),
  `art/galleries/character-gallery.html` (loads from art-source.js),
  `design-docs/05-tech-architecture.md`, `design-docs/06-roadmap-and-open-questions.md`.

## Out of scope
- Migrating ANY asset other than `drawPip`. (Characters, furniture, scenery = later sprints.)
- The environment gallery's Cell functions (G-S2+).
- Merging the full `C` (only what drawPip needs now).
- The harness (separate spec). Gameplay/logic changes. Chapters 2–8.

## Before push
Plain report: the coordinate convention chosen, the assembler command, what the game/logic
split is, and the exact two things for Julia to open (gallery page + game). Request push
confirmation, push, confirm clean, STOP.
