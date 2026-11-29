# 08 — Character Reference Sheets

The canonical design vocabulary for every named character in *The Last Bites*. Three tables lock what applies to the whole cast at once (color signatures, silhouette tells, movement registers). Individual entries below expand on each character's role, backstory, and design notes.

Cross-references:
- Visual gallery (all characters at canonical scale, animated): `game/character-gallery.html`
- Scale Anchor (door = 32×110 px at 480×270 canvas): `design-docs/03-art-and-aesthetic.md` § Scale Anchor
- Component scale reference (px heights, sprint-resolved discrepancies): `design-docs/09-component-scale-reference.md`

---

## Eye treatment (canonical rule)

*Locked Sprint 09 polish round 2. Applies to all characters in the gallery and any future character art.*

| Character type | Eye treatment |
|---|---|
| **Living and recently-deceased human characters** | ~2 px cream whites (`#e8e0d0` or warm variant) with a 1 px darker pupil centered within. Eye size scales slightly per character — adults (Henrik, Babcia) get 2–3 px wide × 2 px tall; children (Erik) get a touch more emphasis for sympathy (~3 px wide × 3 px tall). |
| **Ghost-Pip** | Small dark dots only — **no whites**. Exception by design. His face is still forming; he is new to the ghost-world. Do not apply the canonical treatment to Pip. |
| **Ghost-children (Iris, Erik)** | Standard human eye treatment, applied at their translucent alpha. They appear as their living selves did. Erik: warm-cream whites (`#f0e8d8`) with a blue-grey pupil (`#2a4878`) to indicate blue eyes. Applied over his warm-amber translucent body. (Locked Decision B, 2026-06-02.) |
| **Monsters and folkloric beings** | Per-character treatment chosen to express their nature. **Pocong:** yellow whites (`#ffd838`) + dark pupils + soft yellow glow halo. Future entries (Karakoncolos, Black Shuck, Boitatá, Mamlambo, Haldjas) designed individually at their commission sprint. |
| **Crying overlay (any character)** | Light-blue pool (`rgba(168,200,232,~0.55)`) under the eyes on cheeks; a single-pixel drip-line trails down 2–3 px, fading at bottom. Cycle ~3.5 s per eye; two eyes slightly out of sync. Composable on top of the standard eye treatment. Available for any character; **Babcia is the first user**. |

---

## Character visual identity

*Added Sprint 09. Codifies color signatures, silhouette tells, and movement registers for the full named cast.*

### Table A — Color signatures

Every named character has one primary color or color cluster that functions as their visual identity. These are locked; subsequent art commissions must match them.

