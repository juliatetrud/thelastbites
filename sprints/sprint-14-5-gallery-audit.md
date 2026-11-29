# Sprint 14.5: Character gallery audit and chapter tags

## Goal

Audit the character gallery against the canonical chapter outlines and the character reference doc. Fix classification mistakes (Capuchin is currently in Monsters but is an echo-creature). Add inline chapter tags to every character so the gallery doubles as a chapter-coverage reference.

## Definition of done

### Re-read pass

Before making any changes, Claude Code reads:
- `design-docs/08-character-reference-sheets.md` (the canonical character roster)
- Each chapter outline doc: `ch01-cabin-646-outline.md`, `ch02-tallinn-outline.md`, `ch03-southampton-outline.md`, `ch04-turkiye-outline.md`, `ch05-south-africa-outline.md`, `ch06-indonesia-outline.md`, `ch07-brazil-outline.md`, `ch08-greenpoint-outline.md`
- `game/character-gallery.html` (the current state)

The goal of the re-read is to derive chapter tags from primary source material, not guess. Every character's chapter assignment must be verifiable against a specific outline.

### Classification fixes

The Capuchin is currently in the Monsters section of the gallery. The Capuchin is an **echo-creature** (a small ghost-animal Pip encounters, in the same category as the echo-fish, echo-deer, and echo-cats). Move it to the Echo Creatures section. If no Echo Creatures section exists yet in the gallery, create one — it should sit between the named-cast section and the Monsters section.

While re-reading, audit ALL character classifications. Specifically check:
- Every character in the **Monsters** section: is each one actually a monster (a folkloric being Pip resolves cooperatively or through cleverness), or could one be an echo-creature, a ghost-child, or a regular NPC misclassified?
- Every character in the **Named Cast** / **NPCs** section: is each one actually appearing in a chapter, or is one a leftover from an early concept?
- Every character in the **Ghost-Children** section: are these all canonically ghost-children per the bible (Pip, Iris, Erik), or has someone been folded in incorrectly?

For each classification fix, flag it in the report-back and update the gallery section accordingly.

### Chapter tag display

Every character cell in the gallery gets an inline chapter tag added to its name area. Format:

- **Name (Ch 1)** — appears in Chapter 1 only
- **Name (Ch 2)** — appears in Chapter 2 only
- **Name (Ch 1, 3, 8)** — appears in multiple specific chapters
- **Name (Ch 1–8)** — appears in every chapter
- **Name (Ch 1–4)** — appears in a continuous range (use this notation when the character appears in chapters 1 through 4 without gaps)

Use the en-dash (`–`, U+2013) for ranges, not a hyphen.

Examples derived from the bible (verify against outlines):
- **Henrik (Ch 1–8)** — head chef on the *Mnemosyne*, appears in every chapter
- **Babcia (Ch 1)** — appears in Ch1 only (the crying-grandparents moment)
- **Dziadek (Ch 1)** — same
- **Pip (Ch 1–8)** — protagonist
- **Pätu (Ch 1–8)** — ship's cat; appears throughout
- **Pocong (Ch 6)** — Indonesian folkloric monster
- **Sandy (Ch 3)** — Southampton chef
- **Erik (Ch 1)** — appears in Ch1 (the warm-amber boy memory)

These are illustrative — the actual tags must come from the outline re-read, not from memory.

### Cases that need judgment

Some characters may have ambiguous chapter assignments. Handle each case as follows:

- **Character mentioned in an outline but with unclear scope:** tag conservatively. If the bible says "Babcia is mourning Pip across all chapters in flashbacks" but she only physically appears in Ch1 and Ch8, tag as `(Ch 1, 8)` — not `(Ch 1–8)`. The flashback presence belongs in the character notes, not the chapter tag.
- **Character in the gallery but not in any outline:** flag for review. Don't remove. Add a note in the cell or in the report-back: *"Not found in chapter outlines — possible leftover from early concept, or missing from outline."*
- **Character in an outline but not in the gallery:** flag for the future expansion sprint. Add to the report-back as "missing from gallery."

### Display in the cell

The chapter tag appears **inline in the name area** — same line as the name, in parentheses, in a slightly muted weight. Same font as the name. Examples of how this should render visually:

```
Henrik (Ch 1–8)
amber-cream apron / chef's toque
0.65 H
```

Not as a separate row below the name, not as a badge in the corner. Just appended to the name, in parentheses, on the same line. The visual weight of the tag should be lighter than the name itself (lighter color or smaller font) so the eye reads "Henrik" first.

### Doc updates

In `design-docs/06-roadmap-and-open-questions.md`:
- Append a Decisions Log entry:

  > | 2026-05-16 | **Character gallery audited and chapter-tagged (Sprint 14.5).** Every character cell now displays inline chapter tags (e.g., "Henrik (Ch 1–8)", "Babcia (Ch 1)"). Capuchin moved from Monsters to Echo Creatures (it is a ghost-animal, not a folkloric threat). The audit checked all classifications against chapter outlines and the character reference doc; the gallery is now the canonical reference for who appears in which chapter. |

- Append a Sprint History row:

  > | 14.5 | Gallery audit + chapter tags | 2026-05-16 | Capuchin reclassified to Echo Creatures; inline chapter tags added to every character cell; classification audit against chapter outlines completed. |

## Implementation notes

### Reading the outlines

