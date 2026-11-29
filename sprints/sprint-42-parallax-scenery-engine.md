# Sprint 42: Parallax Scenery Engine (All-Chapter Foundation)

## Goal
Build a reusable, multi-layer parallax background engine that renders behind every room and shows through all windows and portholes — proven with a rough placeholder Bergen scene — so every chapter can later plug in its own port scenery without engine work.

## Tone & creative license
*The Last Bites* is spooky, humorous, and warm (Aesthetic Rule 11). The scenery is the world breathing outside the ship — quiet, atmospheric, a little wondrous. This sprint is mostly architecture, but where the placeholder scene has any character, keep it gentle and lovely. License in the *how*; flag conflicts.

## Why this is its own sprint (architecture before content)
This is the **single most reused visual system in the game** — every chapter's windows will show port scenery through it. If the layer model is wrong, it's wrong in all eight chapters. So this sprint builds the *engine* with a **rough placeholder Bergen scene** (blocky fjord silhouettes, simple lights, flat water — not finished art) purely to prove the layering, scrolling, and window-reveal work. The *beautiful* Bergen art is a **separate later sprint** (the Ch1 scenery set). Get the mechanic provably right first; make it pretty second.

---

## Locked design (from this session)

1. **Per-chapter scenery sets, same engine.** The mechanics are identical every chapter; only the art content differs per port (Bergen fjords for Ch1, Tallinn for Ch2, etc.). The engine must load a chapter's scenery set as swappable data.

2. **Specific sequenced scenery, not endless scroll.** The scenery shows *specific things in sequence* as the ship travels — for Bergen: leaving the harbor (docks, lights) → open water → fjords. (This connects to the logged Bergen-departure beat; see "Departure sequence" below.) Not an infinite loop.

3. **Separate parallax layers.** At minimum: **distant horizon** (fjords/mountains, slowest) → **landscape/midground** (trees, houses, boats, moving faster) → **ocean/water** (foreground, fastest). Each layer scrolls at its own rate. Aurora (already built, Sprint 35) becomes a layer in this stack rather than a separate special case.

4. **All windows and portholes reveal the scenery.** The cleanest architecture (and the locked approach): the scenery renders as a **full-room background layer behind everything**, and the room's walls occlude it — so it shows through wherever there's glass (cabin window, grandparents' window, all hallway portholes, any future room's windows) automatically. Windows become cutouts, not individual mini-scenes.

5. **Foundation for all eight chapters.** Build the data structure so a new chapter = a new scenery-set definition, no engine changes.

---

## What to build

### The engine
- A **scenery-layer system**: a chapter scenery set is defined as data — an ordered list of parallax layers, each with a `kind`/content, a `parallaxFactor` (scroll-speed multiplier relative to ship travel), and a depth order. The renderer draws them back-to-front behind the room.
- A **ship-travel / scroll driver**: the scenery scrolls based on the ship's travel progress, *independent of Pip's room position* (the ship moves whether or not Pip walks). Slow, ambient motion — the world drifting past.
- **Window/porthole reveal via occlusion**: the scenery draws behind the room's wall layer; walls are opaque, glass is transparent, so scenery shows through every window automatically. Replace the per-porthole `PORTHOLE_SCENES` clip approach with this room-wide layer. (Verify the existing porthole brass frames and the grandparents' window frame still draw *on top* of the revealed scenery.)
- **Aurora integration**: fold the Sprint 35 `aurora-faint` layer into the new layer stack as one of the parallax layers, so it's part of the same system rather than a separate code path. Keep its faint, slow, behind-the-stars character.

### The placeholder Bergen scene (rough — proves the engine, not the art)
- A simple Bergen scenery set with the locked layers: blocky fjord/mountain silhouettes (distant), a few simple shapes for shoreline/houses/boats (midground), flat dark water with a moonlight glint (foreground), plus the aurora layer up high.
- **Explicitly rough.** Solid shapes, minimal detail. This is to *see the parallax work* — distant layer barely moving, midground moving more, water moving most. The finished fjord art is Sprint 43.

