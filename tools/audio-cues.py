#!/usr/bin/env python3
"""Keep design-docs/AUDIO-CUES.md and the `// AUDIO:` comments in game/index.html in step.

    python3 tools/audio-cues.py           mark every cue point in the game with its `// AUDIO: ID` comment,
                                          and rewrite the generated tables in the cue sheet
    python3 tools/audio-cues.py --check   change nothing; fail if a cue point has no comment, or the sheet is stale

The Music section at the top of the sheet is rebuilt from the game's one music table (`const MUSIC`): each slot,
where it plays, its file, whether that file is a stand-in, and every place in the code that asks for it.

A cue point is: a line that sets the music (`setMusic(...)`, a room's or a fight's `music:`), a line that plays a
sound effect (a call to an `sfx…()` function or to one of the old game's `play…Sfx()` functions, or a bare
`fxTone` / `fxNoise`), and the definition of each sound. IDs come from the code, so they do not move when lines do:
`M-…` for music, `S-…` for sounds. The hand-written parts of the sheet (how music moves, the flags) are left alone;
only the text between the two GENERATED markers is rewritten. Carried-over blocks are never edited: their cue
comment goes on its own line above the block's source tag. No dependencies. Python 3."""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'game', 'index.html')
SHEET = os.path.join(ROOT, 'design-docs', 'AUDIO-CUES.md')
TAG = re.compile(r'\s*/\* ── (?:archive/game-v1/index\.html|art/galleries/character-gallery\.html):(\d+)(?:-(\d+))? ── \*/')
FILES = {'none': 'silence'}                                # slot -> words for a table cell; filled from the game's MUSIC table
# What each slot is for (Julia's map of 29 Nov 2026) and its style note: for the main theme, how it should feel; for a slot still waiting for its own track, what that track wants to be.
SLOTS = {
    'title':    ('The title screen', ''),
    'main':     ('The main theme, Julia\'s "Stowaway Polka". From the hallway wake on: ship rooms between chapters', 'Playful'),
    'chefs':    ('Galley cooking, and every meal', ''),
    'fightA':   ('The fights of the odd chapters: 1, 3, 5 and 7', ''),
    'fightB':   ('The fights of the even chapters: 2, 4 and 6', ''),
    'memory':   ('Every memory place, and the memory inside each meal', 'Slow waltz, music box or solo accordion, the polka melody softened'),
    'shadow':   ('The Shadow fight in Chapter 8', 'The main theme in a minor key, fractured, coming back together'),
    'ending':   ('The last bite through the epilogue. Plays once, no loop', 'The main theme warm and complete; it ends'),
    'seal':     ('The chant and the seal in Chapters 5 to 7. A sting of 5 to 8 seconds', 'Low voices or bowed glass rising to a soft cork'),
    'resolved': ('Just after each creature leaves. About 3 seconds, then the room\'s own music', 'Relief, not triumph'),
    'ashore':   ('Port exploration: every room ashore', 'One loop, with a lead instrument that can be swapped per country'),
    'dark':     ('Five places only (Julia, 2 Dec 2026): the dark corridor, the landing under it, the hold, its storage room, and Pip’s kitchen before the Shadow', ''),
    'intro':    ('The departure cold open: no music, only the horn, the water and the engines', ''),
}
OLD_SFX = {'playCollectSfx': 'S-collect', '_playCelebratoryHorn': 'S-horn', 'playEatSfx': 'S-eat', 'playInspectSfx': 'S-inspect',
           'startMoveSfx': 'S-move-start', 'stopMoveSfx': 'S-move-stop', 'playPhaseSfx': 'S-phase'}
OLD_WHAT = {'S-collect': 'two rising sine notes (the old game\'s pick-up chime)', 'S-horn': 'a short brassy fanfare, three notes',
            'S-eat': 'a soft low "mm" swallow', 'S-inspect': 'one small falling sine blip',
            'S-move-start': 'filtered noise, faded in: the whisper of Pip moving', 'S-move-stop': 'the whisper faded out over 0.22 s',
            'S-phase': 'a falling sine, 600 to 160 Hz (the old game\'s walk-through-a-wall sound)'}
