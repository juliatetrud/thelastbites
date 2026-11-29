# Sprint 19: P1 Session 1 doc patch — canonical updates from Ch1 rooms decisions

## Goal

Patch the canonical design docs with decisions settled during P1 Session 1 (the per-room design pass for Chapter 1). No code changes. All updates are markdown patches to design-docs, plus one cleanup row in `art-asset-list.md`.

## Definition of done

- `01-story-bible.md` gains two new short subsections: one establishing the **one-pest-per-chapter** rule (with Ch1 = echo-mice locked) and one establishing **multilingual dialogue** as a canonical pattern (with Polish for Babcia/Dziadek in Ch1, foreshadowing Estonian/Turkish/Indonesian/etc. in later chapters)
- `03-art-and-aesthetic.md` gains a short subsection noting that the **aurora is visible chapter-wide in Ch1** — through the cabin porthole, the grandparents' cabin window, the hallway portholes, and the observation deck's wide viewport. The deck is the most-visible instance, not the exclusive one
- `04-chapter-01-cabin-646.md` is updated with the following room-specific decisions:
  - **Cabin 646** gains a small writing desk and a washstand (period-appropriate furniture)
  - **Cabin 646's bed** gains a drawer underneath; the cabin treat (Smørbukk per Sprint 12 suggestion) lives in the drawer
  - **Cabin 646's child's drawing** becomes inspectable, with a small Pip-narration line about Babcia packing it
  - **Cabin 646's porthole** is updated to include a faint aurora reflection in addition to the existing stars-and-water scene
  - **The hallway's debug Bamsemums** is promoted to a canonical hallway treat with proper placement and lore (replacing the developer artifact with a real find)
  - **The hallway's wall decor** gains inspectability on at least two pieces (the ship photograph and the navigational chart of the North Sea recommended)
  - **The hallway's bulletin board** is confirmed as a real visual asset (not just inspection text without a drawn object) — the doc should specify a world-x position and a small framed wooden board with the "WELCOME ABOARD THE MNEMOSYNE" header rendered visibly
  - **The hallway's far-right dark zone** gains a descending staircase visual treatment — readable as "this is where you go next, but not yet"
  - **The hallway's grandparents'-cabin-window/porthole/etc.** all show faint aurora reflection (per the chapter-wide aurora decision)
  - **The grandparents' cabin's window** also shows faint aurora reflection
  - **Babcia's inspection line** is locked as Polish: *Babciu, jestem tutaj.* (with no English fallback)
  - **The grandparents' cabin remains a one-bed configuration** (canonical, not pending)
  - **The grandparents' cabin gains an armchair with Dziadek's coat draped over it** (no wardrobe — coat is the only addition)
  - **Dziadek's radio** behavior is locked: it crackles to life when Pip approaches, foreshadowing the Beat 7 radio-operator-room discovery. The radio in the grandparents' cabin is *domestic* — a small bedside radio Dziadek listens to in the evenings. The Beat 7 radio is a *ship's intercom*. These are different radios. Both are real objects in the game
  - **The grandparents' cabin's suitcase inspection** gains a third line referencing the pierogi recipe card (foreshadowing Ch8)
