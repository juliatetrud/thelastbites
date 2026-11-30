> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# Ch3 Build Audit — Southampton / A Scotsman's Red Curry
**Sprint:** GOAL-1 | **Audited:** 2026-06-15 | **Auditor:** Claude Code

## Result: PASS — structurally complete

All Ch3 outline beats have implementations. Expected gap: Ch3→Ch4 transition.

---

## Rooms

| Room | Width | Status |
|------|-------|--------|
| ch3LowerDeck | 850 | built / reachable |
| ch3Dockyard | 1400 | built / reachable |
| ch3BevoisStreet | 1100 | built / reachable |
| ch3Kitchen | 700 | built / reachable |

---

## Characters

| Character | Draw function | Status |
|-----------|---------------|--------|
| Sam | `drawSam(sx, groundY, now, speaking)` | built / needs-visual-confirmation |
| Kate | `drawKate(sx, groundY, now, speaking)` | built / needs-visual-confirmation |
| Hugh | `drawHugh(sx, groundY, now)` | built / needs-visual-confirmation |
| Owen | `drawOwen(sx, groundY, now, looking)` | built / needs-visual-confirmation |
| Nell | `drawNell(sx, groundY, now)` | built / needs-visual-confirmation |
| Finn + Will | `drawFinnWill(sx, groundY, now)` | built / needs-visual-confirmation |
| Edie | `drawEdie(sx, groundY, now, speaking)` | built / needs-visual-confirmation |
| Michel + wife | `drawMichelPair(sx, groundY, now)` | built / needs-visual-confirmation |
| Black Shuck | `drawBlackShuck(sx, groundY, now)` | built / needs-visual-confirmation |
| Fish echo | `drawFishEcho(sx, sy, now, idx)` | built / needs-visual-confirmation |
| Echo deer | `drawEchoDeer(sx, groundY, now)` | built / needs-visual-confirmation |

---

## Abilities used

| Ability | Beat | Status |
|---------|------|--------|
| object-memory | optional on Sam's recipe card (not yet wired as inspectable; flagged) | PARTIAL |
| taste-memory | curry-taste-memory cinematic, `triggerCh3TasteMemory` | built / reachable |
| walk-through-walls | Beat 4 (entering Sam and Kate’s house) — transition happens automatically at ch3BevoisStreet right edge | built / reachable |
| float | Space bar in Shuck mini-game | built / reachable |

---

## Treats / Collectibles

| Item | Function | Status |
|------|----------|--------|
| Sam's red curry (recipe) | `addCurryRecipe()` after cooking step 4 | built / reachable |
| Box of matches | `triggerMatchesPickup()` at newsstand world-x 870 in ch3BevoisStreet | built / reachable |

---

## Beat Sequence

| Beat | Implementation | Status |
|------|----------------|--------|
| 1 — Wordless lower deck / fish echoes | ch3LowerDeck draw + opening narration in startChapter3 | built / reachable |
| 2 — Man from sea + Black Shuck | `triggerManFromSea()` at pip.x 320-480 in ch3Dockyard | built / reachable |
| Shuck puzzle | `startShuckPuzzle()` / `updateShuckPuzzle(dt)` / `resolveShuck()` | built / reachable |
| 3 — Edie / wine bottle | `triggerEdie()` at pip.x 700-820 in ch3Dockyard after shuck | built / reachable |
| 4 — Walk up Bevois Street / echo deer | ch3BevoisStreet draw with echo deer | built / reachable |
| 5 — Kitchen arrival / Sam intro | `triggerSamIntro()` at pip.x 120-280 in ch3Kitchen | built / reachable |
| 6 — Sam cooking lesson (4 steps + anecdotes) | `startSamCooking()` through `showCh3CookingStep4()` | built / reachable |
| Mike anecdote | embedded in step 2 correct answer | built / reachable |
| Jesse anecdote | embedded in step 4 correct answer (trailing off) | built / reachable |
| Michel arrival | `triggerMichelArrival()` after step 4 | built / reachable |
| 7 — Owen almost-sees Sam (3 moments) | `triggerSonShiver1/2/3()` | built / reachable |
| 8 — Dinner + taste memory | `triggerDinner()` → `triggerCh3TasteMemory()` → curry-taste-memory cinematic | built / reachable |
| 9 — Sam farewell + matches | `triggerSamFarewell()` then ch3BevoisStreet newsstand inspectable | built / reachable |
| 10 — Ch3 end (its card was removed, 29 Nov 2026) | `showChapter3End()` triggered on return walk (pip.x < 200) | built / reachable |

---

## Cinematics

| Name | Draw function | Notes | Status |
|------|---------------|-------|--------|
| curry-taste-memory | `drawCurryTasteMemoryCinematic(now)` | isMemory=true; Sam's POV of family dinner | built / needs-visual-confirmation |

---

## Gaps

| # | Gap | Severity | Resolution |
|---|-----|----------|------------|
| 1 | Ch3→Ch4 transition: `showChapter3End()` calls `triggerDeckStub()` | EXPECTED | Wire when Ch4 is built |
| 2 | Sam's recipe card not wired as an inspectable object-memory item | MINOR | Add to ch3KitchenObjects as an inspectable; optional ability use per spec |
| 3 | Sam, Kate, and family characters not yet in character-gallery.html (designed: false) | DESIGN-DOC | Design and port when gallery is updated |
| 4 | ch3BevoisStreet → ch3Kitchen transition requires `edieMet` AND `shuckDefeated` — correct per beat order but blocks if Edie beat triggers only when pip is in range; may need x-range widening if player misses | MINOR | Verify in browser; widen Edie trigger zone if needed |

---

## Visual Confirmation Queue (add to GitHub #78)

- [ ] Ch3 Lower Deck: crimson carpet, sea-blue portholes, fish echoes drifting
- [ ] Ch3 Dockyard: streetlamp amber pool, cranes, moored boat, Edie's wine shop
- [ ] Ch3 Bevois Street: row houses, echo deer, Sam and Kate’s house warm glow, newsstand
- [ ] Ch3 Kitchen: yellow walls, range, pine table, fridge with child drawing, hoodie on chair
- [ ] drawSam: brash ghost-translucent, Scottish, brighter than Pip
- [ ] drawKate: blond pixie cut, at range
- [ ] drawHugh: tallest, muscular, brown hair
- [ ] drawOwen: tall skinny; looking shift when sonShiver3 active
- [ ] drawNell: shortest, long brown hair
- [ ] drawFinnWill: side-by-side pair
- [ ] drawEdie: ghost-translucent, apron, headscarf
- [ ] drawMichelPair: two warm brief figures
- [ ] drawBlackShuck: massive, glowing red eyes
- [ ] drawFishEcho: amber luminous fish drifting through lower deck
- [ ] drawEchoDeer: translucent amber crossing Bevois Street
- [ ] Shuck mini-game: conveyor belt visible, items scroll, throw zone indicated, feed counter
- [ ] curry-taste-memory cinematic: warm yellow POV, family at table, Sam ghost
- [ ] Ch3 end: showChapter3End goes straight on (its card was removed, 29 Nov 2026)

---

## Syntax

JS extracted after Ch3 build: **clean** (`node --check` pass, 547,823 chars)
