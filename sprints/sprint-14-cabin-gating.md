# Sprint 14: Cabin gating, hallway re-layout, listen-at-door, doctor exit cinematic

## Goal

Lock the canonical Beat 4 ordering and hallway geometry: Pip wakes in the hallway, walks rightward, encounters the grandparents' door FIRST, phases through, witnesses their grief, phases back out, and ONLY THEN — further down the hallway — discovers Cabin 646. He can listen at the door (optional, for the curious player) or enter. On entry, he sees a doctor exiting through the far side of the room.

This sprint does NOT rework the bed/mirror ordering or extend the panic glide. Those are reserved for the Henrik kitchen sprint, when the kitchen room exists as the destination.

## Definition of done

### Hallway re-layout

The hallway's interactable positions get reordered so the cabin door comes AFTER the grandparents' door. New canonical x-positions:

| Object                  | New x          | Notes                                          |
|-------------------------|----------------|------------------------------------------------|
| Pip's starting position | ~100           | Far left, unchanged                            |
| Bulletin board          | ~350           | Existing                                       |
| Passenger walkthrough   | passes through x≈500 | Walks right-to-left; thought beat triggers when overlapping Pip |
| Flickering sconce       | ~700           | Existing                                       |
| **Grandparents' door**  | **~900**       | Moved (was x≈1180)                             |
| **Cabin 646 door**      | **~1200**      | Moved (was x≈480)                              |
| Hallway right edge      | ~1300          | Wall continues ~100px past the cabin for future decor |

The exact numbers above are *target* positions — Claude Code can adjust by ±50px if needed to fit existing geometry, but the *relative order* is canonical: passenger zone → sconce → grandparents' door → cabin door.

### Cabin door behavior — before grandparents'

Pressing `↑` near the cabin door opens a new dialogue:

> *Cabin 646. The door is closed.*

Two choices:
1. **Listen at the door.** → Three-line atmospheric dialogue:
   - *Pip presses his ear to the door.* (narration, roman)
   - *From inside, a man's voice — quiet, careful.* (narration, roman)
   - *DOCTOR (FROM INSIDE): "…there was nothing more we could do. I'm so sorry."* (dialogue, attributed, roman)
   - After the line dismisses, return to the hallway. No room transition.
2. **Not now.** → Close dialogue, return to hallway.

