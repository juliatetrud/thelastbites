# Sprint 58: a test mode so Julia can skip through the game

Julia's request of 29 Nov 2026, word for word. Issue #153.

---

The Last Bites: a test mode so Julia can skip through the game.

Turn it on with ?dev in the URL (it must combine with ?horn). Without
?dev, none of this exists for players. That includes no on-screen
hint, and no changes to saves made in normal play. It ships live,
and check.py's debug-switch check must allow it only behind ?dev.

Controls (dev mode only; none may collide with movement, Space, Up,
Down or any key the game already uses):
- ] next beat, [ previous beat. A beat is each room entry, scene,
  cinematic, memory, fight start, fight phase, meal and chapter end,
  in story order.
- ` (backtick) opens a scrollable list of every beat, grouped by
  chapter. Arrows to pick, Enter to jump, ` again to close.
- N skips the current dialogue or cinematic to its end, as if it had
  played.
- K wins the current fight on the spot, with the normal ending and
  meal following. J jumps to the next phase.
- A small corner label shows the current beat id and chapter.
- On touch screens, a small "DEV" button opens the same list and
  offers next, previous, skip and win.

Jumping must leave the game in the same state as playing there
normally: G.done, flags, pocket items such as the radio, jars,
possession unlocks, the chant, and music. Build every beat's state
from the walk bot's own route (tools/walk-driver.js) rather than
hand-written flags, so it stays correct as the game changes. Dev
jumps write to a separate save key so Julia's real save is untouched.

Add a check to check.py: jump to every beat headlessly and confirm
each one loads without errors and with the right room.

Rules
- No installs.
- No story or gameplay changes.
- python3 tools/check.py must end WALK OK.
- Commit, push to main, log on a new GitHub issue, and add the
  controls to PLAYTEST.md and README.md.

Finish with a short report: the link, the controls, the number of
beats, and anything you couldn't do.
