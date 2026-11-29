# Sprint 32: Cabin 646 Layout Rebuild

## Goal
Recompact Cabin 646 from its current hallway-shaped footprint into a single-screen bedroom that matches the grandparents' cabin layout: Pip walks in, sees the mirror, then sees the bed to the right of the mirror.

## Prerequisite
**Sprint 31 (doc reconciliation) must be merged first.** Sprint 31 locks the shared-sleeping-cabin-layout rule into `cabin-646.md` and `10-visual-design-spec.md`. This sprint implements that rule in `game/index.html`. If Sprint 31 has not shipped, stop and flag it.

---

## The problem

Cabin 646 currently renders **hallway-shaped** — too long, with a stray door (the doctor's far door at world-x ~450) sitting mid-room, which makes the space read like a corridor segment rather than a bedroom. The collection-item coordinates and props are spread across a wide footprint (x=90 through x=690) consistent with that over-long room.

The grandparents' cabin (Cabin 644), by contrast, already reads correctly as a compact bedroom. It is the **reference layout** for all sleeping cabins.

---

## The shared sleeping-cabin layout (from the grandparents' cabin)

Per `grandparents-cabin.md` § Spatial layout — the canonical sleeping-cabin template:

- **Single-screen room. Camera does not scroll** — the cabin fits in the 480-px window.
- **Pip enters from the left**, at the left edge, facing right.
- **The bed runs along the right wall** — the right wall of 646 is the shared wall with 644.
- **The window/porthole and a standing figure live on the left side** (in 644, Dziadek at the window).
- **The nightstand sits between the bed and the left-side window**, holding the room's single warm-amber lamp.
- **End walls cap both sides** so the room reads as enclosed, not as a hallway segment.

Reference geometry from 644: Dziadek/window left (~x=160), nightstand center (~x=620), bed center-right (~x=560, `bedGW=158`). 646 is *slightly smaller* than 644 (per `cabin-646.md`: 644 is "slightly larger... wider playable space").

---

## Target layout for Cabin 646

Julia's locked spatial description: *Pip walks in, sees the mirror, then sees the bed to the right of the mirror.*

Mapping that onto the shared template:

- **Pip enters at the left edge**, facing right (matches 644).
- **The mirror is the first meaningful object** Pip sees — positioned left-of-center, on a wall where it reads as "the thing Pip looks into on the way in."
- **The bed is to the right of the mirror, running along the right wall** (the shared wall with 644). This is also the wall Pip *phases through* on first entry (arriving from 644) and the wall he panic-exits through at the end of Beat 5.
- **The porthole** (646 has a circular brass porthole, not 644's rectangular window) sits on the left side.
- **The entry door** (hallway door, world-x ~120 today) stays on the left wall as the return-visit entry.
- **The stray doctor's far door** (~x=450) must no longer read as a mid-room corridor door. See "The doctor's door" below — keep the doctor-exit cinematic working, but the door should not make the room read as a hallway.

The exact new world-x coordinates are the builder's to set, sized to the recompacted single-screen footprint. The *relationships* above are the spec; the pixel values follow from the new room width.

---

## The doctor's door (do not break the cinematic)

The doctor-exit cinematic (Sprint 14, one-shot, `cabinState.doctorSeen` gate) requires a far door the doctor walks to and exits through on first entry. Per `cabin-646.md`: doctor appears center-room, walks to the far door, exits, door closes.

**Requirement:** preserve the doctor-exit cinematic exactly. But the far door should be positioned/treated so that in normal room mode it reads as an ordinary cabin feature, **not** as the kind of mid-corridor door that makes 646 feel like a hallway. Options for the builder (pick what reads best in the compact room): place it on a short end wall, treat it as visually recessed/closed set-dressing, or relocate it within the recompacted footprint so long as the doctor's walk-and-exit still plays cleanly. It remains **non-interactable** and **non-glowing** (no permeable-surface amber glow — per the Sprint 25 glow rule, the doctor's door correctly has no glow).

---

## Collection-item coordinate reflow

Cabin 646 is the collection room. The Ch1 item placements are currently keyed to the old wide footprint (`cabin-646.md` § collection room):

| Item | Old position | Reflow to |
|---|---|---|
| `smorbukk` | (90, FLOOR_Y−4) | left-floor near the entry door, in the new footprint |
| `bamsemums` | (340, FLOOR_Y−30) | low surface between mirror and porthole, in the new footprint |
| `skillingsboller` | (200, 40) float-required | ceiling-tucked, y≤80, between the child's drawing and the mirror |
| `observation-deck-treat` | (690, FLOOR_Y−25) | nightstand beside the bed (bed now on the right wall) |

Keep the *intent* of each placement (the rationale lines in `cabin-646.md`) and re-key the world-x/y to the recompacted room. The reserved future-chapter zones (Ch3–Ch5+ item positions in the same doc) reflow on the same principle — update those reserved coordinates too so they stay sensible in the new geometry.

**Builder's discretion (per Sprint 31 Decision A):** furniture, exact treat positions, and decor within the shared layout are yours to set sensibly. Julia tweaks in-browser afterward. The fixed requirements are: shared bedroom layout, mirror-then-bed-to-the-right reading order, working doctor cinematic, and items that land in plausible spots.

---

## Things that must keep working after the rebuild

- **First-visit entry via the shared wall** (phase-through from 644, arriving left side facing right) — `cabinState.doctorSeen` gates the doctor cinematic on this entry.
- **First-visit panic exit** — wall-phase back to the hallway at end of Beat 5 (not through the door).
- **Return-visit entry** — silent open of the hallway door at world-x ~120 (no dialogue, ever).
- **Mirror cinematic** (Cinematic 2, melt) on approach with `↑`; post-cinematic ghost-face reflective state persists.
- **Bed reveal** (Beat 5) and post-reveal made-bed state (`cabinState.bedRevealed`).
- **Collection-item inspection** — short italic flavor line, no memory replay, no notebook write, no state change.
- **The child's drawing inspectable** on the wall.
- **Entry door warm-amber glow** (permeable) per the Sprint 25/26 glow rule.

---

## Definition of done

- [ ] Cabin 646 renders as a single-screen, non-scrolling bedroom that reads as a *bedroom*, not a hallway.
- [ ] On entry, Pip is at the left edge facing right; the mirror is the first object he encounters; the bed is to the right of the mirror along the right (shared) wall.
- [ ] The room has capped end walls; no mid-room door reads as a corridor door.
- [ ] The doctor-exit cinematic still plays correctly on first entry and never replays after `doctorSeen`.
- [ ] All four Ch1 collection items appear at sensible reflowed positions and inspect correctly.
- [ ] First-visit shared-wall entry, first-visit wall-phase panic exit, and return-visit silent door entry all work.
- [ ] Mirror cinematic, bed reveal, and post-states all work as before.
- [ ] Entry door glows warm-amber; doctor's door does not glow.

---

## Files to create or modify

- `game/index.html` — the cabin draw function(s) (`drawCabin` / cabin object placement), the cabin room dimensions/width constant, collection-item coordinate table, doctor-cinematic positioning, entry/exit trigger points.
- `cabin-646.md` — update the recorded prop coordinates and room-width notes to match the rebuilt geometry (doc follows code here, since Sprint 31 already locked the *rule*; this records the *built values*).
- `06-roadmap-and-open-questions.md` — Sprint 32 Sprint History row; Decisions Log entry recording the rebuilt cabin geometry (the actual coordinates chosen).

---

## Out of scope

- **Dark-corridor lighting** — Sprint 33.
- **Character sprites / Erik's face render** — Sprint 34.
- **The grandparents' cabin** — it is the *reference*, not a target. Do not modify 644 (its "second bed / wardrobe / armchair" open question is separate and not part of this sprint).
- **The Bergen-departure porthole beat** — logged as an open thread in Sprint 31; not designed or built here.
- **New furniture beyond making the room read as a furnished bedroom** — builder adds sensible period props at discretion; no new specced furniture list.
- **Any change to Cinematics 6a/6b.**

---

## Test checklist

- [ ] Load the game, reach Cabin 646 via the first-visit shared-wall phase-through. Pip arrives left, facing right. Doctor cinematic plays once.
- [ ] Visually confirm the room reads as a compact bedroom: mirror encountered first, bed to its right on the shared wall, no hallway feel, no stray mid-room corridor door.
- [ ] Approach the mirror with `↑` — Cinematic 2 plays; afterward the mirror shows the ghost-face.
- [ ] Trigger the bed reveal (Beat 5); confirm post-reveal made-bed state.
- [ ] Panic-exit at end of Beat 5 — Pip wall-phases back to the hallway (not through the door).
- [ ] Re-enter via the hallway door (world-x ~120) — silent open, no dialogue, doctor cinematic does not replay.
- [ ] Inspect each of the four collection items — correct italic flavor line, item sits in a sensible spot, float-required Skillingsboller still needs float.
- [ ] Confirm entry door glows amber; doctor's door does not.
- [ ] Confirm camera does not scroll in the cabin.
