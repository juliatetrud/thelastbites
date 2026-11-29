# Sprint 26: Henrik kitchen — Cinematics 4-6 (doubled first-taste), Nøkken story, journal handoff

## Goal

Implement the Ch1 kitchen sequence end-to-end: Pip's arrival (Cinematic 4), Henrik's first sighting and the "you can see me" beat (Cinematic 5), the doubled first-taste cinematic (Cinematic 6a — gravlaks → Henrik-with-grandfather memory; Cinematic 6b — lefse → Henrik-teaching-Erik memory), the Nøkken folktale told by Henrik with the "I think I saw it once" close, the next-port handoff naming Tallinn, and the kitchen-to-deck transition. Also: doc reconciliation patches retiring the single-cinematic version that drifted into `beats.md` and `dialogue.md`, plus the Sprint 25 #28 cabin entry door glow fix.

## Definition of done

Five stages with stop-and-report gates between each. One commit per stage.

- **Stage 0 — Doc reconciliation + cabin entry door glow.** Retire the single-cinematic version in `beats.md` and `dialogue.md`; reconcile with the doubled-cinematic 6a/6b structure in `01-story-bible.md` and `04-chapter-01-cabin-646.md`. Add Nøkken closing line "I think I saw it once" to `dialogue.md`. Patch `kitchen.md` open questions. Add the Cabin 646 entry door (x=120) warm-amber glow per Sprint 25 issue #28. Doc patches + the one-line door fix. Commit and stop.
- **Stage 1 — Kitchen room + Cinematic 4 (the arrival).** Build the kitchen room as a playable side-scrolling space. Pip drifts in via the descending stairs from the dark corridor. Plate of lefse-and-gravlaks visible on the counter with warm collect aura. Approach triggers Cinematic 4 (Pip hovers, takes bite, Henrik appears in doorway, freezes mid-scream). Commit and stop.
- **Stage 2 — Cinematic 5 (Henrik sits) + Cinematics 6a/6b (doubled first taste).** Henrik's sit-down sequence with Henrik's introductory Norwegian + inline translation. Pip's question "you can see me?" Henrik's "some questions wait." Then Cinematic 6a — kitchen shimmer, gravlaks bite, Henrik-with-grandfather memory. Internal crossfade. Then Cinematic 6b — lefse bite, Henrik-teaching-Erik memory (face partially hidden). Recipe added to notebook. Commit and stop.
- **Stage 3 — Bamsemums beat + Nøkken story.** Bamsemums collect (already shipped per Sprint 13 — verify still functional in new kitchen room). Henrik becomes inspectable on the stool post-collect. Inspect → Nøkken story dialogue (13 lines, drafted in `dialogue.md`, closing with "I think I saw it once"). Next-port handoff naming Tallinn and Leida. Commit and stop.
- **Stage 4 — Kitchen exit + GitHub issues.** Pip drifts toward the observation-deck transition. Deck itself is Sprint 27 — Stage 4 stubs the transition with a fade-to-black + "End of Sprint 26" screen. File Sprint 26 GitHub issues including the parent + any bugs/followups surfaced. Close Sprint 25 #28 (cabin entry door glow), now fixed in Stage 0. Commit and stop.

## Context from design docs

### Doubled cinematic structure locked

Per Julia 2026-05-23:

> Multiple cinematic moments in Ch1, sticking to the existing outline. Cinematic 6a — gravlaks taste → Henrik-with-grandfather memory. Cinematic 6b — lefse taste → Henrik-teaching-Erik memory (face partially hidden, load-bearing for Ch4).

This matches `01-story-bible.md` ("Doubled first-taste cinematic — gravlaks (6a, Henrik as boy with his grandfather) and lefse (6b, Henrik teaching young Erik, face partially hidden)") and `04-chapter-01-cabin-646.md` Beat 11 ("Cinematic 6a — Gravlaks taste" / "Cinematic 6b — Lefse taste"). The doubled structure is canonical.

The single-cinematic version that appeared in `beats.md` and `dialogue.md` (cited as "P1 Session 1 decision: single memory") is the version that drifted. Stage 0 retires that drift.

