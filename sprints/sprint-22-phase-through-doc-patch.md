# Sprint 22: Doc patch — phase-through flow + Ch1 as teaching chapter

## Goal

Update the canonical design docs to reflect three connected decisions before any implementation work is sprinted: (1) the grandparents → phase-through-wall → Cabin 646 flow, (2) Ch1 framed explicitly as the teaching chapter where Pip discovers each ability through use, and (3) phase-through-wood gains a second discovery/use beat (the shared wall between grandparents' and Cabin 646). No code changes in this sprint.

## Definition of done

- `design-docs/01-story-bible.md` updated to frame Ch1 as the teaching chapter where Pip's five abilities are each *discovered through use*, not granted
- `design-docs/04-chapter-01-cabin-646.md` rewritten across Beats 4, 5, and 6 to lock the new flow: hallway → grandparents (via door phase-through) → shared-wall phase-through → Cabin 646 (mirror → bed → panic) → hallway via door
- `design-docs/grandparents-cabin.md` updated to add the shared-wall phase-through as a Beat 6 continuation, including the right-wall position and the visual cue
- `design-docs/cabin-646.md` updated to note that first entry can be via shared-wall phase-through (from grandparents') in addition to the door
- `design-docs/hallway.md` updated to note that Cabin 646's hallway door is still a real door (for return entries) but is no longer the *first* way Pip reaches Cabin 646
- `design-docs/06-roadmap-and-open-questions.md` gains a Decisions Log entry locking the new flow and the teaching-chapter framing; relevant prior entries get strikethrough-retired with pointers to the new entry
- Sprint 14 and Sprint 11 specs are not edited (they're shipped specs), but their doc-impact claims in `06-roadmap-and-open-questions.md` are reviewed for staleness
- Treat auto-stop behavior is documented as a tone rule in `02-game-design.md` (or wherever interaction rules live) — Pip should not be force-stopped at treat proximity; interaction is the teaching moment, not proximity
- Cabin renumbering (636, 638, 640, 642, 644, 646 ascending left-to-right) is confirmed in `hallway.md` and `04-chapter-01-cabin-646.md` if not already

## Context from design docs

### The current Ch1 flow (post-bbe5bc4, what's about to change)

From `04-chapter-01-cabin-646.md`:

> "Beat 4: The cabin door (listen + enter). After grandparents' cinematic: 'Cabin 646. The door is closed but unlocked.' Three choices: Go in / Listen at the door / Not now. Go in → room transition → doctor cinematic on first entry."

> "Beat 6: GRANDPARENTS' CABIN (the gut punch). Pip phases through the door. Cinematic plays. After cinematic: room mode, Pip can inspect Babcia / Dziadek / photograph / suitcase. Walking off left edge returns to hallway."

The current flow has Pip exit grandparents' through the left wall back to the hallway, then walk right to Cabin 646's door, then enter via the door.

### The new Ch1 flow (what this doc patch locks)

Pip phases through the **grandparents' door from the hallway** (first phase-through use — narrative ability discovery, already canonical). The cinematic plays. After the cinematic, Pip is in room mode in the grandparents' cabin.

Pip walks right. The shared wall between grandparents' (cabin 644) and Pip's cabin (646) is on the right side of the grandparents' room. Pip's hand reaches the wall — and passes through. Pip phases through the shared wall and arrives in Cabin 646 on its left side.

This is the **second phase-through use** — the ability is no longer just narratively established but mechanically exercised. The player sees that phase-through is a real verb they can use to traverse, not just a one-time scripted thing.

In Cabin 646: mirror beat → bed reveal → panic. Pip exits via the cabin door back into the hallway during the panic glide (he's not exploring abilities mid-panic; he uses the obvious exit).

After the panic, Pip is in the hallway. He walks right past Cabin 646's door, past the staircase trigger at x=1312, and Beat 8 (dark corridor) begins.

### Cabin 646's hallway door remains real

Cabin 646's hallway door (x=1180) stays an enterable door. A player who returns to Cabin 646 later (after Beat 8, in subsequent chapters, or via replay) enters via the door normally. The phase-through-wall is the *first-visit* path, tied to the emotional beat. The door is the *return* path.

### Doctor cinematic gating

The doctor-exit cinematic currently fires on `cabinState.doctorSeen === false` when entering the cabin via the hallway door. Under the new flow, the cinematic should fire on the *first entry to Cabin 646 regardless of entry method* — whether via shared-wall phase-through (first visit) or via the hallway door (return visits before the first-visit ever happens, which shouldn't be possible but the gating should still work).

In practice: the first entry is the phase-through. The doctor cinematic plays when Pip arrives in Cabin 646 from the shared wall. `cabinState.doctorSeen` is set true after. All subsequent entries (via door or wall) skip the cinematic.

### Phase-through ability — what gets taught when

From `04-chapter-01-cabin-646.md`:

> "Abilities Earned: 1. Walk through wood (not metal). Beat 4, cabin door."

This is stale. Per Sprint 04 and the current `grandparents-cabin.md`, the ability is canonically *discovered* at the grandparents' door (Beat 6), not Beat 4. This sprint locks:

- **Phase-through discovery moment:** Beat 6 first entry — Pip's hand passes through the grandparents' cabin door. Narrative discovery, no menu, no journal entry.
- **Phase-through first mechanical use:** continuing Beat 6 — Pip phases through the shared wall to reach Cabin 646. The ability is now a verb the player understands.
- **Phase-through future uses:** the dark corridor's janitor cart in Beat 8 (per `dark-corridor.md`, "Pip can phase through the cart").

The cabin door at x=1180 is no longer a phase-through teaching moment. Pre-grandparents', Pip can't enter Cabin 646 (the door is closed, narratively). Post-grandparents', he's already inside (he phased through the wall). Returning to the cabin via the door is a normal interaction; the door is closed but he opens it (mechanically, walks through).

### From `01-story-bible.md` — what Ch1 teaches

From the existing doc:

> "What This Chapter Teaches the Player: How to walk and inspect (room mode); How dialogue choices appear and resolve; That abilities are *discovered*, not granted from a menu; That the world has things you can't immediately solve and abilities are how you solve them; That food is the central verb of this game; That cinematics happen at emotional peaks, not as cutscenes between zones."

This is mostly right but underweights one thing: **Ch1 is the teaching chapter for all five of Pip's abilities.** Each ability has a discovery moment in Ch1. Chapters 2+ assume the player knows what Pip can do; Ch1 builds that knowledge through play. Doc patch adds this as an explicit framing line.

### Treat auto-stop (issue 1 from Julia's note)

The current behavior force-stops Pip at the first treat. This contradicts the design principle that abilities and verbs are *discovered through use*, not *granted by proximity*. Treats should be visible (warm-humming aura) but not coercive. Pip walks past until the player chooses to interact. Document this as a tone rule.

## Implementation notes

This is a docs-only sprint. No `game/index.html` edits. The implementation sprint that follows (Sprint 23) will:
1. Build the right-wall phase-through interactable in the grandparents' cabin
2. Build the corresponding left-wall arrival in Cabin 646
3. Update the doctor-cinematic trigger to fire on first 646 entry regardless of entry method
4. Fix the treat auto-stop behavior
5. Apply cabin renumbering if Sprint 21 hasn't shipped

Sprint 23 cannot be written until Sprint 22's doc patch lands, because Sprint 23 must reference the new canonical flow in `04-chapter-01-cabin-646.md` and the new ability-teaching framing in `01-story-bible.md`.

### Doc-by-doc changes

**`01-story-bible.md`**

- "What This Chapter Teaches the Player" section: add an explicit line that Ch1 is the teaching chapter for Pip's five ghost abilities, and that each ability has a discovery moment within Ch1.
- Seven-Beat Arc Beat 1: already updated in the 2026-05-18 beat-order correction. Verify it still reads correctly under the new flow (hallway → grandparents → phase-through-wall → Cabin 646).

**`04-chapter-01-cabin-646.md`**

- Beat 4 rewrite: the cabin door at x=1180 is not the first phase-through teaching moment. Pre-grandparents': "Cabin 646. The door is closed." Two choices: Listen / Not now. (Same as now.) Post-grandparents': **Pip is already inside Cabin 646** because he phased through the shared wall. The hallway-side door dialogue does not need a "Go in" option for the first-visit flow. For return visits (after Pip has left and come back), the door behaves like any other wooden door — Pip phases through, no dialogue gate. *(Open question for Sprint 23: do we keep the "Listen" choice as a permanent atmospheric option, or remove it entirely post-grandparents' since Pip can phase in and listening adds nothing? Flag for Julia.)*
- Beat 5 (mirror): trigger remains the same — Pip approaches the mirror in Cabin 646, cinematic plays. Precondition is unchanged (`cinematic.played.has('grandparents') === true`). What changes is *how Pip got there*: he phased through the shared wall, not through the cabin door.
- Beat 6 rewrite: extend the beat to include the shared-wall phase-through. After the inspectables sequence (Babcia, Dziadek, photo, suitcase), Pip walks right toward the shared wall. The wall has a soft visual cue (similar to the cool-blue glow at the left-edge door — a faint indicator). Walking into the wall triggers the phase-through: a brief moment of Pip's hand passing through, the screen transitions to Cabin 646, Pip arrives on the left side facing right. The doctor-exit cinematic fires here (first 646 entry). Beat 6 ends with Pip in Cabin 646, control restored.
- Abilities Earned section: update entry 1 to clarify the two-stage discovery — narrative discovery at the grandparents' door, first mechanical use at the shared wall.

**`grandparents-cabin.md`**

- Spatial layout: add the shared wall on the right side. Describe its visual treatment — same wall texture as the rest of the cabin, but with a subtle cool-blue glow patch at the position where Pip can phase through (similar to the left-edge door glow).
- Inspectables: the shared wall is not an inspectable — it's a traversal trigger. Walking into it (right edge of grandparents' room past inspectables) fires the phase-through.
- Add a section: "Phase-through to Cabin 646 (Beat 6 continuation)." Document the moment: Pip walks right, his hand reaches the wall, the wall briefly shimmers, the screen transitions. Doctor-exit cinematic plays on arrival in 646. This is the first mechanical use of the phase-through ability.

**`cabin-646.md`**

- Update entry points: the room can be entered two ways. (a) Phase-through from the shared wall on the left (first-visit path during Beat 6). (b) Through the hallway door on the right (return-visit path, post-panic). Note that the door entry is *not the first-visit path* under the corrected flow.
- Note that on first entry from the shared wall, the doctor-exit cinematic plays. Same gating logic as before: `cabinState.doctorSeen` flag.

**`hallway.md`**

- Cabin 646 door (x=1180) section: clarify that the door is a *return entry*, not the first-visit entry. First visit is via the shared wall from grandparents'. The hallway door remains visually present and interactable on subsequent visits. Pre-grandparents', the door dialogue is unchanged (Listen / Not now). Post-grandparents' but pre-first-entry-to-646: the door dialogue may or may not change (Sprint 23 decides).

**`02-game-design.md` (or wherever interaction rules live)**

- Add a tone rule under interaction principles: "Proximity is not interaction. Treats, inspectables, and ability triggers have visual cues (sparkle, warm hum, glow) but never auto-stop Pip or auto-fire dialogue. Pip walks past freely. The player chooses when to engage. This applies universally — the teaching is in the doing, not in the forcing."

**`06-roadmap-and-open-questions.md`**

- New Decisions Log entry titled "Ch1 phase-through-wall flow locked; Ch1 framed as the teaching chapter." Body covers:
  - The grandparents → shared-wall → Cabin 646 flow as canonical first-visit path
  - Cabin 646 door at x=1180 remains real but is no longer the first-visit entry
  - Doctor cinematic fires on first 646 entry regardless of entry method
  - Phase-through ability: narrative discovery at grandparents' door (Beat 6), first mechanical use at shared wall (Beat 6 continuation)
  - Ch1 explicitly framed as the teaching chapter for all five abilities
  - Treat auto-stop retired: proximity does not auto-fire interactions
- Strikethrough-retire any prior log entries that contradict the new flow. Specifically:
  - The Sprint 14 entry's claim that the cabin door is the entry method post-grandparents' (it's still a door, but no longer the first-visit entry — clarify rather than retire)
  - Any entry claiming the phase-through ability is taught at the cabin door (Beat 4) — those are stale
- Sprint History row added.

## Files to create or modify

Modify only — no new files:

- `design-docs/01-story-bible.md`
- `design-docs/04-chapter-01-cabin-646.md`
- `design-docs/grandparents-cabin.md`
- `design-docs/cabin-646.md`
- `design-docs/hallway.md`
- `design-docs/02-game-design.md` (or `design-docs/02-game-design.md` equivalent — verify path)
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- **Any code changes.** This sprint is documentation only. `game/index.html` is not touched.
- Sprint 14 and Sprint 11 spec edits. Those are shipped specs and stay as historical record. Supersession is handled via Decisions Log entries in `06-roadmap-and-open-questions.md`, not by editing the sprint specs themselves.
- Writing Sprint 23. That sprint depends on this doc patch landing first. Once Sprint 22 commits, Sprint 23 can be drafted referencing the updated canonical docs.
- Resolving the open question about post-grandparents' cabin door dialogue (does "Listen" remain? does any prompt remain?). This is flagged in the Beat 4 rewrite for Julia to decide before Sprint 23.
- The treat auto-stop *fix* in code. The behavior is documented as a tone rule here; the fix lands in Sprint 23.
- Cabin renumbering implementation. If Sprint 21 hasn't shipped, Sprint 23 picks it up; if Sprint 21 has shipped, this sprint just verifies the docs reflect it.

## Test checklist

This is a docs-only sprint. Verification is reading the updated docs end-to-end and confirming:

- [ ] `01-story-bible.md` Ch1 teaching framing reads naturally and locks the five-ability discovery rule
- [ ] `04-chapter-01-cabin-646.md` Beat 4, 5, 6 flow is internally consistent — no contradictions, no leftover references to door-based first entry to Cabin 646
- [ ] `grandparents-cabin.md` describes the shared wall on the right side and the phase-through traversal
- [ ] `cabin-646.md` notes the two entry methods (shared wall first-visit; door return-visit)
- [ ] `hallway.md` clarifies Cabin 646's door is a return entry, not first-visit
- [ ] `02-game-design.md` (or equivalent) has the proximity-is-not-interaction tone rule
- [ ] `06-roadmap-and-open-questions.md` Decisions Log entry locks the new flow and the teaching framing
- [ ] All cross-references between docs agree — no doc says "first entry to 646 is via the hallway door"
- [ ] Open question about post-grandparents' cabin door dialogue is surfaced clearly in the Beat 4 section for Julia to resolve before Sprint 23

## Report-back

When complete, report:

1. **Did any doc surface contradictions that needed Julia's input mid-sprint?** Particularly around the cabin door's post-grandparents' dialogue or the shared-wall visual cue treatment.
2. **Are there any other docs that referenced the old flow that needed updating?** (For example: `dialogue.md`, `beats.md`, `puzzles.md`, `art-checklist.md`.) List them if found.
3. **What sprint specs in `sprints/` are now partially stale and should get superseded notices?** Specifically, scan Sprint 11 and Sprint 14 specs — they encode the old first-visit-via-door logic. They may need superseded notices at the top similar to Sprint 10.7 and Sprint 16.
4. **Confirm cabin renumbering status.** Has Sprint 21 shipped? If yes, docs should already reflect 636/638/640/642/644/646. If no, docs should describe the target sequence with a note that the implementation is pending Sprint 21 or 23.
5. **The open question for Julia.** State the post-grandparents' cabin door dialogue question crisply, with options, so she can resolve it before Sprint 23 is written.

Commit message: `Sprint 22: doc patch — Ch1 phase-through flow and teaching-chapter framing.`