WHAT = {'S-shiphorn': 'the ship\'s horn: two blasts of about 4 s, 0.9 s apart. Each is three sawtooth reeds (62 Hz, one 10 cents sharp, one a major third above) through a lowpass that opens from 170 to 560 Hz; band-passed noise for the breath; a scoop up into the pitch; three feedback delays (0.53, 0.89 and 1.37 s) for the echo off the fjord walls',
        'S-departure': 'under the horn: noise through a 140 Hz lowpass, throbbing at 1.7 Hz (the engines), and noise around 800 Hz that comes and goes (water)',
        'S-stronger': 'three rising triangle notes (520, 660, 880 Hz), half a second after a snack is eaten: the meter has grown',
        'S-wind': 'a short rising sine, 260 to 520 Hz: the wind-up of any special move',
        'S-slip': 'a rush of high noise with a rising sine under it: Pip darts through',
        'S-charge': 'a triangle tone climbing two octaves, then a tick of bright noise: the held trick takes',
        'S-held': 'four quick, high triangle notes, each higher than the last, like ice forming: a creature is caught and held',
        'S-push': 'a burst of low noise with a falling sine: a shove of cold air',
        'S-nopower': 'one short low square note: not enough power for that move',
        'S-chantok': 'one triangle note per arrow, each a whole tone above the last', 'S-chitter': 'four quick clicks of high noise',
        'S-chimes': 'three triangle notes going up, like bamboo knocking', 'S-tangle': 'five falling triangle notes, then one rising sine',
        'S-inline-mamlambo-2': 'a low sine, 90 to 60 Hz, held for as long as the pull lasts'}
FN_MUSIC = {'enterRoom': 'M-room', 'fightStart': 'M-fight-start', 'fightWin': 'M-fight-win', 'showCard': 'M-card',
            'showEnd': 'M-end', 'showCredits': 'M-credits', 'showTitle': 'M-title', 'musicTick': 'M-then',
            'sealTick': 'M-seal', 'cutTo': 'M-stage', 'cutBack': 'M-stage-back'}
ENGINE = [(r'^function musicTick\(', 'M-engine'), (r'^function audioWake\(', 'M-wake'), (r'^\s*unlockMusic\(\);', 'M-unlock'),
          (r'^\s*if \(MUS\.els\) \{ MUS\.els\[0\]\.pause\(\)', 'M-hidden'), (r'!MUS\.blocked && .*musPlay\(el\);', 'M-start'),
          (r'^\s*MUS\.on = 1 - MUS\.on;', 'M-cross'), (r'if \(!to && MUS\.v\[i\] <= 0', 'M-fade-out'),
          (r'^function droneSet\(', 'M-drone')]


def load():
    html = open(GAME, encoding='utf-8').read()
    a = html.index('<script>') + len('<script>'); b = html.rindex('</script>')
    return html[:a], html[a:b].split('\n'), html[b:]


def strip_comments(lines):
    """Each line with its comments blanked out, so a cue named in a comment is not a cue."""
    out = []; inblock = False
    for ln in lines:
        s = ''; i = 0; q = None
        while i < len(ln):
            c = ln[i]; two = ln[i:i + 2]
            if inblock:
                if two == '*/': inblock = False; i += 2
                else: i += 1
                continue
            if q:
                s += c
                if c == '\\': s += ln[i + 1:i + 2]; i += 2; continue
                if c == q: q = None
                i += 1; continue
            if two == '//': break
            if two == '/*': inblock = True; i += 2; continue
            if c in '\'"`': q = c
            s += c; i += 1
        out.append(s)
    return out


