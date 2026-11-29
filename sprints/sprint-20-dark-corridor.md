# Sprint 20: Dark Corridor — Beat 8 implementation

## Documentation hygiene (applies to every sprint)

Every sprint in this project maintains the design docs as a first-class deliverable, not an afterthought. When a sprint creates, modifies, or supersedes anything that touches the canonical docs, those updates ship in the same commit as the sprint's primary work.

This sprint implements Chapter 1's Beat 8 (the dark corridor sequence) per the planning docs in `design-docs/`. The planning docs are source of truth. If implementation reveals a conflict between this spec and the design docs, **stop and ask** — don't drift silently.

---

## Goal

Build the dark corridor room and Beat 8 puzzle sequence: Pip enters a pitch-black service corridor from the hallway's far-right staircase, repairs a broken sconce to bring the lights on (electricity ability earned), discovers float by stepping on broken glass (float ability earned), finds an abandoned janitor's cart with a name tag, backtracks to Dziadek's radio in the grandparents' cabin to discover the radio's voice + use it to page J. Henriksen, returns to the dark corridor, and watches the janitor walk in, take his cart, and walk past Pip without seeing him. The stairwell descent to the kitchen becomes accessible (kitchen room itself is Sprint 21).

This sprint also adds Dziadek's radio to the grandparents' cabin and the descending staircase visual to the hallway's far-right dark zone — the two upstream prerequisites Sprint 19 flagged.

## Definition of done

### Sprint 19 upstream work (prerequisites)

- **Dziadek's radio** added to the grandparents' cabin at world-x ~200 on the windowsill. Small period-appropriate domestic radio, wooden-cased, 1900s-era Edwardian. Procedural draw is fine; commissioned art is a future sprint.
- The radio has **proximity-crackle behavior:** when Pip approaches within ~30 px in the grandparents' cabin (and `chapterState.radioDiscovered === false`), the radio crackles to life with a faint static sound. Audio is stubbed if no audio system exists — implement the *visual* register (subtle vibration or static-spark flicker on the radio sprite) even if audio is silent.
- The radio is **inspectable** with three dialogue states per `dialogue.md` § Beat 7:
  - **Pre-discovery (default):** `radio-discovery-node` — Pip inspects, his voice answers from the speaker, talk-through-speakers ability unlocks. Four lines.
  - **Post-discovery, pre-cart-found:** `radio-passive-node` — brief re-inspection line. (One-line stub fine: *"The radio hums quietly."*)
  - **Post-cart-found:** `radio-page-choice-node` — three choices: Listen / Page someone / Not now. Page sub-dialogue produces Pip's page line. After paging, `chapterState.janitorPaged = true`.
- **Descending staircase visual** added to the hallway's far-right dark zone (past world-x ~1320). Visible visual signal "this is where you go next." Pre-Beat-5 (mirror), the area is darkened and impassable (existing behavior preserves). Post-Beat-5, the staircase is visible but Pip is not yet drawn to it. Post-Beat-5 + post-mirror sequence, the staircase is the path to the dark corridor — walking onto it triggers the room transition.

### Dark corridor room

- A new room registered in `rooms`: `darkCorridor`. Side-scrolling, ~960 px wide. World-x layout per `rooms.md` § Dark Corridor:
  - Pip enters at the left edge (top of descending staircase from hallway side).
  - Working flickering sconce at world-x ~240.
  - Fallen sconce + broken glass at world-x ~420.
  - Janitor's cart at world-x ~840.
  - Stairwell descent (to kitchen) at world-x ~880, right end.

- The room has **two lighting states:** `dark` (pre-puzzle) and `lit` (post-puzzle). Per `rooms.md` § Lighting:
  - **Dark state:** wall gradient disabled or near-black. Only the working sconce at world-x ~240 (flickering weakly) and Pip's own faint aura (~30-40px radius around him) are visible. The fallen sconce, the broken glass, the cart, the stairwell — all invisible until Pip approaches them within his aura range.
  - **Lit state:** wall gradient lifts to a desaturated cool industrial palette (suggested: `#1e2438` top, `#2a3048` mid, `#1c2230` bottom). Restored sconces cast weak amber pools. Pip's aura is no longer load-bearing — the room is navigable.
  - The transition from dark to lit is a scripted ~1s sequence where sconces buzz on one by one along the corridor.

- The room renders the **standard half-speed wall-panel parallax** consistent with cabin/hallway, but with industrial palette tokens. Exposed pipes overhead are part of the wall art.

- A **single echo-mouse** (the chapter's pest per Sprint 19's one-pest-per-chapter rule) is visible in the lit state, scurrying along the baseboard near world-x ~600. Sparse — one mouse, deliberate. Drained-amber translucent, ~12 px wide. Touching it drains 1 strength point per the canonical echo-creature behavior (per `01-story-bible.md` Echo-creatures subsection).

### Broken sconce puzzle (Puzzle 5 in `puzzles.md`)

