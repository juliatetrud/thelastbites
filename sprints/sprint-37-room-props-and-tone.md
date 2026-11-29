# Sprint 37: Ch1 Room Props Pass + Tone Promotion + #26 Doc Fix

## Goal
Fill in the last of Chapter 1's set-dressing props across four rooms, promote the game's tone into a standing design principle, and reconcile the Beat 6.5 staircase doc wording (#26) — completing the chapter's art so it's ready for a full play-through.

## Tone & creative license
*The Last Bites* is **spooky, humorous, and warm** — gentle horror that's never cruel, a story about food, memory, and grief that still wants the player to smile. These props are set-dressing, which means they're where a room's *character* lives. **Have fun with the craft.** A coat folded over an armchair can carry quiet grief; a bulletin board can have a little dry humor in its postings; a washstand can feel lived-in. Bring warmth and personality within the locked positions and narration below.

Two guardrails: (1) stay **gentle** — spooky and warm, never grim or mean; Ch1 is Pip's tender chapter. (2) Creative license lives in the *how*, not the *what* — respect locked positions, narration lines, and canon. If a fun idea conflicts with a locked decision, flag it in the report rather than shipping it silently.

*(This sprint also promotes the above into a standing doc — see Part C — so it informs every future sprint without being re-pasted.)*

---

## Part A — Room props (the last unbuilt Ch1 set-dressing)

From Sprint 33 verification, these are the genuinely-unbuilt props. Positions and narration are locked from the 2026-05-17 Sprint 19 decision and the chapter doc.

### Cabin 646
- **Writing desk** — world-x ~220, along the wall opposite the bed. Period-appropriate. Inspectable or atmospheric (builder's call).
- **Washstand** — world-x ~340, near the porthole. Period-appropriate.
  *(Note: these positions are from the pre-Sprint-32 layout. The cabin was recompacted to 480px in Sprint 32 — reflow these two props sensibly into the compact bedroom so they don't collide with the mirror (x~280), bed (x 360–460), nightstand (x~332), or porthole (x~190). Keep the intent: desk on the wall opposite the bed, washstand near the porthole. Exact x is builder's discretion within the new footprint.)*

### Hallway
- **Bulletin board** — world-x ~180, a real visual asset with the *"WELCOME ABOARD THE MNEMOSYNE"* header and a hint of port itinerary visible. The inspection text already exists (`hallway.md` § Bulletin board); this adds the discrete visual asset. Verify whether a bulletin-board object already exists at a specific world-x before adding a duplicate (hallway.md OQ #4 flags this uncertainty).

### Grandparents' Cabin
- **Armchair with Dziadek's coat** — world-x ~280, between Dziadek's window-side and the bed. Inspectable. Locked narration: *"Dziadek's wool coat is folded over the armchair. He must have meant to wear it. He hasn't moved since they were told."*
- **No wardrobe** — the coat-over-armchair carries the emotional weight; the wardrobe is explicitly not added (grandparents-cabin.md OQ #5, locked).

### Kitchen
- **Hanging copper pots** — back wall, world-x ~250–700 (the storage racks at x 820–940 currently stand in). Add literal hanging copper pots on the rack so the kitchen reads fully furnished. Builder's discretion on count/arrangement; warm metal catching the pendant light.

---

## Part B — #26: Beat 6.5 staircase doc reconciliation (doc-only)

**Decision (locked this session): the code is canonical and stays as-is. No code change.** The staircase/DOWN-sign gate stays gated until `cabinState.beatStage === 'post-bed'`; Julia likes how it plays.

The fix is to make `beats.md` Beat 6.5 wording exactly match the code's behavior:
- `beats.md` already distinguishes **sign** (stays lit throughout) from **gate** (opens after the panic exit) — that distinction is correct and stays.
- The one thing to verify and align: the gate-open trigger. `beats.md` describes it as "post-panic-exit"; the code gates on `cabinState.beatStage === 'post-bed'`. Confirm these refer to the same moment (the panic exit occurs at the end of the bed-reveal sequence, which sets `post-bed`) and adjust the `beats.md` wording so it names the actual mechanism (`beatStage === 'post-bed'`) rather than a paraphrase, so a future reader doesn't think they diverge.
- Close #26 as a doc-alignment fix; note explicitly that no behavior changed.

**Do not change the staircase gate code.** If verification reveals the code and doc actually *do* describe different moments (not just different words), stop and flag it rather than changing either — that would be a real discrepancy needing Julia's call, not a wording fix.

---

## Part C — Promote the tone into a standing doc

The "spooky, humorous, warm / gentle, never cruel / creative license in the *how* not the *what*" framing should be canon Claude Code reads every session, not something re-pasted per prompt.

Add it as a short standing principle to **`03-art-and-aesthetic.md`** (the natural home — it already holds the aesthetic rules) as a new numbered Aesthetic Rule, and add a one-line pointer in **`CLAUDE.md`** so it surfaces in the session-start read. Keep it tight — a short paragraph, not an essay. The two guardrails (stay gentle; license in the how, not the what) are the load-bearing part.

---

## Definition of done

- [ ] Cabin: writing desk and washstand present, reflowed into the compact (480px) layout without colliding with existing props.
- [ ] Hallway: bulletin board visual asset present at ~x180 with the "WELCOME ABOARD THE MNEMOSYNE" header readable (no duplicate if one already exists).
- [ ] Grandparents': armchair with Dziadek's coat at ~x280, inspectable with the locked narration; no wardrobe.
- [ ] Kitchen: hanging copper pots on the back-wall rack.
- [ ] `beats.md` Beat 6.5 wording matches the code's `post-bed` gate; #26 closed as doc-alignment, no behavior change.
- [ ] Tone principle added to `03-art-and-aesthetic.md` and pointed to from `CLAUDE.md`.
- [ ] All four rooms read as fully furnished at the grandparents'-cabin fidelity standard.

---

## Files to create or modify

- `game/index.html` — cabin desk + washstand; hallway bulletin board visual; grandparents' armchair + coat (inspectable); kitchen copper pots.
- `beats.md` — Beat 6.5 wording alignment (#26).
- `03-art-and-aesthetic.md` — new tone Aesthetic Rule.
- `CLAUDE.md` — one-line pointer to the tone rule.
- `cabin-646.md`, `hallway.md`, `grandparents-cabin.md`, `kitchen.md` — flip the relevant prop statuses to shipped; resolve hallway OQ #4 (bulletin board) and any related prop open questions.
- `art-checklist.md` — flip the Tier-4 prop items (desk, washstand, bulletin board, armchair+coat, copper pots) to shipped.
- `10-visual-design-spec.md` — update cabin/hallway/grandparents/kitchen build-status notes.
- `06-roadmap-and-open-questions.md` — Sprint 37 Sprint History row; Decisions Log entries (props shipped; tone promoted to standing rule; #26 resolved doc-only); resolve the relevant prop open questions.

---

## Out of scope

- **No new treats or collectibles** — done in Sprint 36.
- **No staircase gate code change** — #26 is doc-only.
- **No second bed or wardrobe** in the grandparents' cabin — explicitly not added (locked).
- **#39 / #40 / #41** (Henrik exit choreography, recipe HUD copy, Erik age lock) — a separate kitchen/HUD polish patch after this.
- **No aurora changes** — done in Sprint 35.
- **No re-composition of any room** — props are added into the existing layouts, not a redesign.

## Test checklist

- [ ] In the cabin, the desk and washstand are visible and sensibly placed in the compact room; nothing overlaps the bed, mirror, nightstand, or porthole.
- [ ] In the hallway, the bulletin board shows "WELCOME ABOARD THE MNEMOSYNE" and reads as a real object; inspecting it still gives the existing text.
- [ ] In the grandparents' cabin, the armchair with the coat is present; inspecting gives the locked narration; there is no wardrobe.
- [ ] In the kitchen, copper pots hang on the back wall, catching the pendant's warm light.
- [ ] Each room reads as fully furnished — comparable in density to the grandparents' cabin.
- [ ] `beats.md` Beat 6.5 now names the `post-bed` gate; the game behaves exactly as before (staircase gated until post-bed).
- [ ] The tone rule appears in `03-art-and-aesthetic.md` and is pointed to from `CLAUDE.md`.
- [ ] `git diff` confined to the props, the Beat 6.5 wording, the tone-doc additions, and the status/doc updates.
