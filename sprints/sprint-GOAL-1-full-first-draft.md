# Sprint GOAL-1: Full First-Draft Build (autonomous, all 8 chapters)

## Goal
Bring The Last Bites to a **structurally complete first draft** — all eight
chapters playable end to end, every asset drawn in programmatic pixel art, every
chapter audited against its source outline — in one autonomous run, producing an
honest checklist of everything that needs Julia's visual confirmation.

## What "done" means for THIS sprint (read carefully)
This sprint targets **structural completeness, not visual polish.** "Done" =
every chapter's rooms, beats, puzzles, and cinematics exist, are reachable in
play, and match what the chapter outline describes — with every asset rendered by
a real programmatic draw function (no placeholders, no blank rects). "Done" does
NOT mean the art looks finished. Because there is no browser in an autonomous
run, **visual correctness cannot be self-verified and must never be claimed.**
Every asset and cinematic is logged to a visual-confirmation checklist for Julia,
not marked complete.

The single most important discipline: **"function exists" and "renders
correctly" are different claims. You can verify the first. You cannot verify the
second. Never conflate them.**

## Hard constraints (non-negotiable)
- **No downloads of any kind.** No npm, pip, brew, yarn, git clone of external
  repos, gh extension installs, curl, wget, or fetching any remote asset. The
  build uses only what is already in the repo and the standard local toolchain
  (node for syntax checks, git, gh for issues — both already installed).
- **Programmatic pixel art only.** Every visual is drawn with `ctx.fillRect` (and
  the existing canvas primitives) in the established pixel-art system. No SVG, no
  vector, no external image files, no AI-generated images, no `<img>` assets. This
  is the style the whole game is built in; do not introduce a new rendering
  approach. (The reverted Moonlit Storybook / vector experiment is dead — do not
  resurrect it.)
- **Single-file architecture preserved.** Game logic and rendering stay in
  `game/index.html`. Do not split into modules or add a build step.
- **Gallery-first for characters.** Every character must derive from the
  canonical draw function in `character-gallery.html` — copied verbatim, never
  hand-built from prose. Hand-building from descriptions is the documented root
  cause of off-model art. If a character has no gallery design yet, design it in
  the gallery first, then port verbatim into the game.
- **Game logic is sacred.** Existing beats, save state (`tlb-save-v2`), dialogue
  system, puzzle flow, room transitions, and audio must be preserved. Build new
  chapters by extending the existing systems, not rewriting them.

## Source of truth
- `chapter-specs/` — the eight chapter outline files. These are the spec each
  chapter is built and audited against.
- `design-docs/01-story-bible.md` — characters, plot, world, themes (supreme
  authority; if anything conflicts with the bible, the bible wins and the
  conflict is flagged).
- `design-docs/02-game-design.md` — mechanics, puzzle types, gameplay loops.
- `design-docs/03-art-and-aesthetic.md` — palette, pixel-art rules (no black
  outlines, `fillRect` only, single warm light source), registers.
- `design-docs/11-pixel-craft-and-elaboration.md` and
  `design-docs/12-character-pixel-anatomy.md` — pixel craft + face anatomy.
- `character-gallery.html` — canonical character draw functions.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History, Decisions Log,
  and the locked decisions that resolve many open design questions.
- `CLAUDE.md` — standing build rules.

## Build order (sequential, chapter by chapter)
Build chapters **1 → 8 in order.** Chapter 1 is already largely built; for Ch1,
the task is the audit pass only (compare outline → built code, fix gaps, log
visual items) — do not rebuild what exists. For Ch2–Ch8, build from the outline.

For each chapter, in this order:
1. **Read** that chapter's outline in `chapter-specs/` plus the relevant
   room-level docs, and the locked decisions in doc 06 that apply.
2. **Build** the chapter's rooms, beats, puzzles, and cinematics by extending the
   existing systems. Every asset gets a real programmatic draw function. Pull
   characters verbatim from the gallery; design-then-port any not yet in the
   gallery.
3. **Wire reachability** — every beat must be reachable in play: transitions
   gated correctly, no invisible/uninteractable gates that dead-end the player
   (this was a real Ch1 bug — see audit Item 20). Trace the full beat path in
   code and confirm start → chapter-end is traversable.
4. **Per-chapter audit** (the built-in test): re-read the outline and walk it
   against the built code. For every beat, asset, character, puzzle, and line of
   key dialogue the outline names, confirm a corresponding implementation exists
   and is reachable. Log every gap as a GitHub issue; fix the gaps; re-audit.
