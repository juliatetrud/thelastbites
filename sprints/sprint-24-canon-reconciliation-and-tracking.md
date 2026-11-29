# Sprint 24: Canon-code reconciliation, DOWN-sign egress, collection-room skeleton, GitHub issue tracking

## Goal

Bring the live code into alignment with the canon locked in Sprint 23, add the DOWN sign + stairs as the hallway-to-dark-corridor egress, lay the foundation for Cabin 646 as the collection room, and establish GitHub Issues as the canonical bug/follow-up tracker going forward. Begin with a hardening pass on `CLAUDE.md` to forbid all network downloads before any code work starts.

## Definition of done

This sprint runs in five stages with explicit stop-and-report gates between each. Claude Code commits at the end of each stage and waits for Julia's in-browser verification before proceeding to the next stage. Each stage produces one commit.

- **Stage 0 — `CLAUDE.md` hardening:** No-downloads rule added. Commit and stop for Julia to read.
- **Stage 1 — Canon-code reconciliation:** Strip hallway-side door dialogue from `game/index.html`; rework Beat 5 panic exit so Pip phases through the wall instead of the door. Commit and stop.
- **Stage 2 — DOWN sign + stairs:** Audit existing hallway-to-dark-corridor egress; add canonical DOWN sign + stairs as the egress. Commit and stop.
- **Stage 3 — Collection-room skeleton:** Data structure for items appearing in Cabin 646 as Pip collects them; silent-open behavior on the hallway door for return visits to 646. Commit and stop.
- **Stage 4 — GitHub Issues:** Create issues for all bugs and flagged follow-ups surfaced in this sprint and from earlier sessions. Commit (issues are not commits, but the closing report references them).

After each stage's commit lands and Julia confirms in-browser, Claude Code proceeds to the next. If a stage's verification reveals a problem, Claude Code stops and waits for direction rather than improvising a fix.

## Context from design docs

### The canon being reconciled

Quoting `design-docs/06-roadmap-and-open-questions.md` Decisions Log entry dated 2026-05-22 (Sprint 23):

> **Ch1 canonical beat order locked.** Pip is in the hallway yawning. Person walks through him. He sees the treat, he goes into grandparents' room and they are crying. He exits their room through the wall and into his room (Cabin 646) and he sees a mirror. As he looks in the reflection of the mirror, his face melts and reveals his ghostly reflection. He then looks at the bed and there's something under the sheets. He lifts the sheets and sees his body. Spooked, he runs through the wall into the hallway and sees stairs and a lit sign that says DOWN and goes down the stairs which is where he'll eventually find Henrik.

And:

> **Cabin 646 hallway door — no dialogue prompts on first encounter; silent open on return.** No "Listen at the door" / "Not now" choice menu, ever.

And:

> **Cabin 646 is the collection room.** Items Pip collects throughout the game appear physically in the cabin and accumulate visibly across all chapters.

### What is currently in code but contradicts the canon

From the Sprint 22.5 / 22.6 / 23 report-backs:

1. `game/index.html` lines around 1805, 1860, 1881 still contain the hallway-side "Listen at the door" / "Not now" dialogue nodes for the Cabin 646 door at world-x 1180. These need to be stripped — the door is silent set-dressing on first encounter and silently opens on return.
2. Beat 5 panic exit is currently implemented as a door-glide with tear-spray (Sprint 11), exiting via the cabin door. New canon: Pip phases through the wall back to the hallway. The tear-spray comic register should be preserved; only the egress geometry changes.
3. The DOWN sign + stairs as the hallway-to-dark-corridor egress is new canon as of Sprint 23. Sprint 20 implemented a staircase trigger at hallway world-x ≥ 1312 that fires the dark-corridor transition when `cabinState.beatStage === 'post-bed'`. Whether the current implementation reads as "DOWN sign + stairs" or as something else needs to be confirmed in the Stage 2 audit before any new code is written.

