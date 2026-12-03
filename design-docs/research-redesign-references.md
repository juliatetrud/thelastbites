# The Last Bites redesign: reference research

*28 Nov 2026. Each reference is credited and linked where it appears. The design proposal in section 6 is my own synthesis and has no outside source.*

## 1. Decisions Julia made today (add to the Decisions Log in doc 06)

These replace locked entries in doc 06 and `02-game-design.md`.

- **Pip fights the creatures.** Each chapter has a real-time, side-scrolling boss fight. This replaces "no combat, no fail states."
- **Losing a fight:** Pip fades and re-forms at the start of the fight. No lives, no lost progress.
- **Midgame power:** halfway through the game, Pip gains enough energy to possess a creature, chant a spell, and seal it in a bottle, jar or similar container.
- **Creatures are a mix:** some really evil, some mischievous, some misguided. This replaces "grieving spirits to outwit or appease, not defeat."
- **Meals stay.** After each fight the cook feeds Pip and he gains the memory, so the Chapter 8 ending and the locked final line are kept.
- **Pip's art stays the same:** the smooth arc/bezier ghost silhouette.
- **The world becomes a detailed side-scroller** with new environment art.

Still to decide: see section 7.

---

## 2. Setting and tone: ships, boats, the dead

**Little Nightmares** — Tarsier Studios, 2017 ([Wikipedia](https://en.wikipedia.org/wiki/Little_Nightmares); [PC Gamer review](https://www.pcgamer.com/little-nightmares-review/))
A small child moves through The Maw, a huge vessel, in a side-on 2.5D view. Its kitchen has two grotesque chef antagonists. Reviewers praised the atmosphere, art design and sound.
- *Take:* scale (a tiny figure inside a huge ship), rooms that read as separate set pieces, and how a ship's interior can carry dread.
- *Leave:* the grotesque body horror and the meat imagery. Your chefs are the warm centre of each chapter, and the reversal is the point.

**Spiritfarer** — Thunder Lotus, 2020 ([Steam page](https://store.steampowered.com/app/972660/); [PC Gamer](https://www.pcgamer.com/spiritfarer-review/))
A ferry master sails a boat with a kitchen and cooks for spirits before releasing them into the afterlife. Hand-drawn, not pixel art.
- *Take:* the closest emotional match to your game: food as care, a boat as home, and letting go as the ending. Also how it keeps the tone warm around death.
- *Use for:* Henrik's kitchen and the meal-and-memory beat after each fight.

**Dredge** — Black Salt Games, 2023 ([Game Developer, GCAP talk](https://www.gamedeveloper.com/production/leveraging-the-unseen-to-turn-players-worst-fears-against-them-in-dredge); [Unity interview](https://unity.com/resources/crafting-dredge-cozy-atmospheric-horror))
A fishing boat game with eldritch creatures. Its art director said the team aimed for "unsettling" rather than jump-scare horror. 3D, not pixel art.
- *Take:* "cozy horror." What you can't see and what you can hear do the scaring. Use it for port waters, fog and night crossings.

## 3. Detailed pixel worlds

**Owlboy** — D-Pad Studio, 2016 ([Game Developer interview](https://www.gamedeveloper.com/art/using-graphics-to-express-character-and-theme-in-i-owlboy-i-); [Wikipedia](https://en.wikipedia.org/wiki/Owlboy))
Called "hi-bit": very detailed, richly animated pixel art without the retro limits. Art director Simon Andersen builds characters from shapes and colours so each is easy to identify.
- *Take:* the target density for the new world art, with limited colour sets per object and no visible tiling. Its shape-and-colour rule also supports keeping Pip as a smooth silhouette against a pixel world: he reads because he is a different kind of shape.

**From the earlier plan (named from memory and not re-checked today):** *Kingdom: New Lands* for parallax and light on water at ports; *The Last Door* for coarse pixels with sound doing the scaring; *Return of the Obra Dinn* as a ship of the dead with one consistent render rule.

## 4. Boss fights

**Hollow Knight / Silksong** — Team Cherry ([Silksong boss design interview, GamesRadar+](https://www.gamesradar.com/games/platformer/compared-to-hollow-knight-silksong-reworked-how-the-bosses-pick-their-attacks-and-suddenly-i-realize-why-i-got-crushed-so-often))
Widely cited as the model for fair bosses: every attack has a clear tell and a deliberate counter.
- *Take:* every creature attack gets a wind-up the player can learn. That is how a fight stays frightening without being cruel.

**Cuphead** — Studio MDHR ([Cuphead Wiki boss list](https://cuphead.wiki.gg/wiki/List_of_Bosses))
Built almost entirely around multi-phase bosses that change form and attack pattern as they take damage. Bosses have no mid-fight checkpoints.
- *Take:* 2–3 phases per creature, each one revealing more of who the creature is. Its "simple mode," which drops a phase, is a model for an easier setting.
- *Leave:* its difficulty. Your audience comes from a recipe site.

## 5. Possess, seal, collect

**Ender Lilies: Quietus of the Knights** — Live Wire / Adglobe, 2021 ([Siliconera](https://www.siliconera.com/ender-lilies-will-be-a-metroidvania-where-defeated-bosses-become-allies/); [RPGFan review](https://www.rpgfan.com/review/ender-lillies-quietus-of-the-knights/))
A fragile girl in a side-scroller. She purifies the corrupted bosses she defeats, and they fight for her. Each boss gives a new power. Dying sends you back with unlimited lives.
- *Take:* the closest match to your midgame turn. A small, gentle protagonist who wins by taking in what she defeats. Also how defeat can feel bittersweet.

**Ghost Trick: Phantom Detective** — Capcom / Shu Takumi, 2010 ([Wikipedia](https://en.wikipedia.org/wiki/Ghost_Trick:_Phantom_Detective); [Kotaku](https://kotaku.com/ghost-trick-brilliantly-turned-regret-and-the-supernatu-1835661804))
A dead protagonist possesses objects and "tricks" them. It turns a horror element, possession, into a playful core mechanic.
- *Take:* possession as something a ghost does cleverly, not violently. Also worth reading for a dead protagonist piecing together how he died.

**Luigi's Mansion** — Nintendo, 2001 ([Wikipedia](https://en.wikipedia.org/wiki/Luigi%27s_Mansion); [Super Mario Wiki](https://www.mariowiki.com/Luigi%27s_Mansion_(Nintendo_GameCube)))
Stun a ghost with the flashlight to reveal its heart, then vacuum it in as its hit points drain. Captured portrait ghosts are later restored to their paintings in a gallery, and one ghost asks to be captured so she can return to her portrait in peace.
- *Take:* the closest match to the bottle. A two-step capture (weaken, then seal), a shelf of captured creatures, and a capture that can be a kindness.

## 6. Proposed shape for Pip (my own synthesis, unsourced)

**The fight loop, Chapters 1–4: Pip can only survive and outwit.** He dodges telegraphed attacks and uses the room against the creature, such as knocking down a lamp or shutting a hatch. The fight ends when the creature is driven off, weakened or calmed, and then the cook feeds him.

**The turn at the midpoint (end of Chapter 4).** The memories Pip has gathered give him enough energy to possess. Henrik could teach the chant, which keeps him as the mentor.

**Chapters 5–8: three steps.** Weaken (fight phases), then possess (Pip slips inside the creature; a short beat where he sees through its eyes), then chant and seal into a container that belongs to that chapter's kitchen: a preserving jar, a spice tin, a bottle.

**Your three creature types give three different endings when sealed:**
- *Evil:* sealed for good. The jar stays dark on the shelf.
- *Mischievous:* sealed, then let out later as a small helper or joke, like Ender Lilies' allies.
- *Misguided:* seeing through its eyes during possession shows Pip why it went wrong, so the seal reads as rest. Released at peace in Chapter 8, like Luigi's portraits.

The jars line a shelf in Cabin 646 next to the existing collection room.

**Tone guardrails worth keeping:** no gore, every attack telegraphed, retry from the fight's start, and fear from anticipation. The Guide's "gentle horror" line can become "frightening, never cruel."

## 7. Open questions for the Guide and script rewrite

1. **The midpoint.** Does the possess-and-seal power arrive at the end of Chapter 4 (exactly halfway through 8), or in Chapter 5?
2. **Does Chapter 1 have a fight?** Today it is mostly cabin, mirror and dark corridor, with the shadow and the echo-spider.
3. **Which creatures are evil, mischievous or misguided,** chapter by chapter, starting with the Haldjas. Today she's a kindly house-spirit who stays with Leida.
4. **Who teaches the chant?** Henrik, a cook, or Pip discovering it himself.
5. **Do memories still drive the finale alone, or do the jars play a part?** For example, releasing the misguided ones before Pip crosses over.
6. **Pip's attack in Chapters 1–4.** Pure dodge-and-outwit, or a small ghostly push or "boo" (the game already has a boop)?
7. **Difficulty setting.** One difficulty, or an easier option that drops a phase?
8. **Henrik's rule.** "Taste the world properly and the door will open" may need a second clause about the creatures.

## 8. Next step: redo the scene

Proposed: **proof slice v2.** Rebuild the Ch2 lower deck as a detailed, Owlboy-density pixel environment with Pip unchanged, and prototype one boss fight end to end (telegraphs, phases, retry, then the meal). That tests the new art and the new core loop together before the rewrite sprints are planned.
