# Sprint 60: snacks make Pip stronger, and special moves

Julia's request of 29 Nov 2026, word for word. Issue #157.

---

The Last Bites only (~/Documents/Projects/the-last-bites). New mechanic from Julia, 29 Nov 2026: eating snacks makes Pip stronger in that chapter's fight. Commit after each part, run python3 tools/check.py until it ends WALK OK, push, and log it on a new GitHub issue.

Before changing anything, report: how many snacks (treats) each chapter has and where, what eating one does today, what the stomach meter does today, every key and touch button the game already uses, and the current difficulty table.

## Part A: snacks give Pip a longer life

1. Each snack Pip eats in a chapter lets him take more hits in that chapter's fight. Julia wants this to matter more as the bosses get harder: in the early chapters a snack adds a little, in Chapters 5 to 7 a full set of snacks is a real advantage.
2. Power is per chapter. Snacks from one port do not carry into the next.
3. Every fight must still be winnable with no snacks at all, on Normal and on Gentle. Snacks make a fight more forgiving. They are never required.
4. Put the numbers in the existing difficulty table, one place in the code: base hits per chapter and hits added per snack. Keep the feel Julia approved today: she can beat the bosses now and likes them. Do not make the fights harder to make room for this.
5. Show it. The existing stomach meter should make it obvious, when Pip eats, that he got stronger, and in a fight, how much life he has. No new on-screen text beyond one DRAFT line the first time he eats a snack.

## Part B: special moves powered by snacks

1. Snacks also fill a small power meter. In a fight Pip spends it on special moves, each on its own key with a matching touch button.
2. Choose keys that are free. Check first: A and D move Pip, and F was removed as a key earlier, so F may be free. Do not reuse a key that already does something. Tell me which keys you chose.
3. The moves must fit the rule that Pip never punches, shoots or hurts anything directly. Design two or three, for example:
   - a ghost dash that passes through an attack,
   - a charged possession that makes an object's trick stun for longer,
   - a ghostly push that shoves a prop or deflects something thrown.
4. Introduce them gradually: the Chapter 1 spider fight stays exactly as it is, with no special move needed or taught. One move arrives early, the others in later chapters. Teach each with one DRAFT hint line the first time it is available, using the existing hint system.
5. Each move has a clear wind-up, sound and visual, and a cost shown on the meter. With an empty meter the key does nothing harmful: a small "not enough" cue.
6. No move may skip a phase, make Pip untouchable for long, or let the player win without doing the fight's own trick.

## Rules

- No changes to story, creatures, fight outcomes, the ending or existing dialogue. Julia's Chapter 1 playscript stays word for word. Pip stays the smooth bezier ghost.
- All new text is tagged DRAFT, kept in DRAFT_TEXT and listed in RULINGS.md, along with the move designs, the keys and the numbers, so Julia can rule on them. This closes the open question in RULINGS.md about extra fight controls: point it here.
- The headless walk bot must win every fight twice in Normal and Gentle: once with no snacks and no special moves, and once using them.
- Add the snack count and power meter to the ?dev test mode so Julia can set them before jumping to a fight.
- Update 02-game-design.md, PLAYTEST and AUDIO-CUES.md for the new sounds. No new audio files: use the existing synthesised effects.
- No installs.

## Report

Finish with: the table of hits per chapter with zero snacks and with all snacks; each special move, its key, its cost and the chapter it arrives in; the new DRAFT lines; and anything you could not do.
