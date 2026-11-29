# The Last Bites — Roadmap to Release (R-series)

This is the master map of every remaining sprint from the current state (all 8 chapters
structurally complete per GOAL-1; Ch1 walkable and in polish) to a released game on
GitHub Pages, embedded in the recipe site.

The R-series numbering avoids collision with the existing 01–51, G-, M-, T-, and GOAL-
series sprints. Each R-sprint has its own standalone spec file in `sprints/`.

## Ordering and dependencies

```
R01  Ch1 playscript implementation + repo hygiene        ← run first
R02  Open-questions closeout + doc reconciliation        ← needs Julia's decisions (listed in spec)
R03  Gallery population, Ch2–Ch4                         ← Julia reviews galleries in-browser
R04  Gallery population, Ch5–Ch8                         ← Julia reviews galleries in-browser
R05  Ch2 art reconciliation + verification               ← requires R03
R06  Ch3 art reconciliation + verification               ← requires R03
R07  Ch4 art reconciliation + verification               ← requires R03
R08  Ch5 art reconciliation + verification               ← requires R04
R09  Ch6 art reconciliation + verification               ← requires R04
R10  Ch7 art reconciliation + verification               ← requires R04
R11  Ch8 art reconciliation + verification               ← requires R04
R12  Kinetic mechanics — port chapters (Ch2–Ch7)         ← after that chapter's art pass
R13  Kinetic mechanics — Ch8 finale (Pong / riddle / draw)← after R11
R14  Audio + music pass                                  ← any time after R02
R15  Save + persistence hardening                        ← after R12/R13 (schema stabilizes)
R16  Recipe-site integration + credits + epilogue polish ← after R11
R17  Mobile playtest + polish                            ← after R13/R14
R18  Release: full verification run + go-live            ← last
```

Sprints run **one at a time**. Claude Code stops after each and waits for Julia's
in-browser verification. No chaining.

## Universal governance (applies to every R-sprint, per CLAUDE.md)

1. **One GitHub issue per sprint.** Open with `gh issue create` before work starts; close
   with the resolving SHA when done. Reference issue #78 (visual confirmation backlog) and
   #79 (open questions / autonomous design calls) where a sprint touches their items.
2. **Doc hygiene ships in the same commit as primary work:** a Sprint History row and any
   Decisions Log entries in `design-docs/06-roadmap-and-open-questions.md`.
3. **Written root-cause diagnosis before any fix.** No fix without a diagnosis in the issue.
4. **Push discipline:** every sprint ends pushed to `origin/main`;
   `git log origin/main..HEAD --oneline` must be empty. Unpushed commits have repeatedly
   caused phantom-regression debugging sessions — never leave work stacked locally.
5. **No downloads, installs, or external dependencies.** Plain Node (`node build.js`,
   `node --check`) and `gh` CLI only.
6. **`DEBUG_WARP = false` before any push that goes live.** `warp(n)` may be enabled
   locally during a sprint but must be gated off in anything pushed to the live site.
7. **Gallery-first art, always.** Every character, environment, and cinematic asset is
   designed and approved in `character-gallery.html` / `environment-gallery.html` first,
   then derived verbatim into `game/index.html` via the `art-source.js` → `node build.js`
   pipeline. Never hand-build art from prose. Never invent art in-game.
8. **Namespaced draw functions.** Chapter variants use namespaced names
   (`drawBabciaCh8Standing`, not a second `drawBabcia`) — duplicate base names caused the
   silent Ch1/Ch8 override bug.
9. **"Function exists" ≠ "renders correctly" ≠ "reachable in play."** Only Julia's
   in-browser walkthrough (Cmd-Shift-R hard refresh) closes a verification item. No sprint
   is closed "verify-only" without the verification actually happening.

## Decisions Julia must make (each is flagged inside the relevant spec)

- **R01:** the three Ch1 playscript flags (Scene 3 name/role phrasing; "You cart" vs
  "Your cart"; post-bed-reveal interior-thought tone).
- **R02:** Henrik's exit choreography (#39), recipe-HUD copy (#40), Erik's age lock —
  bible says ~12, built code says 11 (#41), save v1→v2 drop behavior (#24).

## What "done" means

R18 closes when Julia has played the full game start-to-finish in a browser, every recipe
unlock fires, all art is gallery-derived, mobile works on a real phone, `DEBUG_WARP` is
false on the live site, and doc 06's Sprint History matches reality with zero open
regressions.
