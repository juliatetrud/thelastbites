#!/usr/bin/env python3
"""Write game/dev-beats.js: the beats of the test mode (game/index.html?dev), from the walk bot's own route.

    python3 tools/dev-beats.py

It runs the headless walk once, in Normal mode, in its record mode. The walk plays the game from the title to the
credits and keeps, for each beat, what its own saved game held there. Nothing in the file is written by hand, so run
this again whenever the game's rooms, scenes or fights change: tools/check.py says when the file is out of date.
No dependencies. Python 3 and the Mac's built-in JavaScript shell."""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
r = subprocess.run([JSC, 'tools/walk.js', '--', 'record'], capture_output=True, text=True, cwd=ROOT)
line = next((l for l in r.stdout.split('\n') if l.startswith('DEV-BEATS:')), None)
if not line:
    sys.exit('dev-beats: the walk did not finish, so no beats were written.\n' + (r.stdout + r.stderr).strip()[-1500:])
beats = json.loads(line[len('DEV-BEATS:'):])
out = ['/* The beats of the test mode (game/index.html?dev). Written by tools/dev-beats.py from the walk bot\'s own route.',
       '   Do not edit: run the tool again. One beat per line: k kind, id, ch chapter, room; d what changed in the saved game',
       '   since the beat before; x where Pip stood; of and sub: the scene a beat is inside, and how far into it. */',
       'var DEV_BEATS = [']
out += [json.dumps(b, ensure_ascii=False, separators=(',', ':')) + ',' for b in beats]
out.append('];')
with open(os.path.join(ROOT, 'game', 'dev-beats.js'), 'w', encoding='utf-8') as f:
    f.write('\n'.join(out) + '\n')
kinds = {}
for b in beats: kinds[b['k']] = kinds.get(b['k'], 0) + 1
print('dev-beats: %d beats written to game/dev-beats.js (%s)' % (len(beats), ', '.join('%d %s' % (n, k) for k, n in kinds.items())))
