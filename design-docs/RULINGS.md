# Rulings wanted from Julia

Last updated 30 Nov 2026 (Julia's eleven rulings of 29 Nov on the script audit, rows R1 to R11; the script rewrite, section H). Sprint 54 (issues #148, #149), Sprint 55 (issue #150), Sprint 56 (issue #151), Sprint 57 (issue #152), Sprint 58 (issue #153), the Chapter 3 family renamed (issue #155), the ship between ports (issue #156), and snacks and special moves (issue #157).

**What this file is.** Everything in the rebuilt game that the spec and the older docs did not settle. I wrote each one so the build could keep moving. None of them is decided. They are yours.

**How to answer.** By number: "keep", or what you want instead. One word is enough. Anything you leave unanswered stays as it is and stays marked DRAFT.

**Where the detail is.** Each question names its rows (A1, C7.2 and so on) in the tables further down, which quote the exact words. Every new line of text sits in one table in the game, `DRAFT_TEXT`, near the top of `game/index.html`, so most answers are a one-line edit.

## Still open: 35 questions, most important first

**Two lists are still to come.** Julia's "lines I love" and "lines that sound wrong" were not ready on 29 Nov 2026, and she said to go ahead without them. **When they arrive, the voice skill must be updated first** (`.claude/skills/last-bites-voice/examples.md` has a heading waiting for each, and section 3 of `SKILL.md` is rebuilt from the second), and the rewritten lines are then read against them.

### Newest of all: where the rulings of 29 Nov left me a choice

**40. Where Babcia and Dziadek are when Pip finds them** (your ruling R8; rows H9 and H10)
- **Now:** they still live in 2B, and the kitchen shows it: her geraniums, the radio, the dill, his slippers. They are out when Pip comes home. When he goes to find them they are two blocks away **in the laundromat on the corner**, at the folding table, waiting for a dryer, with the television on. He gives the memory there. Then they fold the washing. The game's last picture is the two of them coming up to 2B with the laundry bag, and Babcia putting a pot of water on.
- **Why the laundromat:** the old script already had "the laundromat on the corner" on Pip's street, a television nobody watches, and the two of them "sitting like this for a while". It is a place people go and come home from, which is what your ruling asks to be shown. Pip knows where to look because the laundry bag is not on its hook by the door of 2B. At the very end Dziadek hangs it back there.
- **What I had to drop:** the second apartment, and its line about the pot of water they had not boiled. At the very end, in 2B, Dziadek gets the big pot down.
- **What moved:** the dill jars, the radio and the photograph of Pip at eight were things to look at in the second apartment. They are in 2B now. The laundromat has six new ones (H9).
- **Suggested:** look at the last two minutes of Chapter 8 with `?dev` and say whether the laundromat is right.
- **If you choose differently:** name the place. The room is one block of drawing and about a dozen lines.

### Newest: snacks and moves, the ship between ports, Chapter 3's names, Sprint 57

**39. Snacks and special moves: the numbers, the keys and the moves** (Sprint 60, issue #157; rows G1 to G10). **This closes question 33.** *The snack problem below is ruled (R10): one snack in each of Chapters 5, 6 and 7 moved to the lower deck, so two of three now come before the fight. The numbers, keys and moves are still open.*
- **Now, snacks:** each snack eaten in a chapter adds hits in that chapter's fight: one hit in Chapters 1 to 4 and 8, two in Chapters 5 to 7. Base hits are as you approved them. Another port's snacks do not count. With no snacks every fight is exactly as it was.
- **The problem:** in Chapters 5, 6 and 7 only **one** of the three snacks can be eaten before the fight. The other two are ashore, past it. So a full set cannot help there today. I did not move any snack: their notebook notes say where they were found ("from Tirta's table", "dropped on the forest path").

  | Ch | No snacks | With the snacks that come before the fight | If all of them did |
  |---|---|---|---|
  | 1 | 8 | 10 (2 of 4) | 12 |
  | 2 | 7 | 9 (2 of 3) | 10 |
  | 3 | 6 | 8 (2 of 3) | 9 |
  | 4 | 6 | 8 (2 of 3) | 9 |
  | 5 | 5 | 9 (2 of 3) *was 7 (1 of 3) before ruling R10* | 11 |
  | 6 | 5 | 9 (2 of 3) *was 7* | 11 |
  | 7 | 4 | 8 (2 of 3) *was 6* | 10 |
  | 8 | 7 | 9 (2 of 3) | 10 |
- **Now, the moves.** Each snack eaten in a chapter is also one cold light of power in that chapter's fight, full again at every attempt. Each move costs one.

  | Move | Key | Touch button | Arrives | What it does |
  |---|---|---|---|---|
  | The slip | E | ≫ | Chapter 2 | Pip darts a short way the way he is facing, straight through anything. Nothing can hit him for 0.4 s |
  | The held trick | Q, from inside a thing | ✦ | Chapter 4 | The thing does its trick. If a mark is earned in the next 3 s, the creature is held still for 2 s |
  | The cold push | R | ◌ | Chapter 6 | A shove of cold air knocks aside what is thrown: the Pocong's ring of smoke, the Boitatá's flame along the planks, the Shadow's lash. A dark memory is only pushed back, and still has to be answered |
- **Where I chose:** E, Q and R, because they sit beside the movement keys and none was in use (F is still refused by the checker as the old "F = fight" key) · the slip arriving in Chapter 2 and not 3 · one light per move · no move in Chapter 1 · the hold lasting 2 s.
- **Suggested:** say whether to move the two ashore snacks of Chapters 5, 6 and 7 onto those chapters' lower decks. That is what makes a full set matter there. Then play a fight from Chapter 4 on with `?dev`, where the list sets snacks and power.
- **If you choose differently:** hits per snack are one number per row of `const DIFF`; each move's key, first chapter, cost and timing are one row of `const MOVES`.

**38. The ship between ports: where I had to choose** (Sprint 59, issue #156; rows F1 to F13)
- **Now:** after each of Chapters 1 to 7 Pip is back in Cabin 646, walks the passage to Henrik's kitchen, hears the hand-off there, and leaves by the stairs. The card that follows is silent.
  - **Pätu is not in the first visit.** She joins at the end of Chapter 2. Putting her aboard after Bergen would change the story.
  - **Henrik's three new scenes** (after Chapters 1, 2 and 3) add no facts. He has put out a second stool and did not count on Pip coming back; a thing ought to go back where it is loved; and he asks whether the family in Southampton know their father is there. The third is meant to point at Erik without naming him.
  - **Chapters 4 to 7 keep their kitchen scenes word for word.** The hand-off is added after them, after a night passes.
  - **The kitchen is along the passage from the cabin, and the stairs are at the other end.** In Chapter 1 the kitchen was beyond those stairs. I put the way off the ship at the stairs because the art shows them.
  - **The keepsakes in the cabin** are my choice of one object per port (F11).
  - **Every chapter card now moves on by itself after four seconds**, as the first one did.
- **Suggested:** walk the visits after Chapters 1, 2 and 3 with `?dev` (the list has a room called `s1_cabin`, `s2_cabin` and so on), and say what to change in Henrik's three scenes.
- **If you choose differently:** every line is one entry in `DRAFT_TEXT.ship`. Moving the kitchen or the stairs is two lines.

**37. ~~Chapter 3: the children's new names, and details I was unsure about~~. Ruled 29 Nov 2026 (R7): the five names are approved, and every detail listed below stays.** What follows is the question as it stood. (Issue #155; C3.1, C3.20)
- **Now:** the cook is Sam and the other adult is Kate, as you said. There is no surname and no dedication. The five children needed names. I chose ordinary ones that share no initial and no sound with the names they had:
  - the eldest son (the book, the fishing trip, the fish on the wall): **Hugh**
  - the son who half-hears his father at the stove: **Owen**
  - the daughter who narrates her own meal: **Nell**
  - the two youngest, who are never named aloud in the game: **Finn** and **Will**
- **Where they are:** in the game, three DRAFT lines (`DRAFT_TEXT.ch3.kid1`, `kid2`, `kid3`); every line that names a child reads them. The brass plate under the fish painting (`k3Fish`) repeats the eldest's name in capitals. Finn and Will are only in the docs and the galleries.
- **Also changed, because it pointed at the real family:** a hoodie in the docs and the galleries carried the name of a real workplace. It is now a plain hoodie. The game never showed the name.
- **Left alone, because each is story or dialogue. Say which to change:**
  - Sam is Scottish. Edie calls him "that bloody Scotsman", he jokes about "a Scottish stew", and the older docs call the chapter "A Scotsman's Red Curry".
  - His friends, by first name: Mike (who overcooks steak), Jesse (the American who climbed a mountain with him), and Michel, who arrives with dessert, with his wife. An older outline calls these cameos.
  - He comes home on Tuesdays.
  - His build, in the older docs: very tall, a beer belly, brown hair.
  - The street: Bevois Valley (Bevois Street in the older docs), a real place in Southampton. No house number is given anywhere.
  - Edie, the wine-shop ghost; the photograph of seven people on a mountain; the fishing.
- **Suggested:** approve or replace the five names, then tell me which of the details above point at the family.
- **If you choose differently:** a child's name is one line in `DRAFT_TEXT` and a find-and-replace in the docs and galleries. Each of the other details is a line or two.

**36. Sprint 57: the fights made fair. Where your rules left me a choice** (D20 to D25; the hint lines are the last row of each chapter's section: C1.34, C2.20, C3.19, C4.19, C5.20, C6.20, C7.20, C8.28)
- **Now:** your five rules are built (D20). These are the places I had to choose:
  - **The table between Chapter 1 and Chapter 7.** You gave Chapter 1 (8 hits, tells of 0.9 s, a quarter slower), Chapter 7 (as the spider was) and the Shadow (near Chapter 2). I filled in the rest in even steps: hits 8, 7, 6, 6, 5, 5, 4; shortest tell 0.9, 0.85, 0.75, 0.7, 0.65, 0.55, 0.5 s; speed 75%, 80%, 85%, 90%, 90%, 95%, 100%. The Shadow has Chapter 2's row.
  - **What "attack speed" slows.** The creature's whole clock while it is fighting: how fast it and the things it throws move, the gap before its next attack, and how long it stays stunned or still. So a slower creature also leaves longer openings. Its entrance and its exit are not slowed.
  - **Where a hint line shows.** In the text box, like narration, and the fight waits while it is read. A phone hides the line of words under the picture, so that line could not carry it.
  - **What pulses after ten seconds without progress.** The lantern, hearth, pan, buoy, barrel, stick, candle, chime or bucket the phase is won with. For the spider it is only a lamp that has two lines by it, and for the Mamlambo only the cover over the eye while the eye is there, because pulsing one that would not work would mislead. For the Shadow it is the dark memory itself; its two riddle phases have nothing to pulse.
  - **The offer.** Pip thinks: "That’s twice. I could do this the gentle way. Nobody is keeping count." The answers are "Yes, gently. (Gentle mode: longer warnings, and the last round of each fight is left out.)" and "No. Again, as it is."
  - **Saying yes in the last phase.** Gentle leaves the last phase out, so the creature gives up there and the fight ends as it normally does. Switching Gentle on from the pause menu in the last phase still does not end it; that is as it was.
  - **A reload in a fight** now comes back at the start of the phase you had reached, not the start of the fight.
- **Suggested:** play the spider again on Normal, then say which numbers to move. Each is one number on one line of `const DIFF` in `game/index.html`.
- **If you choose differently:** any hint line is one line in `DRAFT_TEXT`. The pulse, the offer and the checkpoint are each a few lines in the fight engine.

**33. ~~More to do in the later fights~~. Closed by Sprint 60: see question 39.** Two of the three options below were built (the slip, and the held trick in a simpler form), and the cold push became a third move. What follows is the question as it stood.
- **Since then:** you played Chapter 1 on Normal and lost repeatedly. Sprint 57 made every fight fairer (question 36). The "Now" below was written before that; the three options still stand.
- **Now:** in every fight Pip has the same five things: move, float (hold Space), slip into a thing that glows cold (↑), do its trick (Space), slip out (↓). Chapters 5 to 7 add the chant's arrows at the end. You said the Chapter 1 spider fight is right as it is, and that later fights should give him more.
- **Three options.** Each keeps the rule that Pip never hurts anything directly: every opening still comes from an object, a memory or the seal. They can be taken singly or stacked, one new thing every couple of chapters.
  - **A. The slip (a phase-through dodge).** A quick double press of ← or → (on a phone: a double tap on ◀ or ▶) sends Pip a short way sideways, and for a third of a second nothing can touch him: he passes straight through the creature or its attack. Then a second and a half before he can do it again. It makes him a ghost in the fight and not just a boy who floats. *Would start in Chapter 3,* where the Black Shuck's pounce and charge are made for it; the Chapter 2 fight stays as built.
  - **B. The cold push.** Space, when Pip is not inside anything, sends a small shove of cold air ahead of him, using the knock-back the game already has (the "boop" the little spiders give Pip). It nudges loose things without slipping into them: a barrel rolls a step, a bucket swings, a crate slides, a lamp starts to sway. It can make a creature take one step back; it never harms it and never counts as an opening by itself. It lets him set one thing up and then slip into another. *Would start in Chapter 5,* with the sliding crates in the Mamlambo's hold.
  - **C. The held trick (a charged possession).** Inside a thing, holding Space winds the trick up before letting go: a wider swing, a longer ring, a bigger splash. A held trick reaches further or lasts longer, but the thing glows brighter while he holds, and the creature turns toward it. *Would start in Chapter 6 or 7,* with the chimes and the buckets, where reach and timing already matter.
- **Suggested:** A first, from Chapter 3, because it gives him something to do in the moments he now only waits or floats; then judge B and C after playing a fight with A in it. This is a suggestion only.
- **If you choose differently:** whichever you pick, the creature, the phases and the way each fight ends stay as they are, and Chapter 1 is not touched. Each option means re-timing the tells of the fights it reaches, in both Normal and Gentle, a new hint line (DRAFT) and, for A, deciding what the phone gesture is. Taking none leaves the fights as built.


**34. Sprint 55 in every chapter: more to look at, toys, and the cinematics played in the rooms** (C1.27–C1.33 and the "Sprint 55" table at the end of each chapter's section: C2.17–19, C3.16–18, C4.16–18, C5.15–19, C6.17–19, C7.16–19, C8.23–27)
- **Now:** each room has at least five things to look at and two things to slip into for fun; the cinematics are staged in the rooms themselves with a close camera, and memories are places built like rooms. All new words are DRAFT.
- **Suggested:** look at the contact sheets first (`tools/shots/review-ch1/contact-sheet.png`, then each later chapter's), then play Chapter 1 and say what to keep.
- **If you choose differently:** any line, toy or close view can be changed or taken out on its own. The older separate pictures are still in the file if you want one back.
- **Four places where I had to choose, and you may want the other way:** the storage room's toys are there before the Mamlambo, not after (C5.17) · younger Henrik has a full face at Erik's birthday, the only new one (C7.19) · Pip's kitchen has toys only before the Shadow, and Babcia's only until the gift (C8.24) · small wordless things in the Greenpoint rooms that imply a little (C8.25).

**35. The music map: six places your table did not cover, where I chose** (Sprint 56; D16 to D19, and `AUDIO-CUES.md`: the Music section at its top, and section 3)
- **Now:** the map is wired as you wrote it. Where it was silent, this is what I did:
  - **Which rooms are `dark`.** The dark corridor and the stair landing under it (the spider's room); the hold and its storage room in Chapter 5; Pip's kitchen before the Shadow. The lower decks of Chapters 2, 3, 6 and 7 play `main`, although three of them are as dim as the hold.
  - **Greenpoint.** The street and the hallway play `ashore`.
  - **Henrik's kitchen in Chapter 1** plays `chefs` from the moment Pip walks in (it used to wait for the meal), and `main` once Henrik has told his story.
  - **Five silences are kept:** every chapter card; Henrik's kitchen after his story, until Pip leaves; the Chapter 7 galley (Erik's birthday); Pip's kitchen between the Shadow and the cooking; Babcia's kitchen until the epilogue. *(Since 30 Nov 2026 that room is the laundromat, which is silent, and the ending piece plays on in 2B when they come home.)*
  - **The credits** let the ending piece finish; they do not start the theme over it.
  - **The cold open** holds on the ship about three seconds longer than it did, so the first blast has room. The second blast finishes after the cut, over Pip appearing, and the theme comes in once he is there.
- **Suggested:** play Chapter 1 and one port with the sound on, then say which of these to change.
- **If you choose differently:** each one is a single word on a single line (`music:` on a room, or one `setMusic` line). **Ruled (Sprint 57):** `title.mp3` is back on the title, in its own slot (D25).

### First: two things only you can supply or settle

**1. The eight recipe links** (A12, C8.18)
- **Now:** every recipe link in the credits and the notebook is a placeholder that opens `https://REPLACE-WITH-RECIPE-SITE-HOME/…`, which is not a real page.
- **Suggested:** send me nine addresses in a message (the recipe site's home page and the eight recipe pages) and I put them in both places and run the check. Or edit them yourself: `game/index.html` line 3396 (the home page) and lines 3400 to 3407 (one per dish, in chapter order), and the same nine in the table in `recipes.md`, lines 25 to 33.
- **If you choose differently:** if the recipe pages are not ready, give me only the home page and every link lands there until they are. If nothing changes, the links stay dead.

**2. ~~Five chairs or six at the pierogi table~~. Ruled 29 Nov 2026 (R3): five.** What follows is the question as it stood. (C8.4, E3)
- **Now:** the game says "All five chairs filled" in three places (`tableChairs`, `giftGather`, `babciaTable`: `game/index.html` lines 1168, 1174, 1175) and names five people: Babcia, Dziadek, Pip's mother, Pip's father, and small Pip in the high chair. The old game said six and named the same five. The older docs all say six; one of them says the sixth is "one empty for Erik".
- **Suggested:** five, because it matches the five people named. That is the spec's own rule for this slip.
- **If you choose differently:** for six, I put "six" back in those three lines and you tell me what the sixth chair is, since six "filled" by five people is the slip the spec asked me to fix. If five stays, say so and I bring the eleven doc lines in E3 into line.

### Story choices I made that are yours to make

**3. ~~The jar shelf in Cabin 646 cannot be visited after Chapter 1~~ (E12). Settled by Sprint 59:** Pip is in Cabin 646 after every port now, so the jars are seen on their shelf from Chapter 5 on. What follows is the question as it stood.
- **Now:** the three sealed containers are drawn on the shelf in Cabin 646, and the notebook lists them under "On the shelf in Cabin 646". But the cabin is only on Chapter 1's map. From Chapter 2 on, every chapter starts on a lower deck or ashore, so in play the jars are only ever seen on Henrik's counter and in the notebook. My stage 10 report said the jars "sit on the Cabin 646 shelf" without saying this; that was incomplete.
- **Suggested:** add a way into Cabin 646 from the lower deck at the start of Chapters 6 and 7, so the player can stand in front of the shelf. It is a change to the game, so it is listed here and not done.
- **If you choose differently:** left as it is, the shelf is something the notebook mentions and Henrik talks about, and the player never sees it. Or the notebook's heading changes so it no longer promises a shelf.

**4. Why Henrik can see the dead** (C7.1)
- **Now:** in Chapter 7 he says he looked for Henrietta and Erik so long and so hard after they drowned that "something in me stayed open", and he has seen every ghost since except his own. I invented this; the spec only asked that he answer the question there.
- **Suggested:** keep.
- **If you choose differently:** give me the reason you want and I rewrite those four lines (`henrikAnswer`). If you would rather it stay a mystery, the spec's request for an answer goes unmet.

**5. The Pocong is sealed in Chapter 6 and let out in Chapter 8** (C6.1, C6.6, C8.14)
- **Now:** after his knots are cut he goes into Henrik's pickle jar "the way a tired man lies down", and the jar glows. In Chapter 8, once Pip is whole, Pip opens the jar in his own kitchen, finishes three unfinished things for him, and he walks out through the window. In the old game he was freed at once in Chapter 6 and walked away.
- **Suggested:** keep. It is what the spec asks for.
- **If you choose differently:** freeing him in Chapter 6 means no seal in that chapter, no glowing jar on the shelf, no release scene in Chapter 8, and two of Henrik's hand-off lines rewritten.

**6. The three-doors sincerity test in Chapter 2 is cut** (C2.5, C2.4, E4)
- **Now:** the Haldjas fight in Leida's yard is her test of Pip. After the meal the chapter goes straight to Pätu's promise and the offering at the stone.
- **Suggested:** keep it cut. A second test after the fight, made of three long choices, slowed the chapter.
- **If you choose differently:** the old text is in the archive and can go back in after the meal, as it was.

**7. Chapter 7 no longer gives away the ending** (C7.2)
- **Now:** five lines of Joana's and Beatriz's are cut or shortened, all the ones that say "give the warmth". What is left says only that the dark is not his enemy and that he must not push it away. No new words were written.
- **Suggested:** keep the cuts.
- **If you choose differently:** name any of the five (they are quoted in C7.2) and it goes back as it was.

**8. The Chapter 7 card still calls the Boitatá a guardian** (C7.7)
- **Now:** the card reads "VII · ALTER DO CHÃO · the fire that guards the forest", and the old line "He has been hunting arsonists for centuries" is kept. The spec makes him evil.
- **Suggested:** change the subtitle. I would need your words for it, or say "drop it" and the card shows the place alone.
- **If you choose differently:** kept as it is, the card promises a guardian and the chapter delivers something that only knows how to burn. That may be a contradiction, or a deliberate wrong-footing; it is your call.

**9. Henrik's rule, and how Pip died** (A1, A2, C1.15, C1.16)
- **Now:** in Chapter 1 Henrik says: "Taste the world properly, and stand up to what stands between you and each cook, and the door will open." And, asked what happened: "Your heart stopped in your sleep. Nobody knew it was weak. Nobody did this to you."
- **Suggested:** keep both, and change any wording you like.
- **If you choose differently:** each is one entry in `DRAFT_TEXT` (`henrikRule`, `henrikCause`).

**10. Pip's parents, mentioned twice before the end** (C1.17, C5.8)
- **Now:** in the grandparents' cabin there is a second photograph ("Mama and Tata. I was three."). In Chapter 5 Pip says he cannot hear his parents' voices, and Henrik answers that one day they will find the dish that remembers them.
- **Suggested:** keep. "Mama and Tata" and "three" are my choices (the story bible says 3 to 4).
- **If you choose differently:** tell me what Pip calls them and how old he was. Two short passages change.

**11. ~~Whose parents are Babcia and Dziadek?~~ Ruled 29 Nov 2026 (R4): Pip's mother's.** What follows is the question as it stood. (E11)
- **Now:** in Babcia's memory of the table the game keeps the old game's line "Her son alive, across from her", so they are Pip's father's parents. The older character sheet at the repo root says Babcia is "Pip's mother's mother" and Dziadek "Pip's mother's father".
- **Suggested:** go with the game's line, which is the older of the two, and let me correct the two sheet lines.
- **If you choose differently:** if they are his mother's parents, one word changes in the game ("son" to "daughter").

**12. Henrik's dates** (A4, C4.1, C6.11, C7.9)
- **Now:** Henrietta and Erik drowned together 31 years ago, in July. Erik was 11. Henrik went to sea the next spring and has cooked on ships for 30 years. Two of his Chapter 4 lines changed to fit: "thirty-one years now" (was "eleven") and "I had a—" (was "we had a—").
- **Suggested:** keep. The old game gave four different counts.
- **If you choose differently:** give me the numbers; five lines carry them.

**13. Henrik teaches the chant** (C4.9)
- **Now:** at the end of Chapter 4, after the Karakoncolos froze Pätu, Henrik sets a jam jar on the counter and teaches Pip the four words; the player tries the chant once on the jar. About ten new lines, all mine.
- **Suggested:** keep, and reword freely.
- **If you choose differently:** the spec fixes the place (the midpoint) but not the words; any of them can change.

**14. The pan, and where the three containers come from** (C2.1, A11, C5.5)
- **Now:** Henrik borrowed Leida's pan nine winters ago, which is why it is on the ship and why he sends Pip ashore with it. All three seal containers are Henrik's: the jam jar, the pickle jar, the oil bottle with the cork.
- **Suggested:** keep. In each of Chapters 5 to 7 the fight comes before that chapter's cook, so the cook's kitchen cannot supply the container, as the spec first imagined.
- **If you choose differently:** give me another reason for the pan, or other containers found on the ship; Henrik's hand-off lines name each one.

**15. How Pip comes to take the last bite** (C8.8)
- **Now:** Henrik tries a pierogi first, as in the old game ("Babcia would be proud."). Then, new: "And the last one is yours, Pip." He holds out the fork, and Pip, who has not held a fork since Bergen, holds this one.
- **Suggested:** keep.
- **If you choose differently:** if only Pip should eat, Henrik's bite and his line go, and with them the proof that Pip taught him the fold.

**16. The Shadow's corrected lines** (A3, C8.1, C8.2, C8.5, C8.6)
- **Now:** "There is no chef-memory for a heart that stops in the night" replaces "for being murdered". Pip is "eleven years old" twice. Three riddle answers and two of the Shadow's throws were reworded where they misdescribed earlier chapters.
- **Suggested:** keep. The spec listed each of these as a slip; the new wording is mine.
- **If you choose differently:** each is one line; the old and new are side by side in C8.1 to C8.6.

### Best answered while you play (`PLAYTEST.md`)

**17. The eight fights** (C1.1–C1.7, C2.7–C2.10, C3.2–C3.5, C4.2–C4.7, C5.3–C5.7, C6.4, C6.7, C7.4–C7.8, C8.9)
- **Now:** every trick, phase and tell is my invention, built from the one line the spec gave each creature. Each creature is seen once before its fight.
- **Suggested:** play them before ruling. The playtest sheet says where each one is and what to try.
- **If you choose differently:** a fight you do not like is reworked on its own, as its own issue. The rest of its chapter stands.

**18. The rules of play** (A5–A10, A13–A16, C1.5, C1.6)
- **Now:** ↑ slips into a thing that glows cold, Space does its trick, ↓ slips out. The meter takes 8 hits in Chapter 1, falling to 4 in Chapter 7 (your rule, Sprint 57). A struck object throws Pip out unhurt. Gentle mode drops the last phase and slows the tells. Dark rooms are 65% dark. Pätu follows Pip from Chapter 2 on. Chapter cards show "Notebook · N of 8". On a phone the line of hint words under the picture is hidden, as it was in the old game; the player sees an arrow on the picture when a key is wanted, but not the words.
- **Suggested:** keep, and judge by feel.
- **If you choose differently:** each is one number or one line in the engine.

**19. Long scenes are broken into short runs** (C1.12, C3.9, C4.13, C5.1, C6.9, C7.9, C7.10, C8.13, C8.20)
- **Now:** never more than four lines before the player does something. Long scenes (Henrik's kitchen, Iris, Erik's birthday, the bottom of the well) stop every few lines and ask for a key: "↓ take a bite", "↑ stay with her", and so on. No line was reworded to do this.
- **Suggested:** keep, and note any place where a key press feels wrong for the moment.
- **If you choose differently:** a prompt can be moved, renamed or removed one at a time. Removing many breaks the four-line rule.

**20. The route through each chapter** (C1.4, C1.13, C2.2, C2.3, C2.6, C3.6–C3.8, C4.8, C5.10, C6.8, C6.10, C7.11)
- **Now:** each chapter is one walk from the ship to the cook with the fight on the way. Some old rooms moved or merged (Edie's shop is on Bevois Valley, Chapter 4 starts in the alley, Chapter 2 ends at the cottage door).
- **Suggested:** keep, and note anywhere you felt lost or made to walk too far.
- **If you choose differently:** rooms can be reordered, but each change is a rebuild of that stretch.

**21. Old lines that are no longer shown, or were reworded** (C2.4, C3.4, C4.4, C4.6, C5.2, C5.6, C6.2, C6.3, C6.16, C7.3, C7.6, C8.3, C8.11, C8.12, C8.15)
- **Now:** lines that belonged to a puzzle the fight replaced are gone; walking instructions became key hints; a few lines lost a design label ("from Ch3", "the screen").
- **Suggested:** accept, unless you miss one.
- **If you choose differently:** name the line; each row quotes what was dropped.

**22. Riddle answers are no longer always first** (C6.5, C8.10)
- **Now:** in the old game the true answer was always the top choice. Now its place varies.
- **Suggested:** keep.
- **If you choose differently:** one number per question puts it back.

**23. Henrik's seven hand-off lines** (C2.1, C3.10, C4.10, C5.11, C6.12, C7.12, C8.17). *Since Sprint 59 he says them in his kitchen, at the end of the chapter before, and not over the chapter card.*
- **Now:** every chapter card from II on is followed by two to four new lines from Henrik: the port, the cook, what to take, and the count ("Three tastes of eight").
- **Suggested:** read them as they come up in play, and reword freely.
- **If you choose differently:** each is one entry (`handoff`) per chapter.

**24. Who notices Pip** (C2.11, C3.15, C4.11, C5.9, C6.9, C7.10)
- **Now:** only Leida got a new line ("And I can see you, child. The women of this house always could."). For the others an old line already does it. Johannes cannot see Pip at all, as before.
- **Suggested:** keep.
- **If you choose differently:** a half-line can be added for any cook.

**25. Twenty-one new treats** (C2.12, C3.11, C4.12, C5.12, C6.13, C7.13, C8.19)
- **Now:** three per chapter from Chapter 2 on, each an ordinary sweet of its port (kohuke, a stick of rock, lokum, koeksister, klepon, brigadeiro, pączek and so on). None is a brand.
- **Suggested:** keep, and swap any you know a better one for.
- **If you choose differently:** a treat is a name, a one-line note and a small drawing.

**26. The small new texts** (C1.7, C1.18–C1.20, C1.26, C2.13–C2.15, C3.12–C3.14, C4.14–C4.15, C5.13–C5.14, C6.14–C6.15, C7.14–C7.15, C8.18, C8.21, C8.22)
- **Now:** about 150 short lines: what Pip says at a blocked way, what the narrator says about things in each room, the notebook's dish names and memory lines, and the credits' "Cook what Pip tasted."
- **Suggested:** read them as you play and mark the ones that sound wrong.
- **If you choose differently:** each is one entry in `DRAFT_TEXT`, under the key its row gives.

**27. Chapter 1: your playscript, and the opening** (C1.8–C1.11, C1.14, C1.21–C1.25, C2.16) *Since your ruling R2 the Chapter 1 lines themselves are rewritten and DRAFT (section H); the points below about the opening still stand.*
- **Now:** one word of yours is changed (Tallinn to Käsmu). A typo is kept as written ("You cart is blocking the stairs"). One line is not built ("Henrik stands quietly on the deck…"). The deck is not a dead end. The old departure cinematic is replaced by four seconds of the ship at sea. The Chapter 1 cinematic pictures still show the old kitchen.
- **Suggested:** fix the typo ("Your"); leave the rest until you have seen it.
- **If you choose differently:** each is small on its own; the cinematic pictures would be a repainting pass.

### Housekeeping

**28. Older docs that still disagree with the spec** (E1, E2, E5, E8)
- **Now:** some still-current docs say Pip is "10–12", call the Chapter 2 port Tallinn, or describe a creature as it was before the rebuild. They are listed in section E and I changed none of them.
- **Suggested:** say "bring the docs into line" and I change those lines to match the spec, and nothing else.
- **If you choose differently:** left alone, they stay as traps for the next reader. The outline's file name (`ch02-tallinn-outline.md`) would stay too unless you want it renamed.

**29. Your Chapter 1 playscript still has the retired first names once** (E6)
- **Now:** in one stage direction the player never sees, in the .docx and in its text copy.
- **Suggested:** leave it; nothing in the game reads it.
- **If you choose differently:** you change the .docx and I make the text copy again, or tell me to change only the copy.

**30. Two different files are both called `08-character-reference-sheets.md`** (E7)
- **Now:** one at the repo root, one in `design-docs/`. They overlap and disagree.
- **Suggested:** make the one in `design-docs/` the real one and mark the root one superseded.
- **If you choose differently:** tell me which wins, or that you want them merged.

**31. The music licence files are not in the repo** (B1)
- **Now:** five PDFs sit in `game/assets/Licenses/` on this Mac only. The repo is public, so committing them would publish them.
- **Suggested:** keep them out, and keep your own copy somewhere safe.
- **If you choose differently:** say "commit the licences".

**32. The old build tools** (B2)
- **Now:** `build.js` and two Node tools from the old game are still in the repo. They cannot run here and do nothing to the new game.
- **Suggested:** leave them for now.
- **If you choose differently:** say "retire them" and they move to the archive.

## Ruled: 17

| Row | Ruling (Julia) | Date | Done |
|---|---|---|---|
| C3.1 | **Chapter 3 family renamed.** The cook is Sam, the other adult is Kate, no surname, no dedication | 2026-11-29 | Applied to the game, the docs, the galleries, the outlines, the sprint notes, the archived old game and the GitHub issues. `tools/check.py` fails if an old name comes back. The children's names are DRAFT: question 37 |
| C8.7 | **Keep "Dziadku" and "Babciu".** Marta and Jan stay retired | 2026-11-29 | No change to the game. The two lines are tagged `RULED` in `DRAFT_TEXT`. `08-character-reference-sheets.md` and the Chapter 8 outline no longer use the first names |
| C8.16 | **Keep the epilogue after the final line** (Henrik alone, then Babcia's "Filipek.") | 2026-11-29 | No change to the game |
| D16 | **The music map.** Twelve slots (thirteen since Sprint 57 added `title`), with stand-ins for the six that have no track yet. It replaces the spec's "silence on wordless walks" | 2026-11-29 | Sprint 56, issue #151. One table in the game, `const MUSIC`. The map as wired is at the top of `design-docs/AUDIO-CUES.md`. What it did not cover is question 35 |
| D20 | **Fights made fair.** A loss restarts the phase, not the fight. One difficulty table by chapter: hits, shortest tell, attack speed. 1.2 s safe after a hit. A hint line the first time each phase is met; after ten seconds without progress the thing that wins the phase pulses. After two losses in a fight, one offer of Gentle mode | 2026-11-29 | Sprint 57, issue #152. The table is `const DIFF` in `game/index.html`. What the rules left open is question 36 |
| D25 | **`title.mp3` plays on the title**, in its own slot. The polka starts when Pip wakes in the hallway | 2026-11-29 | Sprint 57, issue #152. Thirteen slots now. The Music section of `AUDIO-CUES.md` is rebuilt |
| R1 | **Rewrite everything now**, every chapter, with the voice skill as it stands. No waiting for notes on the Chapter 2 sample | 2026-11-29 | The rewrite is section H; every changed line is DRAFT and is side by side with the old one in `design-docs/SCRIPT-REWRITE.md` |
| R2 | **Your own Chapter 1 lines get the full rewrite too.** They stay DRAFT for your review. The archive keeps the originals | 2026-11-29 | The originals are in `design-docs/script-archive-2026-11-29.md` and in `design-docs/ch01-playscript-extracted.md`, which is not changed. `tools/check.py` check 9 now lets a playscript line differ only where the rewrite lists it |
| R3 | **Five chairs at the pierogi table:** Pip, his parents, Babcia and Dziadek. No empty chair for Erik | 2026-11-29 | Closes question 2. The game already said five. Fixed in 9 docs and the two galleries (the gallery picture now draws five). The old table picture in the game, which nothing shows, lost its sixth chair too |
| R4 | **Babcia is Pip's mother's mother.** Pip's mother is her daughter | 2026-11-29 | Closes question 11. "Her son" is "her daughter" in the game (`babciaTable`) and in the Chapter 8 outline |
| R5 | **Erik calls Henrik "Pappa"**, everywhere, including at the veil in Chapter 8 | 2026-11-29 | Both of his lines in the game, the Chapter 8 outline and the Chapter 8 build audit |
| R6 | **The *Lethe* sank off this coast, near Saldanha Bay** | 2026-11-29 | Iris's line in the game, the Chapter 5 outline, the root character sheet. The Decisions Log entry of 2026-05-09 is struck through and points here |
| R7 | **The Chapter 3 children are Hugh, Owen, Nell, Finn and Will.** Nothing else in Chapter 3 changes: Sam stays Scottish, and the friends, Tuesdays and Bevois Valley stay | 2026-11-29 | Closes question 37. `kid1`, `kid2`, `kid3` are tagged `RULED` in `DRAFT_TEXT` |
| R8 | **Babcia and Dziadek never moved.** "the grandparents still live there. they should come home at the end of the scene, still living their lives." Shown in the art and the action, not said in narration | 2026-11-29 | 2B is their home and it looks lived in. They are out when Pip comes home. He finds them two blocks away and gives the memory there. The game's last picture is the two of them coming home to 2B. **Where they are when he finds them was mine to choose: question 40** |
| R9 | **Living creatures can pass through Pip.** The mouse keeps running through his foot | 2026-11-29 | Noted in the voice skill |
| R10 | **Snacks in Chapters 5 to 7: two or three reachable before each fight**, with their notebook notes saying where they now are | 2026-11-29 | One snack in each of those chapters moved from the port to the lower deck, so two of three come before the fight. Hits with them eaten: 9, 9 and 8. Rows G1 and G10 |
| R11 | **The old Chapter 3 names in git history and in GitHub's edit history are left alone.** History is not rewritten | 2026-11-29 | Nothing done, as ruled |

## A. Whole game

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| A1 | Henrik's rule | "Taste the world properly, and stand up to what stands between you and each cook, and the door will open." | The spec's wording, marked DRAFT there |
| A2 | Cause of death, said once in Ch1 | Henrik: "Your heart stopped in your sleep. Nobody knew it was weak. Nobody did this to you." | The bible has the heart condition; no line existed |
| A3 | The Shadow's "murdered" line (old game line 23318) | Now: "I can’t answer this one. There is no chef-memory for a heart that stops in the night." (`ch8.shadowNoMemory`) | It contradicted the bible |
| A4 | Henrik's dates | Henrietta and Erik drowned 31 years ago, in July. Erik was 11. Henrik went to sea the next spring and has cooked on ships for 30 years. Erik's birthday falls in Chapter 7 | The old game said "eleven years", "decades", "last birthday" and "when he was seven" in different places |
| A5 | Possession controls | ↑ slips into a cool-glowing prop in reach, Space does its trick, ↓ slips out. On a phone: ▲, the round button, ▼ | The addendum names the power, not the keys |
| A6 | Thrown out of an object | When a possessed prop is hit, Pip is thrown out and cannot possess again for one second. He takes no damage | "His ghost form is safe but the object can be hit, which throws him out" |
| A7 | One hint line for possession | "Some things on this ship glow cold. Pip could fit inside one. (Up.)" | The addendum allows one DRAFT hint line |
| A8 | Hits and strength | *(Sprint 60: each snack eaten in a chapter adds hits in its fight: G1.)* ~~A hit takes 25 of 100. One second of flicker after a hit.~~ *Sprint 57, Julia's rule (D20):* the meter empties in 8, 7, 6, 6, 5, 5 and 4 hits in Chapters 1 to 7, and 7 for the Shadow; 1.2 seconds of flicker after a hit. Every attempt starts at full strength | Carried from the Sprint 53 slice; replaced on 29 Nov 2026 |
| A9 | Gentle mode | In the pause menu. Drops the last phase of each fight and makes every tell half as long again. In Ch5–7 the possession and seal still happen | The spec's rule; the Ch5–7 detail is mine |
| A10 | Dark rooms | 65% dark with a 72 px aura (the game's Sprint 50 setting), not the slice's 80% and 55 px | No slice notes were on record; the doc rule is "never frustrating-dark" |
| A11 | Seal containers | Ch5 **Henrik's jam jar**, the one he teaches the chant on in Chapter 4 (changed in stage 6: the Mamlambo is fought aboard, before Pip ever reaches Johannes's kitchen). Ch6 **Henrik's pickle jar** (changed in stage 7, for the same reason: the grove comes before the warung). Ch7 **Henrik's oil bottle, the one with the cork** (changed in stage 8: the dock comes before the house). So all three containers come from Henrik's own galley, and he names each one in his hand-off | "A container from that chapter's kitchen (Claude Code chooses; DRAFT)" |
| A12 | Recipe links | The old game's eight placeholder addresses, unchanged | `recipes.md` says no real address was ever on record. **Needs Julia's eight real URLs** |
| A13 | Notebook count on chapter cards | "Notebook · N of 8", counting meals eaten so far | The plan asks for the count; the wording is mine |
| A14 | The four-line count and chapter cards | A chapter card is a break: the count of lines starts again when it appears, so Henrik's hand-off (up to three lines) can follow a chapter's last scene. *Sprint 59: the hand-off is no longer on the card; a card says nothing* | The rule says "before the player moves or chooses"; a card is neither, but it is a full stop |
| A15 | Pätu after Chapter 2 | She walks a few steps behind Pip in every room from then on, and stays out of fights unless a fight calls her in | The bible has her come aboard; the old game drew her only in some rooms |
| A16 | Hint words on a phone | Hidden. The old game's style sheet hides the hint line on phones ("too small to read, redundant on touch") and that was carried over. So a phone player never sees "↑ slip inside", "space: swing · ↓ slip out" or "↓ take a bite" in words; they see the wanted arrow drawn on the picture, and the cold glow on things | Found while writing the playtest sheet (29 Nov 2026). Showing the words on phones would change the game's look there, so it is listed, not done. The playtest sheet asks Julia to note where it left her unsure |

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

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C1.26 | **The hand radio goes into Pip's pocket** | At Dziadek's coat the four playscript lines play as before; then the game asks for **↓ pocket the radio** (`hintPocket`) and says `radioPocket`: "Pip slips the radio into his pocket. It goes on humming there." The radio is no longer drawn in the coat. From then on, ↑ at the janitor's cart makes the call from the pocket ("Calling J Henriksen. You cart is blocking the stairs.", your line, unchanged; if the cart is new to him its three lines come first, then **↑ use the radio**, `hintRadio`). He never walks back to the cabin. If he reaches the cart without the radio he still has to fetch it, once. The notebook shows it under `nbPocket` "In Pip’s pocket": `radioName` "Dziadek’s hand radio", `radioNote` "From the pocket of Dziadek’s coat. It hums when Pip holds it." The coat afterwards: `gpCoat` "Dziadek’s wool coat, folded over the armchair. One pocket hangs a little lighter now." | Julia's note 2. Your playscript already has him pull the radio "from his pocket" for the call. The old drawing of the radio in his hand is used while he speaks |
| C1.27 | **Fifteen more things to look at** (two or three in every room) | Hallway: `hallPlan` "A deck plan under glass. Somebody has pencilled “YOU ARE HERE” on it in three different places." · `hallShoes` "Put out to be polished by morning. Nobody has told them about mornings on this ship." · `hallHose` "The brass plate says IN CASE. It does not say of what." Grandparents' cabin: `gpKnit` "Wool the colour of porridge, and four needles stuck in it like a dare." · `gpTea` "Neither cup has been touched. They have gone cold together." Cabin 646: `cabinDrawing` "Every porthole counted, in pencil. One of them is coloured in." · `cabinShoes` "Toes together, the way Babcia likes them left." Corridor: `corrPorthole` "Black water, close enough to knock on the glass." · `corrCandle` "It has burned exactly this far down for as long as anyone on the service deck can remember." Junction: `junctionTally` "Chalk, in fives. Somebody has been keeping score, and lately losing count." · `junctionMop` "As far from the web as the room allows." Kitchen: `kKnife` "One knife, one board, and a groove in the board where the knife always lands." · `kJars` "Labelled in a hand that gave up on vowels years ago." Deck: `deckBlanket` "Folded, and still holding the shape of whoever sat here last." · `deckChart` "The whole voyage on one sheet. The pin at Bergen has been pushed in so hard the cork has cracked." | Julia's note 4: at least five per room. Each hangs on something newly drawn; none says what the picture already shows; none adds a story fact |
| C1.28 | **Toys: things to slip into for fun** (two or more in every room, outside the fight) | Hallway: the wall clock (wind), the bear on the trolley (wave). Grandparents' cabin: a snow globe (shake), a book (flap). Cabin 646: the wardrobe (open: a moth gets out), a drawer (rattle). Corridor: a hoop of rope (spin), a steam valve (turn). Junction, once she has gone: her three lamps (swing). Kitchen: the kettle (boil), a hanging pot (clang). Deck: the ship's bell (ring), a lantern (light). The word in brackets is what the hint line shows ("space: swing · ↓ slip out"); the fourteen words are `DRAFT_TEXT.toys`. When a toy and a thing to look at are both in reach, ↑ goes to the nearer | Julia's note 4. None of them changes anything in the story |
| C1.29 | **The cinematics are played in the rooms, with a close camera** | No separate pictures any more, apart from the plate. **Grandparents:** a close view of Dziadek at the window for his line, then along the wall to Babcia for hers (your playscript says "no entry cinematic"; you listed this room among the cinematics, so the two close views are under the same two lines). **Mirror:** the camera goes in until the glass is most of the picture; the boy in it is the gallery's own human Pip; he runs down the glass column by column onto the ghost, who is the canonical Pip; then it holds on the ghost for three seconds before a word is said. Afterwards the mirror shows the ghost whenever Pip stands near. **Bed:** the blanket draws back from the pillow, and the camera goes to the face. **Wire:** sparks at the fallen lamp, Pip thrown up, and the corridor's lamps come on one after another. **Meal:** the food stays in the air; Henrik is on his feet by the freezer, drops the pan, walks down the kitchen and sits; the plate slides across. The two memories are places built like rooms (a cottage kitchen in the sun, a kitchen at night). **Farewell:** the wharf at first light, the gabled houses, Babcia and Dziadek walking away, Dziadek with the small wooden box; her face when she turns; Pip at the rail; then the black water and two eyes. **Offer:** the notebook passes from Henrik to Pip, and the camera rises to the northern lights | Julia's notes 5 and 6. Every line is the playscript's, in its order (`tools/check.py` still compares all 110) |
| C1.30 | The people in the two memories | An old man in a striped jersey and a boy, new small figures in the gallery's manner, never a face in full. The grown man in the second memory is the gallery's Henrik. The boy there is in shadow with his back to us, as the line says | The gallery has no portraits for them |
| C1.31 | Babcia cries | In her cabin and on the quay she is drawn with the gallery's own crying state, which the game had never switched on | The playscript: "Babcia is on the bed crying" |
| C1.32 | Pip's wave | He has no arms to wave with, so he bobs twice at the rail | "He waves." Pip's drawing is not to be changed |
| C1.33 | The old cinematic drawings | Not shown any more. They are still in the file as carried-over code, unused | Removing them is tidying for later |
| C1.34 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "Every run of hers leaves a line of silk. Float over her as she comes. When two lines hang by a lamp it hums: float up, slip into it and swing." · Phase 2, `fightHint2`: "Now she drops from the pipes. Leave the ring of dust before she lands. Every drop leaves a line, and a lamp still hums at two." · Phase 3, `fightHint3`: "Now she spits web, and her babies cross the floor. Step off the dotted line, float over the babies, and swing a lamp that hums." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C2. Chapter 2, Käsmu (stage 3)

New text is in `DRAFT_TEXT.ch2`. Lines from the old game's Chapter 2 are kept word for word wherever their scene survives.

**The shape of the chapter**

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C2.1 | Why Pip goes ashore | Henrik's hand-off (`handoff`; since Sprint 59 said in his kitchen after Chapter 1, not on the card): "Käsmu, Pip. The captains’ village. Leida’s cottage is the one with the geraniums." / "Her old pan is somewhere below decks. I borrowed it nine winters ago. Take it home to her." / "One taste of eight. Go and find the second." | The old game had the Haldjas ask Pip to find the pan. She is now the one who distrusts him, so someone else has to send him. **Henrik having borrowed the pan is my invention** |
| C2.2 | The lower deck | A wordless walk. The pan is in a locker that rattles now and then; Pip slips into the locker and opens it (possession outside a fight). The old pan-memory cinematic and its three lines follow, then "Pip lifts the pan from behind the pipe…" | Keeps possession in use between fights |
| C2.3 | The Haldjas is shown before the fight | At the far end of the deck, around Pätu's feet. She says her old first line there: "Not all of you are good. How do I know which one you are?" Then the sparks lift and both go ashore | "Show each creature once before the fight" |
| C2.4 | Old lines not used | Haldjas: "Leida has lost her old pan. It is somewhere on this ship. Help us find it. We will see what kind of ghost you are." and "You saw her. The spell is done. Go." Narration: "Pip is already carrying it. The pan is warm in his hands." and "Walk left to leave the cottage." | The first two belong to the cooperative Haldjas and the three-doors test; the third to a state that cannot happen now; the fourth is an instruction, replaced by a key hint |
| C2.5 | **The three-doors sincerity test is cut** | After the meal the chapter goes: "He liked them too." → Pätu's promise → Leida's offering at the stone → Pip and Pätu leave | The fight in the yard is now the Haldjas's test of Pip. A second test after it, made of three long choices, slowed the chapter. The text is in `archive/game-v1/` and can come back |
| C2.6 | Where the chapter ends | At the cottage door, on "Pätu walks to the door. She does not look back." (after a ← press). Pip cannot leave the cottage earlier; the door says why | The old game walked back through the village |

**The fight**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C2.7 | The Haldjas's trick | She cannot be hurt. Pip shows her what he is by looking after the house. Phase 1: light the three lanterns on the path (slip in, Space). Phase 2: stoke the cold summer hearth three times. Phase 3: ring the family's pan three times while she is still; the pan hums when she can hear it. Gentle mode plays 1 and 2 | The addendum: "show her he means the family no harm, e.g. relight the family hearth or return a lost heirloom" |
| C2.8 | Her attacks | The sweep: she bunches at one edge and a dotted line shows the height, low (float over it) or high (stay on the ground). It is aimed at wherever Pip is, including inside a lantern. The rain (from phase 2): she rises, three patches of ground glow, sparks fall on them; stand between | Both have a tell of 0.6 s or more, seen and heard |
| C2.9 | Her lines | Before: `haldjasIntro` "This house is mine to keep. The woman, the cat, the bowl on the stone. Show me what you are, ghost." After, gold, back on her stone, the old game's line: "Yes. You are made of bonds. Go on, then — bring her her pan." | The old line fits the end of the fight exactly |
| C2.10 | How she looks | The gallery's sparkle cluster, drawn twice for body, with a glow that is hot orange (`haldHot`) while she is angry and hearth gold (`haldGold`) as she softens. Never blood-iron | "She softens to gold" |

**New lines and names**

| # | Key | Text | Why |
|---|---|---|---|
| C2.11 | `leidaSees` | Leida: "And I can see you, child. The women of this house always could." | "Each cook gets half a line when first noticing Pip" |
| C2.12 | Treats (three, all new) | `treatKohuke` Kohuke, a curd bar in chocolate (lower deck) · `treatPiparkook` Piparkook, a gingerbread star (on the upturned boat) · `treatKringel` Kringel, braided cardamom bread (Leida's shelf) | The old game had no treats after Chapter 1. These are ordinary Estonian sweets, not brands |
| C2.13 | Gate lines | `gateNoPan` "The pan first. Nine winters is a long time to borrow a pan." · `gateYard` · `gateCottageEarly` "She said come in. It would be rude to leave before I’ve eaten." · `gateCottagePatu` "Pätu is looking at me. I think she has something to say." | Blocked ways say why |
| C2.14 | Things to look at | Lower deck: `ldMice`, `ldPlate`, `ldPorthole`. Village: `ksSign`, `ksBoulder`, `ksBoat`, `ksNets`, `ksPatu`. Yard: `ydStone`, `ydStoneAfter`, `ydWood`, `ydGeraniums`. Cottage: `ctLeida`, `ctChair`, `ctWindow`, `ctPhoto` | Three or more per room |
| C2.15 | Notebook and hint | `dish` "Kodused kotletid"; `memory` "A winter schoolyard. A girl with a tin pail gives a thin boy one of her two meatballs."; `hintGo` "← go with her" | |
| C2.16 | The meal | Kotletid on a wooden plate with potatoes, sour cream and pickle. The old lunchbox-memory cinematic is carried over unchanged, with its six lines split by one more bite | "Wooden plate. Sour cream. Potatoes." |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C2.17 | **Eight more things to look at** | Lower deck: `ldCrates` "The crate is stencilled HERRING. Under that, in pencil: SORRY." · `ldDoor` "The gangway door is open. The air coming in smells of Christmas trees and wet rocks." Village: `ksHouse` "Behind the curtain a radio is giving the shipping forecast. Somebody says “mm” after every sea." · `ksBirch` "The birches have eyes all the way up their trunks. None of them is looking at Pip." Yard: `ydHearth` "Built of stones nobody had to carry very far." · `ydCabbage` "She counts them every morning. So do the slugs." Cottage: `ctHerbs` "Hung to dry in the order she will want them." · `ctJars` "Lingonberry, lingonberry, lingonberry, and one with no label that nobody has been brave enough to open." | Five or more per room |
| C2.18 | **Toys** | Lower deck: a valve (turn), a crate (thump; two small eyes look out). Village: a lantern on the signpost (light), the weathervane on the captain's house (spin). Yard, once the Haldjas has gone gold: the gate bell (ring), the washing on the line (flap). Cottage: the wall clock (wind), the kettle (boil) | Two or more per room, outside the fight |
| C2.19 | **The two memories are places now** | The pan's memory is Leida's own kitchen, years ago: her at the stove, the pan on the hob, a cat on the windowsill among the geraniums; the camera goes from her hands to the cat. The lunchbox memory is a red wooden schoolhouse in the snow: a boy on the step, a girl with a tin pail who walks across to him and sits, and the meatball goes from her mitten to his. The children are new small figures, never a face in full. Every line is the old game's, in its order; the plate picture is unchanged | Julia's note 8 |
| C2.20 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "She thinks Pip means the house harm. Slip into each lantern on the path and light it. Float over a low sweep; keep down for a high one." · Phase 2, `fightHint2`: "The hearth is cold. Slip into it and blow, three times. When patches of ground glow, stand between them." · Phase 3, `fightHint3`: "Slip into the family’s pan and ring it while she is gathered and still. It hums when she can hear it." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C3. Chapter 3, Southampton (stage 4)

New text is in `DRAFT_TEXT.ch3`. Old Chapter 3 lines are kept word for word wherever their scene survives.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C3.1 | The dedication | **RULED 2026-11-29: removed.** The chapter closes with no card. The family is renamed and has no surname | Julia: the family is based on real people and must not be identifiable |
| C3.2 | The Black Shuck's trick | He is playing, and plays hard. Pip gives him something better to chase; one thing glows cold in each phase. Phase 1: the buoy on the crane's cable (float up, slip in, swing) and he leaps and hangs off it. Phase 2: a barrel (roll) and he runs it down. Phase 3: a stick of driftwood (throw) and he catches it out of the air. Three each. It counts only while he is watching, and the thing hums when he is. Gentle mode plays 1 and 2 | The addendum: "a thrown or swinging object he chases" |
| C3.3 | His moves | The pounce: he bows, a shadow marks where he will land (in the air too, if Pip is floating): be somewhere else. The charge, from phase 2: he paws the ground twice and a dotted line runs along it: float over him. Both are aimed at wherever Pip is, including inside a thing | Tells of 0.6 s, seen and heard |
| C3.4 | The old feeding game is gone | Not used: "You feed an omen-dog to pass him. The dock is covered in scraps.", the line of key instructions, and "The Shuck catches the third piece of meat and chews, slowly, with enormous dignity." In its place, `shuckAfter`: "The Shuck stands a moment longer, with enormous dignity, as if none of that had been his idea." The other two lines of that moment are kept | Pip no longer throws meat; he possesses things |
| C3.5 | He is shown before the fight | On the lower deck, something very large pads past the open gangway door. No sound, no words | "Show each creature once" |
| C3.6 | Where things are | Lower deck → the docks (the man from the sea) → Dock Gate 4 (the Shuck) → Bevois Valley (Edie's wine shop, the newsstand, Sam and Kate’s door) → the kitchen. Edie was on the dock in the old game | One street for everything after the gate |
| C3.7 | Pätu | She runs ahead after the man from the sea, as the old lines say. She watches the fight from the gatepost, waits on Sam and Kate’s step, and after dinner sits patting the matches on the newsstand. Pip cannot go back to the ship without them (`gateMatches`) | The matches are needed in Chapter 4 |
| C3.8 | How the chapter ends | After Sam's farewell Pip is back on the street; he takes the matches and walks left toward the ship; the picture fades; Chapter 4's card follows | Not used: "Walk left to return to the docks." and "Pip already has the matches." |
| C3.9 | The kitchen's long scenes, in runs of four or fewer | Keys the game asks for: **↓ hand him the bottle**, **↓ stir** (twice), **→ come to the table**, **↓ take a bite** (twice). The four cooking questions are the old ones, with the old wrong answers | Hints: `hintGive`, `hintStir`, `hintTable` |
| C3.10 | Henrik's hand-off | "Southampton. Rain, cranes, and a street called Bevois Valley." / "There is a Scotsman there who cooks for his family every Tuesday. He has been dead a while. Nobody has told the curry." / "Two tastes of eight. And mind the dog. They say it is all teeth and no harm. They say." | New |
| C3.11 | Treats (three, all new) | Jelly babies (on the luggage trolley) · a stick of rock (on the dock crates) · flapjack (on a doorstep) | Ordinary British sweets, not brands |
| C3.12 | Gate lines | `gateShuck`, `gateMatches`, `gateNoWine` "Every window is lit. It feels rude to turn up with nothing.", `gateDoorAfter` "They have their evening. I’ve had mine.", `gateKitchen3` | |
| C3.13 | Things to look at | Lower deck: `l3Fish`, `l3Board`, `l3Painting`, `l3Porthole`. Docks: `dkBollard`, `dkCrates`, `dkBoard`, `dkLamp`. Gate: `gtPoster`, `gtLamp`, `gtArch`, `gtArchAfter`. Street: `bvEdie`, `bvNews`, `bvPostbox`. Kitchen: `k3Photo`, `k3Fish`, `k3Chair`, `k3Window` | Three or more per room |
| C3.14 | Notebook | `dish` "Sam’s red curry"; `memory` "The kitchen through Sam’s eyes: an earlier dinner, the family already gathered, and him the one who feeds them." | |
| C3.15 | Who sees Pip | Sam and Edie are ghosts themselves, so "Oh hello, mate. You’re new." already does the job of the half-line. The living family never see him | "Each cook gets half a line when first noticing Pip" |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C3.16 | **Ten more things to look at** | Lower deck: `l3Trolley` "Labelled for Southampton, in the hand of somebody who expected to be collecting it." · `l3Door` "Rain, coming in sideways and apologising to nobody." Docks: `dkNet` "Still wet. Whatever went out through that hole was in a hurry." · `dkPuddle` "The lamp is in it, upside down, and seems happier there." Gate: `gtHut` "Gone for his tea, by the look of it. About forty years ago." · `gtBike` "Somebody means to come back for this." Bevois Valley: `bvShop` "Dusty along the top shelf, and drunk from along the bottom." · `bvLamp` "Every moth in Southampton has heard about this lamp." Kitchen: `k3Spice` "Alphabetical, as far as cumin." · `k3Coats` "More coats than hooks. The loser is on the floor, as usual." | Five or more per room |
| C3.17 | **Toys** | Lower deck: the ship's clock (wind), the bear on the trolley (wave). Docks: a barrel (wobble), the harbour bell (ring). Gate, once the Shuck has gone: the buoy on the crane's cable (swing), a barrel (wobble). Bevois Valley: the wine shop's hanging sign (swing), milk bottles on a step (clink). Kitchen: a hanging pot (clang), the wall clock (wind). Two new words: "wobble", "clink" | Two or more per room |
| C3.18 | **The meal, staged at the table** | For the two lines before the plate the camera is on Owen, goes where his eyes go (the head of the table, where Sam stands unseen), and comes back as Kate crosses to him. The memory is the same kitchen on an earlier Tuesday: Sam solid at the stove, a bowl at every place, and the camera travels from the stove to the table as he would have looked up. Lines unchanged; the plate picture unchanged | Julia's note 8 |
| C3.19 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "He only wants to play, and he plays hard. Leave the shadow before he lands on it. Then float up, slip into the buoy and swing it while he watches." · Phase 2, `fightHint2`: "When he paws the ground, float over his run. Then slip into the barrel and roll it while he watches." · Phase 3, `fightHint3`: "One more game. Slip into the stick and throw it while he watches. He is quicker now." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |
| C3.20 | **The children's names** (Julia's request, 29 Nov 2026) | `kid1` "Hugh" · `kid2` "Owen" · `kid3` "Nell". Every line that names a child is built from these three. `k3Fish` has the first again, in capitals. Finn and Will, the two youngest, are named only in the docs and the galleries | Julia: new names that share nothing with the old ones, marked DRAFT, for her to approve (question 37) |

### C4. Chapter 4, Istanbul (stage 5)

New text is in `DRAFT_TEXT.ch4`. Old Chapter 4 lines are kept word for word wherever their scene survives.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C4.1 | **Two of Henrik's lines changed, for the dates** | `henriettaYears`: "She was my wife. She died — **thirty-one** years now, more or less. One forgets the counting." (was "eleven"). `henriettaAfter`: "After she was gone, **I** had a—" (was "we had a—") | Ruling A4: Henrietta and Erik drowned together, 31 years ago. "We" would mean Erik outlived her |
| C4.2 | The Karakoncolos's trick: the candle | The candle stands on the fountain's rim beside frozen Pätu and is the one thing that glows cold. Phase 1: Pip slips into it and cups the flame (Space) while he breathes in; three gusts survived and her ice cracks. Phase 2: the same, but he makes a false start first. Phase 3: Pätu is free; he hides in the dark, a breath-cloud and two pale eyes show where he will step out, and if Pip flares the candle while they show, she is on him. If the flame goes out, Space strikes a match. Gentle mode plays 1 and 2 | The spec: "keep a candle lit while he blows, and Pätu charging to rout him" |
| C4.3 | His moves | The gust at the candle (tell: he fills his lungs and a dotted line of frost runs to the flame). The cold along the ground at Pip himself, whenever Pip is out in the open (tell: he stoops, a dotted line on the cobbles): float over it. In phase 3, if he is not flared in time, he steps out and blows at Pip and at the flame. After every gust or flare the candle lets Pip go for a moment, so it is never a place to hide | Tells of 0.6 to 0.8 s |
| C4.4 | The old three-prompt candle puzzle is gone | Its on-screen prompts ("Breath from the LEFT — shelter the candle at the BRAZIER." and the rest) are not used | Replaced by the fight |
| C4.5 | His line stays | "I don’t remember the words. I don’t remember the cold. I don’t remember—" then "He vanishes into the dark." | The spec: it returns in the Shadow's voice |
| C4.6 | Old lines enacted instead of said | "Pip reaches Pätu. The candle touches her fur. The frost melts. She unfreezes mid-hiss." is what the three phases show. Dropped from two lines as instructions: "Walk right." and "Walk left to return to the docks." | The thaw is now played |
| C4.7 | He is shown before the fight | Far up the cat alley a tall cloaked shape crosses, and his breath hangs behind him | "Show each creature once" |
| C4.8 | The chapter starts in the alley, not on the ship | As the old game did. There is no lower-deck walk in this chapter | The alley is the wordless walk |
| C4.9 | **The midpoint: Henrik teaches the chant** (all new) | After Henrietta and the salmon. `chantWhy`: Pip: "Henrik. The thing in the square froze her. All I had was a candle." Henrik: "And the next one will not be a fool with a bag of walnuts. Some of them mean it." He sets an empty jam jar on the counter. `chantHow`: "You have been slipping into lamps and barrels. Yes, I noticed. A creature is only a bigger barrel, once it is worn out." / "You go in. You look out through its eyes, so you know what it is. Then four old words, in order, and a jar with a good lid." / "My grandmother’s grandmother had the words. Your hands will know them before your mouth does." / "Try it on the jar. Press each arrow as it lights." Then the player does the chant once (four arrows; a miss starts it again). `chantAfter`: "Good. It only works on a thing that has been worn down first. Not before." / "Some you will seal because they are wicked, and some because they are lost. Keep the jars on the shelf in your cabin, and remember which is which." / "Now go to bed, both of you. Africa in the morning." | The spec: "then the midpoint: Henrik teaches the chant" |
| C4.10 | Henrik's hand-off | "Istanbul. The longest night of the year, and the streets go up like stairs." / "A young man called Muhittin makes his grandmother’s muhammara there. Bring me some, if he can spare it." / "Three tastes of eight. You have my candle, and the cat’s matches. Light it if the cold comes close." | New. It sets up the candle |
| C4.11 | Who sees Pip | Muhittin's own old line does it: "Oh. Hello. Are you... new? Did something happen tonight, near here?" No line added | |
| C4.12 | Treats (three, all new) | Simit (on the cart) · Lokum (on a stoop) · Baklava (Muhittin's table) | Ordinary Turkish sweets, not brands |
| C4.13 | Keys the game asks for | **→ step into the light** (at Muhittin's door), **↓ take a bite** (twice), **↓ take the jar**, **↓ give him the jar** | `hintStep`, `hintJar`, `hintGiveJar` |
| C4.14 | Gate lines and things to look at | Gates: `gateHarbour`, `gateSquare`, `gateKitchen4`, `gateGalley`. Alley: `alCats`, `alFountain`, `alCart`, `alLantern`. Square: `sqFountain`, `sqBrazier`, `sqWindow`. Muhittin's kitchen: `k4Muhittin`, `k4Oven`, `k4Photo`, `k4Mortar`. Henrik's kitchen: `g4Stove`, `g4Chalk`, `g4Dill` | |
| C4.15 | Notebook | `dish` "Muhittin’s grandmother’s muhammara" (the old name); `memory` "An autumn orchard. A grandmother cracks a walnut for the smaller of two boys." | |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C4.16 | **Eight more things to look at** | Alley: `alWashing` "Frozen stiff on the line. The shirts are holding a pose." · `alSteps` "Worn into a dip by everyone who was ever late for something in the square." Square: `sqBench` "Nobody has sat here since the first frost. The snow has kept the place." · `sqTree` "Somebody tied a wish to it. The knot has frozen shut." Muhittin's kitchen: `k4Peppers` "Roasted until the skins gave up." · `k4Tiles` "Blue for the sea, red for the tulips, and one cracked tile for luck." Henrik's kitchen: `g4Knife` "Scrubbed since Bergen. The groove is still where the knife left it." · `g4Jars` "One jar has come to the front since Bergen. It is the dill." | Five or more per room |
| C4.17 | **Toys** | Alley: a carpet airing under a window (flap), a lantern by a door (light). Square, once the Karakoncolos has been routed: the lamp on its post (light), the wish tied to the tree (flap). Muhittin's kitchen: the kettle (boil), the door bell (ring). Henrik's kitchen: the kettle (boil), a hanging pot (clang) | Two or more per room |
| C4.18 | **The orchard is a place now** | Walnut trees in autumn, a low sun, a cloth spread with the day's walnuts; the grandmother in a red headscarf kneeling between two boys, and the cracked walnut going from her hand to the younger one. New small figures, never a face in full. Before it, the close camera is on Muhittin and the bowl. Lines unchanged; the plate picture unchanged | Julia's note 8 |
| C4.19 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "Slip into the candle on the fountain’s rim. Cup the flame as he breathes in; strike a match if it goes out. Float over the cold when it runs along the ground." · Phase 2, `fightHint2`: "He has a trick now: a small puff first, then the real breath. Cup the flame for the real one." · Phase 3, `fightHint3`: "Pätu is free, and he has hidden in the dark. When two pale eyes show, flare the candle." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C5. Chapter 5, Saldanha Bay (stage 6)

New text is in `DRAFT_TEXT.ch5`. Old Chapter 5 lines are kept word for word wherever their scene survives.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C5.1 | Iris, in runs of four lines or fewer | All of her old lines are there, in order. Each run starts when the player presses ↑ at Iris; the two old choices are kept ("I would. Thank you." and "Send it: Iris’s family at dinner…"); inside the dining room the game asks for **↑ stay with her**, **↓ take the knife**, **↓ eat a sprout** | About fifty lines against the four-line rule. Hints: `hintStay`, `hintKnife`, `hintSprout` |
| C5.2 | Three old cinematic lines not shown | "The storage room dissolves. The dining room blooms in." / "Long table, white tablecloths, candles. Her father. Her mother. Her brother. All alive." / "Iris walks toward them. She does not look back." | The longer lines that follow them say the same things. The picture is still shown |
| C5.3 | **The Mamlambo fight** | It is outside the hull. Its eye opens at one of three cargo ports and its pull reaches the floor under that port. Pip floats up beside the port, slips into the iron deadlight over it, and slams it (Space) while the eye is there. Three slams a phase. Phase 2: it also rams the ship (the loose crates slide the length of the floor: float over them; the lurch throws Pip out of anything), and the eye sometimes shuts and opens at another port. Gentle mode plays phase 1 | The old game had one choice: open the port and throw a lantern |
| C5.4 | **The first seal** | When it is worn down the old lines play: "Eye to the glass. Looking at Pip. Found." … "But Pip is dead. There’s nothing to take by force. The Mamlambo has access — but Pip can reach back." The game asks for **↑ reach back along the pull**. Pip is inside it; through its eye, in blood-iron, four old lines show: it reads his journal, he sends the warmest memory he has, "The memory hits the Mamlambo…", "He cannot hold it." Then the chant (five arrows) and it is drawn into the jar, which goes dark | The spec's bible beat, mapped onto possess → eyes → chant → seal |
| C5.5 | The jar | Henrik's jam jar (A11, changed). After: `mamSealed` "The jam jar goes cold in Pip’s hands, and dark all the way through. The ship steadies." Notebook: `jarName`, `jarNote`. It shows on the Cabin 646 shelf and on Henrik's counter | |
| C5.6 | Old Mamlambo lines not used | "The porthole. A heavy iron clasp…", "A metal lantern has skidded across the floor…", the choice "Open the porthole clasp and throw the lantern.", "Pip wrestles the heavy clasp open…", "It bounces off the hull…", the choice "Send the Iris dining-room memory into the Mamlambo’s pull.", "The creature shrieks… He is disgusted by the warmth.", "The Mamlambo retreats into the deep water… The ship steadies." | The lantern is replaced by the deadlights; it is sealed, so it does not retreat |
| C5.7 | It is shown before the fight | In the hold: a long body slides past a porthole and the hull takes a soft knock | |
| C5.8 | **Pip's parents, the mid-game mention** (new) | In Henrik's kitchen at the end. `parents`: Pip: "She heard her mother’s voice and knew it at once. I can’t hear mine. Mama’s, or Tata’s. I was too small when they died." Henrik: "Then one day we will find the dish that remembers them for you. Food keeps what people cannot." | The spec: "one mid-game mention". It also points at the pierogi |
| C5.9 | Johannes cannot see Pip | As in the old game, so he gets no noticing line. Pätu is the messenger; the old choice "Tie the canvas bag loosely around Pätu’s neck." is kept. One key is asked for while he cooks: **↑ float the thyme to him** | Henrik's hand-off warns the player |
| C5.10 | How the chapter moves | Hold → storage room (Iris, then the Mamlambo) → Saldanha → Johannes's yard → Henrik's kitchen. Pip cannot go back aboard from the street. Not used: "Walk left to return to the ship." | |
| C5.11 | Henrik's hand-off | "We are stopped off Saldanha Bay. The engines have gone quiet and nobody will tell me why." / "There is a man ashore, Johannes Delport, who cooks his parents’ potjiekos over an open fire. He cannot see your kind. The cat will have to introduce you." / "Four tastes of eight. Take the jar. And Pip: stay away from the hull tonight." | New |
| C5.12 | Treats (three, all new) | Koeksister (in the hold) · Melktert (on a garden wall) · Beskuit (Johannes's table) | Ordinary South African sweets |
| C5.13 | Gate lines and things to look at | Gates: `gateUp`, `gateShip5`, `gateYard5`; the old narration "Pip cannot leave the ship until the Mamlambo is gone." is the storage room's. Hold: `h5Rats`, `h5Crates`, `h5Porthole`, `h5Engine`. Storage: `s5Port`, `s5PortAfter`, `s5Crates`, `s5Gap`, `s5Door`. Saldanha: `sbBoat`, `sbTree`, `sbSign`, `sbArch`. Yard: `y5Johannes`, `y5Pot`, `y5Shelf`, `y5Lamps`. Kitchen: `g5Jar`, `g5Stove`, `g5Chalk` | |
| C5.14 | Notebook | `dish` "Johannes Delport’s parents’ potjiekos" (the old name); `memory` "A clearing in the veld. A young couple at a black iron pot, and a small boy on a blanket, watching." | |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C5.15 | **Nine more things to look at** | Hold: `h5Sacks` "Mealie meal. One sack has a hole, and the hole has regulars." · `h5Coil` "Coiled by someone who was taught to, a long time ago." Storage room: `s5Ring` "It has never once been thrown. It would like to keep it that way." Street: `sbNets` "Mended more often than replaced." · `sbBike` "Left unlocked. It is that sort of street." Johannes's yard: `y5Wood` "Split small. The pot likes a slow fire." · `y5Window` "A lamp left on. The moths have been told." Henrik's kitchen: `g5Radio` "It gets one station at sea. The station is the sea." · `g5Ladles` "Hung in order of size. Nobody else is allowed to do it." | Five or more per room |
| C5.16 | **Toys** | Hold: a valve on a drop pipe (turn), a keg (wobble). Storage room: the hanging lantern (swing), bottles on a shelf (clink). Street: a shop's hanging sign (swing), a towel over the garden wall (flap). Yard: bottles on the spice shelf (clink), a bell by the door (ring). Henrik's kitchen: the kettle (boil), a hanging pot (clang) | Two or more per room |
| C5.17 | **The storage room's toys are there before its fight, not after** | Everywhere else a fight room's toys appear once the creature has gone. Here Pip leaves the ship the moment the Mamlambo is sealed and cannot come back, so the lantern and the bottles can be played with while Iris is in the room. In the fight they are only furniture | "Outside the fight" has to mean before it in this one room. Say if you would rather the room had none |
| C5.18 | **The Lethe's dining saloon is a place now** | One stage, used twice. What the switchblade remembers: blue paper, panelling, red curtains, a chandelier, the long table with eight places and five candles, her father at its head with the knife opening and shutting between his hands and hers, her mother, her brother, four others. Then as the place Iris goes home to: the same room with no memory mist, Pip and Iris standing in it, the plate of sprouts on the floor, and at the end she walks round the head of the table and sits. New small figures, never a face in full. Lines unchanged | Julia's note 8 |
| C5.19 | **The veld is a place now** | Dusk, koppies, thorn trees, a termite mound, the pot on its fire; a young man crouched at it, a young woman in an apron, the boy on a blanket with his legs out. Before it, the close camera is on the bowl, the pot and Johannes. Lines unchanged; the plate picture unchanged | Julia's note 8 |
| C5.20 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "Its eye opens at one porthole at a time. Keep out from under it. Float up beside that porthole, slip into the iron cover and slam it shut." · Phase 2, `fightHint2`: "Now it rams the ship. Float over the crates as they slide. The eye may shut and open at another porthole: go where it goes." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C6. Chapter 6, Kolonodale (stage 7)

New text is in `DRAFT_TEXT.ch6`. Old Chapter 6 lines are kept word for word wherever their scene survives.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C6.1 | **The Pocong is sealed, not sent away** | The old chapter: three riddles, three knots cut, he is freed, touches Pip (the "infection"), and walks off into the trees. Now: the same riddles and knots; he gives the banana leaves and lays his hand on Pip's shoulder; the game asks for **↑ look out through his eyes**; the old "infection" lines are what Pip sees there; then the chant, and he goes into the jar. `pocongSealed`: "He folds down into the jar the way a tired man lies down. The glass glows, faintly, like a night-light." | The spec: "Seen through his eyes during possession, the seal reads as rest. Released at peace in Ch8." |
| C6.2 | Old lines not used | "He bows his head. He walks — walks, not hops — down the path toward the graves. Then between the trees. Then he is gone." | He is in the jar instead. Everything else of that moment is kept, including his apology and the dark pages in the journal |
| C6.3 | One line reworded | "Pip presses space at the Pocong’s feet. The switchblade cuts clean. One cord falls." is now `pocongCut`: "At the Pocong’s feet, the switchblade cuts clean. One cord falls." The game asks for **↓ cut the knot** | A key name inside narration is a design label leaking (the spec asks for those to go) |
| C6.4 | **The fight** | He is not attacking; he is panicking, and whatever is near gets knocked flat. Three bamboo chimes hang from a bough. Pip floats up, slips into one near him and shakes it (Space) between hops, and he stops to listen. Then he asks one of his three riddles, and the player answers with a memory (the old three choices each). The true one, and a knot can be cut. A false one, and the panic takes him again. Knot 1: one hop at wherever Pip is (smoke shows where he will land). Knot 2: two hops. Knot 3: a ring of smoke runs out along the ground from where he lands (float over it). Gentle mode plays two knots | "Weaken by object tricks", kept kind |
| C6.5 | The riddles' answers are no longer always first | In the old game the true answer was always the top choice. It is now second, third and first | A puzzle should not have its answer in the same place every time |
| C6.6 | The jar | Henrik's pickle jar (A11, changed). It glows: `jarName`, `jarNote`, and `jarFreed` "Let out at last, at peace." for Chapter 8. It shows on the Cabin 646 shelf and on Henrik's counter | A misguided creature's jar glows faintly |
| C6.7 | He is shown before the fight | From the lower deck, through fogged glass: something white and upright going along the far shore in hops | |
| C6.8 | The soothing choice is kept | After the seal, near the way out of the grove: "Pip sways…" and the old two choices of memory, with their old lines. Until then the way on says `gateGrove` | Old scene, kept |
| C6.9 | Tirta | Her old lines, with **→ step into the doorway** before she sees Pip. Her own line does the noticing ("You’re a — okay. Okay! I have so many questions"). Three cooking questions as before; the first is asked with her longer line and, after a wrong answer, with the shorter one | |
| C6.10 | How the chapter moves | Lower deck → the grove → Kolonodale → the warung → back along the street (the old flashback lines play on the way) → Henrik's kitchen. Dropped as an instruction: "Walk left to return to the ship." | |
| C6.11 | Henrik and Erik's photograph | The old lines, with **↑ look at it** before "A boy of eleven…". "We had a —" is kept here: it is Henrik and Henrietta who had a son | Checked against A4 |
| C6.12 | Henrik's hand-off | "Kolonodale. Sulawesi. It is so warm the ship is sweating." / "A young woman called Tirta makes lemper there by the hundred, and talks the whole time. You will like her." / "Five tastes of eight. Take the pickle jar, it is clean. And if you meet something that is frightened rather than wicked, be kind first." | New |
| C6.13 | Treats (three, all new) | Klepon (lower deck) · Kue lapis (the bench outside the warung) · Pisang goreng (Tirta's table) | Ordinary Indonesian sweets |
| C6.14 | Gate lines and things to look at | Gates: `gateUp6`, `gateGrove`, `gateWarung`, `gateWarungAfter`. Lower deck: `l6Tarsier`, `l6Porthole`, `l6Valve`, `l6Crate`. Grove: `gvGraves`, `gvChime`, `gvLeaves`. Town: `knBecak`, `knSign`, `knBoat`. Warung: `w6Tirta`, `w6Leaves`, `w6Photo`, `w6Calendar`, `w6Baskets`. Kitchen: `g6Jar`, `g6Drawer`, `g6Chalk` | |
| C6.15 | Notebook | `dish` "Tirta’s lemper ayam" (the old name); `memory` "A courtyard under hanging lamps. A family of eight wrapping hundreds of lemper for an orphanage." | |
| C6.16 | One more line reworded (stage 10) | The first line Pip sees through the Pocong's eyes began "The screen darkens at the edges." It now begins "Everything darkens at the edges." | A stage direction inside narration, as C8.3 |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C6.17 | **Nine more things to look at** | Lower deck: `l6Hose` "Checked on the first of every month. The card says so, in eleven different hands." · `l6Mop` "The deck sweats faster than anyone can mop it." Grove: `gvFruit` "Not ripe. Somebody has counted them anyway." · `gvJar` "Kept full. Somebody walks out here to do it." Town: `knCoconuts` "Stacked like cannonballs, by someone with no enemies." · `knFish` "Yesterday’s catch, on its way to being next month’s." Warung: `w6Sacks` "Rice. The scoop inside is older than the warung." Henrik's kitchen: `g6Stove` "Banked low. It has not been cold since Bergen." · `g6Broom` "Worn down on one side. Somebody sweeps the same way every night." | Five or more per room |
| C6.18 | **Toys** | Lower deck: the deck bell (ring), a hoop of rope on a peg (spin). Grove, once the Pocong is soothed: two of the three bamboo chimes (shake; a new toy kind, `chime`, using the fight's own chime drawing and sound). Town: a sarong on a line (flap), a lantern on the boat rack (light). Warung: a hanging pot (clang), the wall clock (wind). Henrik's kitchen: the kettle (boil), a hanging pot (clang) | Two or more per room |
| C6.19 | **The courtyard is a place now** | Night, a line of lamps from the house to a pole, a long low table covered end to end in banana leaves; eight of the family sitting behind it, parcels passed down the line from hand to hand, the pile and the baskets at the far end where the grandmother sits. Tirta is the thin child in teal. The camera goes down the table and stops on the grandmother for her line. New small figures, never a face in full. Lines unchanged; the plate picture unchanged | Julia's note 8 |
| C6.20 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "He cannot hold still. Leave the patch of smoke before he lands on it. Then float up, slip into a chime near him and shake it." · Phase 2, `fightHint2`: "Two hops now, one straight after the other. Then a chime near him, as before." · Phase 3, `fightHint3`: "Now a ring of smoke runs out along the ground from where he lands. Float over it. Then a chime, once more." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C7. Chapter 7, Alter do Chão (stage 8)

New text is in `DRAFT_TEXT.ch7`. Old Chapter 7 lines are kept word for word wherever their scene survives.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| C7.1 | **Henrik answers "how can you see me?", and says they drowned** (all new) | After Erik has gone. `henrikAsk`: Pip: "Henrik. You said some questions wait. How can you see me, when no one else can?" / "Henrik is quiet for a while. He puts the photograph down, face up this time." `henrikAnswer`: "Because of them. Henrietta and Erik drowned, Pip. Thirty-one years ago, in July, in water I had sailed a hundred times. He was eleven." / "I looked for them so long, and so hard, that something in me stayed open. I have seen the dead ever since. Every one of them but mine." / "Thirty years of ships’ kitchens, feeding the living and nodding to the dead, and never once my own boy." / "Until today. And that was you." | The spec asks for both, here. **The reason he can see the dead is my invention.** Dates are A4's |
| C7.2 | **The finale's answer trimmed to a hint** | Cut from Joana: "The way to answer it is not to escape it. It’s to give. To give the warmth you’ve been collecting." Cut from Beatriz: "You give it the warmth. You feed it the way you’ve been fed." Cut whole: Joana's "Light and dark hold each other. The thing to do is keep giving warmth, so the dark stays in balance. That’s the only way I know." Beatriz's farewell "Remember. Give. Don’t escape. Don’t fight. Give." is now "Remember. Don’t escape. Don’t fight." And "who has been told: give" is cut from the narration before Erik's memory. What is left: the dark is not his enemy; when it comes, he does not push it away | The spec: "Ch7 currently gives away the finale's answer; trim it to a hint." Only cuts, no new words: `joanaHint`, `beatrizHint`, `beatrizFarewell`, `pipIdea` |
| C7.3 | Two design labels taken out of narration | "Pip pulls out the matches from Ch3." is `matchLine` "Pip pulls out the matches Pätu found." "The boy in the photograph. The boy from Ch6." is "The boy in the photograph." | The spec names both |
| C7.4 | **The Boitatá fight** | Three buckets of river water hang from the boat-hoist. Phase 1: he spits fire at a rope, a tarred plank, a heap of sailcloth; Pip floats up, slips into the bucket over a fire and tips it. Three fires out. A fire left burning spreads. Phase 2: he comes the length of the dock himself, head first, under the buckets; a bucket tipped so the water is falling as his head goes through it. Three times. Between times a flame runs along the planks (float over it). Gentle mode plays phase 1 | The old game: walk to the bucket, walk into the fires, under a match timer. The timer is gone |
| C7.5 | **He is sealed** | Worn down (`boitataWorn`), the game asks for **↑ slip into the fire**. Through his eyes, in home's own amber: `boitataEyes1` "Through his eyes the whole forest is kindling, and every lit window on the river is a thing to eat." `boitataEyes2` "He wears the colour of a kitchen, a candle, a house at night. There is nothing of home in him. He only knows how to burn." Then his old warning, with "Pass, little ghost. But" cut: "You carry something I have not seen before. Be careful of it. Or it will eat you." Six arrows, and he is corked in the bottle (`boitataSealed`). The bottle is dark | The spec: evil, sealed for good, "burns in home's own amber, which is why Chapter 7 unsettles" |
| C7.6 | Old Boitatá lines not used | "The dome dissipates." and "He slides back into the river without ripple." The match-timer and bucket prompts | He does not slide back; there was never a dome on screen |
| C7.7 | The card still says "the fire that guards the forest" | The old card, unchanged, and the old line "He has been hunting arsonists for centuries" is kept | The spec makes him evil; the card reads as a guardian. Say if you want the subtitle changed |
| C7.8 | He is shown before the fight | From the lower deck: a warm light on the far bank, like a kitchen window. Then it moves | The unsettling use of the warm colour |
| C7.9 | Erik's birthday | All the old lines, in runs of four or fewer on ↑ at Henrik, with **↑ look up** when Pip first sees Erik and **↓ pass it to him** for the memory. "Erik’s favorite memory: a birthday, when he was seven." and "Erik’s last birthday" are both kept: a favourite birthday need not be the last one | A4 flagged these two as a clash; they are not |
| C7.10 | The house | The old lines, with **→ come into the light**, **↓ pick the cilantro**, **↓ pass her the bowl**, **← turn back once**. Beatriz's "Oh. Oh, sweetheart. Come in. Come into the light." is the noticing line | |
| C7.11 | How the chapter moves | Lower deck → the dock (the fight) → the forest path (the capuchin) → the house → Henrik's kitchen. Dropped as an instruction: "Walk left to return to the dock and the ship." | |
| C7.12 | Henrik's hand-off | "Alter do Chão. The Amazon. Two women, Joana and Beatriz, cook moqueca in a house on stilts at the edge of the trees." / "Six tastes of eight. Take the oil bottle, the one with the cork. I hope you will not need it." / "And Pip. Today is a hard day for me. If I am short with you later, it is not you." | New. The last line sets up the birthday |
| C7.13 | Treats (three, all new) | Brigadeiro (lower deck) · Paçoca (the forest path) · Beijinho (the house) | Ordinary Brazilian sweets |
| C7.14 | Gate lines and things to look at | Gates: `gateUp7`, `gateDock`, `gateHouse`, `gateHouseAfter`. Lower deck: `l7Mosq`, `l7Porthole`, `l7Seam`, `l7Trolley`. Dock: `dk7Boats`, `dk7Hoist`, `dk7Water`, `dk7WaterAfter`. Forest: `fpFungi`, `fpLiana`, `fpFork`, `fpHouse`. House: `h7Women`, `h7Candle`, `h7Hammock`, `h7Photo`, `h7Window`. Kitchen: `g7Jar`, `g7Photo`, `g7Chalk` | |
| C7.15 | Notebook | `dish` "Joana and Beatriz’s Bahian moqueca" (the old name); `memory` "One clay pot in many kitchens: a coast, a neighbour’s door, a war, a feast. The same arm, the same pour."; jar `jarName`, `jarNote` | |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C7.16 | **Nine more things to look at** | Lower deck: `l7Bucket` "It fills by a finger a day. Nobody has found where from." · `l7Boots` "Toes to the door. Somebody means to leave quickly." Dock: `dk7Cloth` "Folded by someone in a hurry to be indoors." · `dk7Rope` "Stiff with river. It has dried a thousand times, and never once all the way." Forest: `fpAnts` "A green river, going the other way." · `fpOrchid` "It flowers one night a year. This is not the night." House: `h7Hats` "Two hats on one peg. Neither will say whose is underneath." Henrik's kitchen: `g7Shelf` "Every label in the same hand. The newest ones lean a little." · `g7Ladles` "Still warm from the wash. Henrik has been keeping busy." | Five or more per room |
| C7.17 | **Toys** | Lower deck: a valve on a drop pipe (turn), a box (thump). Dock, once the Boitatá is sealed: a lantern on the hoist post (light), the hoist's hook (swing). Forest: a hanging nest (swing), a lantern at the foot of the steps (light). House: a hanging pot (clang), a towel on the counter's end (flap). Henrik's kitchen: the kettle (boil), a hanging pot (clang). The dock's planks are left clear, since that is where the fight is | Two or more per room |
| C7.18 | **The chain is a place now** | One long house of five kitchens side by side, the same clay pot in each: a kitchen by the sea (an old woman at a stone hearth), a neighbour's door (the pot carried to it), a wartime kitchen (one fish, twelve bowls), a celebration outside under hung lights (a pot the size of a child), a kitchen now (Beatriz and Joana). The close camera goes from one to the next with each line, then pulls back and runs the whole chain while every cook's arm moves together. Lines, order and the three "take a bite" presses unchanged | Julia's note 8 |
| C7.19 | **Erik's birthday is a place now** | A room seen from the height of a boy of seven: a window as tall as a door, a paper chain, the cake with seven candles at eye level, his own shoes at the bottom of the picture up on their toes. Henrik, years younger (brown beard, a green jersey), leaning down with a parcel in blue paper and a gold ribbon; the camera goes up to his face; the paper tears and there is only light inside. **This is the one new full face in the pass.** The last two lines play back in the galley, close on Henrik and Erik. Lines unchanged | Julia's note 8. Say if younger Henrik should look different |
| C7.20 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "Float up, slip into the bucket above a fire and tip it. Keep out of the fires, and float over the flame that runs along the planks." · Phase 2, `fightHint2`: "Now his head comes the length of the dock, under the buckets. Wait in one, and tip it as he comes near: it hums when the water will catch him." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

### C8. Chapter 8, Greenpoint (stage 9)

New text is in `DRAFT_TEXT.ch8`. Old Chapter 8 lines are kept word for word wherever their scene survives, with the slips the spec lists corrected.

**Corrections the spec asked for**

| # | What | Was | Now |
|---|---|---|---|
| C8.1 | Cause of death (A3) | "There is no chef-memory for being murdered." | "There is no chef-memory for a heart that stops in the night." |
| C8.2 | Pip is 11 | "His face — twelve years old, frightened —" and "sobbing — twelve years old and home" | "eleven years old" in both (`shadowFace`, `sobbing`) |
| C8.3 | Design labels in narration | "his own melting face from the Ch1 mirror"; "in seven chapters"; "the first laugh he has made in this chapter"; "warmer than at any moment in the game"; "The screen holds on them for a long beat." "Fade out." | "from the cabin mirror"; "since he woke on the ship"; "in a long while"; "warmer than it has ever been"; the last two are cut (they were stage directions) |
| C8.4 | "Six chairs" | "All six chairs filled", three times, each listing Babcia, Dziadek, Pip's mother and father, and small Pip in the high chair | "All five chairs filled" (`tableChairs`, `giftGather`, `babciaTable`) |
| C8.5 | Riddle answers that misdescribed earlier chapters | "Gravlaks in Cabin 646"; "Sam and **her** family"; "Tirta… **He** wraps lemper for children **he** will never meet… I taught Henrik the fold tonight." | "Lefse and gravlaks" in Henrik's kitchen; "**his** family"; "**She** wraps lemper for children **she** will never meet" with the last sentence cut, since Pip has not taught Henrik yet (`riddle1`, `riddle3`, `riddle6`) |
| C8.6 | Two of the shadow's throws | "You infected someone else with my grief. You spread the dark into the Pocong." and "The Mamlambo saw what I am. **She** tried…" | `pong6` "The one in the grave-cloth put his grief in you, and you kept it. You carry sickness." (it was the Pocong's grief that went into Pip) and `pong5` with "It" |
| C8.7 | Retired names | The old game had each grandparent say the other's first name here | **RULED 2026-11-29: keep.** `babciaCalls` "Dziadku." and `dziadekKnows` "He’s here, Babciu." |
| C8.8 | Who takes the last bite | Henrik ate; Pip said the line | Henrik tries one, as before ("Babcia would be proud."). Then `lastOne`: Henrik: "And the last one is yours, Pip." / "He holds out the fork. Pip has not been able to hold a fork since Bergen. He holds this one." The game asks for **↓ take the last bite**. Then the old lines, and the locked line unchanged: "Mmmm. That was a perfect last bite." |

**Built as (DRAFT)**

| # | What | Built as | Why it needed a ruling |
|---|---|---|---|
| C8.9 | **The Shadow fight** | It stands across Pip's kitchen in its wires. Before each exchange it lashes out along the floor (float over) or high (keep down). Phase 1, the old "pong": it throws three dark memories (Chapter 7's, 6's, 5's); each drifts toward Pip; **↑ reach into the journal**, and choose the warmth that answers it from three. Phases 2 and 3, the old riddle of the chefs: seven things it says about him, each with a true answer and a way of giving up. A wrong choice costs nothing but a repeat; an unanswered dark memory hurts. Gentle mode plays the pong and the first four riddles. It is not sealed and not possessed | The spec: "each joyful memory Pip lands overrides a painful one; the final dissolve is into Pip" |
| C8.10 | Answers are no longer always first | The true answer's place varies from question to question | As C6.5 |
| C8.11 | The memory labels | The old journal labels, except Chapter 7's, which quoted the line trimmed in C7.2. Now `mem7`: "The same arm. The same pour. The unbroken chain of it." — Joana and Beatriz, the moqueca kitchen | |
| C8.12 | One line smoothed | "…it dissolves. N wires fall away from the shadow." is `pongHit` "…A wire falls away from the shadow." | The old sentence counted wires with a number |
| C8.13 | The bottom of the well | All old lines, in runs, with **↑ look up**, **↓ stay in it** (twice), the old choice "It’s not fair.", and **↓ let it come** before the wires fall and he is whole | |
| C8.14 | **The Pocong is let out** | After Pip is whole, the pickle jar is on the kitchen table. ↑ opens it. `releaseOpen`: "Pip takes the lid off the pickle jar. Three unfinished things rise out of it, one at a time." Then the old Phase 3 fragments (the cloth, the mother's hand, the empty chair), each finished with **→ finish it for him**, using the old completion lines. `releaseFree`: "The Pocong stands in the kitchen, unbound. Under the cloth there was only ever a tired man." / "Thank you." / "He bows his head. He walks — walks, not hops — to the window over the sink, and through it, and is gone." The notebook's jar entry changes to "Let out at last, at peace." | The spec: "released at peace in Ch8". The old tracing mini-game is one key press per fragment now. Not used: the three "let it stay frozen" choices and their line |
| C8.15 | Old lines not shown | The four lines of the parents-through-the-veil cinematic (the picture is shown; the reunion's own first lines say the same). Instructions: "Walk right toward home.", "Leave the apartment. Find Babcia and Dziadek two blocks away.", "Walk back to your apartment. They’re waiting." | |
| C8.16 | After the locked line | **RULED 2026-11-29: keep the epilogue.** As in the old game, two short passages follow the line: Pip steps through and the veil closes; Henrik alone with another pierogi; Babcia, two blocks away, "Filipek." Then the credits | The spec calls the line "locked final line"; the plan only asked to change who eats |
| C8.17 | Henrik's hand-off | "Greenpoint, Pip. Brooklyn. The ship was never meant to come here. It has come for you." / "Seven tastes of eight. The last one nobody can cook for you." / "Take the pickle jar, the one that glows. You will know when to open it." / "Go on. I will be at the gangway." | New |
| C8.18 | The credits | "The Last Bites" / `creditsLine` "Cook what Pip tasted." / the eight dishes, each with its recipe link / "Made by" and the old credit lines / the old folklore list / "For everyone who was fed, and everyone who feeds." Finishing the game clears the save, so the title offers Play again | The recipe links are still the placeholders of A12 |
| C8.19 | Treats (three, all new) | Pączek (the deli's windowsill) · Krówka (on the mailbox) · Sernik (the kitchen counter) | Ordinary Polish sweets |
| C8.20 | Keys the game asks for | ↓ let it come · ↑ look at it · ↑ reach into the journal · ↑ look up · ↓ stay in it · → finish it for him · ← turn to him · ↓ another one · → go to them · ← look back · ↓ give it to her · ↑ stay with her · ↑ look at the plate · ↓ take the last bite · → go with her · → step through · ↓ stay a while | All in `DRAFT_TEXT.ch8` as `hint…` |
| C8.21 | Gate lines and things to look at | Gates: `gatePier`, `gateStreetEnd`, `gateHomeFirst`, `gateBabciaEarly`, `gateBabciaAfter`, `gateBabciaRoom`, `gateDoor2B`, `gateKitchen8`. Street: `stDeli`, `stLaundry`, `stGargoyle`. Hallway: `hlStairs`, `hlNeighbour`, `hlMat`. Kitchen: `ktFridge`, `ktWindow`, `ktPhoto`. Babcia's: `bbPhoto`, `bbTv`, `bbWindow`, `bbAfter` | |
| C8.22 | Notebook | `dish` "Babcia’s pierogi"; `memory` "A kitchen table with every chair filled. Babcia’s hands over small hands, showing the fold." | |

**Sprint 55 (Julia's proof-slice notes, 29 Nov 2026)**

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| C8.23 | **Eight more things to look at** | Street: `stHydrant` "Painted so many times it has no edges left." · `stTree` "Somebody has been feeding it coffee grounds. It has not complained." Hallway: `hlMail` "Six little doors. One of them has never shut properly." · `hlUmbrellas` "Two umbrellas. Both belong to whoever gets there first." Pip's kitchen: `ktCalendar` "Nobody has turned the page." · `ktCurtain` "Washed so often the stripes have gone soft." (only until the pantry opens). Babcia and Dziadek's: `bbJars` "Dill in every one. It does not go with everything. It goes in everything." · `bbRadio` "Tuned to the Polish hour. It is not the Polish hour." | Five or more per room |
| C8.24 | **Toys, and when they are there** | Street: the deli's hanging sign (swing), milk bottles by Babcia's stoop (clink). Hallway: the radiator valve (turn), the hanging lamp (swing). **Pip's kitchen: only before the Shadow** (the drawer under the sink, the tea towel on the fridge door; both are in the strip of floor Pip can reach before the fight starts). After the fight nothing in that room glows except what the story needs. **Babcia and Dziadek's: only until Pip has given his memory** (the kettle boils, the wall clock winds), so the epilogue has none | Two or more per room, without anything playful lit up in the last scenes. Say if you would rather the two kitchens had none at all |
| C8.25 | **Art only, no words** | In Pip's kitchen: one cup upside down on the rack, a step for reaching the sink, lino worn through between the table and the stove. On the street: hopscotch nearly worn off. At Babcia's: two pairs of slippers by the door | Dressing. Each is a small implication with no line attached; say if any should go |
| C8.26 | **The table is a place now** | Pip's own kitchen, painted by the same painter, lamp on and warmer: his mother, his father and Dziadek behind the table, Babcia at its head, small Pip in a high chair at the corner; the pot in the middle; the ball of dough goes from her hands to his; his father's glass comes up. Babcia and Dziadek are their own drawings; his mother and father are the small memory figures, never a face in full (their only full drawing is at the veil). Lines, order and the two "stay in it" presses unchanged | Julia's note 8 |
| C8.27 | **The veil is played in the room** | The separate picture of two bars of light is gone. The pantry curtain is already drawn aside by the room and the parents already stand in its light, so the close camera simply goes there (and, before it, to the stove and the pot). Nothing else in the scene changed | Julia's note 8 |
| C8.28 | **The fight's hint lines** (Sprint 57) | Phase 1, `fightHint1`: "Its wires lash low or high. Float over a low line; keep down for a high one. Then answer each dark memory with a warm one." · Phase 2, `fightHint2`: "Now it says things about Pip. Keep clear of the wires, then give it the true answer. A wrong one costs nothing." · Phase 3, `fightHint3`: "Three more things it says. Keep clear, and answer, as before." | Julia asked for one line the first time each phase is met. Each names only what the fight already has |

## D. Whole-game pass (stage 10)

| # | What | Built as | Why |
|---|---|---|---|
| D1 | After a fight is won | The scene that follows it now belongs to the fight's room and plays a beat after the win, or the next time the player stands free in that room. Leaving the room, quitting or reloading cannot lose it | It used to be a timer; a reload in that second would have left a chapter unable to go on |
| D2 | The very end | The last passage (Babcia, two blocks away) is its own scene in her kitchen, so a reload after the last line picks up there | Same reason |
| D3 | Chapter 5, the first thud | It comes when Pip takes a few steps after Iris has gone, not on a clock | A clock that restarted each time the room was entered could be dodged for ever |
| D4 | Finishing the game | The save is cleared when the credits open; the title then offers Play, from the beginning | There is nowhere to continue to |
| D5 | Debug switches | None of the old game's: `?dev=1`, `?debug=`, `DEBUG_WARP` and Shift+Minus were not carried over; `tools/check.py` fails if one appears. *Since then Julia has asked for two: `?horn` (D18) and the test mode, `?dev` (D26)* | The spec's checklist |
| D6 | The archive | `archive/game-v1/index.html` is in the repo and nothing on the site links to it | The spec's checklist |
| D7 | In a fight | Pip cannot walk out of the room while a fight is on, nor in the beat before the scene that follows it. Nothing can be looked at in that beat either | The review found six fights (Chapters 2 to 7) whose left edge led out of the room in the middle of the fight |
| D8 | Saves | A save made as Pip leaves a room is already in the room he is going to. "Back to the title" in the middle of a scene keeps the last save, not half a scene | Either could strand a player after Continue |
| D9 | The title | Only the menu's items answer to a click. A click elsewhere on the picture does nothing | A stray click could pick the highlighted item, and that item could be "Start over" |
| D10 | The Chapter I card | It goes on by itself after four seconds, and the hint line says what skips it. *Sprint 59: every card does this now* | It has no hand-off to read, so nothing said what to press |
| D11 | Music on iPhone and iPad | The music now stops on a timer of its own. *Sprint 56: replaced. A page cannot set volume there, so a change of music is a clean cut and the Music row can only switch it off (D17)* | Silence relied on the volume, which iOS ignores. **Not tested on a device** |
| D12 | The Boitatá's buckets | A bucket hums only while tipping it would really count (his head is close), not through the whole tell | Tipping at the start of the hum always missed |
| D13 | Small ones | The Shadow's ↑ prompt no longer sticks after a retry. The hurt flicker and the web's slowness cannot outlive a fight. Each foreshadow shows again after Restart Chapter. The Shuck barks once whatever the frame rate | |
| D14 | The independent review | A second reader went through the engine and all eight chapters for things the walk cannot see and reported 14. All 14 are fixed (D1 to D13). The walk now also leans on the edge of every fight, checks every save made on the way out of a room, and checks that no save is left after the credits | The spec's "correctness review of the full file" |
| D15 | The "F = fight" key (Sprint 55) | Removed from `demos/proof-slice-v2.html`: the key, the words in its hint line, and its "To the fight" button. The rebuilt game never had it, and `tools/check.py` now fails if a `KeyF` handler appears in the game. The slice's end-of-fight menu still offers "Fight again"; that is a menu choice after a win, not a key | Julia's note 1 |
| D16 | The music map (Sprint 56) | Julia's table of 29 Nov 2026, in one table in the game. Every room names a slot; a memory place plays `memory`; a fight plays its piece, then `seal` at the chant (Chapters 5 to 7), then `resolved`, then the room's slot again. Pieces cross over in 1.2 seconds; two slots on one file play straight on | **Ruled.** The old default was silence: the rebuild had the old player but not the old map, which is why there was no music |
| D17 | Unlocking sound (Sprint 56) | Every real key, click and lifted finger wakes the sound context, opens each music player once and retries a start the browser refused. The gate starts the title's music inside its own gesture | A touch button opens the gate on `touchstart`, which browsers do not count as a gesture. On an iPhone that could leave the whole visit silent, and nothing retried. **Not tested on a device** |
| D18 | One dev switch (Sprint 56) | `game/index.html?horn`: the title stays silent, and H (or a click on the picture) sounds the ship's horn by itself | Julia asked for a way to judge the horn alone. D5 otherwise stood: there was no other switch until the test mode (D26) |
| D19 | The ship's horn and the cold open (Sprint 56) | The rebuilt cold open had no horn, no engines and no smoke; the 148 Hz horn was the old game's. It now has engines and water for twelve seconds, two long blasts made in the browser, and smoke from both funnels on the first. The picture holds about three seconds longer; the second blast ends after the cut to the hallway | Julia's request. No audio file |
| D20 | Julia's fight rules (Sprint 57) | Checkpoints: a loss, or a reload, comes back at the start of the phase, at full strength, in one second. `const DIFF`: one row per chapter (hits, shortest tell, speed). 1.2 s safe after a hit. One hint line per phase, the first time it is met. A brighter pulse after ten seconds without a mark. One offer of Gentle after two losses in a fight | Julia played Chapter 1 on Normal and lost repeatedly: the hits came too fast, she ran out of hits, she was not sure what to do, and redoing the whole fight took too long |
| D21 | What "attack speed" slows | The creature's own clock while it is fighting. At 75% it moves, throws, waits and recovers a quarter slower, so its openings are a third longer too. Entrances and exits keep their pace. A tell is never shorter than the chapter's minimum on the player's clock | One number for the whole creature, in one place; slowing only what it throws would leave the gaps between attacks as short as before |
| D22 | Where a hint line shows | In the text box. The fight waits while it is read. Saved, so a retry or a reload does not show it again | A phone hides the line of words under the picture (A16) |
| D23 | What pulses | What the phase is won with (`goal()` on each fight). The spider's lamps pulse only with two lines by them; the Mamlambo's cover only while the eye is at it; the Shadow's dark memory pulses itself, and its riddle phases have nothing to pulse | "The prop or target that advances the phase." A pulse on something that would not work would mislead |
| D24 | The Gentle offer | `gentleOffer` "That’s twice. I could do this the gentle way. Nobody is keeping count." · `gentleYes` "Yes, gently. (Gentle mode: longer warnings, and the last round of each fight is left out.)" · `gentleNo` "No. Again, as it is." Asked once in a fight, after the second loss, whatever the answer. Yes in the phase Gentle leaves out ends the fight there | Julia: "offer once, in Pip's gentle register". The last part is mine: Gentle has no such phase |
| D25 | The title's music (Sprint 57) | `title.mp3` in a `title` slot. It fades under the first chapter card; the cold open has no music; the polka comes in when Pip has appeared in the hallway | Julia: it is her track |
| D26 | The test mode (Sprint 58) | `game/index.html?dev`. `]` `[` step through 226 beats; `` ` `` lists them; `N` skips a scene to its end; `K` wins a fight; `J` goes to its next phase. A corner label; on a phone it is the button. All of it is in `game/dev.js`, fetched only with `?dev`; it keeps its own save (`tlb-save-v3-dev`). Each beat's state is what the walk bot's game held there (`game/dev-beats.js`); the sound and Gentle settings are shared with normal play | Julia asked for a way to skip through the game. `tools/check.py` allows the switch only behind `?dev`, and jumps to every beat on every run |

## F. The ship between ports (Sprint 59, issue #156)

All of it is in `DRAFT_TEXT.ship` in `game/index.html`. Lists there are numbered by the chapter just finished. Henrik's hand-off lines themselves are the ones each chapter already had (C2.1, C3.10, C4.10, C5.11, C6.12, C7.12, C8.17); they are now said in his kitchen.

| # | Visit | Built as (DRAFT) | Why |
|---|---|---|---|
| F1 | After Bergen, on the way to Käsmu | Arrival (`aboard[1]`): "Cabin 646. The ship is under way. Bergen is behind her, and the sea outside the window has gone pale." / "The notebook is on the desk. It has one meal in it." · cabin keepsake (`keep[1]`): "Henrik’s candle, on the desk. It has never been lit." · window and porthole (`sea[1]`): "The Baltic, before the light comes. A pale band lies along the water." · kitchen: `chalk[1]` "The chalkboard: “Today — lapskaus. Tomorrow — whatever Estonia sends aboard.”" · `pot[1]` "A second stool at the counter. It was not there yesterday." · Henrik: New scene (`henrik[1]`): "Henrik is where he said he would be. There is a second stool at the counter." / "HENRIK| “You came back.”" / "He says it like a man who had decided not to count on it." / "PIP| “You said you would be in the kitchen.”" | Julia: a ship visit between every port |
| F2 | After Käsmu, on the way to Southampton | Arrival (`aboard[2]`): "Cabin 646 again. It is raining on a grey sea." / "Pätu walks the whole cabin once, and then takes the pillow." · cabin keepsake (`keep[2]`): "A saucer of water on the floor. Nobody remembers putting it there. Pätu drinks from it as if she did." · window and porthole (`sea[2]`): "Rain on the glass. Somewhere out there another ship is showing her lamps." · kitchen: `chalk[2]` "The chalkboard: “Today — fish soup. No, there are no meatballs. Do not ask.”" · `pot[2]` "A saucer of cream by the flour sacks, set down before anybody asked for it." · Henrik: New scene (`henrik[2]`): "Pätu walks into the kitchen ahead of Pip, tail up, and inspects it as far as the stove." / "HENRIK| “Leida’s cat. So she has sent someone to keep an eye on me.”" / "PIP| “The pan is home, Henrik. She cooked in it.”" / "HENRIK| “Nine winters. Good. A thing ought to go back where it is loved.”" | Julia: a ship visit between every port |
| F3 | After Southampton, on the way to Istanbul | Arrival (`aboard[3]`): "Cabin 646. Snow is falling into a black sea, and the ship is heading east." / "Pätu sits on the desk and watches the flakes as if they owed her something." · cabin keepsake (`keep[3]`): "A box of matches from a Southampton newsstand, beside Henrik’s candle. They look as if they belong together." · window and porthole (`sea[3]`): "Snow on a winter sea. The flakes are gone the moment they touch it." · kitchen: `chalk[3]` "The chalkboard: “Today — something with limes. Suggestions to the cook, in writing.”" · `pot[3]` "Limes, a whole crate of them, come aboard at Southampton. Henrik has not decided what they are for." · Henrik: New scene (`henrik[3]`): "Pätu jumps up onto the second stool, and sits as if it had been put there for her." / "PIP| “He was dead, Henrik. And he still goes home every Tuesday to cook for them.”" / "HENRIK| “And do they know he is there?” His knife has stopped on the board." / "PIP| “Not quite. But one of them nearly heard him.”" | Julia: a ship visit between every port |
| F4 | After Istanbul, on the way to Saldanha Bay | Arrival (`aboard[4]`): "Cabin 646. The city’s lights are going down behind the ship. Ahead, the sea is the purple of a bruise getting better." / "Pätu steps over the walnuts twice, and pretends not to count them." · cabin keepsake (`keep[4]`): "A leather pouch of walnuts. A thing that had forgotten what it was for dropped them, and ran." · window and porthole (`sea[4]`): "Twilight on the southern ocean. A long, low headland, and no lights on it at all." · kitchen: the six things that kitchen already had · Henrik: The scenes Chapter 4 already had (the photograph he hides, Henrietta, the chant), unchanged | Julia: a ship visit between every port |
| F5 | After Saldanha Bay, on the way to Kolonodale | Arrival (`aboard[5]`): "Cabin 646. The air is warm and wet, and the glass has fogged at its edges." / "Pätu looks at the jar on the shelf, and then looks somewhere else." · cabin keepsake (`keep[5]`): "A switchblade with a worn handle. It was Iris’s father’s. It is Pip’s to look after now." · window and porthole (`sea[5]`): "Haze. The fishing boats have hung out their lamps before it is properly dark." · kitchen: the six things that kitchen already had · Henrik: The scenes Chapter 5 already had ("tell me about the cook", Iris, Pip's question about his parents), unchanged | Julia: a ship visit between every port |
| F6 | After Kolonodale, on the way to Alter do Chão | Arrival (`aboard[6]`): "Cabin 646. The ship is working her way out of the bay. No moon tonight, and the water is as black as oil." / "Pätu lies down across the notebook, which is her way of saying it has had a long day." · cabin keepsake (`keep[6]`): "A strip of banana leaf, folded small, marking a page near the back of the notebook. The pages after it are darker than the rest." · window and porthole (`sea[6]`): "The mouth of a very wide river. The far bank is all trees." · kitchen: the six things that kitchen already had · Henrik: The scenes Chapter 6 already had (the photograph falls: a boy of eleven), unchanged. One new line for Pätu (`patu6`): "Pätu has found the drawer the photograph went into. She is sitting in front of it like a guard." | Julia: a ship visit between every port |
| F7 | After Alter do Chão, on the way to Greenpoint | Arrival (`aboard[7]`): "Cabin 646. The river is letting the ship go. Ahead the sea is grey, all the way to a low line of lights that Pip knows." / "Pätu sits by the door. She has been ready for some time." · cabin keepsake (`keep[7]`): "The stub of a match, burnt down to his fingers. He has kept it." · window and porthole (`sea[7]`): "Grey water, and towers beyond it with their windows lit." · kitchen: the six things that kitchen already had · Henrik: The scenes Chapter 7 already had (Erik's birthday, and why Henrik can see Pip), unchanged | Julia: a ship visit between every port |
| F8 | Said or seen in every visit | Before the hand-off (`hintNext`): "↑ ask where the ship is bound" · at the stairs (`hintDown`, `hintGang`): "↑ go down to the lower deck", "↑ go down to the gangway" · the stairs too early (`gateLeave`): "Not yet. Henrik will want to hear how it went. His kitchen is at the other end of the passage." · once, in the first visit (`wayDown`): "Henrik: “The stairs are at the end of the passage, past your cabin. Go down when you are ready.”" · Henrik afterwards (`henrikDone`): "Henrik has gone back to his board. He has said what he had to say." · the notebook (`notebook`): "The notebook, open on the desk. Meals written in it: {n} of 8." · the card by the stairs (`notice`): "A card in a brass frame by the stairs: “NEXT PORT: {port}.”" · `bed` "The bed is made. It has been made since Bergen." · `flowers` "Fresh flowers on the table, though the ship has been at sea. Somebody aboard knows a trick." · `picture` "A lighthouse, painted by someone who had clearly been glad to see it." · `bear` "The bear is still on the trolley. Nobody has come for it." · `stove` "The range ticks as it cools. It is never quite off." · `rail` "Ladles on a rail, in order of size. One hook is empty, and has been for years." | The rules for a ship visit: a clear way off, four lines at most before the player acts, at least three new things to look at |
| F9 | How a visit is laid out | Pip arrives in Cabin 646. The passage outside it has Henrik's kitchen at one end and the stairs down at the other. ↑ at the stairs, or walking on into them, ends the chapter once the hand-off is said; before that Pip says why not. The next chapter's card follows and says nothing | "A clear action aboard (the gangway or the lower deck), and the chapter card follows" |
| F10 | The sea and the light | Each voyage borrows the next port's own colours on open water: pale Baltic, rain, snow on a winter sea, a southern twilight, haze with fishing lamps, a moonless river mouth, an overcast sea with lit towers ahead | "The sea and light outside change to suit the voyage to the next port" |
| F11 | Cabin 646 | The bed is made. The notebook's count is read from the notebook on the desk. The jars stand on the shelf from Chapter 5. One keepsake is added after each port and stays: Henrik's candle, a saucer for Pätu, the matches, the walnuts, the switchblade, a strip of banana leaf, the stub of the match | Each is a thing the story already put in Pip's hands |
| F12 | Pätu | She is in six of the seven visits. After Chapter 1 she is not aboard yet: she joins at the end of Chapter 2 | Could not be done as asked without changing the story |
| F13 | Restart Chapter, in a visit | Goes back to the start of that chapter's port. A visit belongs to the chapter before it | A save in a visit resumes in the visit, as asked |

## G. Snacks and special moves (Sprint 60, issue #157)

| # | What | Built as (DRAFT) | Why |
|---|---|---|---|
| G1 | Hits from snacks | `const DIFF`, column `snack`: 1 in Chapters 1 to 4 and 8, 2 in Chapters 5 to 7. `fightLife(ch)` is base hits plus that for each of the chapter's snacks eaten. Base hits are unchanged | Julia: a little in the early chapters, a real advantage in 5 to 7; never required; fights no harder |
| G2 | Showing it | A row of small lights beside the stomach meter, one for each hit the fight allows; the ones a snack added are warm. They show for a few seconds when Pip eats, the new ones flaring while the meter swells, and all through a fight, going out from the end as he is hit | "The existing stomach meter should make it obvious" |
| G3 | The first snack | `snackFirst`: "A sweet thing, eaten. In the corner a new light comes on beside Pip’s face: one more knock he can take in this port’s fight. Sweets from other ports do not count." Said once in the whole game | One DRAFT line allowed |
| G4 | Power | One cold light under the lights of life for each of the chapter's snacks eaten. Full at every attempt. Spent ones are hollow. With no power a move's key gives a low note and the lights shake red | "A small power meter", "a small not-enough cue" |
| G5 | The slip (E, Chapter 2 on) | `moveSlip`: "New, now that he has eaten here: the slip. (E.) Pip darts straight through whatever is coming at him. It costs one of the cold lights under his meter." Wind-up 0.12 s, then 84 px in 0.22 s the way he faces. Nothing can hit him from the wind-up to the end | A ghost dash that passes through an attack |
| G6 | The held trick (Q inside a thing, Chapter 4 on) | `moveCharge`: "New: the held trick. (Q, from inside a thing.) The thing does its trick, and whatever the trick catches stays caught a while longer. One cold light." Wind-up 0.25 s while the thing flares, then its own trick. A mark earned within 3 s holds the creature, and everything it has thrown, still for 2 s. Thrown out of the thing before it takes: nothing is spent | A charged possession that makes a trick stun for longer |
| G7 | The cold push (R, Chapter 6 on) | `movePush`: "New: the cold push. (R.) A shove of cold air that knocks aside what is thrown at him. One cold light." Wind-up 0.15 s, then a shove 110 px ahead. Each fight says what it knocks aside (`shove()`): the Pocong's ring, the Boitatá's flame on the planks, the Shadow's lash; a dark memory is pushed back 110 px | A ghostly push that deflects something thrown |
| G8 | What no move does | None earns a mark, skips a phase or wins a fight. The longest Pip cannot be hit is 0.4 s. Chapter 1 has none: its keys do nothing there | Julia's rule 6, and Chapter 1 left exactly as it is |
| G9 | Touch | Three buttons above the round one, shown only in a fight that has the move, dim when there is no power: ≫ ✦ ◌ | "Each on its own key with a matching touch button" |
| G10 | Snacks moved for ruling R10 (30 Nov 2026) | One per chapter, from the port to the lower deck, before the fight. **Melktert** (Ch5): was on a garden wall in Saldanha Bay, now on the tall crate in the hold. `treatMelk`: "Melktert — a milk tart with cinnamon on top, on the tall crate in the hold. It wobbles when the ship does." **Kue lapis** (Ch6): was on the bench outside the warung, now on a rice sack below decks. `treatLapis`: "Kue lapis — steamed cake in green and pink stripes, on a rice sack below decks. Pip ate it one stripe at a time." **Paçoca** (Ch7): was on the forest path, now by the boots on the lower deck. `treatPacoca`: "Paçoca — a peanut sweet in a twist of paper, by the boots on the lower deck. It is mostly crumbs, and they are good crumbs." | You ruled two or three before each fight. I moved one each, so one snack is still a reason to look round the port. The third can move too: say so |

## H. The script rewrite, and the rulings of 29 Nov in the game (issue #160)

Every changed line is DRAFT. **`design-docs/SCRIPT-REWRITE.md` has all 941, old beside new, by chapter and scene.** The rows below are only what a list of lines does not show.

| # | What | Built as (DRAFT) | Why it needed a ruling |
|---|---|---|---|
| H1 | How much changed | 941 of 1,486 lines. Chapter 1: 55 of 187. Chapter 2: 66 of 90. Chapter 3: 83 of 132. Chapter 4: 102 of 140. Chapter 5: 148 of 184. Chapter 6: 125 of 166. Chapter 7: 135 of 183. Chapter 8: 204 of 275. The ship: 21 of 61. Menus and hints: 2 of 68 | You asked for every line, and for every changed one to be DRAFT. A line I left alone is one I could not make better, or a key prompt, or a ruled line |
| H2 | Where the lines live now | Every changed line is in `DRAFT_TEXT`. 719 that were written inside scenes were moved there, under a key named for their scene (`s_edie`, `r_ch1_hall`, `f_shuck`), and the scene reads them from it | Your standing rule. The scenes' code is harder to read for it. `python3 tools/script-dump.py --md out.md` still prints the whole script in order |
| H3 | Your Chapter 1 (ruling R2) | 55 lines. The 14 slips from the audit. Speech marks on Pip's four bare lines. The meal now has taste in it ("The gravlaks is cold and sweet, and salt at the edges."). "Henrik does not say more", said three ways in one talk, is said once; the other two are things his hands do. Camera words are out ("off-screen", "in profile"). Leida "fries" her meatballs. Pip's radio call ends "Over." | **Most of your lines are untouched, because they are the standard the rest was written to.** If "full rewrite" meant more than this, say so |
| H4 | Facts put right | Her daughter. Pappa, twice. The *Lethe* off this coast: Iris now says the Mnemosyne "came over the place on her way in, and I held on", and Henrik's hand-off says the ship is tied up at Saldanha Bay and will not start, because the game has a dock outside the hull door. Sam's table: eight chairs filled, and Sam standing behind the ninth, so the Shadow's riddle about his empty chair is true. Iris's father's voice, not her mother's. The switchblade is mother-of-pearl in both places. Pätu "belongs to nobody" in Henrik's mouth. "Filipek" is Babcia's name for him only. Ghosts no longer sit or kneel (Leida's "Sit, Pip" is "To the table, Pip"). Henrik is not "not quite solid": his arms go through Erik | Each is in the audit, section 1 |
| H5 | Fight text against the fights | The first-snack line no longer says "one more knock". A wrong answer to the Shadow no longer says the wire tightens. The Boitatá's dock has its three buckets on the hoist. The Pocong asks to be rung something, since the fight is chimes, and no longer counts three knots, since Gentle has two | No fight was changed. In Gentle the Pocong's third knot is still drawn after the cloth has fallen: that is a drawing, and I left it |
| H6 | More than wording | **Card subtitles:** Chapter 3 "a very large dog" (was "the omen at the threshold"), Chapter 6 "the man in the banana grove" (was "what mercy costs"), Chapter 2 "the captains’ village". **Speaker label:** Pip's mother is MAMA, as he calls her (was PIP'S MOTHER). **One hint's noun:** "↑ reach into the notebook" (was "journal"; the game called the same book both). **Choices** are written without quotation marks, all of them. **The memory cards** in the Shadow fight are a dish and one picture each; five of them had quoted words nobody says in the game. **Spelling** is American throughout | None changes a key, the number of choices, or which answer is right |
| H7 | Each cook teaches differently | Leida says what the butter does. Sam teases. Muhittin quotes his grandmother. Johannes doubts himself aloud. Tirta narrates disasters. Joana and Beatriz finish each other. "No no" and "Try again" are gone from all six | You have written no lines for any cook or creature, so none of these had a model. They are from the story bible's notes |
| H8 | Jokes kept once | The stockpot mutters only in Chapter 1. "The size of dinner plates" is only the Shuck's paw prints. One squinting photograph (Sam's mountain). One night-light (the jar shelf). "Ghost-boy" is Muhittin's alone. "You're back." is said once. Henrik is cut off mid-memory by the bell in Chapter 4 and by a colander in Chapter 6 | The audit's section 5 |
| H9 | The laundromat (ruling R8, question 40) | The second apartment's room is now a laundromat: eleven machines, a folding table, two plastic chairs, a television on a bracket, a cork board, a soap machine, a bell over the door. One dryer goes round until Pip has given the memory. New things to look at: `lmDryer` "One dryer is going round. Dziadek’s good shirt goes past the little window, waves, and goes round again." · `lmBoard` "A cork board. LOST: ONE SOCK, GRAY. The other eleven notices are also about socks." · `lmSoap` "A machine that sells soap powder in small boxes. It has had Dziadek’s quarters every week for years, and gives about half of them back in soap." · `lmChairs` "Two plastic chairs, bolted to the floor, so that nobody can get comfortable and stay." · `lmBasket` "The laundry basket, with the bag folded inside it. The bag has a hook of its own, by a door." · and the window and the television, reworded | The place is my choice. See question 40 |
| H10 | 2B, and the last picture (ruling R8) | **2B looks lived in:** geraniums on the sill, the radio on the refrigerator, the dill jars, Pip at eight on the wall, slippers by the door, a hook with the wallpaper worn under it (`ktHook`: "A hook by the door, with nothing on it. The wallpaper under it is worn in the shape of a bag."). The narration of the empty flat no longer says they moved: "Nobody is home. The kettle is still warm." **The end:** Henrik washes up and goes. Then, with no words, Babcia and Dziadek come in. He hangs the laundry bag on the hook. She goes to the sink and then to the range. Then the four lines: "The kitchen smells of butter and onions. Nobody has cooked in it since breakfast." "Babcia shuts her eyes." “Filipek.” "Dziadek takes her hand. With the other one he gets down the big pot." | You ruled that it be shown, not said. The two of them slide rather than walk: they have only a standing drawing |
| H11 | What I was not sure of | (1) Whether Chapter 1 is rewritten enough (H3). (2) The laundromat (H9). (3) Two new card subtitles (H6). (4) Small things a line now notices that were not there before: the Haldjas counts "eleven cabbages"; Pip ends his radio call "Over."; Iris tells him to sharpen his pencils; the stain on the hallway wallpaper is "shaped like Florida"; Henrik "wipes his feet" at 2B. None is a story fact, but each is new. (5) Humour near grief: "Henrik turns all the way round, and speaks to the air a little to the left of his son." (6) Pip tells Henrik "Babcia is very particular about the waves", in the present tense, because she is alive | Each is one line in `DRAFT_TEXT` |

## E. Where a doc still disagrees with the spec (found 29 Nov 2026; listed, not changed, except E3 and E11, which Julia's rulings R3 and R4 settled and which are now fixed)

Docs that open with a SUPERSEDED or PARTLY SUPERSEDED banner are not gone through line by line: the banner says the spec wins. The rows below are in docs that are otherwise still current, plus a few things worth knowing. Nothing here was edited. The matching questions are in the list at the top of this file.

| # | The spec, a ruling or the game says | Where a doc still says otherwise |
|---|---|---|
| E1 | Pip is 11 | The root `08-character-reference-sheets.md`, line 33 ("10–12 year old") and line 88 ("twelve-year-old face"). `design-docs/README.md`, line 41 ("10-12 year old") |
| E2 | The Chapter 2 port is Käsmu | "Tallinn" in `01-story-bible.md` (1 place), `03-art-and-aesthetic.md` (1), `design-docs/08-character-reference-sheets.md` (2), `10-visual-design-spec.md` (1, a heading), `art-asset-list.md` (1, a heading), `visual-research-tracker.md` (2). And the outline's file name, `chapter-specs/ch02-tallinn-outline.md` |
| E3 | The chairs at the pierogi table: the game says **five** (C8.4) | **Six** in `01-story-bible.md:332`, `design-docs/08-character-reference-sheets.md:219`, `10-visual-design-spec.md:573` and `:611`, `art-asset-master-list.md:595` and `:615`, `art-asset-list.md:334`, `visual-research-tracker.md:264`, and the Chapter 8 outline (lines 202, 346, 364). One of them, `art-asset-master-list.md:615`, says who the sixth is: "one empty for Erik" |
| E4 | The three-doors test is cut (C2.5, still open) | `chapter-specs/ch02-sincerity-puzzle-spec.md` (now bannered), `03-art-and-aesthetic.md:372`, `art-asset-master-list.md:209` (the doors as a prop), `prototype/three-doors-demo.html` |
| E5 | What the creatures are, and how each fight ends (the table in the root `README.md`) | `10-visual-design-spec.md:327`: the Black Shuck is "fed, not fought". `art-asset-master-list.md:372`: the Karakoncolos drops the walnuts as a "puzzle-resolution object". `art-asset-master-list.md:454`: the Pocong has a "cooperative resolution (not defeated…)". Root `08-character-reference-sheets.md:654`: the Boitatá is not to be drawn "as monstrous in the threatening sense" (the spec makes him evil); `:713`: the Mamlambo under "the gentle-horror rule" (the spec's tone is now "frightening, never cruel") |
| E6 | The grandparents' first names are retired | Your Chapter 1 playscript still has them once, in a stage direction the player never sees: `ch01-playscript.docx`, and line 49 of its text copy `ch01-playscript-extracted.md`. The playscript is yours, so I left both. Old sprint specs in `sprints/` and the dated audit `audit-2026-09-07.md` also still use the names; they are history |
| E7 | One source of truth | There are **two different files** called `08-character-reference-sheets.md`: one at the repo root (883 lines, the older "consolidated reference") and one in `design-docs/` (651 lines, "the canonical design vocabulary"). They do not say the same things |
| E8 | The Chapter 8 outline against the spec's list of slips | `chapter-specs/ch08-greenpoint-outline.md` (now bannered) still has "twelve years old" (lines 97, 300), "murdered" (line 186) and the six chairs. The game has all three corrected (C8.1, C8.2, C8.4) |
| E9 | `CLAUDE.md` said Node is on this Mac | It is not. **I did correct this one line** while bringing `CLAUDE.md` up to date, and say so here because it is your rules file: the list of tools no longer names `node`, and a note says to use the built-in `jsc` |
| E10 | `recipes.md` | It pointed at a marker (`@@RECIPE-URLS@@`) the rebuilt game does not have; I changed that pointer to "search for `const RECIPE_URLS`". Its mentions of the old R16 and R18 release gates are left as they were |
| E11 | Whose parents Babcia and Dziadek are | The game (the old game's line, kept): Babcia remembers "Her son alive, across from her" (`babciaTable`). The root `08-character-reference-sheets.md`, lines 149 and 180: "Pip's mother's mother", "Pip's mother's father" |
| E12 | The spec's checklist: "the jars sit on the Cabin 646 shelf" | They are drawn there (`ch1_cabin`, the `cabin-shelf` prop), but no room after Chapter 1 leads to the cabin, so a player never sees them there. In play they are on Henrik's counter (`g5Jar`, `g6Jar`, `g7Jar`) and in the notebook |

