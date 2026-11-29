# Sprint 30: Reactive SFX (Synthesized, Tier 1)

## Goal

Establish a sound-effects system parallel to the existing music system, synthesizing the core reactive feedback cues (collect, eat, notebook pulse, inspect, movement whisper, phase-through) entirely via the Web Audio API — no audio files — gated behind a separate SFX mute toggle.

---

## Definition of done

### A synthesized SFX system exists, parallel to the music system

- A single shared `AudioContext` is created (lazily, on first unlock) and reused for all SFX. No `<audio>` elements, no asset files.
- An `sfx` state object mirrors the shape of the existing `music` object: tracks `on` (player wants SFX?), `unlocked` (has first gesture fired?), `ctx` (the AudioContext), and a master `baseGain`.
- Each cue is a small function (`playCollectSfx()`, `playEatSfx()`, etc.) that builds and triggers an oscillator/gain graph and schedules its own teardown. No cue leaves a node running.
- All cues route through a single master `GainNode` so the toggle can mute everything by setting master gain to 0 (cues still "fire" silently — no branching needed at each call site).

### The SFX system shares the music system's unlock gate

- Browser autoplay policy blocks audio until a user gesture. The existing one-time `keydown` listener (`unlockMusic`) is the unlock point. SFX unlock piggybacks on the same gesture: when the gate fires, also create/resume the `AudioContext` and set `sfx.unlocked = true`.
- Before unlock, any `playXSfx()` call is a safe no-op (guard on `sfx.unlocked`).
- If the `AudioContext` is created in a suspended state, call `ctx.resume()` on the unlock gesture.

### A separate SFX mute toggle sits beside the music toggle