def analyse(lines):
    code = strip_comments(lines)
    carried = {}; i = 0                                    # line index -> index of its block's tag line
    while i < len(lines):
        m = TAG.match(lines[i])
        if m:
            n = int(m.group(2) or m.group(1)) - int(m.group(1)) + 1
            for k in range(i + 1, i + 1 + n): carried[k] = i
            i += n + 1; continue
        i += 1
    sfx_names = [n for n in re.findall(r'^function\s+(sfx[A-Z]\w*)\s*\(', '\n'.join(code), re.M)] + list(OLD_SFX)
    sid = {n: OLD_SFX.get(n) or 'S-' + n[3:].lower() for n in sfx_names}
    # blocks
    ctx = [None] * len(lines); block = None; fn = '(top)'; sub = ''
    blocks = []                                            # (kind, id, start, end)
    for i, c in enumerate(code):
        if block is None:
            m = re.match(r"scene\('([\w-]+)'", c)
            if m: block = ['scene', m.group(1), i]
            elif c.startswith('room({'): block = ['room', None, i]
            elif c.startswith('fight({'): block = ['fight', None, i]
            else:
                m = re.match(r'(?:async\s+)?function\*?\s+([\w$]+)', c)
                if m: fn = m.group(1)
            sub = ''
        if block is not None:
            if block[1] is None:
                m = re.search(r"\bid: '(\w+)'", c)
                if m: block[1] = m.group(1)
            if block[0] == 'fight':
                m = re.match(r'\s{2,6}(\w+)\((?:[\w, =]*)\)\s*\{', c)
                if m and m.group(1) not in ('if', 'for', 'while', 'switch'): sub = m.group(1)
            ctx[i] = (block[0], block[1], sub)
            if c.rstrip() == '});':
                blocks.append((block[0], block[1], block[2], i)); block = None
        else:
            ctx[i] = ('fn', fn, '')
    # chapter of a line, by where each chapter({ n: … }) call sits
    ends = [(i, int(m.group(1))) for i, c in enumerate(code) for m in [re.match(r'chapter\(\{ n: (\d)', c)] if m]
    first = next((i for i, c in enumerate(code) if c.startswith('const D1 = DRAFT_TEXT.ch1')), 0)
    def chapter(i):
        if i < first: return 0
        for e, n in ends:
            if i <= e: return n
        return 0
    cues = []                                              # (line, ids, kind, detail)
    inline_n = {}
    for i, c in enumerate(code):
        ids = []; kind, name, sub = ctx[i]
        for rx, eid in ENGINE:
            if re.search(rx, c): ids.append((eid, 'engine', ''))
        if re.search(r'(?<![\w$.])setMusic\(', c) and not c.startswith('function setMusic'):
            arg = re.search(r'setMusic\((.*)\);', c)
            what = arg.group(1) if arg else ''
            mid = FN_MUSIC.get(name) if kind == 'fn' else 'M-' + name
            ids.append((mid or 'M-' + name, 'music', what))
        m = re.search(r"\bmusic: (\(\) => \(.*?\)\)|\(\) => [^,]+|'\w+')", c)
        if m and kind in ('room', 'fight') and (kind == 'room' or 'phases' in c):
            ids.append(('M-%s-%s' % (kind, name), 'musicprop', m.group(1)))
        ms = re.search(r"\bmusic: ('\w+'),\s*// AUDIO: (M-room-ship-\w+)", lines[i])
        if ms and kind == 'fn': ids.append((ms.group(2), 'musicprop', ms.group(1)))   # the ship's rooms between ports are made by shipVisit(), not written out one by one
        for n in sfx_names:
            if re.search(r'(?<![\w$.])' + re.escape(n) + r'\(', c):
                ids.append((sid[n], 'def' if re.match(r'function\s+' + re.escape(n) + r'\b', c) else 'call', n))
        if re.search(r'(?<![\w$.])fx(?:Tone|Noise)\(', c) and not re.match(r'function\s+(sfx\w+|fxTone|fxNoise)\b', c):
            key = name if kind != 'fn' or not name.startswith('sfx') else name
            inline_n[key] = inline_n.get(key, 0) + 1
            ids.append(('S-inline-%s-%d' % (key, inline_n[key]), 'inline', c.strip()))
        if ids: cues.append((i, ids))
    return code, carried, ctx, blocks, chapter, cues, sid


def want_comment(ids):
    seen = []
    for eid, kind, _ in ids:
        tag = eid + (' (definition)' if kind == 'def' else '')
        if tag not in seen: seen.append(tag)
    return '// AUDIO: ' + ', '.join(seen)


