# Sprint 22.5: Doc patch — `beats.md` and `dark-corridor.md` reconciliation

## Goal

Update the two remaining design docs that still encode the pre-Sprint-22 Ch1 flow: rewrite Beat 4 in `beats.md` to reflect the new canonical flow (cabin door is return-visit-only; no "Go in" prompt ever appears on the hallway door) and add a Beat 6 continuation describing the shared-wall phase-through; add a clarifying note to `dark-corridor.md` that Pip's phase-through-wood ability has already been *mechanically* exercised before he reaches the janitor's cart. No code changes.

## Definition of done

- `design-docs/beats.md` Beat 4 section rewritten:
  - World-x reference updated from `~480` to `~1180`
  - Pre-grandparents' two-choice dialogue ("Listen at the door" / "Not now") preserved verbatim — that's still canonical
  - Post-grandparents' three-choice section deleted entirely (no "Go in" appears under option A)
  - The "Doctor-exit cinematic (first cabin entry only)" subsection moved to Beat 6 continuation, not Beat 4
  - Beat 4 simplified to: pre-grandparents' interaction is "Listen / Not now"; post-grandparents' interaction is unchanged ("Listen / Not now" — the door's "Listen at the door" line stays heard-able forever as atmospheric texture); return visits to Cabin 646 happen via silent phase-through through the door (the door is wooden; Pip's ability handles it)
- `design-docs/beats.md` gains a new Beat 6 continuation section describing the shared-wall phase-through and the doctor-exit cinematic firing on shared-wall arrival
- `design-docs/dark-corridor.md` cart-inspection section updated to clarify that the cart's wood-and-canvas phase-through is consistent with Pip's already-learned phase-through ability (mechanically exercised at the shared wall in Beat 6); no implication that the cart is where phase-through is taught
- `design-docs/06-roadmap-and-open-questions.md` Sprint History row added for Sprint 22.5
- No code changes
- No edits to shipped sprint specs

## Context from design docs

### `beats.md` Beat 4 — current text that is stale

The Beat 4 section currently includes:

> "Trigger: Player presses `↑` near the cabin door at world-x `~480` in the hallway."

World-x is wrong (now ~1180 per Sprint 20 beat-order correction).

> "Post-grandparents' (Beat 6 has played) — Dialogue: *Cabin 646. The door is closed but unlocked.* Three choices: Go in / Listen at the door / Not now."

Under Sprint 22's locked flow plus option A (confirmed): no "Go in" prompt ever appears. Pip's first entry to Cabin 646 is via the shared wall from grandparents' cabin (Beat 6 continuation), and return entries are silent phase-throughs through the door.

> "Doctor-exit cinematic (first cabin entry only) — Cabin scene fades in. Doctor sprite visible at center-right..."

This subsection is correctly describing the doctor cinematic, but it's filed under Beat 4 (the cabin door beat). It belongs under Beat 6 continuation now, since first-cabin-entry happens through the shared wall.

### `dark-corridor.md` cart section — current text

> "**Behavior:** Pip can phase through the cart (it's wood and canvas, not metal — phase-through ability applies), but he cannot push it (he's a ghost; he has no mass)."

This is still correct, but doesn't make it clear that the player should already understand phase-through by the time they reach Beat 8. Worth a clarifying sentence so a reader of this doc in isolation doesn't think the cart is where phase-through is taught.

### The new canonical flow (from Sprint 22 Decisions Log entry, 2026-05-18)

Locked:

