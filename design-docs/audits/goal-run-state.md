> **SUPERSEDED — kept for history (marked 29 Nov 2026).** This file describes The Last Bites before the Sprint 54 rebuild of 28 Nov 2026: a game with no combat and no fail states, built a different way. It does not describe the game as it is now. Current truth: `README.md` at the repo root, `design-docs/sprint-54-full-rebuild.md` (with its two addenda), `design-docs/RULINGS.md` and `game/REBUILD-PROGRESS.md`. Where this file disagrees with those, they win.

# GOAL-1 Run State

Last updated: 2026-06-16 (GOAL-1 COMPLETE — all 8 chapters built)

## Status: COMPLETE ✓

## What's built
- Ch1: complete (existing code) — audit PASS (commit `47eab8a`)
- Ch2: Estonia/Käsmu — PASS (commit `9004be2`, checkpoint `goal-checkpoint-ch2`)
- Ch3: Southampton — PASS (commit `26b0984`, checkpoint `goal-checkpoint-ch3`)
- Ch4: Istanbul/Türkiye — PASS (commit `641bd2c`, checkpoint `goal-checkpoint-ch4`)
- Ch5: South Africa/Saldanha Bay — PASS (commit `6ebc9b9`, checkpoint `goal-checkpoint-ch5`)
- Ch6: Indonesia/Kolonodale — PASS (commit `4796822`, checkpoint `goal-checkpoint-ch6`)
- Ch7: Brazil/Alter do Chão — PASS (commit `712a96f`, checkpoint `goal-checkpoint-ch7`)
- Ch8: Greenpoint/Brooklyn — PASS (commit `c4ab7b7`, checkpoint `goal-checkpoint-ch8`)

## GitHub Issues opened
- #78: Visual confirmation backlog
- #79: Open questions / autonomous design calls
- #80: Ch1 tracking issue
- #81: Ch2 tracking issue
- #82: Ch2 checkpoint pushed
- #83: Ch3 tracking issue
- #84: Ch4 tracking issue
- #85: Ch5 tracking issue
- #86: Ch6 tracking issue (TBD — to open after push)

## Architecture globals
- `pip.abilities.memoryGifting` — set in Ch5
- `ch2State` through `ch6State` — all wired to save
- `ch4WalnutsHeld` standalone bool
- Inventory items: switchblade-iris (Ch5, load-bearing Ch6+)
- Erik photograph first seen in Ch6 (dialogue only; boy of 11, blond, wooden spoon)

## Reconciliation note (R02, 2026-07-10)
The former "Ch7–Ch8: NOT STARTED / Next step / Context budget" section below was a leftover mid-run scratchpad. It is removed: the header and the commit log confirm Ch7 (`712a96f`) and Ch8 (`c4ab7b7`) both landed — GOAL-1 is COMPLETE. Post-GOAL-1 work is tracked by the R-series run (`goal-R-run-state.md`, parent issue #108).