def mark(lines, write):
    """Put each cue's comment in place. Returns (lines, number changed)."""
    changed = 0
    code, carried, ctx, blocks, chapter, cues, sid = analyse(lines)
    inserts = {}                                           # tag line index -> list of ids for carried-over cue lines
    for i, ids in cues:
        if i in carried: inserts.setdefault(carried[i], []).extend(ids); continue
        want = want_comment(ids)
        bare = re.sub(r'\s*// AUDIO: .*$', '', lines[i])
        if lines[i].count('`') % 2: raise SystemExit('audio-cues: a cue sits on a line with an open template string, line %d' % (i + 1))
        new = bare + '   ' + want
        if new != lines[i]: lines[i] = new; changed += 1
    for tag in sorted(inserts, reverse=True):
        want = want_comment([(e, 'def' if k == 'def' else k, d) for e, k, d in inserts[tag]]) + '  (in the carried-over block below, which is left untouched)'
        if tag > 0 and lines[tag - 1].startswith('// AUDIO: '):
            if lines[tag - 1] != want: lines[tag - 1] = want; changed += 1
        else:
            lines.insert(tag, want); changed += 1
    return lines, changed


def describe(body):
    parts = []
    for m in re.finditer(r"fxTone\('(\w+)', ([^,]+), ([^,]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)", body):
        w, f0, f1, dur, vol, delay = m.groups()
        f = '%s Hz' % f0 if f0 == f1 else '%s to %s Hz' % (f0, f1)
        if 'Math' in f: f = 'a pitch that rises with each arrow'
        parts.append('%s tone, %s, %s s%s' % (w, f, dur, ', after %s s' % delay if delay else ''))
    for m in re.finditer(r'fxNoise\(([\d.]+), ([\d.]+), (\d+), ([\d.]+)(?:, ([\d.]+))?\)', body):
        dur, vol, freq, q, delay = m.groups()
        parts.append('noise around %s Hz, %s s%s' % (freq, dur, ', after %s s' % delay if delay else ''))
    return '; '.join(parts) or body.strip()[:80]


def music_words(expr):
    expr = expr.strip()
    m = re.match(r"'(\w+)'$", expr)
    if m: return FILES.get(m.group(1), m.group(1))
    m = re.match(r"\(\) => \(([^?]+) \? '(\w+)' : '(\w+)'\)$", expr)
    if m: return '%s while `%s`; otherwise %s' % (FILES.get(m.group(2), m.group(2)), m.group(1), FILES.get(m.group(3), m.group(3)))
    names = list(dict.fromkeys(re.findall(r"'(\w+)'", re.sub(r"\[[^\]]*\]", '', expr))))
    if names: return '%s: `%s`' % (' or '.join(FILES.get(n, n) for n in names), expr)
    return '`%s`' % expr


def music_table(code):
    """The game's MUSIC table: [(slot, {file, vol, loop, standIn, drone, then, sec})], in the order written."""
    a = next(i for i, c in enumerate(code) if c.startswith('const MUSIC = {'))
    out = []
    for c in code[a + 1:]:
        if c.startswith('};'): break
        m = re.match(r"\s+(\w+):\s+\{(.*)\},?\s*$", c)
        if not m: raise SystemExit('audio-cues: a line of the MUSIC table could not be read: ' + c.strip())
        body = m.group(2); f = re.search(r"file: (?:null|'([^']+)')", body)
        if not f: raise SystemExit('audio-cues: the MUSIC slot %s names no file (write file: null for silence)' % m.group(1))
        num = lambda k: (re.search(r'\b%s: ([\d.]+)' % k, body) or [None, None])[1]
        out.append((m.group(1), {'file': f.group(1), 'vol': num('vol'), 'sec': num('sec'), 'loop': 'loop: false' not in body,
                                 'standIn': 'standIn: true' in body, 'drone': 'drone: true' in body, 'then': "then: 'room'" in body}))
    names = [n for n, _ in out]
    if sorted(names) != sorted(SLOTS): raise SystemExit('audio-cues: the MUSIC table in the game and SLOTS in tools/audio-cues.py name different slots: ' + ', '.join(sorted(set(names) ^ set(SLOTS))))
    return out


