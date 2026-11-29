# Claude Code task: lock Chapter 1 beat order, fix the regressions, reconcile all docs

## Why this task exists

Chapter 1's opening sequence has regressed repeatedly. Right now, in-browser, Julia is
seeing: (1) the mirror cinematic FREEZES, (2) non-canonical door numbers are BACK, (3) Pip
CANNOT exit the grandparents' cabin through the shared wall, and (4) Cabin 646 renders like
a hallway instead of a furnished cabin. Items (1) and (2) were already fixed once in commit
`069388d` and have returned — so a later change re-introduced them. This is not acceptable
to leave unfixed again.

The root problem is that the canonical beat order has not lived in one locked place, so
each sprint that touches Ch1 risks re-introducing drift. This task fixes that permanently.

## The single source of truth

`design-docs/ch01-canonical-beat-order.md` (committed alongside this task, or create it
from the content Julia provides) is now AUTHORITATIVE for Chapter 1's opening order. Read it
first. Every other doc and all code must conform to it. Where any other doc disagrees, the
other doc is wrong and gets patched — never the canonical doc.

The locked order is:

1. Hallway — Pip materializes, yawns, gains control.
2. The Passenger walks through Pip (scripted; the "no one sees me" seed).
3. Pip sees the treat in the hallway.
4. Pip enters the grandparents' cabin — Marta weeping, Jan at the window — cinematic plays.
5. Pip DISCOVERS wall-phase at the grandparents' cabin: trying to leave, he passes through
   the SHARED WALL into Cabin 646. This is the phase ability unlock. It is the ONLY
   canonical first entry into Cabin 646. The corridor-side Cabin 646 door is never a "Go in"
   option — "Listen at the door / Not now" only, forever.
6. Cabin 646 — mirror melt cinematic: Pip's human face melts to his ghost reflection;
   reflection stays ghostly afterward. MUST complete and return control (no freeze).
7. Cabin 646 — Pip notices the bed; something under the sheets; aura intensifies.
8. Cabin 646 — Pip lifts the sheets, sees his own body; room reverts afterward.
9. Pip phases back through the wall into the hallway (panic register).
10. Hallway — stairs + lit DOWN sign; Pip descends toward the dark corridor / Henrik.

## Work in three stages, COMMIT AFTER EACH STAGE

Julia's instruction: commit changes immediately. Do not batch. One commit per stage,
pushed as you go. Stop and report after each stage.

### Stage 1 — Diagnose the regressions (READ-ONLY, then report)

Before changing anything, find out WHY these regressed. Do NOT fix yet.

