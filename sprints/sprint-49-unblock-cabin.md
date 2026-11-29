# Sprint 49: Unblock Cabin 646 — Pip Renders, Black Hole Gone, Mirror Cinematic Pass

## Goal
Get the cabin playable again: make Pip render in Cabin 646 (the play-blocker), remove the black rectangle where the door was, and do a quick pass on the mirror cinematic so it isn't actively broken-looking. **Unblock first — the full cabin-layout rework is a separate follow-up sprint.**

## Why this is urgent and narrow
Julia cannot play past the cabin: Pip's sprite does not render there, so there's no character to move. This sprint fixes the blockers and nothing else. Resist scope creep — the cabin's wrong (hallway-shaped) layout and the "small ship bedroom with big windows" redesign are explicitly deferred to the next sprint. Get her playing again.

## Tone
Spooky, humorous, warm; gentle never cruel (Aesthetic Rule 11).

---

## The bugs

### 1. Pip does not render in Cabin 646 (PLAY-BLOCKER — top priority)
In the cabin, Pip's sprite is absent — the player has no character and cannot play.
- **Diagnose first.** Find *why* Pip isn't drawing in the cabin specifically (he renders in other rooms). Candidates to check: does the cabin render path actually call Pip's draw function? Is something drawn *after* Pip overpainting him (e.g. the Sprint 45 door-removal dark fill, the big window, a wall layer)? Is a state flag (opening sequence, cinematic, bed-reveal) leaving Pip hidden in the cabin? Is the camera/positioning putting him off-screen? Report the actual cause.
- **Fix** so Pip renders and is controllable in the cabin, consistent with how he renders in the hallway and grandparents' cabin.

### 2. Black rectangle where the door was
Sprint 45 "removed" the cabin door by drawing a dark `#0a1228` fill over it. That patch now reads as a **black hole** in the wall. The door should be *gone*, not covered.
- **Fix:** remove the dark-fill patch entirely. The wall at that position should render as normal wall (same treatment as the rest of the cabin wall), not a dark rectangle. If removing the door left a gap in the wall drawing, fill it with the normal wall, not a near-black block.
- (Note: this dark fill may also be what's overpainting Pip — check the interaction with bug 1.)

### 3. Mirror cinematic looks bad — quick pass only
The mirror face-melt cinematic reads poorly. **This sprint does a quick improvement pass only** — make it not actively bad (legible melt, the ghostly reflection reads) — not a full redesign. A deeper cinematic redesign can come later if Julia still wants it after seeing this pass.
- Improve the most obvious problems (whatever reads as broken/crude), keeping the existing structure. Don't rebuild it from scratch.

---

## Definition of done
- [ ] Pip renders and is controllable in Cabin 646, like in other rooms; the cause of his absence is identified and reported.
- [ ] No black rectangle in the cabin wall where the door was; that area renders as normal wall.
- [ ] The mirror cinematic reads acceptably (legible melt → ghostly reflection); not a full redesign, just no longer broken-looking.
- [ ] Julia can play through the cabin again.

## Files to modify
- `game/index.html` — Pip render fix in the cabin path; removal of the door-removal dark fill (normal wall instead); quick mirror-cinematic pass.
- `06-roadmap-and-open-questions.md` — Sprint 49 Sprint History row (note the cabin *layout* rework is deferred to the next sprint).

## Out of scope (deferred to the next sprint)
- **The cabin layout rework** — the cabin currently uses hallway-shaped proportions; it should become a small ship bedroom (like the grandparents' room) with big windows. **Not this sprint.**
- **Full mirror-cinematic redesign** — only a quick pass now.
- **Furniture/prop repositioning, the big window's final placement** — part of the layout rework.
- **Anything downstairs.**

## Test checklist
- [ ] Enter Cabin 646: Pip is visible and can be moved left/right.
- [ ] The wall where the door was is normal wall — no black rectangle.
- [ ] Trigger the mirror cinematic: it reads acceptably, no longer obviously broken.
- [ ] Play continues past the cabin (bed reveal, exit, etc.) without the render blocker.
- [ ] `git diff` confined to the listed files; committed and pushed; SHA reported. Report the diagnosed cause of the Pip-render bug.