def slot_file(d):
    if d['drone']: return 'no file: a quiet low drone made in the browser'
    if not d['file']: return 'no file: silence'
    return '`%s`%s' % (d['file'], ', at %d%% of the music volume' % round(float(d['vol']) * 100) if d['vol'] else '')


def music_section(lines):
    code, carried, ctx, blocks, chapter, cues, sid = analyse(lines)
    table = music_table(code)
    asked = {n: [] for n, _ in table}
    def add(slot, where):
        if slot in asked and where not in asked[slot]: asked[slot].append(where)
    for i, ids in cues:
        for eid, kind, detail in ids:
            if kind in ('music', 'musicprop'):
                for slot in re.findall(r"'(\w+)'", re.sub(r"\[[^\]]*\]", '', detail)): add(slot, '`%s`' % eid)
    stages = re.findall(r"^stage\(\{\s*(?:\n\s*)?id: '(mem\w+)'", '\n'.join(code), re.M)
    if stages: add('memory', 'every memory stage, through `M-stage`: ' + ', '.join('`%s`' % s for s in stages))
    out = ['## Music\n',
           'Julia\'s music map of 29 Nov 2026, as it is wired. The whole map is one table in `game/index.html`, `const MUSIC`, one line per slot. **To give a slot its own track,** put the mp3 in `game/assets/audio/` and change the file name on that slot\'s line; nothing else needs to change. This section is rebuilt from that table and from the code by `python3 tools/audio-cues.py`, so it cannot fall behind.\n',
           '| Slot | Plays | File now | Stand-in? |\n|---|---|---|---|']
    for name, d in table:
        stand = '**STAND-IN.** Waiting for its own track' if d['standIn'] else 'No. This is its own track' if d['file'] else 'No. Nothing is waiting'
        out.append('| `%s` | %s | %s | %s |' % (name, SLOTS[name][0], slot_file(d), stand))
    out.append('\nSilence (`none`) is not a slot. It is still asked for in a few places on purpose; they are listed in section 3.\n')
    out.append('### Style notes: the main theme, and what each new track wants to be\n')
    out.append('| Slot | Style note | Length and shape |\n|---|---|---|')
    for name, d in table:
        if not SLOTS[name][1]: continue
        shape = 'Plays once' if not d['loop'] else 'Loops'
        if d['then']: shape += '; when it ends the room\'s music returns (after %s s while the slot is silent)' % d['sec']
        out.append('| `%s` | %s | %s |' % (name, SLOTS[name][1], shape))
    out.append('\n### Where the code asks for each slot\n')
    out.append('| Slot | Asked for by |\n|---|---|')
    for name, d in table:
        out.append('| `%s` | %s |' % (name, ', '.join(asked[name]) or '**nowhere: in the table but never asked for**'))
    return '\n'.join(out) + '\n'


