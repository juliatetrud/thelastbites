# Sprint 34: Cinematic 6b — Erik Appearance Fix (Bug #54)

## Goal
Bring Erik's rendering in Cinematic 6b into line with locked canon: a clearly-visible face and blond hair, fixing the gap between the code and Decisions B/C.

## Why this is its own sprint
Sprint 31 updated the design docs to say Erik is blond with a clear face (Decisions B and C, 2026-06-02), but the actual code in `game/index.html` was never changed. Sprint 33 verification found the contradiction and filed it as **bug #54**: `drawMemory6bScene` still turns Erik's face away and paints his hair the wrong color. This is a canon violation in shipped code — the docs and the game currently disagree. It gets fixed first, and alone, so Julia can verify the face looks right before the remaining prop/treat work piles on top of it.

---

## The bug (from Sprint 33 verification, issue #54)

In `drawMemory6bScene` (`game/index.html`, ~line 8625), Erik currently renders with:

1. **Face turned away** — a code comment reads "FACE TURNED AWAY (critical art note)." This was the *old* canon (partial obscurity, recognizable only on a later viewing). **Decision C retired that requirement** — Erik's face is shown clearly in Ch1.
2. **Wrong hair color** — `#8c6040` (dark brownish-copper). **Decision B locks Erik's hair as blond `#d8b860`.**

---

## Locked canon to apply (Decisions B + C, 2026-06-02)

**Decision B — Erik's appearance:** blond hair `#d8b860`, blue eyes (pupil `#2a4878`), fair skin, age 11, gap tooth, Norwegian. This is the single canonical Erik, consistent across all three of his appearances (Cinematic 6b, the Ch6 photograph, the Ch7 ghost).

**Decision C — face shown clearly:** the partial-obscurity requirement for Cinematic 6b is retired. Erik's face is rendered clearly. The recognition payoff does not depend on hiding the Ch1 face — it lives in the Ch6-photo → Ch7-ghost chain (Pip sees Erik clearly in Ch6 but doesn't yet know him; recognition fires in Ch7 when he meets the ghost). Showing the face clearly in Ch1 is consistent with this.

> Sources: `06-roadmap-and-open-questions.md` Decisions Log (Decisions B, C, 2026-06-02); `08-character-reference-sheets.md` (Erik entry); `03-art-and-aesthetic.md` (§ Cinematic 6b); `10-visual-design-spec.md` (Cinematic 6b).

---

## What this sprint changes

In `drawMemory6bScene` (and any helper it calls to draw Erik):

- **Turn Erik's face toward the viewer** so it reads clearly. Remove/replace the "FACE TURNED AWAY" treatment and its comment. The face should be legible in the memory's lighting — a young boy learning to make lefse, recognizable as a specific child.
- **Recolor the hair to blond `#d8b860`.** Replace `#8c6040`.
- **Confirm the eyes read as blue** (pupil `#2a4878`) and **skin reads as fair**, consistent with the character sheet. Add if absent.
- **Include the gap tooth** if the face is drawn at enough detail to show a mouth; if the cinematic framing doesn't show teeth, this is not forced.
- Erik is **~11 years old** — confirm the proportions match a child of that age (per the door-height scale: children ~0.35–0.45 door-heights), not a younger or older read.

Everything else in Cinematic 6b stays as-is: the lefse-making memory, the older-Henrik figure teaching him, the memory-mist treatment (`isMemory`), the shimmer-dissolve, the composition and lighting. **Only Erik's face-direction and coloring change.**

---

## Consistency check against the other two Erik appearances

Erik must match across Cinematic 6b, the Ch6 photograph, and the Ch7 ghost, because the recognition beat depends on the faces matching. This sprint only edits 6b, but verify the values used here are the same canonical values the gallery's `drawErik` and any Ch6/Ch7 rendering will use:

- Gallery `drawErik` (`character-gallery.html`) is marked `designed: true` — check its hair/eye/skin colors match `#d8b860` / `#2a4878` / fair. If the gallery Erik already uses the right values, 6b should match *it*. If the gallery Erik is also wrong, note it (do not necessarily fix the gallery in this sprint unless it's a trivial color constant — flag for the gallery sprint).

The goal is one Erik, three places, same face.

---

## Definition of done

- [ ] In Cinematic 6b, Erik's face is turned toward the viewer and reads clearly — no turned-away/obscured treatment.
- [ ] Erik's hair renders blond `#d8b860` (the `#8c6040` value is gone from his rendering).
- [ ] Erik's eyes read blue (`#2a4878`), skin reads fair.
- [ ] Erik reads as an ~11-year-old child in proportion.
- [ ] The "FACE TURNED AWAY (critical art note)" comment is removed or corrected so future readers aren't misled.
- [ ] No other element of Cinematic 6b changes (memory mist, lefse memory, Henrik figure, shimmer, composition all intact).
- [ ] Erik's 6b colors match the canonical values used by the gallery `drawErik` (or any mismatch is flagged).
- [ ] Issue #54 closed with the resolving commit SHA.

---

## Files to create or modify

- `game/index.html` — `drawMemory6bScene` and any Erik-drawing helper it calls.
- `06-roadmap-and-open-questions.md` — Sprint 34 Sprint History row; a Decisions Log entry is **not** needed (no new decision — this implements existing Decisions B/C; the row should note it resolves the code/doc gap #54).
- `art-checklist.md` — update the Cinematic 6b row note so it no longer implies the obscured-face/wrong-color version (the verification doc already flagged this; close the loop).

---

## Out of scope

- **No prop/treat/aurora work** — that's the next sprint (cabin desk/washstand/drawer, hallway bulletin board, grandparents' armchair, kitchen copper pots, chapter-wide aurora, the three treats).
- **No changes to the Ch6 photograph or Ch7 ghost rendering** — those chapters aren't built yet; this sprint only fixes the existing Ch1 cinematic. (The consistency check above is verification, not a build.)
- **No gallery redesign** — if the gallery's `drawErik` colors are also off, flag for the gallery sprint rather than fixing here, unless it's a one-line color constant.
- **No changes to Cinematic 6a** (gravlaks / grandfather memory) — only 6b.
- **No re-composition of 6b** — face direction and color only, not a new layout.

---

## Test checklist

- [ ] Play to Cinematic 6b (or use the dev path to trigger it). Erik's face is clearly visible, facing the viewer.
- [ ] Erik's hair is unmistakably blond, not dark/copper.
- [ ] Eyes read blue; skin reads fair; he looks about 11.
- [ ] The rest of the 6b memory is unchanged — Henrik teaching, lefse, mist, shimmer-dissolve all still play.
- [ ] Open `character-gallery.html`, view Erik, and confirm the 6b Erik and gallery Erik look like the same boy.
- [ ] `git diff` shows changes confined to `drawMemory6bScene` / its Erik helper (plus the doc edits) — nothing else in the game touched.
- [ ] Issue #54 is closed with the commit SHA.
