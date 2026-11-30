# Script audit, 29 November 2026

Part 1 of the whole-script pass. Nothing in the game was changed to write this.

**What was read:** every line a player can read in `game/index.html`: 1,486 lines, 19,881 words. `tools/script-dump.py` pulls them out. The text as it stood before any rewriting is saved in `design-docs/script-archive-2026-11-29.md` (it also holds the 17 Chapter 2 lines as they were before the voice sample).

**What it was read against:** `design-docs/01-story-bible.md` (the people, Ghost Physics, the voice rules locked 13 May 2026), Julia's Chapter 1 playscript, and the game's own other lines.

**How to read the line references:** a number like `12534` is the line in `game/index.html`. A name like `babciaTable` is the key in `DRAFT_TEXT`.

## Counts, by type

| Type of problem | How many | Section |
|---|---|---|
| Facts that contradict the bible or another line | 19 (2 of the 5 known ones are real, 3 are clean) | 1 |
| Voice drift | all of Chapters 2 to 8 in three distinct ways | 2 |
| Speech not in curly double quotes | 279 of 366 spoken lines | 3 |
| Italic lines that are not Pip thinking | 41 | 3 |
| Narration lines with a verbless fragment | about 215 (54 in Chapter 8) | 3 |
| Narration in the past tense | 6 | 3 |
| Stage directions shown to the player | about 40 lines | 3 |
| Semicolons | 6 | 3 |
| Typos, grammar and spelling | 31 | 4 |
| Lines that appear more than once, word for word | 5 | 5 |
| Repeated phrases, jokes and beats | 27 | 5 |
| Lines that say a thing twice or explain the art | about 120 | 6 |
| Fight text that does not match the fight | 6 | 7 |
| Lines too long for a phone held upright | 13 | 8 |
| Slips inside Julia's own Chapter 1 lines | 14 | 9 |

"About" means counted by reading or by a rough rule, not exactly.

## 1. Facts that contradict the bible, or each other

### The five known ones

| # | Known problem | Finding |
|---|---|---|
| 1.1 | Babcia's "son" in the game, "mother's mother" in the docs | **Real, and the game also contradicts itself.** `babciaTable` (1362): "Her son alive, across from her". But `ch8_one_more` (16301) says of Pip's mother: "She has been a grandparent's daughter", which makes her Babcia's daughter. `08-character-reference-sheets.md` says Babcia is "Pip's mother's mother". Two against one for **daughter**. One word changes. Needs Julia's yes (RULINGS question 11). |
| 1.2 | "Six chairs" or five | **The game is consistent: five.** `tableChairs`, `giftGather`, `babciaTable`, and `ktPhoto` ("Five people squeezed into one photograph"). The docs still say six in five files (`art-asset-master-list.md` 595 and 615, `08-character-reference-sheets.md` 219, `10-visual-design-spec.md` 573 and 611, `visual-research-tracker.md` 264). One of them (615) says the sixth is "one empty for Erik", which contradicts "all filled". Five matches the people named. RULINGS question 2 is still open. |
| 1.3 | Old Chapter 3 names left over | **None.** No tracked file holds them; `tools/check.py` step 7a passes. Details that may still point at the real family are a separate, open question (RULINGS 37): "Scotsman" (1054, 12325), "a Scottish stew" (12510), the friends Mike and Jesse, Michel "and his brunette wife", Tuesdays, Bevois Valley. |
| 1.4 | Marta and Jan must not appear | **None in any line a player reads.** In the docs they appear where the rule itself is stated, and once as a real use: `ch01-playscript-extracted.md` line 49, a staging note. |
| 1.5 | Babcia and Dziadek call each other "Babciu" and "Dziadku" | **Right in the game.** `babciaCalls` (1363): "Dziadku." `dziadekKnows` (1364): "He's here, Babciu." Pip's "Babciu, jestem tutaj." matches. |

### Found in this pass

