# Sprint M1.1: Portrait Control Polish

## Goal
Replace the "controls disappear during dialogue" behavior in portrait mode with stable, always-visible touch controls whose opacity and icon reflect the current input mode.

## Definition of done

- In portrait mode, the D-pad and action button are **never removed from the DOM** when dialogue opens or closes. No layout shift, no pop-in/pop-out.
- During **atmospheric dialogue** (SPACE-to-continue, no choices), the D-pad drops to 25% opacity. The action button stays at full opacity.
- During **choice menus** (↑↓ to navigate, SPACE to select), the D-pad returns to full opacity. The action button stays at full opacity.
- During **room exploration** (no dialogue), the D-pad and action button are both at full opacity.
- The action button's icon updates based on context:
  - Room mode: `●` (current generic icon)
  - Atmospheric dialogue: `▶` (advance)
  - Choice menu: `▶` (advance/select)
  - Cinematic with `SPACE CONTINUE` strip: `▶`
- Icon swaps are visually instantaneous — no fade or animation. The player should associate the icon change with the mode change.
- Landscape mode behavior is unchanged. The ghost-buttons / icon-swap behavior is portrait-only.
- The `body.dialogue-active` class behavior in CSS (currently `display: none` for D-pad and action) is removed and replaced by the new opacity-based rule.
- Choice menus already work on desktop via keyboard. On portrait mobile, tapping the D-pad's ▲/▼ during a choice menu navigates between choices; the action button selects. Confirm this routes through the existing keyboard-synthesis handlers — no new logic needed beyond removing the D-pad-hiding rule.

## Context from design docs

From `design-docs/03b-ui-spec.md §8 Mobile Layout` (shipped Sprint M1):

> **Dialogue in portrait:** `#dialogue-box` switches to `position: fixed; bottom: 0; left: 0; right: 0` so it appears in the bottom band below the canvas (escaping the canvas `overflow: hidden` without any DOM move). When dialogue is active, `body.dialogue-active` class hides the D-pad and action button so they don't compete. Notebook and pause icons (top-right) remain accessible during dialogue.

That last sentence is what M1.1 is replacing.

From the Mobile Philosophy paragraph in `design-docs/06-roadmap-and-open-questions.md`:

> The game is keyboard-first on desktop and touch-first on mobile, not "desktop with touch grafted on." On phone, the controls live in dedicated bands outside the canvas — a D-pad on the left handles all four arrows (← → ↑ ↓), and a single large action button on the right handles SPACE (continue, select, float). No swipe gestures; all interactions are taps and holds on visible buttons.

The principle from this paragraph that's load-bearing for M1.1: **the controls live in dedicated bands outside the canvas.** Hiding them mid-game contradicts that — they should be stable furniture, not modal UI.

From `game/index.html` (current Sprint M1 CSS, lines around 893–894):

```css
/* In portrait with dialogue active: hide movement controls so they don't
   compete with the dialogue. Notebook/pause icons stay accessible (top-right). */
body.mobile-portrait.dialogue-active #touch-dpad,
body.mobile-portrait.dialogue-active #touch-action { display: none; }
```

This rule is what's being replaced.

From `game/index.html` (current touch button HTML):

```html
<button class="touch-btn" id="touch-action"   data-key="Space">●</button>
```

The button content `●` is the static icon that needs to become contextual.

## Implementation notes

**CSS changes (`game/index.html` `<style>` block):**

