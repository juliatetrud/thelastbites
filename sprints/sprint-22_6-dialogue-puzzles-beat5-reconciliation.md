# Sprint 22.6: Doc patch — `dialogue.md`, `puzzles.md`, and Beat 5 reconciliation

## Goal

Close out the three remaining design docs that still encode the pre-Sprint-22 Ch1 flow: rewrite the Beat 4 dialogue section in `dialogue.md`, retarget Puzzle 1 in `puzzles.md` so the doctor-exit cinematic fires on shared-wall arrival rather than cabin-door entry, and add a one-line clarification to Beat 5's mirror trigger in `04-chapter-01-cabin-646.md`. No code changes. After this lands, every design doc is consistent with the Sprint 22 canon and Sprint 23 can begin implementation without dodging stale references.

## Definition of done

- `design-docs/dialogue.md` Beat 4 section rewritten:
  - Pre-grandparents' two-choice dialogue ("Listen at the door" / "Not now") preserved verbatim
  - Listen sub-dialogue (`doctor-voice` node) preserved verbatim — still repeatable, still atmospheric texture forever
  - Post-grandparents' three-choice section deleted entirely
  - Replaced with a short paragraph noting that the dialogue is unchanged post-grandparents' (option A), with a pointer to Beat 6 continuation for the shared-wall first-entry path
  - "Doctor-exit cinematic (first cabin entry, no dialogue)" subsection moved out of the Beat 4 section into a new Beat 6 continuation section (see below)
- `design-docs/dialogue.md` gains a new Beat 6 continuation section between Beat 5 and Beat 6 (or between Beat 6 and Beat 7 — wherever the existing Beat 6 lives in this doc), containing the doctor-exit cinematic's "no spoken or narrated lines" note. Since the cinematic has no dialogue, this section is short — a one-paragraph placeholder pointing readers to `beats.md` Beat 6 continuation for trigger details.
- `design-docs/puzzles.md` Puzzle 1 rewritten:
  - Retitled from "Cabin door (Beat 4) — listen and enter" to "Cabin door (Beat 4) — listen only"
  - State machine pseudocode updated: no `enter-cabin` choice, no `manualTransition('cabin', 'fromLeft')` block, no `startDoctorExitCinematic` call. Both pre- and post-grandparents' branches now only handle Listen and Not-now.
  - Doctor-exit cinematic state machine subsection moved to a new Puzzle 3.5 (or Puzzle 6 — wherever it fits in the existing numbering) titled "Shared-wall phase-through + doctor-exit cinematic (Beat 6 continuation)"
  - `cabinState.doctorSeen` state-write moved from Puzzle 1 to the new puzzle
  - `cinematic.played.add('cabin-doctor-exit')` similarly moved
  - Cross-puzzle state summary table updated: `cabinState.doctorSeen` "Set by" column changes from "Puzzle 1 (doctor-exit)" to whatever the new puzzle number is
- `design-docs/puzzles.md` gains a new puzzle entry for the shared-wall phase-through and doctor-exit cinematic, with its own state machine pseudocode. Mirrors `beats.md` Beat 6 continuation language.
- `design-docs/04-chapter-01-cabin-646.md` Beat 5 trigger updated:
  - Current text: "Inside the cabin, post-doctor-cinematic, player presses ↑ near the mirror at world-x ~280."
  - New text (minimal edit): "Inside the cabin, post-doctor-cinematic *(which fires on shared-wall arrival in Beat 6 continuation, not on cabin-door entry)*, player presses ↑ near the mirror at world-x ~280."
- `design-docs/06-roadmap-and-open-questions.md` Sprint History row added for Sprint 22.6
- No code changes
- No edits to shipped sprint specs (Sprint 14 and Sprint 11 specs remain historical record; supersession is via the existing Decisions Log entries)

## Context from design docs

### Why these three files

