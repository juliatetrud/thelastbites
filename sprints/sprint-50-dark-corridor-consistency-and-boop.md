# Sprint 50: Dark Corridor — Layout Consistency, Lighting, Spider Boop-Back

## Goal
Make the dark corridor match the first hallway's spacing and scale, lighten it enough to navigate comfortably, and replace the spider strength-drain with a playful knockback ("boop") mechanic where most spiders nudge Pip and one random spider per entry bounces him back hard.

## This fixes the live game. All in `game/index.html`.
Verifiable by playing. Three corridor items — two are layout/lighting consistency, one is a mechanic redesign.

## Tone
Spooky, humorous, warm; gentle never cruel (Aesthetic Rule 11). The echo-spiders are **bouncy and mischievous** — booping Pip is them playing with him, not hurting him. This mechanic change makes the spiders *more* on-tone: they bounce him around for fun, they don't drain him.

---

## The three items

### 1. Layout consistency with the first hallway
The dark corridor currently uses a different design — different spacing and scale — than the first hallway. **Match the hallway's established proportions:** same wall scale, baseboard height, vertical spacing, and overall spatial vocabulary (the canonical door/scale reference). The corridor should feel like *the same ship, one deck down* — a darker version of the hallway's space, not a differently-proportioned room.
- Reference the first hallway's layout constants (wall height, baseboard, floor line, scale anchor) and bring the dark corridor in line with them.
- Keep the corridor's own *content* (the sconce, cart, stairwell, candles, portholes) — only the spacing/scale/proportions get reconciled to the hallway.

### 2. More light — navigable, still atmospheric
Even after Sprint 46 (overlay 96%→80%), the corridor is too dark. **Lift the lighting further** so the player can comfortably see the space and navigate. It should still read as a *dark corridor* (dimmer than the bright upstairs hallway, candle/porthole-lit, atmospheric) — but "dark and moody," not "can barely see." Raise the visibility floor: the walls, floor, props, spiders, and stairwell should all be clearly legible. Tune the overlay alpha and aura radius accordingly.

### 3. Spider mechanic: boop-back, not strength-drain
Replace the current strength-drain on spider contact with a **knockback ("boop")**:
- **No strength drain.** Bumping a spider costs no health/strength. The cost is *time and position*, not resource.
- **Most spiders: small nudge.** On contact, Pip is bumped backward a short distance (a step or two), keeps control, loses a little ground. Playful, mischievous — the spider boops him.
- **One spider per entry: big boop.** Exactly one spider, **chosen at random each time Pip enters the corridor** (re-rolled every entry, NOT fixed per save — so the player can't memorize which one), delivers a **large knockback** that throws Pip back several steps. Brief, clearly bigger than the nudge.
- **Direction:** knockback pushes Pip **backward toward where he came from** (costing corridor progress), not random-direction.
- **The challenge is positional:** Pip avoids boops by **floating at varying heights** to thread past the floor-skitterers and the bobbing ceiling-danglers. Getting through cleanly means reading the spider positions and choosing float heights — not tanking hits.
- Keep the spiders themselves as designed (warm-amber, bouncy, floor + bobbing ceiling types from Sprint 46); only the *contact consequence* changes.

---

## Definition of done
- [ ] The dark corridor matches the first hallway's spacing, scale, and proportions (same spatial vocabulary, darker).
- [ ] The corridor is comfortably navigable — walls, floor, props, spiders, stairwell all clearly legible — while still reading as a dark, atmospheric space.
- [ ] Spider contact no longer drains strength.
- [ ] Most spiders give a small backward nudge; Pip keeps control.
- [ ] Exactly one spider per corridor entry (randomly chosen, re-rolled each entry) gives a large backward knockback.
- [ ] Knockback pushes Pip backward toward his entry point.
- [ ] Pip can get through cleanly by floating at varying heights to avoid contact; the challenge is positional, not resource-based.

## Implementation notes
- Pull the first hallway's layout constants (wall/baseboard/floor/scale) and apply the same values to the dark corridor's room geometry so they're consistent.
- Lighting: tune the dark-corridor overlay alpha down further from 0.80 and/or widen the aura; keep the candles/portholes/stairwell-glow from Sprint 46 but ensure the *base* visibility is higher.
- Boop mechanic: on spider-Pip contact, apply a backward velocity/displacement to Pip instead of calling the strength-drain. Small magnitude for normal spiders; large magnitude for the one flagged `bigBoop`. Choose the `bigBoop` spider with a random pick from the active spider set in the corridor's *enter* handler (re-roll each entry). A brief input-lock or eased displacement on the big boop sells the "thrown back" feel — keep it short and non-punishing in tone.
- Remove/retire the Sprint 46 strength-drain-on-contact code path for the corridor spiders.

## Files to modify
- `game/index.html` — dark-corridor room geometry (match hallway constants); corridor lighting tune; spider contact → boop-back (small + one random big); remove strength-drain path; `bigBoop` random selection on corridor entry.
- `dark-corridor.md` — update: layout consistent with hallway; lighting raised; spider mechanic is boop-back (small nudges + one random big boop per entry, re-rolled), positional-avoidance via float heights, no strength drain.
- `06-roadmap-and-open-questions.md` — Sprint 50 Sprint History row; Decisions Log entry (echo-spider contact is knockback not drain; one random big-boop per entry; corridor scale matches hallway).

## Out of scope
- **Cabin layout rework** — the separate next sprint (small ship bedroom, big windows).
- **Spider art redesign** — the Sprint 46 spider sprites stay; only the contact mechanic changes.
- **Kitchen/deck/farewell** — unchanged (reachability already fixed in Sprint 46).
- **Other chapters' echo creatures** — the boop mechanic is the per-chapter pattern, but only Ch1 spiders are implemented here.

## Test checklist
- [ ] Enter the dark corridor: the space matches the upstairs hallway's scale/spacing, just darker.
- [ ] You can see clearly enough to navigate — walls, floor, cart, sconce, stairwell, spiders all legible.
- [ ] Walk into a normal spider: small backward nudge, no health change, keep control.
- [ ] Find the big-boop spider: a clearly larger backward bounce; re-enter the corridor and confirm the big-boop spider is a *different* one (re-rolled).
- [ ] No strength/health is lost from any spider contact.
- [ ] Floating at different heights lets you thread past the spiders and cross cleanly.
- [ ] `git diff` confined to the listed files; committed and pushed; SHA reported.
