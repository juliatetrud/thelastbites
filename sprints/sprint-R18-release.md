# Sprint R18: Release — Full Verification Run + Go-Live

## Goal

Verify the complete game end-to-end, close out every tracking artifact, and ship v1.0 live
on GitHub Pages, embedded in the recipe site.

**Prerequisite: R01–R17 all landed and verified.**

## Definition of done

- **Pre-flight audit (Claude Code, before Julia plays):**
  - `git log origin/main..HEAD --oneline` empty; working tree clean.
  - `DEBUG_WARP === false`; `warp(n)` unreachable without the flag; `?dev=1` and
    `?debug=darkcorridor` behavior confirmed harmless-by-default (present is fine; they
    must do nothing without explicit opt-in).
  - `node --check` clean on extracted JS; no `console.error`/`console.warn` spam in a
    scripted click-through.
  - `node build.js` output byte-identical to the committed `game/index.html` (pipeline in
    sync).
  - grep sweeps: zero "Marta"/"Jan"; no duplicate `drawX` base names; no TODO/FIXME/HACK
    markers without a linked issue; reserved SFX each at exactly one call site.
  - GitHub audit: issues #24, #39, #40, #41, #78 (all checkboxes), #79 (all entries) and
    every R-series issue closed; anything legitimately post-release moved to a new
    `post-release` milestone with Julia's sign-off, not silently left open.
  - Doc audit: doc 06 Sprint History includes every R-sprint; Decisions Log has no
    unresolved "PENDING"; `goal-run-state.md` archived or marked historical; build-audit
    files all show reconciled status.
- **Julia's full playthrough:** the entire game, title to credits, on the live GitHub
  Pages URL (not localhost), fresh save, no warp — the only signal that counts. She logs
  anything off; showstoppers are fixed in this sprint (diagnosis first), nits go to
  `post-release`.
- **Go-live:** confirmed serving at `juliatetrud.github.io/thelastbites` with the root
  redirect working; embedded/linked from the recipe site per R16's arrangement; hard
  refresh + a private-window load both verified.
- **Tag and record:** annotated git tag `v1.0.0` on the release SHA; a short
  `RELEASE-NOTES.md` (what the game is, chapter list, recipe links, known post-release
  items); final Sprint History row and a Decisions Log entry declaring v1.0 canon.
- One GitHub issue for the release itself, closed last, with the tag SHA.

## Context from design docs

- `README.md` — deployment target and repo layout; root `index.html` redirect.
- Every prior R-spec's out-of-scope deferrals — R18's pre-flight is where they're checked
  as either done or explicitly post-release.
- The final line is the last thing a player reads: *"Mmmm. That was a perfect last bite."*
  Verify it renders perfectly — timing, typewriter, italics convention — as the very last
  check before sign-off.

## Implementation notes

- No new features. This sprint fixes only what the pre-flight or Julia's playthrough
  surfaces, one diagnosed defect per commit.
- If the playthrough surfaces anything structural (a broken beat, a sequence break), STOP:
  that's a regression sprint, not a release-week patch. Julia decides whether to hold the
  release.
- Cache behavior on GitHub Pages: after the final push, verify with a hard refresh and
  document the propagation delay so Julia isn't debugging a stale CDN copy.

## Files to create or modify

- `RELEASE-NOTES.md` (new)
- `game/index.html` (showstopper fixes only)
- `design-docs/06-roadmap-and-open-questions.md` (final row + v1.0 entry; post-release
  question list)

## Out of scope

- Anything new. Post-release ideas (composer pass, extra ports from the deferred pool,
  save export, site-side unlock gating) are logged in doc 06 under a Post-Release heading,
  not acted on.

## Test checklist

1. Every pre-flight item above passes, evidenced in the release issue.
2. Julia plays start → "Filipek." → credits on the live URL, fresh save, no warp: complete,
   correct, and — the real bar — it *feels* right.
3. All eight recipe unlocks fire and link correctly from the live site.
4. `v1.0.0` tag pushed; release issue closed with the tag SHA;
   `git log origin/main..HEAD --oneline` empty one final time.
