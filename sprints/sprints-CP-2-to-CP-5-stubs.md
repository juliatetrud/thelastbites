# Sprints CP-2 through CP-5 — Scoped Stubs

These four sprints are scoped here but deliberately NOT fully specified, because their
details depend on Sprint CP-1's connectivity audit. Finalize each from the audit's
punch-list before handing to Claude Code. (This matches the project's rule: don't write a
detailed spec ahead of the diagnosis it depends on.)

---

## Sprint CP-2: Chapter 1 Wiring — Connect the Scenes into One Path

### Goal
Using the CP-1 audit punch-list, wire Chapter 1's scenes into a single continuous walkable
path so Pip can travel start→finish on foot without islands or dead-ends.

### Definition of done (fill specifics from audit)
- Every Ch1 gap on the CP-1 punch-list is closed: each scene→scene transition exists, its
  trigger is satisfiable in normal play, and it points at a valid target.
- Julia can walk the entire Ch1 path on foot (no `warp()`), start to finish, scene to scene,
  with no break.
- Each transition fix preserves the canonical beat order and any required gating (e.g. the
  bed-reveal-before-hallway rule, the cart puzzle before the kitchen).

### To finalize before running
Paste the CP-1 Ch1 punch-list into this spec as the explicit fix list. One transition per
punch-list item; smallest fix that connects it; written cause-then-fix per item.

### Out of scope
Dialogue/pacing, art, chapter-to-chapter hand-offs (that's CP-3), anything past Ch1.

### Governance / verify
Standard: issue + SHA, doc 06 row + Decisions entry, `node --check` PARSE OK, commit local,
do not push. Julia verifies the full Ch1 foot-walk.

---

## Sprint CP-3: Chapter Hand-offs — Connect the Chapters

### Goal
Wire the chapter-boundary transitions (Ch1→Ch2, Ch2→Ch3, … Ch7→Ch8) so the whole game is one
continuous path, per the connected-map design.

### Definition of done (fill from audit)
- Each chapter's end transitions into the next chapter's start (per the canonical chapter
  order: Bergen/ship → Tallinn → Southampton → Istanbul → Saldanha Bay → Kolonodale → Brazil
  → Greenpoint).
- Reaching the end of a chapter on foot carries the player into the next chapter's opening,
  with correct state carried/reset as the story requires.
- No chapter is a stranded island.

### To finalize before running
Use CP-1's chapter-hand-off findings. Note: this depends on each chapter being internally
connected — CP-2 does Ch1; later chapters' internal wiring may need their own CP-2-style
sprints before their hand-offs are testable. Sequence accordingly (likely: get Ch1↔Ch2 solid
first, then roll forward).

### Out of scope
Pacing, art, internal-scene wiring beyond the boundary seams (unless the audit shows a
boundary can't work without it).

### Governance / verify
Standard. Julia verifies each hand-off she can reach.

---

## Sprint CP-4: Chapter 1 Pacing Pass — Let Art Carry the Story

### Goal
Cut Chapter 1's dialogue down to what earns its place, so the story rides on art and motion
and the game keeps moving — without losing the emotional core (food, memory, grief).

### Method (this is editorial, not mechanical)
- Claude Code first studies writing-craft principles for game pacing and show-don't-tell.
  (No dedicated game-writing skill exists in the environment; reference established
  game-writing craft: cut exposition the visuals already convey, prefer one resonant line to
  three explanatory ones, keep dialogue in motion, trust the player.) If a writing/pacing
  skill becomes available, read it first.
- Claude Code proposes cuts **beat by beat**, showing the current text and the proposed
  trimmed version side by side, with a one-line rationale for each cut.
- **Julia approves each cut.** No blind mass rewrite. Julia decides what's precious vs.
  filler — she's the writer and creative director; the craft guidance informs, it does not
  decide.
- Cuts that touch the story bible / canon get logged as canon changes.

### Definition of done
- Ch1 dialogue is meaningfully trimmed; the chapter plays faster and leans on visuals.
- The grief/food/memory beats that are the heart of the chapter are preserved (Julia confirms
  none were flattened).
- Every cut was Julia-approved.

### Out of scope
Wiring (done in CP-2/3), art, chapters past Ch1 (that's CP-5), inventing new lines beyond
light connective tissue.

### Governance / verify
Standard, plus: because this edits canon, the Decisions Log must record the pacing principle
adopted and that Ch1 dialogue was trimmed under it. Julia plays Ch1 start→finish and confirms
pace + preserved heart.

---

## Sprint CP-5: Pacing Template + Roll-Forward to Ch2–8

### Goal
Lock the Ch1 pacing approach into a repeatable per-chapter method, then apply it to Chapters
2–8 one chapter at a time, Julia approving each.

### Method
- Distill the CP-4 pacing pass into a short written template (in `design-docs/`): the
  principles, the propose-then-approve loop, the "preserve the heart" guardrail.
- Apply per chapter, Ch2 first. Each chapter is its own propose→approve→verify cycle; do NOT
  batch all of Ch2–8 in one pass (too large, and pacing must be felt per chapter).

### Definition of done
- A reusable pacing template doc exists.
- Ch2 (at minimum) is paced under it with Julia's approval; remaining chapters queued as
  follow-on cycles.

### To finalize before running
Depends on CP-4 producing the principles to template. Likely run as several sub-sprints
(one per chapter), not one mega-sprint.

### Out of scope
Wiring, art, doing all chapters in one session.

### Governance / verify
Standard, per chapter. Julia plays and approves each.

---

## Sequencing note
CP-1 is runnable now. CP-2 needs CP-1's punch-list. CP-3 needs CP-2 (Ch1 connected) and
likely CP-2-style internal wiring for later chapters before their hand-offs test. CP-4 needs
the game walkable (CP-2) so pacing can be judged in motion. CP-5 needs CP-4's principles.
Run them in order; finalize each from the prior's output.
