# Sprint 26.5: Governance patch + Sprint 26 Stage 4 cleanup

## Goal

Make "no package installs" and "track all work in GitHub issues" standing rules in
`CLAUDE.md` so every future sprint inherits them, and run the leftover Sprint 26 Stage 4
(kitchen→deck transition stub + Sprint 26 issue filing) to formally close Sprint 26.

## Definition of done

Two stages with a stop-and-report gate between them. One commit per stage.

- **Stage A — Governance patch.** Sharpen the existing no-packages section in `CLAUDE.md`
  and add a new standing section on GitHub issue tracking. Add matching Decisions Log
  entries in `06-roadmap-and-open-questions.md`. Doc-only. Commit and stop.
- **Stage B — Sprint 26 Stage 4.** Build the kitchen→deck transition stub (fade-to-black
  "End of Sprint 26" screen, gated on the Nøkken story being heard). File the Sprint 26
  parent GitHub issue and the followup/open-question issues the spec calls for; close
  Sprint 25 #28. Mark Sprint 26 complete in the Sprint History row. Commit and stop.

---

## Stage A — Governance patch

### A1 — Sharpen the no-packages section in `CLAUDE.md`

The existing "Do not install packages" section is good. Add this paragraph to the end of
that section (after the existing "Reason:" line), to mark the risk as current and acute
rather than general:

> **As of mid-2026 this risk is acute, not hypothetical.** Multiple widely-used npm and
> pip packages have been found compromised. Assume any package not already vetted and on
> the system is potentially corrupted. The standing answer to "should I install X?" is
> **no** — stop and ask Julia. This applies to documentation tasks and code tasks alike;
> there is no task on this project that justifies installing an unvetted package.

### A2 — Add a new standing section to `CLAUDE.md`

Add this as a new top-level section (after "Use only what's already on the system", before
"When the spec is ambiguous, ask"):

> ## Track all work in GitHub issues
>
> Every sprint, fix, bug, and surfaced open question gets a GitHub issue in this repo
> (`juliatetrud/thelastbites`) via `gh`. This is a standing rule — it applies to every
> sprint whether or not the sprint spec restates it.
>
> Conventions:
> - **One parent issue per sprint**, opened at sprint start, labeled `sprint` plus the
>   relevant chapter label (e.g. `chapter-1`). The body links the stage commits as they
>   land.
> - **Bugs** found during verification: `bug` label, referencing the sprint that surfaced
>   them.
> - **Open questions / deferrals**: `open-question` or `flagged-followup` label, with the
>   sprint scope that will resolve them where known.
> - **Design-doc work**: `design-doc` + `documentation` labels.
> - Close issues with the commit SHA that resolves them.
> - File issues against `juliatetrud/thelastbites` only — never any other repo.
> - Create labels with `gh label create` if they don't yet exist.

### A3 — Decisions Log entries

Add two entries to the Decisions Log in `06-roadmap-and-open-questions.md`, dated
2026-06-01:

1. **No-packages rule sharpened to "acute risk" (Sprint 26.5).** The standing
   no-install rule in `CLAUDE.md` now states the mid-2026 supply-chain risk is acute, not
   hypothetical; the answer to "should I install X" is always no, for documentation and
   code tasks alike.
2. **GitHub issue tracking made a standing rule (Sprint 26.5).** Issue tracking against
   `juliatetrud/thelastbites` is now a `CLAUDE.md` standing rule rather than a per-sprint
   deliverable: one parent issue per sprint opened at start, bugs/open-questions/followups
   filed with the appropriate labels, closed with the resolving commit SHA, this repo only.

### Stage A files
- `CLAUDE.md` — two edits (sharpen no-packages, add issue-tracking section).
- `design-docs/06-roadmap-and-open-questions.md` — two Decisions Log entries.

**Commit message:** `Sprint 26.5 Stage A: CLAUDE.md governance — acute package risk + standing issue-tracking rule.`

Then stop and report.

---

## Stage B — Sprint 26 Stage 4 (kitchen-to-deck transition stub + issue filing)

This is the Stage 4 that was specified in `sprints/sprint-26-henrik-kitchen.md` but never
run. The observation deck itself is Sprint 27 — Stage B only stubs the transition.

### B1 — Kitchen→deck transition stub

Per the Sprint 26 spec Stage 4:

