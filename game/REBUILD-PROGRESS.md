# Rebuild progress (Sprint 54, issue #148)

Resume from this file and `design-docs/sprint-54-full-rebuild.md` (the spec, with Julia's possession
addendum at its end), not from memory. Update this file after every stage.

## Where things stand

| Stage | What | Status |
|---|---|---|
| 0 | Canon and setup | **Done** 2026-11-28 |
| 1 | Engine, title screen, credits shell | Next |
| 2 | Chapter 1, Bergen / the ship | — |
| 3 | Chapter 2, Käsmu | — |
| 4 | Chapter 3, Southampton | — |
| 5 | Chapter 4, Istanbul, and the chant | — |
| 6 | Chapter 5, Saldanha Bay | — |
| 7 | Chapter 6, Kolonodale | — |
| 8 | Chapter 7, Alter do Chão | — |
| 9 | Chapter 8, Greenpoint | — |
| 10 | Whole-game pass | — |

## Stage 0: what was done
- Spec and addendum saved to `design-docs/sprint-54-full-rebuild.md`. `research-redesign-references.md` was already in `design-docs/` (Julia put it there) and is now committed.
- `01-story-bible.md`, `02-game-design.md`, `06-roadmap-and-open-questions.md` (Decisions Log, 15 rows dated 2026-11-28) and `08-character-reference-sheets.md` updated. Each has a dated redesign section; overridden lines are struck through in place.
- `design-docs/RULINGS.md` created.
- Old game moved to `archive/game-v1/index.html` (byte-identical, SHA-256 `064c4697…`). Its audio paths do not resolve from there; it is kept as source, not as a playable page.
- `game/index.html` is a short "being rebuilt" placeholder until stage 1 lands.
- 108 untracked files committed. The 5 licence PDFs in `game/assets/Licenses/` were left out (public repo) and git-ignored: RULINGS B1.

## Rules to hold to (from the spec; re-read it for the rest)
- One file for the game. No installs, no frameworks, no Node. Commit and push to `main` after every stage.
- Don't stop for story gaps: write it, tag it `DRAFT`, list it in `RULINGS.md`.
- Ch1 dialogue follows `design-docs/ch01-playscript.docx` verbatim (text copy: `design-docs/ch01-playscript-extracted.md`).
- Babcia and Dziadek only. Pip is 11. Sandy Dundee. Käsmu.
- Pip's art is the unchanged smooth ghost (`drawPip`). New draw code names `C` tokens only. Ported gallery draws keep their own colours.
- Run `tools/walk.js` after every stage.

## Sources to port from
- Old game: `archive/game-v1/index.html` (24,713 lines). Dialogue, cinematics, room layouts, audio code.
- Character and creature art: `art/galleries/character-gallery.html` (source of truth for appearance). Every draw is `drawX(ctx, cx, floor, t, speaking)`.
- Environment art: `art/galleries/environment-gallery.html`.
- Engine base: `demos/proof-slice-v2.html` (Sprint 53).
- The 27 Nov plan is a Claude Doc: https://claude.ai/artifact/G6cubZfP9iR5EvnG7CTFFk

## Engine notes
(Written in stage 1: the room table, scene system, fight framework, possession, save format, and how to add a chapter.)

## Open DRAFT items
All in `design-docs/RULINGS.md`.
