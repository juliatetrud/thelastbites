> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# Cabin 646

Pip's cabin aboard the Mnemosyne. The room he doesn't quite want to enter. He starts the chapter in the hallway and finds the cabin later; the bed contains a lump under the covers that he chooses not to investigate until the mirror forces him to.

## Purpose

Two roles, played in sequence:

1. **First visit (Beat 2)** — Pip enters the cabin he just learned is his. The lump in the bed registers as ambient dread. He can leave without investigating. The room communicates "this is your room, and something here is wrong, but you don't have to look yet."
2. **Return visit (Beat 3)** — After the grandparents' cabin lands its gut-punch, the cabin's mirror and bed glow with elevated breadcrumb auras. Pip approaches the mirror; the truth lands. The bed reveal follows. The cabin becomes the room where Pip realizes what has happened.

Between those two visits the player understands the cabin shifted from "Pip's room" to "the room where Pip's body is." The cabin's draw state changes after the bed-reveal cinematic: the lump is removed (the body lives in the player's head, not on screen), and the mirror's reflective surface permanently shows Pip's ghost-face.

## Cabin 646 as the collection room (Sprint 23 canon)

New canon as of 2026-05-22: items Pip collects throughout the game appear physically in Cabin 646 and accumulate visibly across all chapters. Re-entering 646 — either via the shared wall on first visit or via the hallway door on return visits — shows the accumulated items.

This turns Cabin 646 from "the room where the bad reveal happens" into "the room that fills up as Pip remembers more." A quiet visual arc that mirrors his journey across the game. The cabin is the only place where the player can *see* their cumulative inventory laid out in the world (the notebook tracks the same data textually).

**The principle is locked.** Implementation specifics were filed as Open Questions in Sprint 24 and locked in Sprint 25 — see "The collection room — Pip's mnemonic gallery" section below.

## The collection room — Pip's mnemonic gallery

*Placement coordinates locked Sprint 25 (2026-05-23). Supersedes the Sprint 24 open questions on item placement, inspection behavior, and door visual cue.*

Each collected item has a fixed world-x/y position keyed by item id. Returning players always find each item in the same spot. Items are scattered with narrative rationale — placed where they make sense given their source, not grouped by chapter or category.

### Ch1 item placements (reflowed Sprint 32, 2026-06-02)

Room width changed to 480px (single-screen, no scroll) in Sprint 32. All x coordinates below are confirmed built values.

| Item id | World-x | Y | Rationale |
|---|---|---|---|
| `smorbukk` | 100 | FLOOR_Y - 4 | On the floor near the entry door, as if Pip dropped it on the way in. |
| `bamsemums` | 238 | FLOOR_Y - 30 | Set on a low surface between the porthole (x 190) and mirror (x 280), the way Henrik left it. |
| `skillingsboller` | 155 | 40 | Ceiling-tucked near the child's drawing (x 160). Float-required (y <= 80). |
| `observation-deck-treat` | 345 | FLOOR_Y - 25 | On the nightstand beside the bed (bed starts at x 360). |

**Confirmed furniture map (Sprint 32 compact footprint):**
- Left wall cap: x 0-36
- Entry door: x 94-126 (world-x 110-ish, center ~120; warm-amber glow)
- Child's drawing: x 150-170 (world-x 160)
- Porthole: x 181-199 (world-x 190, radius 18)
- Mirror: x 268-292 (world-x 280)
- Nightstand: x 322-342 (world-x 332, left of bed)
- Bed: x 360-460 (world-x 360, width 100)
- ~~Doctor-exit door: x 414-446 (world-x 430; recessed near right wall, not interactable, no glow)~~ **REMOVED Sprint G1b — Cabin 646 has no second door**
- Right wall cap: x 432-480

### Inspectable flavor lines (locked, implemented in Stage 2)

Inspecting a collected item in Cabin 646 fires a short italic narration line. No memory replay. No notebook write. No state change.

| Item id | Flavor line |
|---|---|
| `smorbukk` | *The Smorbukk wrapper is still sticky. He keeps it anyway.* |
| `bamsemums` | *The little foam bears, sitting in a row. Henrik left them where Pip would find them.* |
| `skillingsboller` | *Half a cinnamon bun. Wrapped in waxed paper. Someone meant to come back for it.* |
| `observation-deck-treat` | *Whoever forgot it left their warmth in the wrapper.* |

`skillingsboller` at y=40 requires Pip to be airborne (`pip.float.altitude > 0`) to inspect. If Pip approaches from the floor, the item sparkles but inspection does nothing.

