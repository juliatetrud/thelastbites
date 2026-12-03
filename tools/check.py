#!/usr/bin/env python3
"""Static checks on game/index.html (Sprint 54). Run from the repo root:

    python3 tools/check.py

Checks that need no run: the script parses; every element the script asks for by id is in the page;
no function is defined twice; no external address except the recipe links; new draw code names colour
tokens and never a raw colour; no debug switch; retired names and known slips do not appear, and the Chapter 3 family's old names appear in no tracked file; every
DRAFT_TEXT entry is used; every line of the Chapter 1 playscript is in the game word for word, or is listed in the
rewrite of 29 Nov 2026 (design-docs/script-rewrite.json); the cue sheet is in
step; the music engine passes tools/music-test.js; the test mode (game/dev.js) is reachable only behind ?dev.
The locks (tools/locks-driver.js, held to tools/locks.json): Julia's ruled behaviours have not changed. Each lock names
the ruling it protects, and may change only when Julia's request says to change that ruling.
Then it runs the headless walk (tools/walk.js), which also jumps to every beat of the test mode.
No dependencies. Python 3 and the Mac's built-in JavaScript shell."""
import os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
html = open(os.path.join(ROOT, 'game', 'index.html'), encoding='utf-8').read()
start = html.index('<script>') + 8
script = html[start:html.rindex('</script>')]
first_line = html[:start].count('\n') + 1
problems = []
def bad(msg): problems.append(msg)

# 1. syntax
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
    f.write(script); tmp = f.name
r = subprocess.run([JSC, '-e', "try { checkSyntax(%r); print('ok'); } catch (e) { print('SYNTAX: ' + e + ' at script line ' + e.line); }" % tmp], capture_output=True, text=True)
os.unlink(tmp)
if r.stdout.strip() != 'ok': bad(r.stdout.strip() or r.stderr.strip())

# 2. element ids
ids = set(re.findall(r'id="([^"]+)"', html))
for g in sorted(set(re.findall(r"getElementById\('([^']+)'\)", script))):
    if g not in ids: bad('The script asks for #%s, which the page does not have' % g)

# 3. functions defined twice
fn = re.findall(r'^(?:async\s+)?function\s*\*?\s*([\w$]+)', script, re.M)
for n in sorted({n for n in fn if fn.count(n) > 1}): bad('Function defined twice: ' + n)

# 4. external addresses
for u in sorted(set(re.findall(r'https?://[^\s\'")<]+', html))):
    if 'w3.org' in u or 'REPLACE-WITH-RECIPE-SITE-HOME' in u: continue
    bad('External address: ' + u)

# 5. raw colours in new draw code. Carried-over blocks are tagged with their source lines and skipped;
#    so are the two places tokens are defined.
lines = script.split('\n'); i = 0; skip_until = -1; in_tokens = False
while i < len(lines):
    ln = lines[i]
    m = re.match(r'\s*/\* ── (?:archive/game-v1/index\.html|art/galleries/character-gallery\.html):(\d+)(?:-(\d+))? ── \*/', ln)
    if m:
        a = int(m.group(1)); b = int(m.group(2) or a); i += (b - a + 1) + 1; continue
    if re.match(r'Object\.assign\(C, \{', ln): in_tokens = True
    if in_tokens:
        if ln.startswith('});'): in_tokens = False
        i += 1; continue
    code = re.sub(r'//.*$', '', ln)
    code = re.sub(r'/\*.*?\*/', '', code)
    if 'function ca(' not in ln and "v = 'rgba('" not in ln and re.search(r"'#[0-9a-fA-F]{3,8}'|rgba?\(", code):
        bad('Raw colour in new code, game/index.html:%d: %s' % (i + first_line, ln.strip()[:90]))
    i += 1

# 6. debug switches
for n, ln in enumerate(lines):
    if re.search(r'\?dev=|\?debug=|DEBUG_WARP|debugWarp|Shift\+Minus|KeyF\b', ln) and 'or by ?dev=1 URL flag' not in ln:   # KeyF: the slice's "F = fight" key, removed for good (Julia, 29 Nov 2026)
        bad('Debug switch, game/index.html:%d: %s' % (n + first_line, ln.strip()[:90]))

