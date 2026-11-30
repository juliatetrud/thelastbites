/* The Last Bites — the test mode (Sprint 58, issue #153).

   game/index.html fetches this file only when the address has ?dev. Without ?dev it is never loaded, so nothing in it
   exists for a player. It adds no story and changes no rule. It moves the game from beat to beat, through the game's
   own Continue, from states the walk bot recorded on its own route (game/dev-beats.js, written by tools/dev-beats.py).

     ]  next beat        [  previous beat        `  the list of every beat (arrows, Enter; ` or Esc closes it)
     N  the dialogue, cinematic or scene on screen runs to its end, as if it had played
     K  the fight is won here and now, by its own ending        J  the fight's next phase
   The corner label shows the chapter and the beat; click or tap it for the list, which has buttons for all of these.
   The list also sets how many of the chapter's snacks Pip has eaten and how much power he has (Sprint 60), so a fight
   can be tried with none, some or all. What is set there is kept through every jump until the page is loaded again.
   While this mode is on, the game saves under its own key, so a real save is never touched.

   tools/walk.js loads this file as well: the walk records the beats through devHooks(), and then jumps to every one. */

const DEVS = { beats: [], index: {}, at: -1, sub: 0, ff: false, open: false, sel: 0, update: null, chip: null, list: null, snacks: null, power: null, set: null };   // snacks, power: null leaves them as the bot had them

/* ---- what a beat is: said once, for the walk that records them and the page that follows them ----
   emit({ kind, id, ch, sub, raw }) is called as each begins. A room, a scene, a fight and a phase start from a saved
   state. A cinematic, a memory, a meal and a chapter's end happen inside a scene, and are counted from its start (sub). */
function devHooks(emit) {
  const hook = (name, fn) => {
    const orig = globalThis[name];
    if (typeof orig !== 'function') throw new Error('The test mode needs the game\'s ' + name + '(), and it is gone');
    globalThis[name] = function () { return fn(orig, arguments); };
  };
  const sub = (kind, raw, id, ch) => {
    if (!RUN.it) return;
    DEVS.sub++;
    emit({ kind, raw, id: id || RUN.id + '#' + DEVS.sub, ch: ch || G.chapter, sub: DEVS.sub });
  };
  hook('enterRoom', (o, a) => { o.apply(null, a); emit({ kind: 'room', id: a[0], ch: G.chapter }); });
  hook('playScene', (o, a) => {
    if (!RUN.it && SCENES[a[0]]) { DEVS.sub = 0; emit({ kind: 'scene', id: a[0], ch: G.chapter }); }   // before it starts: the state it starts from
    return o.apply(null, a);
  });
  hook('fightStart', (o, a) => { if (!a[1]) emit({ kind: 'fight', id: a[0], ch: G.chapter }); return o.apply(null, a); });
  hook('fightNextPhase', (o, a) => { const n = F.phase; o.apply(null, a); if (F.on && F.phase > n) emit({ kind: 'phase', id: F.def.id + ':' + F.phase, ch: G.chapter }); });
  hook('cutTo', (o, a) => { o.apply(null, a); const mem = /^mem/.test(a[0]); sub(mem ? 'memory' : 'cinematic', 'cut', mem ? a[0] : null); });
  for (const name of ['vigShow', 'vigTo']) hook(name, (o, a) => { const was = VIG.paint; o.apply(null, a); if (!was) sub('cinematic', 'vig'); });   // a held picture comes up
  hook('viewTo', (o, a) => {                               // the close camera goes in
    const was = VIEW.z !== 1 || VIEW.bars > 0 || !!VIEW.b;
    o.apply(null, a);
    const to = VIEW.b || VIEW;
    if (!was && (to.z !== 1 || to.bars > 0)) sub('cinematic', 'view');
  });
  hook('endChapter', (o, a) => { const n = G.chapter; o.apply(null, a); sub('end', 'end', String(n), n); });
}
function devKey(b) { return b.ch + ':' + (b.k === 'meal' ? 'cinematic' : b.k) + ':' + b.id + (b.again ? '+' : ''); }   // a meal is the held picture of its dish; again: a scene's later run, kept because something new happens in it

/* ---- a beat's saved state: each beat keeps only what changed since the one before ---- */
function devPatch(g, ops) {                                // [path, value] sets; [path] removes
  for (const op of ops) {
    let o = g;
    for (let i = 0; i < op[0].length - 1; i++) o = o[op[0][i]];
    const k = op[0][op[0].length - 1];
    if (op.length < 2) delete o[k]; else o[k] = JSON.parse(JSON.stringify(op[1]));
  }
}
function devState(i) {                                     // the game as the bot's save stood at beat i
  const g = {};
  for (let k = 0; k <= i; k++) if (DEVS.beats[k].d) devPatch(g, DEVS.beats[k].d);
  return g;
}