### Future-chapter zone reservations (not locked — reflowed Sprint 32)

Coordinates updated to the 480px compact footprint. Starting points only; locked when each chapter is implemented.

| Chapter | Zone description | World-x approx | Notes |
|---|---|---|---|
| Ch2 (Tallinn) | Near entry door, floor level | ~120-160 | Left-side floor area |
| Ch3 (Southampton) | Bed surface | ~370-450 | On the bed itself |
| Ch4 (Türkiye) | Floating zone above mirror | ~280, y<=60 | Float-required |
| Ch5 (South Africa) | Behind bed-leg silhouette | ~360-380, low | Partially obscured by bed frame |
| Ch6 (Indonesia) | Porthole sill | ~190 | On the porthole rim |
| Ch7 (Brazil) | Floating zone, upper-right | ~430-460, y<=60 | Float-required |
| Ch8 (Greenpoint) | Center floor | ~240 | Deliberate prominence |

Specific coordinates locked when each chapter is implemented.

## Shared sleeping-cabin layout rule (Decision A, 2026-06-02)

All sleeping cabins aboard the Mnemosyne — Cabin 646, Grandparents' Cabin 644, and any future sleeping cabin — use the **same room footprint as the grandparents' cabin**: a compact, single-screen *bedroom*, not a hallway-length corridor segment. The grandparents' cabin is the reference standard for cabin proportions.

Furniture, windows, treats, props, and decor vary freely per cabin. The shared element is the layout/footprint and the "this is a bedroom" read, not the contents.

**Current bug:** Cabin 646 currently renders hallway-shaped — too long, with layout cues that make it read as a corridor. It must read as a compact bedroom. **Locked spatial sequence:** Pip walks in → sees the mirror → the bed is to the right of the mirror. Implementation (recompaction) is Sprint 32.

## Spatial layout

Single-screen room. **Camera does not scroll — room width = 480px = canvas width, camX always 0 (Sprint 32).** All world-x coordinates are also screen-x coordinates.

- **First-visit entry — shared wall from grandparents' cabin (Beat 6 continuation):** Pip phases through the shared wall between cabin 644 and cabin 646. He arrives on the left side of the room, facing right. The shared-wall entry point is distinct from the hallway door — there is no visible door frame; it is simply the wall. The doctor-exit cinematic fires immediately on this first entry (`cabinState.doctorSeen` gates it).
- **Return-visit entry — hallway door at world-x `120`, silent open (Sprint 23 canon):** After Pip has entered and exited Cabin 646, the hallway door at world-x 120 is the return entry point. Width 32, height 110, top at y=58. Brass handle, kickplate. **No dialogue from the hallway side, ever** — no choice menu, no "Listen at the door." Pip walks up to the door from the hallway and it opens silently. The doctor-exit cinematic does not replay (`cabinState.doctorSeen === true`).
- **First-visit exit (panic exit, Sprint 23 canon):** Pip exits Cabin 646 by **phasing through the wall back to the hallway**, not through the cabin door. Per Julia's canonical beat-order paragraph: *"Spooked, he runs through the wall into the hallway."* The current Sprint 11 implementation glides Pip through the door; rework to wall-phase egress lands in Sprint 24.
- **Return-visit exit:** through the hallway door at world-x 120. No prompt; the door opens on approach.
- **The former doctor's exit door (world-x `430`/`450`) has been REMOVED (Sprint G1b).** Cabin 646 has no second door. The doctor-exit cinematic still plays (the doctor fades into the right wall), but there is no door drawn. Any door appearing at world-x 430 or thereabouts is a bug. The `doctorExit.doorOpen` flag is retained in state but does not affect rendering.
- **The cabin has end walls** (Sprint 11): a 36-px left wall cap at world-x `0` and a 48-px right wall cap at world-x `ROOM_W`. The cabin reads as enclosed, not as a hallway segment. Both walls have rivet strips.
- **A small brass plaque on the right wall** reads "CABIN 646."

Camera does not scroll — the cabin fits in the 480-pixel window.

## Parallax layers

The cabin is single-screen, so no foreground/background parallax is needed in the traversal sense. However, the wall-panel system uses **half-speed scrolling** (`panelOffset = (camX * 0.5) % panelSpacing`) inherited from the hallway draw pattern. This is visually inert when the camera doesn't move, but consistent with the corridor system.

## Lighting