- `06-roadmap-and-open-questions.md` gains Decisions Log entries for each of the above (one entry per game-wide rule; room-specific decisions can be grouped under a single "Ch1 rooms session 1" entry), plus a Sprint History row for Sprint 19
- `art-asset-list.md` has the stale `room-ch01-radio-room.png` row removed or marked as retired (the latest outline retires the separate radio-room concept; the radio is in the grandparents' cabin now)
- No game code changes. This sprint is patches only

## Context from design docs

### From P1 Session 1 conversation (settled this session, captured here for the patch)

Five game-wide / chapter-wide rules and ~13 room-specific decisions were settled in conversation. They need to be propagated into canonical docs before they're lost. This sprint does that.

The game-wide rules are:

1. **One pest per chapter, each unique.** Each chapter features a single distinct echo-creature species as its ambient ghost-vermin. They don't repeat across chapters. Ch1 = echo-mice. Future chapters' species are TBD (the existing visual research tracker mentions echo-spiders, echo-bats, echo-rats, echo-tarsiers, mosquitoes, urban vermin — each will be assigned to a chapter as that chapter is designed).
2. **Aurora is chapter-wide in Ch1.** The northern lights are visible through every window/porthole on the ship side facing the right direction. The observation deck is the most-visible instance, but the cabin porthole, the grandparents' cabin window, and the hallway portholes also show faint aurora ribbons. The aurora is part of Ch1's atmospheric register, not a single-room-exclusive feature.
3. **Multilingual dialogue is canonical.** Characters speak their first language for emotionally-loaded moments. Babcia and Dziadek speak Polish to Pip. Future chapters will use Estonian (Leida, Ch2), Turkish (Muhittin, Ch4), Indonesian (Ch6 chef), Portuguese (Ch7 chef), etc. The player understands intent from context; no in-game translation UI is provided.

### From `01-story-bible.md` (current)

> Pip is a young ghost-boy on a haunted cruise ship... [worldbuilding section]

The story bible needs two new subsections added: one for the pest rule, one for the multilingual rule. Place them in the existing worldbuilding section or wherever ambient-life and dialogue conventions live.

### From `03-art-and-aesthetic.md` (current)

> Visual register, scale anchors, aesthetic rules...

The art doc needs a short note on the aurora's chapter-wide treatment. Probably appended near the lighting / atmospheric register section, or wherever per-chapter atmospheric decisions are documented.

### From `04-chapter-01-cabin-646.md` (current)

Each room's beat content is described here. The room descriptions need updates per the room-specific decisions listed in Definition of Done above.

### From P1 Session 1 room docs (drafted but not yet in repo)

Three room docs were drafted during P1 Session 1 (cabin, hallway, grandparents' cabin) and saved to `design-docs/`. The room-specific decisions in those docs may have already been incorporated by Julia before this patch sprint runs — if so, this patch should reconcile the canonical doc (`04-chapter-01-cabin-646.md`) with the room docs. If the room docs aren't in `design-docs/` yet, this patch only updates the canonical doc and Julia will sync the room docs separately.

### From `06-roadmap-and-open-questions.md` (Decisions Log format)

> | YYYY-MM-DD | **Decision Name.** Short description of what was decided and why. References to where the canonical lives. |

Existing Decisions Log entries follow this format. Add new entries dated 2026-05-17.

## Implementation notes

### Order of patches

Recommended order — story first, then art register, then chapter content, then logs:

1. `01-story-bible.md` (pest rule + multilingual rule)
2. `03-art-and-aesthetic.md` (chapter-wide aurora)
3. `04-chapter-01-cabin-646.md` (room-specific updates)
4. `art-asset-list.md` (retire stale radio-room row)
5. `06-roadmap-and-open-questions.md` (Decisions Log + Sprint History)

### Phrasing guidance for new subsections

**One-pest-per-chapter (story bible):**

Suggested phrasing:

> ### Echo-creatures: one species per chapter
>
> The Mnemosyne carries the residue of every encounter across its history — small spectral animals that drift along baseboards, scuttle across pipes, hang from rafters. The ghost-vermin. They are translucent, ground-level, and slightly drained-looking. Touching one drains a small amount of Pip's strength (canonical echo-creature behavior).
>
> Each chapter features **one species** as its ambient ghost-vermin, deliberately. The species changes by chapter — never repeated, always specific. This gives each port-of-call a distinct ambient register without overwhelming any single environment.
>
> **Chapter 1: echo-mice.** Small, ground-level, drained-amber translucent. They scuttle along baseboards in the dark corridor. They are unattended but not menacing — the chapter's only "small wrongness" beyond the cinematics.
>
> *(Future chapters TBD — the visual research tracker enumerates candidates: echo-spiders, echo-bats, echo-rats, echo-tarsiers, mosquitoes, urban vermin like cockroaches. Each will be assigned to a chapter as that chapter is designed.)*

**Multilingual dialogue (story bible):**

Suggested phrasing:

> ### Multilingual dialogue
>
> Characters speak their first language for emotionally-loaded moments. The player understands intent from context — there is no in-game translation UI, no subtitles, no hover-to-translate. The player's inability to translate-perfectly is part of Pip's experience: he is a child encountering languages he doesn't fully speak.
>
> **Examples:**
>
> - Babcia and Dziadek speak Polish to Pip. Babcia's inspection in the grandparents' cabin lands on *"Babciu, jestem tutaj"* ("Babcia, I'm here"). The Polish version is canonical; no English fallback is provided.
> - Henrik's mutter is Norwegian. The janitor's mutter is Norwegian.
> - Future chapters will use Estonian (Leida, Ch2), Turkish (Muhittin and Omer, Ch4), Indonesian (Ch6 chef), Portuguese (Ch7 chef), Polish again at the climax (Babcia in Ch8).
>
> When a line's emotional weight requires it, the original language is used. When clarity is essential (e.g., the player needs to know what was said for puzzle purposes), the line is in English. The default for atmospheric moments: original language.

**Chapter-wide aurora (art doc):**

Suggested phrasing:

> ### Aurora — chapter-wide atmospheric in Ch1
>
> The northern lights are part of Chapter 1's atmospheric register, not a single-room exclusive feature. The aurora is visible through:
>
> - The cabin porthole (faint reflection on the water)
> - The grandparents' cabin window (faint reflection through wooden mullions)
> - The hallway portholes (faint reflection, three instances)
> - The observation deck's wide viewport (the most-visible instance — the room's primary visual)
>
> The aurora's intensity scales with the room's purpose:
>
> - In transit / domestic rooms: subtle. A faint band of green-violet color in the upper portion of any window-rendered scene. Slow drift.
> - In the observation deck: full. The aurora is the room's primary visual, occupying the upper half of the viewport, with multi-layer parallax drift.
>
> Implementation: each window/porthole scene gains an optional aurora layer in its `PORTHOLE_SCENES` config (or equivalent). The layer is drawn behind the stars and water layers, at low alpha. The observation deck uses a dedicated `drawAuroraScene` function with full parallax treatment.
>
> Bergen sits at ~60°N. The aurora is visible there, especially in winter. This is realistic, not invented.

### Chapter-doc updates (`04-chapter-01-cabin-646.md`)

For each room mentioned in Definition of Done, find the existing room description and update it with the new content. The updates should be additive where possible (adding desk/washstand/drawer/etc. to existing prop lists) and replacing where existing content is now stale (e.g., the hallway's debug Bamsemums note should be retired, replaced with canonical treat lore).

**Cabin 646 updates:**

- Add desk and washstand to the cabin's prop list. Position suggestions: washstand near the porthole (world-x ~340), desk along the wall opposite the bed (world-x ~220). These are inspectable or atmospheric — Claude Code's call when implementing.
- Add a drawer to the bed geometry. The drawer is at the foot of the bed or beneath the mattress (lower part of the bed silhouette). Inspectable. Contains the Smørbukk treat.
- The child's drawing on the wall (world-x ~160) becomes inspectable. Suggested narration:
  > *Babcia made me pin it up. She said I'd want to see Norway in my drawing before I saw it through the window.*
- Update the porthole scene description to include a faint aurora reflection in the upper portion of the night-water view.

**Hallway updates:**

- Retire the "debug Bamsemums" placeholder note. Replace with: a canonical hallway treat. Suggested: a sweet or pastry tucked in the luggage trolley's bear pocket, or in a side-table near the bulletin board. Specific treat TBD per Ch1 content sprint, but its existence is now canonical.
- The bulletin board is a real visual asset at a specific world-x. Suggested world-x: ~`260` (early in the hallway, before the first sconce). Visual: a small wooden framed board mounted on the wall with the "WELCOME ABOARD THE MNEMOSYNE" header rendered, plus paper-posting suggestions (port itinerary visible).
- At least two wall-decor pieces become inspectable. Recommended: the ship photograph (world-x `230`) and the navigational chart of the North Sea (world-x `865`). Suggested inspection lines:
  - **Ship photograph:** *A black-and-white photograph of a sister ship at her launch. The pose is formal, the steam pouring. A small brass plate reads "RMS BRITANNIC, 1914."* (or whatever real-ship the ref points to — Claude Code can pick)
  - **Navigational chart:** *A framed nautical chart of the North Sea. Someone has drawn a small red circle around Bergen. The ink is fresh.*
- The far-right dark zone gains a descending staircase visual. World-x: past ~`1320`. The staircase visibly descends into shadow. Pre-Beat-8, the staircase is darkened — Pip cannot proceed. Post-Beat-8 (after the dark corridor opens), the staircase is accessible. This staircase is the visual signal "this is where you go next, but not yet."
- All hallway portholes' scenes gain a faint aurora layer.

**Grandparents' cabin updates:**

- Babcia's inspection line is locked as Polish: *Babciu, jestem tutaj.* No English fallback. The Polish version is canonical.
- The cabin's bed configuration is locked as **one bed.** This is now canonical — visual research tracker's "two beds" suggestion is overridden.
- Add an armchair with Dziadek's coat draped over it. Position: along the wall, world-x ~`280` (between Dziadek's window-side and the bed). Inspectable. Suggested narration:
  > *Dziadek's wool coat is folded over the armchair. He must have meant to wear it. He hasn't moved since they were told.*
- The wardrobe is **not** added (per Julia's call — coat-over-armchair carries the emotional weight; the wardrobe would densify the room without earning it).
- Dziadek's radio behavior is locked:
  - Position: on the windowsill near Dziadek (world-x ~`200`)
  - Visual: a small period-appropriate domestic radio (1900s-era Edwardian, wooden-cased)
  - Behavior: when Pip approaches within the standard aura range (~30 px), the radio crackles to life with a faint static sound. This is a foreshadow — Pip will discover the ship's intercom (Beat 7's radio) later. The grandparents' cabin radio is *not* the Beat 7 radio; they are different objects. The Beat 7 radio is the ship's intercom system, located somewhere accessible from the grandparents' cabin (or elsewhere — clarify in puzzles.md).
  - When the radio crackles, the existing Dziadek-inspection mention of the radio updates to: *"He listens to it in the evenings. Off, now. Or so he thinks."* (or similar — flag for `dialogue.md` polish)
- The suitcase inspection gains a third line referencing the pierogi recipe card:
  > *A handwritten recipe card is poking out from under the boat-shirt. Pierogi.*
  
  This is foreshadowing for Ch8. Do not explain it.
- The cabin window gains a faint aurora reflection (per chapter-wide aurora rule).

### Cleanup: stale radio-room row

In `art-asset-list.md`, find the row:

```
| `room-ch01-radio-room.png` | Room background | Small radio operator's room. ...
```

Remove this row, OR mark it as retired with a note: *Retired Sprint 19. The radio in Chapter 1 lives in the grandparents' cabin (Dziadek's domestic radio) and as the ship's intercom (Beat 7). There is no separate radio-operator room. See `04-chapter-01-cabin-646.md` Beat 7.*