The outlines are in two places:
- `chapter-specs/ch01-cabin-646-outline.md` through `chapter-specs/ch08-greenpoint-outline.md` (per-chapter outlines)
- `design-docs/04-chapter-01-cabin-646.md` (the more detailed Ch1 beat-by-beat — Ch1 has both an outline and a detailed beat doc)

The character reference doc `design-docs/08-character-reference-sheets.md` should also be consulted, but the chapter outlines are the source of truth for who appears where.

When in doubt, search the outlines for each character's name. If a character appears in dialogue, narration, or a scene description in chapter N's outline, they get tagged for chapter N.

### Adding the tag to the gallery

The gallery cells are defined in a `CHARACTERS` array (or similar) in `game/character-gallery.html`. Each entry has a `name` field. Either:

1. **Append the tag to the name field directly:** `name: 'Henrik (Ch 1\u20138)'` — simplest, no markup changes.
2. **Add a new `chapterTag` field rendered separately:** `name: 'Henrik', chapterTag: 'Ch 1\u20138'` — cleaner separation, requires updating the cell template.

Option 1 is fine for now. If a future sprint wants to do anything fancier with chapter tags (filtering by chapter, sorting, etc.), Option 2 is easier to refactor toward then. For now: keep it simple — append to name.

The tag's visual weight should be lighter than the name. If the name renders in a stronger color/weight via the cell's CSS, wrap the chapter tag in a span with a lighter style:

```
name: 'Henrik <span class="chapter-tag">(Ch 1–8)</span>'
```

And add a corresponding `.chapter-tag` CSS rule that reduces opacity or shifts to a muted color. The exact styling is at Claude Code's discretion — the goal is "tag readable but secondary to the name."

### Moving the Capuchin

Find the Capuchin's entry in the gallery's `CHARACTERS` array. Change its `section` field from `'monsters'` to `'echo-creatures'` (or whatever the canonical section key is). If no echo-creatures section exists, create one — section header label `Echo Creatures`, positioned between the named-cast section and the monsters section.

If other characters need section reassignment, do the same for each. Keep the changes minimal and document them.

### What NOT to do

- **Do NOT redesign any character sprites.** This is a metadata and classification audit, not a visual pass. Sprite art is untouched.
- **Do NOT add new characters** that are missing from the gallery. Flag them for the expansion sprint; don't create them here.
- **Do NOT change the chapter outlines** to match a character's tag. The outlines are the source of truth. If a tag and an outline disagree, the outline wins.

## Files to create or modify

Modify:
- `game/character-gallery.html` — add chapter tags to every character cell; reclassify Capuchin (and any others surfaced by the audit); add Echo Creatures section if not already present.
- `design-docs/06-roadmap-and-open-questions.md` — one Decisions Log entry; one Sprint History row.

Do not modify:
- Any character sprite or draw function in the gallery
- The character reference doc `08-character-reference-sheets.md` — unless the audit surfaces a factual error in it, in which case flag for review rather than silently changing
- The chapter outlines themselves
- The in-game `game/index.html`

## Out of scope

- Adding new characters that are missing from the gallery. Flagged for future sprint.
- Redesigning sprites or eye treatments. Visual identity is locked.
- Creating new character sections beyond Echo Creatures (if needed).
- Changing chapter outlines.
- A separate "by chapter" filter or view in the gallery. Possible future feature.

## Test checklist

1. **Open `game/character-gallery.html`.** Every character cell now displays an inline chapter tag after the name.

2. **Verify a sample of chapter tags against the outlines:**
   - Henrik: tag includes Ch 1 (verify via `04-chapter-01-cabin-646.md` Henrik scenes) and at least one other chapter (he's a hub character; should appear in every chapter outline)
   - Babcia: tag includes Ch 1 only, unless an outline explicitly places her in another chapter
   - Pocong: tag is Ch 6 only (Indonesian folklore)
   - Sandy: tag is Ch 3 only
   - Pip and Pätu: tags are Ch 1–8 (or whatever range is verifiable)

3. **Capuchin in Echo Creatures section.** The Capuchin cell now appears in the Echo Creatures section, not Monsters. Section header reads "Echo Creatures" (or equivalent).

4. **Any other reclassifications flagged in the report.** If the audit surfaced other section changes, those cells are in their new sections.

5. **Chapter tag visual weight.** Tags are visually lighter than character names — they read as secondary information.

6. **No regression on character art.** Every character renders as before. Sprites, animations, speaking states all work.

7. **No console errors.**

8. **Doc updates landed.** Doc 06 has the new Decisions Log entry and Sprint History row.

## Report back

After Sprint 14.5 lands, Claude Code reports:

1. **The complete list of chapter tags assigned.** A table or list mapping each character to their canonical chapter assignment, with a one-line justification (e.g., "Henrik (Ch 1–8): hub character, appears in every chapter outline as the ship's chef").

2. **Any classification changes beyond the Capuchin.** If the audit surfaced other section reassignments, list them.

3. **Characters in the gallery but not in any outline.** Flagged for review. These could be leftovers from early concepts or genuine gaps in the outlines.

4. **Characters in outlines but not in the gallery.** Flagged for the future character gallery expansion sprint. List by chapter.

5. **Any chapter tag where the assignment was ambiguous and required judgment.** Explain the call and the reasoning.

6. **Any contradictions discovered between the character reference doc and the chapter outlines.** Flag for review, do not silently resolve.