- The fallen sconce at world-x ~420 has a breadcrumb-elevated aura visible within Pip's aura range when the room is dark.
- Inspect (`↑`) triggers `sconce-pre-puzzle-node` from `dialogue.md` § Beat 8 — three lines. After dismissing, a held-button puzzle interaction begins.
- **Held-button puzzle:**
  - The player holds `↑` for 1.5 seconds at full hold to complete.
  - Charge drains at 0.33/sec if `↑` is released — slower drain than fill, no fail state.
  - Visual feedback: spark intensity at the sconce scales with charge level. Sparks brighten as charge builds.
  - HUD prompt visible during the puzzle: *"Hold ↑"*.
- On success: scripted lights-on sequence plays. Sconces along the corridor buzz on one by one with ~0.2s offsets. Total ~1s. `chapterState.sconceFixed = true`. `pip.abilities.electricity = true`. After the sequence, two-line post-puzzle dialogue (`sconce-post-puzzle-node`) plays. HUD hint: *"Third ability earned. Hold ↑ near broken electricity."*
- After the puzzle, the room is permanently in `lit` state — re-entering shows the lit state from the start.

### Float discovery (Puzzle 6A in `puzzles.md`)

- Trigger: Pip walks past the broken-glass tile at world-x ~420 (just below the fallen sconce). Specifically: when `pip.x > 415 && pip.x < 425 && !chapterState.floatUnlocked && chapterState.sconceFixed`.
- **Involuntary float sequence:**
  - Player input is briefly suspended (~0.8s).
  - Pip's `pip.float.altitude` rises by `FLOAT_RISE_RATE * dt` for ~0.6s or until altitude reaches 30 px.
  - Pip's altitude then falls back to 0 at `FLOAT_FALL_RATE * dt`.
- On completion: `chapterState.floatUnlocked = true`, `pip.float.unlocked = true`. Two-line dialogue (`float-discovery-node`) plays. HUD hint: *"Fourth ability earned. Hold SPACE to float."*
- **Critical distinction from Beat 5 panic float:** This sequence *does* unlock the float ability. The Beat 5 panic was scripted-only; this one is the canonical unlock. Player can now hold Space to float ~1.5 character-heights for as long as the button is held.
- No tear-spray particles here — those are reserved for the Beat 5 panic glide.

### Janitor's cart + paging system (Puzzles 6B–6D in `puzzles.md`)