- **Wall gradient:** lifted cool blue (`#1e2e54` at top, `#2e3e72` middle, `#1e2e54` bottom). Dim but legibly lit.
- **Ambient edge darkening:** a radial gradient pulls the room's corners into deeper shadow, focusing visual weight at center.
- **Color register:** cool-base palette per `03-art-and-aesthetic.md` — no warm pools except the porthole's moonlight (cool itself, but distinct from the wall blue).

## Props and inspectables

All positions are world-x coordinates in cabin room space.

### Bed (inspectable)

- **Position:** world-x somewhere left-center; runs along the wall. Specific bedGW/bedH constants in `drawCabin`.
- **Pre-reveal state (default):** A long lump under the covers, drawn as two layered curves in `rgba(20,18,48,0.45)` and `rgba(50,46,88,0.55)`. The lump suggests a small body — slightly larger toward where a head would be. No facial features, hair, or limbs drawn. The lump is implied, not displayed.
- **Post-reveal state (after Sprint 11 bed-reveal cinematic, `cabinState.bedRevealed === true`):** The lump is not drawn. The bed appears made.
- **Aura:** Standard warm-amber aura, baseline ~0.15. **Not breadcrumb-elevated by default.** After grandparents' cinematic plays (Sprint 11), the aura becomes breadcrumb-elevated to ~0.45 with slow pulse, signaling "come back to this."
- **Inspect dialogue (pre-reveal, italic):** *I wonder what that lump is. Maybe I don't want to know.*
- **Inspect dialogue (post-reveal, italic):** *Hmm, my old bed.*

### Mirror (inspectable)

- **Position:** world-x `280`, on the wall opposite the bed. Frame width 24, height 32, hung at eye-height (`baseboardY - 32 - 24`).
- **Frame:** dark wood/bronze (`#3a2810`) with brass corner rivets.
- **Pre-cinematic reflective surface:** dark blue (`#182038`) with a faint highlight sheen at the top.
- **Post-cinematic reflective surface (`cabinState.mirrorRevealed === true`):** cool-white tint (`#8ab8d8`) with a small Pip-ghost outline drawn inside the mirror — head and body shape in `rgba(240,248,255,0.9)`.
- **Aura:** Standard until grandparents' cinematic plays; then breadcrumb-elevated alongside the bed.
- **Interaction:** Triggers Cinematic 2 (mirror melt) on approach with `↑`. The cinematic runs once; the post-cinematic state persists.

### Child's drawing on wall (ambient, possibly inspectable)

- **Position:** world-x `160`, on the wall.
- **Identifying detail per Sprint 11:** a small framed child's drawing — a boat at sea, crayoned bright. Pinned to the wall panel.
- **Purpose:** marks this as Pip's specific room. Babcia packed it for him.
- **Inspectability status:** ambient/decorative in current code. If we want it inspectable for treats/notebook purposes, that's a small addition — flag for later decision.

### Porthole (inspectable)

- **Position:** world-x `380`, radius 18.
- **Treatment:** `drawPorthole(phSX, 58, 18, { moonlight: true, divider: true })`. Brass ring, dark glass, pane divider, moonlit night-water beyond.
- **Inspect dialogue:** Roman narration then a Pip line:
  > *Through the porthole, dark water sparkles and dances in the lights of a far shore. Norway, the brochure had said. The first stop.*
  > PIP: *"I never even got to see it."*

### Door — entry/exit (no dialogue from hallway side; silent transition)

- **Position:** world-x `120` (entry door, the one from the hallway). The far door at `450` is the doctor's; not interactable.
- **Visual:** standard cabin door — wood, brass fittings.
- **Interaction from hallway side:** none on first encounter (silent set-dressing per Sprint 23). Return visits: silent open on approach, room transition into the cabin. No dialogue, no choice menu.
- **Interaction from inside cabin:** standard room transition back to the hallway on return-visit exits. First-visit exit (the panic exit at end of Beat 5) is a wall-phase per the Sprint 23 canonical beat order, not a door exit.
- *(Historical: a three-choice Sprint 02 dialogue ("Try the handle / Press your ear / Wait") and a Sprint 14 "Listen at the door / Not now" choice menu both formerly lived on the hallway side of this door. Both are retired as of Sprint 23 — see Decisions Log 2026-05-22. Code strip lands in Sprint 24.)*

## NPCs present

**None during normal gameplay.** The cabin is a solo space.

**Exception: doctor-exit cinematic (one-shot, Sprint 14).** On first entry to the cabin after grandparents' cinematic plays, a doctor sprite appears center-room and walks to the far door (world-x `450`), exits, and the door closes behind him. Pip is at the entry side, watching silently. Player input is locked for ~3s during the cinematic. After it plays once, `cabinState.doctorSeen = true` and the cinematic never replays.