### Existing patterns to follow

- **Cinematic system:** `showCinematic(name, lines, onEnd)` per `design-docs/05-tech-architecture.md`. Beat 5 panic uses this.
- **Dialogue removal:** When stripping dialogue, also remove any `cinematic.played.add(...)` calls tied to it and verify no other code reads the removed state flags.
- **Save schema:** Schema is currently v2 (per Sprint 23 bump). If Stage 3's collection-room data structure adds fields to the save object, those fields must default safely on v2 saves that predate them — additive, not breaking. No v3 bump unless absolutely required.
- **Stop-and-report pattern:** Every sprint in this project ends with a stop-and-wait. This sprint formalizes that pattern *between* stages, not just at the end.

## Implementation notes

### Stage 0 — `CLAUDE.md` hardening

Read the current `CLAUDE.md` first. Identify the section that lists standing rules (existing rules include "no installs, no npm, no automated browser"). Add a new standing rule, phrased absolutely:

> **No downloads, no fetches, no external resources.** Claude Code does not run `npm install`, `pip install`, `gh extension install`, `curl`, `wget`, `git clone` of anything outside the current repo, or any command that pulls bytes from a third-party source. The repo is the entire scope of work. If a task seems to require an external dependency, stop and flag — do not fetch it. `git push` and `git pull` against the project's own remote are fine. `gh issue create` / `gh issue list` against the project's own repo are fine. Anything else that touches the network requires Julia's explicit go-ahead.

Place this rule prominently — near the top of the standing-rules section, not buried at the bottom. If `CLAUDE.md` has multiple sections, this rule belongs in the most visible one.

Commit message: `Sprint 24 Stage 0: CLAUDE.md no-downloads rule added.`

Then stop and wait for Julia to confirm before proceeding to Stage 1.

### Stage 1 — Canon-code reconciliation

Two sub-tasks in one commit.

**1a — Strip Cabin 646 hallway-door dialogue.**

Find the `hallway-cabin-door` interactable in `game/index.html`. Per the Sprint 22.5/22.6/23 report-backs, it lives around lines 1799–1816 and references "Listen at the door" / "Not now" / doctor's voice dialogue. The exact line numbers may have shifted; locate it by string match on `hallway-cabin-door` rather than by line.

Replace its `node` getter so it returns `null` always — the door is silent set-dressing. Pre-Beat-6, walking past does nothing. Post-Beat-6, walking up to the door initiates a silent room transition (see 1c below).

The `null` return must be safe — `tryInspect` already skips null nodes per Sprint 20's stairwell pattern (look for `if (!node) continue;` or `if (obj.node === null) continue;`). Verify this still holds; if not, extend the guard.

**1b — Rework Beat 5 panic exit as wall-phase.**

Find the panic-glide sequence in `game/index.html`. Per the Sprint 11 spec and the Sprint 23 report-back, it currently fires `startTransition('hallway', 'fromRight', 1164)` to exit through the cabin door at hallway x=1180. The tear-spray particle system and the 1.8× walk speed are preserved.

