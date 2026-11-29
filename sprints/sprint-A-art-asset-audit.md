# Sprint A: Art Asset Audit & Numbering

## Goal
Produce a single canonical `art-asset-master-list.md` that inventories every piece of art the game needs — characters, room layouts, port/exterior backgrounds, ship-window views, and furniture/props/decor — across all eight chapters, each with a stable reference ID, organized by chapter.

## Definition of done
- A new file `design-docs/art-asset-master-list.md` exists.
- It contains one section per chapter (Ch1–Ch8), in order.
- Every asset has a unique stable ID in the form `CH#-TYPE-##` (see ID scheme below).
- Each asset entry includes: ID, short name, a one-line description, and the source doc/section it was drawn from (filename + heading or beat reference).
- Cross-chapter assets (a character, prop, or background that appears in more than one chapter) appear **once**, under the chapter where they **first** appear, with an `also-appears:` note listing every other chapter.
- A short "Cross-Chapter Index" at the end lists every multi-chapter asset by ID with its full chapter list, so Julia can find e.g. Henrik or Pätu without scanning each chapter.
- The four asset TYPEs (CHAR, ROOM, BG, PROP) are each present where the outlines call for them.
- A "Coverage Notes / Open Questions" section at the end flags anything underspecified in the outlines (e.g. a room mentioned but never described, a chef with no physical description) rather than inventing details.
- No art is drawn. No `.html` files are touched. This sprint produces **one markdown document only**.

## ID scheme (locked)
`CH#-TYPE-##`
- `CH#` — chapter number, `CH1`–`CH8`.
- `TYPE` — one of:
  - `CHAR` — any character or creature shown as a figure (people, ghosts, chefs, echo-creatures, named animals).
  - `ROOM` — an interior space Pip enters and moves through (a layout, not a single prop). Includes ship interiors and chef kitchens.
  - `BG` — a background/exterior/scene-backdrop: port approaches, the path leading to a chef, ship-window views, skylines, dockscapes. Anything that is a backdrop rather than a walkable room layout or a discrete prop.
  - `PROP` — furniture, decor, set-dressing, or interactive objects (a bunk, a porthole, a stove, a wine-shop counter, wall art, rugs, signage).
- `##` — two-digit sequence within that chapter+type, starting `01`, in the order the asset first appears in the chapter's beat flow.