/* ---- running the game forward without drawing it, as the walk bot plays: narration read to its end, the first choice
        taken, a wanted key pressed, the chant said. It never fights: it stops when the player has the controls. ---- */
function devCloseNow() {                                   // the text box shut at once (the game's own close waits 300 ms on a timer)
  if (dialogue._closeTimer !== null) { clearTimeout(dialogue._closeTimer); dialogue._closeTimer = null; }
  document.getElementById('dialogue-box').classList.remove('active');
  document.body.classList.remove('dialogue-atmospheric', 'dialogue-choice');
  dialogue.active = false; dialogue.closing = false; dialogue.node = null;
}
function devAnswer() {
  const node = dialogue.node;
  if (!node) { dialogue.active = false; return; }
  if (!dialogue.closing) {
    if (node.choices) confirmChoice(0);
    else { closeDialogue(); if (node.onEnd) node.onEnd(); } // as the last line's key press does
  }
  if (dialogue.closing && dialogue.node === node) devCloseNow();
}
function devFF(done) {
  const sound = sfx.unlocked;
  sfx.unlocked = false; DEVS.ff = true;                    // no burst of sound effects; the music waits for where it lands
  try {
    for (let i = 0; i < 60000 && !done(); i++) {
      if (UI.mode !== 'play' && UI.mode !== 'card') break;
      if (dialogue.active) { devAnswer(); continue; }
      if (UI.wantKey) { onKey(UI.wantKey); continue; }
      if (SEAL.on && SEAL.step === 'chant') onKey(ARROWS[SEAL.seq[SEAL.idx]]);
      else if (UI.mode === 'play' && isFree() && !RUN.it && !afterOwed()) break;
      (DEVS.update || update)(1 / 30);
    }
  } finally { sfx.unlocked = sound; DEVS.ff = false; }
}

/* ---- the jump: the recorded save is written under the test mode's key, and the game's own Continue loads it ---- */
function devJump(i) {
  const b = DEVS.beats[i];
  if (!b) return;
  const from = b.of === undefined ? i : b.of, s = DEVS.beats[from];   // a beat inside a scene starts from its scene
  const first = DEVS.beats.findIndex(q => q.ch === s.ch && q.k === 'room');
  devListShow(false);
  if (PAUSE.open) pauseClose();
  if (NOTE.open) noteClose();
  localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 3, g: devState(from), start: devState(first < 0 ? from : first) }));
  if (!readSave()) throw new Error('The test mode could not write its save for beat ' + b.id + ' (is storage blocked?)');
  showTitle();
  titleContinue();
  devApply();
  if (s.x !== undefined) { pip.x = s.x; CAM.x = camFollow(); FADE.a = 0; FADE.to = 0; }   // a scene or a fight begins with the room already in view, as it does in play
  if (s.k === 'scene') playScene(s.id);
  else if (s.k === 'fight') { fightStart(s.id, false); if (DEVS.power !== null) F.power = DEVS.power; }
  if (b.sub) devFF(() => DEVS.sub >= b.sub || !RUN.it);     // on into the scene, to the beat
  DEVS.at = i;
  devLabel();
}
/* ---- snacks and power (Sprint 60): how many of this chapter's snacks count as eaten, and how many lights of power ---- */
function devChapterSnacks() { return Object.keys(TREATS).filter(t => TREATS[t].ch === G.chapter); }
function devApply() {
  if (UI.mode !== 'play') return;
  const all = devChapterSnacks();
  if (DEVS.snacks !== null) { G.treats = G.treats.filter(t => all.indexOf(t) < 0).concat(all.slice(0, DEVS.snacks)); saveGame(); }
  if (F.on) F.power = DEVS.power !== null ? DEVS.power : snacksEaten(F.def.ch);
  devLabel();
}
function devSnacks(d) { if (UI.mode !== 'play') return; DEVS.snacks = Math.max(0, Math.min(devChapterSnacks().length, (DEVS.snacks === null ? snacksEaten(G.chapter) : DEVS.snacks) + d)); devApply(); }
function devPower(d) { if (UI.mode !== 'play') return; DEVS.power = Math.max(0, Math.min(9, (DEVS.power === null ? (F.on ? F.power : snacksEaten(G.chapter)) : DEVS.power) + d)); devApply(); }
function devStep(d) { if (DEVS.beats.length) devJump(Math.max(0, Math.min(DEVS.beats.length - 1, DEVS.at + d))); }

