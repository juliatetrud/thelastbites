# Sprint 15: Title Screen with Parallax Engine

## Goal

Build the game's title screen — a layered, gently-animated scene of the *Mnemosyne* at night, with a Play / About menu and an autoplaying title track — as the player's first contact with the game.

## Definition of done

- Game now opens to a title screen instead of dropping the player directly into the hallway
- Title screen renders six visual layers composited with subtle parallax depth: sky, aurora, distant horizon, the *Mnemosyne*, smoke plumes, foreground water
- Aurora shimmers continuously with subtle horizontal drift and slow color-stop shifts; not theatrical
- Smoke plumes burst discretely from the *Mnemosyne*'s chimneys (2–3 chimneys, staggered timing); plumes expand and dissipate over ~3–5s; new plume spawns ~every 4–8s per chimney
- The *Mnemosyne* itself is procedurally drawn pixel art, based on reference research that Claude Code performs before drawing (web-search early 1900s ocean liner with multiple smokestacks)
- Title text "THE LAST BITES" renders in `Special Elite`, ~30% from top, centered, with soft warm text-shadow
- Subtitle "*A ghost-boy. A haunted ship. One last meal.*" renders below the title in italic `Cormorant Garamond`
- Menu shows two options: **Play** and **About**
- `↑` / `↓` arrows navigate the menu; `SPACE` or `ENTER` selects
- Selecting **Play** crossfades the title track to `main` (or hard-cuts if crossfade proves fiddly) and transitions into the hallway (game start as today)
- Selecting **About** opens an About overlay with the locked text below; `ESC` or `←` returns to title menu
- Title track (`game/assets/title.mp3` or similar — Claude Code detects the actual file) autoplays on title screen load
- Music icon visible on title screen with same behavior as in-game: click or `M` to mute/unmute; respects autoplay-blocked state with a visible indicator (e.g. faint pulse) so user knows music wants to play
- Mute state persists across the title → game transition
- Controls strip at bottom shows `↑↓  CHOOSE     SPACE  SELECT` (during title menu) and `←  BACK     SPACE / ESC  RETURN` (during About)
- Heavy vignette and grain consistent with the in-game treatment
- All six parallax layers respond to a subtle "breathing" motion — most layers nearly static, but the layered z-order produces depth

## Context from design docs

### From `03b-ui-spec.md` §7 (Title Screen — predates this sprint)

