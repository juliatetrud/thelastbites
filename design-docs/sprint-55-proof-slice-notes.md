# Sprint 55 — Julia's notes from playing the Sprint 53 proof slice (29 Nov 2026)

Issue #150. Saved verbatim as given. Progress is tracked in `game/REBUILD-PROGRESS.md`.

---

The Last Bites only (~/Documents/Projects/the-last-bites). Julia's notes from playing the Sprint 53 proof slice, 29 Nov 2026. Apply them to the rebuilt game in game/index.html. Commit after each part and push at the end. Track progress in game/REBUILD-PROGRESS.md so a new session can resume.

Julia's verdicts, so you know what to protect:
- Keep as is: the mother spider's look, the foreshadow, the tells, all three fight phases, and winning by tangling her silk.
- Not judged yet: retry feel, Normal vs Gentle, her exit and the hand-off to the meal. Don't change these.

PART A — quick fixes
1. Remove the "F = fight" key and its on-screen hint everywhere, in the game and in demos/proof-slice-v2.html. It restarts the fight and shouldn't exist for players.
2. The hand radio: when Pip picks it up, it goes into his pocket (the notebook/inventory) and stays with him. Any later step that needs the radio uses the pocketed one, so he never has to walk back to the grandparents' cabin. Show it in the notebook with one line of text, and say something when he pockets it.
3. Audio cue sheet. Don't add or change any audio files. Write design-docs/AUDIO-CUES.md: for every room, scene, fight phase and cinematic, list what plays, where it starts, stops, fades in or out, and crossfades, plus every sound effect and its trigger. Then mark each of those points in the code with a short `// AUDIO:` comment that matches the sheet, so the later audio pass can find them. Flag silent gaps and odd transitions in the sheet.

PART B — Chapter 1: more to see and do, better cinematics
4. Every Chapter 1 room gets denser art and more to interact with, at Sprint 53 corridor density or higher:
   - More drawn props and set dressing, with ≥3 parallax layers.
   - At least 5 inspectables per room (was 3), each with a short narrator line in the existing voice, tagged DRAFT.
   - At least 2 possessable props per room outside the fight, each with a small harmless trick. They should be fun to try, not just puzzle pieces.
   - The new text follows the dialogue rule: if the art shows it, the words don't say it. No new story facts.
5. Redo the mirror cinematic. Pip's ghost reflection must be the clear, held focus (see sprint-G3-mirror-hold-and-codify.md). Use crisp pixel art at room density, readable faces, deliberate framing and holds, and smooth easing. No blurry gradients standing in for detail. Keep Julia's Ch1 playscript lines word for word.
6. Bring every other Chapter 1 cinematic up to the same standard: the bed reveal, the grandparents' cabin, the kitchen meal and memory, the dock farewell, and the observation deck. Use more animation frames, close-ups where emotion matters, backgrounds as detailed as the rooms, and Pip unchanged (smooth bezier ghost).
7. Use tools/shot.js to render before and after pictures of every Ch1 room and every key cinematic frame into tools/shots/review-ch1/, with one contact-sheet image Julia can open.

PART C — the same pass for Chapters 2 to 8
8. Repeat steps 4, 6 and 7 for each chapter in order, one commit per chapter, with a contact sheet in tools/shots/review-chN/. Keep each chapter's creature, story and fight logic as they are.

PART D — next design step (log it, don't build it)
9. Julia wants Pip to have more fighting controls in later fights; the Ch1 spider fight is fine as it is. Add an open question at the top of design-docs/RULINGS.md proposing 2–3 options for extra fight controls that fit "Pip never hurts anything directly" (for example a dash or phase-through dodge, a charged possession, or a ghostly push using the existing boop), and which chapter each would start in.

Rules:
- No installs.
- No changes to story, creature roster, fight outcomes, the final line or the epilogue.
- Every new line of text is tagged DRAFT.
- python3 tools/check.py must end WALK OK after every commit. The bot must still win every fight.

Finish with a short report:
- what changed
- the contact sheets to look at, in order
- anything you couldn't do and why