def tables(lines):
    code, carried, ctx, blocks, chapter, cues, sid = analyse(lines)
    for name, d in music_table(code):
        FILES[name] = '`%s` (%s)' % (name, 'drone' if d['drone'] else d['file'] or 'silence')
    text = '\n'.join(code)
    cue_at = dict(cues)
    by_block = {}
    for kind, bid, a, b in blocks: by_block[(kind, bid)] = (a, b)
    rooms = [(bid, a, b) for kind, bid, a, b in blocks if kind == 'room']
    scenes = [(bid, a, b) for kind, bid, a, b in blocks if kind == 'scene']
    fights = [(bid, a, b) for kind, bid, a, b in blocks if kind == 'fight']
    def ids_in(a, b, kinds):
        out = []
        for i in range(a, b + 1):
            for eid, k, d in cue_at.get(i, []):
                if k in kinds and eid not in out: out.append(eid)
        return out
    # which room a scene belongs to: the room whose definition names it, or the room of the fight it follows, or of the scene that plays it
    where = {}
    for rid, a, b in rooms:
        blk = '\n'.join(code[a:b + 1])
        for sidn, _, _ in scenes:
            if "'%s'" % sidn in blk: where.setdefault(sidn, rid)
    fight_room = {}
    for rid, a, b in rooms:
        for m in re.finditer(r"fight: '(\w+)'", '\n'.join(code[a:b + 1])): fight_room[m.group(1)] = rid
    for fid, a, b in fights:
        m = re.search(r"after: '([\w-]+)'", '\n'.join(code[a:b + 1]))
        if m: where.setdefault(m.group(1), fight_room.get(fid, ''))
    for _ in range(3):
        for sidn, a, b in scenes:
            for m in re.finditer(r"playScene\('([\w-]+)'", '\n'.join(code[a:b + 1])):
                if sidn in where: where.setdefault(m.group(1), where[sidn])
    for i, c in enumerate(code):                           # scenes started from helper functions and fight states
        for m in re.finditer(r"playScene\('([\w-]+)'", c):
            k, n, _ = ctx[i]
            if k == 'fight': where.setdefault(m.group(1), fight_room.get(n, ''))
    out = ['## 5. Chapter by chapter\n', 'A scene with "no change" plays under whatever the room or an earlier scene set. "Pictures held over the room" are the cinematics.\n']
    chapters = sorted({int(r[0][2]) for r in rooms if re.match(r'ch\d_', r[0])})
    for n in chapters:
        out.append('### Chapter %d\n' % n)
        out.append('**Rooms**\n\n| Room | Music when Pip walks in | Cue | Other sounds made by the room itself |\n|---|---|---|---|')
        for rid, a, b in rooms:
            if not rid.startswith('ch%d_' % n): continue
            prop = [d for i in range(a, b + 1) for eid, k, d in cue_at.get(i, []) if k == 'musicprop']
            snd = ids_in(a, b, ('call', 'inline'))
            out.append('| `%s` | %s | %s | %s |' % (rid, music_words(prop[0]) if prop else 'silence', '`M-room-%s`' % rid if prop else '`M-room` (the general rule)', ', '.join('`%s`' % s for s in snd) or '—'))
        for fid, a, b in fights:
            blk = '\n'.join(code[a:b + 1])
            if not re.search(r'\bch: %d\b' % n, blk): continue
            track = [d for i in range(a, b + 1) for eid, k, d in cue_at.get(i, []) if k == 'musicprop']
            ph = re.search(r'phases: (\d)', blk)
            out.append('\n**Fight: `%s`, in `%s`** · %s phases · music: %s (`M-fight-%s`), from the moment the fight starts (`M-fight-start`) until it is won (`M-fight-win`, a fade to silence). The track does not change between phases, and a retry does not restart it.\n' % (fid, fight_room.get(fid, '?'), ph.group(1) if ph else '?', music_words(track[0]) if track else 'the default for the chapter', fid))
            out.append('| Moment in the fight (state or step) | Sounds |\n|---|---|')
            rows = {}
            for i in range(a, b + 1):
                for eid, k, d in cue_at.get(i, []):
                    if k in ('call', 'inline'):
                        rows.setdefault(ctx[i][2] or '(setup)', [])
                        if eid not in rows[ctx[i][2] or '(setup)']: rows[ctx[i][2] or '(setup)'].append(eid)
            for st, ids in rows.items(): out.append('| `%s` | %s |' % (st, ', '.join('`%s`' % s for s in ids)))
            helpers = {}
            for i, ids in cues:
                k, name, _ = ctx[i]
                if k == 'fn' and chapter(i) == n and not name.startswith('sfx'):
                    for eid, kk, d in ids:
                        if kk in ('call', 'inline'): helpers.setdefault(name, []); helpers[name].append(eid) if eid not in helpers[name] else None
            for name, ids in helpers.items(): out.append('| helper `%s()` | %s |' % (name, ', '.join('`%s`' % s for s in ids)))
        out.append('\n**Scenes**\n\n| Scene | Where | Music | Pictures held over the room | Sounds |\n|---|---|---|---|---|')
        for sidn, a, b in scenes:
            if not sidn.startswith('ch%d_' % n): continue
            blk = '\n'.join(code[a:b + 1])
            mus = [(eid, d) for i in range(a, b + 1) for eid, k, d in cue_at.get(i, []) if k == 'music']
            music = '; '.join('→ %s (`%s`)' % (FILES.get(d.strip("'"), d), eid) for eid, d in mus) or 'no change'
            pics = []
            for m in re.finditer(r'(?:cine|vigShow|vigTo)\((.*)', blk):
                names = re.findall(r'\b(draw[A-Z]\w+|food[A-Z]\w+|cin[A-Z]\w+|dishView)\b', m.group(1))
                pics.append(' '.join(dict.fromkeys(names)) or 'a picture')
            snd = ids_in(a, b, ('call', 'inline'))
            out.append('| `%s` | `%s` | %s | %s | %s |' % (sidn, where.get(sidn, '—'), music, '; '.join(dict.fromkeys(pics)) or '—', ', '.join('`%s`' % s for s in snd) or '—'))
        out.append('')
    out.append('## 6. Every sound effect\n')
    out.append('All of these are made in the browser from tones and filtered noise. None is an audio file.\n')
    out.append('| Cue | Function | What it is made of | Where it is played |\n|---|---|---|---|')
    used = {}
    for i, ids in cues:
        k, name, sub = ctx[i]
        label = ('scene `%s`' % name if k == 'scene' else 'room `%s`' % name if k == 'room' else 'fight `%s`%s' % (name, ' · `%s`' % sub if sub else '') if k == 'fight' else '`%s()`' % name)
        for eid, kk, d in ids:
            if kk in ('call', 'inline'):
                used.setdefault(eid, [])
                if label not in used[eid]: used[eid].append(label)
    defs = {}
    for i, ids in cues:
        for eid, kk, d in ids:
            if kk == 'def': defs[eid] = (d, OLD_WHAT.get(eid) or WHAT.get(eid) or describe(code[i].split('{', 1)[1] if '{' in code[i] else ''))
            if kk == 'inline': defs[eid] = ('(inline)', WHAT.get(eid) or describe(d))
    for eid in sorted(defs, key=lambda e: (e.startswith('S-inline'), e)):
        fn, what = defs[eid]
        out.append('| `%s` | `%s` | %s | %s |' % (eid, fn, what, '; '.join(used.get(eid, [])) or '**nowhere: defined but never played**'))
    return '\n'.join(out) + '\n'