Claude Code's call which — preference for removing the row entirely if the table won't be confused without it.

### Decisions Log entries

Add the following rows to `06-roadmap-and-open-questions.md`, dated 2026-05-17:

> | 2026-05-17 | **One pest per chapter, each unique.** Each chapter features a single distinct echo-creature species as its ambient ghost-vermin. Species changes by chapter, never repeated. Ch1 locked as echo-mice. Documented in `01-story-bible.md` (new Echo-creatures subsection). |
>
> | 2026-05-17 | **Multilingual dialogue is canonical.** Characters speak their first language for emotionally-loaded moments; player understands intent from context, no in-game translation UI. Babcia/Dziadek = Polish in Ch1. Future chapters use the chef's native language. Documented in `01-story-bible.md` (new Multilingual dialogue subsection). |
>
> | 2026-05-17 | **Aurora visible chapter-wide in Ch1.** Northern lights visible through every window/porthole on the appropriate ship side, not just the observation deck. Subtle in transit/domestic rooms; full in the observation deck. Documented in `03-art-and-aesthetic.md`. |
>
> | 2026-05-17 | **Ch1 rooms — P1 Session 1 decisions locked.** Per-room decisions settled: Cabin 646 gains desk/washstand/under-bed drawer (with treat)/inspectable child's drawing. Hallway gains descending staircase at far-right, real bulletin-board asset, two inspectable wall-decor pieces, canonical hallway treat (replaces debug Bamsemums). Grandparents' cabin: Polish dialogue locked, one bed locked, coat-over-armchair added (no wardrobe), Dziadek's domestic radio behavior locked (crackles when Pip approaches; foreshadows Beat 7's ship-intercom radio; two different radios), pierogi recipe card added to suitcase. Documented in `04-chapter-01-cabin-646.md`. |
>
> | 2026-05-17 | **Stale radio-room asset retired.** The `room-ch01-radio-room.png` row in `art-asset-list.md` is retired — the radio in Ch1 lives in the grandparents' cabin (Dziadek's domestic) and as the ship's intercom (Beat 7), not in a dedicated room. |

