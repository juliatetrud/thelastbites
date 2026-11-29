#!/usr/bin/env python3
"""Static checks on game/index.html (Sprint 54). Run from the repo root:

    python3 tools/check.py

Checks that need no run: the script parses; every element the script asks for by id is in the page;
no function is defined twice; no external address except the recipe links; new draw code names colour
tokens and never a raw colour; no debug switch; retired names and known slips do not appear; every
DRAFT_TEXT entry is used; every line of the Chapter 1 playscript is in the game word for word; the cue sheet is in
step; the music engine passes tools/music-test.js.
Then it runs the headless walk (tools/walk.js).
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

# 7. retired names and known slips, in anything the player can read
for word, why in [(r'\bMarta\b', 'retired name'), (r'\bJan\b', 'retired name'), (r'Dundee', 'the Chapter 3 family is Duncan (Julia, 29 Nov 2026)'), (r'\bTallinn\b', 'the port is Käsmu'),
                  (r'\btwelve years old\b|\bwas twelve\b|\bis twelve\b', 'Pip is 11'), (r'murdered', 'the cause of death is his heart')]:
    for n, ln in enumerate(lines):
        if re.search(word, ln) and not re.match(r'\s*(//|/\*|\*)', ln): bad('%s (%s), game/index.html:%d: %s' % (re.sub(r'\\b', '', word), why, n + first_line, ln.strip()[:80]))

# 7b. every audio cue point carries its // AUDIO: comment, and design-docs/AUDIO-CUES.md is up to date
r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'audio-cues.py'), '--check'], capture_output=True, text=True, cwd=ROOT)
if r.returncode != 0: bad((r.stderr or r.stdout).strip())

# 7c. the music engine, tried against players that behave like a browser's (a refused start, a piece that ends, a phone's hard cut)
r = subprocess.run([JSC, 'tools/music-test.js'], capture_output=True, text=True, cwd=ROOT)
if 'MUSIC OK' not in r.stdout: bad((r.stdout + r.stderr).strip()[:400] or 'tools/music-test.js printed nothing')

# 8. DRAFT_TEXT entries nothing uses
block = script[script.index('const DRAFT_TEXT = {'):script.index('/* @@DRAFT-TEXT@@')]
for key in re.findall(r'/\* (?:DRAFT|RULED) \*/ (\w+):', block):
    if not re.search(r'DRAFT_TEXT\.(?:\w+\.)?%s\b' % key, script) and not re.search(r'\b(?:D\d?|TV)\.%s\b' % key, script): bad('DRAFT_TEXT.%s is never used' % key)

# 9. Chapter 1 follows Julia's playscript line for line (design-docs/ch01-playscript-extracted.md)
PLAYSCRIPT_NOT_BUILT = {
    'Henrik stands quietly on the deck. He looks out at the water.',   # RULINGS C1: the chapter ends on the line before it
}
md = open(os.path.join(ROOT, 'design-docs', 'ch01-playscript-extracted.md'), encoding='utf-8').read()
for m in re.finditer(r'^- \*\*(.+?)\*\* (.*)$', md, re.M):
    text = m.group(2).strip()
    if text in PLAYSCRIPT_NOT_BUILT: continue
    if text.replace('Tallinn', 'Käsmu') not in script:                # RULINGS C1: the port is Käsmu
        bad('Playscript line not in the game word for word: ' + text[:90])

for p in problems: print('PROBLEM: ' + p)
print('check.py: %d static problem(s) in %d script lines' % (len(problems), len(lines)))

# 10. the headless walk
r = subprocess.run([JSC, 'tools/walk.js'], capture_output=True, text=True, cwd=ROOT)
print(r.stdout.rstrip())
if r.stderr.strip(): print(r.stderr.strip()[:2000])
sys.exit(0 if not problems and 'WALK OK' in r.stdout else 1)
