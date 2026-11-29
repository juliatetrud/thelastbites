# Sprint 45: Live-Game Fixes — Upstairs Cluster (Cabin, Hallway, Grandparents')

## Goal
Fix the actual playable game (`game/index.html`) against Julia's play-test problem list — the upstairs half: the blob characters, the cabin rework, the broken cinematics, the treat-collect flow, the tears — so the front of Chapter 1 finally looks and plays as intended.

## This sprint fixes the live game. No gallery, no audit, no foundation.
Every change lands in `game/index.html` and is verifiable by playing. The approved designs already exist in `character-gallery.html` (Sprints 40); this sprint **ports them into the game** and fixes the rest. Where a fix has an approved gallery design, match it.

## Tone & creative license
Spooky, humorous, warm; gentle, never cruel (Aesthetic Rule 11). License in the *how*, not the *what*. Flag conflicts; don't ship around them.

---

## Julia's problem list — the upstairs items this sprint fixes

### 1. Passenger NPC is a blob → port the approved gallery design
`drawPassenger` in the game renders as a featureless shape. The gallery has an approved `drawPassenger` (evening wear, white shirt-front, top hat, oblivious). **Port the gallery design into the game** so the passenger reads as the designed character.

### 2. Bulletin board fires before the "they didn't see me" beat → move it later
The hallway bulletin board currently can trigger before the passenger walks through Pip — interrupting the chapter's most important early beat (Pip realizing *they didn't see me*). **Reorder so the bulletin board comes after the passenger walk-through beat.** It must not be interactable/triggerable until that beat has played.

### 3. Babcia is a blob → port the approved gallery design
The game's `drawBabcia` is a monochrome blob; the gallery has the full approved Babcia (kerchief, quilted-square clothing, human eyes, crying overlay). **Port it into the game.**

### 4. Dziadek is a blob → port the approved gallery design
Game `drawDziadek` is a blob; the gallery now has the approved Dziadek (flat cap, deep-blue wool, quilted-square patches, grey beard). **Port it in.** (Keep his locked compositional rule: he faces the window, back to camera, in the cinematic.)

### 5. Suitcase is a square → make it a suitcase with a teddy bear
The grandparents'-cabin suitcase renders as a plain square. **Redesign it to read as a suitcase** (latches, handle, lid seam) **with a visible teddy bear on top.**

### 6. Grandparents' room is under-designed → enrich it
Blocky, sparse furniture, empty walls, flat window. **Improve the set:** more period detail, something on the walls, a less blocky read — bring it to the fidelity the room's emotional weight deserves. The window scenery is handled by the parallax engine (Sprint 42/43) if merged; ensure the window reveals it. Builder's discretion on the specific enrichments within the period vocabulary.

### 7. Pip's room (Cabin 646) rework
- **Remove the door and its dialogue.** Pip's room is not a hallway. Remove the in-room door and **completely remove** the "from the other side of the door…" dialogue — delete it, don't repurpose it.
- **Remove the porthole and its dialogue.** Replace with the big interactive window (below).
- **Add a big interactive window** revealing the parallax scenery. Inspecting it gives a line about the **beauty of the fjords** as the ship passes. (The scenery itself is the Sprint 42/43 engine showing through.)
- **Only three things are interactive in this room: the mirror, the Smørbukk, and the bed.** Remove any other interactables.

### 8. Mirror melt cinematic looks bad → redesign
`drawMirrorCinematic` — the face-melt-into-ghostly-reflection — needs proper design. It should read as Pip's face melting away to reveal his ghostly reflection: a real, deliberate visual moment, not a crude effect. Make it land emotionally (this is where the truth of his death first arrives).

### 9. Bed not visible + bed-reveal cinematic looks bad → design both
- **The bed must be visible in the room.** Currently it isn't / reads poorly. Make the bed a clear, present object.
- **Redesign the bed-reveal cinematic** (`drawBedRevealCinematic` / Beat 5) — Pip discovering his own dead body. It "looks bad" now; design it to land: the lump, the reveal, the horror-then-grief. Proper composition.

### 10. Tears don't read → cartoon tears
`drawTears` produces nothing legible. **Redesign as clear cartoon tears** — readable, expressive teardrops, not an indistinct effect.

