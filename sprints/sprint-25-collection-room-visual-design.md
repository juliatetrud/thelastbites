# Sprint 25: Collection-room visual design — Cabin 646 as Pip's mnemonic gallery

## Goal

Replace the Sprint 24 placeholder amber dots with a designed visual layer for Cabin 646's collection room: hand-placed positions for the four Ch1 treats, a glow-when-permeable rule applied to the hallway-side cabin door, and inspectable item nodes that surface short flavor lines without retriggering memories.

## Definition of done

This sprint runs in four stages with stop-and-report gates between each. One commit per stage.

- **Stage 0 — Ch1 item placement design.** Lock the Cabin 646 floorplan for the four Ch1 collectibles (Bamsemums, Smørbukk, Skillingsboller, observation-deck treat) and one or two future-chapter zone reservations. No code; doc patch only. Commit and stop.
- **Stage 1 — Item draw + placement system.** Replace `drawCabinCollection`'s 4×4 amber dots with item-specific sprites at hand-placed cabin coordinates. Each item draws at its locked position regardless of when it was collected. Commit and stop.
- **Stage 2 — Inspectable item nodes.** Each placed item becomes an inspectable in Cabin 646 with a short flavor line. No memory replay; no notebook write. Commit and stop.
- **Stage 3 — Glow-when-permeable door rule + GitHub issues.** Lock the warm-amber permeable-door visual convention as a project-wide rule. Apply to existing doors. File issues for any other affected doors discovered during audit. Commit and stop.

After each stage's commit lands and Julia confirms in-browser, Claude Code proceeds to the next.

## Context from design docs

### What Sprint 24 left in place

From `game/index.html` (Sprint 24 Stage 3, commit `8fe3874`):

> ```
> cabinCollection = { items: [] }
> // pickupCollectible pushes { id, chapter, source, addedAt }
> // drawCabinCollection draws 4×4 amber fillRect dots, spaced 20px, starting world-x 200
> ```

The dots are placeholder visuals scoped to Stage 3 only. The data structure (`cabinCollection.items`) stays — Sprint 25 extends how it's drawn and inspected, not its shape.

### Cabin 646 spatial reference

From `design-docs/cabin-646.md`:

- Room is single-screen, no horizontal scroll. World width = canvas width (480px).
- Hallway door at world-x 120 (left wall, exit).
- Doctor-exit door at world-x 450 (non-interactable post-cinematic).
- Mirror at world-x 280 (cinematic trigger).
- Porthole at world-x 380.
- Bed runs along the wall, left-center. Specific bedGW/bedH in `drawCabin`.
- Brass plaque "CABIN 646" on right wall cap.
- FLOOR_Y is the floor line; items rest at or above it.
- Wall extends from y=20 (panelTop) to FLOOR_Y - 12 (baseboard top).
- Ceiling effectively at y ~20 for items that hang.

### The four Ch1 treats

From `design-docs/cabin-646.md` and `design-docs/art-checklist.md`:

1. **Bamsemums** — Norwegian foam-and-chocolate bears. ~12×16 px. Source: kitchen counter (Henrik leaves them). The tutorial treat. Already commissioned sprite.
2. **Smørbukk** — Norwegian caramel toffee in yellow wrapper. ~10×14 px. Source: cabin under-bed drawer. Locked per P1 Session 1.
3. **Skillingsboller** — Bergen cinnamon bun, half-eaten, in waxed paper. ~14×16 px. Source: janitor's cart in dark corridor.
4. **Observation deck treat** — TBD; candidates include Kvikk Lunsj (Norwegian chocolate biscuit) or Smørbukk. Decision deferred — Sprint 25 reserves the placement spot but leaves the sprite as a generic warm-wrapped placeholder until the observation deck ships.

### Item placement design principle

From Julia's Sprint 25 design conversation:

