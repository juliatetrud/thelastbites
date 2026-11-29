# Sprint 31: Chapter 1 Closeout — Doc Reconciliation & Canon Lock

## Goal
Lock four new canon decisions into the design docs (no code) so the Chapter 1 art/layout build sprints that follow have a clean, conflict-free source of truth.

## This is a documentation-only sprint
**No changes to `game/index.html`.** Every deliverable is a markdown edit, a Decisions Log entry, or a GitHub issue action. Per the project's standing rule, decisions that currently live only in a planning conversation must be written into the docs *before* any build sprint executes against them. This sprint is that step. The build sprints (32 cabin layout, 33 dark-corridor lighting, 34 character art) come after.

---

## Definition of done

- [ ] **Shared-cabin-layout rule is documented as canon** in `cabin-646.md` and `10-visual-design-spec.md`, and logged in the Decisions Log.
- [ ] **Erik's appearance is locked consistently across all chapters** (blond, blue eyes, fair skin, age 11, gap tooth) in `08-character-reference-sheets.md`, `10-visual-design-spec.md`, `art-checklist.md`, `03-art-and-aesthetic.md`, `ch06-indonesia-outline.md`, and `ch07-brazil-outline.md`.
- [ ] **Cinematic 6b face-obscurity requirement is retired** — Erik's face is now shown clearly in Ch1; the recognition payoff is documented as living in the photo→ghost chain (Ch6 photo seen, Ch7 ghost recognized), which already exists in the outlines.
- [ ] **Dark-corridor minimum-visibility rule is documented** in `dark-corridor.md` and `10-visual-design-spec.md`, and logged.
- [ ] **The Bergen-departure porthole beat is logged as a new open design thread** (not built, not yet placed in the beat order).
- [ ] **The three Sprint 19 cabin open questions are marked resolved** in `cabin-646.md` (furniture/treats = builder's discretion within the shared layout; tweak in-browser later).
- [ ] **art-checklist open questions 2 and 4 (Erik partial-obscurity, face composition) are marked resolved/n-a.**
- [ ] **Decisions Log gets one entry per decision; Sprint History gets a Sprint 31 row.**
- [ ] **Stale GitHub issues are closed** (#37, #32–#35, #42–#44, #27, #15) with a short resolving note; the remaining genuinely-open Ch1 issues (#25, #26, #39, #40, #41) are confirmed still-open and tagged for the relevant upcoming build sprint.

---

## Context: the four decisions to lock

### Decision A — Shared sleeping-cabin layout

All **sleeping cabins** aboard the Mnemosyne (Pip's Cabin 646, the grandparents' Cabin 644, and any future cabin) use the **same room layout** as the grandparents' cabin: a compact, single-screen *bedroom* footprint — not a hallway-length corridor segment. The grandparents' cabin is the reference standard for cabin proportions.

Furniture, windows, treats, props, and decor **vary freely per cabin** — the shared element is the *layout/footprint and the "this is a bedroom" read*, not the contents.

**The bug this fixes:** Cabin 646 currently renders hallway-shaped (too long, with a stray door that makes it read like a corridor). It should read as a compact bedroom. Julia's locked spatial description: *Pip walks in, sees the mirror, then sees the bed to the right of the mirror.* (The implementation of the recompaction is Sprint 32, not this sprint.)

> Source: Julia, this planning session. Reconciles with `cabin-646.md` ("Camera does not scroll — the cabin fits in the 480-pixel window") and the grandparents' cabin spec in `10-visual-design-spec.md`.

### Decision B — Erik's appearance locked

Erik is **blond, blue-eyed, fair-skinned, age 11, with a gap tooth.** Norwegian. Procedural pixel art (Register A for the gameplay/photo context, Register B for cinematic), consistent with the existing 6a/6b procedural cinematics — no commissioned art, no redesign.

This is the single canonical Erik appearance and it must match across **all three places Erik appears:**
1. **Cinematic 6b (Ch1)** — Henrik teaching young Erik to make lefse.
2. **The photograph (Ch6)** — Henrik drops it; Pip sees Erik's face clearly for the first time.
3. **Erik's ghost (Ch7)** — Pip meets him in person; recognition fires.

**Conflict being resolved:** the `ch06-indonesia-outline.md` photo description currently reads "dark hair, a slight gap between his front teeth... roughly twelve." That is stale on two counts — hair color and age (Decision 8, 2026-06-01, already locked Erik at 11). Reconcile it to: **blond, blue eyes, fair, gap tooth, age 11.** Keep the gap tooth and the "caught laughing / oversized wooden spoon" character of the image. Any "twelve" reference to Erik anywhere becomes "eleven."

> Source: Julia, this planning session, building on Decision 8 (2026-06-01).

### Decision C — Cinematic 6b face is shown clearly; recognition lives in the photo→ghost chain

The prior canon required Erik's face in Cinematic 6b to be **partially obscured** (turned away / profile / half-shadow) so it would be recognizable only on a later re-viewing. **This is retired.** Erik's face is shown **clearly** in Cinematic 6b.

The recognition payoff does **not** disappear — it already lives, fully specced, in the chapter outlines and does not depend on hiding the Ch1 face:
- **Ch6** — Pip sees Erik clearly in the photograph but does **not** recognize him (recognition deliberately withheld; Pip "does not yet know").
- **Ch7** — Pip meets Erik's ghost and the recognition fires: his mind matches the boy in front of him to the boy in the Ch6 photograph.

So the structure is: *Ch1 memory (clear face, no name) → Ch6 photo (clear face, no recognition) → Ch7 ghost (recognition).* Showing the face clearly in Ch1 is consistent with this — Pip has no reason to connect a boy in Henrik's memory to anyone until he meets that boy as a ghost.

**Documents to update:** remove/replace the "partially visible, ambiguous, recognizable only on second viewing" language in `10-visual-design-spec.md` (Cinematic 6b entry), `art-checklist.md` (Cinematic 6b row + Asset commission readiness items 2 and 4 + Open Questions 2 and 4), and `03-art-and-aesthetic.md` (§ Cinematic 6b CRITICAL ART NOTE).

> Source: Julia, this planning session.

### Decision D — Dark corridor minimum visibility

The dark corridor is currently **too dark to play comfortably.** New rule: the corridor must be **visibly navigable** — gently dark and atmospheric, never frustrating-dark. Add candle/sconce lighting (or equivalent warm sources) so the player can see the room, the cart, the broken sconce, and the path, even in its pre-puzzle state.

This **softens** the current spec's "pre-puzzle: near-black with a single amber flicker." The pre-puzzle state stays *darker* than the post-puzzle (lit) state — the puzzle still meaningfully changes the lighting — but the floor of visibility rises: the player should never be navigating near-blackness.

**Principle to state once and apply game-wide:** *Every level stays fun and visible, even when the mood is dark.* Atmospheric darkness never costs the player the ability to see where they are and where they're going.

> Source: Julia, this planning session. Modifies `dark-corridor.md` and `10-visual-design-spec.md` § Dark Corridor / Stairwell ("Pre-puzzle: near-black with a single amber flicker").

---

## New open thread to log (do not build)

**Bergen departure + porthole scenery beat.** Confirmed canon that Ch1 opens with the Mnemosyne **docked at Bergen** (so `10-visual-design-spec.md`'s "Port: Bergen, Norway" is correct, not drift). Julia proposes a **new beat**: during Ch1 the ship *casts off and leaves the Bergen dock*, and the portholes/windows show passing scenery as it departs.

This is **new story content not present in any chapter outline or beat order.** It must be placed in the Ch1 beat sequence (and reconciled against `04-chapter-01-cabin-646.md`, `beats.md`, and `ch01-cabin-646-outline.md`) before it can be specced for build. Log it as an open question under § Story / Character in doc 06; do **not** fold it into the layout or art build sprints.

---

## Files to modify

| File | Change |
|---|---|
| `06-roadmap-and-open-questions.md` | Four Decisions Log entries (A–D); one Sprint History row (Sprint 31); resolve the relevant Open Questions (Sprint 19 cabin trio, art Erik-obscurity items); add the Bergen-departure open thread under § Story / Character; update Sprint Queue (add 32, 33, 34). |
| `cabin-646.md` | Add shared-cabin-layout canon; note the 646-reads-as-hallway bug + the walk-in→mirror→bed-to-the-right spatial spec (flag implementation as Sprint 32); mark § Open Questions 1–3 resolved (furniture/treats = builder's discretion, tweak in-browser). |
| `10-visual-design-spec.md` | Add shared-cabin-layout rule to the Cabin 646 and Grandparents' Cabin entries; rewrite the Cinematic 6b entry (clear face, recognition-in-Ch7 note); update Erik in § Characters introduced (Ch1) to blond/blue/fair/11/gap-tooth; soften § Dark Corridor pre-puzzle lighting line. |
| `08-character-reference-sheets.md` | Lock Erik's appearance: blond, blue eyes, fair skin, age 11, gap tooth, Norwegian. Make this the single canonical Erik entry referenced by Ch1/Ch6/Ch7. |
| `art-checklist.md` | Cinematic 6b row: remove partial-obscurity requirement, state clear face + Erik coloring; § Asset commission readiness items 2 & 4: mark resolved (no obscurity needed); § Open questions for build sprint items 2 & 4: mark resolved/n-a. |
| `03-art-and-aesthetic.md` | § Cinematic 6b CRITICAL ART NOTE: replace the obscurity instruction with the clear-face + coloring spec. Add the game-wide "dark but always visible" principle (small note). |
| `dark-corridor.md` | Add minimum-visibility rule; soften pre-puzzle near-black to gently-dark-but-navigable; keep the puzzle's lighting delta meaningful. |
| `ch06-indonesia-outline.md` | Reconcile the photograph description (Beat 9 + notes) to blond/blue/fair/11/gap-tooth. Replace "dark hair... roughly twelve." |
| `ch07-brazil-outline.md` | Verify Erik's ghost description matches the locked appearance (the recognition beat depends on photo↔ghost face match); adjust any conflicting detail. |

---

## Out of scope

- **No code changes whatsoever.** Cabin recompaction = Sprint 32. Dark-corridor lighting = Sprint 33. Character sprites = Sprint 34.
- **Not designing or placing the Bergen-departure beat** — only logging it as an open thread.
- **Not re-specifying cabin furniture or treat positions** beyond "builder's discretion within the shared layout." Julia tweaks these in-browser after Sprint 32.
- **Not touching Cinematics 6a/6b code** — they're shipped procedural; only the *spec docs* change here (the actual clear-face render, if 6b currently obscures, is a build follow-up flagged in Sprint 34).
- **Not resolving #25/#26/#39/#40/#41** — those are confirmed still-open and routed to build sprints; this sprint only closes the genuinely-stale issues.

---

## Test checklist

- [ ] Search all design docs for "dark hair" / "twelve" / "12" in any Erik context — none remain; all read blond/blue/fair/11/gap-tooth.
- [ ] Search for "partially visible" / "ambiguous" / "half-shadow" / "obscur" in Cinematic 6b context — none remain as a *requirement*; the face is documented as clear.
- [ ] `cabin-646.md` and `10-visual-design-spec.md` both state the shared sleeping-cabin layout rule, consistently.
- [ ] `dark-corridor.md` and `10-visual-design-spec.md` both state the minimum-visibility rule; the pre-puzzle "near-black" language is gone.
- [ ] Doc 06 has four new Decisions Log entries (A–D), a Sprint 31 Sprint History row, the Bergen-departure open thread, the resolved Sprint 19 cabin questions, and Sprints 32/33/34 in the queue.
- [ ] `ch06` and `ch07` Erik descriptions match each other and the character sheet (the photo↔ghost recognition still works because the faces match).
- [ ] Stale issues closed; #25/#26/#39/#40/#41 confirmed open and labeled for their build sprints.
- [ ] No diff in `game/index.html`.
