# Sprint 14.7: Mobile design intent — doc patch

## Goal

Capture the mobile design intent in the docs so it doesn't live only in chat history. No code changes. Add a Decisions Log entry, three Open Questions, and slot the mobile sprints (M1, M1.5, M2) into the roadmap between Sprint 18 (character gallery expansion) and Sprint 19 (title screen).

## Definition of done

### Decisions Log entry

Append to the Decisions Log in `design-docs/06-roadmap-and-open-questions.md`:

> | 2026-05-16 | **Mobile support planned (Sprints M1, M1.5, M2).** Target: iPhone and Android, landscape-primary with fully playable portrait. Slotted between Sprint 18 (character gallery expansion) and Sprint 19 (title screen) so the title screen can be designed touch-first from day one. Input scheme: on-screen D-pad on the left, action buttons (↑ interact / ↓ collect / continue) on the right. No swipe gestures (too unreliable on small targets). Music autoplay deferred to first touch interaction. **Dialogue placement is orientation-aware:** in landscape, dialogue overlays the canvas exactly as on desktop; in portrait, dialogue lives in the bottom padding bar below the canvas. **Portrait quality target: (a) — portrait works, comfortable to play.** A higher quality target (b) — portrait polished as a first-class experience — is deferred to post-launch, contingent on observed mobile traffic share. **Control overlay aesthetic: always-visible for v1.** Subtler treatments (fade-on-touch, ghost-buttons) may follow after real-phone playtest if always-visible feels intrusive. **Sprint M1** establishes the landscape input layer, viewport scaling, orientation detection, and autoplay handling. **Sprint M1.5** adds the portrait input layer and dialogue-in-padding system. **Sprint M2** is post-playtest polish: notch/safe-area handling, button sizing tuning, ergonomic fixes from actual phone testing. |

### Open Questions section additions

Add three new entries to the **Technical** section of Open Questions in `design-docs/06-roadmap-and-open-questions.md`. These surface decisions that have to be made when drafting Sprint M1 but don't have to be answered now:

- **Canvas scaling on small portrait viewports.** Internal resolution is 480×270 (16:9). On a portrait phone (e.g. iPhone at 390×844 logical px), scaling the canvas to fit the screen width produces a canvas that is 390×219 — very small. Pip renders at roughly 32px physical. Is this readable enough, or does the portrait layout need a non-standard zoom (e.g. render only the central 320×180 of the canvas, scaled up, with the camera following Pip more aggressively)?

- **Dialogue zone behavior when no dialogue is active (portrait).** Three candidates: (A) zone always present, empty when no dialogue, never shifts; (B) zone collapses when no dialogue, canvas expands to fill, layout reflows; (C) zone holds the controls strip or ambient narration when no dialogue. Recommended default: (A) — layout stability over space efficiency. To confirm in M1.5.

- **Fullscreen behavior on iOS Safari.** Desktop game has F-key fullscreen with padding-fx (stars, fireflies, vignette). iOS Safari does not honor the standard fullscreen API; it relies on "Add to Home Screen" + standalone mode for true fullscreen. Mobile probably hides the F-key entirely and relies on the browser chrome being minimal in landscape. To confirm in M1.

### Sprint queue update

In whatever section of `design-docs/06-roadmap-and-open-questions.md` currently lists upcoming sprints (or as a new "Sprint Queue" section if none exists), record the mobile sprints in sequence:

| Sprint | Name | Status |
|--------|------|--------|
| 15 | Parallax background system | Queued |
| 16 | Hallway detail pass | Queued |
| 17 | Interior conventions doc | Queued |
| 18 | Character gallery expansion (Ch1 cast) | Queued |
| **M1** | **Mobile: landscape input + viewport** | **Queued** |
| **M1.5** | **Mobile: portrait input + dialogue-in-padding** | **Queued** |
| **M2** | **Mobile: post-playtest polish** | **Queued** |
| 19 | Title screen (touch-first) | Queued |
| 20+ | Henrik kitchen (Beat 4 rework + first-taste cinematic) | Queued |

If a Sprint Queue section doesn't exist, create one near the top of doc 06, before the existing Sprint History table.

### Design philosophy note

Add a short paragraph in `design-docs/06-roadmap-and-open-questions.md` (location: near the top, in or near the project overview) capturing the mobile philosophy:

> **Mobile philosophy:** The game is keyboard-first on desktop and touch-first on mobile, not "desktop with touch grafted on." On phone, the controls live in the device, not on top of the game — that means on-screen D-pad and action buttons rendered as honest UI chrome, not gestures that compete with browser scrolling or accidental swipes. Portrait phone is supported because that's how most people pick up a phone; landscape is the premium experience for players who want to commit. Dialogue placement is orientation-aware: in landscape it overlays the canvas like on desktop; in portrait it lives in the padding bar so the canvas stays uncluttered.

## Files to create or modify

Modify:
- `design-docs/06-roadmap-and-open-questions.md` — Decisions Log entry, three Open Questions, sprint queue table update or creation, mobile philosophy paragraph.

No code changes. No new files.

## Out of scope

- Drafting Sprint M1, M1.5, or M2 specs. Those happen when we get there in the queue.
- Any code changes for mobile support.
- Testing the live game on a phone (Julia has already confirmed it loads).
- Decisions about specific button sizes, colors, layouts. Those happen in M1.
- A mobile-specific section in `03b-ui-spec.md` or `03-art-and-aesthetic.md`. Those will be updated as part of M1/M1.5 when the actual visual specs are written.

## Test checklist

1. Open `design-docs/06-roadmap-and-open-questions.md` and confirm the Decisions Log has the new mobile entry dated 2026-05-16.
2. Confirm the Open Questions / Technical section has three new entries (canvas scaling, dialogue zone behavior, iOS Safari fullscreen).
3. Confirm the sprint queue lists M1, M1.5, M2 in sequence between Sprint 18 and Sprint 19.
4. Confirm the mobile philosophy paragraph appears near the top of the doc.
5. No code files modified.
6. Single commit with message: `Sprint 14.7: Mobile design intent — doc patch (decisions log, open questions, sprint queue)`.

## Report back

After Sprint 14.7 lands, Claude Code reports:

1. The exact location in doc 06 where each addition was placed (Decisions Log row count, Open Questions section line, sprint queue location).
2. Whether a Sprint Queue section already existed or had to be created.
3. Any phrasing changes made during the edit (the spec text above is the target, but Claude Code may improve readability — flag any meaningful changes).
