# Sprint B: Gallery Scaffold

## Goal
Build a new `environment-gallery.html` sibling file and expand both galleries so every one of the audited assets in `art-asset-master-list.md` renders as a numbered placeholder cell showing its `CH#-TYPE-##` ID — producing two complete, navigable, empty galleries Julia can scroll to confirm the inventory is fully represented before any drawing begins.

## Definition of done
- A new file `environment-gallery.html` exists at the repo root (sibling to `character-gallery.html`), structurally a twin of `character-gallery.html`: single file, vanilla JS, internal canvas cells, `image-rendering: pixelated`, a data array → `buildCell` → section rows → render loop with a `designed` branch.
- Every **ROOM, BG, and PROP** asset from `art-asset-master-list.md` has a placeholder cell in `environment-gallery.html`.
- Every **CHAR** asset from the master list has a cell in `character-gallery.html` — existing designed/placeholder cells stay as they are; any CHAR in the master list that has no gallery cell yet gets a new `designed: false` placeholder cell.
- **Every cell in both galleries displays its `CH#-TYPE-##` ID** prominently (e.g. as a label line in the cell-info block), so Julia can reference any item by ID during review.
- Cells are grouped into sections **by chapter** (Ch1–Ch8), in order. Within a chapter, group by type (rooms, then backgrounds, then props) for the environment gallery.
- A sticky nav (mirroring `character-gallery.html`'s `#gallery-nav`) lets Julia jump to each chapter section.
- Cross-chapter assets appear **once**, in their first-appearance chapter section, with their `also-appears:` chapters shown on the cell (so Julia isn't hunting for a duplicate).
- Both galleries render with no console errors. The full asset count is visible and scrollable.
- **No art is drawn.** Every new cell is a placeholder. No draw functions are written for any asset. Existing designed character draw functions are untouched.
- Sprint History row + Decisions Log entry added to `design-docs/06-roadmap-and-open-questions.md`.

## Context from design docs

### The asset inventory (authoritative source)
`design-docs/art-asset-master-list.md` is the complete, ID'd inventory produced by Sprint A. **It is the source of truth for which cells to create.** Every entry has an ID (`CH#-TYPE-##`), a name, a one-line description, and a source citation; CHAR entries also have a `gallery: existing` / `gallery: not-yet-present` field. Build cells from this list. Do not re-derive the inventory from the chapter outlines — Sprint A already did that.

### The scaffold pattern to mirror (from `character-gallery.html`)
The existing character gallery is the structural template. Its pattern, which `environment-gallery.html` must mirror:

> A `CHARACTERS` array of data objects, each like:
> ```
> { id, name, chapterTag, section, designed: false, frac, fracLabel, colorSig, tells }
> ```
> A `buildCell(char)` function that creates a `.cell` div (with `.placeholder` class when `designed: false`), a canvas, a `.cell-info` block (name + chapter-tag + colorSig + frac), and a "to be designed" disabled button; it mounts the cell into `document.getElementById('row-' + char.section)`.
> A render loop that, per cell, calls `char.drawFn(...)` when `designed` or `drawPlaceholder(...)` when not.

`environment-gallery.html` reuses this exact shape with an `ASSETS` array instead of `CHARACTERS`, and asset-appropriate fields instead of character ones (see Implementation notes).

### Cross-chapter rule (from `art-asset-master-list.md` / Sprint A Decisions Log)
Each multi-chapter asset has one entry under its first chapter with `also-appears:` notes. The gallery follows the same rule: one cell, in the first-appearance chapter section, displaying the also-appears chapters. No duplicate cells in later chapters.

## Implementation notes

### `environment-gallery.html` structure
Copy `character-gallery.html`'s overall structure (header, bg-toggle, sticky nav, gallery-main, the CSS, the `buildCell` / render-loop machinery) and adapt:

- **Data array `ASSETS`**, one entry per ROOM/BG/PROP asset:
  ```
  { id: 'CH1-ROOM-02', name: 'Main Hallway', type: 'ROOM',
    chapter: 1, section: 'ch1', designed: false,
    desc: 'The corridor outside Cabin 646…',
    alsoAppears: null,            // or e.g. 'Ch4, Ch8'
    source: 'hallway.md' }
  ```
- **Cell size:** rooms and backgrounds are wide scenes, not door-scaled figures. Use a wider canvas for the environment gallery cells than the character gallery's door-scaled cells (the character gallery uses a portrait-ish cell sized around the 32×110 door anchor; environment cells should be landscape — pick a ratio that suits 480×270-style scenes and document the constant at the top of the file). Props can share the same wide cell or a smaller square cell — your call, but keep it uniform within a type so the grid reads cleanly.
- **`drawPlaceholder` for environments:** adapt the character gallery's placeholder draw so it shows, centered in the cell: the **ID** (`CH1-ROOM-02`), the **name**, the **type**, and the **one-line description** (wrapped). The ID must be the most prominent line. No silhouette/door-fraction box — that's character-specific; replace it with a simple framed empty-scene placeholder (a bordered rectangle labeled with the ID is fine).
- **Sections:** one section per chapter, `id="row-ch1"` … `id="row-ch8"`, each with a heading like "Chapter 1 — Cabin 646". Within a chapter section, order cells ROOM → BG → PROP. Sticky nav links jump to each chapter.

### `character-gallery.html` additions
- For each CHAR in `art-asset-master-list.md` marked `gallery: not-yet-present`, add a new `designed: false` placeholder entry to the `CHARACTERS` array, in the correct existing section, with `colorSig`/`tells` from the master list and the correct `chapterTag`.
- **Do not** alter existing entries' draw functions or designed status. (Any data corrections to existing entries were handled in tune-up T1 — do not redo them here.)
- Add the asset's `CH#-TYPE-##` ID to each character cell's info block so the character gallery also shows IDs (extend `buildCell`'s `.cell-info` to render an ID line). This applies to all character cells, existing and new, so every cell in both galleries is ID-labeled and referenceable.

### ID display
Both galleries must show each cell's ID. Add a `.cell-id` line to the `.cell-info` block (style it distinctly — e.g. monospace, accent color — so it reads as a reference handle). This is the single most important new affordance: Julia reviews by ID.

## Files to create or modify
- **Create:** `environment-gallery.html` (repo root)
- **Modify:** `character-gallery.html` — add not-yet-present CHAR placeholder cells; add ID line to cell-info; no draw-function changes
- **Modify:** `design-docs/06-roadmap-and-open-questions.md` — Sprint History row + Decisions Log entry
- **Touch nothing else.** No `game/index.html`. No drawing.

## Out of scope
- Drawing or designing any asset — every new cell is a placeholder. No draw functions.
- Resolving the design-question OQs (taste-memory character treatment, Ch7 moqueca chain, Ch8 Shadow phases, Henrik-in-Ch8). Those cells are placeholders like any other; the decisions come later.
- Changing existing character draw functions or their designed status.
- Re-doing tune-up T1's data fixes (assume T1 is already merged).
- Building any room layout, scene, or game integration.

## Test checklist
- [ ] `environment-gallery.html` opens cleanly in a browser with no console errors.
- [ ] `character-gallery.html` still opens cleanly; all previously-designed characters still render correctly (no regressions).
- [ ] Every ROOM/BG/PROP in `art-asset-master-list.md` has exactly one placeholder cell in the environment gallery (spot-check the per-chapter counts against the master list's count table).
- [ ] Every CHAR in the master list has a cell in the character gallery (existing or newly-added placeholder).
- [ ] Every cell in both galleries shows its `CH#-TYPE-##` ID, prominently and legibly.
- [ ] Cells are grouped by chapter; sticky nav jumps to each chapter section in both files.
- [ ] Cross-chapter assets appear once (first chapter), with `also-appears:` chapters shown on the cell — no duplicates.
- [ ] Environment cells are landscape/scene-shaped, not door-scaled portrait cells.
- [ ] Sprint History row + Decisions Log entry added to `06-roadmap-and-open-questions.md`.
- [ ] No art drawn; no `game/index.html` change (git diff shows only the two gallery files + the roadmap doc).
