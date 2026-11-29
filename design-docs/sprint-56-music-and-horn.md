# Sprint 56: music and a new ship horn (Julia's request, 29 Nov 2026, issue #151)

Saved word for word. What was done about it is in `game/REBUILD-PROGRESS.md` (section "Sprint 56") and `design-docs/AUDIO-CUES.md`.

---

The Last Bites: music and a new ship horn.

1. Find why the music doesn't play
- Julia hears no music in the live game. Her four tracks should be in
  game/assets/audio/: stowaway-polka.mp3, chefs.mp3, monster-1.mp3
  and monster-2.mp3.
- Before changing anything, write down the cause: missing files, a
  wrong path, the music system not carried into the rebuild, the
  unlock never firing (including touch on mobile), or the toggle
  stuck off.
- Then fix it. Do not edit, re-encode or rename her mp3 files.

2. Music map
Wire this map, and add a "Music" section at the top of
design-docs/AUDIO-CUES.md listing each slot, where it plays, its
file, and whether that file is a stand-in. Crossfade between tracks
as the old system did (about 1.2 s). Every slot that has no track
yet plays its stand-in from a single table, so Julia can drop in a
new file later by changing one line.

| Slot | Plays | File now |
|---|---|---|
| main | title, hallway wake, ship rooms between chapters | stowaway-polka |
| chefs | galley cooking, every meal | chefs |
| fight | boss fights Ch1–7: monster-1 in odd chapters, monster-2 in even | monster-1/2 |
| memory | every memory place and the meal memories | STAND-IN: chefs at lower volume |
| shadow | Ch8 Shadow fight | STAND-IN: monster-2 |
| ending | last bite through the epilogue, no loop | STAND-IN: stowaway-polka |
| seal | Ch5–7 chant and seal, 5–8 s sting | STAND-IN: none, silence |
| resolved | about 3 s after each creature leaves | STAND-IN: none, silence |
| ashore | port exploration | STAND-IN: stowaway-polka |
| dark | dark corridor, hold, other unlit rooms | quiet low drone in Web Audio |
| intro | the departure cold open | no music: horn, water, rumble |

- In the sheet, give each NEW slot a one-line style note for Julia:
  - memory: slow waltz, music box or solo accordion, the polka melody softened
  - shadow: main theme in a minor key, fractured, coming back together
  - ending: main theme warm and complete, ends
  - seal: low voices or bowed glass rising to a soft cork
  - resolved: relief, not triumph
  - ashore: one loop, lead instrument swappable per country
- Music respects the existing music toggle and the first-gesture
  unlock. The cue sheet stays in step with the code via
  tools/audio-cues.py.

3. New synth ship horn for the intro
Replace the current departure horn (a 148 Hz sawtooth plus a fifth,
which sounds thin). It must still be Web Audio only, with no audio
files. Aim for a big old liner leaving port at night:
- A low fundamental, roughly 55–75 Hz, rich in harmonics, run through
  a lowpass so it's warm rather than buzzy.
- A second tone slightly detuned or a third above, for the chord
  real ship horns have.
- A breathy air-noise attack and a small pitch scoop into the note.
- One long blast of about 4 s with a slow swell. A short gap, then a
  second long blast.
- An echo coming back off the fjord walls: feedback delays or a
  generated reverb, fading over a few seconds.
- The rumble stays under it. Smoke still rises on the first blast.
  Respect the SFX toggle and the unlock gate.
- Add a dev-only way to play the horn by itself so Julia can judge it.

Rules
- No installs.
- No story, dialogue or fight changes.
- python3 tools/check.py must end WALK OK after every commit.
- Commit, push to main, and comment on a new GitHub issue.

Finish with a short report:
- the cause of the silence
- the music map as wired
- how Julia hears the horn alone
- anything you couldn't do
