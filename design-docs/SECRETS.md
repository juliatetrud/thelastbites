# Secret passages and hidden finds

Built 30 Nov 2026 (issue #161), after the script rewrite and in its voice. Nothing here is ever needed to finish the game. Every line is DRAFT; the lines themselves are in `DRAFT_TEXT.secrets` in `game/index.html` and in section I of `RULINGS.md`. Pictures of every hidden room: `tools/shots/review-secrets/contact-sheet.png`.

## 1. What Pip can already do, chapter by chapter

This was asked for before building. The secrets use only the first four rows.

| What | From | How |
|---|---|---|
| Walk, and pass through doors | The start | ← → |
| Look at a thing, take a thing | The start | ↑ and ↓ |
| Float | Low after he finds his own bed in Chapter 1; full height (about three of him) after the wire in the service corridor | Hold Space |
| Slip into a thing that glows cold, and do its trick | Chapter 1, from the first room | ↑, Space, ↓ |
| The slip, the held trick, the cold push | Chapters 2, 4 and 6, in fights only, and only with a snack eaten | E, Q, R |
| Light a candle; strike a match | Chapters 4 and 7, in those fights | in the fight |
| Slip into a worn-out creature, and seal it with the chant | Chapters 5 to 7, at the end of each fight | ↑, then the arrows |
| Send a memory out of the notebook | Chapters 5, 6 and 8, where a scene asks | a choice |

**So a secret way may ask Pip to walk, float, look, or slip into a thing and do its trick, in any chapter.** No way and no find asks for anything else. One thing in Chapter 1 sits on a low ledge in Cabin 646 and cannot be had until he can float at all.

## 2. Which rooms had space

A hidden room hangs off a room Pip walks through anyway, before that chapter's fight where there was one to choose, so that the two hidden treats can still help in the fight.

| Ch | The room it is off | Why there |
|---|---|---|
| 1 | The service corridor | Long, dark, and left of the fallen wire, so it is reachable before the lights are mended |
| 2 | The village street at Käsmu | The boulder "as big as a shed" already has a house number |
| 3 | The lower deck | The ghost fish already swim along it at the height of a table |
| 4 | The cat alley | The longest room in the chapter, with a blank stretch between the lantern and the steps |
| 5 | The hold | A valve to turn, and crates to hide a hatch behind |
| 6 | The lower deck | The tarsiers, who all watch Pip, can have one who does not |
| 7 | The lower deck | "The forest has started on the ship" along the seams of the floor |
| 8 | The hallway of Pip's building | It has stairs, and stairs have a cupboard under them |
| Ship | The passage outside Cabin 646, in every visit | The lighthouse painting |

Rooms with no space: every cook's kitchen (full, and the meal happens there), every fight's room, and Cabin 646 itself.

## 3. The ways in

Fifteen: one in each chapter and one in each of the seven ship visits. The three kinds are mixed.

| Where | Kind | How Pip gets in | Leads to |
|---|---|---|---|
| Ch1, service corridor | A crack | A draft and a flicker in the wall. ↑ drifts through | The linen store |
| Ch2, Käsmu | A prop | He slips into the doorbell on the boulder and rings it. A door opens in the boulder | The inside of the boulder |
| Ch3, lower deck | A clue | He looks at the fish that swims into the wall and does not come out. Then the place can be gone into | The cold store |
| Ch4, cat alley | A crack | A draft between two houses, where there is no room for an alley | The cats' own yard |
| Ch5, the hold | A prop | He slips into the valve and turns it. A hatch behind the crates comes unstuck | The lost-property locker |
| Ch6, lower deck | A clue | One tarsier is watching a rivet, not Pip. He looks at it. Then the wall there can be gone into | The purser's stationery cupboard |
| Ch7, lower deck | A crack | A warm draft up through the seam in the floor | A cabin the forest got to first |
| Ch8, the hallway | A prop | He slips into the radiator valve and turns it. A small door under the stairs knocks back | The cupboard under the stairs |
| Every ship visit, the passage | A prop | He slips into the lighthouse painting and swings it. It hangs open on one hinge | A cubby the size of the painting |

A way that has been opened stays open, and is saved. In the test mode (`game/index.html?dev`) every hidden room is a beat in the list: `x1_nook` to `x8_nook`, and `s1_nook` to `s7_nook`.

## 4. The finds: eight in each chapter

Three scraps of the chapter's recipe card, two lost things, one resident, two hidden treats. In every chapter five of the eight are in hidden rooms (four in the chapter's own, and one lost thing in the cubby on the ship visit after; in Chapter 8, which has no visit after it, all five are under the stairs).

