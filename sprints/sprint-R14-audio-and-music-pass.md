# Sprint R14: Audio + Music Pass

## Goal

Give chapters 2–8 the same synthesized-SFX and music coverage Chapter 1 has, using only
the Web Audio API (no audio files beyond the existing `title.mp3`), with the two reserved
sounds implemented exactly once each.

## Definition of done

- **Reactive SFX coverage** extended to Ch2–Ch8 at parity with Ch1's Sprint 30 treatment:
  footsteps/room ambience, dialogue advance, inspect, puzzle success/failure, cinematic
  stings, chapter-card sting. All synthesized via Web Audio; zero downloaded assets.
- **Reserved sounds implemented, once each, nowhere else:**
  - **Squeeze-and-pop** → Iris's emergence (Ch5 storage room) only.
  - **TV-static-with-whispers** → the shadow (Ch8) only, tied to `drawPipShadow`'s
    static/purple channel noise.
- **Per-chapter ambient palette**: each port gets a light ambient layer in its register
  (e.g., Käsmu coastal wind, Southampton dock water, Istanbul winter hush, Saldanha fire
  crackle, Kolonodale insects, Alter do Chão river night, Greenpoint distant traffic) —
  synthesized, sparse, evocative; silence is a valid choice where a scene wants it.
- **Music**: the existing music system audited across all chapters — the toggle works
  everywhere, no chapter is unintentionally silent or unintentionally looping Ch1's theme.
  New per-chapter music is optional and only to the extent the synth palette allows;
  anything wanting a real composer is logged as a post-release open question, not built.
- All fades pass through the R02 clamp — no `IndexSizeError` regressions anywhere.
- Every sound respects the audio toggle and the pause menu; nothing plays while paused.
- One GitHub issue; Sprint History + Decisions Log same commit; pushed clean; `DEBUG_WARP`
  false; Julia verifies with sound on, per chapter.

## Context from design docs

- `06-roadmap-and-open-questions.md` Audio section — composer question stays open;
  voice acting stays out (one possible muttered Norwegian "Så" flavor moment for Henrik is
  Julia's call, default: skip); reserved-sounds rule.
- `sprint-30-reactive-sfx.md` — the Ch1 pattern to extend (event hooks, synth voices).
- Tone: sound design serves gentle horror and food warmth — soft attacks, low mixes;
  nothing jump-scare loud.

## Implementation notes

- Extend the Sprint 30 event-hook pattern; do not build a second audio system.
- Keep every generated voice behind small named factory functions so registers stay
  consistent chapter to chapter.
- Volume discipline: every envelope clamped `[0, 1]`; master gain respected.
- Performance: no per-frame node creation; reuse or pool oscillators/noise buffers.

## Files to create or modify

- `game/index.html` (audio layer, via pipeline)
- `design-docs/06-roadmap-and-open-questions.md` (rows, entries, composer question kept
  open with a post-release tag)

## Out of scope

- Downloaded audio files, sample libraries, or any external asset. Voice acting. A real
  composer pass (post-release). Re-tuning Ch1's existing sounds unless a defect is found.

## Test checklist

1. Play each chapter with sound on: ambient layer present and register-appropriate; UI and
   puzzle SFX fire; nothing plays while paused; toggle silences everything.
2. Iris emergence: squeeze-and-pop plays there and only there (grep confirms single call
   site). Shadow: TV-static-with-whispers likewise.
3. Long-session soak: leave the game running 10+ minutes, background the tab and return —
   no audio pileup, no console errors, no `IndexSizeError`.
4. Julia verifies per chapter in-browser with sound. Issue closed with SHA; push verified
   empty.
