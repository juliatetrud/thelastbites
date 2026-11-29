# Sprint 21: Hallway polish — post-beat-order cleanup

## Goal

Resolve the residual spatial-narrative inconsistencies introduced by the Ch1 beat-order correction (commit `bbe5bc4`): re-sequence cabin numbers so they ascend left-to-right with Pip's 646 last, refresh the luggage-trolley narration to fit its new spatial context, verify the navigational-chart decor at x=865 still reads cleanly between the sconce and grandparents' door, and confirm Beat 8 still plays correctly in the new layout.

## Definition of done

- Cabin number plaques along the hallway read left-to-right as 636, 638, 640, 642, 644 (grandparents), 646 (Pip) — ascending toward Pip's cabin at the right end
- The `CABIN_NUMBERS` map in `game/index.html` matches the canonical assignment in `design-docs/hallway.md`
- Plaques render cleanly at every door — no overlap with door fittings, sconces, or wall decor
- Luggage trolley (x=540) narration text is updated to match its new spatial context (no longer "halfway down" the hallway, no longer "between Pip's door and a porthole")
- Navigational chart at x=865 visually confirmed in browser to read cleanly adjacent to the sconce at x=810 and grandparents' door at x=920 — if it reads as cramped, decor is repositioned or muted
- Beat 8 (dark corridor) verified to play correctly from a cold start in the new hallway layout — sconce puzzle, float discovery, janitor walk all fire as specified in Sprint 20
- `design-docs/hallway.md` cabin-doors section verified against the implemented `CABIN_NUMBERS` map (should already match)
- `design-docs/04-chapter-01-cabin-646.md` Beat 5 inspectables list updated if any trolley spatial language is now stale
- Decisions Log entry added documenting the cabin number sequence as canonical, and the supersession of the Sprint 16 sequence (642–650 with grandparents=644 spatially misplaced)
- Sprint 16 Decisions Log row gets a follow-up strikethrough on the `642, 644, 646, 648, 650` sequence with a note pointing to the new entry
- No regressions in Cabin 646 gating, grandparents cinematic, mirror beat, bed reveal, or hallway-to-dark-corridor transition

## Context from design docs

### From `design-docs/06-roadmap-and-open-questions.md` — Decisions Log entry dated 2026-05-18 (beat-order correction)

The beat-order correction locked: grandparents' door at world-x 920 (was 1180), Cabin 646 door at world-x 1180 (was 480). Cabin 646 warm glow conditional on `cinematic.played.has('grandparents')`. Save schema bumped v1→v2.

### From `design-docs/hallway.md` — canonical cabin-door numbering (already updated)

> "Door positions (world-x, even integers per Sprint 16):
> - `640` — generic stateroom (decorative, no interaction)
> - `642` — generic stateroom (decorative)
> - `644` — **grandparents' cabin** (interactive — phase-through cinematic, Beat 6)
> - `646` — **Cabin 646, Pip's cabin** (interactive — room transition)
> - `648` — generic stateroom
> - `650` — generic stateroom"

**Note for implementer:** `hallway.md` is partially stale — it documents number-ordering but lists 648 and 650 *after* Pip's 646. Per Julia's 2026-05-18 ruling, Pip's 646 is the **last** door (rightmost). Grandparents' 644 sits immediately before Pip. The four generics are all numbered *below* 644: 636, 638, 640, 642. This sprint corrects both the implementation and the `hallway.md` listing.

Final canonical sequence, ascending left-to-right by world-x:

```
x=80   → 636 (generic)
x=280  → 638 (generic)
x=480  → 640 (generic)
x=700  → 642 (generic)
x=920  → 644 (grandparents)
x=1180 → 646 (Pip)
```

### From `game/index.html` — current state (post-bbe5bc4)

```javascript
const CABIN_NUMBERS = { 80: 640, 280: 642, 480: 650, 700: 648, 920: 644, 1180: 646 };
```

This needs to become:

```javascript
const CABIN_NUMBERS = { 80: 636, 280: 638, 480: 640, 700: 642, 920: 644, 1180: 646 };
```

### From `design-docs/04-chapter-01-cabin-646.md` — Beat 5 inspectables (current)