- A second small icon (suggest a speaker glyph, e.g. `🔊` / `🔈`, or a simple procedural speaker) sits in the top-right margin **outside the canvas**, immediately adjacent to the existing `♪` music toggle. Same visual language: ~24px, cool-palette color, full opacity (~0.85) when on, reduced (~0.35) with a diagonal slash when off.
- Clicking toggles SFX on/off. On → off sets master gain to 0; off → on restores `baseGain`.
- Hover tooltip via `title`: "Sound effects on (click to mute)" / "Sound effects off (click to play)".
- Mouse-only. No keyboard shortcut (keyboard stays reserved for play, matching the music toggle's rule).
- State persists across reload via `localStorage` under key **`tlb-sfx-on`** (parallel to `tlb-music-on`). Default on.

### Six Tier-1 cues are synthesized and wired

Each cue is a short, soft, warm-but-cool-palette UI sound. None should be sharp, loud, or "game-y." Volumes are low; these sit *under* the music, never over it. Exact synthesis params are the implementer's call — the brief below is the intent.

| Cue | Function | Trigger site (existing code) | Sound intent |
|---|---|---|---|
| **Collect** | `playCollectSfx()` | Pickup tween start, when `↓` collects a warm-humming collectible (Sprint 13 pickup path) | A soft, warm two-note rising blip (a gentle "pick-up" affirmation). ~150ms. The single most important cue — it lands the collect aura that's been silent. |
| **Eat** | `playEatSfx()` | The chained eating tween for a treat (Sprint 13, after the pickup tween, when stomach fills) | A soft, rounded "mmm" swell — a low sine that rises slightly and fades. ~250ms. Warm, contented, not a chewing crunch. |
| **Notebook pulse** | `playNotebookSfx()` | `pulseNotebookIcon()` (fires on both collect-arrival and save) | A very quiet, dry tick/tap — the sound of a page or clasp. ~80ms. Lands the existing visual pulse. |
| **Inspect** | `playInspectSfx()` | When `↑ INSPECT` opens an inspectable's dialogue (the moment the dialogue box appears) | A faint, cool, single shimmer tone — airy, high, brief. ~120ms. The audible twin of the cool inspect sparkle. |
| **Movement whisper** | `startMoveSfx()` / `stopMoveSfx()` | Pip begins/ends moving in room mode (see ghost-physics note below) | A barely-there low airy hush that fades in while Pip glides and fades out when he stops. **Not rhythmic footsteps.** Continuous, looping-ish, ~5–8% master volume. |
| **Phase-through** | `playPhaseSfx()` | The phase-through shimmer moment | A soft descending whoosh with a slight watery/airy quality — the sound of passing *through* something solid. ~400ms. **See trigger-site caveat below.** |

### Ghost physics honored for movement

- Pip is a ghost: he glides and bobs, he does not have footfalls (confirmed by the panic-glide and passenger-bob code, and the bible's ghost-physics rule). The movement cue is therefore a **soft airy whisper that fades with motion**, not a rhythmic step sound. A literal footstep would contradict canon — flag if implementation pushes back toward steps.

### Music and SFX coexist cleanly

- Triggering SFX never interrupts, ducks, or restarts music. They are independent graphs.
- Muting one does not affect the other.

---

## Context from design docs

**Music system architecture to mirror (`sprint-05-music-and-italics.md`, shipped):**

The `music` state object pattern, the unlock-on-first-keypress gate (`window.addEventListener('keydown', unlockMusic, { once: true })`), and the toggle-with-localStorage pattern are all established and live in `game/index.html`. Quote of the unlock pattern:

> `function unlockMusic() { if (music.unlocked) return; music.unlocked = true; ... }` — a one-time `keydown` listener handles unlock and removes itself after firing.

The SFX toggle should visually and behaviorally match the existing `♪` toggle: *"Small (~24px tall), unobtrusive, cool-palette color. When on: full opacity (~0.85). When off: reduced opacity (~0.35) with a diagonal slash overlay. Hovering shows a `title` tooltip. No keyboard shortcut. Mouse-only. Toggle state persists across reload via `localStorage`."*

**Sprint 05 explicitly deferred SFX to a future sprint** — its Out of Scope lists *"Sound effects (footsteps, sparkle chimes, door creaks) — separate future sprint."* This is that sprint.

**Reactive-feedback moments already built and currently silent (`sprint-13-collect-verb-and-stomach-implementation.md`, shipped):**

- The pickup tween: on `↓` collect, the collectible sprite tweens to the notebook icon over ~600ms, then `pulseNotebookIcon()` fires.
- For treats, a chained tween fills the stomach (the eating animation).
- `pulseNotebookIcon()` is a real, callable function — it also fires on save (Sprint 17). Wiring `playNotebookSfx()` inside it covers both cases for free.

**Ghost physics (`01-story-bible.md` / memory canon):** ghosts stand, walk, and glide; they do not have footfalls in the percussive sense. Pip's locomotion is a bob, not a step. The movement cue must respect this.

**Phase-through (`puzzles.md` Puzzle 3.5, `sprint-22-phase-through-doc-patch.md`):** the phase-through ability has a "shimmer" visual already specified in pseudocode (`showShimmer()` — a brief cool-blue pulse). Its two Ch1 moments (grandparents'-door discovery and shared-wall first use) are **not yet implemented** — they land in Sprint 23. See caveat below.

---

## Implementation notes

- **All new code lives in `game/index.html`**, following the single-file convention. No new files, no dependencies, no asset directory additions.
- Place the `sfx` state object, the `SFX` constants (if any), and the cue functions near the existing `music` block for discoverability.
- **AudioContext lifecycle:** create lazily inside the unlock path, not at module load (creating it before a gesture yields a suspended context and console warnings). Reuse the one context for every cue.
- **Master gain:** one `GainNode` connected to `ctx.destination`; every cue's graph connects to it. Toggle mutes by ramping master gain to 0 (use a short `setTargetAtTime` ramp, ~20ms, to avoid clicks). Store the intended `baseGain` so unmuting restores it.
- **Avoid clicks/pops:** never start or stop a gain at a non-zero value abruptly. Every cue should ramp its own gain up from 0 and back down to 0 (a short attack/release envelope) before `osc.stop()`.
- **Movement whisper:** the cleanest approach is a single persistent oscillator+gain (a soft noise-ish or low sine source) whose gain ramps between ~0 and the whisper level based on whether Pip is moving in room mode. Start it lazily on first movement after unlock; don't spin up a new node every frame. Gate it so it never plays during cinematics, dialogue, or input-locked states (reuse whatever movement check already drives the walk bob).
- **Phase-through trigger caveat:** the phase-through moments are not yet in code (Sprint 23). **Define `playPhaseSfx()` in this sprint so the cue exists and is testable in isolation, but do NOT create a dependency on unbuilt beat code.** If a phase-through trigger site already exists in `game/index.html` (e.g. the left-wall wall-phase in the panic glide, or any `showShimmer`-style call), wire it there. If none exists yet, leave a `// TODO Sprint 23: call playPhaseSfx() at phase-through shimmer` comment at the most relevant location and note it in the test checklist as "verify via console only." Do not invent or stub the beat itself.
- **Pseudocode for a representative cue (intent only — not prescriptive):**

  ```
  playCollectSfx():
    if !sfx.unlocked or sfx.ctx is null: return
    osc = ctx.createOscillator()      // sine or triangle
    g   = ctx.createGain()
    osc.connect(g); g.connect(sfx.master)
    now = ctx.currentTime
    g.gain.setValueAtTime(0, now)
    g.gain.linearRampToValueAtTime(peak, now + 0.02)   // soft attack
    osc.frequency.setValueAtTime(f1, now)              // two-note rise
    osc.frequency.linearRampToValueAtTime(f2, now + 0.10)
    g.gain.linearRampToValueAtTime(0, now + 0.15)      // release, no click
    osc.start(now); osc.stop(now + 0.16)
  ```

- The toggle's DOM/CSS should clone the music toggle's markup with new id/handler. Position it adjacent (left of, or right of) the `♪` icon; pick whichever reads cleaner in the existing margin layout.

---

## Files to create or modify

**Modify:**
- `game/index.html` — add: the SFX toggle `<button>` + its CSS; the `sfx` state object; the master gain + AudioContext setup inside the unlock path; the six cue functions; the `localStorage` (`tlb-sfx-on`) read on init and write on toggle; calls to `playNotebookSfx()` inside `pulseNotebookIcon()`, `playCollectSfx()` + `playEatSfx()` at the Sprint 13 pickup/eat tween sites, `playInspectSfx()` at the inspect-dialogue-open site, and `startMoveSfx()`/`stopMoveSfx()` at Pip's room-mode movement start/stop. Add the `playPhaseSfx()` TODO comment if no trigger site exists yet.
- `design-docs/06-roadmap-and-open-questions.md` — add the Sprint History row and the Decisions Log entry (see below).
- `design-docs/art-checklist.md` — update the Audio section: the SFX system now exists; mark the six Tier-1 cues shipped; note the Tier-2 beat-bound SFX (radio static, sconce buzz, charge hum, cart wheels, dripping water, pan clatter, wind, sob breath) remain deferred to their respective build sprints.

**Decisions Log entry (add to `06-roadmap-and-open-questions.md`):**

> *"Reactive SFX system established Sprint 30. Synthesized via Web Audio API — no audio files, no dependencies, single shared AudioContext + master GainNode in `game/index.html`. Six Tier-1 reactive cues: collect, eat, notebook pulse, inspect, movement whisper, phase-through. Movement is a soft airy whisper that fades with motion, NOT footsteps — ghost physics: Pip glides, no footfalls. Separate SFX mute toggle (speaker icon, top-right outside canvas, beside ♪), state persisted via `localStorage` key `tlb-sfx-on`, default on. Shares the music system's first-keypress unlock gate. Tier-2 beat-bound SFX (radio static, sconce buzz, charge hum, cart wheels, dripping water, pan clatter, wind, sob breath) deferred to their respective Ch1 build sprints. `playPhaseSfx()` defined here; its Ch1 trigger sites wire in Sprint 23."*

---

## Out of scope

This sprint does **not** include:

- **Tier-2 / ambient & diegetic SFX** — radio static, sconce buzz, charge hum, cart wheels, dripping water, pan clatter, Henrik's scream, wind, sob breath. These are beat-bound and build with their beats.
- **Audio files of any kind.** Everything is synthesized. No `assets/audio/` additions.
- **A volume slider** or per-cue volume controls — on/off toggle only, matching the music toggle.
- **Music ducking** under SFX (or vice versa) — they coexist at fixed levels.
- **Music changes** of any kind — the music system is untouched except for sharing the unlock gesture.
- **Implementing the phase-through beats** — Sprint 23 owns those. This sprint only defines the cue function.
- **Mobile / touch tap handling for the toggle** — consistent with the music toggle, which is also mouse-only (mobile control surfacing is the M-sprint track's concern).
- **A combined master mute** spanning music + SFX — two independent toggles by decision.
- **Save-game integration** beyond the `tlb-sfx-on` toggle key.

If implementation reveals one of these is unavoidable, **stop and ask.**

---

## Test checklist

### System + unlock

- [ ] Open the game — no SFX system errors in console; no AudioContext created yet (or created suspended, no warnings).
- [ ] Press any key (first gesture) — AudioContext resumes; `sfx.unlocked` becomes true.
- [ ] A speaker icon is visible in the top-right margin, **outside the canvas**, beside the `♪` icon.

### Toggle

- [ ] Click the speaker icon — it dims, gains a diagonal slash; all SFX go silent.
- [ ] Click again — full opacity returns; SFX audible again.
- [ ] Hover — tooltip shows correct on/off state.
- [ ] Refresh with SFX muted — icon still muted, no SFX after first keypress.
- [ ] Refresh with SFX on — SFX audible after first keypress.
- [ ] Music toggle still works independently — muting music does not mute SFX, and vice versa.

### Cues (in-game)

- [ ] Collect a treat (`↓` at the Bamsemums or any collectible) — soft rising collect blip plays at pickup.
- [ ] On the same collect, after the pickup tween — the eat swell plays as the stomach fills.
- [ ] Notebook icon pulse (on that same collect, and on a save) — quiet tick plays each time.
- [ ] Inspect any object (`↑`) — faint shimmer tone plays as the dialogue box opens.
- [ ] Walk Pip across a room — soft airy whisper fades in; stop — it fades out. **No rhythmic step sound.**
- [ ] Whisper does not play during dialogue, cinematics, or any input-locked state.

### Cues (console / isolation)

- [ ] `playCollectSfx()`, `playEatSfx()`, `playNotebookSfx()`, `playInspectSfx()`, `playPhaseSfx()` each fire cleanly when called directly in the console.
- [ ] No clicks/pops at the start or end of any cue.
- [ ] `playPhaseSfx()` — if a phase-through trigger site exists, it fires there; otherwise verified via console only, with a TODO comment left for Sprint 23.

### Quality

- [ ] All cues sit *under* the music — none feel loud, sharp, or out of palette.
- [ ] Rapidly collecting / inspecting several things in a row does not stack into harsh noise or leave nodes running (no growing CPU/audio cruft).
