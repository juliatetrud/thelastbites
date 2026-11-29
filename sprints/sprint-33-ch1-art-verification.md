# Sprint 33: Chapter 1 Art Verification & Checklist Reconciliation

## Goal
Reconcile every Chapter 1 art asset's recorded build status against what is actually present in `game/index.html`, producing a single trustworthy "what's really unbuilt" list to scope the remaining Ch1 art sprints against.

## Why this sprint exists
The art-checklist and `10-visual-design-spec.md` carry build-status notes that predate recent build sprints. Specifically, Sprint 27 and Sprint 29 reportedly shipped the **observation deck** and **Cinematics 7 + 8 + the Nøkken glimpse** — but `art-checklist.md` still lists Cinematics 4, 5, 7, 8 as "Not built" and the observation deck as "Not built — deferred." Scoping the upcoming art-finalization sprints against a stale checklist would inject phantom work (re-specifying things already done) and miss real gaps. This sprint establishes ground truth first.

## This is a documentation/verification sprint
**No changes to game behavior or art.** The only file edits are status corrections to tracking docs. The primary deliverable is a **verification report** posted back to Julia and captured in the docs.

---

## Definition of done

- [ ] Every Ch1 art asset in `art-checklist.md` has had its status **verified against `game/index.html`** and corrected where wrong.
- [ ] Every Ch1 build-status note in `10-visual-design-spec.md` (the Mnemosyne shared-locations section + the Ch1 section) is verified and corrected.
- [ ] The `character-gallery.html` `designed: true/false` flags for all **Ch1 characters** are verified against the actual presence of a real draw function (not a placeholder).
- [ ] A **verification report** is produced listing, for each Ch1 asset: its claimed status, its actual status, and (where they differ) what changed.
- [ ] The report ends with a clean, authoritative **"Genuinely unbuilt Ch1 art" list**, grouped by type (rooms, character sprites, cinematics, props/ambient).
- [ ] Tracking docs are corrected to match reality; the report and corrections ship in one commit.

---

## What to verify

Check each of the following against the actual code in `game/index.html`. For each, the question is binary: **is there a real, functional implementation, or is it absent/placeholder/stub?**

### Rooms
- Cabin 646 — (built; confirm current state post-Sprint 32 if 32 has merged)
- Hallway — (built; confirm)
- Grandparents' Cabin 644 — (built; confirm)
- **Dark Corridor / Stairwell** — checklist says "Not built." Verify.
- **Kitchen** — checklist says "Not built." Verify. (Sprint 26 reportedly built it — `drawKitchen` etc. Confirm.)
- **Observation Deck** — checklist says "Not built — deferred." Sprint 27 report says shipped (`drawObservationDeck`, aurora, benches, telescope, Kvikk Lunsj treat). Verify which is true.

### Cinematics
- Cin 1 (wakeup), Cin 2 (mirror), Cin 3 (grandparents), Cin 3b (doctor exit) — checklist says shipped. Confirm.
- **Cin 4 (kitchen meeting)** — checklist says "Not built." Sprint 26 may have shipped it. Verify.
- **Cin 5 (Henrik sits)** — checklist says "Not built." Verify.
- **Cin 6a / 6b (first taste, gravlaks / lefse)** — checklist says shipped (Sprint 26). Confirm. Also confirm whether 6b currently renders Erik's face **clearly** (Decision C) or still uses the retired obscurity — flag if the code still obscures.
- **Cin 7 (dock farewell)** — checklist says "Not built." Sprint 29 report says shipped (`drawDockFarewellCinematic`). Verify.
- **Cin 8 (Henrik's offer)** — checklist says "Not built." Sprint 29 report says shipped (`drawHenriksOfferCinematic`). Verify.
- **Nøkken glimpse** (scripted, not registry) — checklist says "Not built." Sprint 29 report says shipped (`drawNokkenGlimpse`). Verify.

### Character sprites (in-game `draw*` functions)
- Pip, Babcia (Marta), Dziadek (Jan), Henrik — confirm in-game draw status.
- **Janitor** — checklist "Designed not built." Verify.
- **Doctor** — appears in the Beat 4 cinematic (Sprint 14). Verify whether a reusable sprite exists or it's cinematic-only.
- **Passenger** — scripted hallway walk-through (Sprint 03). Verify sprite status.
- **Echo-mouse** — verify whether any echo-mouse draw exists.
- **Erik** — built procedurally for Cin 6b. Confirm, and confirm coloring matches Decision B (blond `#d8b860`, blue eyes `#2a4878`, fair, age 11, gap tooth).

### Gallery flags (`character-gallery.html`)
Verify the `designed: true/false` flag matches reality for each Ch1 character: pip, babcia, dziadek, henrik, erik (claimed true); janitor, passenger, doctor (claimed false). Note any mismatch between the gallery's claim and whether a real draw function exists in the gallery file.

### Tier 4 props / ambient (per art-checklist § Sprint 19 background-update items)
- Cabin: desk, washstand, under-bed drawer, child's-drawing narration, porthole aurora.
- Hallway: bulletin board visual, descending staircase visual, porthole aurora.
- Grandparents': armchair + coat, window aurora, Dziadek's radio.
- Chapter-wide `drawAuroraScene`.
Verify each as built / partial / absent.

---

## Files to create or modify

- **Verification report** — post the full report back to Julia in the sprint report-back. Also save a copy as `design-docs/ch01-art-verification-2026-06.md` (a dated snapshot, so the ground-truth list is referenceable when scoping later sprints).
- `art-checklist.md` — correct every status that verification found wrong. Where the checklist said "Not built" but the asset is shipped, flip to "Shipped procedural" with the commit/sprint note. Where it said built but isn't, flip the other way.
- `10-visual-design-spec.md` — correct the Ch1 and Mnemosyne-section build-status notes to match.
- `character-gallery.html` — correct any `designed:` flag that doesn't match reality (flag-only correction; **do not** design new sprites this sprint).
- `06-roadmap-and-open-questions.md` — Sprint 33 Sprint History row; a Decisions Log entry only if verification surfaces a substantive canon/status discrepancy worth recording.

---

## Out of scope

- **No new art.** No new sprites, rooms, cinematics, or props. Designing the missing Ch1 character sprites is the *next* sprint (gallery completion); building rooms/props comes after. This sprint only establishes what's missing.
- **No behavior changes** to `game/index.html` — if verification reveals a *bug* (e.g. Cin 6b still obscures Erik's face against Decision C), **log it as a GitHub issue and note it in the report**, but do not fix it here.
- **No re-scoping of the later sprints** — Julia and the design partner do that from the report.

---

## Test checklist

- [ ] The report covers every asset listed in "What to verify" — nothing skipped.
- [ ] For each asset, claimed status and actual status are both stated; differences are explained.
- [ ] The "Genuinely unbuilt Ch1 art" list at the end is grouped (rooms / sprites / cinematics / props) and contains only things actually absent or placeholder.
- [ ] `art-checklist.md`, `10-visual-design-spec.md`, and `character-gallery.html` flags now match the verified reality.
- [ ] `ch01-art-verification-2026-06.md` exists and holds the report snapshot.
- [ ] Any discrepancy-bugs found (e.g. Erik face obscurity) are filed as issues, not silently fixed.
- [ ] `git diff` shows only doc/tracking edits — no functional `game/index.html` changes.