# 6b. the test mode (Sprint 58) is allowed, and only behind ?dev. The game may name DEV in exactly three lines: where it
#     reads the address, where it picks the save key, and where it fetches dev.js. Nothing else in the game may ask
#     whether the mode is on, and dev.js may start itself only when it is.
DEV_LINES = [r"^const DEV = typeof location !== 'undefined' && /\[\?&\]dev\\b/\.test\(location\.search \|\| ''\);",
             r"^const SAVE_KEY = DEV \? 'tlb-save-v3-dev' : 'tlb-save-v3', SET_KEY = 'tlb-settings-v3';",
             r"^  if \(DEV\) \{ const s = document\.createElement\('script'\); s\.src = 'dev\.js'; document\.body\.appendChild\(s\); \}$"]
dev_seen = [0, 0, 0]
for n, ln in enumerate(lines):
    code = re.sub(r'//.*$', '', ln)
    if not re.search(r'\bDEV\b|dev\.js|dev-beats|\bdev[A-Z]\w*\(', code): continue
    hit = [i for i, pat in enumerate(DEV_LINES) if re.search(pat, ln)]
    if hit: dev_seen[hit[0]] += 1
    else: bad('The test mode is named outside its three guarded lines, game/index.html:%d: %s' % (n + first_line, ln.strip()[:90]))
if dev_seen != [1, 1, 1]: bad('The test mode\'s three guarded lines are not each in the game exactly once (found %s)' % dev_seen)
dev_js = open(os.path.join(ROOT, 'game', 'dev.js'), encoding='utf-8').read()
if not dev_js.rstrip().endswith('if (DEV) devBoot();') or dev_js.count('devBoot()') != 2:   # its definition, and that one guarded call
    bad('game/dev.js must start itself in one place only, its last line: if (DEV) devBoot();')
for m in re.finditer(r'^(?!const |function |if \(DEV\) devBoot\(\);|/\*|   |  |\}|$).*$', dev_js, re.M):
    bad('game/dev.js runs something as it loads, outside the ?dev guard: ' + m.group(0)[:80])

# 7. retired names and known slips, in anything the player can read
for word, why in [(r'\bMarta\b', 'retired name'), (r'\bJan\b', 'retired name'), (r'\bTallinn\b', 'the port is Käsmu'),
                  (r'\btwelve years old\b|\bwas twelve\b|\bis twelve\b', 'Pip is 11'), (r'murdered', 'the cause of death is his heart')]:
    for n, ln in enumerate(lines):
        if re.search(word, ln) and not re.match(r'\s*(//|/\*|\*)', ln): bad('%s (%s), game/index.html:%d: %s' % (re.sub(r'\\b', '', word), why, n + first_line, ln.strip()[:80]))

# 7a. the Chapter 3 family's old names (Julia, 29 Nov 2026). The family is based on real people and must not be
#     identifiable, so the names it had before may not appear in any tracked file: the game, the docs, the galleries,
#     the tools, the archive. They are kept here as fingerprints, so that this file does not spell them either: the old
#     first name of the cook, the surname in both its spellings, the other adult's old first name, and a workplace.
import hashlib
RETIRED = ['333046d06ee49892', 'a48fdf8507eb98e7', 'aec6e9200847dcb0', 'bcc08a889a92032a', 'da30e45705f79aa7']
_fp = {}
def retired(word):
    w = word.lower()
    if w not in _fp: _fp[w] = hashlib.sha256(w.encode()).hexdigest()[:16] in RETIRED
    return _fp[w] or (len(w) > 3 and w.endswith('s') and retired(w[:-1]))
tracked = subprocess.run(['git', 'ls-files'], capture_output=True, text=True, cwd=ROOT).stdout.split('\n')
for rel in tracked:
    path = os.path.join(ROOT, rel)
    if not rel or not os.path.isfile(path): continue
    try: text = open(path, encoding='utf-8').read()
    except (UnicodeDecodeError, OSError): continue          # pictures and sound
    if not any(retired(w) for w in set(re.findall(r'[A-Z]?[a-z]+|[A-Z]+', text)) | set(re.findall(r'[A-Za-z]+', text))): continue
    for n, ln in enumerate(text.split('\n'), 1):
        if any(retired(w) for w in re.findall(r'[A-Z]?[a-z]+|[A-Z]+', ln) + re.findall(r'[A-Za-z]+', ln)):
            bad('A retired Chapter 3 name is in %s:%d. The family is not to be identifiable: use Sam, Kate, and no surname' % (rel, n))

