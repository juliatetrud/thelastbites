# Sprint 17: Save State

## Goal

A returning player who closes the tab mid-chapter can come back and pick up where they left off, without re-watching cinematics they have already seen.

## Definition of done

- A single auto-save slot persists to `localStorage` under the key `tlb-save-v1`.
- Auto-save fires at every beat *exit* — after a cinematic completes, after a room transition completes, after a treat is collected. Never at beat entry.
- Persisted state, at minimum: current room, Pip's position and facing, stomach value, notebook items, `cabinState` (including `bedRevealed`, `beatStage`, `mirrorRevealed`, `doctorSeen`), `chapterState.openingPlayed`, `cinematic.played` (serialized as array), `passenger.thoughtBeatFired`, `pip.float.unlocked`.
- The save object includes a schema version field. On load, version mismatch is detected and the player is dropped at the start of their current chapter rather than crashing.
- The title screen menu reads `Play` for a first-time player and `Continue` for a returning player with a valid save. Beneath `Continue`, a small lighter-weight `Start over` option appears.
- `Start over` clears the save and starts a fresh game (gate → title → opening sequence).
- The pre-title gate auto-dismisses when a valid save exists. Returning players go straight from cold load to the title screen with `Continue` highlighted.
- A subtle pulse on the notebook icon acknowledges each auto-save fire. No text, no modal.
- Pause menu gains a `Save and quit` option that auto-saves immediately, then reloads to the title screen.
- Incognito mode and disabled-storage cases are caught and treated as "no save exists" — game still works, just without persistence.

## Context from design docs

From `05-tech-architecture.md`:

> Use `localStorage`:
> ```javascript
> function save() {
>   localStorage.setItem('lastbites-save', JSON.stringify({
>     chapter: currentChapter,
>     room: currentRoom,
>     abilities: pip.abilities,
>     journal: journalEntries,
>     pairedMemories: pairedMemoryInventory,
>     flags: storyFlags,
>   }));
> }
> ```
> Auto-save when: entering a new room, completing a puzzle, triggering a cinematic, unlocking an ability, adding to the paired-memory inventory.

Use `tlb-save-v1` as the localStorage key (not the doc's `lastbites-save`, which predates the project rename). The doc's "auto-save when triggering a cinematic" should be read as **after** the cinematic completes, not when it starts — see the Save-at-exit principle below.

From `02-game-design.md`:

> The game saves to localStorage in the browser. When a player returns, they pick up where they left off. The notebook persists. Their abilities persist. Their port history persists. Their paired memory inventory persists from Chapter 5 onward.

The paired-memory inventory and port history don't exist yet (they're Ch5+). This sprint scaffolds the save shape but only writes the fields that exist today. Future sprints add to the shape.

From the 2026-05-16 Decisions Log entry (pre-title gate):

> Cold load now shows a black screen with "Press any key to begin." faded in over 1.2s. Any keypress/click/touch dismisses the gate.

The gate is a tonal threshold for new players. For returning players it auto-dismisses (still requires a gesture for autoplay, but the gesture is the keypress that selects `Continue` on the title screen).

## Save-at-exit principle

Saves fire at the **end** of a beat, never at the start. A player who closes the tab during a cinematic returns to the moment *after* that cinematic. They never re-watch it.

Concretely:
- Save after `cinematic.played.add(name)` and after the fade-out completes — not when `showCinematic()` is called.
- Save after a room transition's fade-in completes — not when `startTransition()` is called.
- Save after a collectible's pickup tween completes and the notebook item is added — not when `↓` is pressed.
- Save after the opening materialization sequence completes and the narration is dismissed — not on game start.

This means the soonest a player can have a save is after dismissing the opening narration. Before that, closing the tab returns them to the gate-and-fresh-start state. Acceptable — the opening sequence is short.

## Schema version handling

The save object includes `{ version: 1, savedAt: <ISO timestamp>, ... }`. On load:

- If `version === 1` (current), restore normally.
- If `version` is missing or doesn't match, log a console message and treat it as "no save exists." The title screen shows `Play` (not `Continue`). The orphan save is left in localStorage in case a future migration wants it.
- If JSON parse fails, same fallback.

When a future sprint changes the save shape, the `version` bumps and old saves stop loading. That's fine for v1 — the game is short, restarting is not punishing.

## Implementation notes

**File:** all changes in `game/index.html`. No new files.

**New module-level state and functions, somewhere near the existing `cabinState` / `chapterState` block:**

