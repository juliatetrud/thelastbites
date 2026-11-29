# Sprint CP-2b: Chapter 1 Scene Connection + Wire-Shock Timing

## Goal
Make Chapter 1 walkable start-to-finish on foot (fixing the still-present dark-corridor dead-end that two prior "fixes" failed to resolve), and fire the wire-shock float cinematic on the FIRST wire interaction instead of on return.

## Definition of done
- Julia can walk the entire Chapter 1 path on foot (no `warp()`), from the cold-open through the finale, with every scene connected — no dead-end at the dark-corridor right edge or any other seam.
- The dark-corridor puzzle chain can actually be started and completed in normal play (sconce → lights → cart → radio → janitor → stairs → kitchen), and the corridor connects forward to the kitchen.
- The wire-shock cinematic (*"Hmm. Is that a live wire?"* → lightning → float granted) fires on the player's **first** interaction with the wire, not on a second visit.
- **Verification is Julia walking it in-browser (Cmd-Shift-R), not a static trace.** Claude Code does not self-certify traversal.

## Context from design docs and prior history

**This connection fix has been closed as "done" twice and did NOT work both times.** CP-2 was closed as "verify-only" claiming Ch1 was connected; Julia's playtest dead-ended in the dark corridor anyway. A prior hallway/corridor sprint (G-S4) fixed the hallway→corridor *entrance*, but the corridor→kitchen *exit* still dead-ends. **Do not trust prior "connected" claims — diagnose why they didn't hold before changing anything.**

**Observed failure (Julia's 2026-07-03 playtest):** In the dark corridor at `pip.x ≈ 948` (right edge), the game ends — Pip cannot go further. The debug chip showed ALL chain flags `no`: `lights lit: no`, `sconceFixed: no`, `cartFound: no`, `radioDiscovered: no`, `janitorPaged: no`, `janitorWalked: no`, `cart gone: no`. So the entire sconce→lights→cart→radio→janitor→stairs sequence never engaged — the player reached the exit edge without any of the puzzle having started, and the gated exit refused.

**Canonical corridor chain** (`design-docs/dark-corridor.md`, `ch01-canonical-beat-order.md`): the dark corridor is gated — the player fixes a sconce to light the corridor, finds the janitor's cart blocking a stairwell, backtracks to the grandparents' cabin to page the janitor on Dziadek's radio, returns to find the cart cleared, then descends the stairwell to the kitchen where Henrik is.

**Wire-shock beat** (two-stage float unlock, `dark-corridor.md`): interacting with the live wire delivers the second-stage float boost (`floatBoosted = true`) via a lightning-strike cinematic, with Pip's interior thought *"Hmm. Is that a live wire?"* Julia confirms the cinematic itself is great — the ONLY problem is timing: it currently fires on the second interaction with the wire, and must fire on the first.

**Connection requirement (Julia):** Pip must get from each scene to the next. Connect scenes edge-to-edge OR via a short connective transition space — Claude Code's choice per seam. The requirement is *connected and walkable on foot*, not a specific method.

**Tone** (`01-story-bible.md`): gentle horror, never cruel. The interior-thought line stays tender/curious, not shocking.

## Implementation notes

### Part 1 — Diagnose first, in writing (MANDATORY before any fix)
Before changing code, produce a written root-cause for BOTH:
1. **Why the corridor still dead-ends.** Trace the corridor→kitchen path in `game/index.html`. Why does the puzzle chain never engage (all flags `no`)? Is the sconce not interactable / not signposted so the player never starts the chain? Is the right-edge exit gated on a flag that can't be reached? Does the stairwell descent have a valid kitchen target, or is the transition missing/stubbed? Identify the specific broken/ungated/missing link.
2. **Why prior "connection" fixes didn't hold.** What did CP-2 / G-S4 actually change, and why did the corridor→kitchen seam remain broken? (Establishing this prevents a third false "done.")

Also enumerate every Ch1 scene→scene seam and confirm which are actually traversable on foot vs. which dead-end.

Report the diagnosis. Then fix.

### Part 2 — Fix scene connections
Close every Ch1 seam that dead-ends so Pip can walk the full chapter. For the corridor specifically: ensure the puzzle chain can be engaged (the sconce is reachable/interactable and its role is discoverable), and that completing it opens the descent to the kitchen. Connection method per seam is Claude Code's choice (edge-to-edge or short transition space) — the test is that Pip walks through on foot.

Preserve the canonical gating that's intentional (bed-reveal before hallway; the corridor puzzle before the kitchen). Do not remove the puzzle — make it *engageable and completable*, then connected.

### Part 3 — Fix wire-shock timing
Change the wire interaction so the cinematic (`"Hmm. Is that a live wire?"` → lightning → `floatBoosted = true`) fires on the FIRST interaction. Find why it currently requires a second interaction (likely a two-inspect / discovery-then-trigger pattern like the radio has) and collapse it to fire on first touch. Keep the cinematic itself unchanged — Julia likes it.

## Files to create or modify
- `game/index.html` — corridor connection/gating, scene-seam transitions, wire-shock first-interaction timing.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint History row + Decisions Log entry (record: prior connection closures were premature; the corridor→kitchen seam was the real dead-end; wire-shock now fires on first interaction).
- If any art/transition-space is added via the shared source: `art/galleries/art-source.js` + `node build.js`.

## Out of scope
- The six cosmetic playtest issues except where they block traversal (uncollectable gold object, mirror replay, bed art/contrast, bed-reveal line) — those are a separate polish pass.
- Dialogue trimming / the oil-lamp line and general pacing — handled separately via the dialogue-audit docs.
- Chapters 2–8.
- Pip's sprite (settled).
- Pushing. Backlog is ~11 unpushed commits; do not push, do not touch them. `DEBUG_WARP` stays `true`.

## Test checklist
1. **Diagnosis delivered in writing** before any code change — root cause of the corridor dead-end AND why prior fixes didn't hold.
2. **STOP after the fix for Julia to walk it.** Julia plays Ch1 on foot (no `warp()`) from the start: cold-open → hallway → grandparents' cabin → Cabin 646 (mirror, bed) → hallway → dark corridor → (wire-shock on FIRST touch → float; sconce → lights → cart → radio backtrack → janitor → stairs) → kitchen (Henrik) → observation deck → finale → Ch2. Confirms continuous, no dead-end.
3. Wire-shock cinematic fires on the FIRST wire interaction.
4. `node --check` on extracted inline JS = PARSE OK.
5. One GitHub issue, closed with resolving SHA; doc 06 updated in the same commit.
6. Committed locally; NOT pushed.
