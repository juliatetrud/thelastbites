# Sprint G1: Ch1 Dark Corridor — Diagnose & Unblock

## Goal
Make the Chapter 1 dark corridor completable end to end: wire-shock electricity, float
floor-to-ceiling, and traversal through to the lit kitchen stairwell — so the player is no
longer dead-ended where the chapter currently stops.

## Definition of done
- A written root-cause diagnosis exists (in the GitHub issue) explaining **why** the dark
  corridor currently dead-ends, before any fix code is written.
- Player enters the dark corridor from the hallway's far-right dark zone.
- Player can inspect the broken sconce (world-x ~420) and, via a **held-button** input,
  trigger the electricity ability; the corridor lights come on.
- After the lights are on, stepping on / passing through the broken glass (world-x ~420)
  triggers the **float discovery**: an involuntary panic-rise that resolves into a
  player-controlled float, letting Pip rise floor-to-ceiling.
- Ceiling-dangler echo-spiders make float a timing choice (Pip must thread the bobbing gaps),
  per existing Sprint 41/46 canon — this behavior is preserved, not rebuilt.
- Player can reach the janitor's cart (world-x ~840), page the janitor via Dziadek's radio
  in the grandparents' cabin, return, watch the one-shot janitor walk, and find the cart gone.
- With the cart gone, the **lit kitchen stairwell** (world-x ~880) is reachable and
  descending it transitions to the kitchen. The corridor no longer just stops.
- Julia confirms the full traversal in-browser (Command-Shift-R).

## Context from design docs

From `design-docs/ch01-canonical-beat-order.md` (LOCKED), step 10:
> In the hallway Pip sees the **descending staircase and a lit "DOWN" sign**. He goes down
> the stairs — toward the dark corridor and, eventually, Henrik in the kitchen.

From `design-docs/dark-corridor.md`, the corridor plays three roles in sequence: the dark
room (movement/inspection blocked until the player acts), the puzzle room (electricity
sparks the lights; float increased so Pip can rise floor-to-ceiling, triggered by broken
glass), and the "no one can see me" room (janitor moves the cart, looks past Pip). Key
positions: broken sconce ~420, broken glass ~420 (on the floor beneath it), cart ~840
blocking the stairwell, stairwell ~880.

On the float mechanic (`dark-corridor.md`): *"Float is also increased here so he can float
from floor to ceiling — broken glass on the floor triggers an involuntary panic-rise that
becomes a controlled ability."* Stepping on the glass *"triggers the float ability discovery
— Pip panics, involuntarily rises, then resettles as a player-controlled ability."*

On lighting (Decision D, 2026-06-02): the corridor must be **visibly navigable — gently
dark, never frustrating-dark.** Sprint 46 already lowered the overlay (96%→80%), raised aura
radius (38→55px), and added ambient candles, service portholes, and a stairwell warm-glow
hint at world-x 880. **That lighting work is canon; preserve it.**

Echo-spiders (locked Sprint 41, in-game Sprint 46): 2 floor + 2 ceiling, warm-amber
translucent, mischievous never creepy. `echoSpiders` state, `updateEchoSpiders(dt)`,
`_drawDCSpider(...)`, `drawEchoSpiders(camX, now)`. Ceiling danglers bob on staggered phases
so float is a timing skill. **Preserve; do not rebuild.**

## Implementation notes

**Diagnose first.** Before touching anything, trace the dead-end. Likely candidates to
inspect and report on: (a) is the float ability actually granted by the glass trigger, or is
the grant missing/guarded by a flag that never sets? (b) is the stairwell descent transition
wired at all, or does the room have no exit defined past the cart? (c) does the cart's
removal actually clear the collision/occlusion blocking the stairwell, or does a stale state
flag keep it "present"? (d) is the radio-page → janitor-walk → cart-gone chain completing, or
stalling at one link? Write findings in the issue before fixing.

Resolve the three standing open questions from `dark-corridor.md` the way the doc's own "my
read" recommends, and log them as decisions (see below):
- **Electricity interaction = held-button** (gentler, on-tone), not rapid-press.
- **Float discovery is a separate trigger** from the electricity sequence: electricity →
  lights on → walk forward → step on glass → panic-rise → float. Two distinct earned moments.
- **Janitor's primary visible walk happens in the dark corridor** (where the cart is); the
  "no one can see me" beat lands here. Hallway is offstage transit only.

Extend existing systems rather than inventing parallel ones: the existing ability-grant flow,
the existing room-transition pattern used elsewhere in Ch1, and the existing `echoSpiders`
float-timing collision. The stairwell descent transition should follow the standard room
transition pattern (fade to black, fade in, arrive at top of kitchen) per `dark-corridor.md`
open question 8 — **but the kitchen build itself is out of scope**; this sprint only needs
the transition to fire and land the player at the kitchen entry that already exists.

## Files to create or modify
- `game/index.html` (corridor traversal, ability grants, cart-clear → stairwell descent
  transition; preserve Sprint 46 lighting and Sprint 41/46 echo-spider work).
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row + Decisions Log entries:
  G1 outcome, plus the three resolved dark-corridor open questions).
- `design-docs/dark-corridor.md` (mark open questions 2, 3, 4 resolved with the decisions
  above; mark open question 8 resolved as standard fade transition).

## Out of scope
- Building or redressing the kitchen (Henrik's room). Only the descent transition to the
  existing kitchen entry.
- Any art restyling of the corridor, spiders, or janitor — that is the per-chapter art pass,
  not this sprint. (If the corridor or janitor art is off-model, note it for the Ch1 art
  lockdown / per-chapter audit; do not fix it here.)
- The upstairs passenger hallway. This sprint is the **dark corridor only**.
- The cleaning-cart treat timing puzzle (Sprint 12 item) — leave as-is; do not redesign here.

## Test checklist
1. Read the diagnosis in the issue — is the root cause named, not just the symptom?
2. From the hallway, descend into the dark corridor. It is gently dark, navigable, spiders
   visible.
3. Inspect the broken sconce; hold the button; lights come on.
4. Walk forward onto the glass; Pip panic-rises, then you have float control.
5. Float up and down; ceiling-dangler spiders force timing through the gaps.
6. Reach the cart; it blocks the stairwell. Page the janitor via the radio in the
   grandparents' cabin; return.
7. Janitor walks in, mutters, looks past Pip, takes the cart, leaves. Cart is gone.
8. Descend the now-clear stairwell; the transition fires and lands at the kitchen entry.
9. No dead-end anywhere in the above. Confirm via Command-Shift-R.
10. `git log origin/main..HEAD --oneline` is empty after push.
