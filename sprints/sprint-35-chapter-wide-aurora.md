# Sprint 35: Chapter-Wide Aurora — Porthole & Window Layer

## Goal
Add the faint aurora layer to the cabin, hallway, and grandparents'-cabin windows so the northern lights read as a chapter-wide atmospheric register, not an observation-deck exclusive.

## Why this sprint
Sprint 33 verification confirmed the observation deck's *full* aurora shipped (Sprint 27), but the **faint aurora layer for the hallway / cabin / grandparents windows is still unbuilt** — `ch1-ocean-night` has no aurora layer. Doc 03 already specs the aurora as chapter-wide, and the implementation approach is already defined. This sprint fills that one gap. It's the single most visible "the chapter feels finished" change, and it establishes the windows-aurora pattern every later chapter's port scenes will reuse.

---

## Context from design docs

From `03-art-and-aesthetic.md` § Aurora — chapter-wide atmospheric in Ch1:

> The northern lights are part of Chapter 1's atmospheric register, not a single-room exclusive feature. The aurora is visible through: the cabin porthole (faint reflection in the upper portion of the night-water view); the grandparents' cabin window (faint); the hallway portholes (faint reflection, all three instances).

> The aurora's intensity scales with the room's purpose: faint in the transit/domestic rooms; **full** in the observation deck.

> Implementation: each window/porthole scene gains an optional aurora layer in its `PORTHOLE_SCENES` config (or equivalent). The layer is drawn **behind the stars and water layers, at low alpha**. The observation deck uses a dedicated `drawAuroraScene` function with full parallax treatment.

> Bergen sits at ~60°N. The aurora is visible there, especially in winter. This is realistic, not invented.

From `03-art-and-aesthetic.md` § Porthole scenery system:

> Portholes render live scene layers via the `PORTHOLE_SCENES` registry, keyed by scene id. Each entry has a `layers` array; each layer has a `kind` and a `parallax` coefficient. Chapter 1 scene: `'ch1-ocean-night'` — three layers (sky-stars / horizon-line / water-waves). Star parallax ~0.008; horizon and water at 0 (time-based animation only). `drawPortholeScene` clips all layers inside the inner porthole radius; the brass frame is drawn after the clip restore so it sits on top.

From `observation-deck.md` (the *full* aurora, for palette/motion reference — **not** to be copied wholesale into the faint version):

> Aurora ribbons: cool greens (`#3a7048`, `#5a9068` highlights) and violets (`#5a3878`, `#7a4898` highlights), drifting slowly, two or three overlapping ribbon shapes at slightly different rates. The motion register is *very slow* — the aurora is breath, not movement.

---

## What to build

