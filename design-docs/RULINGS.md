# Rulings wanted from Julia

Everything in the rebuilt game that the docs did not settle. Each row was written so the build could keep
moving, is tagged `DRAFT` in `game/index.html`, and stays a draft until Julia rules on it.

**How to rule:** write Keep, Change (with the new wording) or Drop against the row's number.
Every DRAFT line of text in the game lives in one table, `DRAFT_TEXT`, near the top of the script, keyed by
the ids used below, so a ruling is a one-line edit.

Sprint 54 (issue #148). Last updated: stage 2 (Chapter 1), 2026-11-28.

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

### C1. Chapter 1, Bergen (stage 2)

All text below is in `DRAFT_TEXT.ch1` in `game/index.html`, under the key shown. Every other line in the chapter is the
playscript's, word for word; `tools/check.py` compares all 110 playscript lines with the game on every run.

**The fight and the powers**

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C1.1 | The mother echo-spider's trick | Every move she makes leaves a line of silk. Three hanging lamps glow cold. Pip floats up, slips into one (↑) and swings it (Space). With two of her lines in reach, the swing knots them. Three knots tangle her and end a phase. A lamp with two lines in reach hums brighter, so the moment can be read without words | The addendum: "pull a pipe or lamp so her silk lines cross and knot" |
| C1.2 | Her three phases | 1: floor charges (tell: rears and taps twice; answer: float over her). 2: ceiling drops (tell: a thread and dust fall on the spot; answer: move). 3: her babies cross the floor while she spits web (tell: she glows; answer: float the babies, step off the line). Gentle mode plays 1 and 2 | Carried from the Sprint 53 slice, with knots replacing the slice's automatic crossing |
| C1.3 | Hovering and hiding are answered | If Pip stays off the floor or inside a lamp for about two seconds she spits a web at him. It throws him out of the lamp, slows him and stops him rising for 2.5 s. It does not hurt | "Possessing is never a safe hiding place" |
| C1.4 | Where the fight is | A new room, the junction: the stair landing between the dark corridor and the kitchen. "Go down." leads to it. She leaves by the vent and looks back once | The slice's arena, made a room of its own |
| C1.5 | Where possession is taught | At the fallen sconce. Pip slips into the live wire and sparks it; that is the wire-shock. The playscript had "Press ↑" there. The one hint line is the third line of that moment: `possessHint` | "Teach possession in Ch1 before the spider fight… one DRAFT hint line" |
| C1.6 | The dark is a gate | Until the lights are on, Pip cannot go further than the fallen sconce. He says the playscript's own line again: "It’s so dark down here. Maybe I can fix the lights." | Without it a player could reach the fight with the low float and be unable to reach a lamp |
| C1.7 | Her two lines | Arriving: `motherIntro` "The mother of all the little spiders looks Pip over, and wiggles. She wants to play." After: `motherAfter` "She wasn’t trying to eat me. She was playing. I think I won." | New fight, new lines |

**Julia's lines: what was and was not touched**

| # | What | Built as | Why it needed a ruling |
|---|---|---|---|
| C1.8 | One word changed | Henrik: "The ship docks in **Käsmu** next. Estonia." The playscript says Tallinn | The spec: the port is Käsmu. This is the only playscript line with a changed word |
| C1.9 | A typo kept | "Calling J Henriksen. **You** cart is blocking the stairs." | Verbatim rule. Say "Your" and it is a one-word edit |
| C1.10 | A line kept | "No one can see me." after the janitor | It is in the playscript; the old game had dropped it |
| C1.11 | A line not built | "Henrik stands quietly on the deck. He looks out at the water." | The chapter ends on the line before it ("And so the mission begins."), as the playscript's own finale does. Say if you want a moment of free time on the deck after the notebook |
| C1.12 | The four-line cap against the long scenes | No line reworded or reordered. The grandparents' five lines are two as Pip comes in and three as he steps toward them. The kitchen (33 lines) plays in runs of four or fewer, each ended by a key the game asks for: **→ turn around** (after the yelp), **↓ let the food down**, **↓ take a bite** three times. After the plate is empty, Henrik's talk and the Nøkken story come a run at a time, each on ↑ at Henrik | "No more than 4 lines of text before the player moves or chooses" and "follow the playscript verbatim" pull against each other. Hints: `hintTurn`, `hintSetDown`, `hintBite` |
| C1.13 | The stairwell | Kept as written ("Go down." / "Not yet."). Walking off the corridor's right edge also goes down | Continuous map |
| C1.14 | The observation deck is not one-way | Pip can walk back down to the kitchen. The playscript calls the deck a terminal room | "No hard dead ends" |

**New lines**

| # | Key | Text | Why |
|---|---|---|---|
| C1.15 | `henrikRule` | Henrik: "Then listen, because there is a rule. Taste the world properly, and stand up to what stands between you and each cook, and the door will open." Pip: "What door?" Henrik: "The one the dead go through. This plate was the first. There are seven more, in seven ports." | "State the goal clearly in Ch1 (Henrik)". The rule is A1's wording |
| C1.16 | `henrikCause` | Pip: "Henrik. What happened to me?" Henrik: "Your heart stopped in your sleep. Nobody knew it was weak. Nobody did this to you." Narration: "Pip puts a hand where his heart used to go. It is very quiet in there." Henrik: "There is a Bamsemums on the counter. Take it. Then come back to me. I have a story for you." | Cause of death, said once (A2). The last line points at the treat the playscript makes the Nøkken story wait for |
| C1.17 | `parentsPhoto` | "A smaller photograph, older, the colours gone soft. A man and a woman at a kitchen table, laughing at whoever is holding the camera." Pip: "Mama and Tata. I was three. I remember the table better than their faces." "Babcia takes it everywhere." | First of the two seeds for Pip's parents. "Mama and Tata" and "I was three" are my choices (the bible says 3 to 4) |
| C1.18 | Gate lines, in Pip's voice | `gateStairs` "Not down there. Not yet. Something up here is wrong, and I want to know what." · `gateCabinDoor` "Cabin 646. That’s my door. Babcia has the key." · `gateCabinLeave` "Not yet. Something in here is waiting for me to look at it." · `gateKitchenEarly` "I’m not walking away from that plate." · `gateGangway` "That is the way off the ship. It isn’t my way. I tried, and my feet just stop." · `gateJunction` "She is not going to just let me past." | "Blocked exits always say why in Pip's voice" |
| C1.19 | New things to look at | Corridor: `corrNotice`, `corrCrates`, `corrValve`. Junction: `junctionWeb`, `junctionDrain`, `junctionVent`, `junctionVentAfter`. Cabin 646: `shelfEmpty`, `shelfJars` (the jar shelf). Kitchen: `kStove`, `kDill`, `kChalk`, `kFreezer`, `kFreezerAfter`. Deck: `deckTelescope`, `deckRing` | "≥3 inspectables per room… where the narrator's humour lives". Read them in `DRAFT_TEXT.ch1`; each is one or two lines |
| C1.20 | Card and notebook | Card: "I · BERGEN · cabin 646" (`cardSub`), with no Henrik hand-off line, because he has not met Pip yet. Notebook: `dish` "Lefse and gravlaks"; `memory` "A grandfather curing salmon in a sunlit cottage. Years later, the same hands teaching a boy to roll lefse." | The plan asks for a hand-off on every card; Chapter 1 cannot have one |

**Staging choices**

| # | What | Built as | Why |
|---|---|---|---|
| C1.21 | The cold open | The title's picture of the ship at sea, held for about four seconds, then the hallway. The old departure cinematic was not carried over | It was 455 lines for a wordless beat. Say if you want it back |
| C1.22 | The cinnamon bun | It sits on the janitor's cart, as its note says, and drops to the floor when he wheels the cart away | The old note: "someone forgot it on the cart" |
| C1.23 | Babcia on the bed | The gallery's Babcia, drawn a little higher with the bed's near side over her, so she reads as sitting. No new figure | The gallery has no seated Babcia |
| C1.24 | Henrik on his stool | The old game's seated Henrik (`drawHenrikSitting`), which the cinematics also use. Standing, he is the gallery's Henrik | The gallery has no seated Henrik |
| C1.25 | The cinematic pictures | The old game's eight Chapter 1 cinematic drawings are carried over unchanged and held over the room. They show the old kitchen, not the new one | "Port… cinematics". Repainting them is a later pass if you want it |

