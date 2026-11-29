#!/usr/bin/env python3
"""Carry code verbatim from the old game and the art galleries into game/index.html.

The new game is one hand-edited file. This tool only saves retyping: it copies named functions or line
ranges out of their sources, tags each block with where it came from, and drops the result into the game
at a marker line. Nothing is rewritten on the way.

    python3 tools/port.py fill   <template> <out>            expand every marker in <template> into <out>
    python3 tools/port.py insert <game> <MARKER> <part>      expand <part>, insert it above the @@MARKER@@ line

Markers, each alone on its line:
    @@ARCHIVE-CSS a-b@@  @@ARCHIVE-HTML a-b@@  @@ARCHIVE-LINES a-b@@   lines a..b of archive/game-v1/index.html
    @@ARCHIVE name name ...@@       those top-level functions / consts from the old game, in source order
    @@GALLERY name name ...@@       those draw functions from the character gallery, plus the gallery helpers
                                    they call that the game does not have yet
No dependencies. Python 3."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chunks as CH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE = os.path.join(ROOT, 'archive', 'game-v1', 'index.html')
GALLERY = os.path.join(ROOT, 'art', 'galleries', 'character-gallery.html')
_cache = {}

def source(path):
    if path not in _cache:
        CH.use(path)
        cs, decl = CH.build()
        _cache[path] = (list(CH.LINES), cs, decl)
    return _cache[path]

def defined(text):
    """Top-level names already declared in a piece of script."""
    return set(re.findall(r'^(?:async\s+)?function\s*\*?\s*([\w$]+)', text, re.M)) | \
           set(re.findall(r'^(?:const|let|var)\s+([\w$]+)', text, re.M))

def named(path, label, names, have, closure):
    lines, cs, decl = source(path)
    missing = [n for n in names if n not in decl]
    if missing: sys.exit('port.py: not found in %s: %s' % (label, ', '.join(missing)))
    want = set(names)
    if closure:
        todo = list(names)
        while todo:
            for d in cs[decl[todo.pop()]]['deps']:
                if d not in want and d not in have: want.add(d); todo.append(d)
    out = []
    for i in sorted({decl[n] for n in want}):
        c = cs[i]; a, b = c['start'] + 1, c['end'] + 1
        clash = [n for n in c['names'] if n in have]
        if clash: sys.exit('port.py: %s already exists in the game, refusing to add it again from %s' % (', '.join(clash), label))
        have.update(c['names'])
        out.append('/* ── %s:%d%s ── */' % (label, a, '-%d' % b if b != a else ''))
        out += lines[a - 1:b]; out.append('')
    return out

def expand(text, have):
    out = []
    for ln in text.split('\n'):
        m = re.match(r'\s*@@ARCHIVE-(CSS|HTML|LINES) (\d+)-(\d+)@@\s*$', ln)
        if m:
            kind, a, b = m.group(1), int(m.group(2)), int(m.group(3))
            body = source(ARCHIVE)[0][a - 1:b]
            if kind == 'CSS': out.append('  /* ── archive/game-v1/index.html:%d-%d ── */' % (a, b))
            if kind == 'HTML': out.append('%s<!-- archive/game-v1/index.html:%d-%d -->' % (re.match(r'\s*', body[0]).group(0), a, b))
            if kind == 'LINES': out.append('%s/* ── archive/game-v1/index.html:%d-%d ── */' % (re.match(r'\s*', body[0]).group(0), a, b))
            out += body; continue
        m = re.match(r'\s*@@(ARCHIVE|GALLERY) ([\w$ ]+)@@\s*$', ln)
        if m:
            names = m.group(2).split()
            if m.group(1) == 'ARCHIVE': out += named(ARCHIVE, 'archive/game-v1/index.html', names, have, False)
            else: out += named(GALLERY, 'art/galleries/character-gallery.html', names, have, True)
            continue
        out.append(ln)
    return '\n'.join(out)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'fill' and len(sys.argv) == 4:
        tpl = open(sys.argv[2], encoding='utf-8').read()
        open(sys.argv[3], 'w', encoding='utf-8').write(expand(tpl, defined(tpl)))
        print('port.py: wrote', sys.argv[3])
    elif cmd == 'insert' and len(sys.argv) == 5:
        game = open(sys.argv[2], encoding='utf-8').read()
        tag = '@@%s@@' % sys.argv[3]
        hits = [i for i, l in enumerate(game.split('\n')) if tag in l]
        if len(hits) != 1: sys.exit('port.py: marker %s must appear on exactly one line (found %d)' % (tag, len(hits)))
        part = expand(open(sys.argv[4], encoding='utf-8').read(), defined(game))
        gl = game.split('\n')
        gl[hits[0]:hits[0]] = part.rstrip('\n').split('\n')
        open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(gl))
        print('port.py: inserted %d lines above %s' % (part.count('\n') + 1, tag))
    else:
        sys.exit(__doc__)
