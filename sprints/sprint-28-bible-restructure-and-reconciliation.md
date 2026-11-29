# Sprint 28: Bible restructure + 14-decision reconciliation

## Goal

Restructure `01-story-bible.md` into a stable high-level "constitution" that no longer
competes with the chapter outlines, and apply the 14 visual-design decisions Julia locked
on 2026-06-01 across every affected doc — in one coordinated pass so the canon is finally
consistent. Diagnose first, get Julia's sign-off on the restructure plan, then execute.

## Why this sprint exists

The chapter outlines (`ch01`–`ch08`) have outpaced `01-story-bible.md`. Across a long
design session, the standing pattern was "the outline beats the bible" every time they
conflicted (Henrik's quarters, Erik's age, the Ch6 port, the Capuchin's chapter, etc.).
The bible now holds stale and contradicted chapter-level detail. Rather than re-sync it
line by line (which just invites the drift back), we change its *role*:

**Locked architecture decision (Model 1):** The bible is the high-level constitution. It
holds only what is true *across* chapters and lives in no single outline — premise, Pip's
arc, world rules, cast core identities, locked endings, recurring mechanics. The chapter
outlines are the per-chapter authority. Anywhere the bible currently states chapter-level
plot specifics, it either (a) defers to the outline with a pointer, or (b) is cut. This is
the "outlines beat the bible" rule made into the documents' actual structure.

## The 14 locked decisions (apply these as part of this sprint)

These were settled by Julia on 2026-06-01 and must be reflected wherever the relevant
docs currently say otherwise:

1. **Henrik's quarters: RETIRED.** There is no "earn access to Henrik's locked quarters"
   beat. The Erik photograph appears/stays in the kitchen (per ch06/ch07 outlines). Pip's
   realization that Henrik has been feeding him Erik's favorite meal lands through the
   Cinematic 6b lefse memory in Ch1 and the meeting with Erik in Ch7 — not via a quarters
   reveal. Drop "Henrik's Quarters" as a location everywhere it appears (bible, doc 10
   shared-ship section). Remove the "task to earn access" thread from the bible.
2. **Cinematic 6 is doubled (6a gravlaks/grandfather + 6b lefse/Erik), in Ch1.** Already
   locked and implemented (Sprint 26). `art-checklist.md` still carries the stale "single
   Cinematic 6 / 6a retired to Ch4" note — patch it to the doubled structure.
3. **Ch1 observation-deck treat: Kvikk Lunsj.**
4. **Taste-memory POV treatment: color-temperature wash** using each chef's warm-amber
   spirit-signature. This is the **house pattern for taste-memory across all chapters**,
   and is visually distinct from the white/blue mist used for full memory cinematics.
5. **Ch6 port: Kolonodale (Central Sulawesi) is canonical.** Update the bible's "Indonesia
   (TBD specific port)" to Kolonodale.
6. **Capuchin: Ch7.** Update `08-character-reference-sheets.md` ("Ch6 or Ch7 candidate")
   to lock Ch7, matching the gallery and ch07 outline.
7. **Karakoncolos eye-glow: cold-blue `#88a8c8`** (not red). Lock in
   `08-character-reference-sheets.md` and doc 10 Ch4.
8. **Erik died at 11. Erik in Cinematic 6b (Ch1) is ~11, drawn as he looked at death.
   Pip is 11. Pip and Erik are the same age by deliberate design** — the parallel (two
   boys dead at the same age) sharpens Pip's empathy for Henrik. This SUPERSEDES the
   bible's "~12" for Erik. Update every doc that states Erik's age (bible, art-checklist
   "~5–7", kitchen.md "5–7", character sheet, doc 10). Record *why* the ages match so a
   future edit doesn't split them apart.
9. **Tirta is female. Tirta is NOT modeled on a real person.** The real-person-reference
   pattern is therefore **not universal** — some chefs are drawn from real people, some
   (Tirta) are original. Note this so no future work hunts for "which real Tirta."
10. **Character gallery lists every cameo.** Add Henrik's Ch2 and Ch3 closing-kitchen
    appearances to his gallery tag (currently "Ch 1, 4–8").
11. **Leida's village: Käsmu** (the Captains' Village, Lahemaa coast). Lock in doc 10 Ch2
    and the ch02 outline open-questions.
12. **Ch7 Brazilian port: Alter do Chão** (Tapajós). Lock in doc 10 Ch7 and the ch07
    outline (which currently says "does not name a specific real town").
13. **Banana leaves (Ch6): Pip gives them to Tirta to make the lemper — payoff is the
    Ch6 Tirta cooking beat itself.** Leftover leaves are pocketed as ordinary cross-chapter
    inventory continuity (alongside switchblade/candle/matches), NOT a required later
    payoff. This matches `ch06-indonesia-outline.md` as written; no new beat needed. Mark
    doc 10 OQ#14 resolved.
