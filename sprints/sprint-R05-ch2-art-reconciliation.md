# Sprint R05: Chapter 2 Art Reconciliation + Verification (Käsmu, Estonia)

Instance of the per-chapter template `sprint-G4-plus-per-chapter-art-reconciliation-TEMPLATE.md`.
**Prerequisite: R03 landed and Julia has approved the Ch2 gallery assets.** Do not batch
with other chapters.

## Goal

Bring every Ch2 sprite, room, and cinematic in `game/index.html` onto the codified pixel
doctrine by deriving it verbatim from the approved gallery draw functions, then get Ch2 its
first real in-browser verification.

## Definition of done

- A written **Ch2 art audit** exists in the sprint's GitHub issue: every Ch2 asset from
  `art-asset-master-list.md` and `ch2-build-audit.md` listed, each marked on-model or
  off-model, each off-model asset mapped to its canonical gallery function.
- Every off-model asset replaced with gallery-derived art. No non-codified style, black
  outline, or off-palette color remains in Ch2.
- Ch2 still plays end-to-end (lower deck → Käsmu → altar → cottage → sincerity puzzle →
  lunchbox taste → return); no beat, trigger, or collision broken by art swaps.
- The Ch2 items on issue **#78 (visual confirmation backlog)** are checked off by Julia's
  actual in-browser pass — this is Ch2's first visual verification since GOAL-1:
  lower deck (portholes, candles, pan aura); Käsmu (fog, birch, altar stone, cottage door,
  geraniums); cottage interior; drawPätu; drawHaldjas; drawLeida; object-memory-pan and
  lunchbox-taste cinematics; sincerity-puzzle three-door overlay; Haldjas at the altar.
- Issue opened/closed with SHA; Sprint History row + Decisions Log same commit; pushed
  clean; `DEBUG_WARP` false in anything pushed.

## Context from design docs

- `ch2-build-audit.md` — what GOAL-1 built; known Ch2 gap: Haldjas/Leida were
  `designed: false` (now resolved by R03).
- `ch02-tallinn-outline.md`, `ch02-sincerity-puzzle-spec.md` — beat intent, so art swaps
  don't contradict staging.
- Galleries + `art-asset-master-list.md` + doctrine docs (`03`, `11`, `12`).

## Implementation notes

- **Audit before any edit.** If the audit finds an asset with no gallery source, STOP —
  that's a gallery-sprint gap, flag it; do not improvise in-game.
- Derive verbatim from gallery functions via the `art-source.js` → `node build.js`
  pipeline. An art swap must not change collision boxes, trigger zones, or beat order.
- One commit per asset group.
- While in the file: verify Pätu uses the shared `drawPatu`, not a local copy.

## Files to create or modify

- `game/index.html` (Ch2 art only, via pipeline)
- `ch2-build-audit.md` (append audit result + reconciliation record)
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Other chapters. Kinetic upgrade of the sincerity puzzle or any stub (R12). New story,
  rooms, dialogue, or gallery design work.

## Test checklist

1. Audit complete and mapped in the issue before the first art commit.
2. Play Ch2 start to finish — every asset on-model, all beats reachable, no console errors.
3. Sincerity puzzle still functions (doors close off after wrong choice).
4. Julia checks off the Ch2 block of #78 in-browser (Cmd-Shift-R).
5. `node --check` clean; `git log origin/main..HEAD --oneline` empty after push.
