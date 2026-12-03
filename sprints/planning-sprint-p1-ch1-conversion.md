# Planning Sprint P1: Chapter 1 Conversion

**Type:** Planning sprint (working session between Julia and Claude). Not a Claude Code execution sprint.

**Output:** Five new design documents in `design-docs/chapters/ch01/`, plus a queued build-spec sprint for the unfinished Henrik kitchen scene.

**Goal:** Convert Ch1's narrative outline into the per-chapter folder structure that will be used for every chapter going forward. Use Ch1 — which is mostly built — to shape the template before we apply it to Ch2 and beyond.

---

## Why we're doing this

Right now Ch1's source-of-truth documentation lives in two places: `ch01-cabin-646-outline.md` (narrative — emotional shape, beat structure, working assumptions) and `04-chapter-01-cabin-646.md` (implementation-grade detail — the older monolith doc). Sprint specs reference both. Some information is only in chat history. The Henrik kitchen scene was deferred (Sprint 19+) and the spec for it doesn't exist yet.

For Ch2 through Ch8, none of this implementation-grade content exists at all. We have outlines (story); we don't have buildable plans (mechanics, room composition, dialogue scripts, puzzle flows, art needs).

This sprint produces the **per-chapter folder template** by working through Ch1. Once the template is shaped on a known chapter, future chapters get the same five docs, and each Claude Code build sprint references the relevant doc rather than the whole Guide.

---

## What we'll produce

A new folder: `design-docs/chapters/ch01/`

Containing five documents:

### 1. `rooms.md`

For each room in the chapter, a composition spec. Per Ch1 outline, six rooms:
- Cabin 646
- The hallway
- Grandparents' cabin
- Dark corridor / stairwell
- The kitchen
- The observation deck

For each room, the doc captures:

- **Purpose:** what role the room plays in the chapter (exposition, gut-punch, puzzle, etc.)
- **Spatial layout:** dimensions, camera scroll range, entrance/exit positions, where Pip enters from
- **Parallax layers:** background, midground, foreground; what scrolls at what rate
- **Lighting:** light sources, color temperature, ambient palette
- **Props and inspectables:** every interactable, ambient prop, scenery element, with rough world-x positions
- **NPCs present:** who's in the room and where
- **Ambient life:** echo-creatures, drifting dust, lamp flicker, parallax breathing
- **Treat placement:** which treat (if any) lives here, where, gated by what
- **Porthole scene** (if applicable): what's outside the porthole

Format: one heading per room, prose where prose is right, tables where tables are right. Aim for one page per room. Reference `09-component-scale-reference.md` for any dimension callouts — don't re-derive scales.

### 2. `beats.md`

The chapter as a player-input beat sheet. Not narrative beats — *interaction* beats. What does the player do, in what order, with what input?

For each beat:

- **Beat number and name**
- **Trigger:** how the beat starts (room entry, dialogue completion, object pickup, scripted event)
- **Player state:** what's true coming into this beat (location, abilities, inventory, narrative flags)
- **Player actions:** what input the player can use; what each input does
- **Screen state:** room mode? cinematic? dialogue? notebook?
- **Success condition:** what makes the beat end and the next begin
- **Failure/blink-back behavior:** if applicable
- **Carry-out state:** what changes for the next beat (new ability unlocked, new object in pocket, narrative flag set)

This doc is the spine. It tells Claude Code "after this beat completes, that beat starts." Beats 1–14 of Ch1 (per existing outline structure) get a row each.

### 3. `dialogue.md`

The full dialogue script for the chapter. Already partially exists in `ch01-content-audit.docx`; this doc consolidates and finishes it.

Format per dialogue exchange:

- **Beat / location** (cross-reference to beats.md)
- **Trigger** (what prompts the line)
- **Speaker** (PIP / HENRIK / BABCIA / NARRATION / etc.)
- **Mode** (atmospheric — no choices; interactive — with choices)
- **Lines** (text, with stage direction in italics if needed)
- **Choices** (if interactive — what the player can pick, what each leads to)

Plus Henrik kitchen dialogue, which doesn't yet exist in finished form. We'll draft it together.

### 4. `puzzles.md`

Every puzzle in the chapter — its mechanic, trigger, success state, failure state.

