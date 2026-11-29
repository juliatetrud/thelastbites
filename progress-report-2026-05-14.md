> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# The Last Bites — Progress Report
*Generated 2026-05-14 from repo state. Read-only audit.*

---

## 1. Sprint Inventory

| Sprint file | Status | Evidence |
|---|---|---|
| `sprint-00-art-pipeline-test-patu.md` (root, not in `sprints/`) | **Specced, not started** | Spec landed in commit `5f99758` (2026-05-14). No commit for art output; no assets in `game/assets/` matching the naming convention. The CSS-div Pätu in `pip-patu-register-a.html` predates the spec; the art pipeline test itself was never run. |
| `sprint-01-foundation-scaffold.md` | **Shipped** | `669b951` "Sprint 01: foundational architecture (#6)" 2026-05-13 |
| `sprint-01.5-pip-sprite-rig.md` | **Shipped** | `d57ab62` "Sprint 01.5: Pip sprite rig and direction-flip (#7)" 2026-05-13 |
| `sprint-02-dialogue-system.md` | **Shipped** | `f751f42` "Sprint 02: dialogue system and first inspectable objects (#8)" 2026-05-13 |
| `sprint-02_5-dialogue-zone-and-float.md` | **Shipped** | `bba1ba8` "Sprint 02.5: dialogue zone, float capability, dev flag (#9)" 2026-05-13 |
| `sprint-03-hallway-and-passenger.md` | **Shipped** | `972c472` "Sprint 03: hallway room, multi-room architecture, passenger NPC" 2026-05-13 |
| `sprint-04-grandparents-cabin.md` | **Shipped** | `ae7c7a6` "Sprint 04: grandparents' cabin, cinematic system, door trigger" 2026-05-13 |
| `sprint-04-helga-detector-cleanup.md` | **Shipped** | `9b120ba` "Sprint 04-helga-detector-cleanup: propagate Helga→Pätu rename" 2026-05-13 |
| `sprint-05-music-and-italics.md` | **Shipped** | `05963dd` "Sprint 05: music system + italics audit" 2026-05-13 |
| `sprint-06-visual-primitives-and-polish.md` | **Shipped** | `c007931` "Sprint 06: visual primitives, contrast lift, hallway boat polish" 2026-05-13 |
| `sprint-07-chapter-1-content-patch.md` | **Shipped** | `71eb164` "Sprint 07: Chapter 1 content patch — voice rules reconciliation" 2026-05-13 |
| `sprint-08-component-scale-reference.md` | **Shipped** | `8823c08` "Sprint 08: component scale reference — doc 09, visual chart, doc hygiene" 2026-05-14 |
| `sprint-08_5-scale-reconciliation.md` | **Shipped** | `40209af` "Sprint 08.5: scale reconciliation, sparkle redesign, cinematic scale spec" 2026-05-14 |
| `sprint-09-character-visual-identity.md` | **Specced, not started** | Spec landed `5f99758`. No `game/character-gallery.html` exists. No relevant code in `game/index.html`. |
| `sprint-10-fullscreen-padding.md` | **Specced, not started** | Spec landed `5f99758`. No fullscreen toggle code in `game/index.html`; `F` key is not bound. |

**Summary:** 11 sprints shipped, 3 specced and not started (Sprint 00, 09, 10). No partially-shipped sprints — everything that started has landed cleanly.

---

## 2. Codebase State

### `game/index.html` — the playable prototype

Single-file vanilla JS, 2900+ lines. Internal canvas 480×270, scaled to viewport. Current state:

**Rooms implemented (3):**
- `cabin` (960px wide) — Pip's starting room. Three inspectables: door (3-choice interaction, phases through), porthole (atmospheric), bed (atmospheric). Cabin door triggers hallway transition; bed shows the body hint.
- `hallway` (1440px wide) — Ship corridor with boat-flavor kit (riveted panels, portholes at x=350/650/1000, brass fittings). Four inspectables: bulletin board, luggage cart, flickering sconce (electricity foreshadow), grandparents' door (phases through → grandparents cinematic → grandparents room). Passenger scripted walk fires on first entry.
- `grandparents` (720px wide) — Four atmospheric inspectables: Babcia (3 lines, Polish farewell), Dziadek (3 lines), photograph (pierogi birthday memory), suitcase (his shirt).