function devSkip() {                                       // N
  if (UI.mode === 'card') devFF(() => UI.mode !== 'card');
  else if (RUN.it) { const id = RUN.id; devFF(() => RUN.id !== id); }
  else if (SEAL.on) devFF(() => !SEAL.on);
  else if (dialogue.active) devAnswer();
}
function devFightAt(phase) {                               // the fight again from a checkpoint: the arena as a reload at that phase gives it
  if (dialogue.active) devCloseNow();
  UI.textRun = 0; FREEZE.on = false;
  fightStat(F.def.id).phase = phase;
  fightStart(F.def.id, true);
}
function devWin() {                                        // K: the last phase's arena, and then the fight's own ending
  if (!F.on || SEAL.on || F.retry) return;
  devFightAt(fightPhases());
  F.def.finish();
}
function devPhase() {                                      // J
  if (!F.on || SEAL.on || F.retry) return;
  if (F.phase >= fightPhases()) devWin(); else devFightAt(F.phase + 1);
}

/* ---- what is on the page: a corner label, and the list ---- */
function devName(b) {
  const what = b.k === 'phase' ? 'phase ' + b.id.split(':')[1] + ' · ' + b.id.split(':')[0] : b.k === 'meal' ? 'meal ' + b.n : b.k === 'end' ? 'end of chapter ' + b.id : b.k + ' · ' + b.id + (b.again ? ' (a later run)' : '');
  return what;
}
function devLabel() {
  if (!DEVS.chip) return;
  const b = DEVS.beats[DEVS.at];
  DEVS.chip.textContent = !DEVS.beats.length ? 'DEV · no beats' : b ? 'DEV · ' + CHAPTERS[b.ch].num + ' · ' + devName(b) + ' · ' + (DEVS.at + 1) + '/' + DEVS.beats.length : 'DEV · ' + DEVS.beats.length + ' beats';
  if (DEVS.set) DEVS.set.textContent = UI.mode !== 'play' ? 'snacks and power: jump to a beat first' : 'snacks eaten in this chapter: ' + snacksEaten(G.chapter) + ' of ' + devChapterSnacks().length + (DEVS.snacks === null ? '' : ' (set)') + ' · power: ' + (DEVS.power !== null ? DEVS.power + ' (set)' : F.on ? F.power : 'as many as snacks');
}
function devListShow(open) {
  if (!DEVS.list || DEVS.open === open) return;
  DEVS.open = open;
  DEVS.list.style.display = open ? 'flex' : 'none';
  for (const k in keysHeld) keysHeld[k] = false;
  if (open) devSelect(Math.max(0, DEVS.at));
}
function devSelect(i) {
  DEVS.sel = Math.max(0, Math.min(DEVS.beats.length - 1, i));
  DEVS.list.querySelectorAll('.dev-row').forEach((r, k) => { r.classList.toggle('sel', k === DEVS.sel); r.classList.toggle('now', k === DEVS.at); });
  const row = DEVS.list.querySelectorAll('.dev-row')[DEVS.sel];
  if (row && row.scrollIntoView) row.scrollIntoView({ block: 'nearest' });
}
function devDo(fn) { try { fn(); } catch (err) { showError(err); } }
function devBuild() {
  const css = document.createElement('style');
  css.textContent =
    '#dev-chip{position:fixed;left:6px;top:6px;z-index:300;font:11px/1.2 ui-monospace,Menlo,monospace;color:#cfe;background:rgba(8,6,12,.78);border:1px solid #466;border-radius:3px;padding:3px 6px;cursor:pointer;user-select:none;-webkit-user-select:none}' +
    '#dev-list{position:fixed;inset:0;z-index:301;display:none;flex-direction:column;background:rgba(8,6,12,.94);color:#cde;font:13px/1.5 ui-monospace,Menlo,monospace}' +
    '#dev-bar{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-bottom:1px solid #355}' +
    '#dev-bar button{font:inherit;color:#cfe;background:#1c2a30;border:1px solid #466;border-radius:3px;padding:6px 10px}' +
    '#dev-rows{overflow:auto;flex:1;padding:4px 8px 24px}' +
    '.dev-ch{margin-top:10px;color:#fd7;letter-spacing:.08em}' +
    '.dev-row{padding:1px 6px;cursor:pointer;white-space:nowrap}.dev-row.now{color:#fff}.dev-row.sel{background:#2a4a52;color:#fff}';
  document.head.appendChild(css);
  DEVS.chip = document.createElement('div');
  DEVS.chip.id = 'dev-chip';
  DEVS.chip.addEventListener('click', (e) => { e.stopPropagation(); if (UI.mode !== 'gate') devListShow(!DEVS.open); });
  document.body.appendChild(DEVS.chip);
  DEVS.list = document.createElement('div');
  DEVS.list.id = 'dev-list';
  const bar = document.createElement('div'), rows = document.createElement('div');
  bar.id = 'dev-bar'; rows.id = 'dev-rows';
  for (const [label, fn] of [['◀ previous  [', () => devStep(-1)], ['next ▶  ]', () => devStep(1)], ['skip  N', devSkip], ['win the fight  K', devWin], ['next phase  J', devPhase], ['close  `', () => {}]]) {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.addEventListener('click', (e) => { e.stopPropagation(); devListShow(false); devDo(fn); });
    bar.appendChild(btn);
  }
  for (const [label, fn] of [['snacks −', () => devSnacks(-1)], ['snacks +', () => devSnacks(1)], ['power −', () => devPower(-1)], ['power +', () => devPower(1)]]) {   // these keep the list open
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.addEventListener('click', (e) => { e.stopPropagation(); devDo(fn); });
    bar.appendChild(btn);
  }
  DEVS.set = document.createElement('span');
  DEVS.set.style.cssText = 'align-self:center;color:#fd7';
  bar.appendChild(DEVS.set);
  let ch = 0;
  DEVS.beats.forEach((b, i) => {
    if (b.ch !== ch) { ch = b.ch; const h = document.createElement('div'); h.className = 'dev-ch'; h.textContent = CHAPTERS[ch].num + ' · ' + CHAPTERS[ch].place; rows.appendChild(h); }
    const r = document.createElement('div');
    r.className = 'dev-row';
    r.textContent = (b.of === undefined ? '' : '  ') + devName(b);
    r.addEventListener('click', (e) => { e.stopPropagation(); devDo(() => devJump(i)); });
    rows.appendChild(r);
  });
  DEVS.list.appendChild(bar); DEVS.list.appendChild(rows);
  document.body.appendChild(DEVS.list);
  devLabel();
}
function devOnKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey || UI.mode === 'gate') return;   // the gate takes its own first key
  const c = e.code, act = DEVS.open
    ? { ArrowUp: () => devSelect(DEVS.sel - 1), ArrowDown: () => devSelect(DEVS.sel + 1), PageUp: () => devSelect(DEVS.sel - 12), PageDown: () => devSelect(DEVS.sel + 12),
        Home: () => devSelect(0), End: () => devSelect(DEVS.beats.length), Enter: () => devJump(DEVS.sel), Backquote: () => devListShow(false), Escape: () => devListShow(false) }[c]
    : { Backquote: () => devListShow(true), BracketRight: () => devStep(1), BracketLeft: () => devStep(-1), KeyN: devSkip, KeyK: devWin, KeyJ: devPhase }[c];
  if (!act && !DEVS.open) return;                           // not one of ours: the game has it
  e.preventDefault(); e.stopImmediatePropagation();         // while the list is open the game hears no key at all
  if (act && !e.repeat || act && DEVS.open && /^(Arrow|Page)/.test(c)) devDo(act);
}
function devBoot() {
  devHooks((e) => { const i = DEVS.index[e.ch + ':' + e.kind + ':' + e.id]; if (i !== undefined) { DEVS.at = i; devLabel(); } });
  DEVS.update = update;
  globalThis.update = function (dt) { if (!DEVS.open) DEVS.update(dt); };   // time stands still while the list is open
  const start = fightStart;
  globalThis.fightStart = function (id, resume) { start(id, resume); if (DEVS.power !== null) F.power = DEVS.power; };   // a power that was set is kept through every attempt
  const tick = musicTick;
  globalThis.musicTick = function (dt) { if (!DEVS.ff) tick(dt); };          // and the music is not dragged through a skipped scene
  window.addEventListener('keydown', devOnKey, true);
  const s = document.createElement('script');
  s.src = 'dev-beats.js';
  const begin = () => {
    DEVS.beats = typeof DEV_BEATS === 'undefined' ? [] : DEV_BEATS;
    DEVS.beats.forEach((b, i) => { DEVS.index[devKey(b)] = i; });
    devBuild();
  };
  s.onload = begin; s.onerror = begin;
  document.head.appendChild(s);
}
if (DEV) devBoot();