Ch1's puzzles:
- **The mirror reveal** (Beat 2-ish) — not really a puzzle, but a scripted reveal worth documenting
- **The grandparents' door phase-through** (Sprint 04 already built this — document the discovery mechanic)
- **The dark corridor / float discovery** (already built — document)
- **The kitchen — first taste cinematic** (already built for lefse/gravlaks — document)
- **The Henrik kitchen scene** (NOT YET BUILT — this is the work to be queued)

For each puzzle:

- **Goal:** what the player is trying to accomplish (often: just witness the beat)
- **Trigger conditions:** when does the puzzle become active
- **Input:** what controls the player uses
- **State machine:** rough flow — initial state, intermediate states, success state, failure state
- **Hints / soft assists:** Pätu meowing, narration nudges, controls-strip changes
- **Success outcome:** what happens narratively + mechanically
- **Failure handling:** does anything fail? If so, what's the recovery?

### 5. `art-checklist.md`

Every piece of art the chapter needs. Largely a consolidation/extension of the Ch1 rows in `art-asset-list.md`, with three additions:

1. **Status field** per asset (`built` for procedural code already in `game/index.html`, `queued` for asset commissions, `deferred` for future sprints)
2. **Reference notes field** pulling from the visual research tracker
3. **Style anchor field** noting which style references apply (per `03-art-and-aesthetic.md`)

Format: a master table. Rows: every sprite, cinematic, room background, prop, UI element specific to Ch1. Columns: filename / type / status / description / reference / style anchor.

This becomes the document any Claude Code build sprint reads when it needs to know "do I have art for this, or do I draw it procedurally?"

---

## How we'll work through it

These five docs aren't drafted in one sitting. We work through them in sessions:

### Session 1 — `rooms.md`

We walk room by room through Ch1. For each room, I draft a section. You correct what's wrong, add what's missing, confirm what's right. We use the visual research tracker (`design-docs/visual-research-tracker.md`) as a checklist — anything marked `done` there gets pulled in; anything marked `need` is flagged.

Henrik's kitchen specifically may need more conversation than the others — it's the unfinished room.

### Session 2 — `beats.md`

I draft the beat sheet from the existing outline. We walk through it together. Anywhere the outline is ambiguous about player input ("Pip discovers the float ability") we settle the actual interaction shape ("player presses up arrow in the dark corridor; ability prompt appears; pressing space activates float; pressing space again deactivates"). The Henrik kitchen beats get drafted from scratch.

### Session 3 — `dialogue.md`

I pull existing dialogue from `ch01-content-audit.docx` and from `game/index.html`'s in-code dialogue tables. You confirm what's still right (the audit may have notes from when it was last reviewed). The Henrik kitchen dialogue (Beats 11–13 in the outline) gets drafted together.

### Session 4 — `puzzles.md`

Walk through the chapter's puzzles. Most are already built; the doc captures what they actually do (as opposed to what the outline says they should do). Henrik kitchen scene is the new one — we spec it here.

### Session 5 — `art-checklist.md`

Consolidate the Ch1 portion of `art-asset-list.md`, mark statuses, cross-reference the visual research tracker. Add any newly identified art needs from the previous four sessions.

### Session 6 — Henrik kitchen build sprint spec

The five docs are now complete enough that we can write a Claude Code sprint spec for **finishing the Henrik kitchen scene**. This spec references `rooms.md` for the room composition, `beats.md` for the interaction flow, `dialogue.md` for what's spoken, `puzzles.md` for the first-taste cinematic mechanics, and `art-checklist.md` for art status.

That spec is then handed to a fresh Claude Code session to actually build the scene. After it ships, Ch1 is genuinely complete.

---

## Working rhythm

- **Each session is one conversation.** We don't try to finish all five docs in one session.
- **Drafts first, refinements second.** I produce a draft of each document. You read it, correct it, push back where the framing is wrong. Then we polish.
- **Outline is the source of truth.** When we disagree about what should happen in a beat, the outline wins unless we explicitly decide to revise the outline (which gets logged in the Decisions Log).
- **Henrik kitchen specifically.** This is the unfinished part. We may need to settle some open questions before the docs can be fully drafted (e.g. exact dialogue, first-taste cinematic mechanics, whether the lefse and gravlaks are two separate cinematics or one combined sequence). I'll flag those when we hit them.
- **Updates go in the docs immediately.** When we settle something in conversation, I draft the doc update in the same response or the next response. Nothing settled in chat that doesn't make it into a doc.