**Systems implemented:**
- **Dialogue system** — typewriter reveal, line advancement (Space/Enter/↑), multi-choice selection (arrow keys + Space), closing fade.
- **Float ability** — Hold Space to rise (max 75px altitude), release to descend. Story-gated; `?dev=1` unlocks immediately. Dev mode logs to console.
- **Room transitions** — Fade-to-black (600ms cycle) between rooms; entry position per edge.
- **Cinematic system** — Named scenes, full-canvas render over room, dialogue typewriter integration, 1.2s post-final-line hold, ESC to skip, `cinematic.played` tracks session history. One cinematic implemented: `grandparents` (Babcia and Dziadek grieving, Pip watching).
- **Music system** — Two `<audio>` elements crossfade (1.2s). Tracks: stowaway-polka (main/all rooms), chefs.mp3 (reserved), monster-1/2.mp3 (reserved). Toggle (`♪` button) persists via `localStorage`.
- **Object aura / sparkle** — `drawObjectAura()`: always-on warm-amber radial glow, distance-driven intensity (30px radius), sparkle particle at ≤18px. Suppressed during dialogue.
- **Pip sprite rig** — Three-layer: `drawPipBody()` / `drawPipEyes()` / `drawPipMouth()`. Blink cycle driven by `pip.eyes.openness`. Direction flip via `ctx.scale(-1,1)`. Current canonical size: `PIP_H=40` (38–44px, 0.35–0.40 door-height).
- **NPC draws** — `drawPassengerBody()` (scripted walk, ~62px), `drawBabcia()` (~60px, sob-bob), `drawDziadek()` (~66px, still), `drawCinBabcia()` / `drawCinDziadek()` (cinematic versions, smaller — canonical per Sprint 08.5 spec change).
- **Visual primitives library** — `drawShipPanel`, `drawBaseboard`, `drawFloorPlanks`, `drawPorthole`, `drawSconce`, `drawBrassFitting`, `drawDoor`.
- **Controls strip** — Context-sensitive HTML overlay (room / room-floatable / dialogue / cinematic modes).

**Not yet implemented in game/index.html:**
- Strength/lives/journal UI (specced in `03b-ui-spec.md`, scaffold constants not present)
- Radio room, dark corridor, kitchen (rooms 4–6 of Chapter 1)
- Float discovery beat (Beat 8 story-gate not wired — float currently always unlocked via dev flag only)
- Phase-through-wood ability story unlock (phases through mechanically but no story beat)
- Electricity ability
- Any port chapter content
- Camera-zoom infrastructure for cinematics

### Other files in `game/`

| File | Purpose |
|---|---|
| `game/scale-reference.html` | Visual chart of all canonical components at door-fraction scale, beside a 110px reference door. Updated Sprint 08.5 to new canonical pixel sizes. Source of truth for "does this look right?" during sprite work. |
| `game/assets/audio/` | Four `.mp3` tracks: `stowaway-polka.mp3`, `chefs.mp3`, `monster-1.mp3`, `monster-2.mp3`. All loaded. `chefs` and `monster` are wired but reserved (no in-game trigger yet). |
| `game/character-gallery.html` | **Does not exist.** Sprint 09 deliverable. |

### `design-docs/`

| Doc | Last meaningful commit | Notes |
|---|---|---|
| `01-story-bible.md` | `378e095` (2026-05-13) — narrative voice locked | Core canon. 8-chapter arc, character backstories, tone. |
| `02-game-design.md` | `5f99758` (2026-05-14) — batch spec upload | SCUMM-style interaction model, two-stat journal, chapter rhythm. |
| `03-art-and-aesthetic.md` | `40209af` (2026-05-14) — Sprint 08.5 | Scale Anchor table (updated), three registers, Pip spec, color tokens, new §Interactable object affordances. Cinematic scale spec replaced with camera-zoom convention. |
| `03b-ui-spec.md` | `5f99758` (2026-05-14) — batch upload | Full UI chrome spec: dialogue, strength, lives, journal, pause, title, chapter card, death sequence, game-over, mobile. None of this is built yet beyond the dialogue box and controls strip. |
| `04-chapter-01-cabin-646.md` | `5f99758` (2026-05-14) — batch upload | Beat-by-beat Chapter 1 outline. Beats 1–4 are playable; Beats 5–15 are specced but not built. |
| `05-tech-architecture.md` | `5f99758` (2026-05-14) — batch upload | Single-file architecture rationale, render pipeline, sprite-rig pattern, transition system. |
| `06-roadmap-and-open-questions.md` | `40209af` (2026-05-14) — Sprint 08.5 | 3 new Decisions Log entries. Open questions still live (see §3 below). |
| `07-sprite-and-animation-guide.md` | `4f9d0c9` (2026-05-13) — added | Tail vocabulary, body-language vocabulary, ghost-arm pattern, food-flow/belly-glow, shadow rule, direction-flip canon. |
| `09-component-scale-reference.md` | `40209af` (2026-05-14) — Sprint 08.5 | Character table updated, sparkle UI updated, Discrepancies section reworked (resolution status on all 12). |

