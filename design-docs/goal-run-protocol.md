> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# Goal-Run Protocol — Keeping the Ch1-Playable / Art-Lockdown Goal On the Rails

This protocol governs how every sprint under `goal-ch1-playable-and-art-lockdown.md` is run.
It exists because past goal-runs drifted: off-model art got built from prose, "function
exists" was mistaken for "renders correctly and is reachable," and unpushed commits faked
out verification. Follow this for every sprint without exception.

## The four-step loop (per sprint)

1. **Diagnose (in writing, before any code).** State the root cause of the problem the
   sprint addresses. For bugs: what is actually broken and why, traced to specific functions
   or state, not symptoms. For art: which assets are off-model and which gallery draw
   function each must be derived from. No fix code is written until the diagnosis is written
   down in the sprint's GitHub issue.

2. **Implement, scoped.** Change only what the sprint names. Gallery work stays in gallery
   files; live-game work stays in `game/index.html`. One commit per stage in multi-stage
   sprints (natural rollback points).

3. **Report before push.** Write a plain report of what changed, what was NOT changed, and
   what Julia should look for in-browser. Request explicit push confirmation. Do not push
   without it. After pushing, run `git log origin/main..HEAD --oneline` and confirm it is
   empty — the push must have landed.

4. **Stop and wait.** Julia hard-refreshes (Command-Shift-R) and reports back. Her in-browser
   confirmation is the ONLY valid verification. Do not start the next sprint until she
   confirms.

## Source-of-truth hierarchy (when docs disagree)

1. `design-docs/ch01-canonical-beat-order.md` — authoritative for Ch1 sequence. Supersedes
   all other beat docs.
2. `character-gallery.html` / `environment-gallery.html` — authoritative for how anything
   looks. Appearance is derived from these draw functions, never from prose description.
3. `design-docs/dark-corridor.md`, `cabin-646.md`, `grandparents-cabin.md`, etc. — room-level
   canon, subordinate to the two above.

If a live instruction (including from Julia in chat) conflicts with locked canon, **flag it
and confirm before implementing.** Do not silently drift.

## Hard verification rule

"The function exists" is not "it renders correctly" and is not "it is reachable in play."
Three different claims. Only Julia's in-browser walk-through confirms the second and third.
Claude Code never asserts a visual or playable outcome is verified.

## Governance per sprint (non-negotiable)

- One GitHub issue per sprint. Open it with the diagnosis. Close it with the resolving
  commit SHA.
- One Sprint History row + one Decisions Log entry in
  `design-docs/06-roadmap-and-open-questions.md`, committed in the same commit as the
  primary work.
- Any open question resolved during the sprint gets logged as a decision — context that
  lives only in chat is context that will be lost.

## Pre-existing governance debt to clear (carry-in)

Before or during the first governance-writing pass, reconcile the bookkeeping gaps already
known: missing Sprint History / Decisions Log entries for prior sprints, any open issues
left dangling from the GOAL-1 full-draft push (the per-chapter tracking issues and the
visual-backlog / design-calls issues). List them, then close or carry them forward
explicitly. Nothing stays implicit.

## Out of scope for the entire goal-run

- No new story or character invention. Beats come from canon.
- No new mechanics beyond what canon already specifies (electricity, float, phase-through).
- No framework, no dependencies, no build step. Single-file vanilla JS, Canvas, 480×270.
- No tone shift. Gentle horror, warmth cutting grief. Never cruel.
