# Sprint 41: Echo-Spider Design (Gallery) + Echo-Creature Roster Patch

## Goal
Design Chapter 1's echo creature — the echo-spider — as a reviewable gallery sprite, and correct the per-chapter echo-creature roster across canon so it reflects what the chapter outlines actually establish.

## Tone & creative license
*The Last Bites* is spooky, humorous, and warm (Aesthetic Rule 11). These spiders are **bouncy and mischievous** — warm-amber ghost-residue with a little playful personality, not menacing. They are the ship's memory having a bit of fun, not a horror beat. Pip's chapter stays tender; the spiders should make a player smile, not flinch. Bring that character into the bob and skitter. License in the *how*; if "bouncy and mischievous" starts reading as creepy as you draw it, dial it back toward warm.

## Why gallery-first
Same discipline as the character work: design the echo-spider in `character-gallery.html` where Julia reviews it, before any port into the game. **This sprint touches `character-gallery.html` and the canon docs only — no `game/index.html` changes.** The port into the dark corridor (with the float-avoidance mechanic) is a later sprint.

---

## Locked decisions (this session)

1. **Ch1's echo creature is the echo-spider.** The chapter outline (`ch01-cabin-646-outline.md`) never assigned Ch1 an echo creature; `dark-corridor.md` improvised "spiders + mice + bats." Locked: **Ch1 = echo-spiders, only.** Mice stay Ch2's creature.

2. **Two staging types:**
   - **Floor spiders** — skitter along the floor/baseboards of the dark corridor.
   - **Ceiling spiders** — hang from webs and **bob up and down on their threads** (moving vertical hazards). Pip floating up must time his rise between the bobbing spiders. This makes Float a timing choice, not a blanket "rise above everything."

3. **Tone: bouncy and mischievous** — warm-amber translucent, playful bob and skitter, a little personality. Spooky-but-warm, never creepy.

4. **Echo-creature canon register (from `03-art-and-aesthetic.md`, already locked):** all echo-creatures are Register A (small procedural sprites), **warm-amber translucent** (the ship's residue is always warm), with a faint glow trail. Door-fraction **0.06–0.14** (~7–16px). Bumping one drains a small breath of strength; floating avoids it.

---

## Part A — Design the echo-spider in the gallery

Add the echo-spider to `character-gallery.html` as a real, reviewable sprite, following the existing gallery patterns. Because echo-creatures have *behavior* (skitter, bob) that a static gallery cell can hint at via the `t` animation parameter, show the spider animated in its cell if practical.

Design notes:
- **Warm-amber translucent** — the echo-creature register. Not a solid black spider; a ghost-residue spider, glowing faintly warm, a little see-through. This softening is what keeps it from being a horror spider.
- **Small** — door-fraction 0.06–0.14. It's vermin-scale, ambient.
- **Bouncy, mischievous character** — the legs and body should have a springy, lively quality. A faint glow trail per the echo-creature canon.
- If the gallery cell can show both **a floor-skitter pose and a ceiling-dangle (on a thread) pose**, do both — that's the two staging types Julia needs to review. If only one fits the cell cleanly, show the dangling-on-thread pose (the more distinctive of the two) and note the floor variant in the report.
- Add a gallery data entry for it (id, the echo-creature section if one exists, `designed: true`, `drawFn`, scale, color-sig "warm-amber translucent / mischievous bob"). If the gallery has no echo-creature section yet, add the entry in the most sensible existing grouping and flag that an echo-creature section could be added later.

## Part B — Patch the echo-creature roster across canon

The per-chapter echo-creature assignments, confirmed from the chapter outlines this session, are:

| Chapter | Echo creature(s) | Source |
|---|---|---|
| Ch1 | **Echo-spiders** (floor + bobbing ceiling) | locked this session |
| Ch2 | Echo-mice (baseboards) | `ch02-tallinn-outline.md` |
| Ch3 | Echo-fish (luminous, fish-and-chips ghosts) + echo-deer (streets) | `ch03-southampton-outline.md` |
| Ch4 | Echo-cats (the alley; Pätu's family) | `ch04-turkiye-outline.md` |
| Ch5 | Echo-rats (stalled lower deck) | `ch05-south-africa-outline.md` |
| Ch6 | Echo-tarsiers (pygmy, staring) | `ch06-indonesia-outline.md` |
| Ch7 | Echo-mosquitoes (humid, swarm Pätu) | `ch07-brazil-outline.md` |
| Ch8 | Urban vermin (cockroaches, rats, bedbugs; + the comedy turkey) | `ch08-greenpoint-outline.md` |

Apply this roster to:
- **`08-character-reference-sheets.md`** § Echo-creatures — currently lists "Ch2: echo-mice" and is incomplete/partial. Replace with the full confirmed roster above. This is the canonical home for the list.
- **`character-gallery.html`** — if it carries an echo-creature list/section, update it to match. If it doesn't, no change beyond the Part A entry.

## Part C — Reconcile the dark-corridor doc

`dark-corridor.md` currently lists echo-spiders **and** echo-mice **and** echo-bats in the Ch1 dark corridor (an improvisation, since the outline assigned none). Correct it to **echo-spiders only**, with the two staging types (floor skitter + bobbing ceiling danglers). Resolve the doc's open question #6 (echo-vermin density) toward "sparse — the corridor is unattended, not infested," and note the bobbing-ceiling float-timing interaction.

---

## Definition of done

- [ ] The echo-spider renders in the gallery as a warm-amber translucent, bouncy/mischievous sprite (not a horror spider).
- [ ] At least the dangling-on-thread pose is shown; ideally the floor-skitter pose too.
- [ ] A gallery data entry exists for the echo-spider, `designed: true`.
- [ ] `08-character-reference-sheets.md` echo-creature roster reflects the full confirmed per-chapter list (Ch1–Ch8).
- [ ] `dark-corridor.md` corrected to echo-spiders-only, two staging types, sparse density, float-timing note.
- [ ] No `game/index.html` changes.

## Files to create or modify
- `character-gallery.html` — echo-spider draw function + data entry; echo-creature list update if present.
- `08-character-reference-sheets.md` — full echo-creature roster.
- `dark-corridor.md` — spiders-only reconciliation, density resolved, float-timing note.
- `06-roadmap-and-open-questions.md` — Sprint 41 Sprint History row; Decisions Log entry (Ch1 = echo-spiders; full roster confirmed from outlines; the stale "Ch2 = mice as the only listed" note is now part of a complete roster). Flag no Ch2 conflict — mice remain Ch2's.

## Out of scope
- **No game changes** — the in-game echo-spider + float-avoidance mechanic in the dark corridor is a later sprint (it pairs with the reachability/lighting work).
- **No other echo creatures designed** — only the Ch1 spider. The roster patch is documentation only for Ch2–Ch8; those creatures get designed when their chapters come up.
- **No float-mechanic implementation** — that's the game-port sprint.
- **No dark-corridor lighting work** — separate (reachability) sprint.

## Test checklist
- [ ] Open `character-gallery.html` — the echo-spider renders, warm-amber, translucent, bouncy; reads as mischievous, not scary.
- [ ] The dangling-on-thread pose is visible (and floor-skitter if included).
- [ ] `08-character-reference-sheets.md` lists all eight chapters' echo creatures correctly.
- [ ] `dark-corridor.md` says echo-spiders only, two staging types, sparse, with the bobbing-ceiling float-timing note.
- [ ] `git diff` shows only the gallery and the three docs — `game/index.html` untouched.
- [ ] Julia reviews the spider in the gallery and approves (or requests tweaks) before the game-port sprint.