```
const SAVE_KEY     = 'tlb-save-v1';
const SAVE_VERSION = 1;

function buildSaveObject() {
  return {
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    currentRoom,
    pip: {
      x: pip.x,
      facing: pip.body.facing,
      stomachValue: pip.stomach.value,
      floatUnlocked: pip.float.unlocked,
    },
    cabinState: { ...cabinState },
    chapterState: { ...chapterState },
    cinematicPlayed: Array.from(cinematic.played),
    passenger: { thoughtBeatFired: passenger.thoughtBeatFired },
    notebookItems: notebook.items.map(i => ({ ...i })),
  };
}

function autoSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(buildSaveObject()));
    pulseNotebookIcon();
  } catch (e) {
    // Storage disabled / quota exceeded — silently no-op. Game still works.
  }
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data.version !== SAVE_VERSION) return null;
    return data;
  } catch (e) {
    return null;
  }
}

function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

function applySave(data) {
  // Restore all fields from the save object onto live state.
  // Order matters: set currentRoom before calling setRoomStrip, etc.
  // No render/loop calls here — caller handles the flow into gameplay.
}
```

`applySave` is the load-side reverse of `buildSaveObject`. Set each field directly. Don't call any draw functions; the next `render()` tick will pick up the new state.

**Hook auto-save into existing exit points** (don't refactor those functions, just append):

- `startTransition()` — after the fade completes and the new room is set, call `autoSave()`.
- `startCinematicFadeOut()` — inside the `setTimeout` callback, after `onEnd` is invoked, call `autoSave()`.
- `tryCollect()` — after the pickup tween's `onComplete` adds the item to `notebook.items`, call `autoSave()`.
- The opening sequence completion handler (where `openingSeq.state` becomes `'complete'` and the narration onEnd fires) — call `autoSave()` once.
- The doctor-exit cinematic's `onEnd` callback (currently sets `cabinState.doctorSeen = true`) — already covered by `startCinematicFadeOut` hook above, no separate save needed.
- The blink-back respawn — after Pip's stomach restores and he's back at the threshold, call `autoSave()`.

**Title screen integration** — modify the existing two-item menu logic in `handleTitleKey()` and the corresponding click handlers:

- On `initTitleScreen()`, call `loadSave()`. If it returns a non-null object, store it on `titleState.savedGame` and switch the menu labels.
- When a save exists, the menu has three items, not two: `Continue` / `About` / `Start over`. `Start over` is rendered in `var(--text-faint)` to read as a secondary action.
- Selecting `Continue` calls a new `startContinueToGameplay()` that mirrors `startTitleToGameplay()` but additionally calls `applySave(titleState.savedGame)` before `gameMode = 'gameplay'`. It skips the opening narration sequence entirely (`openingSeq.state = 'complete'`).
- Selecting `Start over` calls `clearSave()`, then `startTitleToGameplay()` as normal.

**Gate auto-dismiss for returning players** — in `initGate()`, before fading in the gate text, check `loadSave()`. If a save exists, skip the gate entirely: call `transitionFromGate()` immediately (still inside a user gesture? — no, but the title screen's first keypress will serve as the gesture for audio unlock, same as today's gate dismiss does). The gate overlay stays in the DOM but starts hidden.

Wait — re-read that. The gate exists *to provide* the user gesture for autoplay. If we auto-dismiss it, the title track won't play until the player presses a key on the title screen. That's fine: today's behavior already requires a keypress for the title track via `initTitleTrack()` being called from `transitionFromGate()`. Move that call into `handleTitleKey()`'s first invocation as well, or just accept that returning-player title music plays a half-second later (when they press their first arrow key). The latter is simpler.

**Pause menu `Save and quit`** — the pause menu currently has three items (Resume / Mobile controls toggle / Restart Chapter). Add a fourth: `Save and quit`. Position it between Mobile controls and Restart Chapter. Selecting it calls `autoSave()` then `window.location.reload()` — the reload returns the player to the gate-or-title flow, where their save will be detected.

**Notebook pulse** — `pulseNotebookIcon()` adds a CSS class to the notebook HUD icon for ~600ms, triggering an existing or new keyframe animation. Use the same warm-amber pulse already used when a treat is collected (the icon already pulses on pickup). If the existing animation is bound to pickup specifically, generalize it; otherwise create a small `@keyframes save-pulse` and a `.saving` class.

**Out-of-band edge case** — if the player presses `Save and quit` mid-cinematic, the save will capture state mid-beat, violating the save-at-exit principle. Two options:
1. Disable `Save and quit` when `cinematic.active` or `transition.active`.
2. Allow it but document that mid-cinematic saves will replay the cinematic on load.

Recommendation: (1). Render the pause item in `var(--text-faint)` with `pointer-events: none` when not in normal room mode.

## Files to create or modify

- `game/index.html` — all code, CSS, and HTML changes.
- `design-docs/03b-ui-spec.md` — update §7 (Title Screen) with the three-item Continue/About/Start over menu state. Update §6 (Pause Menu) with the four-item layout including Save and quit.
- `design-docs/05-tech-architecture.md` — update the Saving and Loading section to reflect the actual implementation: key name `tlb-save-v1`, schema version field, save-at-exit principle.
- `design-docs/06-roadmap-and-open-questions.md` — add a Sprint History row for Sprint 17, add a Decisions Log entry with the save-at-exit principle and version-mismatch behavior locked in.

## Out of scope

- Multiple save slots. One slot only.
- Manual save (separate from `Save and quit`).
- Save migration between versions. Version mismatch = drop and restart chapter.
- Cloud sync, accounts, cross-device.
- Persisting the mobile-override toggle to localStorage (already explicitly out of scope per Sprint M1).
- Persisting music on/off (already in localStorage as `tlb-music-on`, separate key, leave alone).
- Saving paired-memory inventory or port history — fields don't exist yet, scaffold the save shape so they can be added later but don't write them.
- A "your save is from an older version" prompt at the title screen. Future sprint if save migration ever matters.
- Saving during the title screen / About panel / pause menu itself.
- Encrypting the save (it's a single-player narrative game; cleartext JSON is fine).

## Test checklist

Fresh-game path:
- Cold load with no save in localStorage shows the gate as usual.
- Gate dismisses, title screen appears, menu shows two items: `Play` / `About`.
- Selecting `Play` starts the opening materialization sequence.
- After dismissing the opening narration, open DevTools → Application → Local Storage. A `tlb-save-v1` key exists with a valid JSON object including `version: 1` and the current room.

Auto-save points:
- Walk through a door to a new room. Save updates (check `savedAt` timestamp moves forward).
- Collect the debug Bamsemums in the hallway. Save updates. `notebookItems` contains the bamsemums entry.
- Trigger and complete the grandparents' cinematic. Save updates. `cinematicPlayed` includes `"grandparents"`.
- Notebook icon pulses briefly on each auto-save.

Continue path:
- Reload the page. Gate is bypassed (returning player). Title screen appears immediately. Menu shows three items: `Continue` (highlighted) / `About` / `Start over` (faint).
- Select `Continue`. Game loads directly into the room the player was in, with stomach value, collected items, and cinematic-played state intact.
- Opening narration does not play.

Start-over path:
- From the title screen with a save present, select `Start over`. Confirm there's no confirmation prompt (gentle game, no decision fatigue) OR confirm there is one — decide before implementing. *(Open question: see below.)*
- After `Start over`, the gate appears as for a first-time player. Save is cleared from localStorage.

Pause-menu Save and quit:
- Mid-gameplay, open the pause menu. `Save and quit` is visible as the third item.
- Select it. Game reloads. Title screen shows `Continue`.
- In a cinematic, open the pause menu. `Save and quit` is rendered faint and is not selectable.

Schema version mismatch:
- Manually edit localStorage to change `version` to `99`. Reload. Title screen shows `Play` (no `Continue`). Console log notes the version mismatch.
- The orphan save is left in localStorage (verify it's still there after the fresh game starts and overwrites it).

Storage disabled:
- Open the game in an incognito window with storage disabled (or stub `localStorage` to throw). Game loads and plays normally. No `Continue` appears. No console errors crash the loop.

Edge cases:
- Save and quit mid-cinematic should not be possible (item disabled).
- Save and quit during the opening narration should not be possible (item disabled — same gating).
- Two browser tabs of the game: behavior is last-write-wins on localStorage. Acceptable for v1; don't try to prevent it.

## Open question for Julia

Should `Start over` show a confirmation prompt ("This will erase your progress. Continue?") or just clear the save immediately? Confirmation is safer; no-confirmation is more in keeping with the game's no-friction tone. My lean is no confirmation — the game is short, restarting is not catastrophic, and a confirmation modal at the title screen feels heavy. But this is the kind of thing you should call.
