# Playtest sheet

**Play here:** https://juliatetrud.github.io/thelastbites/ · once on a desktop, once on your phone · a fresh save each time (title → **Start over**, or **Play** if there is no save).

Nobody has seen or heard this game yet. A robot has walked it from title to credits, so it should not get stuck. Everything a person has to judge is yours. Write what you notice under each chapter; one word is plenty.

## Before you start

| | Desktop | Phone |
|---|---|---|
| Move · float | ← → (or A D) · hold Space | ◀ ▶ · hold ● |
| Look at a thing · take a treat | ↑ · ↓ | ▲ · ▼ |
| Slip into a thing that glows cold · do its trick · slip out | ↑ · Space · ↓ | ▲ · ● · ▼ |
| Next line of text | Space, Enter or a click | tap the picture, or ● |
| Pause · notebook | Esc or P · Tab | ⏸ · ☰ |
| In a fight, from Chapter 2: the slip · the held trick (inside a thing) · the cold push | E · Q · R | ≫ · ✦ · ◌ |

- **Gentle mode** is in the pause menu, second line. It drops each fight's last phase and slows every warning. Switch it on for one fight you found hard, and say whether it was enough.
- **Fights (changed in Sprint 57, after your first try at the spider):** the meter now takes 8 hits in Chapter 1, then 7, 6, 6, 5, 5 and 4, and 7 for the Shadow. Warnings are longer and the creatures slower in the early chapters. The first time you meet each phase, one line says what to do. If ten seconds pass with no progress, the thing you need pulses brighter. Say which fights are now fair, which are now too easy, and whether each line told you enough.
- **To lose on purpose:** get hit until the meter is empty. Pip should fade and be back in under two seconds at the start of the **phase** you were in, not the start of the fight, with a full meter and no text. Do this once in every fight. Each chapter below says the easiest way. After your second loss in a fight Pip asks, once, whether to do it the gentle way; try yes in one fight and no in another.
- **Reload on purpose, twice:** once in the middle of a conversation and once in the middle of a fight, reload the page and choose **Continue**. You should be back in the same room, just before that scene or at the start of the phase you had reached in that fight, with nothing skipped and nothing lost.
- **Toys (new in Sprint 55):** in every room at least two ordinary things glow cold when Pip is close. Slip in (↑), press Space, slip out (↓). Each does one small trick and nothing else. Try a few and say which are fun and which are noise. In four rooms they are only there at certain times: the Chapter 5 storage room and Pip's kitchen before their fights, the other fight rooms after theirs, Babcia's until Pip has given his memory.
- **The scenes are played in the rooms now**, with the camera moving in close, and the memories are places. Say where a close-up cuts something off, lingers too long, or moves when you wanted it still.
- **Music (new in Sprint 56):** there should be music almost everywhere now. Your title track on the title (Sprint 57); the polka on the ship, from the moment Pip wakes in the hallway, and ashore; a low drone in five dark places only (the dark corridor, the landing under it, the hold, its storage room, and Pip's kitchen before the Shadow); a monster tune in each fight; the cooks' tune in the kitchens and at meals, and the same tune quieter inside a memory. Each change should cross over in about a second. Five tunes are stand-ins until the new tracks exist (`design-docs/AUDIO-CUES.md`, at the top). **If you hear no music at all,** tell me the browser, and whether you pressed a key, clicked, or tapped an on-screen button at "Press any key to begin".
- **The horn alone:** open https://juliatetrud.github.io/thelastbites/game/index.html?horn, press a key at "Press any key to begin", then press **H** (or click the picture). The title is silent in that mode so nothing covers it. Press H again when it has finished to hear it again.
- **On the phone** the line of words under the picture is hidden. You get an arrow on the picture when the game wants a key, but not the words. Note every place that left you unsure what to press.

## Snacks and special moves (new in Sprint 60)

- **Snacks now matter.** Each snack you eat in a chapter adds a hit in that chapter's fight (two in Chapters 5 to 7). When you eat one, small lights show beside Pip's face in the corner and the new one flares warm. In a fight those lights are his life: they go out one by one.
- **Another port's snacks do not count,** and no fight needs any.
- **Power.** Each snack is also one cold light under the row. It pays for a special move:
  - **E, the slip** (from Chapter 2): Pip darts through whatever is coming.
  - **Q, the held trick** (from Chapter 4), from inside a thing: it does its trick, and if that earns a mark the creature is held still for two seconds.
  - **R, the cold push** (from Chapter 6): knocks aside the Pocong's ring of smoke, the Boitatá's flame along the planks, the Shadow's lash.
- **With no power** the key gives a low note and the lights shake. Nothing else happens.
- **Known gap:** in Chapters 5, 6 and 7 only one of the three snacks comes before the fight (question 39 in `RULINGS.md`).

- [ ] Is it obvious, when you eat, that Pip got stronger?
- [ ] Can you read how much life is left in a fight?
- [ ] Is each move worth a light? Too strong, too weak, hard to time?
- [ ] On the phone, do the three buttons appear only when they should, and can your thumb reach them?

To try a fight with any number of snacks: the test mode's list has **snacks −/+** and **power −/+**.

## Between ports: back on the ship (new in Sprint 59)

After every port, Pip is aboard again before the next chapter's card. It works the same way all seven times:

1. **Cabin 646.** He arrives here. Look at the notebook on the desk (it counts the meals), the shelf (the jars stand on it from Chapter 5), the window, and the one new thing he has brought back.
2. **The passage outside.** Henrik's kitchen is at the left end. The stairs down are at the right end, past the cabin door.
3. **Henrik's kitchen.** One short scene, then ↑ when the game asks, and he tells Pip about the next port. Pätu is there from the second visit on.
4. **The stairs.** ↑ at them, or just walk on into them. Before Henrik has spoken, Pip says why not. Then the chapter card comes up; it says nothing and moves on after four seconds.

- [ ] Is each visit worth the walk, or does it drag by the fourth?
- [ ] Do Henrik's three new scenes (after Bergen, Käsmu and Southampton) sound like him?
- [ ] Does the sea outside look different each time? Too dark anywhere?
- [ ] Quit to the title in the middle of a visit and choose Continue: you should be back in the same room.

To see one quickly: open the test mode below, press `` ` ``, and pick `s1_cabin`, `s2_cabin` and so on.

## Test mode: skip to any part of the game (Sprint 58)

**Open:** https://juliatetrud.github.io/thelastbites/game/index.html?dev and press a key at "Press any key to begin". A small label in the top left corner says DEV.

Players never see any of this. It is only there when the address ends in `?dev`. It keeps its own save, so your real save is never touched. For the horn as well, use `?dev&horn`.

| Key | What it does |
|---|---|
| `]` | Next beat |
| `[` | Previous beat |
| `` ` `` (backtick, top left of the keyboard) | The list of all 226 beats, by chapter. ↑ ↓ to pick, Enter to jump, `` ` `` or Esc to close |
| `N` | Skip the dialogue, cinematic or scene on screen to its end, as if it had played |
| `K` | Win the fight now. Its normal ending follows |
| in the list: **snacks −/+**, **power −/+** | Set how many of the chapter's snacks count as eaten, and the power, before jumping to a fight. Kept until the page is loaded again |
| `J` | The fight's next phase |

- **On a phone:** tap the DEV label. The list opens, with buttons for previous, next, skip, win and next phase. Tap a line to jump there.
- **A beat** is each room, scene, cinematic, memory, fight, fight phase, meal and chapter end, in the order the test robot met them.
- **What state you land in:** the robot's own game at that point. It had looked at everything, taken every treat and always picked the first choice. Nothing is set by hand.
- **Not tried by a person yet.** The robot presses every key and jumps to every beat on each check, but nobody has seen the label or the list on a real screen.

## In every chapter, the things only you can judge

- [ ] **Look:** does each room read at a glance? Anything floating, cut off, too dark, or text too small?
- [ ] **Pacing:** a walk too long, a scene too wordy, a key press that breaks the mood?
- [ ] **The fight:** can you see and hear each attack coming? Is it fair? Too easy, too hard? Is it clear what to slip into?
- [ ] **Sound:** is the music right for each place, and does each change come in gently? Is there a place where it should be silent, or a silence that should have music? A sound on every warning and hit?
- [ ] **Touch (phone):** can your thumbs reach everything? Do the buttons cover anything? Does holding ● to float while pressing ◀ ▶ work?
- [ ] **Three feelings:** one moment that scared, one that amused, one that warmed.

## Chapter by chapter

**I · Bergen, aboard the ship.** Hallway → the cabins → the dark corridor → Henrik's kitchen → the deck.
**Fight:** the mother spider, on the stair landing below the dark corridor (mend the lights at the fallen lamp first, then "Go down."). Float up, slip into a hanging lamp, swing it when two of her silk lines are near. Three knots a round.
**Lose on purpose:** stay on the floor when she rears up and taps twice.
**Also:** the card moves on by itself after four seconds, as every chapter's card does now · the ship's horn sounds twice as she leaves, over engines and water, with smoke from both funnels on the first blast; the second blast ends after the picture has gone · four treats · the notebook says 1 of 8 at the end · the hand radio goes into Pip's pocket when you search Dziadek's coat (↑); he will not leave his grandparents' cabin without it, and says why (the notebook has a line for it); it is used from the pocket at the cart in the dark corridor · there is no F key any more.
Notes: ______________________________________________________________
______________________________________________________________________

**II · Käsmu.** Lower deck (the pan is in the locker that rattles) → the village → Leida's yard → her cottage.
**Fight:** the Haldjas, in Leida's yard. Light the three lanterns, then stoke the hearth three times, then ring the pan three times while she is still.
**Lose on purpose:** stand in the path of her sweep (the dotted line), or on a patch of ground that glows.
**Also:** Pätu walks with you from the end of this chapter on.
Notes: ______________________________________________________________
______________________________________________________________________

**III · Southampton.** Lower deck → the docks → Dock Gate 4 → Bevois Valley (wine from Edie, then the lit house) → the kitchen → back down the street.
**Fight:** the Black Shuck, at Dock Gate 4. Give him something to chase while he is watching: the buoy on the crane (float up to it), then a barrel, then a stick.
**Lose on purpose:** stand on the shadow that shows where he will land.
**Also:** take the matches from the newsstand before you leave · the chapter closes with no dedication (removed 29 Nov 2026)
Notes: ______________________________________________________________
______________________________________________________________________

**IV · Istanbul.** The cat alley → the square with the fountain → Muhittin's kitchen → Henrik's kitchen.
**Fight:** the Karakoncolos, in the square. Slip into the candle on the fountain's rim. Press Space as he breathes in, to cup the flame. Later he fakes a breath first. At the end, flare the candle when two pale eyes show in the dark.
**Lose on purpose:** stay on the ground when he sends the cold along the cobbles.
**Also:** Henrik teaches the chant at the end. Press one wrong arrow on purpose; it should simply start again.
Notes: ______________________________________________________________
______________________________________________________________________

**V · Saldanha Bay.** The hold → the storage room (Iris; press ↑ at her to hear more) → ashore → Johannes's yard → Henrik's kitchen.
**Fight:** the Mamlambo, in the storage room, a few steps after Iris has gone. Float up beside the porthole where its eye is, slip into the iron cover, slam it. Later, crates slide along the floor: float over them.
**Lose on purpose:** stand on the floor under the porthole where the eye is.
**Also:** the first seal: ↑ when asked, look through its eye, then the arrows. The jam jar goes dark · Johannes cannot see you; Pätu carries the bag.
Notes: ______________________________________________________________
______________________________________________________________________

**VI · Kolonodale.** Lower deck → the banana grove → the town → Tirta's warung → Henrik's kitchen.
**Fight:** the Pocong, in the grove. Float up, slip into a bamboo chime near him, shake it between his hops. Answer his riddle with the true memory, then ↓ to cut a knot. Three knots.
**Lose on purpose:** stand on the patch of smoke that shows where he will land.
**Also:** a wrong riddle answer should cost only another try · after the seal the pickle jar glows.
Notes: ______________________________________________________________
______________________________________________________________________

**VII · Alter do Chão.** Lower deck → the dock → the forest path → the house on stilts → Henrik's kitchen.
**Fight:** the Boitatá, on the dock. Float up, slip into the bucket above a fire, tip it. Three fires. Then tip a bucket so the water is falling as his head passes under it; the bucket hums when it would count.
**Lose on purpose:** stand in a fire, or stay on the planks when a flame runs along them.
**Also:** the seal: the oil bottle stays dark · Erik's birthday · Henrik answers "how can you see me?".
Notes: ______________________________________________________________
______________________________________________________________________

**VIII · Greenpoint.** The street → the red door → the hallway → Pip's kitchen → Sunshine Laundromat two blocks along, where Babcia and Dziadek are → back home. The last picture: they come home and see him.
**Fight:** the Shadow, in Pip's kitchen. It lashes low (float over) or high (stay down). When a dark memory drifts at you, press ↑ and choose the warm memory that answers it. Then seven things it says about Pip: choose the true answer each time.
**Lose on purpose:** when a dark memory drifts at you, do not press ↑; let it hit until Pip fades. Wrong answers should cost nothing.
**Also:** the pickle jar is opened and the Pocong goes free · Pip takes the last bite · the line is exactly "Mmmm. That was a perfect last bite." · a short epilogue follows · the credits list eight recipes (the links are placeholders until you send the addresses) · back at the title there is **Play**, not Continue.
Notes: ______________________________________________________________
______________________________________________________________________

## When you have finished

- [ ] Could someone who has read none of the notes say what Pip is trying to do, how he died, why Henrik can see him, what happened to his parents, and what the title means?
- [ ] Which fight was the best, and which the worst?
- [ ] On the phone, did the music start, and did it stop when it should? (The phone unlock was rebuilt in Sprint 56 and has never been tried on one. A phone cannot fade: changes of music are clean cuts there.)
- [ ] Then open `design-docs/RULINGS.md`. The open questions are at the top, most important first.

Anything that looks broken: tell me the chapter, the room and what you pressed. If a dark red bar appears that starts "Game error:", copy that line.
