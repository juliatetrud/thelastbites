# Rulings wanted from Julia

Everything in the rebuilt game that the docs did not settle. Each row was written so the build could keep
moving, is tagged `DRAFT` in `game/index.html`, and stays a draft until Julia rules on it.

**How to rule:** write Keep, Change (with the new wording) or Drop against the row's number.
Every DRAFT line of text in the game lives in one table, `DRAFT_TEXT`, near the top of the script, keyed by
the ids used below, so a ruling is a one-line edit.

Sprint 54 (issue #148). Last updated: stage 0, 2026-11-28.

## A. Whole game

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| A1 | Henrik's rule | "Taste the world properly, and stand up to what stands between you and each cook, and the door will open." | The spec's wording, marked DRAFT there |
| A2 | Cause of death, said once in Ch1 | Henrik: "Your heart stopped in your sleep. Nobody knew it was weak. Nobody did this to you." | The bible has the heart condition; no line existed |
| A3 | The Shadow's "murdered" line (old game line 23318) | Replaced; the new line is written in stage 9 and listed under Chapter 8 | It contradicted the bible |
| A4 | Henrik's dates | Henrietta and Erik drowned 31 years ago, in July. Erik was 11. Henrik went to sea the next spring and has cooked on ships for 30 years. Erik's birthday falls in Chapter 7 | The old game said "eleven years", "decades", "last birthday" and "when he was seven" in different places |
| A5 | Possession controls | ↑ slips into a cool-glowing prop in reach, Space does its trick, ↓ slips out. On a phone: ▲, the round button, ▼ | The addendum names the power, not the keys |
| A6 | Thrown out of an object | When a possessed prop is hit, Pip is thrown out and cannot possess again for one second. He takes no damage | "His ghost form is safe but the object can be hit, which throws him out" |
| A7 | One hint line for possession | "Some things on this ship glow cold. Pip could fit inside one. (Up.)" | The addendum allows one DRAFT hint line |
| A8 | Hits and strength | A hit takes 25 of 100. One second of flicker after a hit. Every fight attempt starts at full strength | Carried from the Sprint 53 slice |
| A9 | Gentle mode | In the pause menu. Drops the last phase of each fight and makes every tell half as long again. In Ch5–7 the possession and seal still happen | The spec's rule; the Ch5–7 detail is mine |
| A10 | Dark rooms | 65% dark with a 72 px aura (the game's Sprint 50 setting), not the slice's 80% and 55 px | No slice notes were on record; the doc rule is "never frustrating-dark" |
| A11 | Seal containers | Ch5 Johannes's chutney jar. Ch6 Tirta's sambal jar. Ch7 Joana's dendê oil bottle | "A container from that chapter's kitchen (Claude Code chooses; DRAFT)" |
| A12 | Recipe links | The old game's eight placeholder addresses, unchanged | `recipes.md` says no real address was ever on record. **Needs Julia's eight real URLs** |
| A13 | Notebook count on chapter cards | "Notebook · N of 8", counting meals eaten so far | The plan asks for the count; the wording is mine |

## B. Not done, and why

| # | What | Why |
|---|---|---|
| B1 | Five music licence PDFs in `game/assets/Licenses/` were **not committed** | The repo is public and the live site is served from it, so committing would publish them. They are still on disk, and now git-ignored. Say "commit the licences" if you want them in the repo anyway |
| B2 | `build.js` and the two Node tools are untouched and will not run against the new game | Node is not installed, and the new game has no art-source markers. Decide later whether to retire them |

## C. By chapter

Rows are added as each chapter lands (stages 2 to 9): every invented trick, fight beat, line and inspect text.
