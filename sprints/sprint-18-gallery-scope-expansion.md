# Sprint 18: Gallery Scope Expansion

## Goal

Bring the character gallery up to date with chapter outlines through Ch3 — rename the Ghost-Children section to Ghosts, reclassify Sandy into it, and add placeholder entries for the eight characters that appear in chapter outlines but have no gallery cell yet (the Doctor from Ch1, plus Sandy's family and Edie from Ch3).

No new designed sprites. This is structural / informational work only — the gallery becomes complete as a reference document. Designed sprites for these new entries land in follow-up sprints (18.1, 18.2, 18.3).

## Definition of done

- Section header "Ghost-Children" is renamed to **"Ghosts"** in the gallery
- Sandy's gallery entry moves from his current section (Ghost-Children) to the renamed Ghosts section
- The Doctor (Ch1) has a new placeholder gallery entry
- Sandy's family — Caitlin, Robert, Archie, Max, Gus, Bibi — each have new placeholder gallery entries
- Edie (Ch3 wine shop ghost) has a new placeholder gallery entry
- All eight new entries follow the existing placeholder pattern: `designed: false`, with `frac`, `fracLabel`, `colorSig`, `tells`, and `chapterTag` fields populated from chapter outlines
- New entries are placed in the correct sections (Ghosts vs. The Ship vs. Chefs vs. wherever they fit)
- Each new entry's chapter tag follows the Sprint 14.5 convention (e.g. "Ch 1", "Ch 3", "ghost, Ch 3")
- The gallery renders without console errors after changes
- Existing entries (Pip, Pätu, Henrik, Pocong, Erik, etc.) are unchanged — no visual regressions
- Sprint History row and Decisions Log entry added to `design-docs/06-roadmap-and-open-questions.md`
- Character reference sheet `design-docs/08-character-reference-sheets.md` gets an entry for the Doctor (Ch1) — he currently has no canonical description there; the spec below provides one

## Context from design docs

### From `design-docs/08-character-reference-sheets.md` (Sandy)

> "Scottish. Brown hair. A beer belly. Very tall. Booming voice. Scottish-looking — broad features, weathered, the kind of presence that fills a room before he says anything. Ghost-translucent like Pip but brighter and fuller. Carries himself like he owns the room he's in, even now. Brash, mid-laugh, mid-story at all times."
>
> "Register A: Sprite, ~24×42 px; door-fraction ~0.65–0.70 (he's very tall — taller than most adults in the cast, so the upper end of the adult band)."
>
> "Color signature (locked 2026-05-13): warm-amber undertone in his ghost-glow."

### From `design-docs/ch03-southampton-outline.md` (Cast description)

> - **Caitlin** — short blond hair, pixie haircut. At the range, in motion, the household's center of gravity.
> - **Robert** — Sandy's eldest, from a previous marriage. Tall, brown hair, muscular. An adult.
> - **Archie** — tall, skinny, brown hair. An adult. Quieter than the others. He almost-sees Sandy.
> - **Max and Gus** — slightly shorter than Archie, brown hair. Adults.
> - **Bibi** — the only girl, the youngest. Shorter than the others, skinny, long light brown hair. About Pip's age.
> - **Edie** — old Cockney ghost, runs a wine shop on the pier. Apron, headscarf, brass-buttoned cardigan. Hands always wet.

### From `sprints/sprint-14-5-gallery-audit.md` (Sandy reclassification flag)

> "Sandy (ghost): flagged but not moved. Sandy is an adult ghost, not a child, yet he sits in the Ghost-Children section. The ghost-children section was established for Pip, Iris, and Erik; Sandy is misclassified. However, no appropriate existing section exists for adult ghosts, and creating new sections is out of scope for this sprint. Flagged for the gallery expansion sprint — the Ghost-Children section may need to be broadened to 'Ghosts' or a new section added."

This sprint resolves the flag: rename to "Ghosts."

### Doctor (Ch1) — canonical description (new)

The Doctor appeared in the Sprint 14 cabin-exit cinematic. He has procedural draw code already in `game/index.html` (the cinematic sequence) but no gallery entry and no character reference sheet entry. Adding both:

> **The Doctor.** An adult man, middle-aged, formal. Was attending Pip on the night of his death. The player overhears him through the cabin door ("...there was nothing more we could do. I'm so sorry."), then sees him exit the cabin past Pip in the cabin-exit cinematic. He never sees Pip. Wears a dark formal coat or doctor's overcoat, carries a small medical bag. Brown hair, tired posture, kind face. He is not a recurring character — he appears in Ch1 only — but he is the human face of the news Pip hasn't yet understood.

## Implementation notes

### Where the changes go

All gallery changes live in `game/character-gallery.html`. The file's structure is:

1. CSS / styles at top
2. Section headers as HTML
3. A `CHARACTERS` array of entry objects, each with fields like `id`, `name`, `chapterTag`, `section`, `designed`, `colorSig`, `fracLabel`, `frac`, `tells`, `drawFn` (when designed)
4. Render code that groups entries by `section`

### Section rename

In the section-header HTML and wherever sections are labeled in code, change `Ghost-Children` to `Ghosts`. Update the corresponding `section: 'ghosts'` references if any entries used a different string (`ghost-children`, etc.) — match the existing convention. Check the audit doc and any references in `design-docs/06-roadmap-and-open-questions.md` Decisions Log are still accurate (they reference "Ghost-Children"; leave historical entries alone, but the new entry should reflect the rename).

### Placeholder entry pattern

Use the existing placeholder pattern (e.g. Leida, Muhittin, Karakoncolos):

```js
{
  id: 'doctor',
  name: 'The Doctor',
  chapterTag: 'Ch 1',
  section: 'ship',
  designed: false,
  frac: 0.62,
  fracLabel: '0.60–0.65',
  colorSig: 'dark formal coat / cream shirt',
  tells: 'middle-aged, formal coat, small medical bag, tired posture',
},
```

The fields to populate for each new entry are below.

### New entries to add

**The Doctor** (section: 'ship'; he's a ship-side Ch1 character, sits alongside Janitor and Passenger):
- `id`: 'doctor'
- `name`: 'The Doctor'
- `chapterTag`: 'Ch 1'
- `frac`: 0.62
- `fracLabel`: '0.60–0.65'
- `colorSig`: 'dark formal coat / cream shirt'
- `tells`: 'middle-aged adult, formal coat, small medical bag, tired posture'

**Caitlin** (section: 'chefs'; she's the household's cook, sits with the other chef-roles):
- `id`: 'caitlin'
- `name`: 'Caitlin'
- `chapterTag`: 'Ch 3'
- `frac`: 0.60
- `fracLabel`: '0.55–0.65'
- `colorSig`: 'blond pixie cut / kitchen apron'
- `tells`: 'middle-aged woman, short blond pixie haircut, apron, in motion'

**Robert** (section: 'chefs' — he's part of the Dundee family ensemble; the existing Sandy's-family placeholder Sprint 14.5 created was a single entry. Replace that single "Sandy's Family" entry with the individual family members, OR keep it as a group entry and add individuals alongside — see "Sandy's Family entry resolution" below):
- `id`: 'robert'
- `name`: 'Robert'
- `chapterTag`: 'Ch 3'
- `frac`: 0.62
- `fracLabel`: '0.60–0.68'
- `colorSig`: 'brown hair / casual'
- `tells`: 'adult, tall, brown hair, muscular build'

**Archie** (section: 'chefs'):
- `id`: 'archie'
- `name`: 'Archie'
- `chapterTag`: 'Ch 3'
- `frac`: 0.62
- `fracLabel`: '0.60–0.68'
- `colorSig`: 'brown hair / quiet'
- `tells`: 'adult, tall, skinny, brown hair, quieter — almost-sees Sandy'

**Max** (section: 'chefs'):
- `id`: 'max'
- `name`: 'Max'
- `chapterTag`: 'Ch 3'
- `frac`: 0.60
- `fracLabel`: '0.55–0.65'
- `colorSig`: 'brown hair / casual'
- `tells`: 'adult, slightly shorter than Archie, brown hair'

**Gus** (section: 'chefs'):
- `id`: 'gus'
- `name`: 'Gus'
- `chapterTag`: 'Ch 3'
- `frac`: 0.60
- `fracLabel`: '0.55–0.65'
- `colorSig`: 'brown hair / casual'
- `tells`: 'adult, slightly shorter than Archie, brown hair, often with Max'

**Bibi** (section: 'chefs'):
- `id`: 'bibi'
- `name`: 'Bibi'
- `chapterTag`: 'Ch 3'
- `frac`: 0.38
- `fracLabel`: '0.35–0.40'
- `colorSig`: 'light brown hair / child'
- `tells`: 'child, about Pip\'s age, skinny, long light brown hair, the only girl'

**Edie** (section: 'ghosts'; she's a ghost, placed in the renamed section alongside Sandy):
- `id`: 'edie'
- `name`: 'Edie'
- `chapterTag`: 'ghost, Ch 3'
- `frac`: 0.58
- `fracLabel`: '0.55–0.65'
- `colorSig`: 'warm-amber / brass-button cardigan'
- `tells`: 'elderly ghost, apron, headscarf, brass-buttoned cardigan, wet hands'

### Sandy's Family entry resolution

The current gallery has a single entry called "Sandy's Family" as a group placeholder (from Sprint 14.5). Replace that single entry with the six individual family member entries listed above (Caitlin, Robert, Archie, Max, Gus, Bibi). Delete the old "Sandy's Family" entry. Each family member gets their own cell.

### Section ordering

The new Ghosts section sits where Ghost-Children currently sits in the section render order — no change to overall section sequence. Within the Ghosts section, entries can be left in their current order; placement of Sandy alongside Pip/Iris/Erik is fine.

Within the Chefs section, place the six Dundee family members together (Caitlin first, then Robert, Archie, Max, Gus, Bibi in that order). Existing chef entries stay where they are.

### Character reference sheet (`08-character-reference-sheets.md`)

Add a new entry for **The Doctor** using the canonical description quoted in Context above. Place it in a sensible location — likely near the other Ch1-only ship NPCs (Janitor, Passenger) if they're in that doc, or in a dedicated Ch1 subsection. Match the formatting of existing entries (canonical description, register A/B notes, silhouette tells, color signature, what NOT to draw).

The Doctor's canonical description (locked this sprint):

> Middle-aged adult man. Formal. Dark formal coat or doctor's overcoat. Carries a small medical bag. Brown hair, tired posture, kind face. He was attending Pip the night of his death — the human face of the news Pip hasn't yet understood. He never sees Pip. Appears in Ch1 only (cabin-exit cinematic, Beat 4).
>
> **Color signature:** none locked — formal palette (dark coat, cream shirt). No ghost glow; he is alive.
>
> **What NOT to draw:** the Doctor as cold or clinical — he is *tired and kind*. He cared. He is not a villain; he is a witness.

No reference sheet entries needed for Sandy's family or Edie — they already have canonical descriptions in `ch03-southampton-outline.md` (quoted in Context). The reference sheet's Sandy entry already covers the family in its "Sandy's family" subsection.

## Files to create or modify

**Modify:**
- `game/character-gallery.html` — section rename, Sandy move, eight new entries, remove old "Sandy's Family" group entry
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row, Decisions Log entry
- `design-docs/08-character-reference-sheets.md` — new Doctor entry

**No other files touched.** No code in `game/index.html`. No new asset files.

## Out of scope

- **No designed sprites.** All new entries land as `designed: false` placeholders. Designs come in Sprints 18.1 (Doctor + Sandy), 18.2 (Sandy's family), 18.3 (Edie).
- No changes to Sandy's existing entry beyond moving its section assignment. His current `colorSig` / `fracLabel` / etc. stay as they are.
- No changes to existing designed sprites (Pip, Pätu, Henrik, Pocong, Erik) — visual regressions on those are out of scope and should not occur.
- No re-ordering of the section list itself.
- No changes to the character reference sheet for any character other than the new Doctor entry.
- No changes to gameplay code in `game/index.html`.
- No new chapter-tag conventions — follow the Sprint 14.5 format exactly.
- Not adding entries for characters from Ch4–Ch8 outlines who are still missing (echo-tarsiers, echo-mosquitoes, Iris's family, Joana's parents, Michel and Michel's wife, etc.). Future sprints handle those.

## Test checklist

After implementation:

### Section rename
- [ ] The "Ghost-Children" section header is now "Ghosts" in the rendered gallery
- [ ] Section ID / internal `section: '...'` strings are consistent (all entries pointing to ghosts use the same string)
- [ ] No other section names changed

### Sandy reclassification
- [ ] Sandy's gallery cell appears in the Ghosts section, alongside Pip, Iris, and Erik
- [ ] Sandy's cell content (sprite area, name, color sig, etc.) is unchanged from before — only the section assignment moved

### New entries appear
- [ ] The Doctor cell appears in The Ship section (alongside Janitor, Passenger)
- [ ] Caitlin, Robert, Archie, Max, Gus, Bibi cells all appear in Chefs section in that order
- [ ] Edie cell appears in Ghosts section
- [ ] All eight new cells render as placeholders (no `drawFn`, showing the procedural placeholder visual the gallery uses for `designed: false` entries)
- [ ] Each new cell has the correct chapter tag in the format established Sprint 14.5
- [ ] Each new cell shows the populated `colorSig`, `fracLabel`, and `tells` fields

### Removed entry
- [ ] The old single "Sandy's Family" group entry is gone — replaced by the six individual entries

### Reference sheet
- [ ] `08-character-reference-sheets.md` has a new entry for The Doctor with the canonical description quoted above
- [ ] No existing reference sheet entries are modified

### Doc 06 updates
- [ ] Sprint History table has a row for Sprint 18 with date 2026-05-17 and a one-line summary
- [ ] Decisions Log has a 2026-05-17 entry recording the section rename, Sandy reclassification, and the eight new placeholder entries

### Regressions
- [ ] Gallery loads with zero console errors
- [ ] All previously-designed character sprites (Pip, Pätu, Henrik, Pocong, Erik) render exactly as before — no animation drift, no missing pixels
- [ ] All other placeholder entries (Leida, Muhittin, Omer, etc.) render exactly as before
- [ ] Section ordering on the page is unchanged
- [ ] Chapter tags on all pre-existing entries are unchanged

## Report-back questions

When Claude Code finishes, please report on:

1. **Section count and length.** With six new family members in Chefs and one new Doctor in The Ship, those sections grow noticeably. Is the gallery still pleasant to scan, or does any section now feel too long? Flag if a future sprint should split a section.

2. **Placeholder sprite repetition.** Six of the new entries are adult brown-haired humans (Doctor, Robert, Archie, Max, Gus) plus blond Caitlin plus child Bibi plus elderly ghost Edie. The current placeholder draws are generic — eight new cells right next to each other may read as a wall of similar blobs. Flag whether this is jarring enough to make the family-design pass (Sprint 18.2) a priority versus letting it sit until Ch3 ships.

3. **Section name fit.** "Ghosts" now contains Pip (Ch 1–8 protagonist), Iris (Ch 5 child ghost), Erik (Ch 7–8 child ghost), Sandy (Ch 3 adult ghost), and Edie (Ch 3 elderly ghost). Five characters of varying ages, chapter scopes, and roles. Does the section name still read clearly, or does it want a different word (Ghost Cast? The Returned?)?

4. **Anything that fought you in implementation.** Particularly: the section rename if it required updating multiple internal references, or any field-format issues with the new entries.

When you've finished and walked the checklist, commit with a sprint-referencing message, update the Sprint History row and Decisions Log entry, push, then **stop and wait** for Julia's in-browser review.
