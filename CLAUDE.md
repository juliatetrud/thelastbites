# Standing rules for Claude Code on this project

## Order of authority (Julia, 2 Dec 2026)

When sources disagree, the higher one wins:

1. Julia's current instruction.
2. Julia's rulings: the Ruled table in `design-docs/RULINGS.md` and the Decisions Log in `design-docs/06-roadmap-and-open-questions.md`. The newest wins.
3. Behaviour Julia has fixed or approved in the game (see the locks below).
4. Julia's Chapter 1 playscript.
5. The Guide and every other design doc. These are background. When they disagree with anything above, the Guide is out of date: fix the Guide, never the game.

Before any change that touches something Julia has ruled on, check the rulings first. Never undo a ruled behaviour without her saying so in that request.

### The locks

`python3 tools/check.py` fails if a ruled behaviour changes. The locks are written down in one file, `tools/locks.json`, and each names the ruling it protects. **A lock may change only when Julia's request says to change that ruling.** Then the game and `tools/locks.json` change in the same commit, and the commit names the ruling. A new line tagged `RULED` gets a lock in the same commit.

- **Music:** every room, scene, fight and memory asks for the slot in the approved table (D16, D25; issues #151, #152). A new room needs a row before the check will pass.
- **The drone** plays in five places only: the dark corridor, the landing under it, the hold, its storage room, and Pip's kitchen before the Shadow (R18).
- **`title.mp3` on the title; the polka from the hallway wake** (D25).
- **The radio** is in Pip's pocket before he can leave his grandparents' cabin, **chosen by the player** (↑ at Dziadek's coat, never by itself); it is used from the pocket at the cart, and has its line in the notebook (R19 as changed by R25; Sprint 55, issue #150).
- **The final line** is exact, is said once, and is the last thing Pip says.
- **The epilogue** comes after it, in 2B, and ends on Babcia's "Filipek." (C8.16, R8, R13).
- **Every line tagged `RULED`** is word for word (R7, R16, R17, R22, R23, C8.7), and the ruled facts hold (R4, R5, R12).
- **His eyes on a thing he is inside** are in proportion to the thing: never wider than it, never smaller than one pixel each with a one-pixel gap. The creatures keep their sizes and the pale rim (R28, which changed R27).
- **The tiptoe** past the echo-creatures below decks and the capuchin, the tarsiers included (R26, R29).
- **The fights' numbers** (D20), and **the grandparents' walk stays off** until Julia approves it (issue #164).
- **Names:** the Chapter 3 names guard, and the grandparents' retired first names (C3.1, C8.7).

A check the walk bot passes is not proof that a player gets the same thing: the bot looks at everything in every room. The radio lock plays by keys and first walks straight past the coat for that reason: he must be stopped at the door and at the wall.

## The game as it is now (read this first; written 29 Nov 2026)

- **The game is `game/index.html`**, one hand-edited file: the Sprint 54 rebuild of 28 Nov 2026 (issue #148), title → eight chapters → credits. The game before the rebuild is `archive/game-v1/index.html`. Never edit the archive and never link to it. (One exception, at Julia's word on 29 Nov 2026: the Chapter 3 family was renamed there too.)
- **Where things are written down, under the order of authority above:** `design-docs/RULINGS.md` (what Julia has ruled, and what is still open) and the Decisions Log in `design-docs/06-roadmap-and-open-questions.md` → `design-docs/sprint-54-full-rebuild.md` with its two addenda (the rebuild's spec; where a later ruling differs, the ruling wins) → `game/REBUILD-PROGRESS.md` (what was built, engine notes, how to check). `design-docs/01-guide.md` is the Guide: background only. `README.md` at the repo root is the short version.
- **Docs that open with a SUPERSEDED or PARTLY SUPERSEDED banner describe the old no-combat game.** Do not build from them. If one of them contradicts a ruling or the spec, it is the doc that is out of date.
- **What the game is:** every chapter has one real-time creature fight, with a retry in under two seconds and a Gentle mode. Pip's one power is possession: objects in Chapters 1–4, then creatures, sealed with the chant, in Chapters 5–7. He never hurts anything directly. Chapter 8 is the Shadow: Pip answers it with the meals' memories and it comes back into him. Pip takes the last bite. The last line is locked: "Mmmm. That was a perfect last bite." An epilogue follows it (Julia's ruling).
- **The creatures and how each fight ends** are in the table in `README.md` (spider, Haldjas, Black Shuck, Karakoncolos, Mamlambo, Pocong, Boitatá, the Shadow). Keep that table, the spec and the game in step.
- **Names:** the Chapter 3 family is based on real people and must not be identifiable: the cook is **Sam**, the other adult is **Kate**, there is no surname and no dedication, and the children's names are in `RULINGS.md`. The names they had before must not be written anywhere, in files, commits or issues; `tools/check.py` fails if one comes back. The grandparents are **Babcia** and **Dziadek** only; their first names (Marta, Jan) are retired and must not appear in the game or the docs. Pip is 11. The Chapter 2 port is Käsmu.
- **All game text goes through the skill `last-bites-voice`** (`.claude/skills/last-bites-voice/SKILL.md`): load it before writing or editing any line a player reads.
- **New text in the game** goes in `DRAFT_TEXT`, tagged `DRAFT`, and gets a row in `RULINGS.md`. Chapter 1's dialogue followed `design-docs/ch01-playscript.docx` word for word until 29 Nov 2026, when Julia unlocked it for one full rewrite; the rewritten lines are DRAFT until she reviews them, the playscript itself is unchanged, and `tools/check.py` lets a playscript line differ only where `design-docs/script-rewrite.json` lists it.
- **Before any commit that touches the game:** `python3 tools/check.py` from the repo root. It must print `LOCKS OK` and end with `WALK OK` and `DEV OK`. It needs nothing installed.

## Do not install packages

Do NOT install npm packages, pip packages, brew packages, gem packages, or any other third-party software, ever. This includes:

- `npm install`, `npx --yes <anything>`, `yarn add`
- `pip install`, `pip3 install`
- `brew install`
- Playwright, Puppeteer, Selenium, headless browser tools
- Any global CLI tool not already on the system

If a task seems to require installing something, **stop and tell Julia**. She'll decide whether to install it manually after reviewing what it is.

Reason: supply-chain attacks via malicious npm/pip packages are a real and growing risk. The protection is not installing anything the human hasn't vetted.

**As of mid-2026 this risk is acute, not hypothetical.** Multiple widely-used npm and pip packages have been found compromised. Assume any package not already vetted and on the system is potentially corrupted. The standing answer to "should I install X?" is **no** — stop and ask Julia. This applies to documentation tasks and code tasks alike; there is no task on this project that justifies installing an unvetted package.

## No downloads, no fetches, no external resources

Claude Code does not run `npm install`, `pip install`, `gh extension install`, `curl`, `wget`, `git clone` of anything outside the current repo, or any command that pulls bytes from a third-party source. The repo is the entire scope of work. If a task seems to require an external dependency, stop and flag — do not fetch it. `git push` and `git pull` against the project's own remote are fine. `gh issue create` / `gh issue list` against the project's own repo are fine. Anything else that touches the network requires Julia's explicit go-ahead.

## Use only what's already on the system

The system has: `git`, `python3`, `gh`, `open`, standard Unix tools. Use these.

**Node is not on this Mac** (checked 27 Nov 2026; this line used to list it). Do not install it. For JavaScript checks use the Mac's built-in shell, `jsc`, which `tools/check.py` already does; its path is in `game/REBUILD-PROGRESS.md`. `build.js` at the repo root needs Node and belongs to the old game: do not run it.

If you need to verify something in the browser, ask Julia to open the page and report what she sees. Do NOT automate browser inspection.

## Track all work in GitHub issues

Every sprint, fix, bug, and surfaced open question gets a GitHub issue in this repo (`juliatetrud/thelastbites`) via `gh`. This is a standing rule — it applies to every sprint whether or not the sprint spec restates it.

Conventions:
- **One parent issue per sprint**, opened at sprint start, labeled `sprint` plus the relevant chapter label (e.g. `chapter-1`). The body links the stage commits as they land.
- **Bugs** found during verification: `bug` label, referencing the sprint that surfaced them.
- **Open questions / deferrals**: `open-question` or `flagged-followup` label, with the sprint scope that will resolve them where known.
- **Design-doc work**: `design-doc` + `documentation` labels.
- Close issues with the commit SHA that resolves them.
- File issues against `juliatetrud/thelastbites` only — never any other repo.
- Create labels with `gh label create` if they don't yet exist.

## When the spec is ambiguous, ask

Don't guess at intent. Don't silently rewrite stale references. Flag and ask.

## Test checklist verification means in-browser

"All checklist items pass" requires Julia to actually open the page in a real browser and confirm. Static code reading is not sufficient. When you report a sprint complete, say "the code implements all checklist items; Julia needs to verify in browser before merging."

## Stop and wait

After every sprint, every fix, every report-back: stop and wait for explicit direction. Do not chain into the next task.

## Tone of the game

The Last Bites is spooky, humorous, and warm. See `design-docs/03-art-and-aesthetic.md` Aesthetic Rule 11 for the two guardrails.
