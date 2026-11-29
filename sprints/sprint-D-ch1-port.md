# Sprint D: Chapter 1 — Port Approved Gallery Art into the Game

## Goal
Port every Julia-approved Chapter 1 design from the galleries into `game/index.html`, so the live, playable Chapter 1 renders with the approved art — closing the gap between "approved in the gallery" and "renders well in play."

## Definition of done
- Every Ch1 character that diverges between gallery (approved) and game (live) is updated in `game/index.html` to match its approved gallery draw function.
- Every Ch1 room/prop whose approved gallery design differs from what the game currently renders is updated in the game to match.
- The approved designs render correctly *in play* — not just "the function exists." (Julia's live playtest is the ground truth; see below.)
- No design changes are introduced during porting. If a design looks wrong when ported into the game's context, flag it for a gallery revision (Sprint C follow-up) rather than fixing it ad hoc in the game.
- Sprint History row + Decisions Log entry in `design-docs/06-roadmap-and-open-questions.md`.

## Context from design docs

### Why this sprint exists (the recurring failure mode)
Project history shows repeated divergence between gallery-approved designs and what actually renders in the game: characters approved in the gallery (Babcia, Dziadek, Passenger, Doctor) continued rendering as blobs in the game until explicitly ported, because the game used older draw functions. "Approved in gallery" and "renders in game" are different states. This sprint closes that gap for all of Ch1 at once, on purpose, as the pipeline's port step.

### "Function exists" ≠ "renders well" ≠ "reachable in play" (hard rule)
A ported draw function that compiles is not done. Julia's live playtest is the only reliable signal. Past sprints shipped "complete" ports that were invisible (cabin ReferenceError), unreachable (dark corridor too dark / invisible gates), or off-model in play. Port carefully, then expect Julia to verify in-browser before this sprint is considered done.

### Gallery is the source design; game is the target
The galleries hold the approved designs (`character-gallery.html`, `environment-gallery.html`). Reproduce each approved Ch1 design in the game's draw context. The game's coordinate system, scale anchor, and room geometry differ from the gallery's cell context, so this is *reproducing the design*, not copy-pasting cell code — match the approved look at game scale.

### What to port (the Ch1 inventory)
Use the Ch1 section of `art-asset-master-list.md` as the checklist. For each Ch1 asset, determine: does the game already render the approved design (leave it), or does it render an older/divergent version (port it)? The Sprint 38 rendered-audit and the various Sprint 45–49 fixes already brought several Ch1 assets in line — do not re-port what's already correct; flag and skip.

## Implementation notes
- Go asset-by-asset through the Ch1 master-list entries. For each, compare the game's current render against the approved gallery design and port only where they diverge.
- Preserve all game-side logic: collision, interaction zones, state gating, cinematic triggers, save schema. This sprint changes *how things look*, not *how they behave*. If a visual change would affect a hitbox or interaction point, flag it.
- Follow the standing safety rules: stop and show a written report before pushing; Julia approves; then commit and push. Do not run automated browser tests — Julia hard-refreshes and verifies herself.
- Group the report by asset, noting for each: ported / already-correct-skipped / flagged-for-gallery-revision.

## Files to create or modify
- **Modify:** `game/index.html` — Ch1 character/room/prop draw functions, visual only
- **Modify:** `design-docs/06-roadmap-and-open-questions.md` — Sprint History + Decisions Log
- **Touch nothing else.** No gallery changes (galleries are the approved source; if a design needs changing, that's a gallery sprint, not this one).

## Out of scope
- Any chapter other than Ch1.
- Changing approved designs (port faithfully; flag divergence for a gallery revision instead).
- Changing game logic, interactions, gating, cinematics, or save schema.
- Building new rooms (all six Ch1 rooms already exist in the game).
- Drawing new art (that was Sprint C).

## Test checklist
*(Code-level checks Claude Code can do; final sign-off is Julia's live playtest.)*
- [ ] Each Ch1 asset is either confirmed already-correct (skipped) or ported to match its approved gallery design.
- [ ] No design was altered during porting; any divergence-in-context was flagged, not fixed ad hoc.
- [ ] All game-side logic (collision, interaction zones, gating, cinematics, save schema) is unchanged — visual-only diffs.
- [ ] `game/index.html` has no syntax errors; the game loads.
- [ ] Report lists every Ch1 asset as ported / skipped / flagged.
- [ ] Sprint History row + Decisions Log entry added.
- [ ] **Julia verifies in-browser** (hard-refresh) that the approved Ch1 art renders correctly and in play before sign-off. This sprint is not done until she confirms.