> "**A luggage cart** (world-x ~540) — *Someone packed in a hurry. There's a stuffed bear sticking out — it looks like one Babcia gave me.*"

The narration is fine as-is — the emotional content (Babcia's bear) still lands. Only the spatial framing in surrounding doc prose (if any) needs review. The line itself stays.

### From `sprints/sprint-16-hallway-detail-pass.md` — Decisions Log row (already partly retired)

The Sprint 16 entry locks cabin numbers as `even integers 640–650, with 646 = Pip's cabin and 644 = grandparents' cabin`. The number assignments to Pip and grandparents remain correct. The wider sequence (640–650) is superseded — Pip's 646 is now the highest, not a midpoint.

### From `sprints/sprint-20-dark-corridor.md` — Beat 8 verification scope

Sprint 20 implements: descending staircase visual at hallway far-right (post-Beat-5 trigger), dark-corridor room with two lighting states, held-button sconce puzzle (electricity ability), float discovery on broken glass, echo-mouse AI, janitor cart + paging system, janitor's scripted walk with Norwegian mutter, post-walk reflection dialogue, placeholder kitchen room. None of this was verified end-to-end after the beat-order correction landed.

## Implementation notes

### Cabin number renumbering

The change is a one-line edit to `CABIN_NUMBERS` in `drawHallway()` (around line 6020 in `game/index.html`). The plaque-rendering primitive `drawCabinNumberPlaque(screenX, screenY, number)` already handles 3-digit numerals — no font work needed. Spot-check that 636 and 638 render cleanly at the same pixel scale as the higher numbers (the bitmap font should already cover digits 0–9, but verify).

### Trolley narration

Read the current trolley interactable's narration in `game/index.html` (search for `hallway-luggage` or the "stuffed bear" string). The line itself is `"Someone packed in a hurry. There's a stuffed bear sticking out — it looks like one Babcia gave me."` — this stays. If any surrounding inspect text describes the trolley's *position* in the hallway (e.g., "halfway down" or "between doors"), revise to match the trolley's new context: it now sits between the first decorative door (x=480, cabin 640) and the grandparents' door (x=920). A neutral phrasing like "pushed against the wall near a numbered door" or simply no spatial framing is preferable.

### Wall decor at x=865

The navigational chart inspectable sits at world-x 865 — between the flickering sconce at x=810 and the grandparents' door at x=920. That's a 110px window for a framed chart adjacent to a door. In browser, verify:

- The chart frame doesn't visually collide with the sconce's warm pool
- The chart doesn't sit so close to the grandparents' door that it reads as part of the door fitting
- Pip can interact with the chart without the prompt overlapping the door's interaction prompt

If the chart reads as cramped, the simplest fix is to nudge it leftward toward x=720–760 (still in the gap between sconce and grandparents' door, but with more breathing room). Do not move the sconce or door positions.

### Beat 8 verification

This is browser verification, not code work. The implementer should:

1. `localStorage.clear()` and reload
2. Play through the cold-start flow: hallway → grandparents (x=920) → mirror → bed → panic → return to hallway → walk right to staircase at x=1312
3. Confirm the dark-corridor transition fires
4. In the dark corridor: verify sconce puzzle (hold ↑ for 1.5s), float discovery (step on broken glass tile at world-x 415–425 after `chapterState.sconceFixed`), janitor paging (return to grandparents' cabin, use radio), janitor's scripted walk in dark corridor with Norwegian mutter, post-walk reflection dialogue, transition to placeholder kitchen
5. Confirm `?debug=darkcorridor` still works: drops Pip at x=1270 with all flags set, walks right, fires dark-corridor transition

If any Beat 8 element misfires, that's a separate bug — file it but do not fix in this sprint. This sprint's job is to confirm the new layout doesn't *break* Beat 8, not to repair Beat 8 itself.

### Docs

- `design-docs/hallway.md`: update the cabin-doors section so 636, 638, 640, 642 are listed as the generics, with 644 grandparents and 646 Pip at the right end. Remove the 648/650 references in that section. Verify no other references to 648/650 in the file.
- `design-docs/04-chapter-01-cabin-646.md`: scan Beat 5 inspectables for any trolley spatial language; revise if stale.
- `design-docs/06-roadmap-and-open-questions.md`: new Decisions Log entry titled "Cabin number sequence corrected: ascending 636–646, Pip's 646 last." Sprint History row added. Sprint 16 Decisions Log row gets an in-line strikethrough on the `640–650` sequence claim with a pointer to the new entry.

## Files to create or modify

- `game/index.html` — update `CABIN_NUMBERS`; review trolley narration for spatial language; optionally nudge navigational chart x-position
- `design-docs/hallway.md` — update cabin-doors section to match implementation
- `design-docs/04-chapter-01-cabin-646.md` — scan Beat 5 for stale trolley spatial language
- `design-docs/06-roadmap-and-open-questions.md` — new Decisions Log entry + Sprint History row + supersession note on Sprint 16 row

## Out of scope

- Beat 8 implementation fixes. This sprint only *verifies* Beat 8 plays in the new layout. Any bugs found get filed for a separate sprint.
- Door visual redesign. Doors keep their existing brass-fitting renders.
- New inspectables. The decorative doors (636, 638, 640, 642) remain non-interactive.
- Repositioning the grandparents' or Cabin 646 doors. Those are locked at x=920 and x=1180 per the beat-order correction.
- Touching the sconce positions, porthole positions, or carpet rendering.
- Save schema changes. Schema stays at v2.
- Adding any narrative weight to the decorative doors (no flavor inspectables, no foreshadowing sounds — per Julia's 2026-05-18 decision, the decorative doors stay inert).

## Test checklist

After implementation, walk this in the browser from a cold start (`localStorage.clear()`):

**Cabin numbers:**
- [ ] Walking right from spawn, plaques read in order: 636, 638, 640, 642, 644, 646
- [ ] Pip's cabin plaque (1180) shows 646
- [ ] Grandparents' plaque (920) shows 644
- [ ] All six plaques render legibly at game scale
- [ ] No plaque overlaps door fittings, sconces, or wall decor

**Trolley narration:**
- [ ] Interact with the luggage trolley at x=540
- [ ] Narration plays without referencing a stale spatial position
- [ ] Babcia's-bear emotional beat still lands

**Navigational chart:**
- [ ] Chart visible in hallway between sconce (x=810) and grandparents' door (x=920)
- [ ] Chart frame doesn't collide visually with the sconce's warm pool
- [ ] Chart inspect prompt doesn't overlap with the grandparents' door interaction prompt
- [ ] If repositioned: confirm new position still feels mid-hallway, not bunched against the sconce

**Beat 8 verification (cold start):**
- [ ] Hallway → grandparents (x=920) → cinematic plays → exit to hallway
- [ ] Cabin 646 door now visually warm
- [ ] Enter Cabin 646 → doctor cinematic plays once → mirror → bed → panic → return to hallway at x=1164
- [ ] Walk right to x=1312 → staircase appears, dark corridor transition fires
- [ ] Dark corridor: sconce puzzle completes on 1.5s hold of ↑
- [ ] Float discovery fires on broken glass at world-x 415–425
- [ ] Return to grandparents' cabin → radio paging works → janitor walk fires in dark corridor
- [ ] Post-walk reflection dialogue plays → kitchen transition fires
- [ ] `?debug=darkcorridor` still drops Pip at x=1270; walk right triggers dark corridor

**Regressions:**
- [ ] Save and reload mid-Ch1 — game restores to correct beat
- [ ] Pause menu, fullscreen, music toggle, notebook all work
- [ ] No console errors

## Report-back

When complete, report:

1. **Whether Beat 8 played cleanly cold-start.** If anything misfired, name the specific step and the observed behavior — do not fix it in this sprint, just document.
2. **Whether the navigational chart at x=865 needed repositioning.** If yes, the new x-position and why.
3. **Whether the trolley narration needed editing or was already neutral.** If edited, before/after text.
4. **Whether any other stale spatial references surfaced during the cabin-number renumbering.** Particularly in `hallway.md` or `04-chapter-01-cabin-646.md`.
5. **Anything that fought you in implementation.** Especially around the `CABIN_NUMBERS` map (the only mechanical change) — was there other code that hardcoded the old numbers?

Commit message: `Sprint 21: hallway polish — cabin renumbering, trolley narration, Beat 8 verification.`