- Items are scattered "cutely" throughout the cabin. No formal display zones; every item gets a hand-placed spot that fits its character.
- Pip can collect items anywhere — floor, shelves, ceiling, inside cabinets. Some items may require float to reach.
- All collected Ch1 + future-chapter items can fit in Cabin 646. No zone limits or overflow concerns.
- Each item is placed where it makes narrative sense given its source. The cabin reads as Pip's accumulated keepsake space.

### Glow-when-permeable door rule

From Julia's Sprint 25 design conversation:

- A door glowing warm-amber means "you can pass through this." No glow means closed/inert.
- Universal visual language across the game. Future rooms follow this convention.
- The Cabin 646 hallway door (x=1180) already has conditional warm glow per Sprint 24 — glows when `cinematic.played.has('grandparents')` is true.
- Sprint 25 audits whether other doors need glow logic updated to match this rule.

### Inspectable items behavior

From Julia's Sprint 25 design conversation:

- Inspecting a collected item in Cabin 646 fires a short flavor line — Pip observing the object now, not replaying the memory of getting it.
- No notebook write. No memory replay. No state change.
- Flavor lines are 1-2 sentences, italic narration register (Pip's interior voice).

## Implementation notes

### Stage 0 — Ch1 item placement design (doc patch only)

Update `design-docs/cabin-646.md` with a new section: **"The collection room — Pip's mnemonic gallery."** This section locks:

- The collection-room principle (Cabin 646 accumulates items across all 8 chapters).
- Hand-placed spots for the four Ch1 items, with specific world-x coordinates, y-positions, and a one-sentence rationale per item.
- A reservation list for future-chapter items (where Ch2 treats land, Ch3, etc.) — names of zones, not specific coordinates yet. Sprint 25 doesn't lock future items, but the doc notes the zones exist.

**Suggested Ch1 placement (Claude Code's call, run past Julia in Stage 0 report):**

| Item | World-x | Y position | Visual rationale |
|---|---|---|---|
| Smørbukk | ~80 | FLOOR_Y - 4 (on the floor near the door) | Tucked half-under the doorframe, like Pip dropped it on the way in |
| Bamsemums | ~340 | FLOOR_Y - 30 (on a shelf-like cabinet surface) | Set carefully on a low shelf, the way Henrik left it for him |
| Skillingsboller | ~200 | y=40 (ceiling-tucked) | Float-required. Wedged into a ceiling beam corner |
| Observation-deck treat | ~410 | FLOOR_Y - 25 (on the nightstand or bedside surface) | Quiet treat for a quiet moment; near the bed |

Adjust positions if any conflict with the bed, mirror, doctor-exit door, or existing inspectables. Float-required items must be at y ≤ 80 to require the float ability.

**Reservation zones for future chapters (doc only):**
- Ch2 (Tallinn): around the cabin door area (~x=120-180), on the floor
- Ch3 (Southampton): the bed surface
- Ch4 (Türkiye): floating zone above the mirror
- Ch5 (South Africa): tucked behind the bed-leg silhouette
- Ch6 (Indonesia): on the porthole sill
- Ch7 (Brazil): floating zone, upper-right
- Ch8 (Greenpoint): center floor, deliberate prominence

These are suggestions for future sprints — not locked. The doc records them as starting points.

Also patch `design-docs/06-roadmap-and-open-questions.md`:
- Sprint 25 Sprint History row.
- New Decisions Log entry: "Cabin 646 collection-room placement design locked (Ch1 items); glow-when-permeable door visual rule locked."
- Close Sprint 24 open-question #18 (collection-room placement) with a pointer to the new locked design.
- Close Sprint 24 open-question #19 (inspectability) — answered as: yes inspectable, no memory replay, short flavor line only.
- Close Sprint 24 open-question #20 (door visual cue) — answered as: warm-amber glow = permeable, no glow = inert.

**Commit message:** `Sprint 25 Stage 0: Cabin 646 collection-room placement design + door glow rule.`

Stop and report. Wait for Julia to confirm placement coordinates feel right before implementation.

### Stage 1 — Item draw + placement system

Replace the placeholder `drawCabinCollection` function. New behavior:

- Iterate `cabinCollection.items`. For each, look up its placement from a `COLLECTION_PLACEMENTS` registry keyed by item id.
- Each placement entry: `{ x, y, draw }` where `draw` is a function that renders the item's sprite at the given screen coordinates.
- Procedural sprite draws (no commissioned art needed for this sprint — Bamsemums already has one; the others get procedural placeholders that read as item-shaped, not as amber dots):
  - **Smørbukk**: small yellow-wrapped rectangle, with a darker amber center patch (suggesting twisted-wrapper toffee inside).
  - **Bamsemums**: reuse the existing commissioned `treat-ch01-bamsemums` sprite logic if it exists; otherwise procedural foam-bear cluster.
  - **Skillingsboller**: small spiral-pattern circle in warm-cream tones, suggesting cinnamon-bun whorl, half-shaded to suggest "half-eaten."
  - **Observation-deck treat**: generic warm-amber wrapper rectangle (placeholder until the deck ships).

- The registry pattern keeps each item's draw function self-contained, parallel to how `PORTHOLE_SCENES` works for porthole layers (per `sprint-16-hallway-detail-pass.md`).

- Items render at their hand-placed positions whenever they're in `cabinCollection.items`. Sprint 24's "exit early if empty" guard stays.

**Pseudocode for clarity:**

```
const COLLECTION_PLACEMENTS = {
  'smorbukk': { x: 80, y: FLOOR_Y - 4, draw: drawSmorbukkItem },
  'bamsemums': { x: 340, y: FLOOR_Y - 30, draw: drawBamsemumsItem },
  'skillingsboller': { x: 200, y: 40, draw: drawSkillingsbollerItem },
  'observation-deck-treat': { x: 410, y: FLOOR_Y - 25, draw: drawObservationTreatItem },
};

function drawCabinCollection(camX, now) {
  for (const item of cabinCollection.items) {
    const placement = COLLECTION_PLACEMENTS[item.id];
    if (!placement) continue;  // unknown item id, skip
    const sx = Math.round(placement.x - camX);
    placement.draw(sx, placement.y, now);
  }
}
```

(Sprint 25 doesn't need pixel-perfect art. The procedural draws should be recognizable as item-shaped, distinguishable from each other, and small enough not to dominate the cabin. Polish art is a separate concern for a future commission sprint.)

**Commit message:** `Sprint 25 Stage 1: hand-placed collection items in Cabin 646.`

Stop and report. Julia verifies in browser: collect a treat → walk into cabin → see the item in its locked position, not as an amber dot.

### Stage 2 — Inspectable item nodes

Extend `cabinObjects` (or wherever Cabin 646's inspectables are registered in `game/index.html`) to include dynamic entries for each collected item. Approach:

- For each item in `cabinCollection.items`, generate an inspectable node at its placement coordinates.
- Inspecting fires a single italic narration line via `showDialogue`. No choices, no state writes.
- Suggested flavor lines (Claude Code can wordsmith):
  - **Smørbukk**: *The Smørbukk wrapper is still sticky. He keeps it anyway.*
  - **Bamsemums**: *The little foam bears, sitting in a row. Henrik left them where Pip would find them.*
  - **Skillingsboller**: *Half a cinnamon bun. Wrapped in waxed paper. Someone meant to come back for it.*
  - **Observation-deck treat**: *Whoever forgot it left their warmth in the wrapper.*

- Float-required items (Skillingsboller at y=40) require Pip to be airborne (`pip.float.altitude > 0`) for inspection to fire. If Pip approaches from the floor, the item sparkles but inspection does nothing — same as approaching out-of-range. This teaches the float-to-inspect interaction by passive feedback, not error message.

- Inspection nodes use the standard sparkle aura (cool shimmer, not warm hum — the warm aura was for collectibles in their source rooms; here in the cabin they're inspectables, not collectibles).

**Implementation note:** Cabin 646's inspectables may live in a static array. If so, this stage adds a runtime layer — a getter or a function call that returns the static array concatenated with the dynamically-generated collection items. Sprint 24 added similar pattern hooks for `drawCabinCollection`; reuse where possible.

**Commit message:** `Sprint 25 Stage 2: inspectable collection items with flavor narration.`

Stop and report. Julia verifies: walk to a collected item in cabin, press ↑, see flavor line; float-required item works only when airborne.

### Stage 3 — Glow-when-permeable door rule + GitHub issues

**3a — Audit existing doors against the rule.**

In `game/index.html`, find every place a door is drawn or warm-glow logic is applied. Likely locations:
- `drawHallway` warm-glow check for cabin doors at x=920 (grandparents, always glows) and x=1180 (Cabin 646, glows post-grandparents).
- `drawCabin` for the doctor-exit door at x=450 (should not glow — non-interactable).
- Any door rendering in `drawGrandparents`, `drawDarkCorridor`, etc.

Report what each door does today and whether its glow state matches the rule (glow = permeable).

**3b — Apply the rule where missing or incorrect.**

If any door glows when impermeable, or fails to glow when permeable, fix it. Most likely fix is minor — possibly the doctor-exit door has residual glow logic to strip, or the dark-corridor stairwell sign already glows by Sprint 24 Stage 2 (which is correct — the staircase is permeable post-bed).

If the audit reveals a door whose glow state requires a design call (e.g., "should the dark-corridor entry stairs glow before they're permeable?"), flag and stop. Don't fix unilaterally.

**3c — Document the rule.**

Patch `design-docs/03-art-and-aesthetic.md` to add a new short section under "Visual conventions" or equivalent: **"Permeable surface convention."** Two sentences:

> A warm-amber glow on a door, wall, or other surface means Pip can pass through it. Surfaces without the glow are inert from Pip's perspective.

Also patch `design-docs/03b-ui-spec.md` if the visual-cue index lives there.

**3d — File GitHub issues.**

Using `gh issue create` against `juliatetrud/thelastbites`:

1. **[Sprint 25] parent issue.** Labels: `sprint`, `chapter-1`. Body links the four stage commits.
2. **[Bug] Hallway treat auto-stops Pip on approach — violates "Proximity is not interaction" canon.** *(This is the bug Julia caught during Sprint 24 verification, captured as Sprint 24 issue #25 but still open. If Sprint 25 doesn't fix it, leave #25 open and don't dupe.)*
3. **Any new issues surfaced by the Stage 3a audit** — bugs for door glow mismatches, flagged-followups for design questions.
4. **Closing comments** on Sprint 24 open-question issues #18, #19, #20: link to the Sprint 25 Decisions Log entry that resolved each. Close those three issues.

**Commit message:** `Sprint 25 Stage 3: glow-when-permeable rule documented + door audit + GitHub issues.`

Final report covers: stage commits, issues created and closed, any open questions remaining.

## Files to create or modify

**Stage 0:**
- `design-docs/cabin-646.md` — new "The collection room — Pip's mnemonic gallery" section.
- `design-docs/06-roadmap-and-open-questions.md` — Sprint 25 row + Decisions Log entry.

**Stage 1:**
- `game/index.html` — `COLLECTION_PLACEMENTS` registry, four item draw functions, rewritten `drawCabinCollection`.

**Stage 2:**
- `game/index.html` — dynamic inspectable nodes for collected items; flavor lines.

**Stage 3:**
- `game/index.html` — door glow audit and any fixes.
- `design-docs/03-art-and-aesthetic.md` — permeable surface convention section.
- `design-docs/03b-ui-spec.md` — visual cue index entry if applicable.
- GitHub Issues (via `gh issue create` against own repo only).

## Out of scope

- Commissioned art for the four item sprites. Procedural drawings are sufficient for Sprint 25; commissioning is a separate concern.
- Future-chapter item placements (Ch2+ items get zone reservations in the doc, not locked coordinates).
- The observation deck itself. Sprint 25 reserves the deck-treat slot in the cabin but doesn't build the deck.
- Fixing the hallway treat auto-stop bug (Sprint 24 issue #25). That's a separate fix.
- Notebook UI changes. The collection room is additive to the notebook, not a replacement.
- Save schema changes. Schema stays at v2; `cabinCollection` field already additive from Sprint 24.
- Any visual redesign of the cabin's walls, bed, mirror, porthole, or doctor-exit door.
- Animation of collected items (no idle bobs, sparkles already handled by inspectable system).

## Test checklist

### Stage 0
- [ ] `design-docs/cabin-646.md` has new collection-room section
- [ ] Four Ch1 item placements specified with coordinates and rationale
- [ ] Future-chapter zone reservations listed
- [ ] Decisions Log entry added
- [ ] Sprint 24 issues #18, #19, #20 noted for closure in Stage 3

### Stage 1
- [ ] Collecting Bamsemums in kitchen → cabin shows Bamsemums at locked position, not amber dot
- [ ] Collecting Smørbukk in cabin (replay reward) → cabin shows Smørbukk at floor near door
- [ ] Skillingsboller (when reachable in dark corridor) → cabin shows it ceiling-tucked
- [ ] Each item is recognizably item-shaped, not abstract
- [ ] Items persist across save/reload

### Stage 2
- [ ] Walking to a collected item in cabin, pressing ↑, fires flavor line
- [ ] No memory replay; no notebook write
- [ ] Float-required item (Skillingsboller) only inspectable when Pip is airborne
- [ ] No flavor line for un-collected items (placement is reserved but invisible until collected)

### Stage 3
- [ ] Permeable doors glow warm-amber; inert doors don't
- [ ] Cabin 646 hallway door (x=1180) still glows post-grandparents (Sprint 24 behavior preserved)
- [ ] Grandparents' door (x=920) always glows
- [ ] Doctor-exit door (cabin x=450) doesn't glow
- [ ] `03-art-and-aesthetic.md` has permeable surface convention documented
- [ ] All four stage commits exist
- [ ] Sprint 25 parent issue created; Sprint 24 #18, #19, #20 closed
- [ ] Sprint History row in `06-roadmap-and-open-questions.md`

## Report back

Each stage produces its own report when it commits. Final Stage 3 report covers:

1. All four stage commits with SHAs.
2. Door audit findings (per-door glow state before and after).
3. Issues created and closed via `gh`.
4. Any open questions surfaced.
5. Confirmation no downloads, installs, or external fetches occurred.

## Open questions surfaced during drafting

These aren't blockers but worth flagging:

1. **Bamsemums sprite reuse.** If the existing `treat-ch01-bamsemums.png` commissioned sprite is loaded as an image asset somewhere, Sprint 25 should reuse it rather than draw procedurally. If it's only used at pickup-tween time, the cabin display needs a separate procedural draw. Audit during Stage 1.

2. **Item-shape distinguishability at small sizes.** Items are ~12-16 px. Procedural draws at this size are constrained. If two items end up reading too similarly, Stage 1's report-back should flag and Julia can call for a redesign or commissioned sprites.

3. **Cabin 646 already has the bed, mirror, porthole, and possibly a writing desk per Sprint 19.** Sprint 25's hand-placed items must not collide visually with existing furniture. If a proposed placement conflicts, adjust during Stage 0 design and report.

4. **The "scattered cutely" principle.** Julia confirmed all chapters' items can fit, scattered cutely. If Cabin 646 ends up looking like a hoarder's nest by Ch8 (15-20 items), revisit. Not a Sprint 25 concern; flag for future review.
