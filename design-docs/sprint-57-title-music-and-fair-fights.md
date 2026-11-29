# Sprint 57: title music, and fights that are fair

Julia's request of 29 Nov 2026, word for word. Issue #152.

---

The Last Bites: two things.

1. Title music
- Put title.mp3 back on the title screen. It is Julia's track. Add a
  "title" slot to const MUSIC for it.
- Stowaway Polka starts when Pip wakes in the hallway. Crossfade as
  usual.
- Update the Music section of AUDIO-CUES.md.

2. The fights are too hard, starting with the Ch1 mother echo-spider
Julia played on Normal and lost repeatedly. Her notes: the hits come
too fast, she runs out of hits, she wasn't sure what to do, and
redoing the whole fight takes too long.

Before changing anything, report the current numbers for the spider
fight: hits allowed, tell lengths per attack, phase count and
lengths, invulnerability after a hit, and exactly what the player
must do in each phase to win.

Then:
a. Checkpoints (all fights)
- Losing restarts the current phase, not the whole fight. Retry is
  still under 2 s, with Pip's hits refilled.

b. A difficulty table by chapter (one place in the code)
- Each chapter gets: hits allowed, minimum tell length, and attack
  speed.
- Ch1: 8 hits, tells at least 0.9 s, attacks about 25% slower than
  now.
- The values ramp to Ch7, which lands about where the spider is
  today.
- Ch8 (the Shadow) sits near Ch2. It is a story fight, not a skill
  test.
- Gentle mode still applies on top (drops the last phase, tells x1.5).

c. Invulnerability
- About 1.2 s after each hit, with Pip flickering, so hits can't
  chain.

d. Teaching the fight
- On the first attempt of each phase in each fight, show a one-line
  hint of what to do, tagged DRAFT and logged in RULINGS.md. Use only
  mechanics the fight already has.
- If the player goes about 10 s without progress, the prop or target
  that advances the phase pulses brighter. Do not add arrows or UI.

e. The Gentle offer
- After 2 losses in the same fight, offer once, in Pip's gentle
  register: switch to Gentle, yes or no. Tag the line DRAFT.
- If the answer is no, do not ask again in that fight.

Rules
- No installs.
- No changes to story, outcomes or dialogue other than the new DRAFT
  lines.
- python3 tools/check.py must end WALK OK after every commit, and the
  bot still wins every fight in Normal and Gentle.
- Commit, push to main, and log it on a new GitHub issue.

Finish with a short report:
- the before and after numbers for every fight
- the hint lines added
- anything you couldn't do