Example IDs: `CH1-CHAR-01` (Pip), `CH1-ROOM-02` (the hallway), `CH3-BG-01` (Southampton pier approach), `CH4-PROP-05` (Muhittin's copper pots).

## Cross-chapter rule (locked)
If an asset appears in multiple chapters:
- Give it the ID of its **first** appearance (e.g. Henrik first appears in Ch1 → `CH1-CHAR-##`).
- In that one entry, add a line: `also-appears: Ch4, Ch5, Ch6, Ch7, Ch8`.
- Do **not** create a second entry in the later chapters. Instead, in each later chapter's section, the Cross-Chapter Index at the bottom of the document is where Julia will look — but you may optionally add a one-line pointer in the later chapter like `(see CH1-CHAR-07 Henrik — recurring)` if it aids readability. Keep pointers to one line; do not re-describe.

## Context from design docs

### Source documents to audit (read all of these)
- **Chapter outlines (primary source for assets):**
  - `design-docs/ch01-cabin-646-outline.md` (and the room-level docs below for Ch1 detail)
  - `design-docs/ch02-tallinn-outline.md`
  - `design-docs/ch03-southampton-outline.md`
  - `design-docs/ch04-turkiye-outline.md`
  - `design-docs/ch05-south-africa-outline.md`
  - `design-docs/ch06-indonesia-outline.md`
  - `design-docs/ch07-brazil-outline.md`
  - `design-docs/ch08-greenpoint-outline.md`
- **Ch1 room-level detail (use to enumerate Ch1 ROOM/PROP/BG precisely):**
  - `design-docs/cabin-646.md`, `design-docs/hallway.md`, `design-docs/dark-corridor.md`, `design-docs/grandparents-cabin.md`, `design-docs/kitchen.md`, `design-docs/observation-deck.md`
- **Character canon (for CHAR descriptions and to reconcile names):**
  - `design-docs/08-character-reference-sheets.md`
  - `character-gallery.html` — the existing CHARACTERS array is the authoritative list of already-known characters and their color signatures. Reconcile audited characters against it; reuse exact names and color signatures where they already exist.
- **Story/world context (for chefs, monsters, ports, recurring cast):**
  - `design-docs/01-story-bible.md`
- **Aesthetic guardrails (so descriptions stay on-tone):**
  - `design-docs/03-art-and-aesthetic.md`

### What the chapter structure tells you to look for
From `design-docs/01-story-bible.md`, every chapter follows: **wordless traversal → monster cleverness puzzle → chef encounter/recipe.** That gives you a reliable checklist per chapter:
- The **traversal** implies BG(s) and possibly ROOM(s) — the port approach, the path to the chef.
- The **monster** is a CHAR (echo-creatures per chapter are also CHAR).
- The **chef encounter** implies a ROOM (the kitchen) plus the chef CHAR and kitchen PROPs.

Per-chapter echo-creature roster (from story bible — each is a CHAR):
Ch1 spiders, Ch2 mice, Ch3 fish & deer, Ch4 cats, Ch5 rats, Ch6 tarsiers, Ch7 mosquitoes, Ch8 urban vermin.

Locked chefs/monsters already named (from story bible — reconcile, don't invent):
- Chefs: Henrik (Ch1, recurring), Leida (Ch2), Muhittin (Ch4), Johannes Delport (Ch5), Tirta (Ch6), Joana & Beatriz (Ch7). Ch3 centers on Sandy Duncan + family (Caitlin, Robert, Archie, Max, Gus, Bibi) and Edie. Ch8 is the Greenpoint climax (grandparents, Pip's parents).
- Monsters: Karakoncolos (Ch4), Mamlambo (Ch5), Pocong (Ch6), Boitatá (Ch7). Ch1–3 monsters: confirm from outlines; if a chapter's "monster" is unnamed in the outline, record it by description and flag in Open Questions.

## Implementation notes
- This is a **reading + writing** sprint. Read the docs listed above, extract assets, assign IDs, write the markdown. No code, no canvas, no HTML.
- **Derive nothing visual from prose for the purposes of *drawing*** — that rule applies to later drawing sprints. For *this* sprint you are only cataloguing what exists and citing where it's described. Where a description exists, summarize it in one line and cite the source. Where it doesn't, say so in Open Questions.
- **Reconcile against `character-gallery.html` first** for CHAR entries: if a character already has a gallery cell, reuse the exact `name` and `colorSig`, and note `gallery: existing` vs `gallery: not-yet-present`. This lets the next sprint (gallery scaffold) know which cells already exist.
- Order assets within a chapter by first appearance in the beat flow, so IDs roughly track play order.
- Keep entries terse — this is an index, not a design doc. One line of description per asset. Detail lives in the source docs you cite.

### Suggested entry format (for consistency)
```
- **CH1-CHAR-07 — Henrik.** Ship's chef; amber-cream apron; can see Pip.
  source: ch01-cabin-646-outline.md (Kitchen beat); 08-character-reference-sheets.md §Henrik.
  gallery: existing. also-appears: Ch4, Ch5, Ch6, Ch7, Ch8.
```
PROP/ROOM/BG entries follow the same shape minus color-signature/gallery fields:
```
- **CH1-ROOM-02 — Main Hallway.** The corridor outside Cabin 646; runs the length of the deck.
  source: hallway.md; ch01-cabin-646-outline.md (Hallway beats).
```

## Files to create or modify
- **Create:** `design-docs/art-asset-master-list.md`
- **Modify:** `design-docs/06-roadmap-and-open-questions.md` — add a Sprint History row for Sprint A and a Decisions Log entry recording the locked ID scheme (`CH#-TYPE-##`, TYPEs CHAR/ROOM/BG/PROP) and the cross-chapter first-appearance rule.
- **Touch nothing else.** No `.html`, no game files.

## Out of scope
- Drawing or designing any asset.
- Creating or modifying either gallery `.html` file (that's the next sprint, Gallery Scaffold).
- Writing new character/room descriptions or inventing details the outlines don't contain. Missing detail goes in Open Questions, not into the entry.
- Deciding final scale, palette, or composition for any asset.
- Reconciling contradictions between docs beyond flagging them — if two docs disagree, note both and flag; don't pick a winner.

## Test checklist
- [ ] `design-docs/art-asset-master-list.md` exists and opens cleanly as markdown.
- [ ] Eight chapter sections, Ch1–Ch8, in order.
- [ ] Every entry has a unique ID; no ID is reused; sequence numbers are contiguous within each chapter+type.
- [ ] Every entry cites at least one source doc.
- [ ] All four TYPEs (CHAR, ROOM, BG, PROP) appear somewhere.
- [ ] Spot-check the echo-creature roster: each chapter's listed creature appears as a CHAR.
- [ ] Spot-check recurring cast: Henrik, Pätu, Pip, Babcia, Dziadek each appear exactly once, under their first chapter, with correct `also-appears:` notes.
- [ ] Cross-Chapter Index at the end lists every multi-chapter asset with its full chapter list.
- [ ] Coverage Notes / Open Questions section exists and flags at least the known-thin areas (any chef with no physical description, any room named but not described).
- [ ] Sprint History row + Decisions Log entry added to `06-roadmap-and-open-questions.md`.
- [ ] No `.html` file was modified (git diff shows only the two markdown files).