Sprint 22 (`sprint-22-phase-through-doc-patch.md`) updated `01-story-bible.md`, `04-chapter-01-cabin-646.md`, `grandparents-cabin.md`, `cabin-646.md`, `hallway.md`, `02-game-design.md`, and `06-roadmap-and-open-questions.md`. Sprint 22.5 (`sprint-22_5-beats-and-dark-corridor-reconciliation.md`) covered `beats.md` and `dark-corridor.md`. Sprint 22.6 closes the last three docs Claude Code flagged in the Sprint 22.5 report-back.

### The locked canon (from Sprint 22 Decisions Log, 2026-05-18)

1. Pip's first entry to Cabin 646 is via the shared wall from grandparents' cabin (Beat 6 continuation).
2. The doctor-exit cinematic fires on shared-wall arrival, not on cabin-door entry.
3. The Cabin 646 hallway door at x≈1180 is the return-visit entry only. It never offers "Go in" (option A confirmed by Julia, 2026-05-18).
4. Pre- and post-grandparents': the door dialogue is identical — "Listen at the door" / "Not now." Listening replays the doctor's voice as atmospheric texture forever.
5. Return visits to Cabin 646 are silent phase-throughs through the wooden door — no dialogue, no cinematic, no prompt.
6. The shared-wall traversal has no dramatic pause — Pip walks into the wall and through. The shimmer is the only visual punctuation. (Locked 2026-05-18 in conversation with Julia.)

### `dialogue.md` Beat 4 — current text that is stale

The Beat 4 section currently includes:

> "**Post-grandparents' (Beat 6 has played)** — Opening line: *Cabin 646. The door is closed but unlocked.* (roman). Three choices: 1. **Go in.** 2. **Listen at the door.** (Same sub-dialogue as above. Still repeatable.) 3. **Not now.**"

Under the locked canon, no "Go in" choice exists and the "closed but unlocked" line never appears. The pre-grandparents' opening line *"Cabin 646. The door is closed."* remains the only opening line, used in both states.

The "Doctor-exit cinematic (first cabin entry, no dialogue)" subsection that follows is correctly describing the cinematic, but it's filed under Beat 4. Under the locked canon, this cinematic fires in Beat 6 continuation.

### `puzzles.md` Puzzle 1 — current text that is stale

Puzzle 1's state machine includes the post-grandparents' branch:

> "if cinematic.played.has('grandparents'): showDialogue(post-gp-node) — on choice 'enter-cabin': closeDialogue(); wait 310ms; manualTransition('cabin', 'fromLeft'): ... if !cabinState.doctorSeen: startDoctorExitCinematic(() => { cabinState.doctorSeen = true; setRoomStrip() })"

Under the locked canon, there is no `enter-cabin` choice from the hallway door. The cabin-door inspection's post-grandparents' branch is structurally identical to pre-grandparents' — only Listen and Not-now.

The doctor-exit cinematic state machine subsection at the bottom of Puzzle 1 belongs to the shared-wall traversal puzzle, not to Puzzle 1.

### `04-chapter-01-cabin-646.md` Beat 5 — current text that is technically correct but misleading

Beat 5's trigger reads:

> "Inside the cabin, post-doctor-cinematic, player presses ↑ near the mirror at world-x ~280."

This is technically still correct — the doctor cinematic does play before the mirror is accessible. The cinematic just fires on shared-wall arrival in Beat 6 continuation, not on cabin-door entry. A reader following the doc without context might infer the cinematic fires on cabin-door entry. One parenthetical clause closes the ambiguity.

## Implementation notes

### `dialogue.md` Beat 4 rewrite — surgical edits

1. Keep the "Pre-grandparents' (Beat 6 not yet played)" subsection verbatim. Opening line, Listen sub-dialogue, Not-now — all unchanged.
2. Delete the "Post-grandparents' (Beat 6 has played)" subsection's three-choice block entirely. Delete the *"Cabin 646. The door is closed but unlocked."* line.
3. Replace the deleted post-grandparents' subsection with a short paragraph:

   > "**Post-grandparents' (Beat 6 has played):** The dialogue is *unchanged* — same opening line (*Cabin 646. The door is closed.*), same two choices ("Listen at the door" / "Not now"), same Listen sub-dialogue. Pip's first entry to Cabin 646 has already happened via the shared wall in Beat 6 continuation (see `beats.md` § Beat 6 continuation). For return visits to Cabin 646, Pip phases through this door silently — no dialogue, no narration. The 'Listen at the door' choice persists as atmospheric texture; the doctor's voice remains hearable indefinitely. No 'Go in' choice ever appears on this door."