14. **Standing rule: "outlines beat the bible."** Where a chapter outline and the bible
    conflict on chapter-level detail, the outline wins. Record this as a Decisions Log
    entry and reflect it in the bible's new "How to use this document" framing.

*(Note: that's the 14 numbered decisions plus the cameo and outlines-beat-bible rules —
all of doc 10's Open Questions #1–#14 are covered.)*

## Work in two stages, with a STOP between them

### Stage 1 — Diagnose and propose (READ-ONLY, no edits, then stop)

Read `01-story-bible.md` in full, then read all eight chapter outlines (`ch01`–`ch08`),
`08-character-reference-sheets.md`, `art-checklist.md`, `design-docs/10-visual-design-spec.md`,
and `game/character-gallery.html`.

Produce a **restructure proposal** for the bible, classifying its current contents into:

- **KEEP (constitution-level):** premise; Pip's arc and the locked final line; world rules
  (neutral planes, ghost physics, echo-creature lore, the Mnemosyne's nature); cast *core
  identities* (who they fundamentally are, not their per-chapter actions); locked
  endings; recurring mechanics (the two-stat journal, memory-gifting, monster-then-chef
  rhythm, cross-chapter inventory). These stay in the bible.
- **DEFER (chapter-level → outline owns it):** any passage stating a specific chapter's
  plot, beats, puzzle, port specifics, or chef actions. These get replaced in the bible
  with a one-line pointer to the relevant outline, or cut.
- **STALE / CONTRADICTED (fix via the 14 decisions):** anything the 14 decisions or the
  outlines directly contradict (Erik's age, Henrik's quarters, Ch6 port, etc.). List each
  with the correction.

For each section of the current bible, state: keep / defer / fix, and why. Propose the
bible's new section structure (the constitution-level table of contents). Do NOT rewrite
anything yet.

Also list every cross-doc edit the 14 decisions require, by file:
`01-story-bible.md`, `08-character-reference-sheets.md`, `art-checklist.md`,
`design-docs/kitchen.md`, `design-docs/10-visual-design-spec.md`,
`game/character-gallery.html`, and any chapter outline that needs a lock (ch02 Käsmu,
ch07 Alter do Chão).

**Commit nothing.** Open a GitHub parent issue for the sprint (`sprint`, `documentation`
labels). Report the full proposal and STOP for Julia's sign-off before Stage 2.

### Stage 2 — Execute (after Julia approves the Stage 1 proposal)

Only after Julia approves:

1. **Restructure `01-story-bible.md`** per the approved plan: keep constitution-level
   content, replace chapter-level detail with outline pointers (or cut), and update the
   "How to use this document" framing to state the bible-is-constitution / outlines-own-
   chapters architecture and the "outlines beat the bible" rule.
2. **Apply all 14 decisions** across the affected docs as listed in Stage 1.
3. **Lock doc 10:** mark all 14 Open Questions resolved (with the decision inline), drop
   "Henrik's Quarters" from the shared-ship section, and update the relevant chapter
   sections (Kvikk Lunsj, color-wash taste-memory, cold-blue Karakoncolos, Erik/Pip age,
   female Tirta, Käsmu, Alter do Chão).
4. **Decisions Log:** add entries to `06-roadmap-and-open-questions.md` for the bible
   restructure (Model 1), the "outlines beat the bible" standing rule, and the 14-decision
   reconciliation (one summarizing entry referencing the decisions is fine).
5. **GitHub:** file/close issues per CLAUDE.md; close the parent with the commit SHA.

Commit logically (e.g. one commit for the bible restructure, one for the cross-doc
decision reconciliation) — or a single well-described commit if cleaner. **Commit AND
push to origin** after each commit. Then STOP and report.

## Standing constraints (per CLAUDE.md)

- **Do NOT install or download any packages.** Mid-2026 supply-chain risk is acute;
  assume unvetted packages are corrupted. This is a docs task and needs nothing beyond
  `git`, `gh`, and standard tools. If you think you need to install something, STOP and ask.
- **Commit AND push to origin** after each commit. (Unpushed commits are invisible to
  Julia, who verifies against the deployed site — this caused a multi-session bug hunt.)
- Documentation only — do NOT modify `game/index.html` or any game logic.
- Track work in GitHub issues against `juliatetrud/thelastbites` only.
- Diagnose-first: no edits in Stage 1. Stop and wait for sign-off between stages.

## Definition of done

- Stage 1 restructure proposal delivered and approved by Julia.
- `01-story-bible.md` restructured to Model 1 (constitution-level; defers chapter detail).
- All 14 decisions applied consistently across the affected docs.
- Doc 10's 14 Open Questions all marked resolved; "Henrik's Quarters" dropped.
- Decisions Log entries added; GitHub issues filed/closed; all commits pushed to origin.
- No game code touched.