Note: `08-character-reference-sheets.md` lives at the **repo root**, not in `design-docs/`. It was last touched in `5f99758` (2026-05-14 batch upload). The sprint specs note that doc 08 door-fractions will be updated in Sprint 09.

### `prototype/`

Contains `three-doors-demo.html` only. Last touched in initial commit `3a07b1a` (2026-05-13). Untouched since — preserved as the Register C CSS-div reference per project convention.

---

## 3. Open Items

### Decisions Log — most recent first

| Date | Decision (abbreviated) |
|---|---|
| 2026-05-14 | **Sparkle indicator redesigned.** Always-on aura, distance-driven intensity, sparkle at ≤18px. `drawObjectAura()`. |
| 2026-05-14 | **Cinematic scale unified with gameplay scale.** Camera-zoom convention replaces 0.75–0.90 cinematic allowance. Closes Discrepancies #5 and #6. |
| 2026-05-14 | **Scale anchor adjustments (Sprint 08.5).** Pip 0.35–0.40; Babcia ~0.55; Dziadek 0.60–0.65; Pätu 0.18–0.22; Iris 0.35–0.40; Pocong 0.70–0.85; Black Shuck 0.40–0.50; Haldjas 0.50–0.65 spread. |
| 2026-05-14 | **Component scale reference created.** `09-component-scale-reference.md` + `scale-reference.html`. |
| 2026-05-13 | **Narrative voice locked.** Third-person, active, present-tense. Open sub-question: first-person vs. third-person interior thoughts (not yet decided). |
| 2026-05-13 | **Scale anchored to door.** 32×110px canonical door. Everything else as door-fraction. |
| 2026-05-13 | **Phase-through-wood ability is narratively discovered at grandparents' door.** Cabin door placeholder stays. |
| 2026-05-13 | **Cinematic system established.** Named scenes, full-canvas render, typewriter dialogue, 1.2s hold. |
| 2026-05-13 | **Music system established.** Crossfade, `localStorage` toggle, browser autoplay gate. |
| 2026-05-13 | **Italics convention locked.** Italic = thought; roman = narration. |
| 2026-05-13 | **Float ceiling bumped to 75px.** Was 36px. |
| 2026-05-13 | **Three visual registers documented.** A (gameplay), B (cinematic/painterly), C (CSS-div prototype). |
| 2026-05-13 | **Sprite-rig layering pattern locked.** Body / eyes / mouth layers. |
| 2026-05-13 | **Multi-room architecture established.** `rooms` object, `startTransition()`. |
| 2026-05-13 | **Interaction model: SCUMM-style narration-and-choices (Flavor D).** |
| 2026-05-07 | Various gameplay mechanics locked (float, strength, lives, echo-creatures, snail chapter, chapter rhythm, etc.) |
| 2026-05-08 | Visual palette locked (deep moonlit blue base, warm-amber pools). Spirit color signatures. |
| 2026-05-09 | Chapters 2–8 outlined, all port chapters have outline docs in `chapter-specs/`. |

*(Full log is 60+ entries in `06-roadmap-and-open-questions.md`.)*

### Open questions still flagged in docs

**Story / Character:**
- Bergen recipe — original fish soup displaced; replacement not decided.
- Ch6 Indonesia — port, recipe, folkloric figure all open.
- Ch7 Brazil — port, recipe, folkloric figure all open.
- Erik's birthday chapter assignment (Ch6 or Ch7).
- Henrik photograph reveal chapter assignment (Ch6, Ch7, or Ch8).
- Task Pip completes to earn access to Henrik's quarters.
- Iris's wider Edwardian family meal beyond brussels sprouts.
- Babcia's final whisper (lean toward *"Filipek?"* but not locked).
- Chapter title convention retroactively applied to Ch1 and Ch2.
- Brittany's recipe, chef, and folkloric figure (entire chapter on hold).
- First-person vs. third-person for Pip's interior thoughts (flagged in Decisions Log entry for narrative voice).

**Gameplay:**
- Wordless traversal duration per chapter.
- Per-chapter puzzle designs (Ch2 done in `chapter-specs/`; others TBD per chapter).
- What specifically each monster gives up as a clue.
- Spider-bump vs. snail-slime drain rates.
- Whether chapters have collectibles.
- Chapter replay semantics.
- Paired-memory inventory interaction model for the finale.
- The climactic override puzzle — player-active vs. cinematic.