| # | Where | The contradiction | Suggested fix |
|---|---|---|---|
| 1.6 | 15735, `gateBabciaEarly`, 15894 | **Where the grandparents lived.** "His grandparents moved out months ago" and "Babcia and Dziadek live there now" say they lived in 2B with Pip and moved after he died. But at the new flat: "He knows this apartment as well as his own. Better, even." He has never been inside it. | Cut the "as well as his own" line. Needs Julia's yes on the reading. |
| 1.7 | 15735, `walkBack`, 16417 | The walk is "Two blocks. Three." one way, "the two blocks back", and "Two blocks away". | Two everywhere. |
| 1.8 | `lastOne` (1366) | "Pip has not been able to hold a fork since Bergen." He has carried a pan, a wine bottle, walnuts, a jar, a pot, a bag, an armful of leaves and a knife. In Bergen he never held a fork either: "The food hovers in the air." | Reword without the claim. |
| 1.9 | 11892, 13483, 12534 | **Ghost Physics: ghosts do not sit or kneel.** "Pip kneels beside her." "Iris … kneels." (the bible uses Iris kneeling as its own example of what not to write) "Sam at the head … He just sits there with them." | Reword each. |
| 1.10 | 16297 | Henrik and Erik: "Neither one quite solid." Henrik is alive. | Reword. |
| 1.11 | 13320 against the Chapter 5 hand-off | The *Lethe* "sank off the Horn of Africa", and the Mnemosyne "stalled above the wreck" while stopped off Saldanha Bay. Those are about 6,000 km apart. | "Sank off this coast." Needs Julia's yes. |
| 1.12 | Chapter 5 hand-off, `s5Door`, 13641 | The ship is "stopped off Saldanha Bay" with dead engines, yet there is "a dock" outside the hull door and Pip walks onto it. | Henrik: stopped *at* Saldanha Bay. |
| 1.13 | 13453 against `ship.keep` (904) | Iris's knife has a "mother-of-pearl handle", then "a worn handle". | Mother-of-pearl both times. |
| 1.14 | `ch5.parents` (1164) against 13324 | Pip: "She heard her mother's voice and knew it at once." Iris said it was her father's voice she had forgotten. | "his voice". |
| 1.15 | `riddle3` (1353) against 12534, 12579 | "An empty seat at the table." In Chapter 3 there are "Nine seats. All filled" and "The chair is always occupied." | Reword the answer. |
| 1.16 | 15786 to 15791, `mem7`, 15808 | **Five quotations nobody said.** The Shadow fight's memory cards put words in quotes and name a speaker: "Food carries the story…" is given to Henrik (it is narration); "A kitchen that remembers you." to Leida; "The unbroken chain of it." to Joana and Beatriz. | Quote only what was said, or drop the quotes. |
| 1.17 | 15619 against 16297 | Erik says "Papa," in Chapter 7 and "Hi, dad." in Chapter 8. | One word for both. Julia to choose. |
| 1.18 | `ship.henrik` (910), 12690 | Henrik: "Leida's cat. So she has sent someone to keep an eye on me." The bible: Pätu "belongs to no one" and the ship is her base, so Henrik knows her. (My line, Sprint 59.) Also "Pätu's family, if she'd stayed" about the cats of Istanbul: she is from Estonia. | Rewrite both. |
| 1.19 | 16309, `babciaTable` | "The name **they** used to call him": the bible says Filipek is "the diminutive only she ever used". And the pierogi are "her own grandmother's" in the game, "her own mother's" in the bible. | Follow the bible. |

Also one word for one thing: the game calls Pip's book a **notebook** on the page and on the ship (5 times) and a **journal** in the scenes (5 times, and the hint "reach into the journal"). Leida's memory is a "tin pail" and a "thin boy" in Chapter 2, and a "lunchbox" and a "starving boy" in Chapter 6. The Mamlambo is "it" six times and "he" twice in one scene.

## 2. Voice drift

Julia's playscript, counted: narration averages 10.5 words; 2 lines of 110 run over 25 words; no semicolon; no "somehow", "seems", "almost", "as if"; no sentence that says what someone feels.

The rest of the game drifts from that in three different ways, depending on who wrote the line and when.

**A. Scene narration in Chapters 2 to 8 reads as stage directions.** It was carried over from the old game, which was written before the playscript. It tells the artist what to draw and tells the player what to feel.
- Length: 76 narration lines run over 25 words. 41 of them are in Chapter 8, where 8 run over 40.
- Fragments for mood: "Tall. Cloaked. Hollow-faced." (12756) "Apron. Headscarf. Hands always wet." (12325)
- Labels: "ghost-translucent" and "translucent" 10 times, "amber" 8, "the Iris-family memory", "the potjie-child-fire memory", "a Pocong-fragment", "an infection-flicker".
- Feelings stated: "He is whole." "The dam breaks." "He has been home for less than a minute and he is already grieving." "He is not bad. He is lost."
- Dashes: 145 narration lines carry one, 26 carry two or more.

