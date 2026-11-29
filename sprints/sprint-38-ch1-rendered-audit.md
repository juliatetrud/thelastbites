# Sprint 38: Chapter 1 Full Rendered Audit (Ground Truth)

## Goal
Produce an honest, rendered-reality audit of Chapter 1 — what actually draws well, what's a stub/blob, what's broken, what's missing, and whether the back half of the chapter (kitchen → deck → farewell) is even reachable — so every rebuild sprint after this is scoped against truth, not against prior reports.

## Why this sprint exists
Play-testing the live game revealed a serious gap between "reported shipped" and "actually built and good." Characters render as featureless blobs, the suitcase is a square, cinematics look bad, treats don't collect correctly, and the chapter appears to **end in the dark hallway** — no kitchen, no Henrik, no Nøkken, no observation deck, no farewell — despite Sprints 26, 27, and 29 all reporting those as shipped. Prior verification (Sprint 33) counted "a draw function exists" as "done," which is not the same as "renders well" or "is reachable in play." This sprint establishes what's real.

## This is an audit — read-only on game behavior
**No design, no rebuilding, no fixes.** The deliverable is a document. The only permitted writes are the audit doc itself and status corrections to tracking docs. If a one-character typo fix would resolve a crash blocking the audit, flag it — don't fix it inline.

**No automated browser testing** (per `CLAUDE.md`). This audit is done by *static code reading* — tracing the actual draw functions, the room/beat transition logic, and the play sequence in `game/index.html` — cross-referenced against Julia's play-test feedback (below) and the character gallery. Where a visual-quality judgment can't be made from code alone, the audit says so and defers to Julia's screenshots.

---

## The gallery is the source of truth for character art

Julia has reviewed and approved the **designed** gallery sprites. The gallery (`character-gallery.html`) is canonical for how characters should look. Critical distinction the audit must make for every Ch1 character:

- **Designed in gallery** (`designed: true`, real draw function): **Pip, Babcia, Henrik, Erik.** For these, the question is: *does the in-game sprite match the approved gallery sprite?* If the game renders a blob but the gallery has a good design, the fix is "port the gallery design into the game."
- **NOT designed in gallery** (`designed: false`, placeholder): **Dziadek, Janitor, Passenger, Doctor.** For these, there is *no approved design anywhere yet.* The in-game versions are blobs because no real design exists. The fix path is: *design in the gallery first (Julia reviews), then port to game.*

The audit must label every Ch1 character with which bucket it's in, because the two need different rebuild work.

---

## Julia's play-test feedback (the checklist to audit against)

Audit each item below: is it true? where in the code? what's the actual state? what would fixing it touch?

**Characters & set design:**
1. Passenger NPC renders as a blob — needs design (gallery placeholder, not yet designed).
2. Dziadek renders as a blob — needs design (gallery placeholder).
3. Babcia renders as a blob — but Babcia *is* designed in the gallery; audit whether the game sprite matches the gallery or has diverged.
4. Suitcase renders as a plain square — should read as a suitcase with a visible teddy bear on top.
5. Grandparents' room is under-designed: blocky, sparse furniture, empty walls, flat window with no scenery behind it.

**The windows / scenery system (new feature to scope):**
6. Cabins should have **big windows with night scenery behind them** — ocean, fjord silhouettes, lights reflecting on water. Audit how the current window/porthole renders and what a parallax background-scenery layer would require (a layer behind everything, scrolling as the boat moves, per-chapter backgrounds showing through the windows).

**Cabin 646 specifically:**
7. There's a door (and "from the other side of the door…" dialogue) that must be **fully removed** — the room is not a hallway. Audit where this door + dialogue live.
8. The porthole (and its dialogue) should be **removed**, replaced by the big interactive window with a fjord-beauty line.
9. The bed is **not visible** in the room — audit why.
10. Interactive objects should be **only**: mirror, Smørbukk, bed. Audit what's currently interactive there.

**Cinematics (visual quality):**
11. Mirror face-melt cinematic "looks bad" — audit what `drawMirrorCinematic` actually draws.
12. Bed/body-discovery cinematic "looks bad" — audit `drawBedRevealCinematic`.
13. Pip's tears don't read as anything — should be cartoon tears. Audit `drawTears`.

**Mechanics:**
14. Float ability: should activate on **space bar after the bed cinematic** (the power Pip gains from discovering his body). Audit whether float exists, how it's triggered, and whether the bed cinematic grants it.
15. Treat collection flow: collecting should **flash the wrapper on screen briefly, then drop it into the notebook, with a celebratory horn sound** — for *all* treats. Audit the current `pickupCollectible` flow.
16. Smørbukk collection bug — audit.
17. Skillingsboller **cannot be collected at all** — audit why (the `requiresVerbLearned` gate? the cart-x getter? the `cartRemoved` collected-getter?).
18. Echo creatures in the dark hallway that Pip floats past to avoid — audit whether any echo-creature avoidance mechanic exists; note this is meant to be a per-chapter pattern.

**Dark corridor:**
19. Should have **portholes and candles** — dark but not black. Audit current lighting.

**The big structural question:**
20. **The chapter ends in the dark hallway.** No kitchen, no Henrik, no Nøkken glimpse, no observation deck, no dock farewell, no Henrik's offer — despite Sprints 26/27/29 reporting all of these shipped. Audit the **room transition / play-sequence logic**: are the kitchen, observation deck, and end cinematics *reachable* from the dark corridor? Is the transition broken, missing, gated behind a flag that never sets, or stubbed? This is the highest-priority audit item — trace the exact path from dark corridor onward and report precisely where it dead-ends.

**Narrative order:**
21. The hallway bulletin board fires/interrupts before the passenger's "they didn't see me" beat — audit the ordering and confirm the bulletin board can be moved later in the hallway so it doesn't break that beat.

---

## Definition of done

- [ ] Every item 1–21 above has an audit entry: **claimed state / actual state (with code location) / what a fix would touch / which gallery bucket (for characters)**.
- [ ] Item 20 (chapter dead-ends in dark hallway) is traced precisely — the exact line/flag/transition where the path to the kitchen breaks or is missing.
- [ ] Every Ch1 character is labeled: designed-in-gallery (port needed) vs. not-designed (gallery design needed first).
- [ ] A clean, grouped **"true remaining Ch1 work" list** — characters, set design, the scenery system, cinematics, mechanics, structural — that supersedes the optimistic Sprint 33 picture.
- [ ] The audit is saved as `design-docs/ch01-rendered-audit-2026-06.md`.
- [ ] `art-checklist.md` statuses corrected where the audit finds "shipped" claims that are actually stub/blob/broken/unreachable.
- [ ] Sprint 38 Sprint History row; no Decisions Log entry unless the audit surfaces a canon question.

---

## Out of scope

- **No fixes, no design, no rebuilding.** This sprint only tells the truth about the current state.
- **No automated browser testing** — static code reading plus Julia's screenshots.
- **No new sprints written** — Julia and the design partner sequence the rebuild from the audit.

## Test checklist

- [ ] The audit doc exists and covers all 21 items plus the structural trace.
- [ ] Item 20's dead-end is located in the code, not just confirmed to exist.
- [ ] Character bucket labels are correct against the gallery's `designed:` flags.
- [ ] `git diff` shows only the audit doc and tracking-status corrections — no behavior or art changes.