No "Go in" option pre-grandparents'. The door is closed in narrative terms — Pip hasn't yet realized he can phase through wood (that ability is discovered at the grandparents' door, not here).

The cabin door dialogue is repeatable. Pip can listen again any time he wants.

### Cabin door behavior — after grandparents'

After `cinematic.played.has('grandparents') === true`, the cabin door dialogue changes:

> *Cabin 646. The door is closed but unlocked.*

Note: NO "Pip's cabin" phrasing. He doesn't yet know it's his. The door has his number; it's closed; it's unlocked. That's all the narration tells the player.

Three choices:
1. **Go in.** → Triggers room transition to cabin. On first entry: doctor-exit cinematic plays (see below) before player control resumes.
2. **Listen at the door.** → Same three-line dialogue as before. Doctor's voice still audible. Repeatable.
3. **Not now.** → Close dialogue, return to hallway.

The "Listen at the door" choice is *optional, not a gate*. If the player picks "Go in" without ever listening, that's fine — they just miss the doctor's voice as a clue. Both paths lead to the same cabin entry experience.

### Grandparents' room exit — phase-through, silent

Pip phases through the wooden door to leave the grandparents' room, just as he did to enter it. No dialogue, no narration, no choice — the moment is silent and emotionally undisturbed.

**Implementation:**
- Walking Pip to the left edge of the grandparents' room (x < ~30 in room coordinates) triggers a room transition to the hallway. This already works in code — no change to transition logic itself.
- **New: a soft cool-blue glow at the left edge of the room** where the door is. This is a visual cue for the player — "this is the way back." Implementation: a faint cool-white/blue radial gradient (~`rgba(168,200,232,0.15)` to transparent) anchored at the left-edge door position, drawn as part of the grandparents' room render. Subtle. Always visible while Pip is in the room.
- The glow does NOT pulse or animate strongly — it's a soft static-feeling presence, like the door is remembering being phased through.

This indicator solves the "abrupt teleport" problem without adding text. The player sees the glow, walks toward it, and the transition fires naturally.

### Doctor-exit cinematic — on first cabin entry

The first time Pip enters his cabin (after grandparents', via "Go in"), a brief cinematic plays before player control is restored.

**Visual:**
- The cabin scene fades in normally (room transition completes).
- A doctor sprite is visible standing roughly at the center of the cabin.
- Doctor design: Adult NPC scale (0.55–0.65 H, 60–72 px tall). Dark suit jacket, white shirt at the collar, grey-or-tired pale skin, dark hair, holding a small black doctor's bag (~5×6 px) at his side. Initially faces right (toward the far cabin door).
- Player input is locked.
- Over ~3 seconds, the doctor walks from his initial position (cabin center, x≈240) toward the far door (right side, x≈450), exits through it, and the door closes behind him.
- During the walk: Pip's sprite is visible at the left side of the cabin (entry point), facing right (toward the doctor). No dialogue, no narration, no UI. Just the silent moment of watching the doctor leave.
- Once the doctor exits, a 0.5s pause, then player control restores.

**One-shot:** the doctor-exit cinematic only plays once, on the first entry to the cabin after grandparents'. Subsequent entries skip it — the doctor is gone. Set `cabinState.doctorSeen = true` after the cinematic completes.

**The far door:** the cabin currently has only one visible door (the one Pip enters through, on the left/entry side). For this sprint, a second door is added at the far end of the cabin (right side, x ≈ 460 in cabin room coordinates). The far door is visible in the room thereafter — drawn as a closed wooden door in the wall, similar to the entry door but mirrored. It is NOT interactable. It exists only as the doctor's exit point. A code comment makes this clear.

### Bed and mirror — unchanged in this sprint

The bed and mirror retain their current Sprint 11 behavior. Player can approach either after the doctor-exit cinematic completes. The bed shows the existing pre-reveal italic line. The mirror, with elevated breadcrumb aura (from grandparents' having played), triggers the mirror cinematic when interacted with. The bed-reveal cinematic still fires as it does today.

The Henrik kitchen sprint will rework the bed/mirror ordering and extend the panic glide. This sprint does not touch them.

### Doc updates

In `design-docs/04-chapter-01-cabin-646.md`:
- **Beat 4 rewrite.** Replace the current Beat 4 framing with the new canonical sequence:
  1. Pip wakes in the hallway (Sprint 10.7 / opening)
  2. Walking rightward, he passes the bulletin board, the passenger (who walks through him), the flickering sconce
  3. He reaches the **grandparents' door**. Phase-through, cinematic plays.
  4. He exits the grandparents' room (phasing back through, silently)
  5. **Now, further down the hallway, he finds Cabin 646.**
  6. He can listen at the door (overhearing the doctor's voice) or enter directly.
  7. If he enters: the doctor-exit cinematic plays.
  8. The mirror cinematic follows (Beat 5)
  9. The bed reveal follows (Beat 5, continued)
  10. Panic exit (Beat 5, end) — currently ends in the hallway; Henrik kitchen sprint will extend it to the kitchen.

- Note the deferred bed-reframing and panic-glide-extension explicitly: *"As of Sprint 14, the bed reveal and panic exit retain their Sprint 11 cinematic form. The Henrik kitchen sprint will rework these — the bed reveal becoming player-initiated (Pip lifts the sheets himself) and the panic glide extending through the hallway and into the kitchen as one continuous motion. The current implementation is correct-but-incomplete."*

In `design-docs/06-roadmap-and-open-questions.md`:
- Append a Decisions Log entry:

  > | 2026-05-16 | **Cabin 646 gating + hallway re-layout locked (Sprint 14).** Hallway positions reordered: grandparents' door now at x≈900, Cabin 646 door at x≈1200 (was the reverse). Pip's cabin is closed off until the grandparents' cinematic has played. Before grandparents': cabin door offers "Listen at the door" (overheard doctor's voice: *"…there was nothing more we could do. I'm so sorry."*) and "Not now." After grandparents': "Go in" appears as a third choice. Listen-at-door is optional, not a gate. First entry plays a brief doctor-exit cinematic. Beat 4 reordering: grandparents' first, cabin second, listen-or-enter, doctor exits, mirror, bed. The "Pip's cabin" phrasing is removed from the dialogue — he doesn't yet know it's his. Grandparents' room exit is silent phase-through, with a soft cool-blue glow at the left-edge door as a visual indicator. |

- Append a Decisions Log entry for the deferred work:

  > | 2026-05-16 | **Bed/mirror reframing and panic-glide extension deferred to Henrik kitchen sprint.** The Sprint 11 bed-reveal cinematic and panic-glide-to-hallway will be reworked when the kitchen room exists. The new shape: after the mirror cinematic, the player walks to the bed and *initiates* the sheet-lifting (Pip's action, not a passive cinematic). The panic glide then chains through the hallway and into the kitchen, ending at Henrik. Until the kitchen ships, the current implementation stands. |

- Append a Sprint History row:

  > | 14 | Cabin gating + hallway re-layout + doctor exit | 2026-05-16 | Hallway repositioned so grandparents' door precedes cabin door; cabin gated until grandparents' plays; new "Listen at the door" choice with doctor's voice; doctor-exit cinematic on first cabin entry; soft glow indicator at grandparents' room left-edge door for silent phase-through exit. Bed/mirror/panic-glide deferred to Henrik kitchen sprint. |

## Implementation notes

### Hallway re-layout: position swap

In `game/index.html`, find the hallway's `objects` array. The current cabin-door and grandparents'-door entries have hard-coded x positions. Swap them:

- `hallway-cabin-door`: x changes from 480 to ~1200
- `hallway-grandparents-door`: x changes from 1180 to ~900

The flickering sconce and other interactables stay where they are or shift slightly to fit the new ordering. Use judgment on spacing — the goal is "the player walks rightward and encounters them in this order without crowding."

If the hallway width itself (`HALL_W`) needs to shift to accommodate ~100px of wall past the cabin door, adjust it. Currently `HALL_W = 1440`. If the cabin door is at x=1200, that leaves 240px of hallway past it, which is enough for now — no width change needed.

### The cabin door dialogue node

Currently a static `node`. Convert to a getter, mirroring the grandparents'-door pattern:

```
get node() {
  if (cinematic.played.has('grandparents')) {
    return { /* with Go in / Listen / Not now */ };
  }
  return { /* with Listen / Not now only */ };
}
```

Both versions share the same "Listen at the door" handler — it shows the three-line doctor-voice atmospheric dialogue and closes when dismissed.

### The doctor's voice dialogue

A standard 3-line atmospheric dialogue (no choices). The third line uses the `DOCTOR` speaker name with the `(FROM INSIDE)` suffix. The dialogue system displays the speaker name above the line per existing speaker-attribution treatment.

If the existing speaker palette doesn't include DOCTOR or non-character speakers, use the simplest available rendering — probably the same treatment as Pip's lines but with the alternate speaker name shown. The visual goal is "you can tell this is a different voice." Don't add new speaker color codes or styling.

### Grandparents' room left-edge glow

In the grandparents' room render function, draw a soft cool-blue radial gradient at the door position (left edge of room, around x ≈ 20-40 depending on existing door geometry). Specifically:

```
const glowX = <left-edge door x>;
const glowY = <middle of door, vertically>;
const grd = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 40);
grd.addColorStop(0, 'rgba(168,200,232,0.18)');
grd.addColorStop(1, 'rgba(168,200,232,0)');
ctx.fillStyle = grd;
ctx.fillRect(glowX - 40, glowY - 40, 80, 80);
```

Render this AFTER the room background but BEFORE Pip and other sprites. The glow should be subtle enough that it doesn't dominate the scene but visible enough to read as "this is the way back."

No animation, no pulse. Static presence.

### Cabin state

Extend `cabinState`:

```
cabinState = {
  ...existing fields,
  doctorSeen: false,  // true after the doctor-exit cinematic completes
}
```

### Far door in the cabin

In the cabin's draw function, add a closed wooden door at the right end of the room. Geometry:
- Position: right side of the cabin, roughly x = 440-460 in cabin coordinates (the cabin is 480 wide)
- Same dimensions as the existing entry door
- Same color/wood treatment
- Not interactable — no sparkle, no inspect aura, no proximity highlight
- Drawn beneath any wall decorations but above the floor

Code comment near the draw call: *"Far door: doctor's exit. Not interactable. Cabin's existing door (entry) is on the left. This door is on the right."*

### The doctor-exit cinematic

Add a new cinematic to `CINEMATIC_SCRIPTS`:

```
'cabin-doctor-exit': {
  // No dialogue lines — this is a silent cinematic.
  lines: [],
  // Custom draw and update functions handle the doctor walk.
}
```

The cinematic mode already supports custom draw/update. Implement:
- `drawDoctor(ctx, x, floor)` — procedural pixel art doctor following canonical Adult NPC scale (0.55–0.65 H). Dark suit jacket, white shirt at collar, grey-tired complexion, dark hair, small black bag at side. Faces right (toward the far door) during the walk.
- Doctor walks from his initial x (cabin center, ~240) to the far door (~450) at normal NPC walk speed (similar to passenger speed, ~105 px/s).
- During walk: standard sprite-bob or arm-swing if rig supports it; otherwise just translation.
- When doctor reaches the far door, the door briefly opens (a frame or two showing the open doorway), the doctor's sprite alpha-fades over 0.3s, the door closes.
- 0.5s pause after door closes.
- Cinematic ends, control restores.

Total duration: roughly 3-4 seconds.

### Trigger logic for the doctor-exit cinematic

When the player selects "Go in" from the post-grandparents' cabin door dialogue:
- Room transition fires (existing behavior)
- On arrival in the cabin, check `cabinState.doctorSeen`. If false: trigger `cabin-doctor-exit` cinematic before restoring player control.
- After cinematic completes: set `cabinState.doctorSeen = true`. Restore player control.

Subsequent entries: skip the cinematic. Player control is restored immediately on room arrival.

### Inert bed retention

The bed pre-reveal italic line ("I wonder what that lump is. Maybe I don't want to know.") remains its current behavior. Pip can approach the bed before the mirror cinematic and get this line. The bed's breadcrumb aura behavior is unchanged from Sprint 11.

## Files to create or modify

Modify:
- `game/index.html` — hallway position swap (cabin door and grandparents' door); cabin door dialogue node converted to getter with new "Cabin 646. The door is closed." / "Cabin 646. The door is closed but unlocked." lines (no "Pip's cabin" phrasing); new doctor-voice atmospheric dialogue; grandparents' room left-edge glow; far door drawn in cabin; new `cabin-doctor-exit` cinematic with doctor sprite and walk logic; `cabinState.doctorSeen` flag; entry trigger logic.
- `design-docs/04-chapter-01-cabin-646.md` — Beat 4 rewrite per the new canonical sequence; deferred-work note.
- `design-docs/06-roadmap-and-open-questions.md` — two Decisions Log entries; one Sprint History row.

## Out of scope

- Any reworking of the bed reveal, mirror cinematic, or panic glide. Those are Sprint 11 work that remains intact.
- Extending the panic glide beyond the hallway. Reserved for the Henrik kitchen sprint.
- A doctor character entry in `08-character-reference-sheets.md`. The doctor appears once, silently, and exits. He's not a named character. If a future sprint promotes him to a recurring presence, the entry gets added then.
- Sound design for the doctor's voice or the door opening.
- A "the doctor heard me" easter egg or reactive behavior. The doctor doesn't see Pip.
- Additional hallway decor in the empty 100px past the cabin door. Reserved for the hallway-detail sprint.

## Test checklist

1. **Game starts fresh.** Pip materializes in the hallway. Walk rightward. Encounter in order: bulletin board, passenger walkthrough (thought beat fires), flickering sconce, then **grandparents' door at x≈900**, then **cabin door at x≈1200**.

2. **Cabin door pre-grandparents'.** Approach the cabin door at x≈1200. Press `↑`. Expected dialogue: *"Cabin 646. The door is closed."* (no "Pip's cabin"). Two choices: "Listen at the door." / "Not now."

3. **Listen at the door, pre-grandparents'.** Select "Listen at the door." Expected three lines:
   - *Pip presses his ear to the door.*
   - *From inside, a man's voice — quiet, careful.*
   - *DOCTOR (FROM INSIDE): "…there was nothing more we could do. I'm so sorry."*
   All dismissable with Space. No room transition.

4. **No "Go in" option pre-grandparents'.** After dismissing, walk away. Approach the cabin door again. Same two choices, no third option.

5. **Grandparents' beat plays.** Walk left back to the grandparents' door at x≈900. Phase through. Cinematic plays.

6. **Grandparents' room left-edge glow visible.** Inside the grandparents' room, look at the left edge — a soft cool-blue glow is visible where the door is. Subtle, not pulsing.

7. **Silent phase-through exit.** Walk Pip to the left edge of the grandparents' room. He passes the door position and the room transition fires. No dialogue, no narration. He's now in the hallway.

8. **Cabin door post-grandparents'.** Walk to the cabin door at x≈1200. Press `↑`. Expected new dialogue: *"Cabin 646. The door is closed but unlocked."* (still no "Pip's cabin"). Three choices: "Go in." / "Listen at the door." / "Not now."

9. **Listen at the door, post-grandparents'.** Select "Listen at the door." Same three-line dialogue. Doctor's voice persists.

10. **Listen-at-door is optional path.** Walk away, return, this time select "Go in." directly without listening. Room transition fires.

11. **Doctor-exit cinematic plays on first entry.** Upon entering the cabin: a doctor sprite is visible at the center of the cabin, faces right, walks toward the far door at the right edge of the cabin. ~3-4 seconds. The door briefly opens, doctor fades out, door closes. Pip stands at the left side facing right, watching. No dialogue, no UI.

12. **Control restores after cinematic.** Pip is now controllable. The cabin is empty (no doctor). The far door is visible at x≈450 but does not respond to interaction.

13. **Bed and mirror behave as before.** Approach the bed: italic pre-reveal line plays. Approach the mirror: mirror cinematic fires (since grandparents' has played and breadcrumb aura is elevated).

14. **Exit and re-enter the cabin.** Walk to the cabin's left door (the entry), trigger room transition back to hallway. Approach the cabin door from the hallway. Select "Go in" again. Room transition fires. On arrival: **no doctor-exit cinematic.** The doctor is gone. Player control restores immediately.

15. **Sprint 11 panic exit still works.** Play through the mirror cinematic → bed-reveal cinematic → panic float → glide exit. Pip ends in the hallway as before. No regression.

16. **No console errors at any point.**

## Report back

After Sprint 14 lands, Claude Code reports:

1. The chosen x-positions for grandparents' door and cabin door, plus any adjustments to other hallway interactables to accommodate the new ordering.
2. Confirmation that the doctor's voice line reads as devastating-but-restrained, not melodramatic. The single line *"…there was nothing more we could do. I'm so sorry."* is doing a lot of work. If the speaker-attribution treatment looks off (e.g., DOCTOR (FROM INSIDE) doesn't fit the dialogue box), describe what looks wrong.
3. Whether the doctor sprite reads as a doctor at sprite scale, or as a generic adult male. If it reads generic, flag for a polish pass.
4. Whether the doctor's walk + exit feels naturally-paced or rushed/dragging.
5. Whether the grandparents' room left-edge glow reads as a navigational hint or as decoration. The goal is "soft, obvious to the player who's paying attention, ignorable to the player who isn't."
6. Whether the far door's visual presence in the cabin looks load-bearing or extraneous after the cinematic. If it draws too much attention as a permanent feature, flag it.
7. Any awkwardness in the dialogue node-getter pattern for the cabin door (the grandparents' door already uses this pattern).
8. Any open questions surfaced during implementation.