**B. The things-to-look-at lines (about 200, mine, all DRAFT) are one sentence written 200 times.** "[A thing]. Somebody has [done a small thing to it]."
- "Somebody" or "someone" 54 times. "Nobody" or "no one" 34.
- "as if" 14 times, "like a" 18, "the way a…" 8. Julia's playscript has one comparison in all.
- Objects with opinions: the stockpot mutters (three chapters running), the dill leans "like a cat", the embers argue, the valve "has given up", the life ring "would like to keep it that way".

**C. Nobody but Henrik and Pip has a voice of their own.**
- The cooks all teach the same way: "No no" 7 times and "Try again." 7 times across five kitchens. Three different people call Pip "ghost-boy". Three say "Oh. Oh,".
- The creatures are not funny. The Haldjas ("Show me what you are, ghost."), the Boitatá and the Shadow ("You're better at this than I expected." "Let's begin.") speak stock villain.
- Pip's answers to the Shadow are essays: "Growing up is not the only way to be carried forward." "Care for strangers is also legacy." He is eleven.
- The lesson is said aloud again and again. Julia's script says it once ("food carries the story of the person who made it"). After that: "Food keeps what people cannot." "Someone has cooked love into this pan." "An assembly line of love." "You're part of something very long." "This is the memory before all losses."

**By chapter:**

| Chapter | Closest to the playscript | Furthest |
|---|---|---|
| 1 | Julia's own lines | my look-at lines around them (pattern B) |
| 2 | the cooking scene | the pan vision and the altar (A) |
| 3 | Edie; Sam at the stove | the meal and after it: "The completeness of being the one who feeds them." |
| 4 | Pip at the door: "I died. I'm traveling. I collect recipes." | the square: all fragments |
| 5 | Iris: "Obviously." | the Mamlambo: "The Mamlambo has access — but Pip can reach back." |
| 6 | Tirta | everything after the Pocong's touch: "The infection lands." |
| 7 | Henrik's hand-off | the reunion, where each line of Erik's is said twice |
| 8 | "It's not fair." "I was just a boy." | nearly all the narration. It is the longest and the most explained chapter. |
| Ship | the chalkboards | "He says it like a man who had decided not to count on it." |

## 3. Convention breaks

The bible's rules: roman is narration, third person, present tense, active, in full sentences. Italic is Pip thinking, in the first person. Speech is in quotes.

