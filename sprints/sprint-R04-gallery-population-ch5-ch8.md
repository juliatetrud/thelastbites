# Sprint R04: Gallery Population — Chapters 5–8

## Goal

Design every Ch5–Ch8 character, creature, and environment missing from the canonical
galleries, completing the galleries as the single source of truth for the whole game
before the Ch5–Ch8 art-reconciliation sprints (R08–R11).

## Definition of done

- Every asset below exists in `character-gallery.html` or `environment-gallery.html` as a
  named, namespaced, doctrine-compliant draw function, marked `designed: true`, tagged with
  its `CH#-TYPE-##` ID from `design-docs/art-asset-master-list.md`.
- Scale, palette, registers, and namespacing rules identical to R03's definition of done.
- Erik's gallery appearance matches the age locked in R02 (#41) — do not run this sprint's
  Erik work before #41 is closed.
- Babcia and Dziadek Ch8 variants are **namespaced** (`drawBabciaCh8...`,
  `drawDziadekCh8...`) — the Ch1/Ch8 `drawBabcia` name collision caused a silent-override
  bug; never reintroduce a duplicate base name.
- `node --check` clean; galleries render error-free; Julia reviews and approves each asset
  in-browser before R08–R11 run.
- One GitHub issue; Sprint History row + Decisions Log in the same commit. Pushed clean.

## Asset list (from the ch5/ch6/ch7/ch8 build audits)

**Chapter 5 — Saldanha Bay, South Africa** (`ch5-build-audit.md`)
- Characters: **Iris** (white pinafore, dark stockings, hair ribbon, teal signature,
  translucency-when-sad behavior), **Mamlambo** (porthole framing: iron clasp, serpent
  body, eye at glass), **Johannes** (big salt-and-pepper beard, apron, wooden spoon,
  sings-while-cooking energy), **echo-rat** (tiny translucent amber, dart animation).
- Environments: lower deck (dark narrow, low ceiling, crates); storage room (moonlit, Iris
  emergence point, Mamlambo porthole); Saldanha port (red-ochre dusk, fire beacon, water
  left); Johannes's courtyard (potjie on three legs over fire, hanging herbs, spice shelf).
- Cinematic frames: switchblade-memory (Edwardian dining room); iris-dining-room (brighter
  full version); potjie-child-fire (veld clearing, young couple, small boy).

**Chapter 6 — Kolonodale, Indonesia** (`ch6-build-audit.md`)
- Characters: **Tirta** (ponytail, chili-streaked apron, dish towel, energetic posture),
  **echo-tarsier** (tiny body, enormous glowing eyes, sequential blink, ceiling-clinging).
  **Pocong**: the audit lists him missing, but `drawPocong`/`drawPocongMist` shipped in the
  gallery during Sprint 09 polish r3 — verify presence first; if present, confirm
  on-doctrine and skip; if absent, port from the polish spec.
- Environments: lower deck (humid, brass pipes with condensation, tarsiers on ceiling,
  flickering light); banana grove (broad leaves, old graves, dusk sky, Pocong clearing);
  Kolonodale (stilt houses, coconut palms, warm windows, evening smoke); warung (thatched
  roof, charcoal grill, prep counter, rice + chicken bowls, banana leaves).
- Cinematic frame: lemper-family-courtyard (hanging lamps, banana-leaf table, 8 people
  wrapping, small girl cousin).

**Chapter 7 — Alter do Chão, Brazil** (`ch7-build-audit.md`)
- Characters: **Boitatá** (fire-serpent, impossibly long coil, lantern eyes the size of
  dinner plates — full-threat register, distinct treatment), **Joana** (tall, sun-browned,
  reads-the-forest presence, open hands), **Beatriz** (sixties, gray-streaked hair, apron,
  candlelit warmth), **Erik** (age per #41; blond, blue eyes, gap tooth, opaque/alive-
  looking, bouncing energy), **capuchin** (small, white-tipped ears, sharp eyes, impatient
  leader).
- Environments: lower deck (tropical humid, amber mosquito clouds, wood panelling); river
  dock (night, three lit fires — rope/plank/sailcloth — bucket, Boitatá rising); forest
  path (dense canopy, phosphorescent fungi, house light far end); Joana's house (hearth
  with clay moqueca pot, ingredient counter, open window with Pätu, table candle).
- Cinematic frames: moqueca-chain (clay pot anchor, 6 ghost kitchens, dendê-orange
  signature); erik-birthday-memory (child's POV from below, tall father, blue gift).

**Chapter 8 — Greenpoint, Brooklyn** (`ch8-build-audit.md`)
- Characters: **Babcia (Ch8)** (older, tired, loving; white hair; dark house dress +
  cardigan), **Dziadek (Ch8)** (strong hands, salt-pepper hair, suspenders), **Pip's
  parents** (wholesome ghost presences, semi-transparent, arm gesture toward Pip),
  **Pip-shadow** (Pip's face visible inside; knotted black wires; static/purple channel
  noise — the game's final threat register; reserve TV-static-with-whispers SFX pairing).
- Environments: Greenpoint street (brick walk-ups, Polish shop signs, fire escapes,
  cockroaches/rats, infection flickers); apartment hall (watermarks, old wallpaper, wood
  stairs, door 2B); Pip's kitchen (yellow-white linoleum, table with 4 chairs, pantry
  curtain, window over sink); Babcia's apartment (oil-cloth table, windowsill plants, TV,
  photograph of Pip on wall).
- Cinematic frames: pierogi-table (golden, 6 ghost-people, small-Pip in high chair, dough
  hands); parents-through-veil (pantry curtain parting, warm light beyond).

## Context from design docs

Same doctrine set as R03 (`03`, `11`, `12`, `patch-03`, `08-character-reference-sheets.md`,
Scale Anchor table, shared-source pipeline). Chapter outlines: `ch05-south-africa-outline.md`,
`ch06-indonesia-outline.md`, `ch07-brazil-outline.md`, `ch08-greenpoint-outline.md`.

## Implementation notes

- Same rules as R03: chapter-by-chapter, one commit per group, gallery versions may start
  from GOAL-1 in-game code but must land fully on-doctrine; galleries become canonical.
- The Pip-shadow is the emotional climax of the game — treat its design with the most care
  in this sprint; if the register feels wrong, flag for Julia rather than iterating blind.
- Mamlambo is designed *within its porthole framing* — that's its canonical presentation.

## Files to create or modify

- `character-gallery.html`, `environment-gallery.html` (via shared-source pipeline)
- `design-docs/art-asset-master-list.md`, `design-docs/08-character-reference-sheets.md`
- `design-docs/06-roadmap-and-open-questions.md`

## Out of scope

- Porting into `game/index.html` (R08–R11). Any story/dialogue change. Ch2–Ch4 (R03).
- Credits-screen art (R16).

## Test checklist

1. Galleries render every listed asset, animated where specced, ID-tagged.
2. `grep "^function draw"` — no duplicate base names anywhere; Ch8 grandparents
   namespaced.
3. Erik matches the #41 locked age. Doctrine spot-checks pass.
4. `node --check` clean; consoles clean.
5. Julia approves each asset in-browser. Issue closed with SHA; push verified empty.
