# /goal: Connect the Map & Fix the Pacing (CP-1 → CP-5)

## The goal
Make *The Last Bites* a continuous, walkable game with story that rides on art and
motion — not walls of text. Get Chapter 1 fully connected and well-paced, then roll the
same method forward through Chapters 2–8.

## Status
- **CP-1 (Connectivity Audit) is DONE.** Saved at `design-docs/audits/connectivity-audit-2026-06.md`
  (issue #101, SHA 7e18813). It found: all seven chapter hand-offs are wired
  (`startChapter2–8` each have a call site + valid entry room; Ch8 ends with credits);
  intra-chapter flag reachability was deliberately NOT traced (handed to CP-2/CP-3);
  Ch1's gaps are captured in the audit's punch-list (PL-1, PL-2, PL-3…); and Ch4–7 reuse
  the Ch1 kitchen room for the recurring Henrik photograph beat (by design — not a bug).
- **CP-2 through CP-5 are below.** Run them in order. Each ends with a STOP for Julia's
  in-browser verification.

## How to run this goal
Execute CP-2, then CP-3, CP-4, CP-5, in order. **Before each sprint, re-read the CP-1 audit
file** (`design-docs/audits/connectivity-audit-2026-06.md`) — its punch-list is the input
that makes these sprints concrete. Do NOT proceed past a sprint until Julia has verified it
in-browser and said continue.

---

### CP-2 — Chapter 1 Wiring
**Goal:** Using the CP-1 audit's Ch1 punch-list, wire Chapter 1's scenes into one continuous
walkable path so Pip travels start→finish on foot with no islands or dead-ends.
**Do:** Re-read the audit. For each Ch1 punch-list item (PL-1, PL-2, PL-3…), write the root
cause, then apply the smallest fix that connects that transition — each must exist, have a
trigger satisfiable in normal play, and point at a valid target. Preserve canonical beat
order and required gating (bed-reveal-before-hallway; cart puzzle before kitchen). Also
verify intra-chapter flag reachability for Ch1 (the beats that unlock each transition can
actually be satisfied on foot) — CP-1 left this untraced.
**If a punch-list item needs a design decision** (e.g. how a transition should behave, not
just that it's missing), STOP and ask Julia rather than guessing.
**Done when:** Julia can walk all of Chapter 1 on foot (no `warp()`), scene to scene, start
to finish, no break.
**Out of scope:** dialogue/pacing, art, chapter-to-chapter hand-offs (CP-3), anything past Ch1.

### CP-3 — Chapter Hand-offs & Later-Chapter Internal Wiring
**Goal:** The whole game is one continuous path — each chapter connects internally and hands
off to the next.
**Do:** CP-1 found the chapter-boundary transitions exist. Confirm each hand-off actually
carries the player from one chapter's end into the next chapter's start with correct state,
and that each chapter is internally connected the way CP-2 connected Ch1 (apply CP-2-style
wiring per chapter as needed). Sequence: solidify Ch1↔Ch2 first, then roll forward chapter by
chapter. Verify intra-chapter flag reachability per chapter (the beats CP-1 didn't trace).
**Done when:** the player can walk from the start of the game through the chapter boundaries
Julia can reach, no stranded islands.
**Out of scope:** pacing, art.

### CP-4 — Chapter 1 Pacing Pass (editorial — Julia approves every cut)
**Goal:** Cut Ch1 dialogue to what earns its place; the story rides on art and motion; the
game keeps moving — WITHOUT losing the emotional core (food, memory, grief).
**Method:** There is no dedicated game-writing skill in the environment; apply established
game-writing craft — cut exposition the visuals already convey, prefer one resonant line to
three explanatory ones, keep dialogue in motion, trust the player. **Propose cuts BEAT BY
BEAT**, showing current text vs. trimmed version with a one-line rationale each.
**JULIA APPROVES EACH CUT. No blind mass rewrite.** She decides what's precious vs. filler —
she is the writer and creative director; craft guidance informs, it does not decide. Present
the proposed cuts and STOP for her approval before applying.
**Done when:** Ch1 plays faster and leans on visuals, every cut was Julia-approved, and the
grief/food/memory beats are preserved (Julia confirms none were flattened).
**Canon:** cuts that touch the story bible are canon changes — log them.
**Out of scope:** wiring, art, chapters past Ch1, inventing new lines beyond light connective
tissue.

### CP-5 — Pacing Template + Roll-Forward to Ch2–8
**Goal:** Lock the Ch1 pacing approach into a repeatable per-chapter method, then apply it to
Ch2–8 one chapter at a time.
**Do:** Distill CP-4 into a short pacing-template doc in `design-docs/`. Then apply per
chapter, Ch2 first, each as its own propose→approve→verify cycle. Do NOT batch all of Ch2–8
in one pass. STOP for Julia's approval per chapter.
**Done when:** the template exists and Ch2 (at minimum) is paced under it with Julia's
approval; remaining chapters queued as follow-on cycles.

---

## Standing constraints (ALL sprints)
- **Written root-cause diagnosis before any fix.** Acting before confirming the cause has
  repeatedly caused rework on this project.
- **One GitHub issue per sprint**, closed with the resolving SHA. Sprint History row +
  Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md` in the SAME commit as
  the work.
- **STOP after every sprint** for Julia's in-browser verification (Cmd-Shift-R). "Function
  exists" ≠ "renders correctly" ≠ "is walkable in play." Do not chain sprints without her
  confirmation.
- **`DEBUG_WARP` stays `true`** during this work for testing, and **MUST be flipped `false`
  before any push** — the `warp()` global and key-warp must not ship live.
- **Commit locally; DO NOT PUSH** until Julia explicitly says push. There is a backlog of
  ~10 unpushed commits (G1c-1 `9dc855a` through the latest); when the push finally happens,
  show `git log origin/main..HEAD --oneline` first and confirm `9dc855a` is in the list.
- **Tone is canon.** Gentle horror, warmth cutting grief, never cruel. The pacing pass
  protects the emotional core — cut filler, never the heart.
- **Single-file vanilla JS**; the established art-source.js → build.js pipeline. Any change to
  `art-source.js` requires `node build.js`. Extract inline JS and `node --check` (PARSE OK)
  after edits to `game/index.html`.
- **Diagnose from the saved audit, not from memory.** Re-read `connectivity-audit-2026-06.md`
  before CP-2 and CP-3.

## Out of scope (whole goal)
No new story/characters (beats come from `01-story-bible.md` and the chapter outlines), no new
mechanics beyond canon, no art redraws (Pip is settled as the arc ghost), no frameworks, no
tone shift.
