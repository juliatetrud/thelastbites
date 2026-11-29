# Sprint M1: Mobile Support

## Goal

The game is playable on phone (iOS Safari, Android Chrome) in both landscape and portrait, with on-screen touch controls in dedicated bands outside the canvas, automatic mobile detection, and a manual toggle in the pause menu to override.

## Definition of done

- On a touch-capable device, the game loads with the mobile layout active by default. On a desktop browser, the existing keyboard layout loads and is unchanged.
- The pause menu has a new "Mobile controls" toggle (On / Off) that overrides automatic detection. The setting persists across the session (does not need to persist to localStorage for v1).
- **Landscape phone:** The 480×270 canvas scales to fit the screen, preserving aspect ratio. Touch controls sit in dedicated bands outside the canvas:
  - Left band (below or beside the canvas, depending on screen shape): D-pad with four buttons — ← → ↑ ↓
  - Right band: single large action button (mapped to SPACE)
  - Notebook icon (tappable, top-right corner of the screen)
  - Pause icon (tappable, top-right corner near the music icon)
- **Portrait phone:** Canvas letterboxed — scaled to fit screen width, preserving aspect ratio. The empty bands above and below the canvas hold:
  - Bottom band: dialogue box when dialogue is active; D-pad (left half) + action button (right half) when no dialogue
  - Top band: HUD elements (notebook icon, pause icon, music icon, stomach indicator)
- The action button is positioned bottom-right of its band, raised ~80px from the bottom edge so it sits comfortably under the thumb.
- All five keyboard inputs (← → ↑ ↓ SPACE) are correctly synthesized by the touch buttons — held-down state works for movement, tap-and-release works for SPACE.
- TAB (notebook) opens via the notebook icon tap; ESC (pause) opens via the pause icon tap. The notebook and pause overlays close on tap of their respective icons again, or on tap-outside.
- The pre-title gate dismisses on tap as well as keypress (this already works per the existing code, but verify).
- No swipe gestures. No long-press gestures. All interactions are taps and holds on visible buttons.
- The keyboard input layer continues to work even when the touch UI is visible (a Bluetooth keyboard connected to a phone still drives Pip). The two systems are additive, not exclusive.
- Console clean: no errors on phone load, on orientation change, on touch input.

## Context from design docs

From `design-docs/06-roadmap-and-open-questions.md`, Decisions Log entry 2026-05-16:

> **Mobile support planned (Sprints M1, M1.5, M2).** Target: iPhone and Android, landscape-primary with fully playable portrait. Dialogue placement is orientation-aware: in landscape, dialogue overlays the canvas exactly as on desktop; in portrait, dialogue lives in the bottom padding bar below the canvas. Control overlay aesthetic: always-visible for v1.

**This sprint supersedes the original M1/M1.5/M2 split** decided 2026-05-16. The new shape: M1 covers landscape and portrait together (this sprint), M2 is post-playtest polish (notch/safe-area handling, button sizing tuning, ergonomic fixes from real-phone testing).

