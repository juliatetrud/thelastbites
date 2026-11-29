# Sprint R13: Kinetic Mechanics — Chapter 8 Finale (Override Phases)

## Goal

Upgrade the three memory-override phases of the Ch8 shadow confrontation from dialogue
stubs into their designed kinetic forms, so the game's climax is played, not chosen from a
menu — while preserving every word and beat of the ending exactly.

**Prerequisites: R11 (Ch8 art verified) and R12 (the Ch5 journal-traversal interface,
which Phase 1 reuses).**

## Definition of done

- **Phase 1 — memory Pong.** The shadow throws dark memories; the player answers each with
  a warm memory (blob-pong verb per `ch08-greenpoint-outline.md`), replacing the 3-round
  dialogue stub. Selection draws on the paired memories collected across chapters; the
  journal-traversal interface from R12/Ch5 is the picker. Missing is gentle — the dark
  memory lands, a beat of static, retry; never a game-over.
- **Phase 2 — the riddle.** Audit the 7-sequential-choice implementation against the
  outline. This phase is fundamentally conversational; upgrade pacing/presentation
  (typewriter weight, wrong-answer retry feel) rather than forcing a kinetic form. If the
  outline specifies more, follow the outline; if the stub already matches, mark verified.
- **Phase 3 — the drawing.** "Trace the missing piece" becomes a real cursor/arrow-key
  trace interaction on the canvas, replacing the single choice. Desktop: arrow-key guided
  trace (no mouse dependency — the game is keyboard-first); mobile: the same via D-pad.
  Completion tolerance generous; the emotional register is completion, not challenge.
- The single-choice **"It's not fair."** beat is untouched — it is not a puzzle and must
  never become one (per the ch8 audit's design call #4).
- All post-override content byte-identical in behavior: memory gift to Babcia, pierogi
  fold, parents through veil, final line, both epilogues.
- Save compatibility maintained (`ch8State` additive-only).
- One GitHub issue referencing #79's Ch8 entries; design note per phase before its
  implementation; Sprint History + Decisions Log same commit; pushed clean; `DEBUG_WARP`
  false; Julia plays the full finale in-browser.

## Context from design docs

- `ch08-greenpoint-outline.md` — phase-by-phase design intent.
- `ch8-build-audit.md` — what was stubbed and why (autonomous calls 1–3).
- `01-story-bible.md` — the seven-beat arc's climactic memory-override mechanic; the locked
  final line.
- `02-game-design.md` — two-stat journal; paired memories exist precisely to be spent here.
- Tone rule: gentle horror, never cruel. The shadow is Pip's own grief; the mechanics must
  feel like reaching, not fighting.

## Implementation notes

- Build Phase 1 on the R12 journal interface — do not fork a second memory picker.
- Real-time elements: cap `dt`, pause-menu safe, no reflex punishment (slow projectile
  speeds; the difficulty is choosing the *right* warm memory, not reaction time).
- Phase 3's trace: predefine the path as a point sequence; player advances along it with
  held arrows; render progressive warm-light fill. No free-form mouse drawing (breaks
  keyboard-first and mobile parity).
- If any phase's kinetic form fights the emotional pacing in playtesting, STOP and flag —
  Julia decides between kinetic and stub per phase. The ending's feel outranks the
  mechanics checklist.

## Files to create or modify

- `game/index.html` (Ch8 override sequence, via pipeline), `ch8-build-audit.md`,
  `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Any dialogue or narration changes. Credits (R16). Art (done in R11). Other chapters.

## Test checklist

1. Full Ch8 playthrough: all three phases playable with keyboard only; wrong answers/misses
   retry gently; no fail-to-game-over path.
2. Phase 1 pulls real collected memories from the journal; a fresh save that skipped
   optional memories still has enough to finish (verify the minimum-memory path).
3. "It's not fair." remains a single choice.
4. Final line, epilogues, and fade unchanged. Foreshadow-payoff table from `ch8-build-audit.md`
   re-verified.
5. Save/load mid-phase — resumes sanely (at phase start is acceptable; document the choice).
6. Julia plays the finale end-to-end in-browser and signs off on feel, not just function.
7. `node --check` clean; issue + #79 Ch8 entries closed; push verified empty.