### Sprint History row

Per the convention, add a row to the Sprint History table:

> | 19 | P1 Session 1 doc patch | 2026-05-17 | Canonical doc updates from Ch1 rooms design session: pest-per-chapter rule, chapter-wide aurora, multilingual dialogue, Ch1 room-specific decisions, retire stale radio-room asset. |

## Files to create or modify

**Modify:**

- `design-docs/01-story-bible.md` — two new subsections (echo-creatures, multilingual dialogue)
- `design-docs/03-art-and-aesthetic.md` — chapter-wide aurora subsection
- `design-docs/04-chapter-01-cabin-646.md` — room updates for cabin, hallway, grandparents' cabin
- `design-docs/06-roadmap-and-open-questions.md` — five new Decisions Log rows + one Sprint History row
- `art-asset-list.md` — remove or retire the `room-ch01-radio-room.png` row

**No new files.**

**No game code changes.** `git diff --name-only HEAD~1` should show only `.md` files in `design-docs/` and the project root's `art-asset-list.md`. No changes in `game/`.

## Out of scope

This sprint does **not**:

- Implement any of the new content in code. The desk, washstand, drawer, bulletin board, descending staircase, armchair, coat, radio crackle, aurora layers — none of these are built. Implementation happens in the Ch1 content sprint that follows P1 (the Henrik kitchen sprint may bundle some of this, or it may be a separate Ch1 polish sprint).
- Resolve the Ch1 content sprint's open questions (specific treats per location, exact dialogue lines for new inspectables, the Nøkken story, etc.). Those land in `dialogue.md` / `puzzles.md` / `art-checklist.md` later in P1.
- Update any chapter's outline beyond Ch1. Future chapters' pest species, multilingual considerations, and aurora-equivalent atmospheric features are addressed when those chapters reach their P# planning sprint.
- Add the Polish text to in-code dialogue strings. The doc says the line is Polish; code-side update happens in the dialogue patch sprint.
- Touch the room docs Julia drafted during P1 Session 1 (`cabin-646.md`, `hallway.md`, `grandparents-cabin.md`, `dark-corridor.md`, `observation-deck.md`). Those are working docs maintained by Julia; this patch only updates canonical docs.