Change the geometry: Pip phases through the *wall* (Cabin 646's left wall, the one shared with the hallway) instead of the door. Mechanically this is the same room transition — but the visual punctuation differs:

- The brief shimmer / phase-through visual effect (the same one Sprint 22/22.5 specified for the shared wall from grandparents' cabin to 646) plays as Pip reaches the wall.
- No door-open animation, no door swing.
- Tear-spray particles continue uninterrupted through the transition.
- Pip arrives in the hallway at a position aligned with the cabin's wall, not aligned with the door. The exact hallway-x position can stay at 1164 (just left of the door) or shift to wherever the wall-phase visually lands — Claude Code's call based on what reads cleanly.

If the shared-wall phase-through visual primitive from Sprint 22 hasn't been implemented yet in code (it was canon-locked but the implementation sprint was deferred), then Stage 1b adds it as a reusable primitive: `playPhaseThroughShimmer(x, y, duration)` or similar. Place it with the other visual primitives in the file.

**1c — Silent open on return visits.**

After Beat 5 lands and Pip is back in the hallway, return visits to Cabin 646 happen via the hallway door at x=1180. The door has no dialogue choice menu. Pip walks up to it; pressing `↑` (or whatever the existing room-transition input is) silently opens the door and transitions into the cabin. No "Listen / Not now" appears.

The gating: this silent-open behavior is only available after `cabinState.beatStage === 'post-bed'`. Pre-Beat-6, the door is non-interactive set-dressing (node returns null). Between Beat 6 and Beat 5 completion, the door is also non-interactive (Pip enters 646 via the shared wall from grandparents', not via this door). Post-Beat-5, the door becomes a normal return-entry door.

Implementation question to surface in the report-back: should this be (i) a new interactable node returning a transition-trigger choice with no dialogue, (ii) a proximity-based transition that fires on `↑` without going through the dialogue system at all, or (iii) something else? Lean toward (ii) — proximity-based — because the canon says "no dialogue, ever." Confirm with Julia in the Stage 1 report-back before locking it.

**Commit message:** `Sprint 24 Stage 1: canon-code reconciliation — strip cabin door dialogue, wall-phase panic exit.`

Then stop and wait. Report what changed in each of 1a / 1b / 1c, flag the implementation question on 1c, and wait for Julia's in-browser verification.

### Stage 2 — DOWN sign + stairs

**Audit first, code second.**

The current code has a hallway trigger at world-x ≥ 1312 that fires `startTransition('darkCorridor', 'fromLeft')` when `cabinState.beatStage === 'post-bed'`. There is also a "descending staircase" visual drawn via `drawDescendingStaircase(stairSX)` at hallway world-x ~1330 when `beatStage === 'post-bed'`.

Read both of these in the current code. Then answer: does the visual already read as "stairs descending with a lit DOWN sign," or is it just stairs without the sign? The Sprint 23 canon adds a *lit sign reading DOWN* as a specific visual element. If the sign doesn't exist yet, this stage adds it. If the sign does exist, this stage confirms it and moves on.

Report the audit findings before writing any new code. Specifically, in the audit report-back:

- Quote the current state of `drawDescendingStaircase` (or whatever the function is named).
- Describe what's drawn at world-x ~1330 right now.
- Identify whether a "DOWN" sign exists, is partially implemented, or is absent.
- Confirm whether the egress trigger at x ≥ 1312 is the only path to the dark corridor or whether there are other code paths.

Then implement what's missing:

- If the DOWN sign is absent, add it. A lit rectangular sign mounted above the stairs, reading "DOWN" in legible pixel-font letters, with a soft warm glow consistent with the hallway's sconce treatment. Position above the staircase visual, not on it. Inspired by exit-sign aesthetics but warmer than red — closer to the warm-amber palette used elsewhere in the hallway.
- The sign is visible only when `cabinState.beatStage === 'post-bed'`, matching the staircase visibility.
- The sign is *not* interactable — it's a visual cue, not an inspectable. Walking past it onto the stairs triggers the transition as it already does.
- If the audit reveals the existing implementation doesn't match the canon (e.g., the staircase is in the wrong place, the trigger fires from the wrong state, etc.), flag those issues and *do not fix them in this stage*. They become Stage 4 issues.

**Commit message:** `Sprint 24 Stage 2: DOWN sign added to hallway staircase egress.`

Then stop and wait. Report what was audited, what was added, and what was flagged.

### Stage 3 — Collection-room skeleton

This stage creates the *foundation* for the collection-room behavior, not the full visual system. Specifically:

**3a — Data structure.**

Add a new state object — placement TBD by Claude Code based on where similar state lives:

```
const cabinCollection = {
  items: [],   // array of { id, chapter, source, addedAt }
};
```

When Pip collects a treat (existing `↓ COLLECT` system from Sprint 13), the collected item is pushed to `cabinCollection.items`. The existing notebook/journal entry behavior is preserved; this is *additive*. The cabin-collection array exists alongside the notebook, not in place of it.

The data structure persists to the save schema — additive to v2 saves, no schema bump required. Existing v2 saves without a `cabinCollection` field default to an empty array on load.

**3b — Skeleton draw.**

Add a `drawCabinCollection(camX, now)` function called inside `drawCabin` (after the room renders, before Pip). For Stage 3, this function does the *minimum* — it doesn't yet render actual items. Instead, it iterates `cabinCollection.items` and, for each, draws a small placeholder marker (a 4×4 pixel warm-amber dot, for example) at a fixed position computed from the item's index. The placeholder positions can be a simple grid or row along an empty wall.

This is deliberately ugly. The visual design of the collection room (where items go, what they look like, whether they're inspectable) is out of scope — flagged as a Sprint 25+ design question. Stage 3 only proves the data structure works end-to-end: collect a treat in the hallway, walk into the cabin, see a placeholder marker representing it.

**3c — Silent-open hallway door behavior.**

Per Stage 1c's implementation question. Once Julia has confirmed the approach in the Stage 1 report-back, Stage 3 finalizes it. Pip walks up to the cabin door post-Beat-5, presses `↑`, transitions into the cabin silently. No dialogue, no doctor cinematic (already played), no mirror cinematic (already played), no bed-reveal (already played) — just a normal room. The placeholder markers from 3b are visible.

**3d — Three open questions.**

The Sprint 23 spec flagged three open questions for the design pass that Stage 3 *doesn't* answer:

1. Where exactly do collection items physically land in the cabin? On the desk, shelf, bed, floor? Grouped by chapter or by category?
2. Are collected items inspectable when re-encountered in the cabin?
3. Should the silent cabin door look visually different on first encounter (Sprint 23 recommended no)?

Stage 3 confirms in the report-back that these remain open and will become GitHub issues in Stage 4.

**Commit message:** `Sprint 24 Stage 3: collection-room data structure + silent-open door + placeholder markers.`

Then stop and wait.

### Stage 4 — GitHub Issues

This stage uses `gh issue create` to file issues for everything tracked in this sprint and earlier sessions. Claude Code must have `gh` available and authenticated; if `gh auth status` fails, stop and surface the auth issue rather than trying to install or re-authenticate (the no-downloads rule from Stage 0 forbids any install path).

**Issue conventions (per the existing repo pattern):**

- The repo already uses these labels: `epic`, `foundational`, `chapter-1`, `chapter-2`, `system`, `polish`, `sprint`.
- Add three new labels via `gh label create` if they don't exist: `bug`, `flagged-followup`, `open-question`.
- Each issue title starts with `[Sprint NN]` or `[Bug]` or similar tag, then a short descriptive title.
- Each issue body briefly states the problem and links to the source (sprint spec file, decisions log entry, or code line).
- Sprint issues (per the existing pattern at #1–#14) get `sprint` label. Bug issues get `bug` + area label. Follow-ups get `flagged-followup` + area label. Open questions get `open-question` + area label.

**Issues to create:**

1. **[Sprint 24] Canon-code reconciliation, DOWN sign, collection-room skeleton.** Sprint parent issue. Labels: `sprint`, `chapter-1`. Body references this spec file and links to the four stage commits.

2. **[Bug] Beat 5 panic exit door-glide vs. wall-phase canon mismatch.** Labels: `bug`, `chapter-1`. Body explains the mismatch (Sprint 23 canon vs. Sprint 11 implementation), the Stage 1b fix in this sprint, and references the Sprint 23 decisions log entry. Close immediately if Stage 1b verification passed; otherwise leave open.

3. **[Bug] Hallway-side Cabin 646 door dialogue contradicts no-dialogue canon.** Labels: `bug`, `chapter-1`. Same pattern — references the canon, the Stage 1a fix, closes if verified.

4. **[Open question] Collection-room item placement convention.** Labels: `open-question`, `chapter-1`. Body quotes the Sprint 23 spec's three placement options (desk / shelf / bed / floor; by-chapter vs. by-category) and notes that Sprint 25+ design will decide.

5. **[Open question] Are collection items inspectable when re-encountered in Cabin 646?** Labels: `open-question`, `chapter-1`.

6. **[Open question] Should the silent Cabin 646 door look visually different on first encounter?** Labels: `open-question`, `chapter-1`. Body notes Sprint 23 recommendation: no — don't telegraph the puzzle.

7. **[Flagged followup] Ch2 outline still references echo-mice as Ch2's pest species; Ch1 now owns that species.** Labels: `flagged-followup`, `chapter-2`. Body references the Sprint 19 decisions log entry locking one-pest-per-chapter and the Ch2 outline file.

8. **[Flagged followup] Michel and Michel's wife missing from character gallery (Ch3 dinner guests).** Labels: `flagged-followup`, `chapter-1`. Body references Sprint 18.5 report-back.

9. **[Flagged followup] Sprint 14 and Sprint 11 shipped specs contain superseded canon — strikethrough notices in decisions log are fragile.** Labels: `flagged-followup`, `chapter-1`. Body notes that shipped specs are historical record per the project's standing rule; supersession lives in the Decisions Log. Issue exists as a durable pointer for anyone reading the old specs.

10. **[Flagged followup] Save schema bumped v1 → v2 in Sprint 23; old v1 saves are silently dropped. Document expected user-facing behavior.** Labels: `flagged-followup`, `system`. Body references Sprint 23 decisions log entry.

If Claude Code surfaces additional bugs or follow-ups during Stages 1–3, those get added to this list. The Stage 4 report-back lists every issue created with its URL.

**Closing actions:**

- The Sprint 24 parent issue (#1) gets a closing comment summarizing what shipped, linking to the four stage commits and the related issue numbers.
- Issues that Stage 1's verification *closed* (the bug fixes) get closed via `gh issue close <number>` with a comment referencing the fix commit.
- Open questions stay open.
- Flagged follow-ups stay open until addressed in future sprints.

**Commit message for any code changes in Stage 4:** Stage 4 typically produces no commits — issues are GitHub state, not repo state. If a small fix is needed to address something surfaced during issue creation (e.g., a typo in a code comment that the issue would reference), commit it separately with a Sprint-24-Stage-4 message.

Then report final status: total issues created, which were closed, which remain open, and the URL of the Sprint 24 parent issue.

## Files to create or modify

**Stage 0:**
- `CLAUDE.md` — no-downloads rule added.

**Stage 1:**
- `game/index.html` — strip `hallway-cabin-door` dialogue nodes; rework Beat 5 panic exit; add silent-open transition logic; possibly add `playPhaseThroughShimmer` primitive if it doesn't exist yet.

**Stage 2:**
- `game/index.html` — DOWN sign added to hallway draw function (or wherever the staircase is currently drawn).

**Stage 3:**
- `game/index.html` — `cabinCollection` state object; `drawCabinCollection` function; save schema additive update; `↓ COLLECT` integration; silent-open finalization per Stage 1c approach.

**Stage 4:**
- No file changes. GitHub Issues only via `gh issue create` / `gh label create` / `gh issue close`.

**Across all stages:**
- `design-docs/06-roadmap-and-open-questions.md` — Sprint 24 row added to Sprint History (one row at the end of Stage 4 covering all five stages); any decisions locked during this sprint added to Decisions Log.

## Out of scope

- Visual design of the collection room beyond placeholder markers. Where items physically land, how they're arranged, whether they're inspectable — all flagged as open questions for Sprint 25+.
- Backfilling sprint issues for sprints 08 through 23. The Sprint History table in doc 06 remains the canonical record for those; GitHub Issues becomes canonical going forward.
- Any chapter-2-or-later work. This sprint is Ch1-scoped.
- Mobile-specific testing. Code changes shouldn't break mobile, but verification is Julia's call.
- Fixing any pre-existing bugs surfaced during the audit that aren't directly caused by Sprint 23's canon changes. Those become Stage 4 issues, not Stage-1-through-3 fixes.
- Updating the Beat 6 continuation visual (shared wall from grandparents' to 646) if it's already in code. If it's missing, Stage 1b adds the `playPhaseThroughShimmer` primitive but does not separately implement that traversal — Sprint 22's locked canon assumed it was already wired, and verifying that is the audit work in Stage 1, not new implementation.

## Test checklist

### Stage 0
- [ ] `CLAUDE.md` contains the new no-downloads rule
- [ ] Rule is positioned in the standing-rules section, not buried
- [ ] Existing rules (no installs, no npm, no automated browser) are preserved

### Stage 1
- [ ] Walking up to the Cabin 646 hallway door pre-Beat-6 does nothing (no dialogue appears)
- [ ] Walking up to the Cabin 646 hallway door between Beat 6 and Beat 5 completion does nothing
- [ ] Beat 5 panic exit: Pip phases through the wall (shimmer effect) rather than through the door (door-open animation)
- [ ] Tear-spray particles continue through the panic exit transition uninterrupted
- [ ] Post-Beat-5, walking up to the Cabin 646 door and pressing `↑` (or proximity) silently opens it
- [ ] No "Listen at the door" / "Not now" choice menu appears anywhere in the cabin door's interaction
- [ ] Doctor-exit cinematic does not replay on return visits (existing `cabinState.doctorSeen` gating preserved)

### Stage 2
- [ ] A lit DOWN sign is visible above the staircase at hallway world-x ~1330
- [ ] The sign is only visible when `cabinState.beatStage === 'post-bed'`
- [ ] The sign is not interactable
- [ ] Walking right past x=1312 still triggers the dark-corridor transition

### Stage 3
- [ ] Collecting a treat in any room adds an item to `cabinCollection.items`
- [ ] Entering Cabin 646 post-Beat-5 shows a placeholder marker for each collected item
- [ ] Markers persist across save/reload (additive save schema update works)
- [ ] Existing v2 saves without a `cabinCollection` field load without error
- [ ] The notebook/journal entry behavior is unchanged — collecting still adds notebook entries; markers are additional, not replacing

### Stage 4
- [ ] All 10 issues created, with correct labels
- [ ] Three new labels (`bug`, `flagged-followup`, `open-question`) exist in the repo
- [ ] Sprint 24 parent issue exists with the closing comment
- [ ] Bug issues that Stage 1 fixed are closed with fix-commit references
- [ ] Open-question issues remain open
- [ ] Follow-up issues remain open

### Across all stages
- [ ] Five commits total (one per stage, plus possibly a small Stage 4 commit if needed)
- [ ] Sprint History row added to `design-docs/06-roadmap-and-open-questions.md`
- [ ] No `npm install`, no `pip install`, no `curl`, no `wget`, no clone of external repos — confirm via `git log` and command history

## Report back

Each stage produces its own report when it commits and stops. The format for each stage report:

1. What changed (files, functions, behavior).
2. What was deliberately not changed and why.
3. Anything surfaced that should become a Stage 4 issue.
4. Anything that resisted implementation or required a judgment call — flag for Julia.
5. The commit SHA.

After Stage 4 lands, the final report covers:

1. All five stage commits with SHAs and one-line descriptions.
2. All issues created with URLs and labels.
3. All issues closed with the commit that closed them.
4. The Sprint 24 parent issue URL.
5. Any remaining open questions or follow-ups not captured as issues.
6. Confirmation that no downloads / installs / external fetches occurred during the sprint.
