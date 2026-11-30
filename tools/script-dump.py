#!/usr/bin/env python3
"""Every line a player can read, pulled out of game/index.html (or another copy of it).

    python3 tools/script-dump.py                         prints a count
    python3 tools/script-dump.py --md  <out.md> [game]   writes them as a document, by chapter and by scene or room
    python3 tools/script-dump.py --json <out.json> [game]

What counts: every value in DRAFT_TEXT; every string of two or more words in the game's own code outside it (scene
lines, things to look at, gate lines, hints); and the words in the page itself (the title, the gate, the menus).
What does not: error messages, ids, colours, and the code carried over verbatim from the old game and the galleries,
whose captions are no longer shown. Each line is given with where it is: its line in the file, and the DRAFT_TEXT key,
scene or room it belongs to. No dependencies. Python 3."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAG = re.compile(r'\s*/\* ── (?:archive/game-v1/index\.html|art/galleries/character-gallery\.html):(\d+)(?:-(\d+))? ── \*/')
STR = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
CODEY = re.compile(r"getElementById|classList|querySelector|addEventListener|createElement|fxTone|fxNoise|setMusic\(|playScene\(|goRoom\(|fightSet\(|\.test\(|\.exec\(|indexOf\(|style\.|cssText|className|console\.|new Error|localStorage|typeof |=== '|!== '")

def dump(path):
    html = open(path, encoding='utf-8').read()
    a = html.index('<script>') + 8; b = html.rindex('</script>')
    first = html[:a].count('\n') + 1
    lines = html[a:b].split('\n')
    clean = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), html[a:b], flags=re.S).split('\n')   # the same lines with block comments blanked: an apostrophe in a comment is not a string
    out = []
    # the page itself
    for m in re.finditer(r'>([^<>{}\n]*[A-Za-z][^<>{}\n]*)<', html[html.index('<body'):a]):
        t = m.group(1).strip()
        if len(t) > 1: out.append({'ch': 0, 'where': 'the page', 'line': html[:html.index('<body') + m.start()].count('\n') + 1, 'text': t})
    carried = set(); i = 0
    while i < len(lines):
        m = TAG.match(lines[i])
        if m:
            n = int(m.group(2) or m.group(1)) - int(m.group(1)) + 1
            carried.update(range(i + 1, i + 1 + n)); i += n + 1; continue
        i += 1
    in_draft = False; sub = ''; ch = 0; where = 'the engine'; depth = 0
    for n, ln in enumerate(lines):
        if ln.startswith('const DRAFT_TEXT = {'): in_draft = True; ch = 0; where = 'DRAFT_TEXT'; continue
        if in_draft and '@@DRAFT-TEXT@@' in ln: in_draft = False; ch = 0; where = 'the engine'; continue
        m = re.match(r'const D(\d) = DRAFT_TEXT\.ch\d', ln)
        if m and int(m.group(1)) >= 1: ch = int(m.group(1))
        if ln.startswith('   THE SHIP BETWEEN PORTS'): ch = 9
        if n in carried: continue
        if in_draft:
            m = re.match(r'  (\w+): \{', ln)
            if m: sub = m.group(1); ch = int(sub[2]) if re.match(r'ch\d$', sub) else (9 if sub == 'ship' else 0)
            elif ln.startswith('  },'): sub = ''; ch = 0
            k = re.match(r'\s*/\* (?:DRAFT|RULED) \*/ (\w+):', ln)
            if k: where = 'DRAFT_TEXT.' + (sub + '.' if sub else '') + k.group(1)
        else:
            m = re.match(r"\s*scene\('([\w-]+)'", ln) or re.match(r"\s*scene\('s' \+ n \+ '(_\w+)'", ln)
            if m: where = 'scene ' + m.group(1)
            m = re.search(r"^\s*id: '(\w+)', ch: \d", ln)
            if m: where = 'room ' + m.group(1)
            m = re.match(r"(?:fight|stage)\(\{\s*(?:id: '(\w+)')?", ln)
            if m and ln.startswith(('fight({', 'stage({')): where = ln[:5] + ' ' + (m.group(1) or '')
            m = re.search(r"^\s*id: '(\w+)', ch: \d, phases", ln)
            if m: where = 'fight ' + m.group(1)
            m = re.match(r'const (\w+_TALK|SH_\w+|PC_RIDDLES|K_TALK|CREDITS\w*) = ', ln)
            if m: where = m.group(1)
            m = re.match(r'(?:async\s+)?function\*?\s+([\w$]+)', ln)
            if m and ch == 0: where = 'function ' + m.group(1)
        code = re.sub(r'\s//.*$', '', clean[n])
        if not in_draft and ('throw new Error' in code or 'console.' in code): continue
        for m in STR.finditer(code):
            t = (m.group(1) if m.group(1) is not None else m.group(2))
            t = t.replace("\\'", "'").replace('\\"', '"')
            if in_draft:
                if not t.strip(): continue
            else:
                if len(t.split()) < 2 or not re.search(r'[A-Za-zÀ-ÿ]{2,}', t): continue
                if re.match(r'^[\w\-.#:\[\] >=()%,]*$', t) and not re.search(r'[a-z] [a-z]', t): continue
                pre = code[max(0, m.start() - 40):m.start()]
                if CODEY.search(pre) or re.search(r"(font|fillStyle|strokeStyle|textAlign|cssText|transform)\s*=\s*$", pre): continue
                if re.match(r'^(rgba?\(|\d|[a-z-]+: )', t) or 'px ' in t or t.startswith(('<', 'scale(')): continue
            out.append({'ch': ch, 'where': where, 'line': n + first, 'text': t})
    return out

NAMES = ['Menus, hints and everything outside the chapters', 'Chapter 1: Bergen', 'Chapter 2: Käsmu', 'Chapter 3: Southampton', 'Chapter 4: Istanbul', 'Chapter 5: Saldanha Bay',
         'Chapter 6: Kolonodale', 'Chapter 7: Alter do Chão', 'Chapter 8: Greenpoint', 'The ship between ports']

def markdown(entries, title, note):
    doc = ['# ' + title, '', note, '', 'Each line is given with its line number in the file and where it belongs. `*` at the start of a line means it is a thought of Pip\'s, shown in italics. `NAME| ` means that person speaks it.', '']
    for ch in range(10):
        mine = [e for e in entries if e['ch'] == ch]
        if not mine: continue
        doc += ['## ' + NAMES[ch], '', '%d lines.' % len(mine), '']
        last = None
        for e in mine:
            if e['where'] != last: last = e['where']; doc += ['', '### ' + last, '']
            doc.append('- `%d` %s' % (e['line'], e['text']))
        doc.append('')
    return '\n'.join(doc) + '\n'

if __name__ == '__main__':
    args = sys.argv[1:]
    game = os.path.join(ROOT, 'game', 'index.html')
    if len(args) >= 3: game = args[2]
    entries = dump(game)
    if args[:1] == ['--json']: json.dump(entries, open(args[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    elif args[:1] == ['--md']:
        open(args[1], 'w', encoding='utf-8').write(markdown(entries, 'The script, as it stood', 'Every line a player can read, pulled out of the game by `tools/script-dump.py`.'))
    words = sum(len(e['text'].split()) for e in entries)
    print('script-dump: %d lines, %d words' % (len(entries), words) + ''.join(' · %s %d' % (NAMES[c].split(':')[0].replace('Menus, hints and everything outside the chapters', 'outside').replace('The ship between ports', 'ship'), sum(1 for e in entries if e['ch'] == c)) for c in range(10)))
