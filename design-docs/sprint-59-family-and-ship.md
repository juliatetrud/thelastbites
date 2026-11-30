# Sprint 59: the Chapter 3 family renamed, and the ship between ports

Julia's request of 29 Nov 2026, word for word, with one difference: where her message spelt the names the Chapter 3 family had before, this copy says "[old name]". They are not to be written anywhere. Part A is issue #155; Part B is issue #156.

---

The Last Bites only (~/Documents/Projects/the-last-bites). Two changes from Julia, 29 Nov 2026. Do Part A first. Commit after each part, run python3 tools/check.py until it ends WALK OK, push, and log it on a new GitHub issue.

## Part A: make the Chapter 3 family anonymous

The Chapter 3 family is based on real people and must not be identifiable.

1. The cook, [old name], becomes Sam. The other adult becomes Kate. There is no surname: remove "[old name]" (and any leftover "[old name]") everywhere. "The [old name] table", "the [old name] house" and "the [old name] kitchen" become names with no surname, such as "Sam and Kate's table".
2. Rename the kids. Pick ordinary names that share nothing with the real ones (not the same initials or sounds). Mark them DRAFT and list them at the top of design-docs/RULINGS.md for me to approve.
3. Remove the Chapter 3 dedication entirely.
4. Change any other detail that only exists to point at the real family, if there is one (a street number, a workplace, a distinctive nickname). List what you changed and anything you were unsure about. Do not change the story, the dish, the scene order or any other dialogue.
5. Apply it everywhere in the current files: the game, DRAFT_TEXT, comments, design docs, outlines, the galleries, art asset lists, sprint notes, RULINGS.md, PLAYTEST, README and the archived old game in archive/game-v1.
6. Edit open and closed GitHub issue titles and your own issue comments that contain the old names, including #149. Use neutral wording such as "Chapter 3 family renamed".
7. Make tools/check.py fail if "[old name]", "[old name]" or "[old name]" appears in the game or docs.
8. Do not rewrite git history and do not change the repository's visibility. The repo stays public. In your report, say in one line that old commits still contain the names.

## Part B: back to the ship between ports

The game is missing the boat. Between every port, Pip returns to the Mnemosyne before the next chapter begins. The ship is the home base, and it is where Pip and Pätu keep checking in on Henrik.

Before building, report what happens today at the end of each chapter and the start of the next: which chapters already return to the ship, which rooms are used, and where Henrik appears. Then build this so all seven gaps between ports (after Chapters 1 to 7) work the same way:

1. After each port's meal and memory, Pip is back aboard. The player walks the ship, not just a card: at least Cabin 646, a corridor and Henrik's kitchen, reusing the existing ship rooms and art. The sea and light outside change to suit the voyage to the next port.
2. Henrik is in his kitchen each time, and Pip and Pätu check in on him. Each visit has one short scene that moves Henrik's own story forward a step, using only what the story bible and the existing chapters already establish (Erik, the photograph, the birthday, why he can see Pip). Move the existing shipboard Henrik scenes into these visits where they fit, so nothing is said twice. Pätu is present and does something in each one.
3. Henrik's hand-off line for the next port (the port, the cook, what Pip is still missing) happens here, in the kitchen, and no longer as a separate card.
4. Cabin 646 shows progress: the notebook count, the sealed jars on the shelf from Chapter 5 on, and one small change in the room after each port.
5. The player leaves for the next port by a clear action aboard (the gangway or the lower deck), and the chapter card follows.
6. Each ship visit follows the existing rules: at least 3 things to inspect that are new for that visit, no more than four lines before the player acts, silence or the ship theme as the audio sheet says, and no fight.

Rules:
- New lines are tagged DRAFT, kept in DRAFT_TEXT and listed in RULINGS.md. No new story facts, no changes to the ports, cooks, creatures, fights or the ending. Julia's Chapter 1 playscript stays word for word.
- Saving and quitting during a ship visit resumes there. The ?dev test mode gets a beat for each ship visit.
- The headless walk must cross every ship visit and still reach the credits in Normal and Gentle.
- Render each ship visit with tools/shot.js into tools/shots/review-ship/ with one contact sheet.
- No installs. Pip stays the smooth bezier ghost.

## Report

Finish with: the new Chapter 3 names, everything renamed and where; what each of the seven ship visits contains; which existing scenes moved; the new DRAFT lines; and anything you could not do.
