# Sprint 43: Bergen Scenery Art — Chapter 1 Interior Window Views

## Goal
Replace the rough placeholder Bergen scene with finished, beautiful art for what Pip sees through the ship's windows in Chapter 1 — Norwegian night sea, fjord silhouettes, moonlit water, aurora — riding the parallax engine built in Sprint 42.

## Tone & creative license
*The Last Bites* is spooky, humorous, and warm (Aesthetic Rule 11). This is the world outside Pip's window on the night he leaves the only home he's known — and he doesn't yet fully understand he's died. The register here is **quiet wonder shaded with melancholy**: the Norwegian coast at night is genuinely beautiful, and Pip is sailing away from it forever. Lean into that — it should be lovely enough that the player pauses at a window. Warm, not grim. Bring real craft to the fjords and the water; this is the chapter's signature ambient view. License in the *how*; flag anything that fights the locked layer model.

## Prerequisite
Sprint 42 (the parallax scenery engine) must be merged — it shipped at `26b4393`. This sprint authors the *content* (the `SCENERY_SETS['ch1-bergen']` layers) on the engine; it does not change the engine's architecture.

---

## Locked decisions (this session)

1. **Departure is a cold-open cinematic (Sprint 44), not interior scenery.** The fully-docked Bergen harbor — the ship at the dock, beginning to move, the low horn — lives entirely in the Sprint 44 opening cinematic, *before* Pip wakes. **It is NOT part of the interior scenery.**

2. **Pip never sees docked Bergen from inside (decision (a)).** By the time Pip is awake and walking, the ship is already underway. Every interior window view is **"receding / open water"** — never the static docked harbor. So the interior scenery set should **drop the harbor state**; the art is the open-sea-and-fjords view from the start of interior play.

3. **What Pip sees through the windows:** dark Norwegian night sea, **fjord/mountain silhouettes** receding on the horizon, **moonlight on the water**, the **faint aurora** up high (already a layer), and optionally a **last far-off glimmer of Bergen's shore lights fading out early** in interior play — a final glimpse before open water, then gone. After that: open sea and fjords.

4. **Same engine, finished art.** This sprint makes the existing six-ish layers *beautiful*; it does not add engine capability.

---

## What to build

Author the finished `SCENERY_SETS['ch1-bergen']` layer art (replacing the rough placeholder shapes from Sprint 42):

- **Sky** — deep Norwegian night: indigo deepening to near-black up high, a touch of cold violet near the horizon. The bed the other layers sit against.
- **Aurora** (existing `aurora-ch1` layer) — keep faint, slow, high; verify it still reads well against the finished sky. Greens/violets per the locked palette.
- **Stars** — cold-white, sparse, slow drift; a scatter across the upper sky.
- **Fjord/mountain silhouettes** (distant, slowest parallax ~0.06) — layered dark mountain forms receding into haze, the unmistakable Norwegian coast profile. Two or three depth-ranks of silhouette if it reads well (far ridge paler/hazier, near ridge darker) — this is where the "fjord" identity lives. **This is the signature layer; give it the most craft.**
- **Midground** (~0.16) — under decision (a), this is no longer "docks." It's the near-coast detail that drifts past: small dark islands/skerries, a distant lighthouse blink, maybe the faint silhouette of another far-off vessel. The **last far-off Bergen shore-light glimmer** lives here and **fades out early** in interior play (a brief poignant glimpse, then open water). Keep it sparse.
- **Water** (foreground, fastest ~0.32) — dark sea with **moonlight glinting on the swell**, slow wave motion, the cold shimmer of a northern night ocean. The moonlight path is the warmest thing in the view (still cool overall).

Motion: all of it **slow and ambient**, ship-travel-driven (per the engine). The sea should feel vast and quiet, not busy.

## State handling
- **Drop the placeholder "harbor" state** from the interior set (the harbor is now Sprint 44's cinematic). Interior play begins in (and largely stays in) the open-water/fjord view.
- Keep the engine's state *capability* intact (it's the all-chapter foundation) — just don't use a docked-harbor state for Ch1 interior. The midground shore-light glimmer can use a brief early state or a fade-on-progress, builder's choice, to give that "last glimpse then gone" feeling.

## Definition of done

- [ ] The Ch1 interior window view is finished, beautiful art — not placeholder blocks.
- [ ] Fjord/mountain silhouettes read unmistakably as the Norwegian coast and carry real depth (the signature layer).
- [ ] Moonlit water with slow swell reads as a cold northern night sea.
- [ ] The aurora and stars sit well in the finished composition.
- [ ] No fully-docked Bergen harbor appears in any interior window (that's the cold-open's job).
- [ ] An optional last shore-light glimmer fades out early, then open water — if included.
- [ ] All windows/portholes (cabin, grandparents', hallway) show this finished scenery via the Sprint 42 reveal; frames still on top.
- [ ] Motion stays slow, ambient, ship-travel-driven; scenery stays cool (never a room's dominant light).
- [ ] The observation deck's full aurora (separate system) is untouched.

## Files to create or modify
- `game/index.html` — the `SCENERY_SETS['ch1-bergen']` layer art (the `_drawSceneryLayer` cases for the Ch1 layer kinds); drop the docked-harbor interior state.
- `03-art-and-aesthetic.md` — note the finished Ch1 Bergen scenery (fjord/water/aurora treatment) as the reference example of an authored scenery set for future chapters.
- `art-checklist.md` — flip the Ch1 scenery from placeholder to shipped.
- `06-roadmap-and-open-questions.md` — Sprint 43 Sprint History row; Decisions Log entry (Ch1 interior scenery = open-water/fjord only, no docked harbor (decision a); harbor moves to Sprint 44 cold-open; departure is a cold-open beat with low horn). Note Sprint 44 (departure cinematic) as queued.

## Out of scope
- **The departure cold-open cinematic** — exterior ship at dock, the horn, the cast-off — is **Sprint 44**. This sprint is interior window scenery only.
- **The ship's exterior design** — deferred to Sprint 44 (needs the "boat design" conversation).
- **Other chapters' scenery sets** — Ch2–Ch8 author their own later on this same engine.
- **The big interactive cabin window** (the "beauty of the fjords" inspect line, removing the old porthole) — that's the Cabin 646 rework sprint; this scenery is what that window will reveal, but the window interaction itself is built there.
- **Engine changes** — Sprint 42 built the engine; this is content only.

## Test checklist
- [ ] Open the cabin, grandparents' cabin, and hallway — each window shows the finished Bergen night sea, not placeholder blocks.
- [ ] The fjord silhouettes read as the Norwegian coast and show depth (far ridges hazier, near darker, different parallax speeds).
- [ ] The moonlit water has slow, believable swell.
- [ ] No docked harbor appears in any interior window.
- [ ] If the shore-light glimmer is included, it fades out early into open water.
- [ ] Aurora and stars read well in the finished scene.
- [ ] Motion is slow and ambient; scenery never lights the room.
- [ ] Deck aurora untouched; windowless rooms unchanged.
- [ ] `git diff` confined to the Ch1 scenery layer art and the noted docs.