---

## What this sprint does NOT do

- **Does not modify `ch01-cabin-646-outline.md`** unless something we discover requires correcting the outline itself (rare; flagged when needed).
- **Does not modify `04-chapter-01-cabin-646.md`**. That doc becomes redundant once the five-doc folder is complete. Whether to delete it, archive it, or convert it to a redirect is a question we'll answer when we're done.
- **Does not produce code.** No edits to `game/index.html`. The five docs are markdown.
- **Does not finalize the chapter-folder template for Ch2–Ch8.** Once we've worked through Ch1, we'll know what worked and what didn't. The template gets refined for Ch2.
- **Does not build the Henrik kitchen scene.** That's a Claude Code execution sprint that comes *after* P1 — see Session 6 above.

---

## Prerequisites

Before we start Session 1:

1. **Visual research for Ch1.** Julia compiles references for Ch1's rows in `design-docs/visual-research-tracker.md`. Status column updated to `done` / `looking` / `skip` for each row. Doesn't have to be complete — even partial coverage helps `rooms.md`.

2. **Read-through.** Julia re-reads `ch01-cabin-646-outline.md` so the outline is fresh in mind. (Claude has it in project knowledge.)

3. **Decisions Log entry queued.** When P1 starts, the Decisions Log gets a row noting that chapter-folder conversion has begun, starting with Ch1.

---

## Deliverables

End of P1, the project repo has:

```
design-docs/
  chapters/
    ch01/
      rooms.md
      beats.md
      dialogue.md
      puzzles.md
      art-checklist.md
```

Plus, queued and ready:

```
sprints/
  sprint-19-henrik-kitchen.md   (Claude Code execution sprint)
```

The five docs together fully describe how to build Ch1 — including the parts that are already built (for reference / regression-checking) and the parts that aren't (for future build sprints).

---

## After P1

Henrik kitchen build sprint goes to Claude Code. Once shipped, Ch1 is complete.

Then we start **Planning Sprint P2 — Chapter 2 (Tallinn)**, applying the template we shaped here. The expectation: P2 is faster than P1, because the template is now known.

Then **P8 (Chapter 8 — Greenpoint)**, out of chapter order, because the climax shapes everything upstream.

Then P3, P4, P5, P6, P7 in chapter order.

After all chapter folders exist, the implementation work for each chapter becomes a series of Claude Code execution sprints referencing the relevant docs. Roughly:

- Sprint S2.1 — Tallinn lower-deck traversal
- Sprint S2.2 — Haldjas encounter
- Sprint S2.3 — Leida's cottage
- Sprint S2.4 — Three-doors puzzle
- ...etc.

Each sprint is small. Each spec is short. Each references the chapter folder rather than reproducing context.

---

## Open questions for Julia before we start

1. **Henrik's first-taste cinematic mechanics.** The outline says the lefse-and-gravlaks scene includes the doubled first-taste (Cinematic 6a — gravlaks, Henrik as boy with his grandfather; Cinematic 6b — lefse, Henrik teaching young Erik). Question: are these two separate scripted cinematics back-to-back, or one continuous sequence that crossfades between memories? We need to decide before `puzzles.md` is complete.

2. **The Nøkken story dialogue.** The outline says Henrik tells Pip the Nøkken story after Cinematic 6b. The story itself doesn't exist in written form yet. We'll need to draft it during the `dialogue.md` session.

3. **Lefse-vs-gravlaks split for the climax.** The Guide has a provisional answer (gravlaks deepest, lefse reserved for Ch4 reveal). Confirm this is still the working assumption, since it affects which cinematic Pip will revisit at the climax.

4. **Anything else from the chapter that you know is uncertain.** Sometimes the outline reads as settled but you know in your head that there's wobble somewhere. Flag those before we start so we don't get surprised.

We can settle these one at a time as we hit them, or upfront in conversation before Session 1. Your call.
