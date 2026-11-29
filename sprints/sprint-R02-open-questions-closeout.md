# Sprint R02: Open-Questions Closeout + Doc Reconciliation

## Goal

Resolve the live open design questions (#39, #40, #41, #24), fix the known
`IndexSizeError` audio bug, and reconcile the stale portions of the tracking docs so the
R-series runs on an accurate record.

## Definition of done

- **#39 Henrik's exit choreography** — implemented per Julia's decision; issue closed.
- **#40 Recipe-HUD copy** — locked copy implemented in the HUD; issue closed.
- **#41 Erik's age** — one age locked everywhere. Note the current conflict: the story
  bible says "~12," GOAL-1 built Ch6/Ch7 with 11 (blond, blue eyes, gap tooth). Whichever
  Julia locks, update `01-story-bible.md`, Ch6 photograph dialogue, Ch7 Erik content, and
  `08-character-reference-sheets.md` to agree. Issue closed.
- **#24 Save schema v1→v2 drop behavior** — decided and implemented: what happens when a
  `tlb-save-v1` (or absent/corrupt) save is found. Issue closed.
- **Audio `IndexSizeError`** (flagged Sprint G-S4, 2026-06-29): root-cause diagnosis
  written, then fixed — fade volume clamped to `[0, 1]` at the assignment site (or the
  actual root cause if diagnosis differs). No more thrown errors across a full Ch1 play.
- **Doc reconciliation:**
  - `goal-run-state.md` — the stale bottom half ("Ch7–Ch8 NOT STARTED / Next step")
    removed; header updated to reflect COMPLETE status only.
  - `06-roadmap-and-open-questions.md` Sprint Queue — retire shipped rows (24, 25, 32, 33,
    34 all shipped under later names), add the R-series queue, and mark the resolved open
    questions RESOLVED with dates.
  - The "Near-term Roadmap" Stage 1–5 checklists in doc 06 annotated as historical
    (superseded by Sprint History + R-series) rather than deleted.
- GitHub issue per sprint conventions followed; Sprint History row + Decisions Log entries
  in the same commit as primary work.
- Pushed; `git log origin/main..HEAD --oneline` empty.

## Decisions required from Julia before this sprint runs

1. Henrik's exit choreography (#39) — what does she want?
2. Recipe-HUD copy (#40) — final wording.
3. Erik's age (#41) — 11 (as built) or ~12 (as bibled)?
4. v1-save handling (#24) — silently start fresh, or show a one-line "save updated, starting
   fresh" notice?

If any are unanswered at handoff, implement the answered ones and leave the rest open with
a note — do not guess.

## Context from design docs

- `06-roadmap-and-open-questions.md`, Audio section — the `IndexSizeError` entry with the
  suspected clamp fix and the Decisions Log 2026-06-29 pointer.
- `goal-run-state.md` — header/commit log confirm Ch7 (712a96f) and Ch8 (c4ab7b7) landed;
  the bottom half is a leftover mid-run scratchpad.
- Reserved SFX (do not repurpose while touching audio): squeeze-and-pop is Iris's
  emergence only; TV-static-with-whispers is the shadow only.

## Implementation notes

- Diagnose the audio bug first: reproduce, log the offending fade curve and value, write
  the diagnosis in the issue, then clamp (or fix the curve). Verify no other fade sites
  share the defect — grep all volume assignments.
- #24: keep the `tlb-save-v2` schema key. Migration should be additive-safe for R15's later
  hardening; document the chosen drop behavior in `05-tech-architecture.md`.
- Doc edits are surgical: annotate and supersede, don't rewrite history.

## Files to create or modify

- `game/index.html` (Henrik exit, recipe HUD, Erik age strings, audio clamp, save-load path)
- `design-docs/01-story-bible.md`, `08-character-reference-sheets.md` (Erik age)
- `design-docs/05-tech-architecture.md` (save drop behavior)
- `design-docs/06-roadmap-and-open-questions.md` (queue, resolutions, Sprint History,
  Decisions Log)
- `goal-run-state.md` (stale-half removal)

## Out of scope

- Erik's *visual* redraw (gallery work — R04; this sprint fixes text/dialogue age only).
- Reactive-SFX coverage and music (R14).
- Save mid-chapter resume verification across chapters (R15).
- Any art.

## Test checklist

1. Play Ch1 fully with the console open — zero `IndexSizeError` (trigger every fade:
   music toggle, room transitions, cinematics).
2. Henrik's exit plays per the locked choreography; recipe HUD shows locked copy.
3. Search game code and docs for Erik's age — one consistent value.
4. Seed a fake `tlb-save-v1` in localStorage, load the game — the decided behavior occurs,
   no crash.
5. `goal-run-state.md` contains no "NOT STARTED" text; doc 06 queue lists R-series.
6. Issues #24, #39, #40, #41 closed with SHAs. Push verified empty.