5. **Self-verify in code:** syntax-check after every edit; confirm every new draw
   function is actually called on the render path; confirm nothing references a
   removed object.
6. **Commit per logical unit** (per room, per cinematic, per character) for
   rollback points.
7. **Checkpoint commit + push** at the chapter boundary (see Safeguards), then
   continue to the next chapter.

## Periodic audit system (the built-in testing)
The audit IS the test harness, since browser testing is impossible autonomously.
Two layers:
- **Per-chapter audit** (after each chapter is built, step 4 above): outline →
  code diff for that chapter. Produces a chapter audit doc
  `design-docs/audits/chN-build-audit.md` listing every outline element and its
  implementation status (built / missing / partial / needs-visual-confirmation),
  plus the GitHub issues opened for gaps.
- **Final cross-chapter audit** (after Ch8): a full pass over all eight chapters
  confirming cross-chapter consistency — character continuity (color signatures,
  forms), recurring mechanics (the five ghost abilities, echo-creature roster per
  chapter), the locked save system, the per-chapter recipe unlock, and the
  game's final line ("Mmmm. That was a perfect last bite."). Produces
  `design-docs/audits/full-game-audit.md`.

## GitHub issue tracking
- Open one **tracking issue per chapter** ("Ch N — first-draft build"), closed
  with the resolving commit SHA when that chapter's build + audit complete.
- Open one **issue per gap** found in any audit; close with the fixing commit
  SHA.
- Open one **standing checklist issue: "Ch1–8 visual confirmation backlog"** —
  a single running checklist, one checkbox per asset/cinematic that needs Julia's
  eyes. Everything only-confirmable-by-eye goes here. This is Julia's morning
  to-do list. Keep it organized by chapter.
- Open one **"open questions / canon conflicts" issue** — anything where the
  outline is silent, two locked decisions conflict, or a design call had to be
  made. Do NOT guess silently; log the call made and flag it.

## Safeguards for autonomous running (built in, no human needed)
1. **Chapter-boundary checkpoints.** After each chapter builds + audits cleanly,
   make a checkpoint commit tagged `goal-checkpoint-chN` and **push it.** This
   means if a later chapter's run goes wrong or context is lost, every prior
   chapter is safely on origin and recoverable. (This is the one place pushing
   without per-push confirmation is authorized — see below.)
2. **Push authorization for this sprint only.** Standing rules require explicit
   push confirmation. For this autonomous run, Julia pre-authorizes pushes **at
   chapter-boundary checkpoints only** — push the completed, audited chapter and
   continue. Do NOT force-push, do NOT push mid-chapter, do NOT rewrite pushed
   history. Every push is a clean fast-forward of completed work.
3. **Stop conditions — halt the run and write a STOP report rather than guessing
   or pushing through — if any of these occur:**
   - A change would require downloading anything (never do it; halt and log).
   - The build would require rewriting existing game logic / save format to
     proceed (halt; this is a design decision for Julia).
   - An outline conflicts with the story bible in a way that can't be resolved by
     the bible-wins rule (halt; log to open-questions issue).
   - A syntax error or broken render path can't be resolved after a reasonable
     attempt (halt at the last good checkpoint; do not pile broken commits).
   - Context is running low (compact-imminent): write a state-handoff note to
     `design-docs/audits/goal-run-state.md` (what's built, what's mid-flight,
     what's next) BEFORE compacting, so the run resumes cleanly.
4. **Never claim visual correctness.** Every report uses
   "built / reachable / syntax-clean" for what's verified and
   "needs-visual-confirmation" for everything else. No asset is "done" on look.

## Out of scope
- Visual polish to a finished standard (flagged for Julia, not completed).
- The vector / Moonlit Storybook style (dead; do not use).
- Any download, package, external asset, or new rendering system.
- Splitting the single-file architecture.
- Resolving genuine design questions by guessing (log them instead).
- Recipe-website integration (link only, per existing scope).

## Morning deliverables for Julia
When the run ends (Ch8 complete, or a STOP condition), Julia should find:
- All eight chapters playable end to end in `game/index.html`.
- Per-chapter audit docs + the final cross-chapter audit doc.
- The chapter tracking issues (closed) and gap issues (closed) on GitHub.
- **The visual-confirmation backlog checklist issue** — the prioritized list of
  what to open in the browser and check.
- The open-questions / canon-conflicts issue — decisions made autonomously that
  Julia should ratify or adjust.
- A final summary report: what built, what's flagged, where it stopped and why
  (if it stopped).
- Every chapter checkpoint pushed to origin; `git log origin/main..HEAD` shows
  only any final-summary commit awaiting Julia, if applicable.