- Add a deck-transition trigger at the right edge of the kitchen room.
- **Gating:** pre-Nøkken-story-heard, the trigger does nothing. Post-`nokkenStoryHeard`,
  the trigger fires a fade-to-black with an "End of Sprint 26" screen.
- Pip can walk right past Henrik post-story to reach the trigger.
- This is a stub, not the real deck. The real observation-deck room is Sprint 27.

ASSUMPTION: the fade-to-black + end-card pattern can reuse whatever existing
fade/screen-overlay mechanism the prototype already has (e.g. the cinematic letterbox or
the title-screen fade). Use the existing mechanism rather than inventing a new one. If no
reusable fade exists, flag it rather than building a bespoke system.

### B2 — File Sprint 26 GitHub issues

Per the Sprint 26 spec Stage 4 — these were never filed. Now that issue tracking is a
standing rule (Stage A), file them retroactively:

1. **[Sprint 26] parent issue.** Labels: `sprint`, `chapter-1`. Body links the five stage
   commits (Stage 0 `00546bb`, Stage 1 `320d58d`, Stage 2 `732111a`, Stage 3 `7d62d92`,
   Stage 4 = this commit). Close it with the Stage B commit SHA since the sprint is
   complete on this commit.
2. **Close Sprint 25 #28** (cabin entry door glow) — fixed in Sprint 26 Stage 0
   (`00546bb`). Close with that SHA reference.
3. **Flagged followups** (file as issues with `flagged-followup` / `open-question`
   labels, `chapter-1`):
   - "Observation deck implementation" — Sprint 27 scope.
   - "Cinematic 7 (dock farewell) + Cinematic 8 (notebook handoff)" — Sprint 27/28 scope.
   - "Henrik's exit choreography post-Nøkken" — open question, Sprint 27 resolves.
   - "Recipe HUD notification final copy" — open question.
   - "Erik age lock — five/six vs. 5–7" — open question (dialogue says "five or six",
     `kitchen.md` says "5–7").

   NOTE: if any of these already exist as issues from a prior run, do not duplicate —
   reference the existing issue instead.

### B3 — Sprint History row

Mark Sprint 26 complete in the Sprint History / Sprint Queue section of
`06-roadmap-and-open-questions.md` (the queue table there is stale — at minimum add or
complete the Sprint 26 row noting all five stages shipped).

### Stage B files
- `game/index.html` — kitchen deck-transition trigger + fade-to-black "End of Sprint 26"
  stub screen.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint 26 marked complete.
- GitHub issues via `gh` against `juliatetrud/thelastbites` only.

**Commit message:** `Sprint 26.5 Stage B: kitchen-to-deck transition stub + Sprint 26 issue filing (closes Sprint 26).`

Then stop and report.

---

## Out of scope

- The observation deck room itself (Sprint 27).
- Cinematic 7 (dock farewell), Cinematic 8 (notebook handoff), the Nøkken harbor glimpse —
  all Sprint 27+.
- Any new commissioned art.
- Resolving the open-question issues #32–#35 from the doc-10 run (separate work).
- Changing any Sprint 26 Stage 0–3 behavior. This sprint adds the exit stub only.

## Test checklist

### Stage A
- [ ] `CLAUDE.md` no-packages section has the new "acute risk" paragraph
- [ ] `CLAUDE.md` has a new "Track all work in GitHub issues" section
- [ ] Two Decisions Log entries added to doc 06, dated 2026-06-01
- [ ] No game code modified in this stage

### Stage B
- [ ] Pip can walk right past Henrik after the Nøkken story
- [ ] Pre-Nøkken-heard: the right-edge deck trigger does nothing
- [ ] Post-Nøkken-heard: the trigger fires a fade-to-black "End of Sprint 26" screen
- [ ] The fade reuses an existing overlay mechanism (or the absence of one is flagged)
- [ ] Sprint 26 parent issue exists, links all five stage commits, and is closed
- [ ] Sprint 25 #28 is closed with the Stage 0 commit reference
- [ ] Followup/open-question issues filed (or existing ones referenced, not duplicated)
- [ ] Sprint 26 marked complete in doc 06
- [ ] No downloads, installs, or external fetches occurred

## Report back

Each stage produces its own report with commit SHA. Stage B report covers the issues
created/closed and confirms Sprint 26 is fully closed. Stop and wait for direction after
each stage. Do not start Sprint 27.