## Ambient life

The cabin is unusually still. No echo-creatures, no drifting dust visible in current code. Two ambient elements:

- **Wall panel rivets:** small dark circles repeating along the wall panels at standard intervals. Static.
- **Floor planks:** the standard `drawFloorPlanks` treatment with cabin-specific line color (`rgba(18,30,58,0.24)`).

If we want to add ambient life later — drifting dust, a slow gravitational drift of cool particles — that's a polish pass, not a Ch1 requirement.

## Treat placement

**One treat lives here:** a cabin treat — early in the chapter, accessible as a replay-reward.

- **Status: Shipped Sprint 36.** Smørbukk (Norwegian caramel toffee log, yellow wrapper) sits on the nightstand surface at world-x **332** — the nightstand prop Sprint 32 added.
- **Visibility:** the warm collect-aura is visible from chapter start. The treat is not collectible until `↓ COLLECT` is taught in the kitchen with Bamsemums (`requiresVerbLearned` gate in `tryCollect`). On replay, the player returns and presses ↓ to collect it.
- **No under-bed drawer.** OQ #3 is retired — the drawer is not built; the nightstand is the canonical origin (locked decision, Sprint 36).
- **After collection:** the Smørbukk appears in the collection-room display at world-x 100, FLOOR_Y−4 (near the entry door, "as if Pip dropped it on the way in") via `getCabinCollectionObjects`. Flavor line: *"The Smørbukk wrapper is still sticky. He keeps it anyway."*

## Porthole scene

The porthole shows the **Ch1 ocean-night scene** registered in `PORTHOLE_SCENES['ch1-ocean-night']`:
- `sky-stars` layer (slow camera drift, indigo gradient + 9 seeded stars)
- `horizon-line` layer (dark band, slow sine pulse)
- `water-waves` layer (dark base, 3 drifting streaks, occasional warm-amber shimmer)

The shimmer is the only warm note in the cabin. Atmospheric, not directive.

## What this room communicates

The first time Pip enters, the cabin is **unfinished, intimate, slightly wrong.** The lump in the bed is the wrongness; Pip can choose not to confront it. The room reads as *his* — the child's drawing, the porthole onto the Norway he was coming to see — but it has a quiet weight he's pretending isn't there.

The second time Pip enters, the cabin is **the room that holds the truth.** The auras have pulled him back. The mirror is unavoidable. The bed waits.

After both cinematics, the cabin is **empty in a new way** — Pip understands, the player understands, and the room becomes a place Pip can revisit but doesn't need to return to. Subsequent visits can be plain; the freight has been carried.

## Visual research references

From `design-docs/visual-research-tracker.md` (Ch1 section):

- **Cabin 646 interior — early 1900s liner stateroom:** Mid-range stateroom (not first-class palatial, not steerage). Bunk or single bed with brass fittings, washstand, oval or rectangular wall mirror, porthole, small writing desk, wood paneling, brass sconce. Cunard/White Star period interiors as reference.
- **Ship porthole — brass-rimmed, ocean-night view:** Round brass-rimmed porthole with heavy hinged glass and iron clasp.
- **Northern lights / aurora over the Mnemosyne:** Green-and-violet aurora ribbons over dark ocean. (Currently the porthole shows only night-water + stars; aurora is reserved for the observation deck. Decide later whether faint aurora belongs in the cabin porthole or is observation-deck-exclusive.)

## Open questions

1. ~~**The washstand and writing desk**~~ **Resolved Sprint 31 (2026-06-02):** Builder's discretion within the shared-bedroom layout (Decision A). Sprint 32 implements the recompaction; furniture choices are fine-tuned in-browser afterward. These specific fixtures are not required — the bedroom read is what matters.

2. ~~**Aurora in the porthole.**~~ **Resolved Sprint 31 (2026-06-02):** Builder's discretion. A faint aurora reflection in the cabin porthole is acceptable; it does not dilute the observation-deck aurora moment because the deck's aurora is far more prominent and full-layered.

3. ~~**Bedside drawer.**~~ **Resolved Sprint 36 (2026-06-03):** No drawer. Smørbukk sits on the nightstand (world-x 332) — locked decision. Sprint 31 authorized "elsewhere within the shared layout"; Sprint 36 locked the nightstand specifically.

4. ~~**Inspectable child's drawing.**~~ **Resolved Sprint 31 (2026-06-02):** Builder's discretion. If adding a short inspect narration line ("*Babcia made me pin it up.*") is practical during Sprint 32, include it; otherwise defer to Sprint 34 polish.