- Read `design-docs/ch01-canonical-beat-order.md`.
- Inspect `git log` and `git blame` / `git show 069388d` to see what the original
  mirror-freeze (#29) and door-number (#30) fixes actually did.
- Find what changed those code paths AFTER `069388d` — a later commit, a revert, an
  overwrite, or a doc-driven re-introduction. Identify the specific commit(s) and lines.
- Check whether any of the four symptoms is a SAVE-MIGRATION issue: an old localStorage
  save (`tlb-save-v1` or similar) loading with missing/odd state flags
  (`beatStage`, grandparents-cinematic-played, phase-unlocked) that produce these symptoms
  on a non-fresh load. Note whether the bugs reproduce on a fresh load vs. a loaded save.
- Read the current code for all four symptom areas: the mirror cinematic, the door-number
  rendering, the grandparents'-wall phase exit, and the Cabin 646 room-draw.

Commit nothing in Stage 1 (it's read-only). Report:
- The exact cause of each of the four symptoms.
- Specifically what re-introduced the mirror freeze and the door numbers after `069388d`.
- Whether a stale save is implicated.
- Your proposed fix for each, before you make it.

Then STOP and wait for Julia's go-ahead on the fixes.

### Stage 2 — Fix the four regressions

After Julia approves the Stage 1 plan, fix all four so the in-browser sequence matches the
locked order:

1. **Mirror freeze** — the mirror melt cinematic must run to completion and RETURN CONTROL.
   Fix the freeze at its root cause (from Stage 1), not with a band-aid that the next sprint
   can silently undo.
2. **Door numbers** — strip the non-canonical numbers again; canonical sequence is
   636, 638, 640, 642, 644 (grandparents), 646 (Pip), ascending left-to-right, nothing else.
3. **Grandparents'-wall phase exit** — Pip must be able to phase through the shared wall out
   of the grandparents' cabin into Cabin 646 (step 5, the discovery moment). Restore/repair
   this path.
4. **Cabin 646 room appearance** — Cabin 646 must render as a furnished CABIN (bed, mirror,
   porthole, furnishings per `cabin-646.md`), NOT as a hallway. Fix the room-draw so 646
   reads as a distinct room the way the grandparents' cabin does.

If Stage 1 found a stale-save cause, also make the save schema migrate or invalidate cleanly
so old saves don't reproduce these symptoms — and tell Julia if she needs to clear her save.

COMMIT IMMEDIATELY after the fixes land. Suggested message:
`Fix Ch1 regressions: mirror freeze, door numbers, grandparents'-wall phase, Cabin 646 room-draw — reconciled to canonical beat order.`

Then STOP and report. Julia verifies in-browser before Stage 3.

### Stage 3 — Audit and reconcile ALL docs to the canonical order

After Julia confirms the fixes work in-browser, audit every Ch1-related doc against
`design-docs/ch01-canonical-beat-order.md` and patch any that disagree:

- `design-docs/04-chapter-01-cabin-646.md`
- `design-docs/beats.md`
- `design-docs/dialogue.md`
- `design-docs/dark-corridor.md`
- `design-docs/cabin-646.md`
- `design-docs/hallway.md`
- `design-docs/grandparents-cabin.md`
- any other doc that describes Ch1 beat order, the wall-phase discovery, the mirror, the
  bed reveal, the door numbers, or the descent.

For each doc: where it conflicts with the canonical order, patch it to match and add a brief
supersession note pointing to `ch01-canonical-beat-order.md`. Where it already agrees, leave
it. Do NOT silently rewrite — note each change you make.

Add a Decisions Log entry to `design-docs/06-roadmap-and-open-questions.md` recording that
the canonical Ch1 beat order is now locked in `ch01-canonical-beat-order.md` and that all
Ch1 docs were reconciled to it.

COMMIT IMMEDIATELY. Suggested message:
`Reconcile all Ch1 docs to canonical beat order; lock ch01-canonical-beat-order.md as authoritative.`

Then STOP and report the full list of docs changed and what changed in each.

## GitHub issues (standing rule per CLAUDE.md)

- Open a parent issue at the start: title "[Ch1] Lock beat order + fix regression cluster",
  labels `bug`, `chapter-1`. Link the stage commits as they land.
- File each of the four symptoms as its own `bug` issue linked to the parent, with the
  Stage 1 root-cause finding in the body.
- Close issues with the resolving commit SHA.
- File against `juliatetrud/thelastbites` ONLY.

## Standing constraints (per CLAUDE.md)

- **Do NOT install or download any packages.** No `npm install`, `pip install`, `brew`,
  `npx --yes`, `curl`, `wget`, no headless-browser tooling. The mid-2026 supply-chain risk
  is acute; assume unvetted packages are corrupted. If you think you need one, STOP and ask.
- **Single-file vanilla JS** in `game/index.html`. No frameworks, no build step.
- **Do NOT automate browser inspection.** Julia verifies in-browser herself. Static syntax
  checks (e.g. `node --check` on extracted script) are fine.
- **Commit after each stage, immediately.** Do not chain stages. Stop and report between
  each one and wait for Julia.

## Definition of done

- `ch01-canonical-beat-order.md` is committed and authoritative.
- All four in-browser symptoms are fixed and confirmed by Julia: mirror completes (no
  freeze), only canonical door numbers, grandparents'-wall phase works, Cabin 646 looks
  like a cabin.
- The root cause of the mirror-freeze and door-number RE-regression is identified and
  addressed so it does not return.
- Every Ch1 doc agrees with the canonical order.
- Decisions Log entry added; GitHub issues filed and closed; three commits made.
