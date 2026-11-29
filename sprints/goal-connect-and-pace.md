# /goal: Connect the Map & Fix the Pacing

## The goal in one sentence
Make *The Last Bites* a continuous, walkable game with story that rides on art and motion — not walls of text — starting with a fully connected, well-paced Chapter 1, then rolling the same method forward through Chapters 2–8.

## Why this goal now
Chapter 1's hard blockers are fixed (hallway, corridor→kitchen puzzle) and the debug `warp()` tool now lets Julia survey every scene quickly. That survey surfaced two distinct problems:

1. **The scenes are islands.** Pip cannot walk a single continuous path between them. The game is supposed to be one connected, continuous map — Pip travels an unbroken path through each chapter (and the chapters hand off in sequence). Right now the scenes exist but aren't all stitched together.
2. **Too much dialogue / poor pace.** The story is told through walls of text where the art and motion should be carrying it. The game doesn't move. It needs a pacing pass that cuts dialogue down to what earns its place, leaning on the visual storytelling the project is built around.

These are different in kind — one is **structural wiring**, the other is **editorial craft** — and they must be done in that order. You cannot judge pacing until you can walk the game in motion; pacing is felt, not read. So: connect first, then pace.

## The sequence (5 sprints)
This goal runs as five sprints. Each ends with a stop for Julia's in-browser verification. Sprints 2–5 will be written/finalized from the audit's findings (Sprint 1) so they target real gaps, not guesses.

- **Sprint 1 — Connectivity Audit (Ch1, then all chapters).** Read-only. Map every scene→scene transition that *should* exist vs. what's wired. Produce a punch-list of every gap. No fixes. (Full spec below — this is the one runnable now.)
- **Sprint 2 — Ch1 Wiring.** Using the audit punch-list, connect Chapter 1's scenes into one continuous walkable path. Verify the full Ch1 walk start→finish on foot.
- **Sprint 3 — Chapter Hand-offs.** Wire the chapter-boundary transitions (Ch1→Ch2, Ch2→Ch3, …) so the whole game is one continuous path, per the connected-map design.
- **Sprint 4 — Ch1 Pacing Pass.** Cut dialogue down to what earns its place; let art and motion carry the story. Claude Code proposes cuts beat by beat; **Julia approves each — no blind mass rewrite.** This touches canon (story bible), so it is editorial, not mechanical.
- **Sprint 5 — Pacing Template + Roll-Forward.** Lock the Ch1 pacing approach into a repeatable per-chapter method and apply it to Ch2–8, one chapter at a time, Julia approving each.

## Standing constraints (all sprints)
- **Written root-cause diagnosis before any fix.** This project has repeatedly proven that acting before confirming the cause causes re-work.
- **One sprint per GitHub issue**, closed with the resolving SHA. Sprint History row + Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md` in the same commit as the work.
- **Stop after every sprint** for Julia's in-browser verification (Cmd-Shift-R). "Function exists" ≠ "renders correctly" ≠ "is reachable/walkable in play."
- **`DEBUG_WARP` stays `true`** during this work for testing, and **must be flipped `false` before any push** (the `warp()` global and key-warp must not ship live).
- **Commit locally; do not push** until Julia confirms and explicitly says push. There is a standing backlog of unpushed commits (currently ~9, including G1c-1 `9dc855a` through the latest); when the push finally happens, confirm all of them go up (watch for `9dc855a`).
- **Tone is canon.** Gentle horror, warmth cutting grief, never cruel. The pacing pass must protect the emotional core (food, memory, grief) — cut filler, never cut the heart.
- **Pacing cuts are editorial, approved by Julia.** Claude Code proposes; Julia decides what's precious vs. filler. Art-over-text is the principle, but the *which lines* calls are the writer's.

## Out of scope for the whole goal
- No new story or characters. Beats come from canon (`01-story-bible.md`, chapter outlines).
- No new mechanics beyond what canon specifies.
- No art redraws (Pip is settled as the arc ghost; other art is a separate track).
- No framework/dependencies. Single-file vanilla JS + the established art-source/build pipeline.
- No tone shift.