Replace the existing `display: none` rule with opacity-based rules. Add a transition for smooth visual changes on opacity (the icon itself should not transition — it's a content swap, not a property change). Recommended:

```css
/* Portrait: controls always visible, opacity reflects input mode */
body.mobile-portrait #touch-dpad,
body.mobile-portrait #touch-action {
  transition: opacity 0.18s ease;
}

/* Atmospheric dialogue: D-pad ghosts, action stays bright */
body.mobile-portrait.dialogue-atmospheric #touch-dpad {
  opacity: 0.25;
  pointer-events: none;
}

/* Choice menu: both stay bright (default — no class needed) */
/* Action button is always pointer-events: auto in portrait */
```

Note: `pointer-events: none` on the ghosted D-pad prevents accidental movement-key dispatch during dialogue. Keyboard input on desktop is unaffected (the touch buttons are only wired for `touchstart` / `touchend`, not keyboard).

**Body classes:**

The current `body.dialogue-active` class is set in `showDialogue()` and removed in `closeDialogue()` plus the cinematic ESC-skip path. Replace with two more specific classes:

- `body.dialogue-atmospheric` — set when dialogue is active *without* choices (the SPACE-to-continue case)
- `body.dialogue-choice` — set when dialogue is active *with* choices (the ↑↓ navigation case)

Both classes should be removed on `closeDialogue()`. The cinematic ESC-skip path must also clear both.

The distinguishing logic in `showDialogue()`: the dialogue node has a `choices` field. If `node.choices && node.choices.length > 0`, it's a choice menu. Otherwise it's atmospheric.

Note that during a dialogue sequence, the player can step through lines and then hit a choice screen on the final line. The class needs to update as the dialogue state transitions — every time the dialogue advances to a new line, re-check whether choices are now visible and set the appropriate class. Look at `advanceDialogue()` (or whatever the line-advance function is called) and add the class update there.

**Action button icon swap:**

Add a function `updateActionButtonIcon()` that sets `#touch-action`'s `textContent` based on current game state:

- If `dialogue.active` (atmospheric or choice) → `▶`
- Else if `cinematic.active` and current strip is `'cinematic'` → `▶`
- Else → `●`

Call `updateActionButtonIcon()` from: `showDialogue()`, `closeDialogue()`, `advanceDialogue()` (or equivalent), the cinematic start/end functions, and `setControlsStrip()`. The cheapest reliable approach: call it from `setControlsStrip()` since that already fires on every UI mode change.

**Sequence of changes:**

1. CSS: replace the `display: none` rule with opacity rules tied to new classes.
2. JS: rename/split `body.dialogue-active` into `dialogue-atmospheric` and `dialogue-choice`. Update `showDialogue()`, `closeDialogue()`, cinematic skip, and any other place the old class was managed.
3. JS: add `updateActionButtonIcon()` and wire it to `setControlsStrip()`.
4. Verify the D-pad ghost opacity is high enough to read as "still here" but low enough to read as "not active" — 25% is the recommended start. Adjust by eye in DevTools device emulation.

**What not to change:**

- Landscape behavior. Landscape doesn't have the dialogue-hiding rule in the first place (the dialogue overlays the canvas, controls stay at corners). Confirm by reading the existing CSS — if landscape currently scopes any dialogue-active rules, leave them alone.
- Desktop behavior. Desktop has no `body.mobile-portrait` class so none of these rules apply.
- The notebook and pause icons at top-right. They stay accessible at all times.
- The actual key synthesis. Touch events still dispatch `KeyboardEvent`s; the existing handlers consume them unchanged.

## Files to create or modify

- `game/index.html` — CSS and JS edits as described.
- `design-docs/03b-ui-spec.md` §8 Mobile Layout — update the "Dialogue in portrait" paragraph to describe the new ghost-button behavior and contextual action icon. Remove the sentence about hiding the D-pad and action during dialogue.
- `design-docs/06-roadmap-and-open-questions.md` — add a Sprint History row for M1.1; add a Decisions Log entry for the ghost-button approach and the contextual action icon.

## Out of scope

- Haptic feedback on icon swap or mode change.
- Animated transitions on the icon itself (the icon swap is instantaneous content replacement).
- Landscape changes of any kind.
- Adjustments to dialogue box height, padding, or font size in portrait. M1.1 is about the controls, not the dialogue box.
- A pause-menu setting to disable ghost-buttons. Out of scope until the toggle proves needed.
- Reworking the notebook or pause icon visibility. They are unchanged.

## Test checklist

Walked in the running game with Chrome DevTools device emulation (iPhone 14 Pro or similar) **and** in landscape (rotate emulated device or use Galaxy S20 Ultra in landscape):

**Portrait — atmospheric dialogue:**
1. Load the game on a portrait phone preset. Dismiss the gate. Press Play.
2. Wait for the opening narration to appear. The D-pad should drop to ~25% opacity. The action button should stay at full opacity. The action button icon should change from `●` to `▶`.
3. Tap the action button — narration advances. Tap again — narration closes.
4. After narration closes, D-pad returns to full opacity and action icon returns to `●`. No layout shift at any point.

**Portrait — choice menu:**
5. Walk Pip to the cabin door (use the D-pad ← →, then ▲ to interact).
6. The cabin door dialogue should appear with choices. The D-pad should be at full opacity (specifically because choices use ↑↓). Action icon should be `▶`.
7. Tap D-pad ▲ and ▼ to move between choices — the highlighted choice changes correctly.
8. Tap the action button — the selected choice fires.

**Portrait — multi-line dialogue ending in a choice:**
9. Find a dialogue that's atmospheric for a few lines and then shows choices on the final line (the door-listen sequence works for this).
10. During the atmospheric lines, D-pad should be ghosted.
11. When the choice screen appears on the final line, D-pad should brighten to full opacity in the same instant.

**Portrait — cinematic:**
12. Trigger the grandparents' cinematic. During the cinematic, action icon should be `▶`. D-pad opacity should match dialogue state (ghosted during the narration lines; brightened if any choices appear — though the grandparents' cinematic likely has no choices).
13. After the cinematic ends, icon returns to `●` and D-pad to full opacity.

**Landscape regression:**
14. Switch DevTools to a landscape phone preset (or rotate).
15. Trigger dialogue. The D-pad and action button should remain at their landscape positions (bottom corners) at full opacity. No ghosting in landscape.
16. The action button icon should still update contextually (`▶` during dialogue, `●` otherwise) — the icon swap is universal; only the opacity behavior is portrait-only.

**Desktop regression:**
17. Open the game on desktop (no touch detected, no `body.mobile-portrait` class). Walk through a dialogue. Nothing should look different from before M1.1. The `#touch-controls` element should remain `display: none`.

**No console errors at any point.**