### Departure sequence (hook, not full build)
- The engine should support scenery that **sequences through states** (harbor → open water → fjords) tied to ship-travel progress, not just one static parallax field. For this sprint, build the *capability* (the scenery set can define ordered states, and travel progress advances through them) and prove it with two rough placeholder states (e.g. "at harbor" vs. "open water"). The actual Bergen departure beat (story placement, the ship casting off) is still an open thread — this sprint builds the engine hook it will plug into, not the beat itself.

---

## Definition of done

- [ ] A scenery set is defined as swappable data (layers + parallax factors + ordered states); a new chapter could add one without engine changes.
- [ ] Multiple layers scroll at different rates (distant slowest → water fastest), visibly demonstrating parallax depth.
- [ ] Scenery scrolls on ship-travel progress, independent of Pip's position in the room.
- [ ] Scenery shows through **all** windows and portholes in every room that has them (cabin, grandparents', hallway), via the behind-room-layer + occlusion approach.
- [ ] Window/porthole frames still render on top of the revealed scenery.
- [ ] The Sprint 35 aurora is now a layer in this stack, not a separate path; it still reads faint and slow.
- [ ] A rough placeholder Bergen scene demonstrates all of the above.
- [ ] The engine supports ordered scenery states (harbor → open water) advancing on travel progress, proven with rough placeholders.
- [ ] No regression: rooms without windows look unchanged; the deck's full aurora (Sprint 27) is untouched or cleanly migrated.

## Implementation notes
- Extend, don't fight, the existing render order. The current `PORTHOLE_SCENES` + `drawPortholeScene` clip approach is superseded by the room-wide background layer; migrate its content (stars, horizon, water, aurora) into the new layer stack. Keep the brass-frame-on-top draw order.
- The scenery layer renders **first** (back of the frame), then the room interior/walls, then props, then Pip, then frames/foreground. Windows are "holes" in the wall layer.
- Parallax factors are relative to ship-travel, a slow global progress value — not `camX` (Pip's room scroll). A room where Pip walks left/right may also parallax slightly with `camX` for interior depth, but the *scenery* motion is ship-travel-driven and ambient.
- Keep the warm-single-light rule intact: scenery is cool/ambient and behind glass; it never becomes a room's dominant light.

## Files to create or modify
- `game/index.html` — the scenery-layer engine; migration of `PORTHOLE_SCENES`/aurora into it; the room-wide background render; placeholder Bergen set; window-occlusion reveal.
- `05-tech-architecture.md` — document the scenery engine (data structure, layer model, scroll driver, window-reveal approach) as a core system.
- `03-art-and-aesthetic.md` — note the parallax scenery system as the canonical per-chapter background approach.
- `06-roadmap-and-open-questions.md` — Sprint 42 Sprint History row; Decisions Log entry (parallax scenery engine; per-chapter swappable sets; all-windows reveal via occlusion; aurora folded in). Note the Bergen departure beat remains an open story thread that will plug into the engine's state-sequence hook.

## Out of scope
- **The finished Bergen art** — fjord/harbor/light detail is Sprint 43 (Ch1 scenery set). This sprint's Bergen scene is deliberately rough.
- **The Bergen departure *beat*** (story: when/how the ship casts off, narration) — still an open thread; this sprint builds only the engine hook.
- **Other chapters' scenery sets** — Ch2–Ch8 author their own later; this sprint just makes that possible.
- **Furniture/set polish** — separate later sprint (and it depends on this one existing).
- **The big interactive cabin window** (the "beauty of the fjords" inspect line, removing the porthole) — that's part of the Cabin 646 rework, a later sprint; this engine enables it but doesn't build the cabin's specific window interaction.

## Test checklist
- [ ] Load a room with windows — scenery is visible through every window/porthole, with depth (layers moving at different speeds).
- [ ] Watch without moving Pip — the scenery still drifts (ship-travel-driven), slowly.
- [ ] Move Pip around — scenery motion is ambient/ship-driven, not locked to Pip's steps.
- [ ] Check the cabin, grandparents' cabin, and hallway — all reveal scenery through their glass; frames draw on top.
- [ ] The aurora still reads faint and slow, now as part of the layer stack.
- [ ] Rooms without windows are unchanged; the observation deck's full aurora still works.
- [ ] The placeholder advances through at least two scenery states on travel progress.
- [ ] `git diff` is confined to the engine, the migration, and the noted docs.