If implementation reveals one of these is unavoidable, **stop and ask**.

## Test checklist

After Claude Code applies the patches:

1. **`01-story-bible.md`** — search for "echo-creatures": new subsection present with Ch1 mice locked. Search for "multilingual" or "Polish": new subsection present with Babcia's line referenced.
2. **`03-art-and-aesthetic.md`** — search for "aurora": new chapter-wide subsection present. The deck's exclusive treatment is updated to "most-visible instance, not exclusive."
3. **`04-chapter-01-cabin-646.md`** — search for "desk" / "washstand" / "drawer": cabin updates present. Search for "bulletin": hallway updates present, board confirmed as visual asset. Search for "staircase" / "descending": hallway's far-right treatment present. Search for "armchair" / "coat": grandparents' cabin update present. Search for "Babciu, jestem tutaj": Polish line is canonical (no English alongside). Search for "pierogi": foreshadow line added to suitcase.
4. **`06-roadmap-and-open-questions.md`** — five new Decisions Log rows dated 2026-05-17 present. Sprint History row for Sprint 19 present.
5. **`art-asset-list.md`** — `room-ch01-radio-room.png` row removed or retired.
6. **Single commit.** `git log --oneline -1` shows one commit covering all of the above with a sprint-referencing message.
7. **No code changes.** `git diff --name-only HEAD~1` shows only `.md` files. No changes in `game/`.

## Report back

After Sprint 19 lands, Claude Code reports:

1. Confirmation that all five docs are patched.
2. The five Decisions Log row dates and one-line summaries (for verification).
3. Any contradictions or stale references discovered during the patching pass — places where the old assumptions (deck-exclusive aurora, generic vermin, single-language dialogue, debug Bamsemums, separate radio room) still appear in docs not covered by this patch. Flag these as future cleanup items rather than fixing them in this sprint.
4. Any open questions surfaced that should be added to the Open Questions list.