# 7b. every audio cue point carries its // AUDIO: comment, and design-docs/AUDIO-CUES.md is up to date
r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'audio-cues.py'), '--check'], capture_output=True, text=True, cwd=ROOT)
if r.returncode != 0: bad((r.stderr or r.stdout).strip())

# 7c. the music engine, tried against players that behave like a browser's (a refused start, a piece that ends, a phone's hard cut)
r = subprocess.run([JSC, 'tools/music-test.js'], capture_output=True, text=True, cwd=ROOT)
if 'MUSIC OK' not in r.stdout: bad((r.stdout + r.stderr).strip()[:400] or 'tools/music-test.js printed nothing')

# 7d. the locks (2 Dec 2026, issue #166). Julia's ruled behaviours are written down in tools/locks.json: the music every
#     room, scene and fight asks for; the drone's five places; title.mp3 on the title and the polka from the hallway
#     wake; the radio in Pip's pocket; the final line; every line tagged RULED; the ruled facts; the fights' numbers.
#     tools/locks-driver.js holds the game to that file, and the walk below holds three more over a whole playthrough.
#     A broken lock names its ruling. A lock may change only when Julia's request says to change that ruling.
r = subprocess.run([JSC, 'tools/walk.js', '--', 'locks'], capture_output=True, text=True, cwd=ROOT)
locks_line = next((l for l in r.stdout.split('\n') if l.startswith('LOCKS OK')), '')
if not locks_line: bad((r.stdout + r.stderr).strip()[:900] or 'the locks (tools/locks-driver.js) printed nothing')

# 8. DRAFT_TEXT entries nothing uses
block = script[script.index('const DRAFT_TEXT = {'):script.index('/* @@DRAFT-TEXT@@')]
for key in re.findall(r'/\* (?:DRAFT|RULED) \*/ (\w+):', block):
    if not re.search(r'DRAFT_TEXT\.(?:\w+\.)?%s\b' % key, script) and not re.search(r'\b(?:D\d?|TV)\.%s\b' % key, script): bad('DRAFT_TEXT.%s is never used' % key)

# 9. Chapter 1 follows Julia's playscript line for line (design-docs/ch01-playscript-extracted.md)
PLAYSCRIPT_NOT_BUILT = {
    'Henrik stands quietly on the deck. He looks out at the water.',   # RULINGS C1: the chapter ends on the line before it
}
#    Julia unlocked the playscript for one full rewrite on 29 Nov 2026 (RULINGS R2). A playscript line may now differ from
#    the game only where design-docs/script-rewrite.json lists it as a line the rewrite changed. Anything else is a slip.
import json
REWRITTEN = [e['old'] for e in json.load(open(os.path.join(ROOT, 'design-docs', 'script-rewrite.json'), encoding='utf-8')) if e['ch'] == 1]
md = open(os.path.join(ROOT, 'design-docs', 'ch01-playscript-extracted.md'), encoding='utf-8').read()
for m in re.finditer(r'^- \*\*(.+?)\*\* (.*)$', md, re.M):
    text = m.group(2).strip()
    if text in PLAYSCRIPT_NOT_BUILT: continue
    text = text.replace('Tallinn', 'Käsmu')                           # RULINGS C1: the port is Käsmu
    if text not in script and not any(text in o for o in REWRITTEN):
        bad('Playscript line not in the game word for word, and not listed in the rewrite: ' + text[:90])

for p in problems: print('PROBLEM: ' + p)
print('check.py: %d static problem(s) in %d script lines' % (len(problems), len(lines)))
if locks_line: print(locks_line)

# 10. the headless walk. After its two runs it jumps to every beat of the test mode (game/dev-beats.js): each must load
#     without an error, in the right room. Its last lines are WALK OK and DEV OK.
r = subprocess.run([JSC, 'tools/walk.js'], capture_output=True, text=True, cwd=ROOT)
print(r.stdout.rstrip())
if r.stderr.strip(): print(r.stderr.strip()[:2000])
sys.exit(0 if not problems and locks_line and 'WALK OK' in r.stdout and 'DEV OK' in r.stdout else 1)
