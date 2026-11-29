#!/usr/bin/env python3
"""What would carrying these names over from the old game drag in?

    python3 tools/closure.py drawHenrik drawPatuAt ...        (run from the repo root)

For each named top-level function or const in archive/game-v1/index.html, lists the chunks it needs that
game/index.html does not have yet, with their line ranges and a total. Use it before writing an
@@ARCHIVE ...@@ marker for tools/port.py, to see how much comes along. Reads only; changes nothing.
No dependencies. Python 3. (Kept from the Sprint 54 build's temp folder, unchanged below this line.)"""
import sys, os, re
sys.path.insert(0, 'tools')
import port as P
game = open('game/index.html', encoding='utf-8').read()
have = P.defined(game)
lines, cs, decl = P.source(P.ARCHIVE)
want = [n for n in sys.argv[1:]]
seen = set(); todo = list(want); order = []
while todo:
    n = todo.pop()
    if n in seen or n in have: continue
    if n not in decl: print('NOT IN ARCHIVE:', n); continue
    seen.add(n)
    for d in cs[decl[n]]['deps']:
        if d not in seen and d not in have: todo.append(d)
idx = sorted({decl[n] for n in seen})
tot = 0
for i in idx:
    c = cs[i]; tot += c['end'] - c['start'] + 1
    print('%6d-%-6d %4d  %s' % (c['start'] + 1, c['end'] + 1, c['end'] - c['start'] + 1, ' '.join(c['names'])))
print('TOTAL', tot, 'lines;', len(idx), 'chunks')
print('NAMES:', ' '.join(n for i in idx for n in cs[i]['names']))
