# Sprint G1: Chapter 1 Art Lock-Down (single comprehensive pass)

## Goal
Bring every Chapter 1 art asset to correct-and-locked in the live game —
including the mirror-demo ghost fix and human-Pip's face — in one continuous
pass, so Julia can do a single consolidated Chapter 1 review (art + functionality)
instead of approving incremental pieces.

## How this sprint is run (READ FIRST — workflow change)
- **No intermediate approval gates.** Do the entire scope in one session. Julia
  is NOT reviewing piece by piece; she reviews all of Chapter 1 at the end.
- **Self-verification replaces Julia's incremental checks.** Because Julia isn't
  watching each step, the burden is on you to confirm each change is *coherent in
  code* before moving on: syntax-check after every edit, confirm draw functions
  are actually called in the render path, confirm no function references a
  removed object. "Function exists" is NOT "renders correctly" — you cannot
  browser-test, so where a change's correctness can only be judged visually, say
  so explicitly in your report and flag it for Julia's review rather than
  claiming it's done.
- **Commit per logical unit** (one commit per character ported, one per cabin
  change, etc.) so the history gives Julia natural rollback points. Many small
  commits, not one giant one.
- **One written report at the end**, organized by the task groups below, listing
  what changed, what you flagged as needs-visual-confirmation, and what you
  deliberately left for the post-review rules pass.
- **Stop and wait for explicit push confirmation before pushing.** Do all the
  work, report, then wait.

## Source of truth for this sprint
The diagnosis is already done. Work from **`design-docs/ch01-rendered-audit-2026-06.md`**
(the June 2026 rendered audit, Items 1–21 plus the "True remaining Ch1 work"
section). It enumerates every Ch1 asset, its current rendered state, and its fix
path. Do not re-discover what it already documents; execute its fix paths,
reconciled against the locked canon below.

Canonical art references:
- **`character-gallery.html`** — authoritative draw functions for every designed
  character. Where a character is "designed-in-gallery," PORT that function into
  the game; do NOT hand-build a new one. (Hand-building from prose is the root
  cause of the off-model ghost — see Part 1.)
- **`design-docs/08-character-reference-sheets.md`** — character canon.
- **`design-docs/03-art-and-aesthetic.md`** — palette, registers, no-black-outline
  rule, single warm light source.
- **`design-docs/11-pixel-craft-and-elaboration.md`** and
  **`design-docs/12-character-pixel-anatomy.md`** — pixel craft + face anatomy
  (just restored as canon).

---

# PART 1 — Mirror-demo ghost fix (the thing that's been blocking)

**File:** `demos/mirror-craft-demo.html` (there are currently uncommitted
changes in the working tree — a partial rewrite of `drawGhostSilhouette`. Build
on or replace them as needed to reach the correct end-state.)

**The problem:** the mirror cinematic's resolved ghost is off-model. It was
hand-built (`drawGhostSilhouette` / a `GHOST_GRID` approach) instead of using the
canonical Pip. Canonical ghost-Pip lives in `character-gallery.html` as
**`drawPip(ctx, cx, floor, t, speaking)`** (around line 604): arc-and-bump head
(rows 0–8 widening 8→14px), body rows 9–20, three scalloped waves at rows 21–22,
deep-shadow side band, `pipEye` eyes at (4,7) and (10,7), `pipBlush` at row 10,
small dark mouth, cool floor glow + soft halo.

**The fix:**
- The mirror's resolved end-state must render **canonical ghost-Pip**, matching
  the gallery `drawPip` form exactly — **mirrored horizontally** (the figure is
  seen in a mirror), but otherwise identical in shape, eyes, blush, mouth, waves,
  and colors. Julia's words: "I want Pip to look like he does in the gallery
  (just mirrored)."
- Do not invent a silhouette. Reuse the canonical draw logic. If the demo can't
  literally import the gallery function, replicate it faithfully from the gallery
  source (same rows, same coordinates, same color tokens) rather than
  approximating — then flip horizontally.