> Background: a cinematic still of *The Mnemosyne* at night — a hand-painted port-side shot of the ship from the dock, warm cabin lights in some portholes, deep blue night around it. Placeholder: a flat radial gradient using the universal palette (`#1a2030` deepening to `#02040a`). Subtle drifting sparkles (matching the demo's sparkle-drift animation). Heavy vignette and grain.

> `THE LAST BITES` in `Special Elite`, `clamp(36px, 6vw, 64px)`, letter-spacing `0.18em`, `var(--text-narration)`. Soft text-shadow: `0 0 30px rgba(255, 244, 216, 0.4)`. Centered horizontally, ~30% from top.

> Subtitle: *A ghost-boy. A haunted ship. One last meal.* `Cormorant Garamond` italic, `clamp(14px, 2vw, 20px)`, `var(--text-speaker)`. Margin-top `2%`.

**Sprint 15 supersedes 03b §7** where they conflict. Specifically:
- The 03b spec referenced a multi-item menu (New voyage / Continue / Chapter select / Sound / Credits). Sprint 15 ships with two options only: **Play** and **About**. Save/continue/chapter-select are deferred until save state exists. Credits are deferred. Sound toggle is the existing music icon, no separate menu item.
- The 03b spec described a static cinematic still. Sprint 15 ships a parallax-animated scene (six layers, aurora + smoke motion).
- The 03b spec described `Continue`-on-progress logic. No saves yet; not applicable.

### From the design conversation (locked)

- Parallax intensity: aurora shimmers subtly and continuously; smoke bursts discretely. Aurora is patient; the ship is breathing.
- Six layers: sky (back), aurora, distant horizon, *Mnemosyne*, smoke plumes, foreground water (front).
- Mnemosyne reference research before drawing — web-search early-1900s ocean liner references so the ship doesn't read as generic.
- About text drafted in planning conversation (see below).
- Music: dedicated title track at `game/assets/title.mp3` (or detected variant), autoplays subject to browser policy, music icon visible and mutable, intent-on state shown when autoplay blocked.
- Title screen-only debut for parallax. Not retrofitted to in-game rooms in this sprint.

### From `01-story-bible.md` (tone reference)

The Mnemosyne is "a hotel that floats" with "gentle dread." Not a haunted house, not a horror set — a melancholy ocean liner. The title screen sets this tone before the game starts. Cold-indigo sky, warm-amber porthole lights, slow rhythm. Not scary. Not cute. Quiet.

### From `03-art-and-aesthetic.md` (palette + scale)

The Mnemosyne at title-screen scale is much larger than any character drawn so far. It is NOT subject to the door-fraction scale anchor — the title screen is its own composition, not a gameplay room. The ship can occupy ~50–70% of the canvas width.

Palette reference for the title screen:
- Sky: deep indigo (`#0a0d1f` → `#1a2030`)
- Stars: cold white (`#dde4f0`)
- Aurora: cool green (`#3a7060`) and cool violet (`#4a3a70`) bands, low alpha, additive-feel
- Mnemosyne hull: dark charcoal (`#1a1814` → `#2a2620`)
- Porthole lights: warm amber (`#f0c898`), some lit (full opacity), most dark
- Smoke: pale grey-blue (`#a8b0bc` at high alpha fading to transparent)
- Water: very dark indigo (`#040810`) with faint amber reflections of porthole lights

## About text (locked)

The About screen displays this text. Title at top reads "About *The Last Bites*" in `Special Elite`. Body in `Cormorant Garamond`, generous line-height.

> Pip is a young ghost on a haunted cruise ship.
>
> He doesn't quite remember how he got there, or why his grandmother is on the deck below crying. He doesn't yet know that the ship — the *Mnemosyne* — travels between worlds, that the chef speaks to him in a kitchen that smells like his childhood, that every port hides a kind of monster that food, of all things, can soothe.
>
> *The Last Bites* is a gentle ghost story about grief, memory, and the meals that carry us through both. Each chapter visits a real place — Brooklyn, Tallinn, Southampton, Türkiye, Cape Town, Indonesia, Brazil — and explores a regional food and a regional folklore. Each chapter unlocks a recipe on Julia's website, so you can cook what Pip tasted.
>
> It's a small game. It will take a few evenings. It is not scary; it is not cruel. There are no fail states and no combat. Just a boy with a fork, learning what a fork is for.
>
> Press `SPACE` or `ENTER` to begin.

The final line should render in `Special Elite`, smaller, with slight letter-spacing — visually distinct as an instruction, not part of the prose.

## Implementation notes

### Reference research step (mandatory, before drawing)

Before writing any code for the *Mnemosyne* sprite, Claude Code should:

1. Web-search for "early 1900s ocean liner three smokestacks" and similar queries
2. Note the silhouette: how the bow curves, where the smokestacks sit, hull proportions, how portholes are arranged (rows along the hull at irregular intervals, not perfect grids)
3. Sketch the ship's procedural design in pseudo-code or text comments before implementing
4. Aim for a "weathered, beautiful, slightly melancholy" feel — not a cartoon boat, not a warship

The ship should read as:
- ~50–70% of canvas width
- Three-quarter angle (slightly tilted toward the viewer), bow on the right side
- 2–3 smokestacks (depending on what reads best)
- Irregular porthole pattern with ~30–40% of portholes lit warm amber
- Sitting on dark water that reflects the warm lights as soft ripples

### Parallax layer architecture

A simple layer-stack pattern, NOT a general-purpose engine. Each layer is a draw function called in z-order from back to front. No reusable abstraction yet — that comes later if we retrofit to rooms.

```
function drawTitleScene(now) {
  drawTitleSky(now);          // layer 1 — back
  drawTitleAurora(now);       // layer 2 — animated shimmer
  drawTitleHorizon(now);      // layer 3 — barely visible
  drawTitleMnemosyne(now);    // layer 4 — the ship
  drawTitleSmoke(now);        // layer 5 — animated bursts
  drawTitleWater(now);        // layer 6 — front, with reflections
}
```

Each layer has its own state (smoke plume positions, aurora phase offsets) but no shared abstraction yet.

### Aurora motion details

- Horizontal band across upper 25% of canvas
- 2–3 color stops in cool greens and violets at low alpha (0.15–0.25)
- Color-stop positions drift horizontally on slow sine cycles (period ~12–16s)
- Overall band brightness pulses subtly on a separate cycle (period ~6–9s)
- No sharp edges — the band fades into the sky above and below
- Subtle vertical wave on the band's lower edge so it feels like a curtain, not a stripe

### Smoke plume system

- Each chimney is a spawn point (2–3 total, positioned based on the ship's design)
- A plume is a single-shot particle that:
  - Spawns at chimney top
  - Rises and expands over ~3–5s
  - Fades alpha from ~0.6 to 0 over its lifetime
  - Drifts slightly to one side (wind direction)
- Spawn interval per chimney: 4–8s, randomized
- Plumes from different chimneys are out-of-phase (set initial spawn offsets so they're not synchronized)

This is a tiny particle system — maybe 8–12 simultaneous plume particles max. Cheap.

### Water reflection treatment

- Bottom 15–20% of canvas is dark water
- Procedural ripples: a few horizontal lighter-amber stripes where porthole lights would reflect, with subtle horizontal sine-wobble
- Not a full water simulation — just static-feeling shimmer at the porthole positions, broken into 2–4 ripple segments per porthole

### Title and subtitle DOM

The title text and subtitle live as HTML elements over the canvas, NOT drawn on canvas. This matches the existing pattern for dialogue and controls strip — text in DOM, world in canvas. Lets us use the existing `Special Elite` and `Cormorant Garamond` font loading.

### Menu structure

Title menu and About are two states of a single `#title-menu` container:

- State `menu`: shows "Play" and "About" stacked vertically beneath the subtitle, with the dialogue-choice chrome (double border, amber highlight on selected)
- State `about`: shows the About panel, hides menu items

Both states keep the title and subtitle visible (the About panel sits below them).

### Music handling

- New audio element: `<audio id="title-track" src="game/assets/title.mp3" loop>` (or detected filename)
- On title screen load, attempt `play()`. Catch any rejection (autoplay-blocked).
- If autoplay blocks, store intent-on state. Music icon shows a subtle slow pulse to indicate "wants to play."
- First keypress (any key, including menu navigation) resolves the autoplay block: re-attempt `play()`.
- On Play selection, crossfade `title-track` volume to 0 over ~1s while crossfading `main` volume from 0 to current music-volume over the same period. If crossfade is fiddly (Web Audio API gain nodes vs simple `<audio>` volume), hard-cut is acceptable.
- Mute state shared between title track and `main` track — one toggle controls both.

### State machine

Game state gets a new top-level mode:

- `'title'` — title screen active
- `'gameplay'` — in-game (existing behavior; covers room exploration, dialogue, cinematics, notebook, pause menu)
- `'title-about'` — About panel showing within title screen

Initial state on hard load: `'title'`. The Play action transitions `'title'` → `'gameplay'` with a brief fade.

The Return to Title pause menu option (already specced in 03b §6 but not yet wired) is also out-of-scope for this sprint — that wiring waits until pause menu work resumes.

### Entry transition

When the player selects Play:
1. Title track begins crossfade to `main`
2. Title screen fades to black over ~0.8s
3. Hallway loads (or whatever the existing chapter-start logic does)
4. Fade in from black on the hallway

Existing room transition logic can probably be reused. The fade is via the `#room-transition` overlay.

### Where the title screen lives

New section in `game/index.html` between the existing rendering code and the per-room draw functions. Header comment:

```
/* ============================================================
   TITLE SCREEN
   The game's front door. Six-layer parallax composition of
   the Mnemosyne at night, with title text, menu, and About.
   See sprint-15 spec for design rationale.
   ============================================================ */
```

The state machine addition (`'title'` vs `'gameplay'`) lives near the existing room/cinematic state.

## Files to create or modify

**Modify:**
- `game/index.html` — add title screen state, parallax layer functions, menu DOM elements, About overlay, music handling for title track, entry transition logic
- `design-docs/03b-ui-spec.md` — update §7 (Title Screen) to reflect Sprint 15 reality: two-item menu, parallax composition, About text linked
- `design-docs/06-roadmap-and-open-questions.md` — Decisions Log entries: title screen ships with parallax + About + title track; menu reduced to Play/About for v1 (save/continue/chapter-select deferred); Sprint History row
- `design-docs/07-sprite-and-animation-guide.md` (if it exists for ship art) — add the Mnemosyne ship reference notes from the research step

**Create:**
- Possibly `game/assets/title.mp3` is already present (Julia added it). Verify it exists; if not, surface as a blocker.

**No other file changes.**

## Out of scope

This sprint does NOT:

- Retrofit parallax to any in-game room (hallway, cabin, etc.). The parallax pattern is title-screen-only; generalizing it is a future sprint.
- Add save/continue/chapter-select to the menu. Two items only: Play and About.
- Add a Credits screen. Deferred.
- Wire the pause menu's "Return to Title" option (already specced in 03b §6 but not implemented).
- Add any sound effects (menu select chime, page-turn, etc.). The title track is the only audio addition.
- Add a separate sound toggle to the menu — the existing music icon handles muting.
- Build a general-purpose parallax engine. Layers are hand-coded for this scene.
- Commission or generate any external image assets. The ship is procedural pixel art.
- Add a "Skip intro" affordance. There's no intro cinematic; the title screen IS the intro.
- Add the chapter-card screen specced in 03b §8. That's a separate future need (between chapters).
- Test on mobile / touch input. Mobile is Sprints M1–M2, after this.

## Test checklist

After implementation, walk this in the browser:

### Hard load behavior

- [ ] Hard reload of the game URL lands on the title screen, not in the hallway
- [ ] Title "THE LAST BITES" is visible, centered, in `Special Elite`, ~30% from top
- [ ] Subtitle "*A ghost-boy. A haunted ship. One last meal.*" visible below in italic Cormorant Garamond
- [ ] Two menu items visible: Play (selected by default) and About
- [ ] Controls strip at bottom shows `↑↓  CHOOSE     SPACE  SELECT`
- [ ] Music icon visible at top-right corner
- [ ] Heavy vignette and grain consistent with in-game treatment

### Parallax visual quality

- [ ] Sky is deep indigo with scattered cold-white stars
- [ ] Aurora visible across upper portion of canvas, shimmering subtly — noticeable but not theatrical
- [ ] Aurora color shifts and drifts over ~12–16s cycle without looking mechanical
- [ ] The *Mnemosyne* reads as an early-1900s ocean liner, not a generic boat or cartoon shape
- [ ] Mnemosyne has 2–3 smokestacks; warm-amber portholes scattered irregularly across hull, ~30–40% lit
- [ ] Smoke plumes burst from chimneys, expand and dissipate over ~3–5s, with staggered timing across chimneys
- [ ] Water in foreground is dark with faint amber reflections of porthole lights
- [ ] Total scene reads as melancholy and quiet — "a hotel that floats," not a horror set
- [ ] No layer feels static or mechanically looping when watched for 30+ seconds

### Music behavior

- [ ] Title track autoplays on title screen load (or shows intent-on state if browser blocks autoplay)
- [ ] If autoplay blocked: music icon subtly pulses to indicate "wants to play"; any keypress triggers playback
- [ ] Music icon click (or `M` key) toggles mute correctly
- [ ] Muted state visible via the existing icon styling (dimmed + slash)

### Menu navigation

- [ ] `↑` / `↓` arrow keys move selection between Play and About
- [ ] Selected item has the amber-highlight chrome (matches dialogue choice selection style)
- [ ] `SPACE` or `ENTER` selects the highlighted option
- [ ] Selecting Play crossfades title track to `main`, fades to black, opens hallway (game start)
- [ ] Mute state carries over: if title was muted, `main` plays muted

### About screen

- [ ] Selecting About opens an overlay with the locked About text
- [ ] Title "About *The Last Bites*" visible at top in `Special Elite`
- [ ] Body text in `Cormorant Garamond`, readable, generous line-height
- [ ] Final line "Press `SPACE` or `ENTER` to begin." renders in `Special Elite`, smaller, with letter-spacing — visually distinct
- [ ] Controls strip updates to `←  BACK     SPACE / ESC  RETURN` (or similar)
- [ ] `ESC` or `←` returns to title menu
- [ ] `SPACE` or `ENTER` from the About screen ALSO starts the game (per the final line of About text)
- [ ] Title and subtitle remain visible behind the About panel (or fade slightly — designer call)

### Transition into game

- [ ] On Play, the fade-to-black is smooth, ~0.8s
- [ ] Hallway loads in the same state it would have on a hard reload before this sprint
- [ ] Pip starts at the left edge of the hallway, materialization animation plays (existing Sprint 10.7 behavior)
- [ ] `main` track is playing in-game (assuming not muted)

### No regressions

- [ ] In-game gameplay unchanged from before this sprint
- [ ] All existing cinematics, dialogue, room transitions still work
- [ ] Fullscreen mode (`F` key) still works on title screen and in-game
- [ ] Pause menu (`ESC` in-game) still works (does NOT open from title screen — `ESC` from title menu does nothing or returns from About)

## Report-back questions

When Claude Code finishes, please report on:

1. **The Mnemosyne reference research.** What sources informed the ship design? Paste the key visual observations from the research. Describe the silhouette decisions in 2–3 sentences.
2. **Does the ship read as "an old, slightly haunted ocean liner"?** Honest assessment. If it reads as generic or cartoonish, flag it — we may need a follow-up tweak.
3. **Aurora behavior — does it feel subtly alive, or mechanical?** Watch for 30+ seconds. The failure mode is "obvious looping."
4. **Smoke plumes — do they burst (correct) or drift (incorrect)?** Burst implies eruption + expansion + dissipation as discrete events. Drift implies a continuous trail.
5. **Title-track autoplay behavior on first load.** Does it play immediately, or does the browser block it? If blocked, does the music icon's intent-on state communicate clearly?
6. **The Play → game transition.** Smooth, or jarring? Does the crossfade between title track and main work, or did you hard-cut?
7. **Anything surprising in the implementation.** Particularly: did the parallax layer order produce the depth feel, or do layers feel flat?

When you've finished and walked the checklist, commit, push, then **stop and wait** for Julia's in-browser review.
