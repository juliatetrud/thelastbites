# Standing rules for Claude Code on this project

## The game as it is now (read this first; written 29 Nov 2026)

- **The game is `game/index.html`**, one hand-edited file: the Sprint 54 rebuild of 28 Nov 2026 (issue #148), title → eight chapters → credits. The game before the rebuild is `archive/game-v1/index.html`. Never edit the archive and never link to it. (One exception, at Julia's word on 29 Nov 2026: the Chapter 3 family was renamed there too.)
- **Source of truth, in this order:** `design-docs/sprint-54-full-rebuild.md` with its two addenda (how Pip fights; Julia's rulings of 29 Nov 2026) → `design-docs/RULINGS.md` (what is still open, what Julia has ruled) → `game/REBUILD-PROGRESS.md` (what was built, engine notes, how to check). `README.md` at the repo root is the short version.
- **Docs that open with a SUPERSEDED or PARTLY SUPERSEDED banner describe the old no-combat game.** Do not build from them. If one of them contradicts the spec, the spec wins.
- **What the game is:** every chapter has one real-time creature fight, with a retry in under two seconds and a Gentle mode. Pip's one power is possession: objects in Chapters 1–4, then creatures, sealed with the chant, in Chapters 5–7. He never hurts anything directly. Chapter 8 is the Shadow: Pip answers it with the meals' memories and it comes back into him. Pip takes the last bite. The last line is locked: "Mmmm. That was a perfect last bite." An epilogue follows it (Julia's ruling).
- **The creatures and how each fight ends** are in the table in `README.md` (spider, Haldjas, Black Shuck, Karakoncolos, Mamlambo, Pocong, Boitatá, the Shadow). Keep that table, the spec and the game in step.
- **Names:** the Chapter 3 family is based on real people and must not be identifiable: the cook is **Sam**, the other adult is **Kate**, there is no surname and no dedication, and the children's names are in `RULINGS.md`. The names they had before must not be written anywhere, in files, commits or issues; `tools/check.py` fails if one comes back. The grandparents are **Babcia** and **Dziadek** only; their first names (Marta, Jan) are retired and must not appear in the game or the docs. Pip is 11. The Chapter 2 port is Käsmu.
- **All game text goes through the skill `last-bites-voice`** (`.claude/skills/last-bites-voice/SKILL.md`): load it before writing or editing any line a player reads.
- **New text in the game** goes in `DRAFT_TEXT`, tagged `DRAFT`, and gets a row in `RULINGS.md`. Chapter 1's dialogue followed `design-docs/ch01-playscript.docx` word for word until 29 Nov 2026, when Julia unlocked it for one full rewrite; the rewritten lines are DRAFT until she reviews them, the playscript itself is unchanged, and `tools/check.py` lets a playscript line differ only where `design-docs/script-rewrite.json` lists it.
- **Before any commit that touches the game:** `python3 tools/check.py` from the repo root. It must end with `WALK OK`. It needs nothing installed.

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