- **The melt only dissolves warm human particulars** (hair, skin, apron,
  sea-green iris). The constant features — eyes, blush, small dark mouth — persist
  through the melt into the ghost end-state. (Locked canon: "Eyes, blush, and
  mouth are constant across both human and ghost forms.")
- Keep the demo's existing melt timing/behavior; only the resolved ghost form
  changes.

**Flag for Julia:** this is the asset that triggered the whole art-direction
detour, so call it out explicitly in your report as needs-visual-confirmation.

---

# PART 2 — Human-Pip's face (genuine design work)

Human (memory) Pip's face is the weak, unfinished part of his design. This is NOT
a port — it needs real design, done **in the gallery first** (the gallery is the
canonical reference; never design final art in the demo).

**Locked canon to honor:**
- Pip's human eye color is **muted sea-green** (locked). Confirm it's actually
  rendered; if not, fix it.
- Eyes, blush, and small dark mouth are the SAME across human and ghost forms —
  the human face should share those constant features so the melt reads as
  continuous (only hair, skin, apron, green iris dissolve).
- Human Pip per the Guide: Polish-American boy, the warm human particulars that
  the ghost lacks (hair, skin tone, apron).
- No black outlines; `fillRect` pixel art; locked palette; the face anatomy rules
  in `12-character-pixel-anatomy.md`.

**Deliver:**
- A finished human-Pip face in `character-gallery.html` (his designed entry),
  built to the anatomy doc — readable eyes (sea-green), the constant blush +
  mouth, hair and skin in canon tones.
- Once the gallery human-Pip face is right, ensure the mirror demo's *start*-state
  (the human face that melts) matches it, so the start→melt→ghost progression is
  consistent end to end.
- **Flag as needs-visual-confirmation** — this is open design Julia will want to
  react to.

---

# PART 3 — Every Chapter 1 art asset → correct and locked

Work the audit's "True remaining Ch1 work" groups. Locked canon resolves several
items the audit left open; apply these resolutions, don't re-litigate them.

## 3A. Character visual quality
Per the audit's gallery-vs-game gap table:
- **Port Babcia** gallery design into the game (`drawBabcia`). Gallery has the
  approved design (kerchief, coat detail, human eyes, crying overlay, clasped
  hands); game is a monochrome blob. Large visual lift. *Note: the game's seated
  grief pose is canonical (Sprint 47) — port the gallery's detail/coloring onto
  the canonical seated pose; do not switch her to the gallery's standing pose.*
- **Port Pip** gallery refinement into the game and **remove the faint apron band**
  from the in-game `drawPipBody` (spec says no apron on the gameplay ghost sprite).
- **Refine Henrik** — add the pipe and beard the game's `drawHenrikStanding` /
  `drawHenrikSitting` are missing, per the gallery `drawHenrik`.
- **Verify Erik** consistency (gallery `drawErik` vs in-game `drawMemory6bScene`).
  Sprint 34 fixed both; confirm in code they match (blond `#d8b860`, blue eyes
  `#2a4878`). Flag for browser confirmation.
- **Design then port** the four not-designed characters — **Dziadek, Janitor,
  Passenger, Doctor.** Each currently renders as a silhouette/blob with no
  approved gallery design. Design each in `character-gallery.html` to canon
  (color signatures: Dziadek wool deep-blue; per `08-character-reference-sheets.md`
  for the others), then port into the game. *Note the audit's deliberate-design
  flags: Dziadek's in-game room pose is back-to-camera (canonical for the scene);
  Janitor is a dark-corridor simplified silhouette by intent. Design the gallery
  reference fully, but preserve those deliberate in-scene treatments when porting —
  flag any case where the canonical pose and the gallery design conflict rather
  than overriding the scene.*

## 3B. Cabin 646 redesign (audit Items 7, 8, 9, 10)
- **Remove the cabin door inspectable** — delete the `door` entry from
  `cabinObjects` and its three choices. Locked canon: Cabin 646's interior should
  read as a bedroom, not a room with an active exit door. Pip's left-edge
  movement exit to the hallway must still work (it's a movement check, not the
  inspectable). The doctor's far door (x=430, non-interactive) stays.
- **Remove the porthole** + its dialogue; replace with a large rectangular window.
  Locked canon: interior windows never show docked Bergen — the window shows a
  fjord/ocean night beauty scene, not the harbor (harbor lives only in the
  cold-open). If the full window-scenery system (Item 6) is too large to finish
  here, ship the window frame + a static moonlight-gradient fill + new inspect
  line now and flag the parallax scenery system as a follow-up.
- **Bed contrast** (Item 9): the bed is drawn but blends into the wall (near-identical
  cool tones). Lift the bed frame color or add a warm-tinted bedspread so it reads.
  Single warm light source per interior — keep it consistent.
- After these, the cabin's interactive objects should be **mirror, Smørbukk, bed**
  only.

## 3C. Rooms & props
- **Grandparents' cabin** (Item 5): thin mainly because of the blob characters
  (fixed in 3A) and the flat window. Add the window scenery (or static fill +
  flag) consistent with the cabin. Add visible **wall decor** if quick.
- **Suitcase** (Item 4): add a visible teddy-bear silhouette sticking out (~8px
  with ear nubs); make the open lid + shirt hint read better.
- **Dark corridor** (Item 19): add 2–3 portholes (reuse `drawPortholeScene`, dim
  ocean-night) and small candle niche props. They'll only show when Pip's light
  aura is near them in dark mode — that's correct and atmospheric.

## 3D. Cinematics (audit Items 11, 12, 13)
- **Mirror face-melt cinematic** (Item 11): the in-game version (`drawMirrorCinematic`)
  has the same off-model problem as the demo. Once Part 1 + Part 2 lock the
  human→ghost forms, bring the in-game mirror cinematic into line with them
  (canonical human-Pip face melting to canonical ghost-Pip). Improve melt
  deformation if feasible; flag visual quality for Julia.
- **Bed-reveal cinematic** (Item 12): minimal; the sheet-pull timer is defined but
  unused. Add the sheet-pull animation and more detail (pillow, proper sheet
  shapes). Flag visual quality.
- **Tears** (Item 13): scale up tear particles (try 4×8 or 6×10px) and give them a
  visible descending arc so they read.

---

# Out of scope (deliberately)
- **The universal cross-chapter art rules.** Julia writes these AFTER her Ch1
  review. Do NOT draft them this sprint.
- **Chapters 2–8 art.** Nothing outside Chapter 1.
- **Genuine design-disagreement items that aren't art:** specifically the
  **float-unlock timing** (audit Item 14) and **echo-creature float-to-avoid**
  (Item 18) touch the canon that *float unlocks at the bed reveal* (locked) vs.
  the current dark-corridor implementation. If correcting float to unlock at the
  bed reveal is a small, clean change, make it (it's locked canon). If it ripples
  into the dark-corridor beat structure, **flag it and leave it** — that's a
  functionality redesign for the Ch1 review, not this art pass.
- **Collection-flow redesign** (Items 15, 16, 17): the horn-sound / wrapper-flash
  request and the Skillingsboller-uncollectable flow are gameplay/UX, not art.
  Flag them for the Ch1 functionality review; don't rebuild them here unless a
  fix is trivial and clearly canon-aligned.
- The art bible `.docx` and the `art/` directory — leave untouched (non-canon).
- `game/moonlit-gallery.html` — gone, do not recreate.

# Files likely touched
- `demos/mirror-craft-demo.html` (Part 1)
- `character-gallery.html` (Part 2; 3A gallery designs)
- `game/index.html` (3A ports, 3B cabin, 3C rooms/props, 3D cinematics)
- `design-docs/06-roadmap-and-open-questions.md` (Sprint History row + any
  Decisions Log entries for calls you make)
- Do NOT modify the art bible, `art/`, or the restored craft docs.

# Working rules (standing CLAUDE.md rules apply)
- No installs. No automated browser verification.
- Diagnose from the audit before each fix; scope to what's named; check current
  state before writing; syntax-check after each edit; confirm draw calls are
  reachable in the render path.
- Commit per logical unit (rollback points). One end-of-sprint report.
- **Stop and wait for explicit push confirmation before pushing.**
- After approval, confirm pushes landed via `git log origin/main..HEAD --oneline`.
- Open a GitHub issue for this sprint; close it with the resolving commit SHA(s)
  after push.
- Add the Sprint History row + Decisions Log entries to
  `design-docs/06-roadmap-and-open-questions.md`.

# Flag, don't guess
Where canon is silent or two locked decisions appear to conflict (e.g. a gallery
design vs. a canonical in-scene pose), STOP and list it in the report as an open
question for the Ch1 review. Do not invent resolutions. Anything whose
correctness can only be confirmed visually must be flagged as
needs-visual-confirmation, not reported as done.

# What "done" looks like for Julia's review
A single Chapter 1 playthrough where: the mirror resolves to canonical (mirrored)
ghost-Pip; human-Pip's face is finished and consistent through the melt; Babcia,
Dziadek, Janitor, Passenger, Doctor read as people not blobs; Henrik has his pipe
and beard; the cabin reads as a bedroom with a real window and a visible bed;
the suitcase has its bear; the dark corridor has portholes/candles; tears read;
the bed-reveal and mirror cinematics are improved — with a clear report listing
everything flagged for visual confirmation or deferred to the rules pass.
