# The Last Bites

A side-scrolling ghost story for the recipe site, in one HTML file.

Pip is an 11-year-old from Greenpoint who dies in his sleep on the first night of a world cruise and wakes as a ghost on the ship. Henrik, the ship's cook and the only one who can see him, gives him the rule: taste the world properly, and stand up to what stands between you and each cook. At each port a creature blocks the way. Pip gets past it, the cook feeds him, and the meal leaves him a memory. In the last chapter he spends those memories to answer his own grief, takes the last bite, and moves on.

**Play it:** https://juliatetrud.github.io/thelastbites/ (the `main` branch is the live site)

## Where things stand (29 Nov 2026)

The whole game was rebuilt in Sprint 54 (issue #148): title → eight chapters → credits, all in `game/index.html`. Sprint 55 (issue #150) applied Julia's notes from the proof slice to every chapter: denser rooms, more to look at, toys, and the cinematics restaged. Sprint 56 (issue #151) wired the music map and gave the departure a ship's horn. Sprint 57 (issue #152) put Julia's title track back on the title and made the fights fairer after her first playthrough. Sprint 58 (issue #153) added a test mode for skipping through the game. The Chapter 3 family was renamed (issue #155). Sprint 59 (issue #156) put Pip back aboard the ship between every port. Sprint 60 (issue #157) made snacks count in fights and added three special moves. It passes the headless walk in Normal and Gentle mode. **Nobody has played the rebuilt game in a browser yet.**

Next, in this order:
1. Julia plays it, on desktop and phone, with `design-docs/PLAYTEST.md`.
2. Julia rules on the open questions at the top of `design-docs/RULINGS.md`.
3. The eight recipe links go in (they are placeholders today).

## The game as it is now

- **One file.** `game/index.html` is the whole game: no build step, no frameworks, no installs. The game before the rebuild is kept at `archive/game-v1/index.html`; nothing links to it.
- **Each chapter runs:** a wordless walk → the creature (seen once before the fight) → the cook → the meal and its memory → back aboard the ship.
- **Between ports Pip is on the Mnemosyne** (Sprint 59). After each of Chapters 1 to 7 he arrives in Cabin 646 (the notebook's count, the jars on the shelf from Chapter 5, one keepsake from each port), walks the passage to Henrik's kitchen, where Henrik's own story moves a step and he gives the hand-off for the next port, and leaves by the stairs. The chapter card follows. The sea outside the windows changes with each voyage. The rooms are made by `shipVisit()` in `game/index.html`; pictures are in `tools/shots/review-ship/`.
- **A fight in every chapter.** Real time, side-scrolling, two or three phases. Every attack has a tell. When the meter is empty Pip fades and re-forms in under two seconds at the start of the phase he was in, at full strength. **Gentle mode** (pause menu) drops the last phase and makes every tell half as long again; after two losses in one fight the game offers it once.
- **How hard each fight is comes from one table** (Sprint 57), `const DIFF` in `game/index.html`: for each chapter, how many hits empty the meter, the shortest tell, and the creature's speed. Chapter 1 allows 8 hits, tells of at least 0.9 s, and runs a quarter slower; it ramps to Chapter 7 (4 hits, 0.5 s, full speed); the Shadow sits near Chapter 2. The first time each phase is met, one line says what to do; after ten seconds without progress, the thing that wins the phase pulses.
- **Snacks make Pip stronger in that chapter's fight** (Sprint 60). Each one eaten adds a hit (two in Chapters 5 to 7) and one light of power. Power is spent on three special moves, none of which hurts anything: the slip (E, from Chapter 2), the held trick (Q from inside a thing, from Chapter 4) and the cold push (R, from Chapter 6). The numbers are in `const DIFF` and `const MOVES`. With no snacks every fight is exactly as it was.
- **Pip's one power is possession.** He never punches, shoots or hurts anything directly.
  - Chapters 1–4: he slips into objects that glow cold (↑), does their one trick (Space), slips out (↓).
  - End of Chapter 4: Henrik teaches the sealing chant.
  - Chapters 5–7: he wears the creature down with object tricks, possesses it for a few seconds and sees through its eyes, says the chant, and seals it in a container from Henrik's galley. The three containers sit on the shelf in Cabin 646.
  - Chapter 8: he answers the Shadow with the memories of the meals.
- **Treats** (three per chapter, four in Chapter 1). In every room, at least five things to look at and two things to slip into just for fun, each with one small harmless trick (Sprint 55). Never more than four lines of text before the player does something.
- **Music follows one table.** `const MUSIC` in `game/index.html` maps thirteen slots (title, main, chefs, the two fight pieces, memory, shadow, ending, seal, resolved, ashore, dark, intro) to files. Six are stand-ins waiting for their own tracks: change the file name on a slot's line to give it one. `design-docs/AUDIO-CUES.md` opens with the map (Sprint 56, issue #151).
- **The ship's horn** in the cold open is made in the browser, with no audio file. To hear it alone, open `game/index.html?horn`, press a key at the gate, then press H.
- **A test mode for skipping through the game** (Sprint 58). Open `game/index.html?dev`. `]` and `[` step through 226 beats (each room, scene, cinematic, memory, fight, fight phase, meal and chapter end); `` ` `` opens the list; `N` skips the scene on screen to its end; `K` wins the fight; `J` goes to its next phase. On a phone, tap the DEV label. It lives in `game/dev.js`, which the game fetches only when the address has `?dev`, and it keeps its own save. Each beat's state is the walk bot's own, in `game/dev-beats.js`: after changing rooms, scenes or fights, run `python3 tools/dev-beats.py`.
- **The cinematics are played in the rooms themselves** with a close camera, and each memory is a place built like a room (Sprint 55, issue #150). Before-and-after pictures of every room and scene are in `tools/shots/review-ch1/` to `review-ch8/`; open `contact-sheet.png` in each.

### The creatures, and how each fight ends

| Ch | Port | Creature | Kind | What Pip does | How it ends | Cook · dish |
|---|---|---|---|---|---|---|
| 1 | Bergen (aboard the ship) | Mother echo-spider | Mischievous | Swings the hanging lamps so her own silk lines knot | Tangled in her silk, she scuttles off | Henrik · lefse and gravlaks |
| 2 | Käsmu | The Haldjas | Misguided | Looks after the house: lights the lanterns, stokes the hearth, rings the family pan | She sees he is no threat, softens to gold and stays with Leida | Leida · kotletid |
| 3 | Southampton | The Black Shuck | Mischievous | Gives him something better to chase: a buoy, a barrel, a stick | He bounds off, pleased with himself | Sam · red curry |
| 4 | Istanbul | The Karakoncolos | Misguided | Keeps Henrik's candle lit while he blows, then flares it | Pätu thaws, charges and routs him | Muhittin · muhammara |
| 5 | Saldanha Bay | The Mamlambo | Evil | Slams the iron deadlights on its eye | The first seal: the jam jar, which stays dark | Johannes · potjiekos |
| 6 | Kolonodale | The Pocong | Misguided | Soothes him with the chimes, answers his riddles, cuts his knots | Sealed as rest in the pickle jar, which glows; let out at peace in Chapter 8 | Tirta · lemper |
| 7 | Alter do Chão | The Boitatá | Evil | Tips river water on its fires, then on its head | Sealed for good in the oil bottle; dark | Joana and Beatriz · moqueca |
| 8 | Greenpoint | The Shadow | Pip himself | Answers three dark memories with meal memories, then seven things it says about him | Not killed, not sealed: it comes back into Pip | Babcia's pierogi, cooked with Henrik |

**The finale.** After the Shadow, Pip lets the Pocong out, teaches Henrik the pierogi fold, sees his parents through the veil, gives Babcia his earliest memory, and takes the last bite. The last line is locked: "Mmmm. That was a perfect last bite." A short epilogue follows it (Henrik alone, then Babcia's "Filipek."), then the credits with the eight recipe links.

### Names that are settled

- The Chapter 3 cook is **Sam** and the other adult is **Kate**. They have no surname and the chapter has no dedication: the family is based on real people and is not to be identifiable (Julia, 29 Nov 2026). The children's names are DRAFT, at the top of `design-docs/RULINGS.md`.
- Pip's grandparents are **Babcia** and **Dziadek** only. Their first names are retired and appear nowhere in the game.
- Pip is 11. The Chapter 2 port is Käsmu. Henrik's wife and son, Henrietta and Erik, drowned.

`python3 tools/check.py` fails if a retired name or spelling comes back into the game, or if one of the Chapter 3 family's old names appears anywhere in the repo.

## What to read, in order

1. `CLAUDE.md`: the standing rules for any Claude Code session.
2. `design-docs/sprint-54-full-rebuild.md`: the spec the game was built to, with its two addenda (how Pip fights; Julia's rulings of 29 Nov 2026). **This is the source of truth.**
3. `design-docs/RULINGS.md`: every question still open for Julia, and every ruling she has made.
4. `game/REBUILD-PROGRESS.md`: what was built stage by stage, engine notes, how to check, what has not been checked.
5. `design-docs/PLAYTEST.md`: the playtest sheet.
6. `design-docs/01-guide.md` and `02-game-design.md`: each opens with a "Redesign of 28 November 2026" section that overrides the older text below it.

Docs that open with a **SUPERSEDED** or **PARTLY SUPERSEDED** banner describe the game before the rebuild (no combat, no fail states). They are kept for history. Do not build from them.

## Checking it

From the repo root, with nothing installed:

```
python3 tools/check.py
```

It runs the static checks, a test of the music engine and the locks (Julia's ruled behaviours, written down in `tools/locks.json`: the build fails if one changes), plays the whole game headlessly, title to credits, in both modes, and then jumps to every beat of the test mode. It must print `LOCKS OK` and end with `WALK OK` and `DEV OK`. It cannot judge how anything looks, sounds or feels: that is the playtest.

## Folders

- `game/`: the game (`index.html`), its audio and images (`assets/`), the test mode (`dev.js`, `dev-beats.js`: loaded only with `?dev`), and `REBUILD-PROGRESS.md`.
- `tools/`: the checker, the headless walk, the picture renderer, and the helpers that carry code in from the archive and the galleries. `tools/README.md` says what each is.
- `design-docs/`: the spec, the rulings, the playtest sheet, the Guide, and the older design package.
- `chapter-specs/`: the chapter outlines from before the rebuild (story still useful, gameplay superseded).
- `art/galleries/`: the art galleries. Their draw functions are the source of truth for character art.
- `archive/game-v1/`: the game before the rebuild. Never edited.
- `demos/`: the Sprint 52 and 53 proof slices the rebuild grew from.
- `sprints/`: sprint specs up to Sprint 53. History. (`build.js`, `prototype/` and the loose files at the repo root also belong to the old game.)
- `recipes.md`: the eight recipe links, mirrored in `game/index.html`.
