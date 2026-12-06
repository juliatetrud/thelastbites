# tools/

Everything here runs from the repo root with what the Mac already has: `python3` and the built-in
JavaScript shell `jsc` (`/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc`).
Nothing is installed and nothing outside the repo is needed.

## Checking the game

| File | What it is |
|---|---|
| `check.py` | **The one command: `python3 tools/check.py`.** Static checks on `game/index.html` (syntax, duplicate functions, external URLs, raw colours, debug switches, retired names, unused text, Chapter 1 against the playscript (a line may differ only where `design-docs/script-rewrite.json` lists it as rewritten on 29 Nov 2026), the cue sheet, the music engine test, the locks), then the headless walk. Must print `LOCKS OK` and end `WALK OK` and `DEV OK` |
| `locks.json` | **The locks: Julia's ruled behaviours, in one file** (2 Dec 2026, issue #166). The approved music table (every room, cue, fight and memory, and the drone's five places), the radio, the final line, the epilogue, every line tagged `RULED`, the ruled facts, the fights' numbers. Each lock names the ruling it protects. **Change a lock only when Julia's request says to change that ruling**, in the same commit as the game |
| `locks-driver.js` | Holds the game to `locks.json`: `jsc tools/walk.js -- locks` prints `LOCKS OK` or stops at the first broken lock and names its ruling. It also plays the title, the hallway wake and the radio by keys, as a person does, walking straight past the coat. Three more locks (the drone's rooms, where the call is made, the last lines) run inside the walk, in `walk-driver.js` |
| `walk.js` | The headless walk's harness: stub canvas, DOM, audio and storage, then loads the game. Run by `check.py` |
| `walk-driver.js` | The bot that plays the game, title to credits, in Normal and Gentle mode, and then a third time taking every secret way and finding every find (`design-docs/SECRETS.md`); the first two walks fail if they go into a hidden room. What it tests is listed at its top. On its Normal run it records the test mode's beats; at the end it jumps to every beat in `game/dev-beats.js` and tries each of the test mode's keys |
| `script-dump.py` | Every line a player can read, pulled out of the game with its line number and its scene, room or `DRAFT_TEXT` key: `python3 tools/script-dump.py --md out.md`. It wrote `design-docs/script-archive-2026-11-29.md` and fed `design-docs/SCRIPT-AUDIT.md` |
| `dev-beats.py` | Writes `game/dev-beats.js`, the beats of the test mode (`game/index.html?dev`), from the walk bot's own route: `python3 tools/dev-beats.py`. Run it after changing rooms, scenes or fights; `check.py` says when the file is out of date |
| `audio-cues.py` | Keeps `design-docs/AUDIO-CUES.md` and the `// AUDIO:` comments in the game in step, and rebuilds the sheet's Music section from the game's `const MUSIC` table. Run it after adding or moving any sound or changing the table; `check.py` fails if it has not been run |
| `music-test.js` | The music engine, lifted out of the game and tried against two stand-in players that behave like a browser's: crossfades, a refused start and its retry, a piece that plays once, a phone's hard cut. Run by `check.py`; prints `MUSIC OK` |
| `jsc-probe.js` | Prints what this Mac's `jsc` offers (`readFile`, generators, `eval`). Run it with `jsc tools/jsc-probe.js` if the walk stops working after a system update |

## Pictures of rooms

| File | What it is |
|---|---|
| `shot.js`, `shot-lib.js` | A software canvas that renders the game to PNG files at 2×: `jsc tools/shot.js -- <an empty folder for the pictures> tools/shots/ch3.js`. For checking layout without a browser |
| `shots/ch1.js` … `ch8.js`, `ch1-cinematics.js` | What to photograph in each chapter |
| `shots/review-ch1.js` … | Sprint 55's before-and-after specs: `view()` for each room, `storyboard()` for each scene. The same file photographs the game before and after a pass: give `shot.js` a third argument naming an older copy of the game (`git show <commit>:game/index.html > old.html`) |
| `contact.py` | Makes a review folder from two folders of pictures: `before-*.png`, `after-*.png` and one `contact-sheet.png`. `python3 tools/contact.py <before> <after> tools/shots/review-chN "CHAPTER N"` |
| `shots/review-ch1/` … | The review folders themselves. Open `contact-sheet.png` |
| `shots/review-possess-eyes.js`, `shots/review-possess-eyes-pip.js`, `shots/review-possess-eyes/` | Pip's eyes on every kind of thing he can slip into (1 Dec 2026): 35 things and 3 creatures, each as a pair (01 eyes open, 02 mid-blink), taken in the game with the camera pushed in. The second spec is Pip himself, photographed in the game before the change and after it: the BEFORE and AFTER rows must match |
| `shots/review-walks.js`, `shots/review-walks/` | Babcia and Dziadek walking (1 Dec 2026): each stride frame by frame, Babcia taking his arm, and the game's last picture with the walk off and on |
| `shots/review-eye-states.js`, `shots/review-eye-states/` | Pip's seven eye states (2 Dec 2026): each on Pip, a lamp, a ring, a pan and a barrel; his eyes on the three creatures, with their pale rim; a strip of the tiptoe; and, since 3 Dec 2026, a row of small things and large ones side by side (book, globe, stick, candle; barrel, wardrobe door, lamp, crate; lighthouse painting, hearth, locker; Pip himself), all four times life size. One contact sheet: BEFORE is the game of 2 Dec (eyes never smaller than his own), AFTER is his eyes in proportion to the thing (issue #170) |
| `shots/review-surprises.js`, `shots/review-surprises/` | The bridge with the captain's ghost, and the room under the hatch with the Nøkken (2 Dec 2026). New rooms, so the sheet has no "before" |
| `shots/review-parents.js`, `shots/review-parents/` | Pip's mother and father, designed in the gallery only (3 Dec 2026, issue #171): three options each beside Babcia, Dziadek and Henrik, the veil look beside the game's Erik, the veil poses, and the Chapter 8 kitchen as it is today and with option A. The spec draws from `art/galleries/character-gallery.html`, not from the game. The sheet has no "before" |
| `shots/review-secrets.js`, `shots/review-secrets/` | The fifteen hidden rooms (30 Nov 2026): one in each chapter, three of the seven ship cubbies, and four of the ways in. New rooms, so the sheet's BEFORE rows are empty |
| `shots/review-ship.js`, `shots/review-ship/` | The seven ship visits between ports (Sprint 59): Cabin 646, the passage at the door and at the stairs, and Henrik's kitchen, for each. These rooms were not in the game before, so the sheet's BEFORE rows are empty |

## Carrying code in

| File | What it is |
|---|---|
| `port.py`, `chunks.py` | Copy named functions verbatim from `archive/game-v1/index.html` and the character gallery into the game at a marker line, tagged with where they came from |
| `closure.py` | Lists what a function from the old game would bring with it, before you port it |
| `insert-parts.sh` | Inserts a batch of part files at the game's markers and runs the check |

## From the old game

`art-lint.js` and `gallery-render-test.js` need Node, which is not on this Mac, and were written for the
game before the Sprint 54 rebuild. They are kept, not used.