**Technical / Art / Audio:**
- Single-file vs. split architecture for production.
- Hosting.
- Mobile design confirmation.
- Accessibility.
- Finding the artist.
- Style guide / reference frames for the artist.
- Composer.
- Voice acting (probably not; Henrik "Så" flavor moment open).

### PROPOSAL PENDING markers (doc 09 Discrepancies section)

Three echo-creature size exceptions from Sprint 08 are **awaiting Julia's yes/no**:

- **#9 Echo-fish** — `art-asset-list.md` specifies ~28–32px vs. canonical 7–16px echo band. Proposed: keep at 28–32px with exception note (*"drift in mid-air rather than skitter"*).
- **#10 Echo-deer** — `art-asset-list.md` specifies ~44×40px vs. canonical 7–16px. Proposed: keep at ~40–44px (*"visibly crossing streets in traversal sections"*).
- **#11 Echo-cats** — `art-asset-list.md` specifies ~24px vs. canonical 7–16px. Proposed: keep at ~22–24px (*"recognizable cats, not vermin"*).

These three share the same "visible echo-creature" exception framing. None of these creatures are implemented yet; the decision affects `art-asset-list.md` prompt specs before Ch2+ art is commissioned.

---

## 4. Discrepancies

**Active discrepancies: none in game/index.html vs. docs.**

Sprint 08.5 resolved all 9 implementation discrepancies and 1 doc-fix discrepancy (#1–8, #12). The three echo-creature proposals (#9–11) are open questions, not implementation bugs — the creatures aren't built yet.

**One doc note worth flagging:**
`design-docs/06-roadmap-and-open-questions.md` §Near-term Roadmap was written before sprints 01–08.5 ran. The checkbox list there is stale — it shows Sprints 1–3 items as `[ ]` even though they've shipped. The Decisions Log (same doc) accurately reflects what's landed; the roadmap checklist doesn't. This is cosmetic, not a code problem.

**One structural note:**
`08-character-reference-sheets.md` lives at the repo root, not in `design-docs/`. Sprint 09's spec says it will add a section to that file. Doc 08's door-fractions for characters (Iris 0.40–0.45, etc.) predate Sprint 08.5's scale adjustments and haven't been updated yet — that update was explicitly deferred to Sprint 09 per the Sprint 08.5 spec.

---

## 5. What's Likely Next

In priority order, based on what's done and what the roadmap says:

**1. Confirm or reject the three echo-creature size exceptions (#9, #10, #11)**
Quick decision needed before any Ch2 art is commissioned. One yes/no per creature (or a blanket "fine, make a 'visible echo-creatures' exception tier"). No code involved. Takes five minutes.

**2. Sprint 09 — Character visual identity and gallery**
Fully specced. Builds `game/character-gallery.html` and locks design vocabulary (color signatures, silhouette tells, movement registers) for the full cast. Pilot batch: Pip, Pätu, Henrik present-day, Babcia, Erik ghost-form, the Pocong — fully designed and animated in canvas. This is the sprint that makes the cast visually real and reviewable. Doc 08 door-fractions get updated here.

**3. Sprint 10 — Fullscreen mode with decorative padding**
Fully specced. Purely front-end — F-key fullscreen toggle, canvas cap at 1440×810, extended film grain + stars + fireflies in padding area. No story work involved. Could run before or after Sprint 09 depending on priority.

**4. Remainder of Chapter 1 (Beats 5–15)**
The next story-forward work. In rough implementation order:
- Radio room and its interaction (Beat 5)
- Dark corridor + broken sconces + janitor scripted walk (Beat 7)
- Float discovery moment — wiring the story-gate for float ability (Beat 8)
- Kitchen room + Henrik (Beats 9–12)
- First-taste cinematic 6a (gravlaks) + 6b (lefse, partial-face Erik)
- Dock farewell cinematic
- Strength/lives/journal UI scaffold (the `03b-ui-spec.md` chrome that isn't built yet)

No sprint spec exists yet for this work. It could be one large sprint (all of Ch1 Beats 5–15) or several focused ones (radio room; dark corridor/float; kitchen/Henrik; cinematics). Depends on Julia's preferred pace.

**5. Sprint 00 — Art pipeline test (Pätu)**
The project's art pipeline has never been validated. Before commissioning any character art for Sprint 09 or beyond, running Sprint 00 would confirm the AI tool, workflow, and style-reference process. Could be folded into Sprint 09 (Pätu is in the pilot batch) or run as a lightweight pre-sprint. Either way, this is the current blocker for any Register B art.

---

*Report compiled from `git log`, `game/index.html`, `design-docs/`, `sprints/`, and `chapter-specs/` as of commit `40209af`. No files were modified.*
