# Sprint 36: Ch1 Treats Pass + Hallway Cleanup (#25)

## Goal
Settle the last of Chapter 1's treat placements — Smørbukk on the cabin nightstand, the hallway left treat-free — and resolve the proximity auto-stop bug (#25) by removing the non-canonical debug Bamsemums.

## Scope note
Two of Ch1's three remaining treats already exist in code (Sprint 33 verification confirmed the cabin Smørbukk and corridor Skillingsboller are built and inspectable). This sprint is mostly **placement, cleanup, and verification**, not building treats from scratch. The decisions below are locked from this planning session.

---

## Locked decisions (from this planning session)

1. **No hallway treat.** The hallway is a transit room; the chapter's treat quota (cabin Smørbukk, corridor Skillingsboller, kitchen Bamsemums tutorial, observation-deck Kvikk Lunsj) is already filled. This confirms `hallway.md`'s own standing read ("the hallway doesn't need a treat"). It also reverses the stale 2026-05-17 Sprint 19 decision-log line that said "canonical hallway treat confirmed (replacing debug placeholder, specific treat TBD)" — that is now superseded: **no canonical hallway treat.**

2. **Smørbukk originates on the cabin nightstand.** The cabin's collectible Smørbukk sits on the nightstand surface (the prop Sprint 32 added at world-x ~332, left of the bed). This retires `cabin-646.md` Open Question #3 (the bedside-drawer assumption): **no under-bed drawer is built; the treat lives on the nightstand.** Keep the locked flavor line (*"The Smørbukk wrapper is still sticky. He keeps it anyway."*) and the replay-gating (not collectible on first playthrough — `↓ COLLECT` is taught later in the kitchen with Bamsemums).

3. **#25 (treat auto-stop) resolved by removing the debug Bamsemums.** The hallway has carried a non-canonical **debug Bamsemums** since Sprint 13 for testing the collect verb. With no canonical hallway treat, it is removed. The auto-stop tone violation it caused goes with it.

---

## What to do

### A. Remove the debug Bamsemums from the hallway
- Delete the developer-placed Bamsemums collectible from the hallway room (placed Sprint 13 for collect-verb testing; per Sprint 12 it was never canonical).
- The hallway has **no treat** after this.

### B. Resolve #25 (proximity auto-stop) — verify, then close
- The 2026-05-18 decision log flagged the treat auto-stop as a tone violation ("proximity is not interaction") and slated the code fix for Sprint 23. **First verify whether the auto-stop still fires** anywhere after the debug Bamsemums is removed:
  - If removing the debug Bamsemums eliminates the only place it fired, #25 is resolved by removal — close it with that note.
  - If the auto-stop behavior still exists as a *code path* that could affect other treats (cabin, corridor, deck), fix it so **no treat auto-stops Pip on proximity** — treats sparkle/aura on proximity but only collect on the player's `↓ COLLECT` choice. Then close #25.
- The governing rule (from `02-game-design.md`): *proximity never auto-fires interactions.* Confirm every Ch1 treat obeys it.

### C. Confirm the cabin Smørbukk originates on the nightstand
- The collectible Smørbukk's origin position in the cabin should read as sitting on the nightstand surface (~world-x 332, the Sprint 32 prop), not on the floor by the door (its old pre-recompaction spot was x=90/FLOOR_Y−4).
- Keep using the existing collectible mechanism — do not invent a new system. The collection-room *display* registry (`COLLECTION_PLACEMENTS`, where collected items reappear on return visits) is separate and already locked; this is about where the treat *originates* to be collected.
- Preserve: the locked flavor line, the cool-blue aura, the replay-gating (uncollectible until `↓` is taught), and inspect-without-collect behavior pre-teaching.

### D. Verify the corridor Skillingsboller still works
- Confirm the dark-corridor Skillingsboller (on the janitor's cart) still renders and collects correctly after the Sprint 35 aurora changes — a regression check, not a rebuild.
- Confirm its risk-window mechanic is intact: collectible between cart-discovery and the janitor moving the cart; gone after the janitor takes the cart.

---

## Definition of done

- [ ] The debug Bamsemums is gone from the hallway; the hallway has no treat.
- [ ] No Ch1 treat auto-stops Pip on proximity; #25 is verified resolved and closed.
- [ ] The cabin Smørbukk originates on the nightstand (~x 332), with flavor line, cool-blue aura, and replay-gating intact.
- [ ] The corridor Skillingsboller still renders and collects correctly, risk-window intact.
- [ ] `cabin-646.md` OQ #3 (bedside drawer) retired — no drawer; treat on nightstand.
- [ ] `hallway.md` updated — no canonical hallway treat; debug Bamsemums removed; the open "remove or promote" question is settled (removed).
- [ ] Stale 2026-05-17 decision-log line about a "canonical hallway treat" is superseded with a note.

---

## Files to create or modify

- `game/index.html` — remove the hallway debug Bamsemums; reposition the cabin Smørbukk origin to the nightstand; any auto-stop code-path fix needed for #25.
- `hallway.md` — settle the treat question (no treat; debug Bamsemums removed); update the open-questions section.
- `cabin-646.md` — retire OQ #3 (drawer); record the Smørbukk's nightstand origin position; keep the flavor line and gating notes.
- `06-roadmap-and-open-questions.md` — Sprint 36 Sprint History row; Decisions Log entry (no hallway treat + Smørbukk-on-nightstand + #25 resolution); supersede the stale 2026-05-17 "canonical hallway treat" line.

---

## Out of scope

- **Room props** — cabin desk/washstand, hallway bulletin board, grandparents' armchair + coat, kitchen copper pots are **Sprint 37**, not here.
- **#26 (staircase DOWN sign doc fix)** — folded into Sprint 37; the decision is made (code is canonical, sign stays gated until `post-bed`; `beats.md` Beat 6.5 gets the doc fix), but it lands with the props sprint.
- **#39 / #40 / #41** — Henrik exit choreography, recipe HUD copy, Erik age lock — a separate kitchen/HUD polish patch after the art is done.
- **Building an under-bed drawer** — explicitly not built; the treat is on the nightstand.
- **Any new treat art** — the treat sprites already exist; this is placement and cleanup.

## Test checklist

- [ ] Walk the hallway end to end — no treat, no aura, Pip never auto-stops.
- [ ] In the cabin, the Smørbukk sits on the nightstand with its cool-blue aura; inspecting pre-teaching shows the flavor line but does not collect; it is not collectible until `↓` is taught in the kitchen.
- [ ] After learning `↓` in the kitchen, return to the cabin — the Smørbukk is now collectible; collecting it adds it and it appears in the collection-room display.
- [ ] In the dark corridor, the Skillingsboller is on the cart, collectible in the pre-janitor window, gone after the janitor moves the cart.
- [ ] No treat anywhere stops Pip just by walking near it.
- [ ] `git diff` confined to the hallway treat removal, the cabin Smørbukk origin, any #25 fix, and the doc updates.
- [ ] #25 closed with the resolving commit SHA (or a "resolved by removal" note).