| Ch | In the hidden room | Up high, by floating | In a corner | In the ship's cubby after | The resident |
|---|---|---|---|---|---|
| 1 | 2 scraps, Kvikk Lunsj | 1 scrap (the deck), Smørbukk (a ledge in Cabin 646) | A ticket stub (the service corridor) | One white glove | The smallest spider |
| 2 | 2 scraps, piparkook | 1 scrap (below decks), kohuke (a ledge below decks) | A luggage tag (Käsmu) | A dance card | A hedgehog, asleep |
| 3 | 2 scraps, jelly babies | 1 scrap (the dock), the stick of rock (a ledge on the dock) | A cabin key (the dock) | A dinner menu | A haddock |
| 4 | 2 scraps, lokum | 1 scrap (the alley), simit (over the cart) | A postcard (the alley) | A pair of spectacles | The smallest cat |
| 5 | 2 scraps, melktert | 1 scrap (the hold), koeksister (a ledge in the hold) | A deck quoit (Saldanha Bay) | A teaspoon | A rat in a cap |
| 6 | 2 scraps, kue lapis | 1 scrap (Kolonodale), klepon (a ledge below decks) | A letter (below decks) | A sun hat | A gecko |
| 7 | 2 scraps, paçoca | 1 scrap (the forest path), brigadeiro (a ledge below decks) | A lifeboat whistle (below decks) | A pressed flower | A sloth |
| 8 | 2 scraps, krówka, a bar of soap | 1 scrap (the street), pączek (the deli's awning) | A paper streamer (the street) | (none: all five are under the stairs) | A mouse |

- **Scraps and lost things** are taken with ↓, like a treat, and give no strength. They glow pale, where a treat glows warm.
- **A thing up high** cannot be had from the floor: Pip has to float up to it. This is new, and it now holds for the sixteen hidden treats too.
- **All three scraps** put the whole card in the notebook, with that chapter's recipe link (still the placeholder).
- **The notebook** has a page for each port so far: "BERGEN · found 3 of 8", the pieces of the card, and a grey shape for each thing not yet found, with what kind of thing it is.

## 5. The moment with Henrik

When all eight of a chapter's finds are found, the ship visit after it has one more beat in Henrik's kitchen, after the hand-off: "↑ show Henrik what Pip found", one line of his, and one thing Pätu does. Seven of them, for Chapters 1 to 7. Each line is drawn from what that chapter's cook already says.

## 5a. The surprise (1 Dec 2026, issue #163)

Behind the wardrobe in Cabin 646, on every ship visit: a passage, and in it the last snail of the Guide's great snail breakout, with a candle on its shell. It is a little nearer the door at the far end each time. After the first meeting it says one thing, Julia's own line, “Shh. don’t tell the chef.”, and winks. It is not one of the finds. The other two candidates, and why this one was built first, are in `RULINGS.md`, section K.

## 5b. Two more surprises (2 Dec 2026, issue #163)

Julia's word of 1 Dec 2026: build the other two candidates. Each is one hidden room, met in one place only. Neither is one of any chapter's eight finds, the notebook lists neither, and nothing waits on either. All of it is DRAFT. Pictures: `tools/shots/review-surprises/contact-sheet.png`.

**The captain's ghost, on the bridge.** On the sixth ship visit (leaving Kolonodale, a night with no moon), by the stairs in the passage, there is a brass plate: CREW ONLY. Pip slips into it and swings it, and a stair one person wide is behind it. The bridge has three windows on the sea, the wheel, a chart table and a speaking tube to the galley. The captain is at the wheel. He says three things and none of them is about who he was, who steers, or where the ship is going: the Guide gives him one sentence, and that is all that is used.

**The Nøkken, close up.** In Chapter 2, on the lower deck, the night after Henrik's story: a hatch marked BILGE, and a violin playing under it. Looking at the hatch opens it. Below is a small iron room with an inch of water on the floor and a round glass, bolted shut, under the waterline. The Nøkken is on the other side of the glass: the same rooted shape with two amber eyes that is in the harbour for three seconds in Chapter 1, now a few feet away, with a driftwood violin and a root for a bow. While Pip looks at it the bow is still and the eyes are up. Nothing is said about Henrietta, there or anywhere new. The room has no music.

## 6. What could not be done

- **Chapter 8 has no moment with Henrik**, because no ship visit comes after it.
- **Pätu is not in the first moment.** She is not aboard until the end of Chapter 2. The dill reacts.
- **Chapter 1's cinnamon bun stays on the janitor's cart.** It rolls off when the cart moves, which is part of that scene. Chapter 1's two hidden treats are the Kvikk Lunsj and the Smørbukk.
- **The residents and the lost things have very small drawings**: a few pale pixels each for the five residents that had no drawing (spider, hedgehog, gecko, sloth, mouse), and one small shape for every lost thing.
- **Nobody has seen any of it in a browser.**