### 11. Float unlocks at the bed reveal (canon change)
**Float now unlocks at the bed-reveal cinematic** — discovering his body is the moment Pip gains the power. After the bed reveal, holding **space bar** floats Pip (~1.5 character-heights). Before the bed reveal, space does nothing.
- This **supersedes** the docs' current "panic-float is foreshadowing only; float unlocks at Beat 8" canon. Reconcile: the bed reveal grants `floatUnlocked = true`; the involuntary panic-float becomes the *unlock moment*, not mere foreshadowing.
- The dark corridor (downstairs sprint) will *use* float, not teach it.
- Update `04-chapter-01-cabin-646.md`, `beats.md`, and the Decisions Log to reflect float-unlocks-at-bed-reveal.

### 12. Treat-collect flow → wrapper flash + horn (all treats)
Collecting any treat should: **briefly show the wrapper on screen, then drop it into the notebook, with a celebratory horn sound.** This is the universal behavior for *all* treats. Fix the Smørbukk's collect (it's the cabin treat). Build the flow generically so every treat (Smørbukk, Skillingsboller, Bamsemums, Kvikk Lunsj) uses it. The horn is synthesized (Web Audio, per the SFX system).

### 13. Pip's apron (spec violation, from audit)
`drawPipBody` draws a faint apron on present-day Pip. Canon: **no apron on present-day Pip** (apron is memory-only). Remove the apron draw.

---

## Definition of done
- [ ] Passenger, Babcia, Dziadek render as their approved gallery designs in-game — no blobs.
- [ ] Bulletin board only triggers after the passenger walk-through beat.
- [ ] Suitcase reads as a suitcase with a teddy bear on top.
- [ ] Grandparents' room reads as richer/less blocky; window reveals scenery.
- [ ] Cabin 646: door + "other side of the door" dialogue gone; porthole + its dialogue gone; big interactive window with a fjord-beauty line; only mirror/Smørbukk/bed interactive.
- [ ] Mirror melt cinematic redesigned and lands.
- [ ] Bed visible; bed-reveal cinematic redesigned.
- [ ] Tears read as cartoon tears.
- [ ] Float unlocks at the bed reveal; space floats after, does nothing before; docs reconciled.
- [ ] Treat collect = wrapper flash → notebook + horn, for all treats; Smørbukk collects correctly.
- [ ] Present-day Pip has no apron.

## Files to modify
- `game/index.html` — port `drawPassenger`/`drawBabcia`/`drawDziadek` from the gallery; bulletin-board gating; suitcase + teddy bear; grandparents' room enrichment; cabin door/dialogue removal, porthole removal, big window + inspect line, interactable cleanup; `drawMirrorCinematic` redesign; bed visibility + `drawBedRevealCinematic` redesign; `drawTears` redesign; float-unlock-at-bed-reveal; treat-collect flow (wrapper flash + horn) generically; remove Pip's apron.
- `04-chapter-01-cabin-646.md`, `beats.md` — float-unlocks-at-bed-reveal reconciliation; cabin door/porthole removal; window inspect line.
- `06-roadmap-and-open-questions.md` — Sprint 45 row; Decisions Log (float at bed reveal; cabin door/porthole removed; universal treat-collect flow).
- `art-checklist.md` — status updates for the redesigned cinematics, tears, treat flow, ported characters.

## Out of scope
- **Dark corridor, echo-spiders, kitchen, deck, farewell** — the downstairs cluster, Sprint 46.
- **Janitor/Doctor in-game port** — the doctor's cinematic and janitor live downstairs (Sprint 46) or a later port; this sprint does the upstairs-visible characters (passenger, Babcia, Dziadek).
- **New scenery art** — Sprint 43 owns Bergen scenery; this sprint just ensures the cabin/grandparents windows reveal it.
- **The departure cold-open** — Sprint 44.

## Test checklist
- [ ] Walk the hallway: passenger walks through Pip (the "they didn't see me" beat) *before* any bulletin-board trigger; passenger looks designed.
- [ ] Grandparents' cabin: Babcia and Dziadek look like their gallery designs; suitcase has a teddy bear; room feels furnished; window shows scenery.
- [ ] Cabin 646: no door, no "other side of the door" line, no porthole; a big window inspects to a fjord-beauty line; only mirror/Smørbukk/bed respond.
- [ ] Mirror: the melt cinematic plays and looks intentional.
- [ ] Bed: visible; the reveal cinematic plays and lands; after it, space floats Pip; before it, space does nothing.
- [ ] Collect the Smørbukk: wrapper flashes, drops to notebook, horn plays.
- [ ] Pip has no apron.
- [ ] `git diff` confined to the listed files; committed and pushed; SHA reported.