**Layout decisions made in planning for this sprint** (not yet in the docs — add as part of this sprint's doc work):

- D-pad on the left handles all four arrows (← → ↑ ↓). Single large action button on the right handles SPACE (continue / select / float). This replaces the earlier "three labeled action buttons" plan (interact / collect / continue) from doc 06's mobile philosophy paragraph — update that paragraph as part of this sprint.
- TAB (notebook) and ESC (pause) are tappable icons, not gestures. The existing notebook HUD icon in the top-right just needs `pointer-events: auto`; the pause icon is new, placed near the music icon top-right.
- Controls sit in **dedicated bands outside the canvas**, never overlay it. The canvas is the game; the bands are the controls. The letterbox bands in portrait mode become the dialogue zone (bottom) and control area (split between top HUD and bottom controls).
- Action button position: bottom-right of its band, raised ~80px from the bottom edge for thumb comfort.
- Mobile detection: automatic on touch-capable devices, with a manual toggle in the pause menu to force-enable or force-disable.

From `design-docs/03b-ui-spec.md` §6 (pause menu, post-Sprint 15.1):

> The pause overlay has two items: Resume and Restart Chapter. ↑↓ navigate, SPACE/ENTER select, ESC resumes.

This sprint adds a third item: **Mobile controls: ON / OFF**, behaving like a toggle.

## Implementation notes

### Mobile detection

```
isMobile = ('ontouchstart' in window || navigator.maxTouchPoints > 0)
           && !mobileOverrideOff
           OR mobileOverrideOn
```

`mobileOverrideOn` / `mobileOverrideOff` are set by the pause menu toggle. By default both are false (pure automatic detection). Re-evaluate the flag on every orientation change.

### Layout switching

Create a new top-level CSS class on `#game-wrap` or `body`: `mobile-landscape`, `mobile-portrait`, or no class (desktop). Switch the class on:
- Cold load (after mobile detection runs)
- Orientation change event
- Pause menu toggle change

Each class drives a different CSS layout. The canvas itself doesn't change size — it stays at 480×270 internal resolution, scaled by CSS. What changes is the layout of the bands around it.

### Touch button DOM

New DOM elements added inside `#game-wrap`, after the existing canvas:

```
<div id="touch-controls">
  <div id="touch-dpad">
    <button id="touch-up" data-key="ArrowUp">▲</button>
    <button id="touch-left" data-key="ArrowLeft">◀</button>
    <button id="touch-down" data-key="ArrowDown">▼</button>
    <button id="touch-right" data-key="ArrowRight">▶</button>
  </div>
  <button id="touch-action" data-key="Space">●</button>
  <button id="touch-notebook" data-key="Tab">⌧</button>
  <button id="touch-pause" data-key="Escape">⏸</button>
</div>
```

Visibility controlled by CSS based on the `mobile-landscape` / `mobile-portrait` body class. Hidden in desktop mode.

### Touch → keyboard event synthesis

For each touch button, on `touchstart` synthesize a `keydown` event with the corresponding `code`; on `touchend` / `touchcancel` synthesize a `keyup`. This routes the input through the existing keyboard handlers without rewriting any game logic.

```
// Pseudocode for one button
button.addEventListener('touchstart', e => {
  e.preventDefault();
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowLeft' }));
});
button.addEventListener('touchend', e => {
  e.preventDefault();
  window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowLeft' }));
});
```

The existing `keysHeld[code]` tracking in `handleKeyAction()` and the per-frame movement code already handle held-down state correctly. Touch synthesis just needs to fire keyup reliably — `touchcancel` is the trap (finger drags off the button without lifting); handle it the same as touchend.

For the action button (SPACE), continue / select / float all already work off the existing keydown handler, so synthesis is the same.

### Pause menu toggle

Extend the existing pause overlay (added Sprint 14.x polish batch) with a third item between Resume and Restart Chapter:

- Resume
- **Mobile controls: ON / OFF** (toggles; doesn't close menu)
- Restart Chapter

When selected, toggle `mobileOverrideOn` / `mobileOverrideOff` and re-evaluate the body class. Label updates to reflect current state.

### Viewport scaling (portrait letterbox)

In portrait mode on a tall phone, the canvas at 480×270 scaled to fit screen width will leave large bands above and below. CSS:

```
body.mobile-portrait #canvas {
  width: 100vw;
  height: calc(100vw * 270 / 480);  /* preserve 16:9 */
  display: block;
}
body.mobile-portrait #touch-controls {
  position: absolute;
  bottom: 0;
  /* ... split D-pad left half, action button right half */
}
```

In landscape, canvas scales to fit height; control bands flank it horizontally.

### Dialogue placement in portrait

When dialogue is active in portrait mode, the bottom band hides the D-pad and action button and shows the dialogue box. Pip can't move during dialogue anyway, so this is non-disruptive. When dialogue closes, the controls reappear.

The existing dialogue DOM (`#dialogue-box`) lives inside the canvas overlay layer. In portrait mode, CSS repositions it into the bottom band instead of overlaying the canvas. Use a class on `body` to switch positioning.

### Files to create or modify

- `game/index.html` — CSS additions (mobile layout classes), DOM additions (touch controls), JS additions (mobile detection, touch event synthesis, pause menu toggle item, body class management, orientation change listener).
- `design-docs/03b-ui-spec.md` — new §8 "Mobile Layout" describing the touch UI, button positions, orientation handling, dialogue placement. Update §6 (pause menu) to include the new third menu item.
- `design-docs/06-roadmap-and-open-questions.md` — update the mobile philosophy paragraph (the "three labeled action buttons" line is now wrong); add Sprint History row for M1; add Decisions Log entry; update Sprint Queue (collapse M1.5 into M1, keep M2 as post-playtest polish).

## Out of scope

- **Notch and safe-area handling.** iPhone notch insets, Android display cutouts — deferred to M2 after real-phone playtest.
- **Fade-on-touch or ghost-button styling.** Buttons are always-visible for v1 per the 2026-05-16 Decisions Log entry.
- **iOS Safari Add-to-Home-Screen / standalone mode tuning.** The F-key fullscreen behavior on mobile is an open question in doc 06; either hide F on mobile or leave as no-op for now.
- **Haptic feedback on tap.** Nice-to-have, M2 candidate.
- **Button size tuning based on screen size.** Use sensible defaults (48–60px tap targets); refine in M2.
- **Persisting the mobile-override toggle to localStorage.** Session-only for v1.
- **localStorage in general** — the game has historically avoided it for autoplay reasons. Don't add new dependencies here.
- **Re-laying out the notebook screen for portrait.** Use the existing notebook layout; verify it's readable at portrait canvas size. If it's not, flag it for a follow-up sprint rather than fixing in M1.
- **Title screen mobile layout.** The title screen already works as-is because the menu items are large DOM elements. Verify it's usable on phone, but don't restyle for mobile in this sprint.

## Test checklist

Desktop regression:
- On a desktop browser, the game loads as before — no touch buttons visible, no layout changes.
- Keyboard controls work exactly as before.

Mobile landscape (test on actual phone or Chrome DevTools device emulation):
- Game loads with the mobile-landscape layout.
- Canvas is centered, scaled to fit, aspect-correct.
- D-pad visible on the left, action button bottom-right (raised from the edge).
- Notebook and pause icons visible top-right.
- Tapping ← moves Pip left; releasing stops him. Same for → ↑ ↓.
- Tapping the action button advances dialogue, selects menu items, floats Pip in floatable rooms.
- Tapping the notebook icon opens the notebook; tapping again closes it.
- Tapping the pause icon opens the pause menu; "Resume" or tapping pause again closes it.

Mobile portrait:
- Game loads with the mobile-portrait layout.
- Canvas letterboxed at top of screen, 16:9 aspect preserved.
- Bottom band shows D-pad (left half) and action button (right half) when no dialogue.
- When dialogue fires, bottom band shows the dialogue box; D-pad and action button hide.
- When dialogue closes, controls return.
- Top band shows HUD icons.

Pause menu toggle:
- Open pause menu, see three items: Resume, Mobile controls: ON, Restart Chapter.
- Select Mobile controls — label flips to OFF. Touch UI disappears.
- Select again — label flips back to ON. Touch UI returns.
- Reload the page — the toggle resets to automatic detection (no persistence).

Orientation change:
- Rotate the phone from portrait to landscape while playing — layout switches cleanly, no broken state, Pip's position preserved.
- Rotate back — layout returns, no broken state.

Pre-title gate:
- On cold mobile load, the "Press any key to begin" gate appears. Tap anywhere dismisses it. Title screen appears, title music plays.

Console:
- No errors on cold load, on orientation change, on any touch interaction, on toggle change.
