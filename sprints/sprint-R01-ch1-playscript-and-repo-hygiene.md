# Sprint R01: Ch1 Playscript Implementation + Repo Hygiene

## Goal

Bring the repo to a clean, fully pushed state and rewrite Chapter 1's in-game dialogue,
beats, and gating to match the approved `ch01-playscript.docx` exactly, purging all
remaining "Marta"/"Jan" name instances from game code in the same pass.

## Definition of done

- `git log origin/main..HEAD --oneline` is empty at sprint start (stacked local commits
  verified and pushed, or explicitly triaged with Julia if any look wrong) and at sprint end.
- `DEBUG_WARP` is confirmed `false` in everything pushed; `warp(n)` remains available
  locally behind the flag.
- Every scene of Chapter 1 in `game/index.html` — action beats, dialogue lines, player
  options, gating, and transitions — matches `ch01-playscript.docx` (Scenes 1–7) verbatim,
  in play order. The playscript supersedes all earlier dialogue-audit docs.
- Zero instances of "Marta" or "Jan" remain anywhere in game code, comments, save keys,
  dialogue node IDs, or asset names. Grandparents are **Babcia** and **Dziadek** only.
- The three playscript flags (below) are resolved per Julia's decisions and the resolutions
  are recorded in the Decisions Log.
- Bed-reveal gating intact: Cabin 646's left-door exit still gates on `bedRevealed`; the
  bed-reveal beat remains non-skippable; the two-stage float model (panic-float at bed
  reveal, full float after wire-shock) is unchanged.
- Observation deck remains a one-way terminal room.
- Chapter 1 plays end-to-end (title → dock farewell) with no console errors;
  `node --check` passes on extracted JS.
- GitHub issue opened at start, closed with resolving SHA; Sprint History row + Decisions
  Log entries in `design-docs/06-roadmap-and-open-questions.md` in the same commit.

## Decisions required from Julia before this sprint runs

1. **Scene 3 action block** names characters by both given name and role — keep as-is or
   normalize? (Relevant to the code rewrite's node naming.)
2. **"You cart" vs. "Your cart"** in Pip's radio dialogue — typo or intentional kid-voice?
3. **Post-bed-reveal interior thought** reads tonally as pre-reveal — rewrite or keep?

If Julia has answered these in the handoff message, apply her answers. If not, STOP and ask
before touching those lines; implement everything else.

## Context from design docs

- `ch01-playscript.docx` — the single source of truth for Ch1 content. Full screenplay
  format, in play order. Julia hand-edited Scenes 1–5; Scenes 6–7 (kitchen, observation
  deck) were completed to match her conventions.
- `ch01-canonical-beat-order.md` — beat order canon (grandparents' cabin before Cabin 646;
  doctor cinematic at shared-wall arrival). The playscript conforms to this; if a conflict
  surfaces, STOP and flag — do not pick a side silently.
- `01-story-bible.md` — grandparents' canonical names are Babcia and Dziadek. The doc-06
  line "Grandparents' names locked: Marta (Babcia) and Jan (Dziadek)" is superseded; add a
  supersession note to that line as part of this sprint's doc work.
- Dialogue principle (locked): **if the art shows it, the words should not say it.**

## Implementation notes

- **Stage 0 — hygiene first.** Run `git status` and `git log origin/main..HEAD --oneline`.
  Diagnose anything stacked (write the root-cause note in the issue), push, verify empty.
  Grep for `DEBUG_WARP` and confirm the flag state.
- **Stage 1 — diff, then rewrite.** Read the playscript (extract text from the .docx with
  plain Node — no installs; if extraction is impractical, ask Julia to export a .md/.txt
  into the repo first). Produce a written scene-by-scene diff of playscript vs. current
  code in the issue *before* editing. Then apply scene by scene, one commit per scene or
  scene-group.
- **Stage 2 — name purge.** `grep -n "Marta\|Jan"` across `game/index.html`,
  `art-source.js`, both galleries, and design docs' code-adjacent files. Watch for save-key
  or node-ID collisions ("jan" inside another word — check word boundaries). If a rename
  touches the localStorage schema, keep the `tlb-save-v2` key stable and note it for R15.
- Dialogue system supports `lines`, `choices`, `onEnd`, `italic`, `speaker` — no engine
  changes should be needed. If the playscript demands a capability the system lacks, STOP
  and flag rather than extending the engine mid-sprint.
- Do not touch Ch2–Ch8 content.

## Files to create or modify

- `game/index.html` (Ch1 content only) via `art-source.js`/source files + `node build.js`
  as the pipeline dictates
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row, Decisions Log
  entries, Marta/Jan supersession note)
- `design-docs/04-chapter-01-cabin-646.md` — patch any lines that now contradict the
  playscript (wording only, not structure)

## Out of scope

- Any art changes (R03+ territory).
- Kinetic mechanics (R12/R13).
- Chapters 2–8.
- Save-schema migration work beyond keeping keys stable (R15).

## Test checklist

1. `git log origin/main..HEAD --oneline` → empty, at start and end.
2. `grep -in "marta\|[^a-z]jan[^a-z]"` on game code → zero hits.
3. `grep -n "DEBUG_WARP"` → `false` in pushed code.
4. Full Ch1 playthrough on foot: title → hallway → grandparents' → shared wall → Cabin 646
   (bed reveal, panic float) → dark corridor (wire shock, full float) → kitchen (Henrik,
   doubled taste cinematic) → observation deck. Every line matches the playscript.
5. Left-door exit from 646 blocked until `bedRevealed`. Observation deck has no walk-back.
6. `node --check` clean. No console errors on hard refresh.
7. Julia confirms in-browser (Cmd-Shift-R). Issue closed with SHA.
