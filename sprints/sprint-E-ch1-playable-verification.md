# Sprint E: Chapter 1 — Playable Verification with Real Art

## Goal
Play Chapter 1 end to end with the ported art in place and resolve every remaining gap between "Ch1 art is in the game" and "Ch1 plays cleanly start to finish with that art" — proving the full draw → approve → port → playable pipeline on one chapter before the same loop runs on Chapters 2–8.

## Definition of done
- Chapter 1 plays from the departure cold-open through the dock-farewell end-card without a dead-end, a missing render, an unreachable beat, or an off-model character — verified by Julia in-browser.
- Every issue surfaced by that playthrough is either fixed (if it's a port/reachability/rendering gap) or filed as a tracked issue with a clear disposition (if it's out of scope for the pipeline test).
- A short written record exists of what the pipeline test revealed — specifically, any lessons about the draw → port → playable loop that should change how Sprints F–J (Chapters 2–8) are specced.
- Sprint History row + Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md`.

## Context from design docs

### Why this sprint exists (the point of Option 2)
Sprints C and D drew and ported Chapter 1's art. This sprint is the *proof step*: it confirms the whole pipeline actually produces a playable result before we commit to drawing and porting eight chapters. If the draw→port→playable loop has friction — scale mismatches, interaction zones that shift under new art, cinematics that read wrong with real characters, reachability problems — it surfaces here, at a cost of one chapter, not eight.

### Ground truth is the live playtest (hard rule)
"Function exists" and "renders well in the gallery" are not "plays correctly." Project history is full of cases where a statically-correct Ch1 traced as wired but dead-ended or rendered invisibly in actual play (the dark corridor, the cabin ReferenceError, off-model blobs). The only acceptable evidence that Ch1 is done is Julia playing it through. Claude Code should not declare Ch1 complete from a code read — it should fix what the playtest reveals and defer to Julia's report over any transcript or static analysis.

### Scope discipline (recognized failure mode)
Project history flags a specific trap: spending sprints on new art/scenery systems while the playable game's bug list goes unaddressed. This sprint is the opposite — it is explicitly about making the *playable* Ch1 correct, not adding anything new. Resist scope creep. If the playthrough surfaces a desire for a new feature or a nicer effect, file it; do not build it here.

### Diagnose before fixing (standing pattern)
For each issue the playthrough surfaces, trace the real cause in the running code before changing anything, and report the cause. Do not guess. Past sprints went wrong by assuming a static audit was right when live play disagreed.

## Implementation notes
- The likely shape of this sprint: Julia plays Ch1 and reports a problem list; Claude Code diagnoses each, reports causes, fixes the in-scope ones (port gaps, reachability, rendering, interaction-zone drift caused by the new art), and flags the rest. Iterate until Julia's playthrough is clean.
- In-scope fixes are limited to making the *already-approved, already-ported* Ch1 art play correctly: visual reachability, lighting/visibility floors, interaction-zone alignment to new sprites, cinematic framing with the real characters. Logic and content stay as they are unless a port gap broke them.
- Out-of-scope discoveries (new content ideas, polish wishes, Ch2+ concerns) get filed as GitHub issues with a disposition, not built.
- Follow the standing safety rules: diagnose → written report → Julia approves → commit → push. No automated browser testing; Julia verifies.
- End with the pipeline-lessons note (see Definition of Done) — this is the deliverable that makes the whole Option-2 detour worth it.

## Files to create or modify
- **Modify:** `game/index.html` — only fixes that make ported Ch1 art play correctly
- **Modify:** `design-docs/06-roadmap-and-open-questions.md` — Sprint History + Decisions Log + the pipeline-lessons note
- **Possibly modify:** the galleries — *only* if the playtest reveals a design that's wrong and Julia approves a gallery revision (in which case that's a small gallery edit feeding back to the approved source). Flag before doing this.
- **Touch nothing else.**

## Out of scope
- Any chapter other than Ch1.
- New features, new effects, new content, new polish systems.
- Redesigning approved art (flag for gallery revision instead).
- Changing Ch1 narrative, dialogue, or beat structure.
- Anything that isn't "make the ported Ch1 art play correctly."

## Test checklist
- [ ] Julia plays Ch1 start (departure cold-open) to finish (dock-farewell end-card) with no dead-end, missing render, unreachable beat, or off-model character.
- [ ] Every issue from the playthrough is fixed (in-scope) or filed with a disposition (out-of-scope).
- [ ] Each fix was diagnosed (cause reported) before being made — no guessing.
- [ ] No new features or content added; scope held to making ported art play correctly.
- [ ] Game logic, narrative, and beats unchanged except where a port gap broke them.
- [ ] Pipeline-lessons note written into the roadmap doc, capturing anything that should change how Sprints F–J are specced.
- [ ] Sprint History row + Decisions Log entry added.
- [ ] Julia confirms the clean playthrough in-browser — this sprint is not done until she does.
