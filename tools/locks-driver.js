/* tools/locks-driver.js — the locks (2 Dec 2026, issue #166).

   Julia's ruled behaviours are written down in tools/locks.json. This holds the game to that file. Run by
   tools/check.py, with the same stand-in page as the walk:

       jsc tools/walk.js -- locks        prints LOCKS OK, or stops at the first lock that is broken

   A broken lock names the ruling it protects. A lock may change only when Julia's request says to change that
   ruling: then tools/locks.json is edited in the same commit, and the commit says which ruling changed.
   (Three more locks run inside the walk itself, in tools/walk-driver.js: the drone's rooms, the radio, the last lines.) */
(function () {                                            // in a function of its own, so that none of its names can meet one of the game's
const LOCKS = JSON.parse(readFile('tools/locks.json'));
let LOCK_N = 0;
function lock(ok, ruling, what) {
  LOCK_N++;
  if (!ok) throw new Error('LOCK BROKEN: ' + what + '\n  It protects: ' + ruling + '\n  A lock changes only when Julia’s request says to change that ruling (tools/locks.json).');
}
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function at(o, path) { return path.split('.').reduce((x, k) => (x === undefined || x === null ? undefined : x[k]), o); }
function musicOf(id, state) {                              // what a room asks for when the game is in that state
  G = freshGame();
  for (const p of state ? state.split(',') : []) { const k = p.split('.'); G[k[0]][k.slice(1).join('.')] = true; }
  const d = ROOMS[id];
  return typeof d.music === 'function' ? d.music() : d.music || 'none';
}

/* ---- 1. the music map ---- */
{
  const M = LOCKS.music, R = M.ruling, rooms = Object.assign({}, M.rooms, M.roomsSince.rooms);
  for (const s in M.files) lock(MUSIC[s] && (MUSIC[s].file || null) === M.files[s], R, 'the slot ' + s + ' should play ' + (M.files[s] || 'no file') + ', and plays ' + (MUSIC[s] ? MUSIC[s].file || 'no file' : 'nothing: the slot is gone'));
  for (const s in MUSIC) lock(s in M.files, R, 'the music table has a slot that is not in the approved map: ' + s);
  lock(MUSIC.dark.drone === true && !MUSIC.dark.file, R, 'the dark slot should be the drone and no file');
  const states = { '': true };
  for (const id in rooms) if (typeof rooms[id] === 'object') for (const st in rooms[id]) states[st] = true;
  for (const id in ROOMS) lock(id in rooms, R, 'the room ' + id + ' has no row in the music table. Give it one in tools/locks.json (under roomsSince if Julia has not ruled on it)');
  for (const id in rooms) {
    lock(!!ROOMS[id], R, 'the music table names a room the game does not have: ' + id);
    const want = typeof rooms[id] === 'object' ? rooms[id] : { '': rooms[id] };
    for (const st in want) { const got = musicOf(id, st); lock(got === want[st], R, 'the room ' + id + (st ? ', after ' + st : '') + ', should ask for ' + want[st] + ' and asks for ' + got); }
    for (const st in states) lock(musicOf(id, st) !== 'dark' || M.drone.indexOf(id) >= 0, R, 'the room ' + id + ' asks for the drone' + (st ? ' (after ' + st + ')' : '') + '. The drone is only in: ' + M.drone.join(', '));
  }
  for (const id of M.drone) lock(musicOf(id, '') === 'dark', R, 'the room ' + id + ' should ask for the drone when Pip first comes to it');
  /* every place the code changes the music: its cue, and what it asks for */
  const found = {};
  GAME_SRC.split('\n').forEach((ln, i) => {
    const a = ln.indexOf('setMusic(');
    if (a < 0 || /^function setMusic/.test(ln)) return;
    let depth = 0, b = a + 8;
    for (; b < ln.length; b++) { if (ln[b] === '(') depth++; else if (ln[b] === ')' && --depth === 0) break; }
    const arg = ln.slice(a + 9, b), cue = (ln.match(/\/\/ AUDIO: (M-[\w-]+)\s*$/) || [])[1];
    if (!arg) return;                                      // the engine's own comment says "setMusic()"
    lock(!!cue, R, 'game/index.html:' + (i + SCRIPT_LINE) + ' changes the music and carries no cue id');
    lock(!(cue in found), R, 'the music cue ' + cue + ' is in the game twice');
    found[cue] = arg;
    lock(M.cues[cue] === arg, R, 'the music cue ' + cue + ' should ask for ' + M.cues[cue] + ' and asks for ' + arg + (cue in M.cues ? '' : ' (it is not in the approved table)'));
  });
  for (const cue in M.cues) lock(cue in found, R, 'the music cue ' + cue + ' is gone from the game');
  for (const id in FIGHTS) lock(M.fights[id] === FIGHTS[id].music, R, 'the fight ' + id + ' should play ' + M.fights[id] + ' and plays ' + FIGHTS[id].music);
  for (const id in M.fights) lock(!!FIGHTS[id], R, 'the music table names a fight the game does not have: ' + id);
  for (const id in STAGES) lock(M.memoryStages.indexOf(id) >= 0 ? STAGES[id].music === 'memory' : !STAGES[id].music, R, 'the stage ' + id + (M.memoryStages.indexOf(id) >= 0 ? ' is a memory place and should play memory' : ' should leave the music as it is') + '; it asks for ' + STAGES[id].music);
  for (const id of M.memoryStages) lock(!!STAGES[id], R, 'the memory place ' + id + ' is gone from the game');
}

/* ---- 2. the final line, the ruled lines, the ruled facts ---- */
{
  const F = LOCKS.finalLine, lit = "'" + F.speaker + '| ' + F.text + "'";
  lock(GAME_SRC.split(lit).length === 2, F.ruling, 'the final line should be in the game exactly once, exactly as ' + lit);
  lock(GAME_SRC.split('perfect last bite').length === 2, F.ruling, 'the words of the final line are in the game more than once, or not at all');
  const tagged = {};
  GAME_SRC.replace(/\/\* RULED \*\/ (\w+):/g, (m, k) => { tagged[k] = true; return m; });
  const held = {};
  for (const r of LOCKS.ruledLines) {
    const key = r.path.split('.').pop();
    held[key] = true;
    lock(same(at(DRAFT_TEXT, r.path), r.text), r.ruling, 'the ruled line ' + r.path + ' has changed. It should be ' + JSON.stringify(r.text) + ' and is ' + JSON.stringify(at(DRAFT_TEXT, r.path)));
    lock(tagged[key], r.ruling, 'the ruled line ' + r.path + ' is no longer tagged RULED in DRAFT_TEXT');
  }
  for (const k in tagged) lock(held[k], 'the row of the Ruled table that ruled it', 'the line ' + k + ' is tagged RULED and has no lock. Add it to ruledLines in tools/locks.json, with its ruling');
  const all = [];
  (function walk(o) { if (typeof o === 'string') all.push(o); else if (o && typeof o === 'object') for (const k in o) walk(o[k]); })(DRAFT_TEXT);
  for (const f of LOCKS.facts) {
    if (f.path) { const t = JSON.stringify(at(DRAFT_TEXT, f.path)); lock(t && t.indexOf(f.must) >= 0 && !(f.mustNot && new RegExp(f.mustNot).test(t)), f.ruling, 'the line ' + f.path + ' no longer says it'); }
    if (f.everyLineOf) { const ls = all.filter(l => l.indexOf(f.everyLineOf + '| ') === 0); lock(ls.length > 0 && !ls.some(l => new RegExp(f.mustNot).test(l)), f.ruling, 'a line of ' + f.everyLineOf + '’s breaks it'); }
    if (f.source) lock(all.filter(l => l.indexOf(f.source) >= 0).length >= f.atLeast, f.ruling, '“' + f.source + '” should be in at least ' + f.atLeast + ' lines of the game');
  }
}

/* ---- 3. fights made fair, and the walk that waits for Julia's word ---- */
{
  const D = LOCKS.fights;
  lock(INVULN === D.safe, D.ruling, 'the time safe after a hit should be ' + D.safe + ' s and is ' + INVULN);
  for (const n in D.byChapter) for (const k in D.byChapter[n]) lock(DIFF[n] && DIFF[n][k] === D.byChapter[n][k], D.ruling, 'Chapter ' + n + '’s fight: ' + k + ' should be ' + D.byChapter[n][k] + ' and is ' + (DIFF[n] ? DIFF[n][k] : 'missing'));
  lock(HOME_WALK_OK === LOCKS.homeWalk.HOME_WALK_OK, LOCKS.homeWalk.ruling, 'HOME_WALK_OK should be ' + LOCKS.homeWalk.HOME_WALK_OK + ' and is ' + HOME_WALK_OK);
}

/* ---- 3a. his eyes on a thing he is inside (R28), and who he tiptoes past (R26, R29) ---- */
{
  const E = LOCKS.eyes, things = {}, own = pipEyeBox(1);
  const take = (raw) => { const p = makeProp(raw); things[p.id] = p; };
  for (const id in ROOMS) (ROOMS[id].possess || []).forEach(take);
  for (const id in FIGHTS) if (FIGHTS[id].props) FIGHTS[id].props().forEach(take);
  const box = (p) => pipEyeBox(possEyeSpot(p)[2]);
  for (const id in things) {
    const p = things[id], b = box(p), what = 'on ' + id + ' (' + p.w + ' by ' + p.h + ') his eyes are ' + b.w + ' by ' + b.h + ' each, ' + b.gap + ' apart, ' + b.span + ' across: ';
    lock(b.w >= E.least.each && b.gap >= E.least.gap, E.ruling, what + 'smaller than ' + E.least.each + ' pixel each with a ' + E.least.gap + '-pixel gap');
    lock(b.span <= p.w, E.ruling, what + 'wider than the thing');
    lock(Math.min(p.w, p.h) >= EYE_HEAD ? b.span >= own.span : b.span < own.span, E.ruling, what + (Math.min(p.w, p.h) >= EYE_HEAD ? 'smaller than his own (' + own.span + ' across), on a thing as big as he is' : 'as big as his own (' + own.span + ' across), on a thing smaller than he is'));
  }
  for (const [small, big] of E.smallThenBig) {
    lock(!!things[small] && !!things[big], E.ruling, 'the lock names a thing the game does not have: ' + (things[small] ? big : small));
    if (things[small] && things[big]) { const a = box(things[small]), b = box(things[big]); lock(a.w * a.h < b.w * b.h && a.span < b.span, E.ruling, 'his eyes on ' + small + ' (' + a.w + ' by ' + a.h + ') should be smaller than on ' + big + ' (' + b.w + ' by ' + b.h + ')'); }
  }
  for (const k in E.creatures) { const e = typeof RING_EYES[k] === 'function' ? RING_EYES[k](0) : RING_EYES[k]; lock(!!e && e[2] === E.creatures[k], E.ruling, 'on the ' + k + ' his eyes should be size ' + E.creatures[k] + ' and are ' + (e ? e[2] : 'missing')); }
  lock(Object.keys(RING_EYES).length === Object.keys(E.creatures).length, E.ruling, 'the creatures he is held in have changed: ' + Object.keys(RING_EYES).join(', '));
  lock(/RING_EYES\[[^\n]*\n[^\n]*pipEyesRimmed\(/.test(GAME_SRC), E.ruling, 'on a creature his eyes are no longer drawn with the pale rim (pipEyesRimmed)');
  const T = LOCKS.tiptoe;
  for (const id of T.rooms) lock(!!ROOMS[id] && (ROOMS[id].actors || []).some(a => a.sneak), T.ruling, 'nobody in ' + id + ' is marked for the tiptoe and the whisper any more');
  lock((ROOMS.ch6_lower.actors || []).filter(a => /^tars/.test(a.id)).length === 3 && ROOMS.ch6_lower.actors.filter(a => /^tars/.test(a.id)).every(a => a.sneak), T.ruling, 'the tarsiers are no longer all marked for the tiptoe');
}

/* ---- 4. played by keys, as a person plays: the title's own track, the polka from the hallway wake, and the radio ---- */
{
  const DTL = 1 / 30, said = [], asked = [];
  let node = null, firstMain = null;
  function step(n) {
    for (let i = 0; i < (n || 1); i++) {
      advanceTimers(DTL * 1000); update(DTL); render(NOW);
      if (firstMain === null && MUS.want === 'main') firstMain = RUN.id || 'no scene';
      if (dialogue.active && dialogue.node && dialogue.node !== node) { node = dialogue.node; for (const l of node.lines) said.push(l.text); }
    }
  }
  function settle() {
    for (let i = 0; i < 30000; i++) {
      if (UI.mode === 'gate') { onKey('Space'); step(2); continue; }
      if (dialogue.active) { if (dialogue.closing) { step(1); continue; } if (dialogue.showingChoices) confirmChoice(0); else onKey('Space'); step(1); continue; }
      if (UI.mode === 'card') { if (CARD.said) onKey('Space'); step(2); continue; }
      if (UI.wantKey) { asked.push(UI.wantHint); onKey(UI.wantKey); step(1); continue; }
      if (RUN.it || TRANS.on || FREEZE.on) { step(1); continue; }
      return;
    }
    throw new Error('The locks’ short play never got the controls back');
  }
  function walkTo(x) {
    const k = x < pip.x ? 'ArrowLeft' : 'ArrowRight', room = ROOM;
    keysHeld[k] = true;
    for (let i = 0; i < 4000 && ROOM === room && !dialogue.active && !RUN.it && (k === 'ArrowLeft' ? pip.x > x + 1 : pip.x < x - 1); i++) step(1);
    keysHeld[k] = false; step(2);
  }
  function go(x) { for (let k = 0; k < 8 && Math.abs(pip.x - x) > 3; k++) { walkTo(x); settle(); } }
  const T = LOCKS.music.ruling, Rd = LOCKS.radio;
  STORE = {};
  settle(); step(3);
  lock(UI.mode === 'title' && MUS.want === 'title' && MUSIC.title.file === 'title.mp3', T, 'the title screen should play title.mp3 in the title slot; it asks for ' + MUS.want);
  titleNew();
  step(1);
  lock(MUS.want !== 'title', T, 'the title track should stop when the game begins');
  settle();
  lock(ROOM.id === 'ch1_hall' && G.done.ch1_wake && MUS.want === 'main' && MUSIC.main.file === 'stowaway-polka.mp3', T, 'after Pip wakes in the hallway the polka should be playing; the game asks for ' + MUS.want);
  lock(firstMain === 'ch1_wake', T, 'the polka should start at the hallway wake; it first started in ' + firstMain);
  /* the radio (R19, as Julia changed it on 2 Dec 2026, R25): it is the player's to find, by Up at Dziadek's coat, and he
     cannot leave his grandparents' cabin until it is in his pocket. First he walks straight on and never presses Up. */
  go(920); onKey('ArrowUp'); settle();
  lock(ROOM.id === 'ch1_gp', Rd.ruling, 'the grandparents’ door did not lead in');
  const room = ROOM, coat = DRAFT_TEXT.ch1.gateCoat.replace(/^\*/, '');
  const push = (x) => { for (let k = 0; k < 6 && ROOM === room; k++) { walkTo(x); settle(); } };
  push(room.maxX + 40);                                    // at the warm wall, the way on to Cabin 646
  lock(ROOM === room || G.flags.radio === true, Rd.ruling, 'Pip left his grandparents’ cabin by the wall without the radio. It must not be possible to leave it upstairs');
  lock(!G.flags.radio && !G.done.ch1_radio, Rd.ruling, 'the radio went into his pocket without the player searching the coat. It is the player’s choice (Up at the coat)');
  lock(said.indexOf(coat) >= 0, Rd.ruling, 'he was stopped at the wall without his line about the coat');
  const heard = said.length;
  push(room.minX - 40);                                    // and at the door
  lock(ROOM === room && !G.flags.radio, Rd.ruling, 'Pip left his grandparents’ cabin by the door without the radio');
  lock(said.slice(heard).indexOf(coat) >= 0, Rd.ruling, 'he was stopped at the door without his line about the coat');
  go(196); onKey('ArrowUp'); step(1);                      // now the player chooses: Up at the coat
  lock(RUN.id === 'ch1_radio', Rd.ruling, 'Up at Dziadek’s coat did not start the radio scene (it started ' + RUN.id + ')');
  settle();
  lock(G.flags.radio === true, Rd.ruling, 'after the coat was searched the radio is not in his pocket');
  lock(asked.some(h => /pocket/.test(h)) && said.indexOf(Rd.pocketLine) >= 0, Rd.ruling, 'the radio went into the pocket without its key and its line: “' + Rd.pocketLine + '”');
  push(room.maxX + 40);
  lock(ROOM.id === 'ch1_cabin', Rd.ruling, 'with the radio in his pocket he still could not go on to Cabin 646');
  noteOpen();
  const page = document.getElementById('notebook-screen').innerHTML;
  noteClose();
  lock(page.indexOf(Rd.notebook) >= 0, Rd.ruling, 'the notebook has no line for the radio (“' + Rd.notebook + '”)');
  G.flags.bed = true; G.flags.sconce = true; G.flags.float = 1;       // the bed and the mended lights are the walk's to try; here they only clear the way to the cart
  enterRoom('ch1_corridor', 'left'); settle();
  go(805); onKey('ArrowUp'); settle();
  if (!G.flags.paged) { go(805); onKey('ArrowUp'); settle(); }           // the first Up reads the clipboard, if he had not looked at the cart yet
  lock(G.flags.paged === true && ROOM.id === 'ch1_corridor', Rd.ruling, 'with the radio in his pocket, Up at the janitor’s cart should make the call there');
  lock(said.indexOf(DRAFT_TEXT.ch1.s_radio_page[0].split('| ')[1]) >= 0, Rd.ruling, 'the call was not said at the cart');
  /* a save from before 2 Dec 2026, standing at the cart with no radio: it is in his pocket when the save is loaded */
  const old = freshGame();
  old.chapter = 1; old.room = 'ch1_corridor'; old.entry = 'left'; old.done.ch1_wake = true; old.flags.bed = true; old.flags.sconce = true; old.flags.float = 1;
  localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 3, g: old, start: old }));
  showTitle(); titleContinue(); settle();
  lock(ROOM.id === 'ch1_corridor' && G.flags.radio === true, Rd.ruling, 'an old save standing at the cart without the radio was loaded, and the radio is still upstairs');
}
print('LOCKS OK · ' + LOCK_N + ' checks against tools/locks.json · every lock names its ruling');
})();