1. Pip phases through the grandparents' door from the hallway (Beat 6 start — *narrative* discovery of phase-through-wood).
2. Cinematic plays. Pip is in room mode in grandparents' cabin.
3. Pip walks right toward the shared wall (right side of grandparents' room).
4. Cool-blue glow patch signals the phase-through point. Pip walks into the wall and passes through.
5. Pip arrives in Cabin 646 left side. The doctor-exit cinematic fires here. `cabinState.doctorSeen = true`.
6. Mirror → bed → panic glide → Pip exits to hallway through the cabin door.
7. All subsequent entries to Cabin 646 use the hallway door at x=1180 as a normal wooden door — silent phase-through, no dialogue gate.
8. The hallway door at x=1180 retains the "Listen at the door / Not now" dialogue forever — pre- and post-grandparents'. Listening replays the doctor's voice as atmospheric texture. The door never offers "Go in." (Option A, confirmed by Julia.)

## Implementation notes

### `beats.md` Beat 4 rewrite

The Beat 4 section needs surgical edits, not a full rewrite. Specifically:

1. Update the world-x reference from `~480` to `~1180`.
2. In the "Player inputs allowed" paragraph: remove the "During doctor-exit cinematic" bullet — that cinematic no longer fires on cabin-door entry. Remove the "Inside the cabin: full room-mode controls" bullet — Pip doesn't enter the cabin through this door on first visit.
3. Keep the pre-grandparents' two-choice dialogue verbatim ("Listen at the door" / "Not now").
4. Delete the entire post-grandparents' three-choice section. Replace with a short paragraph:
   > "**Post-grandparents' (Beat 6 has played):** The dialogue and choices are *unchanged* from pre-grandparents'. Pip's first entry to Cabin 646 has already happened via the shared wall (see Beat 6 continuation below). For return visits, Pip phases through this door silently — no dialogue, no cinematic. The 'Listen at the door' option remains available as atmospheric texture; the doctor's voice is still hearable indefinitely."
5. Delete the "Doctor-exit cinematic (first cabin entry only)" subsection entirely. Move its content (the five-step sequence) to a new Beat 6 continuation section.
6. Update "Exit condition" and "State changes" accordingly — no `cabinState.doctorSeen` flip in Beat 4; that happens in Beat 6 continuation now.

### `beats.md` Beat 6 continuation — new section

Add after the existing Beat 6 (grandparents' cinematic + room-mode inspectables) and before Beat 7 (radio). Suggested heading: `## Beat 6 continuation: The shared wall (first entry to Cabin 646)`.

Content should mirror the language already in `grandparents-cabin.md` and `04-chapter-01-cabin-646.md`:

- **Mode:** Room (grandparents' cabin) → Cinematic (doctor exit) → Room (cabin 646)
- **Trigger:** Pip walks into the right wall of grandparents' cabin after the cinematic and inspectables. Cool-blue glow patch signals the traversal point.
- **What happens:**
  1. Pip's hand reaches the wall. The wall shimmers briefly.
  2. Screen transition. Pip arrives in Cabin 646 left side, facing right.
  3. Doctor-exit cinematic fires (the same five-step sequence currently in Beat 4): doctor walks toward far cabin door (world-x ~450), door opens, doctor fades, door closes. ~2–3 seconds, no dialogue.
  4. Pip stands at the entry side watching. Control restores after the cinematic.
  5. `cabinState.doctorSeen = true`. Cabin is empty. Mirror and bed are now interactable for Beats 3 (mirror) and 3-continued (bed reveal).
- **This is the first mechanical use of phase-through-wood.** Narrative discovery was the grandparents' door at the start of Beat 6. The shared-wall traversal is the moment phase-through becomes a verb the player has chosen to use.
- **Exit condition:** Doctor-exit cinematic ends. `cabinState.doctorSeen: false → true`.
- **State changes:** `cabinState.doctorSeen: false → true`. `chapterState.phaseThroughUsed: false → true` (if such a flag is added in Sprint 23; otherwise leave this line out).
- **Files involved:** `game/index.html` — shared-wall trigger in grandparentsObjects or as a Pip-x-position check; cabin-646 left-edge arrival logic; doctor-exit cinematic registered under `cinematic.played.has('doctor-exit')` (or whatever the existing key is).

### `dark-corridor.md` cart-inspection clarification

In the janitor's cart section, find the line:

> "**Behavior:** Pip can phase through the cart (it's wood and canvas, not metal — phase-through ability applies), but he cannot push it (he's a ghost; he has no mass)."

Replace with:

> "**Behavior:** Pip can phase through the cart (it's wood and canvas, not metal — phase-through ability applies, which Pip has already used mechanically at the shared wall in Beat 6), but he cannot push it (he's a ghost; he has no mass). The cart is not a teaching moment for phase-through; by the time Pip reaches Beat 8, the ability is fully understood."

### `06-roadmap-and-open-questions.md` — Sprint History row

Add a new row:

| 22.5 | Doc patch — `beats.md` and `dark-corridor.md` reconciliation | 2026-05-18 | Beat 4 in `beats.md` rewritten to remove the post-grandparents' three-choice sequence (option A: the hallway door never offers "Go in"). New Beat 6 continuation section added describing the shared-wall phase-through and doctor-exit cinematic on shared-wall arrival. `dark-corridor.md` cart-inspection clarified — phase-through is already known by Beat 8. No code changes. Completes Sprint 22's doc patch by catching the two files Claude Code flagged as potentially stale. |

No new Decisions Log entry — the canonical decision was already locked in Sprint 22's 2026-05-18 entry. This is housekeeping that makes the rest of the docs consistent with that decision.

## Files to create or modify

Modify only — no new files, no code:

- `design-docs/beats.md`
- `design-docs/dark-corridor.md`
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Any code changes. `game/index.html` is not touched.
- Editing Sprint 14 or Sprint 11 spec files. They remain shipped specs with their original wording; supersession is via Decisions Log entries.
- Writing Sprint 23 implementation. Sprint 23 follows after this patch lands.
- Any new design decisions. This sprint locks no new canon — it only reconciles the docs with Sprint 22's already-locked decisions.

## Test checklist

Reading-only verification:

- [ ] `beats.md` Beat 4 world-x reads `~1180`, not `~480`
- [ ] `beats.md` Beat 4 has no "Go in" choice in either pre- or post-grandparents' state
- [ ] `beats.md` Beat 4 has no "Doctor-exit cinematic" subsection (it's been moved to Beat 6 continuation)
- [ ] `beats.md` has a new Beat 6 continuation section between the existing Beat 6 and Beat 7
- [ ] `beats.md` Beat 6 continuation describes the shared-wall phase-through and the doctor-exit cinematic
- [ ] `dark-corridor.md` cart-inspection mentions that phase-through is already known by Beat 8
- [ ] `06-roadmap-and-open-questions.md` Sprint History has a Sprint 22.5 row
- [ ] No code files touched

## Report-back

When complete, report:

1. **Any other passages in `beats.md` that referenced the old flow.** Particularly Beat 5 (mirror trigger preconditions — should reference Beat 6 continuation, not Beat 4-via-door) and Beat 6 (grandparents) — confirm those still read correctly.
2. **Whether the Beat 6 continuation section's heading/numbering reads naturally.** "Beat 6 continuation" is not standard beat numbering. If a cleaner label exists (e.g., "Beat 6b" or "Beat 6, part 2"), flag it.
3. **Whether `dark-corridor.md`'s cart section needs any other tweaks.** Particularly the line that says "Pip wonders how to get past it" — that line is still correct (it's narration of the puzzle moment), but worth a sanity check.
4. **Any other docs (e.g., `puzzles.md`, `dialogue.md`, `ch01-cabin-646-outline.md`) that still reference the old flow.** Flag them but do not edit — they may be addressed in a future patch.

Commit message: `Sprint 22.5: doc patch — beats.md and dark-corridor.md reconciliation.`
