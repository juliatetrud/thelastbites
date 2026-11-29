# Sprint R16: Recipe-Site Integration + Credits + Epilogue Polish

## Goal

Wire the game to its reason for existing — each completed chapter unlocks a real recipe on
Julia's recipe site — and give the game a proper credits sequence and final epilogue
touches.

## Definition of done

- **Recipe unlock system.** On completing each chapter, the game presents the unlocked
  recipe with the R02-locked recipe-HUD copy (#40) and a link out to the corresponding
  recipe page on Julia's site. Eight unlocks:
  Ch1 lefse + gravlaks · Ch2 kodused kotletid · Ch3 Sandy's red curry · Ch4 Muhittin's
  muhammara · Ch5 Johannes's potjiekos · Ch6 lemper · Ch7 moqueca · Ch8 Babcia's pierogi.
  Unlock state persists in the save; the journal (or chapter-card flow per `03b-ui-spec.md`)
  shows which recipes are unlocked with re-visitable links.
- **URLs come from Julia.** The spec ships with a placeholder table; Julia fills the eight
  final URLs in the handoff message or a `recipes.md` in the repo. If any recipe page
  doesn't exist yet on her site, the unlock still works and links to a placeholder she
  names — never invent URLs.
- **Chapter cards** verified/implemented per `03b-ui-spec.md` (title card between chapters
  with chapter number, port name, and — post-completion — recipe unlocked line).
- **Credits sequence** replacing the bare `showGameEnd()` canvas render: after Babcia's
  "Filipek." and the fade, a slow credits roll in the game's register (creator credit for
  Julia, design/tooling note, folklore acknowledgments per chapter, the recipe-site link as
  the final card). Content drafted in the issue for Julia's word-by-word approval before
  implementation.
- **Epilogue touch (Julia's call, default yes per ch8 audit minor #7):** one added line
  making Pätu's fate explicit — she stays with Henrik; she has work too. Must fit the
  locked epilogue rhythm; drafted for approval first.
- **Embed readiness:** the game page verified to work inside the recipe site's embed
  context (iframe or direct link — whichever Julia uses; confirm which at handoff). Root
  `index.html` redirect still correct.
- One GitHub issue; Sprint History + Decisions Log same commit; pushed clean; `DEBUG_WARP`
  false.

## Context from design docs

- `README.md` / `01-story-bible.md` — the game is a companion to the recipe website; each
  chapter unlocks a real recipe. This is scope-locked monetization: the recipe-site link
  and nothing else.
- `03b-ui-spec.md` — journal, chapter cards, game-over/end screens.
- `06-roadmap-and-open-questions.md` — "Unlock Chapter N recipe on the recipe site" is a
  Stage-4-era goal never implemented; #40 recipe-HUD copy (locked in R02).

## Implementation notes

- Unlocks are client-side: the game links out; it does not gate content on the recipe site
  itself (no backend, no accounts). If Julia wants site-side gating, that's her site's
  work — log as an open question, out of game scope.
- Links open in a new tab so the game (and its save) isn't navigated away mid-session.
- Credits roll: canvas-rendered, skippable with the action button, respects reduced-motion
  sensibilities (slow, no flashing).
- No downloads; no analytics; no external scripts.

## Files to create or modify

- `game/index.html` (unlock flow, chapter cards, credits, epilogue line — via pipeline)
- `recipes.md` (new, repo root or design-docs: the URL table, filled by Julia)
- `design-docs/03b-ui-spec.md` (credits + unlock flow documented)
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Recipe-site page creation or styling (Julia's site, separate workstream). Site-side
  unlock gating. Any additional monetization. New story content beyond the approved Pätu
  line.

## Test checklist

1. Complete each chapter (warp locally as needed): unlock presentation appears with locked
   copy; link opens the right URL in a new tab; unlock persists across reload.
2. Journal/chapter-card view lists exactly the recipes earned so far.
3. Credits roll plays after the Babcia epilogue, is skippable, ends on the recipe-site
   card; the final line and epilogues above it are untouched.
4. Pätu line (if approved) reads correctly in place.
5. Game runs correctly in the embed context Julia specified.
6. Julia verifies in-browser end-of-game flow. Issue closed with SHA; push verified empty;
   `DEBUG_WARP` false confirmed (this sprint uses warp heavily in local testing).