Add an **aurora layer** to the `ch1-ocean-night` porthole scene (and to the grandparents' window if it renders through a different path — see note below), following the approach doc 03 already specifies.

Design intent for the **faint** version (distinct from the deck's full treatment):

- **Drawn behind the stars and water layers, at low alpha.** It's a reflection/hint in the upper portion of the night-water view — a suggestion of green-violet light, not a feature. The viewer should feel it more than notice it.
- **Same palette family as the deck aurora** (cool greens `#3a7048`/`#5a9068`, violets `#5a3878`/`#7a4898`) but at much lower alpha so it reads as faint.
- **Upper portion of the view only** — the aurora sits high, above the horizon line, consistent with northern-lights placement.
- **Very slow drift**, time-based (consistent with the existing horizon/water layers at parallax 0). The faint aurora should not call attention to itself with motion.
- **Lives in the upper portion of the porthole clip region**, so the brass frame still draws on top per the existing clip pattern.

Apply it to all the Ch1 windows that show the night-ocean view:
- **Cabin 646 porthole** (post-Sprint-32 position).
- **All three hallway portholes**.
- **Grandparents' cabin window** — note this is a *rectangular four-pane wood window*, not a brass porthole, and per `grandparents-cabin.md` it currently renders as a static moonlight gradient rather than via `PORTHOLE_SCENES`. Decide the cleanest way to give it the same faint aurora: either route it through the scene system, or add an equivalent faint aurora draw to its static fill. Builder's call on the mechanism; the *result* (faint aurora visible in the grandparents' window too) is the requirement.

---

## Definition of done

- [ ] The cabin porthole shows a faint aurora in the upper portion of its night-ocean view.
- [ ] All three hallway portholes show the same faint aurora.
- [ ] The grandparents' cabin window shows a faint aurora consistent with the portholes.
- [ ] The aurora is clearly *faint* — a hint, not a feature — and visibly less intense than the observation deck's full aurora.
- [ ] The aurora draws **behind** stars/water and **inside** the porthole clip region; the brass frame/window frame still sits on top.
- [ ] Motion is very slow and time-based; it does not distract.
- [ ] The observation deck's full aurora is unchanged.

---

## Implementation notes

- Extend the `ch1-ocean-night` entry in `PORTHOLE_SCENES` with an aurora layer per the doc-03 pattern (new `kind`, low alpha, upper-region placement, slow time-based drift). The rendering code should not need restructuring — the registry is designed to take new layers without touching `drawPortholeScene`.
- For the grandparents' window, if it doesn't use `PORTHOLE_SCENES`, add a small equivalent faint-aurora pass to its existing window draw, reusing the same palette/alpha so the two read as the same sky.
- Reuse the deck aurora's color constants where practical so there's a single source of truth for aurora hues; the difference between faint and full should be alpha/scale, not different colors.
- Keep the single-warm-light rule intact: the aurora is cool, faint, and behind glass — it does not become a competing light source in these rooms. The nightstand lamp (cabin/grandparents) and sconces (hallway) remain the dominant warm light.

---

## Files to create or modify

- `game/index.html` — the `PORTHOLE_SCENES` `ch1-ocean-night` config (add aurora layer); possibly the grandparents' window draw function; possibly a shared aurora color constant.
- `art-checklist.md` — flip the chapter-wide aurora porthole-layer item from unbuilt to shipped; note it in the relevant room rows (cabin/hallway/grandparents).
- `10-visual-design-spec.md` — update the cabin/hallway/grandparents build-status notes to reflect the aurora layer now present.
- `06-roadmap-and-open-questions.md` — Sprint 35 Sprint History row. No new Decisions Log entry needed (this implements the existing doc-03 aurora spec); add one only if a mechanism choice (e.g. how the grandparents' window gets its aurora) is worth recording.

---

## Out of scope

- **The observation deck aurora** — already shipped (Sprint 27); do not touch it.
- **Props and treats** — cabin desk/washstand/drawer, hallway bulletin board, grandparents' armchair, kitchen copper pots, and the three treats are the *next* sprint (36).
- **The Bergen-departure porthole beat** — the open thread about the ship leaving the dock with passing scenery is separate, unscoped story content; not built here. (This sprint is the static-at-anchor aurora reflection, not departing scenery.)
- **Any change to the deck's full `drawAuroraScene`** beyond possibly sharing color constants.
- **New porthole scenes for later chapters** — Ch2+ window scenes are out of scope.

## Test checklist

- [ ] In the cabin, look at the porthole — a faint green-violet aurora hint sits high in the night-ocean view, behind the stars.
- [ ] In the hallway, all three portholes show the same faint aurora.
- [ ] In the grandparents' cabin, the window shows a matching faint aurora.
- [ ] Compare against the observation deck — the deck aurora is clearly fuller/brighter; the window auroras are clearly faint.
- [ ] The brass frames / window frame still render on top of the aurora (clip intact).
- [ ] The aurora drift is slow enough to be ambient, not distracting.
- [ ] The warm lamp/sconce is still the dominant light in each room.
- [ ] `git diff` is confined to the porthole/window rendering and the doc updates.