### Henrik's voice register — inline Norwegian throughout

Per Julia 2026-05-23:

> Henrik speaks English with a few Norwegian words sprinkled in. The Norwegian words can be translated in context — inline within the line itself, not as a separate translation line.

Example pattern:

> HENRIK: *"Sit. Sit, please. Du må være sulten — you must be hungry."*

The Norwegian phrase and its English clarification co-exist in a single dialogue line. The em-dash is the convention. This applies throughout Henrik's voice in Ch1 — including his existing introductory line in `dialogue.md` Beat 10, which is currently structured as a *line-pair* (two separate dialogue lines) and needs collapsing into the inline pattern.

**The existing line-pair from Beat 10:**

> HENRIK: *"…Så. Du er gutten fra hytte 646."*
> HENRIK: *"So. You are the boy from cabin 646."*

**Becomes (per Julia's call):**

> HENRIK: *"…Så. Du er gutten fra hytte 646 — so. You are the boy from cabin 646."*

This is the canonical pattern. Different from grandparents' Polish (no translation, player intuits) and the janitor's Norwegian mutter (no translation, atmospheric). Henrik is older, deliberately bilingual, and making sure Pip understands him.

### Nøkken story — folktale framing, "I think I saw it once" closing line

Per Julia 2026-05-23:

> Folktale frame, not autobiography. Henrik tells the story with emotional distance maintained throughout. Ends with "I think I saw it once" — single sentence carries the autobiographical weight without spelling it out.

The existing 10-line Nøkken draft in `dialogue.md` ends with the "walk the other way" instruction. The "I did not always listen to her" line stays as the pivot moment. Julia's "I think I saw it once" close goes *after* "walk the other way" as the final beat.

Final sequence:

> HENRIK: *"Listen carefully. And if you hear violins where there should be no violins — walk the other way."*
> *Henrik pauses.*
> HENRIK: *"I think I saw it once."*
> *He does not say more.*

### Cabin 646 entry door — warm-amber glow per Sprint 25 #28

Per Julia 2026-05-23 (resolving Sprint 25 issue #28):

> Option 1: cabin entry door at x=120 gets a warm-amber glow. Universal "glow means permeable" rule applied consistently.

This is a one-line code change in `drawCabin` (or wherever the entry door is drawn) — call `drawDoor` with `warm: true` for that door, matching how the hallway doors render warm post-grandparents.

### Kitchen spatial reference

From `design-docs/kitchen.md`:

- Side-scrolling room, ~960px wide (single ROOM_W).
- Three zones: left (Pip's arrival from stairs, x ~0-250), center (counter + Henrik's stool, x ~400-600), right (freezer doorway, x ~880).
- Pendant light over the counter is the only warm pool. Rest of kitchen in cool industrial shadow.
- Lefse-and-gravlaks plate at x ~450 on the counter.
- Henrik's stool at x ~400.
- Bamsemums bag at x ~520, half-hidden behind cutting board.
- Henrik emerges from freezer doorway at x ~880.
- Dropped pan lands at x ~750 after Henrik's freeze.

### Bamsemums beat — already shipped (Sprint 13), updated by Sprint 25

The Bamsemums collect verb tutorial is implemented per `beats.md` Beat 11b. Sprint 25 added the additional push to `cabinCollection.items`. Sprint 26 verifies both still work in the new kitchen-room context — doesn't reimplement.

### Observation deck — deferred to Sprint 27

`04-chapter-01-cabin-646.md` Beat 11c describes the observation deck (aurora, telescope, treat). Sprint 26 does **not** build the deck. Stage 4 stubs the kitchen→deck transition with a fade-to-black screen.

## Implementation notes

### Stage 0 — Doc reconciliation + cabin entry door glow

Five doc patches plus one code fix:

**0a — `beats.md` Beat 11 rewrite.** Currently describes single Cinematic 6 with "P1 Session 1 decision: single memory" note. Rewrite to match the doubled structure:

- Beat 11 splits into Cinematic 6a and Cinematic 6b.
- 6a: gravlaks bite → Henrik-with-grandfather memory (young Henrik, ~8 years old, watching grandfather cure salmon in a sunlit cottage kitchen).
- Internal crossfade between memories (one continuous cinematic, not two separate sequences).
- 6b: lefse bite → Henrik-teaching-Erik memory (older Henrik teaching young Erik, ~5-7, face partially hidden, in a different kitchen).
- Strike-through-retire the old "P1 Session 1 decision: single memory" note with a supersession pointer to the 2026-05-23 Decisions Log entry.

**0b — `dialogue.md` Beat 11 rewrite.** Currently describes single Cinematic 6 (`first-taste`) with seven lines. Rewrite to describe both 6a and 6b as a single continuous cinematic with internal crossfade:

- Cinematic 6 plays in two parts: gravlaks bite → grandfather memory → crossfade → lefse bite → Erik memory.
- The seven existing lines map across both halves. The first three "kitchen shimmers" / memory lines belong to 6a. The "Pip understands" italic block belongs to 6b. Stage 0 explicitly re-attributes which line plays during which half.
- The post-memory exchange (Pip asking "who was the boy") references the *second* memory specifically — *"I saw your grandfather. And then I saw — someone teaching a boy. Was that you?"* (per the existing `04-chapter-01-cabin-646.md` draft, which assumes the doubled structure).
- Strike-through-retire the "single memory, single cinematic" note.

**0c — `dialogue.md` Nøkken closing.** Find the Beat 11c Nøkken story. After the current closing line *"Listen carefully. And if you hear violins where there should be no violins — walk the other way."* add:

> *Henrik pauses.* (roman) — **NEW**
> HENRIK: *"I think I saw it once."* (roman, spoken) — **NEW**
> *He does not say more.* (roman) — **NEW**

Update the "Status: Ten newly-drafted lines" note to "Thirteen newly-drafted lines."

**0d — `dialogue.md` Henrik introductory line — collapse to inline.** Find Beat 10's line-pair:

> HENRIK: *"…Så. Du er gutten fra hytte 646."*
> HENRIK: *"So. You are the boy from cabin 646."*

Replace with single inline line:

> HENRIK: *"…Så. Du er gutten fra hytte 646 — so. You are the boy from cabin 646."*

This is the canonical Henrik-voice pattern. Apply the same pattern to any other Norwegian phrase Henrik speaks in Ch1 (audit `dialogue.md` for additional instances).

**0e — `kitchen.md` open questions resolved.**

1. **6a/6b chaining** — resolved: one continuous cinematic with internal crossfade. Returning to room-mode between bites would break the rhythm.
2. **Nøkken text-only vs. visual** — resolved: text-only.
3. **Lefse-vs-gravlaks Ch8 split** — resolved: doubled structure means both memories exist in Ch1. Ch8 climax uses gravlaks (the grandfather inheritance memory — deepest); Ch4 reveals Erik via lefse memory recognition. The provisional answer from the chapter outline stands.
4. **Kitchen dialogue structure** — resolved: auto-advancing cinematic for Beats 10-11 (through end of 6b); room-mode post-Beat-11b with Henrik inspectable for Nøkken story.
5. **Henrik's exit choreography** — flag. Henrik stays seated through the Nøkken story. Whether he appears on the deck separately or follows Pip is Sprint 27's call.

**0f — Cabin 646 entry door warm glow.** In `game/index.html`, find where `drawCabin` renders the entry door at x=120. Apply `warm: true` to that door call (or the equivalent visual treatment matching the hallway-side glow logic from Sprint 24). The door now glows warm-amber whenever Pip is in the cabin, signaling permeability per the Sprint 25 universal rule.

**0g — Decisions Log + Sprint History rows** in `06-roadmap-and-open-questions.md`:

Decisions Log entry:

> 2026-05-23 — **Ch1 kitchen canon locked + cabin entry door glow added (Sprint 26 Stage 0).** Doubled first-taste cinematic (6a gravlaks → grandfather memory; 6b lefse → Erik memory) confirmed canonical, matching `01-story-bible.md` and `04-chapter-01-cabin-646.md`. The "single memory" version that drifted into `beats.md` and `dialogue.md` is retired. Henrik's voice register: English with Norwegian words inline-translated via em-dash within the line. Nøkken story closes with "I think I saw it once" — single line carrying autobiographical weight without explicit reveal. Cabin 646 entry door (x=120) gains warm-amber glow per the universal "glow means permeable" rule established in Sprint 25 (resolves issue #28).

Sprint History row for Sprint 26 (completed at end of Stage 4 with all commit SHAs).

**Commit message:** `Sprint 26 Stage 0: doc reconciliation (doubled cinematic canonical), Nøkken closing line, Henrik inline-translation, cabin entry door glow.`

Stop and report. Julia confirms the rewrites read correctly before Stage 1 codes anything.

### Stage 1 — Kitchen room + Cinematic 4

**Room setup:**

- `rooms.kitchen` already exists per Sprint 20 (placeholder). Expand from placeholder to playable.
- Width: 960px (ROOM_W). Side-scrolling.
- Pip entry from left (stairwell at x ~0). Pip drifts down-right from x ~80 toward the counter at x ~450.
- Counter visual along the back wall, center (x ~350-600).
- Pendant light at x ~475 (over counter). Warm radial pool on counter and floor below.
- Stool at x ~400, on the player side of the counter. Empty pre-Beat-10.
- Freezer doorway at x ~880, dim, cool back-light visible.
- Hanging copper pots above counter, decorative.
- Cool industrial palette: walls in deep cool-greens/blues, floor in cool-grey tile pattern.
- Ambient ceiling lit only by the pendant pool — rest of room in deep shadow per `kitchen.md` lighting spec.

**The plate of lefse-and-gravlaks:**

- Position x=450 on counter (y ~ FLOOR_Y - 50).
- Visual: small composed plate, lefse rounds, gravlaks slices, Norwegian pickles to the side.
- Aura: breadcrumb-elevated warm collect aura (the chapter's first non-grief-coded breadcrumb).
- Interaction: approaching within proximity trigger range fires Cinematic 4. Pip cannot `↓` collect this plate — proximity triggers cinematic.

**Cinematic 4 — `CINEMATIC_SCRIPTS.kitchen-meeting`:**

Per `beats.md` Beat 9. Sequence:

1. Pip drifts onto the counter (animated rise, ~0.8s, scripted).
2. The plate of food hovers slightly off the counter (lifted with Pip).
3. Italic narration block:
   > *Pip cannot remember the last time he ate. Maybe he never has, now. Maybe this is the first time.*
   > *He takes a bite.*
   > *The food hovers in the air.*
   > *Behind him, a sound. A pan dropped. A man's voice.*
4. Henrik sprite appears at x=880 (freezer doorway).
5. Henrik drops a pan (visual: pan falls, lands on floor at x=750 with a small bounce — pan stays on the floor for the rest of the kitchen scene).
6. Henrik freezes mid-scream:
   > HENRIK: *AAAAAAAAA—*
7. Cinematic cuts on the scream — transitions immediately to Cinematic 5.

**State changes at Cinematic 4 end:**
- `cinematic.played.add('kitchen-meeting')`
- `chapterState.henrikMet: false → true`

**Commit message:** `Sprint 26 Stage 1: kitchen room + Cinematic 4 (arrival + Henrik freeze).`

Stop and report. Julia verifies: walk through dark corridor → stairs → kitchen → approach plate → Cinematic 4 plays → ends on Henrik's frozen scream.

### Stage 2 — Cinematic 5 + doubled Cinematic 6 (6a + 6b)

**Cinematic 5 — `CINEMATIC_SCRIPTS.henrik-sits-down`:**

Per `beats.md` Beat 10 and `dialogue.md` Beat 10 (with the Stage 0 inline-translation rewrite). Henrik's animation sequence:

1. Scream cuts off mid-sound (instantaneous cut from Cinematic 4 end).
2. Henrik freezes, mouth still open. Slow stillness, ~1s.
3. Henrik crosses himself slowly. Whispers in Norwegian (no spoken-line; visual register: lips moving, no text).
4. Henrik walks across the kitchen to the stool at x=400. ~2s. Camera follows.
5. Henrik sits. Heavy, slow.
6. Dialogue plays per the Stage 0-revised `dialogue.md`:
   > HENRIK: *"…Så. Du er gutten fra hytte 646 — so. You are the boy from cabin 646."*
   > PIP: *"…you can see me?"*
   > HENRIK: *"Yes. Don't ask why. Not today."*
   > *Henrik looks at the food, still hovering.*
   > HENRIK: *"Your grandmother. She told me, last night, in the dining room. She said you would have loved this. That you collected meals like other boys collect stamps."*
   > HENRIK: *"Lefse. Gravlaks. The pickles too — don't skip the pickles."*
   > HENRIK: *"Eat. Tell me if it's as good as she promised."*
   > *He slides the plate toward Pip.*
   > PIP: *"…how can you see me, when no one else can?"*
   > *Henrik does not answer immediately. He looks at the food. He looks at Pip.*
   > HENRIK: *"Some questions wait. Eat first."*

After Henrik's final line, the cinematic transitions directly to Cinematic 6a (no gap, no player input between).

**Cinematic 6 — doubled, internal crossfade — `CINEMATIC_SCRIPTS.first-taste`:**

Per `04-chapter-01-cabin-646.md` Beat 11 (doubled structure). One cinematic, two halves, internal crossfade between memories:

**Part 1 — Cinematic 6a (gravlaks → grandfather memory):**

1. *Pip takes a bite of the gravlaks.* (roman)
2. *The kitchen shimmers.* (roman) — visual: lighting fades to memory lighting (brighter, sunlit per `03-art-and-aesthetic.md`).
3. *A young Norwegian boy in a cottage kitchen, watching an old man's hands cure salmon. Sun through a window. The smell of dill. The boy is Henrik, decades ago. The man is his grandfather.* (roman) — the 6a memory visual. Young Henrik (~8) watching grandfather's hands.
4. *And Pip understands, for the first time, that food carries the story of the person who made it.* (italic)

**Internal crossfade** — memory lighting holds; sun-through-window fades; new kitchen fades in. ~0.8s.

**Part 2 — Cinematic 6b (lefse → Erik memory):**

5. *Pip takes a bite of the lefse.* (roman)
6. *A different kitchen now. Different time.* (roman)
7. *An older Henrik — recognizably grown — teaching a young boy to make the same lefse, the same gravlaks. The child's face is partially seen — turned away, in profile, in half-shadow. The child laughs at something off-screen.* (roman) — Erik's face is partially obscured per the critical art note.
8. *That every meal is a love letter from someone, to someone.* (italic)
9. *That if he can taste enough of them — really taste — he might learn the world.* (italic)
10. *The memory fades.* (roman) — kitchen lighting returns.

**Post-memory exchange** (per `04-chapter-01-cabin-646.md` Beat 11):

> PIP: *I saw… I saw your grandfather. And then I saw — someone teaching a boy. Was that you?*
> HENRIK: *…yes.*
> PIP: *Who was the boy?*
> *A pause. Henrik looks at the empty plate.*
> HENRIK: *Someone I loved.*
> *Pip waits. Henrik does not say more.*
> PIP: *…how does it work, Henrik? When I taste?*
> HENRIK: *Because you needed to. The dead see what they need to see.*
> PIP: *Will it always do that?*
> HENRIK: *I think, perhaps, yes. I think that is what you are now.*

After this exchange, recipe added to notebook. HUD notification: *"Recipe learned: Norwegian lefse and gravlaks (with Norwegian pickles)."*

**State changes at Cinematic 6 end:**
- `cinematic.played.add('first-taste')`
- `chapterState.firstTasteSeen: false → true`
- Notebook gains Recipes entry.

**Commit message:** `Sprint 26 Stage 2: Cinematic 5 (Henrik sits) + doubled Cinematic 6 (6a grandfather, 6b Erik).`

Stop and report. Julia verifies: post-Cinematic-4, sequence plays through Henrik's sit-down → 6a grandfather memory → crossfade → 6b Erik memory → post-memory dialogue. Erik's face is partially obscured.

### Stage 3 — Bamsemums beat + Nøkken story

**3a — Bamsemums verification.**

The Bamsemums collect mechanic exists per Sprint 13 and was extended by Sprint 25. Verify it still works in the new kitchen room:

- `kitchenObjects` includes Bamsemums at x=520.
- Approaching fires proximity narration:
  > *A small bag of Bamsemums, foam-and-chocolate bears, sits on the counter. Henrik didn't say they were for him. They are.*
  > *He could pocket this. ↓ to collect. He'll find it later in his notebook.*
- `↓` collects, tweens to notebook icon, refills stomach +10, adds notebook Items entry.
- Sprint 25 integration: collected Bamsemums adds to `cabinCollection.items`. Returning to Cabin 646 shows Bamsemums at its hand-placed position (x=340, low shelf).
- Post-collect: Bamsemums sprite removed from kitchen.
- `chapterState.bamsemumsCollected: false → true`.

**3b — Henrik becomes inspectable.**

After Bamsemums collected, Henrik (still seated on the stool at x=400) becomes inspectable. Add to `kitchenObjects`:

```
{
  id: 'kitchen-henrik',
  x: 400,
  sparkleY: ~ stool seat height,
  get node() {
    if (!chapterState.bamsemumsCollected) return null;
    if (chapterState.nokkenStoryHeard) return /* repeat node: just the Tallinn handoff or a single closing line */;
    return /* Nøkken story node */;
  },
}
```

The pre-Bamsemums null prevents Pip from triggering the story before the collect tutorial completes.

**3c — Nøkken story dialogue.**

Per `dialogue.md` Beat 11c (with Stage 0 closing-line additions). Full sequence on inspect:

Opening:
> HENRIK: *"You'll be going on, soon. The ship docks again tonight."*
> HENRIK: *"Before you go. Let me tell you a story."*

Story (auto-advance, one line at a time, Space to continue):
> HENRIK: *"There is a thing that lives in dark water."*
> HENRIK: *"My grandmother told me about it. Her grandmother told her."*
> HENRIK: *"It plays the violin. Beautiful. So beautiful you walk toward the water without knowing you are walking."*
> HENRIK: *"It is called the Nøkken."*
> HENRIK: *"My grandmother said: if you hear violins where there should be no violins, you cover your ears. You walk the other way. You do not look."*
> *Henrik pauses. He looks at the empty plate.*
> HENRIK: *"I did not always listen to her."*
> *He says nothing else about that.*
> HENRIK: *"You will see strange things, Pip. Some of them are stories. Some of them are real. The dead see what the living cannot, and not all of it is gentle."*
> HENRIK: *"Listen carefully. And if you hear violins where there should be no violins — walk the other way."*
> *Henrik pauses.*
> HENRIK: *"I think I saw it once."*
> *He does not say more.*

Next-port handoff (auto-plays):
> HENRIK: *"The ship docks in Tallinn next. Estonia. There's a chef I want you to meet — her name is Leida. She bakes meatballs. Kodused kotletid — homemade cutlets."*
> HENRIK: *"She does not know about the Nøkken. But she knows about other things."*
> HENRIK: *"Find her. Tell her Henrik sent you."*

(Note: the Tallinn line has been adjusted to inline-translate *kodused kotletid* per Henrik's voice convention.)

**Visual register during Nøkken story:** Henrik's idle animation slows slightly. The pendant pulse over the counter dims by ~10% during the story (subtle "the room listens" effect). After "I did not always listen to her," a 1.5s typewriter pause before the next line.

**State changes:**
- `chapterState.nokkenStoryHeard: false → true`
- Henrik's inspect node returns to a simple repeat node after the story plays.

**Commit message:** `Sprint 26 Stage 3: Bamsemums verification + Nøkken story + Tallinn handoff.`

Stop and report. Julia verifies: collect Bamsemums → Henrik inspectable → 13-line Nøkken story plays through "I think I saw it once" → Tallinn handoff lands. Cabin 646 return-visit shows Bamsemums at hand-placed position.

### Stage 4 — Kitchen exit + GitHub issues

**4a — Kitchen-to-deck transition stub.**

Pip can drift right from the stool past Henrik toward a deck-stairs visual at x ~880-960. Walking into the trigger zone fires a transition.

Stub implementation: fade-to-black + center-screen text *"End of Sprint 26 — observation deck in Sprint 27."* Player can refresh to restart.

Trigger gated on `chapterState.nokkenStoryHeard === true`. Pre-story, the deck-stairs visual exists but doesn't trigger.

**4b — Sprint 26 GitHub issues.**

Using `gh` against `juliatetrud/thelastbites`:

1. **[Sprint 26] parent issue.** Labels: `sprint`, `chapter-1`. Body links the five stage commits.
2. **Close Sprint 25 #28** (cabin entry door glow) — fixed in Stage 0, commit reference.
3. **Any bugs surfaced** during Stage 1-3 verification — file with `bug` label.
4. **Flagged-followups:**
   - "Observation deck implementation" — `flagged-followup`, `chapter-1`. Sprint 27 scope.
   - "Cinematic 7 (dock farewell) + Cinematic 8 (notebook handoff)" — `flagged-followup`, `chapter-1`. Sprint 27/28 scope.
   - "Henrik's exit choreography post-Nøkken" — `open-question`, `chapter-1`. Sprint 27 resolves.
   - "Recipe HUD notification final copy" — `open-question`, `chapter-1`.
   - "Erik age lock — 5 vs 6 vs 7" — `open-question`, `chapter-1`. The current dialogue says "five or six," `kitchen.md` says "5-7."

**Commit message for Stage 4:** `Sprint 26 Stage 4: kitchen-to-deck transition stub + GitHub issues.`

Final report covers: stage commits, issues created and closed, any open questions, confirmation no downloads/installs occurred.

## Files to create or modify

**Stage 0:**
- `design-docs/beats.md` — Beat 11 rewrite (single → doubled).
- `design-docs/dialogue.md` — Beat 11 rewrite, Beat 10 Henrik line collapse, Nøkken closing lines added.
- `design-docs/kitchen.md` — open questions resolved.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint 26 row + Decisions Log entry.
- `game/index.html` — Cabin 646 entry door at x=120 gains warm-amber glow (single-line fix in `drawCabin` or equivalent).

**Stage 1:**
- `game/index.html` — `rooms.kitchen` expanded from placeholder; kitchen draw function; lefse-and-gravlaks plate; pendant light + counter; Henrik freezer-doorway spawn; Cinematic 4 script; dropped-pan prop.

**Stage 2:**
- `game/index.html` — Cinematic 5 (Henrik sit + dialogue, inline-translation pattern); Cinematic 6 with internal crossfade between 6a (gravlaks/grandfather) and 6b (lefse/Erik); recipe notebook entry.

**Stage 3:**
- `game/index.html` — Henrik inspectable node; Nøkken story dialogue node (16 lines incl. Tallinn handoff); state tracking.

**Stage 4:**
- `game/index.html` — kitchen-to-deck transition trigger; stub fade-to-black screen.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint 26 Sprint History row completed.
- GitHub Issues via `gh` against own repo only.

## Out of scope

- Observation deck implementation (Sprint 27).
- Cinematic 7 (dock farewell) and Cinematic 8 (notebook handoff) — both happen on the deck.
- Nøkken glimpse in the harbor water (Sprint 27 — happens after the farewell, on the deck).
- Erik character design beyond the partially-hidden constraint.
- The candle handoff Henrik gives Pip (Beat 13 / Sprint 27).
- Any new commissioned art. Sprint 26 uses procedural draws.
- Visual cutaway for the Nøkken story — folktale text-only per Julia's call.
- Erik face-reveal logic for Ch4. Erik's face stays partially hidden.
- Any character integration beyond Henrik. The kitchen is Pip + Henrik only in Ch1.

## Test checklist

### Stage 0
- [ ] `beats.md` Beat 11 describes Cinematics 6a and 6b (not single Cinematic 6)
- [ ] `dialogue.md` Beat 11 describes the doubled structure with internal crossfade
- [ ] `dialogue.md` Beat 10 Henrik introductory line is inline-translated (single line, not pair)
- [ ] Nøkken story in `dialogue.md` ends with "I think I saw it once" + "He does not say more" + Henrik pause
- [ ] `kitchen.md` open questions resolved or flagged
- [ ] Decisions Log entry added
- [ ] Cabin 646 entry door at x=120 glows warm-amber in browser

### Stage 1
- [ ] Walking through dark corridor → stairs → kitchen room
- [ ] Kitchen has pendant light, counter, stool, freezer doorway
- [ ] Plate of lefse-and-gravlaks visible on counter at x ~450 with warm collect aura
- [ ] Approaching plate fires Cinematic 4
- [ ] Cinematic 4 plays through: Pip rises, food hovers, narration, Henrik appears, drops pan, freezes mid-scream
- [ ] Cinematic ends on Henrik's frozen scream; transitions to Cinematic 5

### Stage 2
- [ ] Cinematic 5 plays Henrik's freeze → cross-himself → walk to stool → sit
- [ ] Henrik's Norwegian opening is inline-translated in a single line
- [ ] Dialogue plays through to "Some questions wait. Eat first."
- [ ] Cinematic 6a fires: gravlaks bite, kitchen shimmer, grandfather memory, italic line about food carrying the story
- [ ] Internal crossfade between 6a and 6b reads cleanly (no jarring cut)
- [ ] Cinematic 6b fires: lefse bite, Erik memory, italic block (love letter, learn the world)
- [ ] Erik's face is partially obscured per the art constraint
- [ ] Post-memory exchange plays: "I saw your grandfather. And then I saw — someone teaching a boy. Was that you?" → etc.
- [ ] Recipe notification fires after final line
- [ ] Notebook gains Recipes entry: lefse-and-gravlaks
- [ ] Player has room-mode control after Cinematic 6 ends

### Stage 3
- [ ] Bamsemums bag visible on counter at x ~520
- [ ] `↓` collect mechanic still works
- [ ] Bamsemums adds notebook Items entry
- [ ] Bamsemums adds to `cabinCollection.items` (Sprint 25 integration verified)
- [ ] Returning to Cabin 646 shows Bamsemums at locked placement position
- [ ] Pre-Bamsemums-collected: inspecting Henrik does nothing
- [ ] Post-Bamsemums-collected: inspecting Henrik fires Nøkken story opening
- [ ] All 13 Nøkken story lines play in order
- [ ] "I think I saw it once" lands as the closing line before "He does not say more"
- [ ] Tallinn handoff plays after story, with *kodused kotletid* inline-translated
- [ ] Henrik's inspect node returns simpler repeat-state after story heard

### Stage 4
- [ ] Pip can walk right past Henrik post-story
- [ ] Deck-transition trigger at right edge of kitchen
- [ ] Pre-Nøkken-heard: trigger does nothing
- [ ] Post-Nøkken-heard: trigger fires fade-to-black "End of Sprint 26" screen
- [ ] Sprint 26 parent issue exists
- [ ] Sprint 25 #28 closed with Stage 0 commit reference
- [ ] Any new bugs/followups filed
- [ ] No downloads, installs, or external fetches occurred

## Report back

Each stage produces its own report with commit SHA. Final Stage 4 report covers all five stages, issues created/closed, open questions surfaced, and confirmation no external fetches occurred.

## Open questions surfaced during drafting

Filed as Stage 4 GitHub issues:

1. **Henrik's exit choreography post-Nøkken** — does Henrik stay seated through Sprint 26 and appear separately on the deck, or does he follow Pip? Sprint 27 decides.
2. **Recipe HUD notification final copy** — current draft: *"Recipe learned: Norwegian lefse and gravlaks (with Norwegian pickles)."* Lock or revise.
3. **Erik's age** — "five or six" per dialogue draft, "5-7" per `kitchen.md`. Lock single age in Stage 2 implementation.