1. **Speech marks, four ways.** Of 366 spoken lines: 268 in straight quotes ("), 87 in curly (“ ”), 5 in single quotes (12066, 12693, 12806, 12910, 13030), 5 in none (four of Julia's in Chapter 1; the grandmother at 14734), 1 with the marks reversed (10900). Julia's playscript uses curly. Speaker labels: `PIP'S MOTHER` has a straight apostrophe.
2. **Italic used for things that are not Pip's thoughts: 41 lines.**
   - 37 are the meal memories and visions of Chapters 2 to 8, set in italics. In Julia's Chapter 1 the memories are roman.
   - 3 narrate Pip from outside, in italics: "*Pip knows, suddenly, where this pan belongs.*" (11329) "*For a held second, Pip sees the kitchen through Sam's eyes.*" (12565) "*Then Pip is back at the doorway.*" (12570)
   - 1 narrates Henrik's feelings in italics (15619).
3. **Fragments.** About 215 narration lines have at least one verbless fragment of one to three words. 14 lines are three or more fragments in a row. (The bible allows none. Julia's own script does list sounds in order: "A pan drops. A man yelps.")
4. **Past tense in narration: 6.** "Kate set a small bowl aside for Pip" (12534). "He hadn't mentioned Henrik. Muhittin guessed." (13179) "The hand was a mother's. The moment was interrupted." (16091) "The person who was supposed to sit there did not come." (16093) "Under the cloth there was only ever a tired man." (`releaseFree`) "The Shuck stands … as if none of that had been his idea." (`shuckAfter`)
5. **Stage directions shown to the player, about 40 lines.** Camera words: "visible", "off-screen", "Seen through his eyes — looking up", "The last thing visible is…". Notes on staging: "not sitting, just close" (15631), "Not touching. Just close." (15356). The meter described: "His strength rises — a visible, real jump." (14080)
6. **The answers the player picks are in four different forms.** Spoken, in quotes ("Almost burnt. That's where the sweetness comes from."). Instructions (Mix the egg and breadcrumbs into the meat.). Stage directions (Say nothing. Pip is crying now.). Labels (Summon the potjie-child-fire memory — …).
7. **Fight hints change who they are talking to mid-line.** "She thinks Pip means the house harm. Slip into each lantern…" The first sentence is about Pip; the second is an order to the player.
8. **Semicolons: 6.** Three fight hints (`ch2.fightHint1`, `ch4.fightHint1`, `ch8.fightHint1`), and 14647, 15779, 16275.
9. **Three dots.** Typed as "..." 12 times in Chapters 3 to 7. Chapter 1 uses the single character "…" 14 times.

"You" for Pip in narration: none found. Exclamation marks in narration: none.

## 4. Typos, grammar and spelling

Outside Julia's own lines (hers are in section 9):

| Where | As it is | Problem |
|---|---|---|
| 15356 | "again— rather" | space missing before the dash |
| 15619 | ERIK: "Papa," | ends on a comma |
| 15804, 15805, 15808 | Say: ’Maybe that’s true.’ | both marks are closing marks |
| 16065 to 16072, `giftGather` | "small-Pip", "Small Pip", "small Pip" | one name, three spellings |
| `shelfJars`, `jarNote`, `pocongSealed` | "nightlight", "night-light" | two spellings |
| 12511 | SAM: "Loves him anyway." | "Love him anyway." |
| 12498 | "They're just where the limes are." | the sentence says nothing |
| 15489 | ERIK: "I'll see all of us." | does not parse |
| `pipIdea` (1277) | "spent the day at Joana and Beatriz's kitchen" | "in" |
| 16307 | "Not surprised, exactly. Recognized." | means "recognizing" |
| 13453 | "a small folding switchblade" for sharpening pencils | a switchblade is not a folding pencil knife. The bible says switchblade, so the word stays; "folding" can go. |
| 12517 | SAM: "He's been coming up to visit more before..." | trails off without meaning |
| 14652 | TIRTA: "Smell that. Bayi. The baby." | unclear what is the baby |
| 13555, 13614 | "He's trying to suck Pip's brain." "He cannot hold it." | the Mamlambo is "it" in the lines around them |

**Spelling is half British, half American.** colour 5, color 3. grey 3, gray 1. harbour 1, harbor 2. neighbour 1, neighbor 1. Then "labelled", "stencilled", "pencilled", "apologising" on one side and "favorite", "recognize", "traveling", "center" on the other. Julia's own lines are American. The British spellings are all in my look-at lines.

## 5. Repeats

**Word for word, more than once:**
- "The cart is too heavy, and Pip's hands pass through it." 3 places (7877, 8358, 8416).
- "*I wonder what that lump is. Maybe I don't want to know…*" 2 places (7928, 8015).
- "*It's so dark down here. Maybe I can fix the lights.*" 2 places (8410, 8460).
- HENRIK: "Babcia would be proud." twice in Chapter 8 (16281, 16386).
- The freezer line twice (`kFreezer`, `kFreezerAfter`): by design, the second adds a thought.

**The same joke or image, used again:**

| The repeat | Times | Where |
|---|---|---|
| Cleaning a thing "that is already clean" | 2 | Leida's table (`ctLeida`), Edie's glass (`bvEdie`) |
| The chair at the head of the table that nobody moves | 2 | `ctChair`, `k3Chair` |
| "the size of dinner plates" | 3 | the Shuck's prints, the Mamlambo's eyes, the Boitatá's eyes |
| A photograph of people squinting | 3 | `k3Photo`, `k4Photo`, `h7Photo` |
| Ladles "in order of size" | 2 | `g5Ladles`, `ship.rail` |
| A jar that glows "like a night-light" | 3 | `shelfJars`, `jarNote`, `pocongSealed` (and "a lamp left on" twice more) |
| "which is which" | 3 | `chantAfter`, `g5Jar`, `g6Jar` |
| "since Bergen" | 6 | Chapters 4, 6, 8 and the ship |
| The stockpot muttering | 3 | `kStove`, `g4Stove`, `g5Stove` |
| Henrik throws Pätu fish; "She catches it cleanly." | 2 | 13188, 14092 |
| Henrik: "That was kind of you." | 2 | 13187, 14092 |
| Henrik greets Pip with "You're back." | 3 | 13214, 14118, `ship.henrik` |
| Henrik starts on Henrietta and a bell or a radio cuts him off | 2 | 13187, 14752 |
| "Pätu walks to the door." | 3 | 11892, 11901, 13179 |
| Pätu "chest puffed out" | 2 | 15482, `walkBack` |
| Pätu "tail up" | 2 | `ship.henrik`, 15349 |
| Pätu head-butts a hand or a leg | 2 | 12910, 13319 |
| "She knows." and its cousins | 20 | every chapter; 7 in Chapter 8 |
| "His face changes." | 7 | Chapters 2, 4, 7, 8 |
| "nods" | 14 | 11 of them in Chapters 7 and 8 |
| "a beat", "a moment", "a long moment" | 11 | 4 in Chapter 3 |
| "does not say / ask / look" | 16 | every chapter |
| "Not X. Y." | 25 | "Not memory — taste." "not faded, not walked away. Gone" |
| "warm", "warmth", "warmer" | 41 | 12 in Chapter 8 |
| "small" | 46 | 10 in Chapter 5 |
| "ghost-boy" | 6 | Sam, Muhittin (4), Iris |
| "No no" / "Try again." from a cook | 7 / 7 | Chapters 2 to 7 |

Geraniums come back six times (Leida's cottage, then Babcia's sill). That one reads as meant, and is worth keeping.

## 6. Lines that say a thing twice, or explain what the art shows

About 120 lines. The commonest kinds, with the clearest cases. (The full list is every line the rewrite changes for this reason; `SCRIPT-REWRITE.md` will show each one.)

**Telling the player what a look or a silence means**
- "He says 'was' without a pause. Pip notices. He doesn't ask." (13099)
- "She has heard this story before. She loves it." (12519)
- "He says it not as a hope but as a knowing." "She does not phrase it as a question." (16310)
- "He doesn't know how to fix this. He looks devastated for his father." (15491)
- "She is letting him collect himself." (15066)
- "He says it like a man who had decided not to count on it." (`ship.henrik`)
- "Pätu lies down across the notebook, which is her way of saying it has had a long day." (`ship.aboard`)

**Saying it, then saying it again**
- "The Mnemosyne has stopped. The engines are quiet. The hull does not hum." (13312) Henrik has just said so, and `h5Engine` says it a fourth time.
- Iris's dining room is described in full four times (13458, 13471, 13476, 13614).
- "*Then Pip is back at the doorway.*" then "He is back at the doorway" (12570, 12579).
- "The cloth at his feet falls away entirely. He stands free." twice (14224, 14325).
- "They have been waiting." (16294, `sobbing`)
- "It has come for him specifically." (15725) Henrik said it in the hand-off.
- In the reunion Pip repeats each of Erik's lines in the same words, four times (15488 to 15494).
- "He knows every crack… He knows which deli… He knows the laundromat… He knows all of this." (15728)
- "The matches and Henrik's candle feel like a pair" (12329) and "They look as if they belong together" (`ship.keep`).

**Describing the picture**
- "The carpet is crimson. The portholes glow sea-blue." (12012)
- "Wooden plate. Sour cream. Potatoes. The table is long. The window full of geraniums." (11860)
- "Brick three-story walk-ups with iron fire escapes. Polish signs in shop windows." (15725)
- "The bed is made." (`ship.bed`)
- "Blond hair, blue eyes, fair skin, a slight gap between his front teeth, an open expression — caught laughing." (14780, and again at 15524)

**Stating the lesson**
- "He is whole." (16083) "*This is the memory before all losses.*" (16075)
- "The grief has not gone — but something is now held that was not held before. They will live, and they will live well." (16375)
- "He has a job now. He knows what to do." (16407)
- "The thing inside doesn't matter. What matters is the face leaning down." (15614)

**Instructions dressed as thoughts**
- "*The treat on the counter first, then back to him on the stool.*" (10693)

## 7. Fight text that does not match the fight

| # | Where | The text says | The fight does |
|---|---|---|---|
| 7.1 | `snackFirst` (928) | "one more knock he can take" | In Chapters 5 to 7 a snack gives two. |
| 7.2 | 15920, against `ch8.fightHint2` | A wrong answer: "The wire wraps further. The static rises." | Nothing gets worse. The hint itself says "A wrong one costs nothing." |
| 7.3 | 14967 | "A wooden bucket sits at the edge of the dock." | Three buckets hang over the dock on a hoist, and Pip tips them from inside. |
| 7.4 | 14310 | The Pocong: "Three knots. Three songs." | In Gentle there are two rounds, and the third knot is still drawn when the text says the cloth has fallen away. |
| 7.5 | 14310 | "Sing me something I can hold." | Pip shakes bamboo chimes. Nothing is sung. |
| 7.6 | 15946, 15948 | "Three wires are on the floor." "Six more wires have fallen." | Not checked in Gentle, where a round is left out. To be counted when the lines are rewritten. |

The other hints were checked against the code and match: the spider, the Haldjas, the Shuck, the Karakoncolos, the Mamlambo, the Boitatá, and what Gentle mode says it leaves out.

## 8. Too long for a phone held upright

Worked out from the stylesheet, not measured on a phone: held upright, the game is 320 points wide, the text box holds about 37 letters a line, and about six lines fit before the box runs off the top. That is roughly 220 letters of narration, or 185 after a speaker's name.

- **Narration over 220 letters: 10 lines.** 8 in Chapter 8 (`babciaTable` 342, 15779 329, 16365 302, `giftGather` 278, 16407 270, 16362 247, 16288 244, 16375 221), 2 in Chapter 7 (14933 237, 14868 233).
- **Speech over 185: 3.** Tirta twice (14647, 14649), Edie once (12325).
- The answers the player picks were not measured apart. Several run past 100 letters and come three at a time (16276, 15808).

Held sideways everything fits.

## 9. Inside Julia's own Chapter 1 lines

She has unlocked these for this pass. They are listed apart because they are hers, and because `tools/check.py` step 9 holds the game to the playscript word for word: changing any of them means changing the playscript file as well.

| Line | As it is | Note |
|---|---|---|
| 7880 | "Calling J Henriksen. You cart is blocking the stairs." | "Your". And "J" has a full stop on the clipboard. |
| 7801 | "Pip's hand goes through the door, then he goes through the door" | no full stop |
| 10900 | ”AAAAAAAA—“ | the two marks are the wrong way round |
| 8022 | "I'm … I'm… I'm DEAD." | the dots are spaced two ways |
| 7871 | "a hand held radio" | "handheld" |
| 8473 | "Oh woah" | "whoa" |
| 7793, 7868, 7871 | four of Pip's spoken lines | no speech marks |
| 11114, 11116 | Henrik's three lines on the deck | straight quotes; the rest of hers are curly |
| 7862 | "gazes at the moon from the big windows" | "through" |
| 10698 to 10708 | "Pip waits. Henrik does not say more." "He says nothing else about that." "He does not say more." | the same beat three times in one talk. Also "Henrik pauses." twice and "looks at the empty plate" twice. |
| 10933 | "The child laughs at something off-screen." "in profile, in half-shadow" | camera words |
| 10708 | "She bakes meatballs." | in Chapter 2 Leida fries them in butter, in the pan |
| playscript line 207 | "The ship docks in Tallinn next." | the game already says Käsmu; the playscript file does not |
| 7877 | the janitor is "J. Henriksen"; the cook is Henrik | two names one letter apart. Possibly meant. |

## 10. What each kind of fix will be

| Type | Fix in the rewrite |
|---|---|
| Contradictions | As the tables in section 1 say. Six need Julia's word first (below). |
| Stage-direction narration | Rewritten through the voice skill: short, present tense, one image. |
| Look-at lines | Rewritten so no two are built the same way. |
| Cooks and creatures | A way of speaking each, from the bible's note on them. |
| Speech marks | Curly double quotes everywhere. |
| Italic memories | Roman, as in Julia's Chapter 1. |
| Fragments, past tense, semicolons, three dots | Fixed line by line. |
| Spelling | American throughout. |
| Repeats | Each joke kept once, in the place it is best. |
| Fight text | Made to match the fight. No fight changes. |
| Long lines | Cut to fit, or split across two boxes within the four-line cap. |

## 11. Six things only Julia can settle

1. **Babcia: Pip's mother's mother, or his father's?** Suggested: his mother's. ("Her son" becomes "Her daughter".)
2. **Five chairs.** Suggested: five, and the six docs corrected.
3. **Did Babcia and Dziadek live with Pip in 2B and move after he died?** The game says so twice and denies it once. Suggested: yes.
4. **Your own Chapter 1 lines.** Suggested: fix the slips in section 9 and leave your wording alone. They are the standard every other line is measured against; if they are rewritten, there is no standard left.
5. **Erik: "Papa" or "Dad"?** Suggested: "Pappa", once in each chapter. It is the Norwegian.
6. **The *Lethe*:** may Iris say it sank "off this coast" and not "off the Horn of Africa"?

Still missing from the voice skill: Julia's own two lists, "lines I love" and "lines that sound wrong".
