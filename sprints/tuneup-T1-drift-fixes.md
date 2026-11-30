# Tune-up T1 — Gallery / Bible Drift Fixes

*This is a tune-up, not a sprint — direct Claude Code message, single commit, no sprint structure. It clears the reconciliation debt the Sprint A audit surfaced (OQ-A-01, -02, -07, -08, -13, -12) so the Gallery Scaffold sprint reads correct source data.*

---

## Handoff message to paste into Claude Code

Small reconciliation tune-up — fixing stale data the Sprint A audit caught. No new features, no art, no game-code logic changes. Six fixes across two files. Verify each against the cited authority before changing it; if any fix conflicts with something you find in the repo, stop and flag it rather than guessing.

**In `character-gallery.html` (CHARACTERS array data only — no draw-function changes):**

1. **Erik colorSig + chapterTag.** Decision B (2026-06-02, in `design-docs/06-roadmap-and-open-questions.md` Decisions Log) locks Erik as blond. His gallery `colorSig` still says "dark hair." Update it to match the locked blond signature (use the exact wording from Decision B / `08-character-reference-sheets.md` § Erik — do not invent a new phrasing). Also: Erik first appears in Ch1 (per the locked first-appearance rule, Sprint A), so his `chapterTag` should reflect Ch1 as the first chapter. Update the tag to lead with Ch1 and list later chapters per the convention used elsewhere in the array (e.g. the Henrik/Babcia multi-chapter tags).

2. **Capuchin section.** The `capuchin` entry sits in `section: 'echoes'`. Sprint 14.5 reclassified the capuchin as a living animal, not an echo-creature. Move it out of the Echo Creatures section into the appropriate animals/living section (match whatever section the gray-tabby cat Pätu or other living animals use; if no living-animals section exists, flag it rather than creating one).

3. **Consolidated `ambient-vermin` entry.** This single entry currently covers Ch2 mice, Ch5 rats, and Ch8 urban vermin — three meaningfully different animals. Per OQ-A-13, these should be three separate entries so each can be designed individually. Split `ambient-vermin` into three placeholder entries (mice / rats / urban-vermin) with correct per-chapter `chapterTag`s, `colorSig`, and `tells` drawn from the chapter outlines. Keep all three `designed: false`. Do not draw them.

4. **Finn and Will.** Both Ch3 entries read "shorter, brown hair" — identical. Per OQ-A-12, give each one distinguishing detail in its `tells` field, drawn only from `design-docs/ch03-southampton-outline.md`. If the outline genuinely doesn't distinguish them, leave them and note it back to me — do not invent a difference.

**In `design-docs/01-story-bible.md`:**

5. **Ch1 echo-creature.** The bible's Ch1 reference still says "echo-mice." Sprint 41 locked Ch1 as echo-**spiders** (Decisions Log, 2026-06-03). Correct the bible's Ch1 echo-creature reference to spiders, matching the per-chapter roster already confirmed in `08-character-reference-sheets.md`.

**Standing-rule housekeeping:**

6. Add a one-line Decisions Log entry (or a Sprint History note — your call which fits the convention better) recording that tune-up T1 reconciled these six drift items, so the change is traceable.

**Before you push:** show me a written report — the diff for each of the two files and confirmation of which fixes you made vs. flagged. I'll review, then you commit with a message referencing "Tune-up T1 — gallery/bible drift fixes" and **push to origin** (confirm the push explicitly).

## Out of scope
- No drawing, no draw-function changes, no new sprites.
- No `environment-gallery.html` (that's Sprint B).
- No game/index.html changes.
- Don't resolve the design-question OQs (taste-memory characters, Ch7 moqueca, Ch8 Shadow, Henrik-in-Ch8) — those are separate planning decisions, not drift.
