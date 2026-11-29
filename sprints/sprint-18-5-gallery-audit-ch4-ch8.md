# Sprint 18.5: Gallery Audit Ch4–Ch8

## Goal

Audit chapter outlines Ch4–Ch8 against the current gallery and add placeholder entries for every named character, monster, and echo-creature that appears in those outlines but has no gallery cell yet. Same structural pattern as Sprint 18 (placeholder entries only — no designed sprites).

Primary motivation: the Ch8 climax cast is missing. The Shadow (the game's only true antagonist) is not in the gallery. Pip's parents' ghost-versions are not distinguished from any other entry. Several chapters' wordless-traversal echo-creatures are not represented.

This sprint closes those gaps. Designed sprites for these new entries land in later design-pass sprints if/when needed.

## Definition of done

### Re-read pass

Before making any changes, Claude Code reads:

- `design-docs/08-character-reference-sheets.md` — canonical character roster
- `design-docs/01-story-bible.md` — for the Shadow's canonical climax description
- `design-docs/03-art-and-aesthetic.md` — the "Forward Reference: The Shadow" section
- `design-docs/ch04-turkiye-outline.md`
- `design-docs/ch05-south-africa-outline.md`
- `design-docs/ch06-indonesia-outline.md`
- `design-docs/ch07-brazil-outline.md`
- `design-docs/ch08-greenpoint-outline.md`
- `game/character-gallery.html` — the current state

The goal of the re-read is to derive every new entry from primary source material, not guess. **In particular, the Shadow's description must be taken verbatim from the bible and the art-aesthetic doc — do not invent visual details.** Same rule for Pip's parents' ghost-register appearance — read `08-character-reference-sheets.md` and `ch08-greenpoint-outline.md` and use what's there.

### What to add

The placeholders below are the floor — add them all. If the re-read surfaces additional named characters in the outlines that I missed, add those too. Flag any additions beyond this list in the report-back so I can confirm.

**Section: monsters**

- **The Shadow** (Ch 8). The climactic antagonist. Per bible and art-aesthetic doc: knotted black wires constantly shape-shifting, static-darkness silhouette with TV-channel memories playing inside, slightly faster than Pip, blood-iron color family (`#7a1418`) shared with Mamlambo. Defeat condition is reintegration, not destruction. Use the bible's language. `colorSig`: 'blood-iron / shifting black wires'. `fracLabel`: 'shape-shifting' (no fixed door-fraction — he is Pip-sized but never settles). `tells`: 'tangled black wires, never settles, TV-channel memories inside the silhouette'.

**Section: echoes**

- **Echo-tarsiers** (Ch 6). Pygmy tarsiers — tiny body, enormous reflective eyes, cling to pipes and ceiling beams in the Ch6 lower-deck traversal. Per `09-component-scale-reference.md`: door-fraction 0.07–0.09, ~8–10 px. `colorSig`: 'warm-amber translucent / huge eyes'. `fracLabel`: '0.07–0.09'. `tells`: 'tiny body, enormous reflective eyes, sequential blinking, clings high'. `frac`: 0.08.

- **Echo-mosquitoes** (Ch 7, 8). Humid lower-deck swarms in Ch7; also present in Ch8 Greenpoint. Per scale reference: 0.04 H, ~4–5 px each, appear in slow-drifting clouds. `colorSig`: 'warm-amber translucent very low alpha'. `fracLabel`: '~0.04'. `tells`: 'tiny dots, slow clouds, barely visible'. `frac`: 0.04. `chapterTag`: 'Ch 7, 8' (multi-chapter — appears in the Ch 7 wordless traversal and as part of Greenpoint urban vermin in Ch8).

The existing "Ambient vermin" entry currently covers Ch 2, 5, 7–8 as a single group. **Do not delete it.** Echo-mosquitoes are a separate, distinct visible echo per the outline and scale-reference doc; they get their own cell alongside ambient-vermin.

**No other new echo entries unless the re-read surfaces something missing.** The current gallery already covers: ambient-vermin (Ch 2, 5, 7–8 group), echo-deer (Ch 3), echo-fish cod/haddock/plaice (Ch 3), echo-cats (Ch 4), Capuchin (Ch 7). Echo-spiders/mice/bats (Ch 1) and echo-mice (Ch 2) are covered by the ambient-vermin group entry per Sprint 14.5's resolution. Echo-rats (Ch 5) likewise. The new entries surface things that aren't covered: tarsiers' specific large-eyed silhouette and mosquitoes' cloud behavior aren't represented anywhere yet.

### What NOT to add

- **Do not add separate "ghost-register" entries for Pip's mother and Pip's father.** The current Greenpoint section entries already cover them. The bible/reference sheet treats them as cinematic-only (Register B) appearances with no separate sprite — same character, same gallery cell. Adding "Pip's Mother (Ch 8 ghost)" alongside "Pip's Mother (Ch 1–8)" would split a single character.

  However: their existing `chapterTag` may be wrong. Their current tags should be `'Ch 8'` (they appear only in Ch8's veil-crossing and bottom-of-the-well memory — both cinematic). The Greenpoint section currently shows them at the top of the section as if they were recurring. Verify their chapter tags against `08-character-reference-sheets.md` ("**Chapter:** Final chapter (veil-crossing). Possible memory flashes.") and `ch08-greenpoint-outline.md`. If their tags are wrong, correct them. Flag the correction in the report-back.

- **Do not add Michel or Michel's wife.** They are Ch 3 dinner-guest characters — should have been in Sprint 18's expansion but were skipped. Flag in the report-back; defer to a follow-up if I want to add them.

- **Do not add Iris's family.** They appear in a cinematic only (Ch5 Mamlambo battle) and aren't named characters with their own descriptions.

- **Do not add Joana's or Beatriz's parents.** Same reason — cinematic-only taste-memory appearance, unnamed.

- **No designed sprites.** All new entries are `designed: false` placeholders.

### Sort placement

After insertion, every section must remain in sort order per the convention locked in Sprint 18 polish (commit f4bf526):
1. Multi-chapter characters first, ordered by earliest chapter
2. Then single-chapter characters in ascending chapter order
3. Alphabetical tiebreaker by name

Calculate insertion points so the array order stays sorted. Specifically:

- **The Shadow** goes into the monsters section. It's a Ch 8 character, single-chapter. Monsters are currently ordered: Haldjas (Ch2), Black Shuck (Ch3), Karakoncolos (Ch4), Mamlambo (Ch5), Pocong (Ch6), Boitatá (Ch7). The Shadow goes at the end (Ch 8 after Ch 7).

- **Echo-tarsiers** goes into the echoes section. Single-chapter (Ch 6). Current order: ambient-vermin (multi-chapter), then Ch 3 group (echo-deer, echo-fish-cod, echo-fish-haddock, echo-fish-plaice), then echo-cats (Ch 4), then Capuchin (Ch 7). Tarsiers go between echo-cats and Capuchin.

- **Echo-mosquitoes** goes into the echoes section. Multi-chapter (Ch 7, 8). Earliest chapter is Ch 7. It's the second multi-chapter entry, so it goes after ambient-vermin (earliest Ch 2) and before all the single-chapter entries. New order: ambient-vermin → echo-mosquitoes → Ch 3 group → echo-cats → echo-tarsiers → Capuchin.

### Doc updates

- `design-docs/06-roadmap-and-open-questions.md`:
  - Sprint History table: add a row for **Sprint 18.5** with date 2026-05-17 and a one-line summary.
  - Decisions Log: add a 2026-05-17 entry recording the additions and any chapter-tag corrections made to existing entries.

- `design-docs/08-character-reference-sheets.md`:
  - **The Shadow** is canonically described in `01-story-bible.md` and `03-art-and-aesthetic.md`. The character reference sheet doc may or may not already have an entry — re-check. If not, add one, drawing directly from those source descriptions. Format matches other monster entries (Role / Chapter / Door-fraction / Color signature / Silhouette tell / Movement register / "What NOT to draw"). Do not invent details beyond what is in the source docs.
  - **Echo-tarsiers** and **echo-mosquitoes** do not need full reference-sheet entries; they are listed in the doc's "Echo-creatures (non-character creatures)" section's per-chapter bullet list and that coverage is sufficient.

## Implementation notes

### Where the changes go

All gallery changes live in `game/character-gallery.html`'s `CHARACTERS` array. Pattern matches Sprint 18:

```js
{
  id: 'shadow',
  name: 'The Shadow',
  chapterTag: 'Ch 8',
  section: 'monsters',
  designed: false,
  frac: 0.40,
  fracLabel: 'shape-shifting',
  colorSig: 'blood-iron / shifting black wires',
  tells: 'tangled black wires, never settles, TV-channel memories inside the silhouette',
},
```

### The Shadow — canonical source text to quote verbatim where useful

From `03-art-and-aesthetic.md` "Forward Reference: The Shadow":

> Shape: Tangled, knotted black wires. Constantly shape-shifting. Never settles. Every time the player looks, the configuration is different.
>
> Inside the shape: Memories play like a TV skipping channels — moments from Pip's life, both happy and painful. The painful ones recur. The most recurring channel is the melting-face mirror image from Chapter 1, Cinematic 2, played at full cinematic fidelity but sped up.
>
> Movement: Slightly faster than Pip. Always one configuration ahead. The player should feel they cannot quite catch up to it visually.
>
> Sound: Static. TV-static. A whisper underneath of memories playing.
>
> Defeat condition: Not defeated. Answered. It dissolves channel by channel as Pip overrides each painful memory with a joyful one. The final dissolve is into Pip himself — reintegration, not destruction.

From `01-story-bible.md` climax section:

> The 'monster' is a shadow version of himself — his grief, his fear, his anger for dying — all tangled into one shape that should not exist. Visually: shifting, knotted black wires that won't stay knotted. Inside the static-darkness of the shape, memories play like a TV skipping channels. The recurring channel is the melting face from the Chapter 1 mirror.

Color signature for the gallery cell: blood-iron family (`#7a1418`), shared with Mamlambo. Bible explicitly states: "The Mamlambo in Chapter 5 introduces the bad-ghost color signature (blood-iron) and shows Pip that warmth is a thing the bad creature cannot hold."

For the reference-sheet entry, use these sources directly. The `What NOT to draw` section can include: shadow as a separate creature (it is Pip), shadow as "defeated" or stabbed or attacked (it is answered, not killed), shadow as a stable shape (it never settles).

## Files to create or modify

**Modify:**
- `game/character-gallery.html` — add three new entries (Shadow, echo-tarsiers, echo-mosquitoes), with correct sort placement; possibly correct chapter tags on Pip's mother / Pip's father if mis-tagged
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row, Decisions Log entry
- `design-docs/08-character-reference-sheets.md` — add Shadow entry if missing

**No other files touched.** No code in `game/index.html`.

## Out of scope

- No designed sprites for any new entry
- No new sections; everything goes into existing monsters/echoes sections
- No changes to existing designed sprites
- No new chapter outlines
- Not adding Michel, Michel's wife, Iris's family, or chef-family relatives — flagged for follow-up
- Not adding separate ghost-register entries for Pip's parents (their existing single entry covers both registers)
- Not splitting "Ambient vermin" into per-chapter individual entries — that grouping is intentional

## Test checklist

After implementation:

### New entries appear
- [ ] The Shadow cell appears at the end of the Monsters section (after Boitatá)
- [ ] Echo-tarsiers cell appears in the Echoes section, between echo-cats and Capuchin
- [ ] Echo-mosquitoes cell appears in the Echoes section, between ambient-vermin and the Ch 3 group (echo-deer/fish cluster)
- [ ] All three new cells render as placeholders (no `drawFn`, designed: false)
- [ ] Each new cell shows correct chapter tag in italics

### Sort order preserved
- [ ] Monsters section in chapter-ascending order: Haldjas → Black Shuck → Karakoncolos → Mamlambo → Pocong → Boitatá → Shadow
- [ ] Echoes section: ambient-vermin → echo-mosquitoes → echo-deer → echo-fish-cod → echo-fish-haddock → echo-fish-plaice → echo-cats → echo-tarsiers → Capuchin

### Chapter tag accuracy
- [ ] Pip's Mother chapter tag verified against `08-character-reference-sheets.md`. If currently wrong (e.g. tagged "Ch 1–8"), corrected to `'Ch 8'`. Reported in commit message and report-back if changed.
- [ ] Pip's Father chapter tag verified similarly. Corrected if wrong.

### Reference sheet
- [ ] If the Shadow entry was missing from `08-character-reference-sheets.md`, it has been added using canonical language from `01-story-bible.md` and `03-art-and-aesthetic.md`
- [ ] No existing reference-sheet entries are modified

### Doc 06 updates
- [ ] Sprint History row for Sprint 18.5 added with date 2026-05-17
- [ ] Decisions Log entry for 2026-05-17 added recording: Shadow + tarsiers + mosquitoes additions, any Pip's-parents chapter-tag corrections, and the Shadow's reference-sheet entry if it was added

### Regressions
- [ ] Gallery loads with zero console errors
- [ ] All previously-designed character sprites render exactly as before
- [ ] All other placeholder entries unchanged
- [ ] Section ordering on the page is unchanged
- [ ] Chapter tags on all pre-existing entries are unchanged (except possibly Pip's parents if mis-tagged)

## Report-back questions

When Claude Code finishes, please report on:

1. **The Shadow's gallery placement.** It's the climactic antagonist of the entire game, and lives in the gallery's last Monster slot. Does that feel right, or should the Shadow have a section of its own (a single-entry "The Shadow" section that follows Monsters)? Flag whether the structural call is worth a future sprint.

2. **Pip's parents tag verification.** What chapter tag did Pip's Mother and Pip's Father have before the audit? What did the canonical source say? Any correction made?

3. **Anything else missing.** During the re-read of Ch4–Ch8 outlines, did any other named character/monster/echo surface that this spec didn't catch? List them and skip-or-add per your judgment, flagging which you skipped and why.

4. **Reference-sheet Shadow entry.** Was an entry already in `08-character-reference-sheets.md`? If you added one, paste the section you wrote so I can scan it.

When the checklist is walked, commit with a sprint-referencing message, update Sprint History and Decisions Log, push, then **stop and wait** for Julia's in-browser review.