| Character | Primary signature | Notes |
|---|---|---|
| Pip | `#f0f8ff` cool-white | Locked. Ghost body color. |
| Pätu | Gray-tabby (`#7a8298` light / `#5a6278` mid / `#2a2f3a` dark) with yellow eyes `#ffd84a` | Locked. |
| Henrik present-day | **`#e8d8b0` amber-cream apron** + near-black shirt/slacks `#1a1a24` + white chef's toque `#f0f0e8`, gray beard `#aaaaa0` | Tall white toque + cream apron against near-black silhouette. High contrast against moonlit-blue rooms. |
| Babcia | **`#8a2a2a` kerchief-red** + quilted-square pattern in cream `#e8d8b0` and brown `#5a3820`; dark coat base `#2a1f28` | The kerchief is the silhouette tell. |
| Dziadek | **`#2a3a5a` wool deep-blue** + dark-charcoal flat cap `#1a1f2a`; carries the same cream/red patch-squares visible on Babcia's coat | The patches carry her with him. |
| Erik (ghost form) | **`#ffd8a8` warm-amber translucent** glow + **blond hair `#d8b860`** + blue eyes + fair skin + Norwegian working-family clothes (sweater `#5a4438`, trousers `#3a2818`) + gap tooth | At-peace warm. Alpha 0.7. Locked Decision B, 2026-06-02. |
| Sandy (ghost form) | **`#ffc868` warm-amber translucent** glow + brown hair `#5a3820` + casual rumpled clothes | Q8 logic. Locked. |
| Iris | `#88b8b0` sea-green-blue translucent glow + pale-pale hair `#f8f4e8` + Edwardian dress mourning-blue `#1f2a4a` | Locked. Glow is the spirit-color; hair is the albino-looking tell. |
| Janitor | Crew uniform muted slate `#3a4458` + brass name-tag accent `#a08664` | Low-stakes ship character. |
| Passenger | Evening-wear black `#1a1f2a` + white shirt-front `#e8e0d0` + bow-tie or gown accent | Low-stakes. Does not speak to Pip. |
| Pip's mother | Blonde hair `#d8c890` + pale skin + warm casual knit `#7a5848` | Per Q1. Veil-crossing translucence in warm-amber range. |
| Pip's father | Brown hair `#3a2818` + olive skin + wool sweater `#3a4438` | Per Q1. Same translucence as mother at veil-crossing. |
| Leida (elder) | Working apron neutral cream `#d8c8a0` + headscarf muted Estonian-blue `#3a4858` | Signature locked here; sprite commission at Ch2 time. |
| Sandy's family | Household sits in `#ffc868` warm-amber kitchen palette | Family-register, not individual signatures. |
| Muhittin | Sweater warm-rust `#a85838` + cream apron | Real-person reference. Treat warmly. |
| Omer | Tennis-casual whites + athletic build | Real-person reference (Muhittin's brother). |
| Brian | Tennis-casual with blue accent | Real-person reference (Julia's brother). |
| Johannes | Working-Afrikaner brown `#5a4438` + apron + beard | Ch5 chef. |
| Tirta | Warung apron + warm-clay accent `#a85838` | Ch6 chef. |
| Joana | Brown-from-the-sun skin `#5a3a28` + forest-green accent | Ch7 chef. |
| Beatriz | Faded cotton dress `#a89878` + apron | Ch7 chef. |
| Pocong | All-white shroud `#f4eee0` against any background | Locked. Knots at base. |
| Haldjas | `#ffe088` warm gold-amber sparkles | Locked. Sparkle cluster, not humanoid. |
| Karakoncolos | Dark-furred all-over `#1a1408` / `#0a0408` + eye-glow cold-blue `#88a8c8` **Locked 2026-06-01.** | Eye-glow: cold-blue `#88a8c8`. |
| Mamlambo | `#7a1418` blood-iron eye/coil | Locked. Water serpent form, not humanoid. |
| Boitatá | Fire-amber `#ffc868` / `#c87830` body + lantern-eyes | Fire-serpent. Warm-amber locks to existing palette. |
| Black Shuck | Black-on-black body `#0a0408` + warm-amber glowing eyes `#ffc868` | Large ghost-dog. Low-to-ground silhouette. |
| Capuchin | Brown body `#5a3a28` + white face/chest `#e8e0d0` + white ear tips | Small primate. |
| Echo-creatures (all) | Warm-amber translucent (`#ffc868` at low alpha) | Pre-existing convention. |

---

### Table B — Silhouette tells (at-a-glance summary)

One-line key tells per character. For full design notes see the individual character entries below.

| Character | Key silhouette tell |
|---|---|
| Pip | Round bald ghost, three waves at base, no hair, no clothing |
| Pätu | Small gray tabby — pointed ears, curled tail, yellow eyes |
| Henrik | Tall adult — tall white chef's toque on top, cream-white apron over near-black shirt and slacks, pipe in right hand, sleek and fit |
| Babcia | Shorter adult, red kerchief dome on top, wide soft coat with small grid squares |
| Dziadek | Adult male, flat cap, slightly taller than Babcia, narrower silhouette |
| Erik (ghost) | Translucent boy with visible **blond** hair, warm-amber glow, gap tooth |
| Sandy (ghost) | Adult male ghost, casual clothes, no distinguishing hat — moves confidently |
| Iris | Girl ghost, Edwardian collar and skirt hem visible, pale hair |
| Janitor | Uniformed adult, compact, name-tag glint at chest level |
| Passenger | Tall adult, formal collar and cuffs |
| Pip's mother | Slender adult, warm knit, blonde |
| Pip's father | Broad-shouldered adult, wool, olive skin |
| Leida | Elder, bent slightly forward, headscarf, apron |
| Sandy's family | Group — warm kitchen interior, multiple figures |
| Muhittin | Young adult, casual rust sweater, cream apron |
| Omer | Athletic, whites, relaxed stance |
| Brian | Similar build to Omer, blue detail |
| Johannes | Heavy set adult, beard, apron, jolly stance |
| Tirta | Compact adult, apron, clay-warm tone |
| Joana | Lean adult, forest green, sun-dark skin |
| Beatriz | Shorter adult, faded cotton dress, apron |
| Pocong | Tall narrow white capsule, three knot-lines at base, closed eyes |
| Haldjas | Particle cluster, no humanoid form — drifting warm-amber sparks |
| Karakoncolos | Very large stooped hairy shape, frost-cloud around body, eerie still |
| Mamlambo | Massive serpent, eye above water level, blood-iron glow |
| Boitatá | Fire-serpent, coiled, lantern-eyes, fire-amber body |
| Black Shuck | Giant dog silhouette, low-to-ground, glowing amber eyes |
| Capuchin | Small monkey, white face/chest patch, perches high |
| Echo-fish | Elongated translucent fish shapes, drifting mid-air |
| Echo-deer | Large translucent deer, head-height of door |
| Echo-cats | Small cat shapes, amber glow |
| Ambient vermin | Tiny, skittering — spiders, mice, cockroaches at floor level |

---

### Table C — Movement registers

Every speaking character has a personal body/gesture flavor. Mouth animation is universal when speaking (closed → small-open → open → small-open at ~150ms/frame). Body flavor varies.

| Character | Idle | Speaking |
|---|---|---|
| Pip | Gentle 1-px vertical bob | Mouth cycle + bob slightly more pronounced (1.5 px) |
| Pätu | Tail flick every 3–4 sec; small ear twitch | (Pätu doesn't speak — N/A) |
| Henrik | Almost still. Occasional 1-px shoulder shift every 4–5 sec. Pipe-smoke wisp drifts up from pipe-arm. | Mouth cycle + slow nod every 2–3 sec while speaking. Pipe-arm stays down. |
| Babcia | Hands clasp and unclasp slightly in her apron (1-px hand-pixel cycle every 2–3 sec). Soft full-body sway. | Mouth cycle + slight head-bob downward (downcast, looking at her hands). Hands keep clasping. |
| Dziadek | Hands behind his back; almost-imperceptible body sway. Shoulders shake every 8–10 sec (very small — 1–2 px lateral). | Mouth cycle + slow nod every 3–4 sec. The shoulder-shake stops while speaking (effort). |
| Erik (ghost) | Bouncing on balls of feet (small recurring vertical pulse, faster than Pip's bob). Translucence shimmers gently. | Mouth cycle + a delighted full-body bounce (slightly bigger amplitude). He's excited to be seen. |
| Sandy (ghost) | Stands like he owns the room. Slow rocking heel-to-toe (1–2 px horizontal). | Mouth cycle + large gesture (head tilt, shoulder shrug — exaggerated). He's mid-story always. |
| Iris | Straight-backed Victorian portrait stillness. Fingers occasionally twitch (1-px finger-pixel). Form-blur at ~50% alpha when sad/stubborn. | Mouth cycle + chin slightly raised (1 px). The stillness is her personality. |
| Janitor | Walks with purpose. | Mouth cycle + nothing else (walks past, weary). |
| Passenger | Oblivious walk. | Does not speak to Pip. |
| Leida | Soft elder breathing-cycle, body gentle expand/contract. | Mouth cycle + warm cheek-raise (smile-pixel changes color slightly). |
| Pocong | Cannot walk — hops in small frantic jumps every 3–4 sec. Closed eyes flicker open briefly every 4–5 sec. | Shroud edges shimmer (1-px outline alpha cycle). Hops continue while speaking. Faint mouth-line visible. |
| Haldjas | Sparkle cluster drifts procedurally. | Speaks rarely — sparkles cluster denser, faint mouth-line briefly appears. |
| Karakoncolos | Stooped, slow heavy breathing (frost-cloud pulse). Body very still otherwise. | Mouth cycle + breath cloud larger and more violent. "I don't remember" gibbering — mouth animation more erratic. |
| Mamlambo | Eye blinks slowly (vertical eyelid sweep) every 8–10 sec. Coil motion against porthole is environmental. | Not a speaking character — eye-blink only. |
| Boitatá | Fire-flicker on body (procedural). Lantern-eyes glow slowly pulse. | Speaks once, slowly. Mouth opens wide; coil rears slightly. |
| Black Shuck | Heavy breathing (chest pulse). Tail occasional sweep. | Speaks once (deep bark). No mouth-cycle — single open-mouth frame held briefly. |
| Echo-creatures | Per-type (skitter, swarm, drift). | Don't speak. |

*Characters not listed here (Muhittin, Johannes, Tirta, Joana/Beatriz, Omer, Brian, Pip's parents, Sandy's family, the Capuchin) receive movement-register entries at their respective sprint times.*

---

## Locked-canon characters

Individual entries for every named character. Organized by gallery category.

---

### Pip

**Role:** Protagonist. Ghost. Ch1 through the end.
**Chapter:** All chapters.
**Door-fraction:** 0.35–0.40 (38–44 px at 480×270 scale).
**Color signature:** `#f0f8ff` cool-white. See Table A.
**Silhouette tell:** Round bald ghost, three soft waves at the base. No hair, no apron, no human particulars. The human-boy form (dark hair, chef's apron, arms and legs) appears *only* in memory cinematics.
**Movement register:** See Table C.

Pip is a ghost. He died at age **11** in Cabin 646 of the *Mnemosyne* on the first night of a global voyage his grandparents had saved for years to take him on. Cause of death: an undiagnosed heart condition. He woke up dead, and is now tethered to the ship until he has tasted enough of the world to understand food — really understood it, not just eaten it.

His ghost-form is deliberately spare: two dark eye-dots (`#1a1428`), two pink blush pixels (`#ff9888`), one tiny dark mouth, a cool-white bald shape with three waves. The simplicity is thematic: the human particulars of who he was (hair, apron, the sense of a future) don't belong to the ghost. They belong to memory. The visual gap between ghost-Pip and memory-Pip is a spine of the whole game.

His outline glows slightly warmer when he's happy. When frightened or sad, his form blurs at the edges.

---

### Pätu

**Role:** Recurring companion. Real, living cat. Ch2 through the end.
**Chapter:** Ch2 introduction (Tallinn), recurring thereafter.
**Door-fraction:** 0.18–0.22 (20–24 px at 480×270 scale).
**Color signature:** Gray tabby palette (see Table A). Yellow eyes `#ffd84a`.
**Silhouette tell:** Small cat — pointed ears, curled tail sitting pose, bright yellow eyes catch the warm light.
**Movement register:** See Table C. Pätu doesn't speak.

An Estonian stray. Found and nursed back to health by Leida; made her way to the harbor and then to the *Mnemosyne*. She belongs to no one, which is exactly what makes her trustworthy. She comes and goes across chapters — her absence is as legible as her presence.

Six canonical states: sitting, sleeping, waking, stretching, looking, hissing. Reference implementation: `patu-animation-test.html`.

Pätu is alive. She sits, crouches, perches, naps. The contrast between her freely-physical cat body and the ghosts' constrained forms is part of the chapter rhythm.

---

### Greenpoint Family

#### Babcia

**Role:** Pip's grandmother. Living. Grieving.
**Chapter:** Brief appearance Ch1 (leaves with Pip's body). Glimpsed in flashes across the game. Final chapter.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Kerchief-red `#8a2a2a`. See Table A.
**Silhouette tell:** Red kerchief dome on top. Wide soft dark coat with sleeve indication (faint vertical shading bands on front, horizontal break at shoulders) — reads as a coat, not a quilt. Soft round outline — shorter than Henrik. Hands raised to chest/upper-stomach level.
**Eyes:** Canonical human treatment — small cream whites with dark pupils.
**Crying overlay:** Available (dev-toggleable in gallery). Light-blue tear pools form under her eyes, drip slowly, cycle ~3.5 s per eye, two eyes slightly out of sync.
**Movement register:** See Table C.

*(Her first name was retired on 2026-11-28 and must not appear in the game.)* Pip called her Babcia. Polish immigrant grandmother, raised Pip in Greenpoint after his parents died. Her love language was food — pierogis at Christmas, golabki on Sundays. She saved for years to take Pip on the cruise. She is mourning him throughout the entire game.

She does not know Pip is still there. That's the gut-punch the whole game builds toward.

---

#### Dziadek

**Role:** Pip's grandfather. Living. Grieving.
**Chapter:** Brief appearance Ch1. Glimpsed in flashes.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Wool deep-blue `#2a3a5a` + dark flat cap `#1a1f2a`. See Table A.
**Silhouette tell:** Flat cap. Narrower silhouette than Babcia. The cream/red patch-squares on his coat echo Babcia's quilting — the patches carry her with him.
**Movement register:** See Table C.

*(His first name was retired on 2026-11-28 and must not appear in the game.)* Dziadek. His quilt-patches match Babcia's coat fabric — a visual signal that they are a unit even when shown separately.

---

#### Pip's Mother

**Role:** Pip's mother. Died when Pip was 3–4. Appears at the veil-crossing in the final chapter.
**Chapter:** Final chapter (veil-crossing). Possible memory flashes.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Blonde hair `#d8c890` + warm casual knit `#7a5848`. See Table A.
**Silhouette tell:** Slender adult, warm knit, blonde.
**Movement register:** To be locked at final-chapter commission time.

She and Pip's father died when Pip was 3–4. The pierogi dinner — all six chairs, his parents, his grandparents, himself, before any loss — is Pip's earliest memory. The bottom of the well.

---

#### Pip's Father

**Role:** Pip's father. Died when Pip was 3–4. Appears at the veil-crossing in the final chapter.
**Chapter:** Final chapter (veil-crossing). Possible memory flashes.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Brown hair `#3a2818` + wool sweater `#3a4438`. See Table A.
**Silhouette tell:** Broad-shouldered adult, wool sweater, olive skin.
**Movement register:** To be locked at final-chapter commission time.

---

### The Ship

#### Janitor

**Role:** Ship crew. Low-stakes NPC. Provides ship atmosphere.
**Chapter:** Recurring, various.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Crew uniform muted slate `#3a4458` + brass name-tag `#a08664`. See Table A.
**Silhouette tell:** Uniform, compact, purposeful walk. Brass glint at chest.
**Movement register:** See Table C. Walks past, weary.

---

#### Passenger

**Role:** Anonymous ship passenger. Oblivious to Pip.
**Chapter:** Ch1 (scripted walk-through of hallway).
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Evening-wear black `#1a1f2a` + white shirt-front `#e8e0d0`. See Table A.
**Silhouette tell:** Formal collar and shirt-front flash. Tall, indifferent.
**Movement register:** Oblivious walk. Does not speak to Pip.

Reference implementation: scripted passenger NPC in `game/index.html`, established Sprint 03.

---

#### The Doctor

**Role:** Attending physician present on the night of Pip's death. The human face of the news Pip hasn't yet understood.
**Chapter:** Ch1 only (cabin-exit cinematic, Beat 4).
**Door-fraction:** 0.60–0.65 (66–72 px).
**Color signature:** No locked spirit color — he is alive. Formal palette: dark formal coat or doctor's overcoat + cream shirt. No ghost glow.
**Silhouette tell:** Middle-aged adult man, formal coat, small medical bag in hand. Tired posture — slightly inclined, weight-bearing. Brown hair.
**Movement register:** To be locked if/when needed. He passes Pip without seeing him — one-shot scripted exit only.

He was called to Cabin 646 when Pip collapsed. The player overhears him through the cabin door ("…there was nothing more we could do. I'm so sorry."), then sees him exit the cabin past Pip in the cabin-exit cinematic. He never sees Pip. He is not recurring.

**What NOT to draw:** the Doctor as cold or clinical — he is *tired and kind*. He cared. He is not a villain; he is a witness.

---

### Chefs by Chapter

#### Henrik (present-day)

**Role:** The mentor. Head chef of the *Mnemosyne*. Hub character across all chapters.
**Chapter:** Ch1 introduction; recurring hub across all chapters.
**Door-fraction (body):** 0.65 H (72 px). **Total with toque:** ~0.78 H (~86 px). Body within Adult NPC band; tall white chef's toque pushes total figure above the band — Henrik is authoritative-via-hat, not tall-via-body.
**Color signature:** Tall white chef's toque `#f0f0e8` + amber-cream apron `#e8d8b0` over near-black shirt + slacks `#1a1a24`. Gray hair `#8a8898`. See Table A.
**Silhouette tell:** Tall white chef's toque (~14 px) pillared above the head. Gray hairline peek at toque band + gray temple slivers frame the face. Cream-white apron over near-black button-up and slacks — high-contrast silhouette in moonlit-blue rooms. Pipe in right hand, smoke drifting. Sleek, fit, straight-backed; subtle head-incline at most.
**Eyes:** Canonical human treatment — cream whites (3 px wide × 2 px tall) with dark grey pupils. Eyebrows: dark grey lines above eyes.
**Facial detail:** Mustache (`#8a8898`, matches hairline and temple gray) on upper lip. Low-alpha 5 o'clock shadow on cheeks and chin using the same hair gray (`rgba(138,136,152,...)`). Visible neck skin strip (~3 px) between head and collar.
**Movement register:** See Table C.

Norwegian. In his sixties. Has worked on cruise ships for thirty years. Lost his son Erik and his wife Henrietta in a boating accident — he was there, could not reach them. That is why he can see Pip.

He treats Pip like a colleague, not a child. Dry, economical, kind in a gruff way. Pipe-smoke is almost always present. The amber-cream apron is the visual signature; against the moonlit-blue of the ship, it reads immediately as *warmth, food, safety*.

In the final chapter: Henrik finds Pip after the shadow encounter. They make pierogi together. Pip teaches Henrik the fold. The chain continues.

---

#### Leida

**Role:** Estonian grandmother. Chef for Ch2 (Tallinn).
**Chapter:** Ch2. Leida stays in her cottage; she does not travel.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Neutral cream apron `#d8c8a0` + muted Estonian-blue headscarf `#3a4858`. See Table A.
**Silhouette tell:** Elder, bent slightly forward, headscarf prominent.
**Movement register:** See Table C. Soft breathing cycle; warm cheek-raise when speaking.

Lives alone in a small Estonian coastal village. Widowed but unsentimental; lived alone a long time. She nursed Pätu back to health as a freezing kitten — Pätu will visit Leida whenever the ship ports in Estonia, for the rest of the game.

Recipe: *kodused kotletid* (home-style meatballs).

---

#### Muhittin

**Role:** Young Turkish chef. Chef for Ch4 (Istanbul).
**Chapter:** Ch4.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Warm-rust sweater `#a85838`. See Table A.
**Silhouette tell:** Young adult, casual rust sweater, cream apron.
**Movement register:** To be locked at Ch4 commission.

Real-person reference. Warm, kind, recovers fast from the startle of meeting a ghost-boy at his door. His grandmother's recipe is the chapter's dish. Taste-memory: two boys (Muhittin and his brother Omer) testing walnuts with their thumbnails in their grandmother's orchard.

---

#### Omer

**Role:** Muhittin's brother. Appears in the taste-memory.
**Chapter:** Ch4 taste-memory.
**Door-fraction:** 0.55–0.65.
**Color signature:** Tennis-casual whites. See Table A.
**Silhouette tell:** Athletic, whites, relaxed stance.
**Movement register:** To be locked at Ch4 commission. Real-person reference.

---

#### Brian

**Role:** Incidental character; Julia's brother reference. Appears at the Istanbul location.
**Chapter:** Ch4.
**Door-fraction:** 0.55–0.65.
**Color signature:** Tennis-casual with blue accent. See Table A.
**Movement register:** To be locked at Ch4 commission. Real-person reference; treat warmly.

---

#### Johannes Delport

**Role:** Afrikaner chef. Chef for Ch5 (Saldanha Bay).
**Chapter:** Ch5.
**Door-fraction:** 0.55–0.65 (60–72 px).
**Color signature:** Brown `#5a4438` + apron + beard. See Table A.
**Silhouette tell:** Heavy-set adult, beard, apron. Jolly stance.
**Movement register:** To be locked at Ch5 commission.

Older, jolly, chaotic — sings while he cooks, talks to himself and the cat. Cannot see Pip; is so forgetful that Pip helps invisibly, via Pätu as cat-envoy. Recipe: *potjiekos* (his parents').

---

#### Tirta

**Role:** Chef for Ch6 (Kolonodale, Central Sulawesi). Female. **Not a real-person reference — Tirta is an original character.** (The real-person-reference pattern applies to some chefs, not all; Tirta is original.)
**Chapter:** Ch6.
**Door-fraction:** 0.55–0.65.
**Color signature:** Warung apron + warm-clay accent `#a85838`. See Table A.
**Movement register:** To be locked at Ch6 commission.

---

#### Joana

**Role:** Chef for Ch7 (Brazil, TBD specific port).
**Chapter:** Ch7.
**Door-fraction:** 0.55–0.65.
**Color signature:** Brown-from-the-sun skin `#5a3a28` + forest-green accent. See Table A.
**Movement register:** To be locked at Ch7 commission.

---

#### Beatriz

**Role:** Chef for Ch7 (Brazil, alongside Joana TBD).
**Chapter:** Ch7.
**Door-fraction:** 0.55–0.65.
**Color signature:** Faded cotton dress `#a89878` + apron. See Table A.
**Movement register:** To be locked at Ch7 commission.

---

#### Sandy's Family

**Role:** Sandy Dundee's family. He comes home Tuesdays to cook for them.
**Chapter:** Ch3 (Southampton).
**Door-fraction:** Group. Household palette `#ffc868` warm-amber kitchen.
**Silhouette tell:** Multiple figures in a warm kitchen. Warm amber light source.
**Notes:** Design as a group tableau, not individual sprites.

---

### Ghost-children

#### Erik (ghost form)

**Role:** Henrik's son. Died age **11** — the same age Pip is. **This parallel is deliberate: two boys dead too young sharpens Pip's empathy for Henrik.** Died in a boating accident alongside his mother Henrietta. Returns once a year on his birthday.
**Chapter:** Ch7 (Erik's birthday beat). Locked 2026-06-01.
**Appearance (all three contexts — locked Decision B, 2026-06-02):** Blond hair (`#d8b860`), blue eyes, fair skin, age 11, gap tooth. Norwegian. This appearance is consistent across: (1) Cinematic 6b Ch1 (the kitchen memory), (2) the photograph in Ch6 (Pip sees it but does not yet recognize him), and (3) Erik's ghost in Ch7 (recognition fires — his face matches the photo). These three must match.
**Door-fraction:** ~0.40 (~44 px).
**Color signature:** Warm-amber halo `#ffd8a8`, blond hair `#d8b860`, blue eyes, fair skin, sweater `#5a4438`. See Table A.
**Silhouette tell:** Translucent boy-form (not a ghost-blob — human shape with visible hair and clothes). Small dark-hair cluster at crown. Warm glow around the body.
**Eyes:** Canonical human treatment, slightly larger for child-emphasis — warm cream whites (`#f0e8d8`, 3 px wide × 3 px tall) with dark grey pupils. Slightly larger than adult eyes (~50% more eye area than Henrik's) to read as a child. White shine pixel for liveliness.
**Movement register:** See Table C. Fast small bounce; delighted bigger bounce when speaking.

Erik moved on long ago. He returns on his birthday because love reaches across. He's warm-spooky — he was at peace before Pip even arrived. He's excited to be seen. His visual register is deliberately warmer than Pip's (warm-amber vs. cool-white) — they are the same kind of being, but they died very differently and have had very different afterlives.

---

#### Sandy Dundee (ghost form)

**Role:** Ghost-chef. Scottish. Comes home Tuesdays to cook for his family. The first ghost Pip meets who has moved on and chosen to come back.
**Chapter:** Ch3 (Southampton).
**Door-fraction:** ~0.55–0.65 (~adult height).
**Color signature:** Warm-amber translucent glow `#ffc868` + brown hair `#5a3820`. See Table A.
**Silhouette tell:** Adult male ghost, casual rumpled clothes, relaxed self-possessed stance.
**Movement register:** See Table C. Stands like he owns the room; large gestures when speaking.

Sandy is the foreshadow of Erik — the first ghost who *has* moved on and *chooses* to come back. His parting line: *"Life's short, mate."* The chapter ends with a dedication card to Sandy Duncan and his family.

---

#### Iris

**Role:** Midpoint friend. Child ghost. Tethered to the wreck of *The Lethe* since ~1905–1912.
**Chapter:** Ch5 (ship-side subplot, the lower-deck storage room).
**Door-fraction:** ~0.35–0.40 (~38–44 px). She's approximately Pip's height.
**Color signature:** Sea-green-blue glow `#88b8b0` + pale hair `#f8f4e8` + Edwardian dress `#1f2a4a`. See Table A.
**Silhouette tell:** Edwardian collar and skirt-hem visible. Pale (albino-looking) hair. Translucent only when sad or stubborn — reads as *solid* by default.
**Movement register:** See Table C. Victorian portrait stillness; chin raised when speaking.

A girl from the wreck of *The Lethe*. Stubborn, opinionated, formal. Lonely in a way she has stopped admitting. Goes translucent only when sad or stubborn — which is how Pip eventually realizes she's a ghost.

She gives Pip the **memory-gifting** ability: receive a memory through her father's switchblade, then give it back to her in full clarity. Iris moves on after Ch5.

---

### Monsters

> **Creature types and fight resolutions (Julia, 2026-11-28).** Every chapter has one real-time boss fight. The table below overrides any older "Resolution" line in the entries that follow. Gallery draw functions (`art/galleries/character-gallery.html`) remain the source of truth for appearance.

| Ch | Creature | Type | How the fight ends |
|---|---|---|---|
| 1 | Mother echo-spider | Mischievous | Tangled in her own silk; scuttles off sheepishly. |
| 2 | Haldjas | Misguided | She guards Leida's family line and thinks Pip is a threat to Pätu and the family. The fight ends when she sees he isn't; she softens to gold and stays with Leida. |
| 3 | Black Shuck | Mischievous | A huge frightening dog who is mostly playing. He bounds off, pleased with himself. |
| 4 | Karakoncolos | Misguided | Pip keeps a candle lit while he blows; Pätu charges and routs him. His line "I don't remember" stays; it returns in the Shadow's voice. |
| 5 | Mamlambo | Evil | The first seal. Its pull fails because Pip is already dead; Pip sends the warm Iris-family memory into it. Sealed for good; its jar stays dark. |
| 6 | Pocong | Misguided | Seen through his eyes, the seal reads as rest. Released at peace in Chapter 8. |
| 7 | Boitatá | Evil | Sealed for good. It burns in home's own amber, which is why Chapter 7 unsettles. |
| 8 | The Shadow | Pip himself | Each joyful memory Pip lands overrides a painful one. The final dissolve is into Pip: answered, not killed, not sealed. |

**Possess, chant, seal (Ch5–7).** Weaken, then possess the stunned creature (3 to 6 seconds through its eyes), then the chant, then the seal into a container from that chapter's kitchen. Evil jars go dark; misguided jars glow faintly.

#### Mother echo-spider (Ch1 boss)

**Role:** The Chapter 1 boss. Approved by Julia 2026-11-28; first built in `demos/proof-slice-v2.html`.
**Type:** Mischievous.
**Door-fraction:** about 0.58 (64 px from foot to crown, with legs).
**Color signature:** the echo register at boss scale: warm-amber translucent `#ffc868`, two glinting eyes.
**Silhouette tell:** round abdomen, smaller head, eight jointed legs. Her babies are the small echo-spiders below.
**Resolution:** tangled in her own silk; she wriggles free and scuttles off sheepishly into a vent.

#### Pocong

**Role:** Monster for Ch6 (Indonesia, TBD specific port). The simplest monster — pure icon.
**Chapter:** Ch6.
**Door-fraction:** ~0.73–0.80 (~80–88 px). Taller than the adults.
**Color signature:** All-white shroud `#f4eee0`. See Table A.
**Silhouette tell:** Tall narrow white capsule. Three horizontal knot-lines at the base. Always-open glowing yellow eyes (angled inward at top for menacing expression). Drifting gray mist aura surrounds him. Cannot walk — hops.
**Eyes:** Yellow whites (`#ffd838`) + dark pupils + soft yellow glow halo (~6 px radius, low alpha). Trapezoid shape: bottom row wider than top — the inner top corner angles downward toward center, creating an inherent angry/glaring expression. Always open (replaces prior "closed → flicker" animation).
**Eyebrows:** Dark grey angular lines (`#2a2030`) angled inward-down toward center — reinforce the menacing expression.
**Smoke aura:** Thick orbiting smoke — 15 patches at alpha 0.40–0.55 that orbit Pocong's vertical body axis. Variation techniques prevent mechanical pinwheel feel: per-patch radius variance (6–25 px orbital radius), per-patch angular-velocity variance (±30%), radial wobble (±2–4 px on slow per-patch sine), depth-based alpha (patches passing behind the shroud dim ~30%), patch lifetime/respawn (6–10 s per patch, staggered asynchronously), and vertical drift (±8–12 px on slow per-patch sine). The smoke wraps around his body, creating the sense of a solid form inside a swirling threat-field. Pocong's signature visual marker — distinct from Sprint 11 memory mist (white/blue). **Deliberately full-threat visual register;** the cooperative resolution arc in Ch6 must do narrative work to reframe him.
**Movement register:** See Table C. Hops every 3–4 sec; shroud edges shimmer when speaking. Old "closed eyes → flicker open" animation removed.

An Indonesian folkloric entity — a corpse-shroud. The Indonesian cultural context shapes the design (the knots at the base are the burial knot). Gentle-horror reading per project tone — the encounter resolves cooperatively or through cleverness, not combat.

---

#### The Haldjas

**Role:** Estonian house-spirit. Monster (sympathetic) for Ch2. Guards Leida's family line.
**Chapter:** Ch2 (Käsmu).
**Type (2026-11-28):** Misguided. She softens to gold when she sees Pip is no threat, and stays with Leida.
**Door-fraction:** N/A — particle cluster, not humanoid.
**Color signature:** Warm gold-amber sparkles `#ffe088`. See Table A. Distinct from Pip's cool-white.
**Silhouette tell:** Drifting warm-amber sparks in the corner of a room.
**Movement register:** See Table C. Sparkle cluster, procedural. Faint mouth-line when speaking.

The Haldjas is a family spirit — she guards a bloodline and the home it keeps. She challenges Pip's right to be near Pätu (*not all ghosts are good*). The encounter resolves cooperatively. She is the bible's first explicit acknowledgement that the spirit-world isn't uniformly kind.

After Ch2 she does not recur; she stays near Leida's cottage.

---

#### The Karakoncolos

**Role:** Monster for Ch4 (Istanbul). Turkish winter-spirit.
**Chapter:** Ch4.
**Door-fraction:** ~0.65–0.75 (~72–82 px). Large and stooped.
**Color signature:** Dark-furred `#1a1408` / `#0a0408` + eye-glow cold-blue `#88a8c8`. **Locked 2026-06-01.** See Table A.
**Silhouette tell:** Very large stooped hairy shape. Frost-cloud around the body. Body very still otherwise.
**Movement register:** See Table C. Heavy breathing, frost-cloud pulse. Erratic mouth animation — "I don't remember" gibbering.

Foreshadowing planted by the Karakoncolos: *I don't remember.* This line returns at the climax in the shadow's voice. The cleverness puzzle: keep a candle lit while the monster blows at it; Pätu is the active agent in the resolution (she charges and routs).

---

#### The Mamlambo

**Role:** Monster for Ch5 (Saldanha Bay). South African water-serpent.
**Chapter:** Ch5.
**Door-fraction:** N/A — water serpent, not humanoid. Coiled form, eye above porthole level.
**Color signature:** `#7a1418` blood-iron eye/coil. Locked. See Table A.
**Silhouette tell:** Massive serpent body coiled behind/through the porthole. Blood-iron glowing eye.
**Movement register:** See Table C. Slow eye-blink only. Not a speaking character.

The Mamlambo's brain-suck pull backfires on Pip — he's already dead — and instead grants access to his journal. Pip sends the warm Iris-family memory into the pull; the Mamlambo recoils in disgust. The lesson: warmth is a thing the bad creature cannot hold.

---

#### The Boitatá

**Role:** Monster for Ch7 (Brazil, TBD). Fire-serpent.
**Chapter:** Ch7.
**Door-fraction:** N/A — fire-serpent, large non-humanoid form.
**Color signature:** Fire-amber `#ffc868` / `#c87830` body + lantern-eyes. See Table A.
**Silhouette tell:** Fire-serpent, coiled, lantern-eyes pulse. Fire-flicker on body (procedural).
**Movement register:** See Table C. Speaks once, slowly. Mouth opens wide; coil rears.

---

#### The Black Shuck

**Role:** Monster for Ch3 (Southampton). Folkloric East-Anglian omen-dog.
**Chapter:** Ch3.
**Door-fraction:** ~0.40 (~44 px) but wide and low — dog silhouette, not a tall upright shape.
**Color signature:** Black-on-black `#0a0408` + warm-amber glowing eyes `#ffc868`. See Table A.
**Silhouette tell:** Giant ghost-dog, low-to-ground silhouette, glowing amber eyes in the dark.
**Movement register:** See Table C. Heavy breathing (chest pulse); tail sweep. Single open-mouth held frame when "speaking" (a deep satisfied bark after feeding).

**Type (2026-11-28):** Mischievous. A huge frightening dog who is mostly playing. The fight ends with him bounding off, pleased with himself. *(Superseded: "Pip feeds the Black Shuck. He does not fight it.")*

---

#### Capuchin

**Role:** Small primate. Path guide in Ch7 — leads Pip and Pätu through the forest to Joana and Beatriz's house.
**Chapter:** Ch7. Locked 2026-06-01.
**Door-fraction:** ~0.20–0.30 (~22–33 px).
**Color signature:** Brown body `#5a3a28` + white face/chest `#e8e0d0`. See Table A.
**Silhouette tell:** Small monkey. White face patch, white ear tips, brown body. Perches high.
**Movement register:** To be locked at commission time.

---

#### The Shadow

**Role:** The climactic antagonist of Ch8 and the game. Not a separate creature — a shadow version of Pip himself: his grief, his fear, his anger for dying, tangled into one shape that should not exist.
**Chapter:** Final chapter (Ch8, Greenpoint).
**Door-fraction:** Pip-sized (~0.40), but never settles into a fixed shape — constantly shifting.
**Color signature:** Blood-iron family (`#7a1418`), shared with Mamlambo. Inside the shape: static-darkness silhouette with TV-channel memories playing.

**Shape:** Tangled, knotted black wires. Constantly shape-shifting. Never settles. Every time the player looks, the configuration is different.

**Inside the shape:** Memories play like a TV skipping channels — moments from Pip's life, both happy and painful. The painful ones recur. The most recurring channel is the melting-face mirror image from Chapter 1, Cinematic 2, played at full cinematic fidelity but sped up.

**Movement:** Slightly faster than Pip. Always one configuration ahead. The player should feel they cannot quite catch up to it visually.

**Defeat condition:** Not defeated. Answered. It dissolves channel by channel as Pip overrides each painful memory with a joyful one. The final dissolve is into Pip himself — reintegration, not destruction.

**What NOT to draw:** The Shadow as a separate creature (it is Pip). The Shadow as "defeated" or stabbed or attacked (it is answered, not killed). The Shadow as a stable shape (it never settles).

---

### Echo-creatures

*Per-chapter roster locked Sprint 41 (2026-06-03). Confirmed from chapter outlines.*

| Chapter | Echo creature(s) | Tier | Notes |
|---|---|---|---|
| Ch1 | **Echo-spiders** (floor skitter + bobbing ceiling danglers) | Ambient | Dark corridor. Two staging types. Float-avoidance timing hazard. |
| Ch2 | **Echo-mice** (baseboards) | Ambient | Lower decks during wordless traversal. |
| Ch3 | **Echo-fish** (cod, haddock, plaice) + **Echo-deer** (streets) | Visible | Fish drift mid-air (ship-side traversal); deer cross Bevois Street. |
| Ch4 | **Echo-cats** (alley) | Visible | Stray-cat alley traversal. Pätu spooks at them. |
| Ch5 | **Echo-rats** (lower deck) | Ambient | Stalled lower-deck passage. |
| Ch6 | **Echo-tarsiers** (ceiling pipes) | Ambient | Pygmy tarsiers, huge reflective eyes, sequential blinking. |
| Ch7 | **Echo-mosquitoes** (cloud swarms) | Ambient | Humid Amazon approach; swarm Pätu. |
| Ch8 | **Urban vermin** (cockroaches, bedbugs, rats; + comedy turkey) | Ambient | Greenpoint streets. The turkey is the chapter's only dark comedy. |

**Cross-chapter rule:** All echo-creatures are **warm-amber translucent** — the ship's (or environment's) residue reads as warm, never cold. They drain a small breath of strength on contact. They do not speak or acknowledge Pip. Designed individually at their chapter's commission sprint; only the echo-spider has a full gallery design as of Sprint 41.

---

#### Echo-spider (Ch1)

**Tier:** Ambient echo-creature (with two named staging types).
**Chapter:** Ch1 (dark corridor and stairwell).
**Door-fraction:** 0.06–0.14 (~7–16 px). Tiny — vermin-scale.
**Color signature:** Warm-amber translucent `#ffc868` at low alpha. Ghost-residue spider, a little see-through.
**Silhouette tell:** Round abdomen + smaller cephalothorax, 8 legs radiating, two tiny glinting eyes.
**Tone:** Bouncy and mischievous — not a horror spider. Warm-amber softening is what keeps it from reading as creepy.
**Gallery design:** Approved in `character-gallery.html` (Sprint 41). See `drawEchoSpider` + `_spiderUnit`.
**Staging types (locked Sprint 41):**
- **Floor spiders:** skitter along baseboards in the dark corridor.
- **Ceiling spiders:** hang from silk threads and **bob up and down** (vertical hazard). Pip floating up must time his rise between the bobbing spiders — Float is a timing choice, not a blanket "rise above everything."
**Density:** Sparse — the corridor is unattended, not infested. One or two per staging type at most.

---

#### Echo-fish (cod, haddock, plaice)

**Tier:** Visible echo-creature (see `03-art-and-aesthetic.md` Scale Anchor).
**Chapter:** Ch3 (Southampton ship traversal).
**Door-fraction:** 0.25–0.30 (~28–33 px).
**Color signature:** Warm-amber translucent at low alpha. Fish-shaped silhouette.
**Notes:** Echo-fish are the ghostly residue of fish that died for fish-and-chips. They drift mid-air through lower-deck corridors.

---

#### Echo-deer

**Tier:** Visible echo-creature.
**Chapter:** Ch3 (Bevois Street, Southampton).
**Door-fraction:** 0.35–0.40 (~40–44 px).
**Color signature:** Warm-amber translucent. Deer silhouette — recognizable as deer, recognizable as echo.
**Notes:** Cross streets during traversal beats.

---

#### Echo-cats

**Tier:** Visible echo-creature.
**Chapter:** Ch4 (Istanbul stray-cat alley).
**Door-fraction:** 0.20–0.22 (~22–24 px).
**Color signature:** Warm-amber translucent. Cat silhouette.
**Notes:** Alley scenes, Ch4 traversal. Pätu spooks at them — they were her family once (held without saying).

---

#### Echo-mice (Ch2), Echo-rats (Ch5), Echo-tarsiers (Ch6), Echo-mosquitoes (Ch7), Urban vermin (Ch8)

**Tier:** Ambient echo-creature.
**Door-fraction:** 0.04–0.14 (~5–16 px). Tiny.
**Color signature:** Warm-amber translucent at very low alpha. Often barely visible.
**Notes:** Each species gets its own design sprint when its chapter is built. Until then, these are ambient texture — skitter, swarm, or cling per their movement register. Design priority order: Ch2 mice (next chapter) → Ch5 rats → Ch6 tarsiers → Ch7 mosquitoes → Ch8 urban mix. See the per-chapter roster table above for assignments.
