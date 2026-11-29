# Sprint 27: Observation Deck

## Goal
Build Chapter 1's final room — the observation deck — as an explorable calm-down space with a slow aurora animation, ambient props, the Kvikk Lunsj treat, and a right-edge trigger that replaces the Sprint 26.5 end-of-sprint stub with a real transition into the (still-to-come) dock-farewell sequence.

## Status & dependencies
- This is the **last unbuilt room** in Chapter 1's canonical six-room layout: hallway → grandparents' cabin → Cabin 646 → dark corridor → kitchen → **observation deck**.
- The kitchen ships and the kitchen→deck stub already exists (Sprint 26.5 Stage B). This sprint replaces that stub's terminal "End of Sprint 26" screen with a real, explorable deck room.
- Cinematics 7 and 8 (dock farewell, Henrik's notebook offer) are **out of scope** — they come in Sprint 29 and will be triggered from this room's right edge. For now the right edge fades to a placeholder end-card (see Out of scope).
- This is documentation-faithful to `design-docs/observation-deck.md` and `design-docs/10-visual-design-spec.md` (Chapter 1 — ship-shared section). Read both before starting.

## Definition of done
- Pip transitions from the kitchen's right edge into a new `observationDeck` room (replacing the `triggerDeckStub()` terminal stub).
- The room renders: cool desaturated deck interior (no warm light source — this is Ch1's only un-warmed room), a wide curved viewport along the top half, and a slow-drifting aurora animation visible through it.
- The aurora animates: layered cool-green and violet ribbons drifting at a *very slow* cycle (~15–30s), over a near-static deep-sky layer with faint seeded stars. Motion is slower than the porthole water — "breath, not movement."
- Three ambient props are drawn at their doc-specified world-x positions: two benches (~160, ~460), a coiled rope (~280), a brass telescope (~540).
- The aurora is inspectable via `↑` near the viewport, firing the Beat 11c narration line (below). Re-inspectable.
- The **Kvikk Lunsj** treat (locked, Decision 3) is placed and collectible via `↓`, with collect aura, completing Ch1's four-treat set. It registers in the notebook and appears in Cabin 646's collection room at its reserved placement.
- Walking off the **right edge** triggers a transition (placeholder end-card for now; Sprint 29 will replace it with Cinematic 7).
- Pip can stand in the room indefinitely. No puzzle, no NPC, no urgency.
- Save/load: reaching the deck and collecting the treat round-trip correctly through the existing save system.
- Doc 06 Sprint History row + Decisions Log entry (if any new decision is settled). Per CLAUDE.md: GitHub parent issue opened at start, closed with SHA. Commit AND push to origin.

## Context from design docs

From `design-docs/observation-deck.md`:
> The chapter's breath. Between Henrik's warmth and the dock farewell. A wide curved viewport, the aurora moving slowly across the dark sky, a few wooden benches, a coiled rope, a small telescope. Pip can stand here as long as he wants.

> Mechanically, this room is the chapter's **calm-down room**. After the dark corridor's puzzle work and the kitchen's emotional first-taste, the player needs a room with no urgency, no puzzle, no character demanding interaction.

Spatial layout (from the same doc):
- Side-scrolling room, ~600–800 px world width. Smaller than the hallway, bigger than the cabin.
- Pip enters from the **left** (from the kitchen). Per the doc's open-question resolution, the dreamier "wanders out and finds himself there" tone is preferred — a scripted fade/drift-up rather than a literal stairway. A simple transition (fade) is fine.
- Pip exits to the **right** — walking off the right edge begins the closing sequence.
- Curved viewport runs along the **top half**; deck interior occupies the **lower half**.

Lighting (cosmic, not domestic — this is the only Ch1 room with no warm light source):
- Wall gradient cool/desaturated deep blue-grey: `#1a2230` top, `#1e2638` mid, `#161e2c` bottom.
- Aurora cast: soft greens and violets fall on floor and benches as faint colored patches — touched by the sky, not "lit."
- No sconces, no lamps, no warm pools.

Aurora layers (from the doc):
- **Far (deep sky):** very dark indigo to near-black, occasional dim stars. Almost static.
- **Mid (aurora ribbons):** cool greens (`#3a7048`, highlight `#5a9068`) and violets (`#5a3878`, highlight `#7a4898`) drifting slowly. Two or three overlapping ribbon shapes at slightly different rates. Soft, painterly. ~15–30s cycle.
- **Near (viewport frame):** wooden mullions, brass fittings. Static.

Doc's resolved open questions to honor:
- **Aurora implementation:** a **new dedicated draw function** (e.g. `drawAuroraScene`), NOT an extension of the circular `PORTHOLE_SCENES` system — the viewport is wide and rectangular, a different aspect.
- **Treat:** **Kvikk Lunsj** — locked per the 14-decision reconciliation (Decision 3), the iconic Norwegian stargazer/hiker chocolate biscuit, "left by a stargazer."
- **Aurora is indifferent to Pip:** its motion does NOT respond to player position. That indifference is part of the room's meaning. Keep aurora motion independent of `pip.x`.
- **No NPCs, no echo-creatures, no flickering, no scripted walks.** The deck is the chapter's quietest room — empty *because* it should be empty.

Aurora inspect line (Beat 11c, verbatim from the doc):
> *Pip has never seen the northern lights before. He wonders if he would have, had things gone differently.*

From `design-docs/10-visual-design-spec.md` (Chapter 1 treats):
> 4. **Kvikk Lunsj** (Norwegian chocolate biscuit, left by a stargazer). Locked 2026-06-01 (Decision 3).

## Implementation notes
- **Read the live `game/index.html` first.** The room-dispatch pattern, `rooms` config object, `startTransition`, the draw-function-per-room convention, the treat/collectible system, and the inspectable-object system all already exist for the kitchen/cabin/hallway. Follow those patterns exactly — this room is structurally a sibling of the existing rooms, with a new draw function and a new aurora animation.
- **Replace the Sprint 26.5 stub.** The `triggerDeckStub()` function and its right-edge trigger in the kitchen (gated on `chapterState.nokkenStoryHeard`) currently fade to a terminal "End of Sprint 26" overlay. Change the kitchen right-edge trigger to `startTransition('observationDeck', 'fromLeft')` instead. The `#end-sprint-overlay` div and `triggerDeckStub()` can be removed OR repurposed — Claude Code's call, but the cleaner path is to remove the stub and let the deck be a real room. (If removing, confirm nothing else references them.)
- **New room registration:** add `observationDeck` to the `rooms` config with its world width (~700 px), `pipMinX`/`pipMaxX`, and an `objects` array (aurora inspectable + any inspectable props). Add it to the room-draw dispatch with a new `drawObservationDeck(ctx, camX)` function.
- **Aurora animation:** new `drawAuroraScene` (or inline within `drawObservationDeck`). Use the existing global time/elapsed accumulator the other animations use — do not add a new RAF loop. Two or three overlapping sine-driven ribbon bands with soft alpha falloff, phase-offset, very slow. Seeded static stars in the far layer (reuse the seeded-dot pattern from existing starfield/dust code if present).
- **Props:** simple procedural `fillRect`-based sprites per the doc's size hints (benches ~30×16, rope coil at ~280, telescope on tripod at ~540). Follow the existing prop-drawing conventions (screen-x = worldX − camX, cull off-screen).
- **Treat:** register Kvikk Lunsj in `observationDeckCollectibles` (mirror `kitchenCollectibles` from Sprint 26 Stage 3 — `id`, `kind: 'treat'`, `stomachValue`, `onCollect`, collect aura). Draw a new `drawTreatSprite` case for `'kvikklunsj'` (red wrapper, the iconic Kvikk Lunsj look — small rectangular biscuit bar). Ensure its Cabin 646 collection-room placement exists in `COLLECTION_PLACEMENTS` (the doc reserves the observation-deck-treat slot at nightstand ~x690).
- **Aurora inspectable:** an inspectable object near the viewport firing the Beat 11c line. Per the doc, optionally rotate through extra lines on re-inspect; a single static line is acceptable for this sprint (rotation can be a later polish).
- **No warm light:** double-check no warm-pool / sconce-glow helper is invoked in this room's draw. The aurora cast is the only colored light, and it's cool.

## Files to create or modify
- `game/index.html` — new `observationDeck` room (config, draw function, aurora animation, props, treat, aurora inspectable); rewire kitchen right-edge trigger; remove/repurpose the Sprint 26.5 deck stub.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row; Decisions Log entry if a new decision is settled (e.g. arrival-mechanism, aurora-line rotation).
- `design-docs/observation-deck.md` — update Status from "deferred" to "built (Sprint 27)"; resolve the open questions this sprint settles.

## Out of scope
- **Cinematics 7 and 8** (dock farewell, Henrik's notebook offer) — Sprint 29. For now the right edge fades to a simple placeholder end-card (e.g. "End of Chapter 1 — Sprint 29 will add the farewell"), reusing the existing transition/overlay machinery. Do NOT build the cinematics here.
- Wind/ambient audio — deferred to a sound-design sprint.
- Aurora-line rotation on re-inspect — optional, can be deferred; a single static line satisfies done.
- Telescope "far shore" inspect line — optional flourish; if included, keep it brief. The aurora is the required inspectable; the telescope/bench/rope inspectables are nice-to-have.
- Any Ch2+ content.

## Test checklist
- From the kitchen, after the Nøkken story, walking right transitions into the observation deck (not the old end-card stub).
- The deck renders cool and un-warmed; the aurora drifts slowly behind the viewport; stars are faintly visible; the motion is clearly slower than the porthole water.
- Aurora motion does not change when Pip walks toward or away from the viewport.
- Benches (~160, ~460), rope (~280), telescope (~540) are visible and positioned along the deck.
- `↑` near the viewport fires: *"Pip has never seen the northern lights before. He wonders if he would have, had things gone differently."* Re-inspectable.
- Kvikk Lunsj treat has a collect aura; `↓` collects it; +stomach; it appears in the notebook; returning to Cabin 646 shows it at its reserved collection-room placement.
- Pip can stand in the room with nothing demanding interaction — no NPC, no puzzle, no flicker.
- Walking off the right edge fades to the placeholder end-card.
- Clear localStorage, full run from chapter start: confirm the deck is reachable in canonical order and the treat persists across a save/reload.