START, END = '<!-- GENERATED:START (python3 tools/audio-cues.py) -->', '<!-- GENERATED:END -->'
MSTART, MEND = '<!-- MUSIC:START (python3 tools/audio-cues.py) -->', '<!-- MUSIC:END -->'

if __name__ == '__main__':
    check = '--check' in sys.argv
    head, lines, tail = load()
    lines2, changed = mark(list(lines), not check)
    if check and changed: sys.exit('audio-cues: %d cue point(s) in game/index.html lack their // AUDIO: comment. Run python3 tools/audio-cues.py' % changed)
    if not check and changed:
        open(GAME, 'w', encoding='utf-8').write(head + '\n'.join(lines2) + tail)
    gen = tables(lines2)
    sheet = open(SHEET, encoding='utf-8').read() if os.path.exists(SHEET) else '# Audio cue sheet\n\n%s\n%s\n' % (START, END)
    a = sheet.index(START) + len(START); b = sheet.index(END)
    new = sheet[:a] + '\n\n' + gen + '\n' + sheet[b:]
    a = new.index(MSTART) + len(MSTART); b = new.index(MEND)
    new = new[:a] + '\n\n' + music_section(lines2) + '\n' + new[b:]
    if check:
        if new != sheet: sys.exit('audio-cues: design-docs/AUDIO-CUES.md is out of date. Run python3 tools/audio-cues.py')
        ids_code = set(re.findall(r'\b[MS]-[\w-]+', ' '.join(l for l in lines2 if 'AUDIO:' in l)))
        ids_sheet = set(re.findall(r'`([MS]-[\w-]+)`', sheet))
        missing = sorted(ids_code - ids_sheet)
        if missing: sys.exit('audio-cues: in the code but not in the sheet: ' + ', '.join(missing))
        print('audio-cues: %d cue ids, sheet and code agree' % len(ids_code))
    else:
        open(SHEET, 'w', encoding='utf-8').write(new)
        print('audio-cues: %d line(s) marked; sheet tables rewritten' % changed)