- The cart at world-x ~840 has a breadcrumb-elevated aura visible in the lit state.
- Inspect triggers `cart-inspect-node` — three lines. After dismissing, `chapterState.cartFound = true`. The aura on the cart elevates further; a new aura appears on Dziadek's radio in the grandparents' cabin.
- If Pip tries to interact with the cart again (or walks into it), a single-line dialogue plays: `cart-push-fail-node` — *"The cart is too heavy. Pip's hands pass through it."* The cart is impassable — Pip can phase-through (it's not metal in spirit), but he cannot move it.
- **Backtracking flow:** Pip walks back to the dark corridor's left edge, transitions to the hallway, walks left to the grandparents' cabin door, enters the room, walks to Dziadek's radio. The radio's inspection node now offers the paging choice (per the radio's state machine above).
- After Pip selects "Page someone," `chapterState.janitorPaged = true`.
- **Re-entry to dark corridor:** When Pip walks back to the dark corridor after paging, the janitor's scripted walk fires (see below).

### Janitor's scripted walk (Puzzle 6D in `puzzles.md`)

- Trigger: Pip enters the dark corridor while `chapterState.janitorPaged === true` and `chapterState.janitorWalked === false`.
- The janitor sprite enters from the left edge of the dark corridor (off-screen left, world-x ~-20). Walks rightward at standard NPC walk speed (~105 px/s, similar to the passenger).
- At the cart (world-x ~840), the janitor pauses for ~1.5s. The janitor's Norwegian mutter dialogue plays: `janitor-mutter-node` — one line: *"Hvor i alle dager…"*. No English subtitle (per the multilingual-dialogue rule for non-introductory lines).
- After the mutter dialogue dismisses, the janitor takes the cart handles. The cart now moves with the janitor as he reverses direction and pushes it back toward the left edge.
- The janitor walks past Pip if Pip stays in his path. The janitor's eye-line *never registers Pip* — visually, the janitor never glances at Pip even if they share screen position. This is the rule landing.
- Once the janitor + cart pass off-screen left (world-x ~-30), the walk ends. `chapterState.janitorWalked = true`. `darkCorridor.cartRemoved = true`. The cart no longer renders in the room.
- After a brief beat (~0.5s after the janitor exits), the post-walk reflection dialogue plays: `post-janitor-reflection-node` — two italic lines: *"No one can see me."* / *"(can they?)"*.
- **Player has movement control during the janitor's walk** — Pip can walk, but the janitor walks regardless. Important: the janitor's draw order is on top of Pip when their x-positions overlap (so Pip "disappears" behind the janitor briefly — visually communicating "you don't exist to him").

### Stairwell descent (Puzzle 7 trigger in `puzzles.md`)

- The stairwell at world-x ~880 in the dark corridor is **not interactive** until `chapterState.janitorWalked === true`.
- After the janitor's walk, the stairwell has an aura (standard inspect register, not breadcrumb-elevated — the player should already know where to go).
- Inspect or walk-onto triggers the room transition to `kitchen`. **Kitchen room implementation is Sprint 21** — for Sprint 20, the transition lands the player in a placeholder room (a simple dark-fill canvas with text *"End of Sprint 20. Kitchen coming in Sprint 21."*). The placeholder fades in, holds, and the test ends there.
- Player can return to the dark corridor (via walking left to the room's left edge → hallway) — the placeholder kitchen does not trap them. But there's no content there beyond the placeholder text.

### State flags introduced

These flags must be added to the existing `chapterState` and persisted via Sprint 17's save state system:

- `chapterState.radioDiscovered` — set to `true` after first radio inspection. Read by radio inspection nodes (state-gated dialogue).
- `chapterState.darkCorridorEntered` — set to `true` on first entry to dark corridor. Read by aura initial state for HUD hint updates.
- `chapterState.sconceFixed` — set to `true` after broken-sconce puzzle completion. Read by dark corridor render (lighting state) and broken-glass float trigger.
- `chapterState.floatUnlocked` — set to `true` after float-discovery sequence. Also sets `pip.float.unlocked = true`. Read by main input loop (Space to float).
- `chapterState.cartFound` — set to `true` after cart inspection. Read by radio inspection (page choice gate).
- `chapterState.janitorPaged` — set to `true` after paging via radio. Read by dark-corridor entry (janitor walk trigger).
- `chapterState.janitorWalked` — set to `true` after janitor's scripted walk completes. Read by stairwell descent (gate).

These flags get added to the `localStorage` save schema (Sprint 17 schema). The schema version field stays at v1 — these are additive flags, not breaking changes.

### Ability flags

- `pip.abilities.electricity` — new flag, set `true` by sconce puzzle.
- `pip.abilities.talkThroughSpeakers` — new flag, set `true` by radio discovery.
- Both flags exist for narrative consistency. They don't currently gate any other choices in Ch1 (the chapter's puzzles use them in scripted contexts, not in player-facing choice gates). They'll matter for future chapters.

### Dialogue nodes to add to `game/index.html`

Per `dialogue.md`, the following dialogue nodes need adding. Use the exact text from `dialogue.md` (marked **NEW** in that doc). The dialogue system in code (Sprint 02 + later) supports `lines`, `choices`, `onEnd`, `italic`, `speaker`. No system changes needed.

- `radio-discovery-node` (4 lines — Pip's voice answers from the speaker)
- `radio-passive-node` (1 line — brief re-inspect)
- `radio-page-choice-node` (1 line + 3 choices: Listen / Page / Not now)
- `radio-paging-node` (3 lines — Pip pages Henriksen)
- `radio-discovery-replay-node` (replays the original 4 lines on Listen choice)
- `sconce-pre-puzzle-node` (3 lines — Pip approaches the wires)
- `sconce-post-puzzle-node` (2 lines + HUD hint — lights buzz back on)
- `float-discovery-node` (2 lines + HUD hint — Pip didn't mean to do that)
- `cart-inspect-node` (3 lines — cart, name tag, how to get past)
- `cart-push-fail-node` (1 line — cart too heavy)
- `janitor-mutter-node` (1 line — Norwegian, no subtitle)
- `post-janitor-reflection-node` (2 italic lines — "no one can see me / (can they?)")

### NPC sprites

- **The Janitor** — Adult NPC scale (0.55-0.65 H, 60-72 px tall). Per `08-character-reference-sheets.md` (existing entry) + `art-checklist.md`: crew uniform with ship insignia, cap, work boots. Mop visible on the cart, not in his hand initially. Same of-this-world tone (`#2a2438`-ish) as the passenger and grandparents, not Pip's spectral palette. Procedural draw via new `drawJanitor` function. Mouth optional — no facial detail required since he doesn't speak with mouth animation (his Norwegian mutter is a quiet line).
- **Echo-mouse** — ~12 px wide, drained-amber translucent. Procedural draw. Skitters along the baseboard in straight short bursts (~80 px range), pausing between movements (~2-3s pause cycle).

### Doc updates

- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row for Sprint 20, plus a Decisions Log entry summarizing what shipped. Three Open Questions can be marked resolved: held-button puzzle interaction model (held ↑ for 1.5s), janitor walk location (dark corridor proper, hallway is offstage transit), float-discovery timing (separate trigger from electricity sequence).
- `chapter-specs/ch01-cabin-646-outline.md` Beat 8 section may need minor wording updates if implementation revealed any contradictions — but most of the Beat 8 outline is already accurate. Specifically: confirm that the "radio room" framing in any remaining text is replaced with "grandparents' cabin radio" per Sprint 19. Search for "radio room" / "radio operator" and patch.
- `design-docs/05-tech-architecture.md` may need a brief addition for the held-button-puzzle primitive if it's worth documenting as a reusable pattern. Optional — implementer's call.

### No regressions

- All shipped Sprint 1–19 behaviors still work. Specifically:
  - Cabin door gating (Sprint 14) still works.
  - Mirror cinematic + bed reveal + panic glide (Sprint 11) still works.
  - Grandparents' cinematic (Sprint 04 + 07) still works.
  - Sprint 17 save/load handles the new state flags correctly.
  - Float ability *cannot* be triggered before the broken-glass step. Holding Space pre-float-unlock does nothing.
  - Cabin's existing inspectables and treats logic still work.

## Out of scope

This sprint does **not** include:

- The kitchen room. Beat 9 onward is Sprint 21. The stairwell descent fades to a placeholder room.
- The Henrik sprite. (Sprint 21.)
- Cinematics 4–8. (Sprint 21.)
- The dock farewell or Nøkken glimpse. (Sprint 21.)
- The observation deck. (Deferred to a separate Ch1 polish sprint after Sprint 21.)
- Sprint 19 cabin updates (desk, washstand, under-bed drawer, child's drawing inspectability, porthole aurora layer). These are bundled into Sprint 21 since they're cabin work, not corridor work. **Exception:** Dziadek's radio in the grandparents' cabin and the descending staircase in the hallway *are* in scope here — both are prerequisites for Beat 8.
- Audio system. The radio's static crackle, the sconce-buzz, cart wheels rolling, and dripping water are flagged in `art-checklist.md` § Audio. Build audio stubs (`playSound(name)` no-op) so the calls are in place for a future sound-design sprint. Don't implement actual audio playback.
- Wall-decor inspectability and bulletin-board visual asset for the hallway. These are Sprint 19 items that ship in Sprint 21 alongside the cabin updates.
- The cabin treat (Smørbukk in the drawer), the hallway canonical treat, and the cleaning-cart treat. Sprint 21 or a later treat-sprint. The dark corridor as-built in Sprint 20 has *no collectible treats* — the cleaning-cart treat would normally go on the cart, but since the cart is removed by the janitor in this sprint's flow, the treat needs a return-pass mechanic that's better handled in a treat-focused sprint.

If implementation reveals one of these is unavoidable, **stop and ask.**

## Context from design docs

The five Ch1 planning docs are source of truth. Direct relevant sections quoted below for self-containment — the implementer should not need to flip between docs.

### From `design-docs/rooms.md` — Dark Corridor

> The chapter's first real puzzle room. Pitch black, broken, in disrepair. Where Pip earns electricity and float as full abilities, where the "no one can see me" rule lands its final confirmation, and where the chapter pivots from grief into discovery.
>
> [...]
>
> Side-scrolling corridor. Service-deck aesthetic — narrower than the passenger hallway, lower ceiling implied through tighter vertical framing.
>
> - **Pip enters from the left** via the dark zone transition from the hallway. The hallway's far-right dark zone is now passable; Pip steps from the polished passenger corridor into the rough service corridor and the camera shifts.
> - **The corridor runs right** for roughly ~960 px (suggested, smaller than hallway's 1440 — the dark corridor is less explorable, more puzzle-focused).
> - **The stairwell sits at the right end** of the corridor — a descending stair into the kitchen below. The stairs are visible but blocked by the janitor's cart pre-puzzle.
> - **The broken sconce sits roughly mid-corridor**, world-x ~`420`. Fallen from the wall, hanging by exposed wiring. Broken glass on the floor beneath it.
> - **The janitor's cart sits at the right end**, world-x ~`840`, blocking the stairwell descent.

### From `design-docs/beats.md` — Beat 8

> **Trigger:** Player walks through the hallway's far-right descending staircase (world-x `~1320+`) after Beat 5 has played. The staircase becomes navigable post-mirror; pre-mirror it's visually dark and impassable.
>
> [...]
>
> ### Phase 1: Dark corridor entry
> 1. Pip descends the staircase. Camera transitions to the dark corridor room.
> 2. The room is nearly black. Only a small radius around Pip is visible (his own faint aura ~30–40 px).
> 3. A single weakly-flickering working sconce at world-x `~240` is barely visible.
> 4. The fallen sconce at world-x `~420` is invisible until Pip approaches.
>
> ### Phase 2: Find the broken sconce
> 1. Pip walks right. Approaches world-x `~420`.
> 2. The fallen sconce becomes visible within Pip's aura. Breadcrumb-elevated aura on the sconce signals "this is what to do."
> 3. Inspect (`↑`) opens a small dialogue [...]
> 4. The held-button puzzle interaction triggers. (Mechanics in `puzzles.md`.)
> 5. On success: lights buzz back on. Wall gradient lifts. The corridor reveals itself.
> 6. **Third ability earned: flicker electricity.**

### From `design-docs/puzzles.md` — Puzzle 5 (broken sconce)

Held-button charge mechanic with no fail state, drains slower than fills. Full pseudocode in `puzzles.md`.

### From `design-docs/puzzles.md` — Puzzle 6 (float + janitor)

Four sub-phases (float discovery, cart inspection, radio paging, janitor walk). Each has explicit state machines and trigger conditions. Full pseudocode in `puzzles.md`.

### From `design-docs/dialogue.md` — Beat 7 + Beat 8 dialogue

All twelve dialogue nodes' verbatim text is in `dialogue.md` § Beat 7 and § Beat 8. Use the text exactly. The janitor's Norwegian mutter is `"Hvor i alle dager…"` — flagged in dialogue.md for native-speaker review but use as-is for this sprint; revision is a future patch sprint.

### From `design-docs/art-checklist.md` — Dark corridor props

Full props list with status flags. Tier 2 priority items per `art-checklist.md` § Build-sprint priority list.

### From `01-story-bible.md` — Echo-creatures: one species per chapter

> Each chapter features **one species** as its ambient ghost-vermin, deliberately. The species changes by chapter — never repeated, always specific. [...]
>
> **Chapter 1: echo-mice.** Small, ground-level, drained-amber translucent. They scuttle along baseboards in the dark corridor. They are unattended but not menacing — the chapter's only "small wrongness" beyond the cinematics.

## Implementation notes

### Room registration

Add `darkCorridor` to the `rooms` object alongside `cabin`, `hallway`, `grandparents`. Standard room shape — `pipMinX`, `pipMaxX`, `pipEntryX` (with `fromLeft` and `fromStairwell` keys), draw function reference.

### Lighting state

The two-state lighting (dark / lit) is the room's defining feature. Implement via a `darkCorridor.lit` flag that drives the draw function:

```
if (!darkCorridor.lit) {
  // Draw room as near-black with a small visible radius around Pip
  drawDarkOverlay()  // black fill with a soft-edged hole at Pip's position
  drawWorkingSconce(world-x 240)  // flickering, weak amber, only visible if within Pip's aura
} else {
  // Normal industrial-palette wall gradient + full prop rendering
  drawWallGradient(industrialPalette)
  drawAllProps()
}
```

The dark overlay should reveal items within ~30-40 px of Pip. As Pip walks past objects (broken sconce, cart, etc.), they become visible. The visibility falloff at the edges should be soft (radial gradient), not hard-edged.

### Held-button puzzle primitive

Worth implementing as a reusable primitive — future chapters will likely have similar mechanics. Suggested shape:

```
const heldButtonPuzzle = {
  active: false,
  buttonCode: 'ArrowUp',  // or any KeyCode
  chargeLevel: 0,
  fillRate: 1/1.5,        // seconds to fill (1.5s)
  drainRate: 1/3.0,       // seconds to drain (3.0s — slower than fill)
  onComplete: null,
}

startHeldButtonPuzzle(buttonCode, fillRate, drainRate, onComplete):
  heldButtonPuzzle.active = true
  heldButtonPuzzle.buttonCode = buttonCode
  heldButtonPuzzle.fillRate = fillRate
  heldButtonPuzzle.drainRate = drainRate
  heldButtonPuzzle.onComplete = onComplete
  heldButtonPuzzle.chargeLevel = 0
  showHUDPrompt('Hold ↑')

updateHeldButtonPuzzle(dt):
  if !heldButtonPuzzle.active: return
  if isHeld(heldButtonPuzzle.buttonCode):
    heldButtonPuzzle.chargeLevel += dt * heldButtonPuzzle.fillRate
    if heldButtonPuzzle.chargeLevel >= 1.0:
      heldButtonPuzzle.active = false
      hideHUDPrompt()
      heldButtonPuzzle.onComplete()
  else:
    heldButtonPuzzle.chargeLevel = max(0, heldButtonPuzzle.chargeLevel - dt * heldButtonPuzzle.drainRate)
```

For Sprint 20: only the broken sconce uses this. Built generically so Sprint 21 and beyond can reuse.

### Spark visual feedback during sconce puzzle

While the held-button puzzle is active, spawn spark particles at the fallen sconce position. Particle intensity scales with `chargeLevel`. Small white-amber pixel sparks (1-2 px each), random short trajectories away from the sconce, fade over ~0.3s. Spawn rate: ~`chargeLevel * 20` particles per second. At full charge, spark intensity should be dramatically visible.

### Lights-on scripted sequence

After the puzzle completes, run a 1-second sequence:

```
startLightsOnSequence():
  lightsOnSequence.active = true
  lightsOnSequence.elapsed = 0
  lightsOnSequence.sconcesLit = 0
  lightsOnSequence.totalSconces = 5  // suggested count

updateLightsOnSequence(dt):
  lightsOnSequence.elapsed += dt
  // Each sconce lights up at its own offset
  targetLit = floor(lightsOnSequence.elapsed / 0.2)
  while lightsOnSequence.sconcesLit < min(targetLit, lightsOnSequence.totalSconces):
    lightsOnSequence.sconcesLit++
    playSound('sconce-buzz')  // stubbed
    // The room gradually transitions from dark overlay to full lit gradient
  if lightsOnSequence.elapsed >= 1.0:
    darkCorridor.lit = true
    lightsOnSequence.active = false
    // Trigger post-puzzle dialogue
    showDialogue(sconce-post-puzzle-node)
```

Distribute the sconces along the corridor — suggested positions: world-x 100, 240 (the originally-flickering one), 420 (the broken one is repaired), 600, 800. The dark overlay fades out as more sconces light. At full lit state, the overlay is gone.

### Float discovery — distinct from Beat 5 panic float

The Beat 5 panic float (`mirrorBeat.panicPhase`) is a *one-shot scripted sequence with no ability unlock*. The Beat 8 float discovery *unlocks the ability* (`pip.float.unlocked = true`). Implement Beat 8's involuntary float as a separate sequence (`floatDiscovery` state object), not reusing `mirrorBeat`'s state — they're different beats with different state requirements.

```
floatDiscovery = {
  active: false,
  phase: 'none',   // 'none' | 'rising' | 'falling' | 'done'
  timer: 0
}

triggerFloatDiscovery():
  floatDiscovery.active = true
  floatDiscovery.phase = 'rising'
  floatDiscovery.timer = 0.6
  pip.float.altitude = 0
  // Player input briefly suspended via floatDiscovery.active check in input handler

updateFloatDiscovery(dt):
  if floatDiscovery.phase == 'rising':
    pip.float.altitude += FLOAT_RISE_RATE * dt
    floatDiscovery.timer -= dt
    if floatDiscovery.timer <= 0 || pip.float.altitude >= 30:
      floatDiscovery.phase = 'falling'
  elif floatDiscovery.phase == 'falling':
    pip.float.altitude -= FLOAT_FALL_RATE * dt
    if pip.float.altitude <= 0:
      pip.float.altitude = 0
      floatDiscovery.phase = 'done'
      floatDiscovery.active = false
      chapterState.floatUnlocked = true
      pip.float.unlocked = true
      showDialogue(float-discovery-node)
```

### Janitor sprite and scripted walk

`drawJanitor(ctx, x, floor, facing)` — procedural sprite, ~66 px tall (mid-band of Adult NPC scale). Crew uniform: short-sleeve work shirt or jumpsuit, cap, work boots. Color tone `#2a2438` family. No mouth animation needed — his Norwegian mutter happens as dialogue, not lip-synced.

The scripted walk uses a state machine similar to the passenger walk pattern (Sprint 03):

```
janitorWalk = {
  active: false,
  phase: 'none',   // 'entering' | 'paused-at-cart' | 'pushing-cart' | 'done'
  x: -20,
  facing: 'right',
  timer: 0
}

startJanitorWalk():
  janitorWalk.active = true
  janitorWalk.phase = 'entering'
  janitorWalk.x = -20
  janitorWalk.facing = 'right'
  janitorWalk.targetX = 840  // cart position

updateJanitorWalk(dt):
  if janitorWalk.phase == 'entering':
    janitorWalk.x += JANITOR_SPEED * dt
    if janitorWalk.x >= janitorWalk.targetX:
      janitorWalk.phase = 'paused-at-cart'
      janitorWalk.timer = 1.5
      showDialogue(janitor-mutter-node)
  elif janitorWalk.phase == 'paused-at-cart':
    if !dialogue.active:
      janitorWalk.timer -= dt
      if janitorWalk.timer <= 0:
        janitorWalk.phase = 'pushing-cart'
        janitorWalk.facing = 'left'
  elif janitorWalk.phase == 'pushing-cart':
    janitorWalk.x -= JANITOR_SPEED * dt
    darkCorridor.cartX -= JANITOR_SPEED * dt  // cart moves with janitor
    if janitorWalk.x < -30:
      janitorWalk.phase = 'done'
      janitorWalk.active = false
      darkCorridor.cartRemoved = true
      chapterState.janitorWalked = true
      setTimeout(() => showDialogue(post-janitor-reflection-node), 500)
```

Draw order during janitor walk: floor → background → cart → Pip → janitor (janitor draws on top of Pip when their x-positions overlap, communicating "you don't exist to him").

### Dziadek's radio — visual + behavior

The grandparents' cabin gets a new prop at world-x ~200 on the windowsill. Procedural draw via new `drawDziadekRadio(ctx, x, y)` function. Wooden-cased domestic radio, ~14 px wide × 18 px tall. Brass dials, single grill, period-appropriate (1900s Edwardian).

Proximity-crackle behavior: a passive update loop checks Pip's distance from the radio. When within ~30 px and `chapterState.radioDiscovered === false`, the radio renders with a subtle static-shimmer overlay (1-2 px white-amber flicker pixels). After discovery, the shimmer stops.

Inspection: standard inspectable. Add to `grandparentsObjects` array with three dialogue node states per the radio's state machine.

### Descending staircase visual

In the hallway's far-right dark zone (past world-x ~1320), add a descending staircase visual. Procedural via new `drawDescendingStaircase(ctx, x, floor)`. Narrow ship-stair style, ~77-99 px height per `09-component-scale-reference.md` (0.70–0.90 H). The staircase descends into darker pixels — the bottom is implied off-screen down.

Walkable region: when `cabinState.beatStage === 'post-bed'` (i.e., Beat 5 panic glide has completed), walking onto the staircase position triggers room transition to `darkCorridor`.

### Echo-mouse

`drawEchoMouse(ctx, x, floor, t)` — procedural sprite, ~12 px wide × 6 px tall. Drained-amber translucent (alpha ~0.5). Small ear-tufts, tail, four tiny legs. Simple scurry animation: idle pose, walk pose, idle pose. Walk cycle ~0.3s per leg pair.

Mouse AI: simple state machine. Walks in straight bursts of ~80 px, pauses for 2-3 seconds, walks again in the opposite direction. Stays within world-x 540-680 (~140 px range around its anchor point at world-x 600).

On collision with Pip (within ~10 px): Pip's strength drains 1 point. Briefly visible "echo touched" effect (faint amber pulse on Pip). The mouse continues its movement uninterrupted.

### Files to create or modify

**Modify:**

- `game/index.html` — significant additions:
  - New `darkCorridor` room registration in `rooms` object
  - New `darkCorridorObjects` array with sconce, cart, stairwell, mouse interactables
  - New draw functions: `drawDarkCorridor`, `drawDarkCorridorObjects`, `drawDarkOverlay`, `drawWorkingSconce`, `drawFallenSconce`, `drawBrokenGlass`, `drawJanitorCart`, `drawStairwellDown`, `drawJanitor`, `drawEchoMouse`, `drawDziadekRadio`, `drawDescendingStaircase`
  - New state objects: `darkCorridor.lit`, `darkCorridor.cartRemoved`, `darkCorridor.cartX`, `heldButtonPuzzle`, `lightsOnSequence`, `floatDiscovery`, `janitorWalk`, `echoMouse`, `radio.crackling`
  - New `chapterState` flags: `radioDiscovered`, `darkCorridorEntered`, `sconceFixed`, `floatUnlocked`, `cartFound`, `janitorPaged`, `janitorWalked`
  - New `pip.abilities` object with `electricity` and `talkThroughSpeakers` flags
  - New dialogue nodes (per dialogue.md § Beat 7 + Beat 8) added to the appropriate object arrays
  - `grandparentsObjects` array extended with `gp-radio` entry
  - `hallwayObjects` extended with descending-staircase trigger (region rather than discrete object — probably an `onPipPosition` check)
  - Save schema updated to include new state flags (Sprint 17 schema, additive)
  - Audio stubs (`playSound` no-op) for the audio cues flagged in art-checklist.md
  
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row + Decisions Log entry + mark three Open Questions resolved
- `chapter-specs/ch01-cabin-646-outline.md` — Beat 8 wording cleanup if needed (search for stale "radio room" references)

**No new files.** Single-file constraint holds.

## Test checklist

After implementing, Claude Code should walk through the chapter from cold load. Julia's job is the browser verification; Claude Code reports what it can verify by code reading.

### Pre-Beat-8 prerequisites (regression check)

1. **Hard reload starts in hallway.** Materialization plays. Opening narration dismisses. Player has control.
2. **Cabin door pre-grandparents'.** Listen at the door works. Doctor's voice plays. No "Go in."
3. **Grandparents' cinematic.** Inspect grandparents' door, phase-through, cinematic plays. Cabin door post-state shifts.
4. **Cabin entry post-grandparents'.** Doctor exit cinematic plays once. Mirror cinematic + bed reveal + panic glide work.
5. **Hallway return.** Pip ends in the hallway after panic glide.
6. **Dziadek's radio** (NEW). Return to the grandparents' cabin. Walk toward the windowsill. The radio is visible at world-x ~200. As Pip approaches within ~30 px, the radio shows a static-shimmer overlay (proximity crackle). Inspect: discovery dialogue plays. Four lines. `chapterState.radioDiscovered = true`. Shimmer stops permanently.
7. **Radio re-inspection.** Inspect again: passive node plays ("The radio hums quietly.").
8. **Descending staircase** (NEW). Walk to far-right hallway (past world-x ~1320). Staircase is visible. Walking onto it triggers room transition to dark corridor.

### Dark corridor

9. **Dark corridor entry.** Room transition completes. Camera shows mostly black with a small visible area around Pip. The working flickering sconce at world-x ~240 is faintly visible.
10. **Pip's aura reveals objects.** Walking right, the fallen sconce at world-x ~420 becomes visible. Beyond Pip's aura, the room is dark.
11. **Broken sconce inspection.** Approach the fallen sconce, press ↑. Pre-puzzle dialogue (3 lines) plays. After dismissing, HUD prompt *"Hold ↑"* appears.
12. **Held-button puzzle.** Hold ↑. Sparks brighten at the sconce position. After ~1.5 seconds of holding, the puzzle completes. Lights-on sequence runs (~1s, sconces buzz on one by one). Wall gradient transitions to lit state. Post-puzzle dialogue plays. HUD hint shows "Third ability earned."
13. **Hold-↑ drain test.** Restart sprint or repeat puzzle (use dev console to reset `chapterState.sconceFixed = false`): hold ↑ for 0.5s, release for 0.5s, hold for 0.5s, release for 0.5s — verify the charge doesn't complete (drain rate is slower than fill, but releasing keeps puzzle incomplete). Only continuous hold completes.
14. **Lit state.** Room is now fully visible. All props (cart, stairwell, echo-mouse, exposed pipes) are visible. The fallen sconce remains on the floor (the puzzle restored the wiring, not the fixture).
15. **Float discovery.** Walk right past the broken-glass tile at world-x ~420. Pip's involuntary float triggers — rises ~30 px, falls back. Player input briefly suspended. Float-discovery dialogue (2 lines) plays. HUD hint shows "Fourth ability earned. Hold SPACE to float." `pip.float.unlocked === true`.
16. **Float ability works.** Hold SPACE. Pip floats. Release. Pip falls. Standard float behavior.
17. **Echo-mouse.** Walk along the lower section of the corridor in lit state. A single echo-mouse skitters along the baseboard at world-x ~540-680. Touching it drains 1 strength point briefly.
18. **Cart inspection.** Approach the cart at world-x ~840, press ↑. Three-line dialogue plays. `chapterState.cartFound = true`. Cart's aura elevates further.
19. **Cart push fails.** Try to walk through the cart or interact further — cart-push-fail line plays. The cart is impassable; Pip can phase past it (it's not metal in spirit), but can't move it.
20. **Stairwell is locked.** The stairwell at world-x ~880 is not interactive yet. Approaching it does nothing.
21. **Backtrack to radio.** Walk back to the hallway, into the grandparents' cabin, to the radio at world-x ~200. The radio now has an elevated aura (cart-found state). Inspect: radio-page-choice-node plays. Three choices visible: Listen / Page / Not now.
22. **Page Henriksen.** Select "Page someone over the intercom." Three-line dialogue plays ending with *"His voice carries through the ship."* `chapterState.janitorPaged = true`.
23. **Return to dark corridor.** Walk back through hallway → dark corridor staircase. On re-entry, the janitor's scripted walk fires after ~0.5s.
24. **Janitor walk.** Janitor enters from left edge, walks right to the cart. Pauses at the cart for ~1.5s. Norwegian mutter dialogue plays (single line, no English subtitle).
25. **Janitor pushes cart.** After the dialogue dismisses, the janitor's facing flips to left, and he pushes the cart back toward the left edge. The cart moves with him.
26. **Janitor walks past Pip.** If Pip is in the janitor's path, the janitor draws on top of Pip (visually obscuring him briefly). The janitor's eye-line never registers Pip.
27. **Cart removed.** Once the janitor + cart exit off-screen left, `darkCorridor.cartRemoved = true`. The cart no longer renders.
28. **Post-walk reflection.** ~0.5s after the janitor exits, the post-janitor-reflection dialogue plays (2 italic lines: *"No one can see me."* / *"(can they?)"*).
29. **Stairwell unlocks.** The stairwell at world-x ~880 is now interactive. Walking onto it or inspecting triggers room transition to placeholder kitchen room.
30. **Placeholder kitchen.** A simple dark canvas with text *"End of Sprint 20. Kitchen coming in Sprint 21."* fades in. Player can walk left to return to the dark corridor.

### Save/load regression

31. **Save mid-Beat-8.** Trigger save (any beat exit). Reload page. Verify the chapterState flags persist: `radioDiscovered`, `sconceFixed`, `floatUnlocked`, etc. If saved after janitor walk, the cart should still be gone on reload.
32. **Save before paging.** Trigger save after cart found but before paging. Reload. Verify the radio still offers the paging choice; player can page successfully.

### Negative tests

33. **Pre-mirror staircase is blocked.** Reset save state. Walk to the hallway's far-right dark zone before completing Beat 5. The staircase visual is darkened or invisible; walking into the area returns no progress.
34. **Float doesn't work pre-discovery.** In dark corridor pre-puzzle, holding SPACE does nothing. Pip doesn't float.
35. **Sconce puzzle pre-completion.** If the player walks away mid-puzzle (releases ↑, walks away), the puzzle resets cleanly. No leftover state.

## Report back

After Sprint 20 lands, Claude Code reports:

1. **The dark corridor lighting transition.** Describe what the dark-to-lit transition looks like in one sentence. Confirm it reads as gentle (lights buzzing on one by one) and not as jarring (abrupt full-lit pop).
2. **The held-button puzzle feel.** Confirm the 1.5-second hold feels right at the puzzle moment — not too fast (frantic), not too slow (boring). Adjust drain/fill ratios if needed and note the final values.
3. **Float discovery vs. Beat 5 panic float — distinct?** Confirm the two sequences feel different to the player. Beat 5 = grief-led scripted with tears; Beat 8 = surprise-led discovery with ability unlock. They should not feel like a repeat.
4. **Janitor's walk pacing.** Confirm the janitor's pause-at-cart (1.5s) plus mutter dialogue creates the right "no one can see me" beat. The janitor should feel real, not robotic.
5. **Echo-mouse visibility.** Confirm the single mouse reads as "small wrongness" and not as "I missed something." Sparse, deliberate, atmospheric.
6. **Sprint 19 prereq work.** Confirm Dziadek's radio and the descending staircase landed cleanly. Specifically: the radio's proximity-crackle is visible (even without audio), and the staircase is readable as "this is the way forward."
7. **Any contradictions surfaced.** Specifically, anything in the planning docs that turned out to be wrong, ambiguous, or unbuildable. Flag these as patches for the doc patch sprint that will follow Sprint 21.
8. **Any new open questions surfaced during implementation.** Especially around the audio stubs, the held-button-puzzle primitive's reusability, or save-state schema additions.

Standing CLAUDE.md rules apply: no installs, no automated browser, in-browser verification is Julia's job. Stop and wait after committing and pushing.