4. Delete the "Doctor-exit cinematic (first cabin entry, no dialogue)" subsection from Beat 4. The cinematic still has no dialogue; the placement is what's wrong.

### `dialogue.md` Beat 6 continuation — new section

Add a new section. Suggested heading: `## Beat 6 continuation: Shared-wall phase-through (no dialogue)`. Place it between Beat 6 and Beat 7.

Since the shared-wall traversal and doctor-exit cinematic have no spoken or narrated dialogue, this section is intentionally short:

> "**Status:** No dialogue. The shared-wall traversal and the doctor-exit cinematic that follows it are both silent — pure visual sequences. See `beats.md` § Beat 6 continuation for the full beat description and `puzzles.md` § [new puzzle number] for the state machine. This section exists in `dialogue.md` only to make explicit that *no dialogue lines belong to this beat* — readers searching for Beat 6 continuation text will find this pointer."

### `puzzles.md` Puzzle 1 rewrite — surgical edits

1. Retitle Puzzle 1 from "Cabin door (Beat 4) — listen and enter" to "Cabin door (Beat 4) — listen only".
2. Update Type from "Conditional dialogue + room transition" to "Conditional dialogue (no room transition from this door on first visit)".
3. Update State read: remove `cabinState.doctorSeen` (that flag is no longer read here). Keep `cinematic.played.has('grandparents')`.
4. Update State written: remove `cabinState.doctorSeen set to true after first cabin entry` and `cinematic.played.add('cabin-doctor-exit')`. The remaining state writes for Puzzle 1: none. This puzzle is purely a dialogue display now.
5. Update the state machine pseudocode. Both branches collapse to the same shape:

   ```
   on inspect(hallway-cabin-door):
     // Pre- or post-grandparents', the dialogue is identical
     showDialogue(cabin-door-node)  // see dialogue.md
     on choice 'listen-door':
       showDialogue(doctor-voice-node)
     on choice 'not-now-cabin':
       closeDialogue()

   on roomTransition fired by player walking into cabin door post-Beat-6:
     // Silent phase-through — no dialogue, no cinematic
     // The phase-through ability is fully understood by this point
     standardWoodenDoorTransition('cabin', 'fromLeft')
   ```

   *(Note for Sprint 23: the second block is approximate. Implementation may handle return-visit transitions via the existing transition system without a separate code path — Pip just walks into the door's interactable zone and the room changes. Sprint 23 locks the exact mechanism.)*

6. Delete the "Doctor-exit cinematic state machine (sub-puzzle)" subsection from Puzzle 1.

### `puzzles.md` new puzzle — shared-wall phase-through + doctor-exit cinematic

Add a new puzzle entry. Suggested placement: immediately after Puzzle 3 (Grandparents' phase-through + cinematic), since this is the continuation of Beat 6. Suggested title: `## Puzzle 3.5: Shared-wall phase-through + doctor-exit cinematic (Beat 6 continuation)`.

Use Puzzle 3's structure as a template. Content:

- **Status:** Not shipped. Sprint 23 implements.
- **Type:** Traversal trigger → room transition → cinematic.
- **State read:**
  - `cinematic.played.has('grandparents')` — gates whether the shared wall is traversable (it shouldn't be before the cinematic plays).
  - `cabinState.doctorSeen` — gates whether the doctor-exit cinematic plays on arrival.
- **State written:**
  - `cabinState.doctorSeen: false → true` after doctor-exit cinematic ends.
  - `cinematic.played.add('cabin-doctor-exit')` after cinematic ends.
- **State machine pseudocode:**

  ```
  on pip.x >= SHARED_WALL_TRIGGER_X in grandparents room when cinematic.played.has('grandparents'):
    // No ↑ required, no pause. Walking into the wall is the trigger.
    showShimmer()  // brief cool-blue pulse on right wall
    wait ~0.5s
    transition.active = true
    overlay.opacity = 1
    wait 200ms
    currentRoom = 'cabin'
    pip.x = rooms.cabin.pipEntryX.fromLeft
    pip.facing = 'right'
    if !cabinState.doctorSeen:
      startDoctorExitCinematic(() => {
        cabinState.doctorSeen = true
        cinematic.played.add('cabin-doctor-exit')
        setRoomStrip()
      })
    else:
      setRoomStrip()
    transition.active = false
    overlay.opacity = 0
  ```

- **Doctor-exit cinematic state machine (sub-puzzle):** Move the existing pseudocode block here verbatim from old Puzzle 1. The block beginning `startDoctorExitCinematic(onEnd): cinematic.active = true; cinematic.name = 'cabin-doctor-exit'; doctorExit.x = 280...` is unchanged in behavior — only its trigger location moves.
- **Notes:**
  - The shared-wall traversal has no dramatic pause. Pip walks into the wall and through. The shimmer is the only visual punctuation. *(Confirmed by Julia 2026-05-18.)*
  - This is the **first mechanical use of phase-through-wood**. Narrative discovery was the grandparents' door at the start of Beat 6. The shared wall is the moment the player has *chosen* to use the ability.
  - Return visits to Cabin 646 use the hallway door at x≈1180, not the shared wall. The shared wall is one-directional and one-time. *(Sprint 23 confirms whether the shared wall stays drawn after first use or fades to a normal wall.)*

### `puzzles.md` cross-puzzle state summary table update

In the "Cross-puzzle state summary" table at the bottom of `puzzles.md`, update the `cabinState.doctorSeen` row:

- **Set by** column: change from "Puzzle 1 (doctor-exit)" to "Puzzle 3.5 (doctor-exit on shared-wall arrival)"
- **Read by** column: change from "Puzzle 1" to "Puzzle 3.5" (the cinematic doesn't replay)
- **Effect when true** column: unchanged

### `04-chapter-01-cabin-646.md` Beat 5 trigger — single-line edit

Find Beat 5's "Trigger" line:

> "Inside the cabin, post-doctor-cinematic, player presses ↑ near the mirror at world-x ~280."

Replace with:

> "Inside the cabin, post-doctor-cinematic *(which fires on shared-wall arrival in Beat 6 continuation, not on cabin-door entry — see `beats.md` § Beat 6 continuation)*, player presses ↑ near the mirror at world-x ~280."

No other Beat 5 edits.

### `06-roadmap-and-open-questions.md` Sprint History row

Add a new row after the Sprint 22.5 row:

> | 22.6 | Doc patch — `dialogue.md`, `puzzles.md`, Beat 5 reconciliation | 2026-05-18 | Beat 4 in `dialogue.md` rewritten — no "Go in" choice, no "closed but unlocked" line; post-grandparents' dialogue is identical to pre-grandparents'. Doctor-exit cinematic content moved from Beat 4 to a new Beat 6 continuation pointer. Puzzle 1 in `puzzles.md` retitled and stripped — now dialogue-only, no transition, no cinematic. New Puzzle 3.5 added covering the shared-wall traversal and doctor-exit cinematic. Cross-puzzle state summary table updated. `04-chapter-01-cabin-646.md` Beat 5 trigger clarified with parenthetical. Completes the Sprint 22 doc-patch wave — every design doc now consistent with the locked canon. No code changes. No Decisions Log entry needed — Sprint 22's entry already locked the canon. |

No new Decisions Log entry. The shared-wall-walk-through-without-pause confirmation could go in the log, but it's narrow enough that the Sprint History row covers it. *(Optional: Julia, if you want a one-line Decisions Log entry locking "no dramatic pause on shared-wall traversal," I can add it. My read: not strictly necessary, since the pseudocode lives in `puzzles.md` now.)*

## Files to create or modify

- `design-docs/dialogue.md`
- `design-docs/puzzles.md`
- `design-docs/04-chapter-01-cabin-646.md`
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Code changes. Implementation is Sprint 23.
- Editing Sprint 14 or Sprint 11 shipped specs. Supersession is via the existing Decisions Log entries.
- New design decisions. This sprint locks no new canon. It reconciles three docs with Sprint 22's already-locked decisions.
- Touching `cabin-646.md`, `grandparents-cabin.md`, `hallway.md`, `01-story-bible.md`, `02-game-design.md`, `beats.md`, or `dark-corridor.md`. These were updated in Sprint 22 and Sprint 22.5 and are correct.
- The decision on whether the shared wall stays drawn after first use or fades to a normal wall. That's a Sprint 23 implementation question (or a separate design call before Sprint 23 begins). Flagged in the new puzzle's notes.

## Test checklist

Reading-only verification:

- [ ] `dialogue.md` Beat 4 has no "Go in" choice in either pre- or post-grandparents' subsection
- [ ] `dialogue.md` Beat 4 has no *"Cabin 646. The door is closed but unlocked."* line
- [ ] `dialogue.md` Beat 4 post-grandparents' subsection is the short pointer paragraph, not a three-choice block
- [ ] `dialogue.md` Beat 4 has no "Doctor-exit cinematic" subsection
- [ ] `dialogue.md` has a new Beat 6 continuation section (one paragraph, points to `beats.md` and `puzzles.md`)
- [ ] `puzzles.md` Puzzle 1 title reads "listen only" not "listen and enter"
- [ ] `puzzles.md` Puzzle 1 state machine has no `enter-cabin` choice, no `manualTransition` call, no `startDoctorExitCinematic` call
- [ ] `puzzles.md` Puzzle 1 does not write `cabinState.doctorSeen`
- [ ] `puzzles.md` has a new Puzzle 3.5 (or equivalent number) covering the shared-wall traversal and doctor-exit cinematic
- [ ] `puzzles.md` new puzzle's pseudocode shows no pause between Pip touching the wall and the shimmer/transition
- [ ] `puzzles.md` cross-puzzle state summary table's `cabinState.doctorSeen` row "Set by" column references the new puzzle, not Puzzle 1
- [ ] `04-chapter-01-cabin-646.md` Beat 5 trigger line includes the parenthetical clause about shared-wall arrival
- [ ] `06-roadmap-and-open-questions.md` Sprint History has a Sprint 22.6 row
- [ ] No code files touched
- [ ] No shipped sprint specs edited

## Report-back

When complete, report:

1. **Did anything in `dialogue.md` resist the rewrite?** Particularly the speaker-name treatment for `DOCTOR (FROM INSIDE)` in the Listen sub-dialogue — that should remain unchanged. Confirm.
2. **`puzzles.md` numbering.** The new puzzle was placed as "Puzzle 3.5" in this spec for clarity. Does the doc's existing numbering convention support a decimal puzzle number, or did you renumber subsequent puzzles? If renumbered, list the new sequence. *(My read: a decimal number is fine and avoids cascading renumbering, but defer to what reads cleanly in the doc.)*
3. **Any other passages in `puzzles.md` that referenced Puzzle 1's old transition behavior.** Particularly the cross-puzzle state summary and any "Set by"/"Read by" cells that mention Puzzle 1's transition.
4. **Did Beat 5's parenthetical clause break the surrounding paragraph's rhythm?** If it reads clunky in context, propose an alternative phrasing and apply it. *(The clause exists to disambiguate, not to be elegant — clunky-but-clear beats elegant-but-ambiguous.)*
5. **Anything in the Beat 6 continuation new section in `dialogue.md` that should also live in `dialogue.md` proper?** Specifically, if the doctor-exit cinematic ever gains a sound cue or a sigh from Pip in a future design pass, where would that line live? *(Not blocking — just a pointer for the future.)*

Commit message: `Sprint 22.6: doc patch — dialogue.md, puzzles.md, Beat 5 reconciliation.`
