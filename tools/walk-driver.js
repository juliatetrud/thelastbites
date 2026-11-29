/* tools/walk-driver.js — the bot that plays the game for tools/walk.js.

   It is evaluated in the same scope as the game's script, so it calls the game's own functions
   (update, render, onKey …) and reads its own state (G, ROOM, F, SEAL …). It presses the same
   keys a player would, with these differences, each of which is a deliberate test aid:
     - it answers narration at once and always takes the first choice;
     - in a fight it first tests the retry, then cannot be hurt, and wins by calling the fight's
       own cheat(), which must grant an opening through the same code a real trick uses;
     - it presses the lit arrow in a chant (after one deliberate miss).

   It fails, loudly, on: any exception; Pip leaving the room; narration, a scene or a fight that
   never ends; a room edge never crossed; a scene never played; a fight never won; a chapter whose
   meal is not in the notebook; a retry slower than two seconds; a save that does not resume. */

const DT = 1 / 30;
const WALK_DENSE = 8;                                      // Sprint 55: the chapters whose rooms have had the denser pass. Raise it as each chapter is done
const WALK = { frames: 0, edges: {}, rooms: {}, epoch: {}, doors: {}, looked: 0, taken: 0, wayOut: 0, held: 0, requit: {}, toyed: {}, possessed: 0, retries: 0, seals: 0, saves: 0, notes: [], gentle: false, sinceProgress: 0, sig: '' };

function tick(n) {
  for (let i = 0; i < (n || 1); i++) {
    advanceTimers(DT * 1000);
    const inScene = UI.mode === 'play' && !!RUN.it;
    update(DT);
    render(NOW);
    WALK.frames++;
    musicCheck();
    if (inScene && !RUN.it && UI.mode === 'play' && TRANS.on && !TRANS.swapped) {   // a scene has just ended by sending Pip elsewhere
      const d = readSave();
      if (!d || d.g.room !== TRANS.to) throw new Error('A scene ended on the way to ' + TRANS.to + ', but the save is in ' + (d ? d.g.room : 'no room'));
      WALK.wayOut++;
    }
    if (UI.mode === 'play' && ROOM) {
      if (!isFinite(pip.x) || pip.x < ROOM.minX - 60 || pip.x > ROOM.maxX + 60) throw new Error('Pip is lost: x = ' + pip.x + ' in room ' + ROOM.id);
      if (!isFinite(pip.float.altitude) || pip.float.altitude < 0 || pip.float.altitude > FLOAT_MAX_ALT + 1) throw new Error('Pip’s altitude is ' + pip.float.altitude + ' in room ' + ROOM.id);
      if (!isFinite(CAM.x)) throw new Error('The camera is lost in room ' + ROOM.id);
    }
  }
}
function where() {
  return 'mode ' + UI.mode + ', chapter ' + G.chapter + ', room ' + (ROOM ? ROOM.id : '-') + ', pip.x ' + Math.round(pip.x) +
    (RUN.it ? ', scene ' + RUN.id : '') + (F.on ? ', fight ' + F.def.id + ' state ' + F.state + ' phase ' + F.phase + ' marks ' + F.marks : '') +
    (SEAL.on ? ', seal step ' + SEAL.step : '') + (dialogue.active ? ', narration ' + (dialogue.node ? dialogue.node.id : '?') : '');
}

/* ---- fights ---- */
const FOUGHT = {};
function driveFight() {
  const id = F.def.id, st = FOUGHT[id] || (FOUGHT[id] = { t: 0, retried: false, resumed: false, props: false, edge: false, cheats: 0, sinceCheat: 0 });
  if (typeof F.def.cheat !== 'function') throw new Error('Fight ' + id + ' has no cheat() for the walk to win it with');
  st.t += DT;
  if (st.t > 400) throw new Error('Fight ' + id + ' ran for 400 seconds without ending (' + where() + ')');
  if (F.retry) return;
  if (!/^p\d/.test(F.state)) return;                       // entrances, tangles and exits play themselves
  if (!st.edge) {                                          // once: lean on the arena's left end. Nobody walks out of a fight
    st.edge = true;
    const room = ROOM.id;
    pip.x = F.def.arena.minX; keysHeld.ArrowLeft = true; tick(20); keysHeld.ArrowLeft = false;
    if (ROOM.id !== room || TRANS.on) throw new Error('Pip walked out of fight ' + id + ' through the left of ' + room);
    WALK.held++;
    return;
  }
  if (!WALK.gentle && !st.props) {                         // once: slip into every prop in the arena, trick it, slip out
    st.props = true;
    for (const p of PROPS.slice()) {
      if (!F.on || p.locked || p.spent > 0) continue;
      if (!isFree() || !/^p\d/.test(F.state)) break;         // a trick has started something (a riddle, a stagger): the rest can wait
      POSS.cool = 0;
      pip.x = p.x; pip.float.altitude = clamp(FLOOR_Y - p.y - 18, 0, floatCap());
      onKey('ArrowUp');
      if (POSS.prop !== p) throw new Error('Could not possess ' + p.id + ' in fight ' + id + ' while standing on it');
      tick(3); onKey('Space'); tick(20);
      if (POSS.prop) { onKey('ArrowDown'); if (POSS.prop) throw new Error('Could not leave ' + p.id); }
      WALK.possessed++;
      tick(5);
    }
    return;
  }
  if (!WALK.gentle && !st.retried && st.t > 3) {           // once: lose on purpose and time the retry
    st.retried = true;
    const t0 = WALK.frames;
    F.hurtT = 0; POSS.cool = 0;
    loseStrength(999);
    if (!F.retry) throw new Error('Strength reached 0 in fight ' + id + ' and no retry began');
    while (F.retry) tick(1);
    const secs = (WALK.frames - t0) * DT;
    if (secs > 2) throw new Error('The retry in fight ' + id + ' took ' + secs.toFixed(2) + ' s; the limit is 2 s');
    if (F.phase !== 1 || F.marks !== 0 || pip.stomach.value !== pip.stomach.max) throw new Error('After a retry, fight ' + id + ' is not back at its start');
    WALK.retries++;
    return;
  }
  if (!WALK.gentle && st.retried && !st.resumed) {         // once: leave to the title in the middle of the fight and come back
    st.resumed = true;
    showTitle();
    titleContinue();
    if (!F.on || F.def.id !== id || F.phase !== 1) throw new Error('Leaving during fight ' + id + ' did not resume at its start (' + where() + ')');
    WALK.saves++;
    return;
  }
  F.hurtT = Math.max(F.hurtT, 0.2);                        // from here the bot cannot be hurt
  st.sinceCheat += DT;
  if (st.sinceCheat > 1.2) {
    st.sinceCheat = 0;
    if (F.def.cheat()) st.cheats++;
  }
}

/* ---- everything that is not walking: narration, cards, seals, fights, scenes ---- */
function settle() {
  let missed = false;
  for (let i = 0; i < 40000; i++) {
    if (UI.mode === 'gate') { onKey('Space'); tick(2); continue; }
    if (UI.mode === 'title' || UI.mode === 'end' || UI.mode === 'credits') return;
    if (PAUSE.open || NOTE.open) throw new Error('A menu was left open');
    if (dialogue.active) {
      if (dialogue.closing) { tick(1); continue; }
      if (dialogue.showingChoices) confirmChoice(0); else onKey('Space');
      tick(1);
      continue;
    }
    if (UI.mode === 'card') { if (CARD.said) onKey('Space'); tick(2); continue; }
    if (UI.wantKey) { if (!UI.wantHint) throw new Error('A scene waits for ' + UI.wantKey + ' without a hint'); onKey('Space'); if (!UI.wantKey) throw new Error('Space answered a wait for ' + UI.wantKey); onKey(UI.wantKey); tick(1); continue; }
    if (SEAL.on) {
      if (SEAL.step === 'chant') {
        if (!missed && SEAL.idx === 1) { missed = true; onKey(ARROWS[(SEAL.seq[1] + 1) % 4]); if (SEAL.idx !== 0) throw new Error('A wrong arrow did not restart the chant'); }
        else onKey(ARROWS[SEAL.seq[SEAL.idx]]);
      }
      tick(2);
      continue;
    }
    if (F.on) { driveFight(); tick(1); continue; }
    if (RUN.it || TRANS.on || FREEZE.on) { tick(1); continue; }
    return;
  }
  throw new Error('The game never came back to the player (' + where() + ')');
}

/* ---- walking ---- */
function walkTo(x) {
  const key = x < pip.x ? 'ArrowLeft' : 'ArrowRight', room = ROOM;
  keysHeld[key] = true;
  for (let i = 0; i < 3000; i++) {
    if (UI.mode !== 'play' || ROOM !== room || !isFree() || POSS.prop) break;
    if (key === 'ArrowLeft' ? pip.x <= x + 1 : pip.x >= x - 1) break;
    tick(1);
  }
  keysHeld[key] = false;
}
function crossEdge(room, side) {                           // walk off one side of a room; true if it led somewhere
  const key = side === 'left' ? 'ArrowLeft' : 'ArrowRight';
  walkTo(side === 'left' ? room.minX + 20 : room.maxX - 20);
  for (const k in keysHeld) keysHeld[k] = false;
  tick(2);                                                 // let go, so the edge takes a fresh press
  keysHeld[key] = true;
  for (let i = 0; i < 900 && UI.mode === 'play' && ROOM === room && !dialogue.active && !RUN.it && !F.on; i++) tick(1);
  keysHeld[key] = false;
  if (ROOM !== room) { WALK.edges[room.id + ':' + side] = 'crossed'; return true; }
  if (dialogue.active && dialogue.node && /^gate-/.test(dialogue.node.id) && !WALK.edges[room.id + ':' + side]) WALK.edges[room.id + ':' + side] = '';
  return false;
}
function progressSig() {
  return Object.keys(G.done).length + '/' + JSON.stringify(G.flags) + '/' + G.meals.length + '/' + G.treats.length + '/' + G.jars.length + '/' + G.chapter + '/' + Object.keys(G.seen).length;
}
function tryProps(room, toysOnly) {                         // each thing that can be slipped into, once: in, its trick, out. false if the room was left
  for (const p of PROPS.slice()) {
      if (ROOM !== room || UI.mode !== 'play' || !isFree() || F.on) return false;
      if (p.locked || p.spent > 0 || WALK.toyed[p.id] || (toysOnly && !p.toy)) continue;
      WALK.toyed[p.id] = true;
      for (let k = 0; k < 4 && Math.abs(pip.x - p.x) > 4; k++) { walkTo(p.x); settle(); if (ROOM !== room || !isFree()) return false; }
      if (Math.abs(pip.x - p.x) > 4) { delete WALK.toyed[p.id]; continue; }   // something stands in the way for now (a gate, the dark): come back to it
      POSS.cool = 0;
      pip.float.altitude = clamp(FLOOR_Y - p.y - 18, 0, floatCap());
      onKey('ArrowUp');
      if (POSS.prop !== p) throw new Error('In ' + room.id + ', prop ' + p.id + ' could not be possessed from the floor below it (' + where() + ')');
      tick(3); onKey('Space'); tick(20);
      if (p.toy && !(p.n > 0)) throw new Error('The toy ' + p.id + ' in ' + room.id + ' did nothing when tricked');
      if (POSS.prop) onKey('ArrowDown');
      WALK.possessed++;
      tick(5); settle();
    }

  return true;
}
function chores() {                                        // look at everything, take every treat, try every prop
  const room = ROOM;
  if (!tryProps(room, true)) return;                       // toys first: they change nothing, and a scene may end the chapter before there is another chance
  for (const tr of treatsHere().slice()) {
    if (ROOM !== room || UI.mode !== 'play') return;
    for (let k = 0; k < 4 && Math.abs(pip.x - tr.x) > 16; k++) { walkTo(tr.x); settle(); if (ROOM !== room || UI.mode !== 'play') return; }
    if (!isFree() || Math.abs(pip.x - tr.x) > 16) continue;
    onKey('ArrowDown');
    if (G.treats.indexOf(tr.id) < 0) throw new Error('Taking ' + tr.id + ' in ' + room.id + ' did nothing');
    WALK.taken++;
    tick(50); settle();
  }
  for (const p of (room.props || []).slice()) {
    if (ROOM !== room || UI.mode !== 'play' || afterOwed()) return;   // in the beat after a fight nothing answers; the main loop waits it out
    if (p.when && !p.when()) continue;
    const more = p.again && p.again();
    if (G.seen[p.id] && !more && !p.go) continue;
    if ((p.go || p.down || more) && WALK.epoch[room.id + p.id] === WALK.sig) continue;     // doors, plates and long stories: once per step of progress
    WALK.epoch[room.id + p.id] = WALK.sig;
    for (let k = 0; k < 4 && Math.abs(pip.x - p.x) > 3; k++) {    // right up to it (two things can stand close together, and Up goes to the nearer); a scene on the way stops Pip short, and he carries on after it
      walkTo(p.x); settle();
      if (ROOM !== room || UI.mode !== 'play' || !isFree() || afterOwed()) return;   // a fight on the way, and won: the main loop waits out the beat after it
    }
    if (Math.abs(pip.x - p.x) > 20) continue;              // something still stands in the way; he will be back
    onKey(p.down ? 'ArrowDown' : 'ArrowUp');
    if (p.go) { settle(); if (ROOM !== room) { WALK.doors[room.id + ':' + p.id] = true; return; } continue; }
    if (POSS.prop) { onKey('Space'); tick(10); if (POSS.prop) onKey('ArrowDown'); settle(); WALK.notes.push('In ' + room.id + ', looking at ' + p.id + ' slipped into a prop first'); continue; }
    if (TRANS.on) { settle(); return; }                    // it was a way out, and Pip has taken it
    if (!dialogue.active && !RUN.it) throw new Error('Looking at ' + p.id + ' in ' + room.id + ' did nothing (' + where() + '; free ' + isFree() + ', gentle ' + WALK.gentle + ', fight on ' + F.on + ' ' + F.state + ', after owed ' + afterOwed() + ', seen ' + !!G.seen[p.id] + ')');
    WALK.looked++;
    settle();
  }
  tryProps(room, false);
}
function playThrough() {
  const tries = {};
  for (let guard = 0; guard < 4000; guard++) {
    settle();
    if (UI.mode !== 'play') return;
    const sig = progressSig();
    if (sig !== WALK.sig) { WALK.sig = sig; WALK.sinceProgress = 0; for (const k in tries) delete tries[k]; }
    if (++WALK.sinceProgress > 60) throw new Error('No progress after 60 moves (' + where() + '; done ' + Object.keys(G.done).filter(k => k.indexOf('ch' + G.chapter) === 0 || k.indexOf('fight') === 0).join(',') + '; free ' + isFree() + '; flags ' + JSON.stringify(G.flags).slice(-260) + ')');
    const room = ROOM;
    WALK.rooms[room.id] = (WALK.rooms[room.id] || 0) + 1;
    if (afterOwed()) {                                     // a won fight's after-scene is about to play here: stand still for it
      const sc = afterOwed();
      if (!WALK.gentle && !WALK.requit[sc]) {              // once per fight: quit to the title in that beat and come back. The scene must still be owed, and play
        WALK.requit[sc] = true;
        showTitle(); titleContinue();
        if (UI.mode !== 'play' || ROOM !== room || afterOwed() !== sc) throw new Error('Quitting in the beat after a fight lost its scene ' + sc + ' (' + where() + ')');
        tick(60); settle();
        if (!G.done[sc]) throw new Error('After a quit and Continue, ' + sc + ' did not play (' + where() + ')');
        WALK.saves++;
        continue;
      }
      tick(40); continue;
    }
    chores();
    settle();
    if (UI.mode !== 'play' || ROOM !== room) continue;
    const sides = ['right', 'left'].filter(s => room.exits && room.exits[s]);
    // an open edge never yet crossed comes first, so every edge is walked; then whatever the room still holds; then onward
    const fresh = sides.filter(s => WALK.edges[room.id + ':' + s] !== 'crossed' && !tries[room.id + s] && !(room.exits[s].gate && room.exits[s].gate()));
    const tr = (room.triggers || []).find(t => !tries['t' + room.id + t.x0] && (t.scene ? !G.done[t.scene] : t.fight ? !G.done['fight-' + t.fight] : false) && (!t.when || t.when()));
    if (!fresh.length && tr) { tries['t' + room.id + tr.x0] = true; walkTo((tr.x0 + tr.x1) / 2); tick(2); continue; }
    if (!sides.length && progressSig() !== sig) continue;                                   // a closed room, but something just changed: look round again
    if (!sides.length) throw new Error('Room ' + room.id + ' has nothing left to do and no way out (' + where() + '; flags ' + JSON.stringify(G.flags) + '; done ' + Object.keys(G.done).filter(k => k.indexOf('ch' + G.chapter) === 0) + ')');
    const shut = s => (room.exits[s].gate && room.exits[s].gate() ? 1 : 0);                 // an open way first, then the one tried least
    sides.sort((a, b) => (shut(a) - shut(b)) || ((tries[room.id + a] || 0) - (tries[room.id + b] || 0)));
    fresh.sort((a, b) => (WALK.rooms[room.exits[b].to] ? 1 : 0) - (WALK.rooms[room.exits[a].to] ? 1 : 0));   // of two untried ways, the one that leads back first: a room entered by a door still has its own way out walked
    const side = fresh.length ? fresh[0] : sides[0];
    tries[room.id + side] = (tries[room.id + side] || 0) + 1;
    if (!crossEdge(room, side)) continue;
    const back = side === 'right' ? 'left' : 'right', here = ROOM;                           // a way that leads straight back is walked there and back at once
    settle();
    if (UI.mode === 'play' && ROOM === here && here.exits && here.exits[back] && here.exits[back].to === room.id && WALK.edges[here.id + ':' + back] !== 'crossed' && !(here.exits[back].gate && here.exits[back].gate())) {
      if (crossEdge(here, back)) { settle(); if (UI.mode === 'play' && ROOM === room) crossEdge(room, side); }
    }
  }
  throw new Error('The walk did not finish (' + where() + ')');
}

/* ---- the menus and the save, tried once ---- */
function sideChecks() {
  settle();
  if (UI.mode !== 'play') return;
  const room = ROOM.id;
  pauseOpen();
  if (!PAUSE.open) throw new Error('The pause menu did not open');
  pauseKey('ArrowDown'); pauseKey('Space');                // Gentle on
  if (!SET.gentle) throw new Error('Gentle mode did not switch on from the pause menu');
  pauseKey('Space');                                       // and off again
  pauseKey('ArrowDown'); pauseKey('ArrowLeft'); pauseKey('ArrowRight');
  pauseKey('ArrowDown'); pauseKey('ArrowLeft'); pauseKey('ArrowRight');
  pauseKey('Escape');
  if (PAUSE.open) throw new Error('The pause menu did not close');
  noteOpen();
  if (!NOTE.open) throw new Error('The notebook did not open');
  onKey('Tab');
  if (NOTE.open) throw new Error('The notebook did not close');
  showTitle();                                             // leave to the title and come back
  if (UI.mode !== 'title') throw new Error('Back to the title did not reach the title');
  titleContinue();
  settle();
  if (UI.mode !== 'play' || ROOM.id !== room) throw new Error('Continue did not come back to room ' + room + ' (' + where() + ')');
  WALK.saves++;
  restartChapter();                                        // Restart Chapter, in place
  if (G.chapter !== 1 || Object.keys(G.done).length || Object.keys(G.flags).length) throw new Error('Restart Chapter did not put the chapter back to its start (' + where() + ')');
  settle();
  if (UI.mode !== 'play') throw new Error('Restart Chapter did not come back to play (' + where() + ')');
}

/* ---- the run ---- */
/* Sprint 56: the music map. Every frame, the player that should be sounding holds the wanted slot's file and has been
   started, and only one player is on its way up; once a change has had its 1.2 seconds, the other one is silent and stopped. */
function musicCheck() {
  const slot = MUSIC[MUS.want], file = slot && slot.file ? AUDIO_DIR + slot.file : null;
  if (MUS.want !== 'none') WALK.slots[MUS.want] = true;
  if (MUS.was !== MUS.want) return;                        // asked for since the last frame: the game has not acted on it yet
  for (let i = 0; i < 2; i++) {
    const el = MUS.els[i], on = file && i === MUS.on;
    if (!(MUS.v[i] >= 0 && MUS.v[i] <= 1)) throw new Error('Music volume out of range: ' + MUS.v[i]);
    if (on && (MUS.file[i] !== file || el.src !== file || el.paused)) throw new Error('Slot ' + MUS.want + ' is wanted, but its player holds ' + MUS.file[i] + (el.paused ? ' and is stopped' : ''));
    if (!on && MUS.to[i] !== 0) throw new Error('A music player that is not wanted is still being turned up (' + MUS.want + ')');
    if (MUS.t > 1.4 && (on ? Math.abs(el.volume - SET.music * (slot.vol || 1)) > 0.001 : MUS.v[i] !== 0 || !el.paused)) throw new Error('1.4 seconds after a change to ' + MUS.want + ', player ' + i + ' has not settled');
  }
}
function fullRun(gentle) {
  WALK.gentle = gentle;
  WALK.rooms = {}; WALK.epoch = {}; WALK.edges = {}; WALK.doors = {}; WALK.toyed = {}; WALK.slots = {}; WALK.sig = ''; WALK.sinceProgress = 0;   // each run starts knowing nothing
  STORE = {};
  SET.gentle = gentle;
  for (const k in FOUGHT) delete FOUGHT[k];
  if (UI.mode !== 'gate') showTitle();
  settle();
  if (UI.mode !== 'title') throw new Error('The game did not reach its title (' + where() + ')');
  if (TITLE.items.length < 2) throw new Error('The title menu has no entries');
  onKey('ArrowDown'); onKey('ArrowUp');
  aboutShow(true); onKey('Space');
  if (TITLE.about) throw new Error('The About panel did not close');
  TITLE.items[0][1]();                                     // Play
  if (!gentle && CHAPTERS[1]) sideChecks();
  playThrough();
  const built = CHAPTERS.length - 1, want = built >= 8 ? 'credits' : 'end';
  if (UI.mode !== want) throw new Error('The game ended in mode ' + UI.mode + ', not ' + want);
  for (let n = 1; n <= built; n++) if (G.meals.indexOf(n) < 0) throw new Error('Chapter ' + n + ' finished without its meal in the notebook');
  for (const id in SCENES) if (!G.done[id]) throw new Error('Scene ' + id + ' was never played to its end');
  for (const id in FIGHTS) if (!G.done['fight-' + id]) throw new Error('Fight ' + id + ' was never won');
  if (!G.flags.radio || !G.flags.paged) throw new Error('The hand radio was never pocketed, or never used at the cart');
  for (const id in MUSIC) if (!WALK.slots[id]) throw new Error('The music slot ' + id + ' was never asked for in a whole playthrough');
  if (!gentle) {
    for (const id in ROOMS) for (const side of ['left', 'right']) {
      if (ROOMS[id].exits && ROOMS[id].exits[side] && WALK.edges[id + ':' + side] !== 'crossed') throw new Error('Room edge never crossed: ' + id + ' ' + side);
    }
    for (const id in ROOMS) {
      if ((ROOMS[id].props || []).length < 3) throw new Error('Room ' + id + ' has fewer than three things to look at');
      if (ROOMS[id].ch <= WALK_DENSE) {                    // Sprint 55, chapter by chapter: five things to look at, two toys to slip into
        const looks = ROOMS[id].props.filter(p => !p.go).length, toys = (ROOMS[id].possess || []).filter(p => p.toy).length;
        if (looks < 5) throw new Error('Room ' + id + ' has ' + looks + ' things to look at; Sprint 55 asks for five');
        if (toys < 2) throw new Error('Room ' + id + ' has ' + toys + ' toys to slip into; Sprint 55 asks for two');
        for (const t of ROOMS[id].possess.filter(p => p.toy)) if (!WALK.toyed[t.id]) throw new Error('The toy ' + t.id + ' in ' + id + ' was never slipped into and tricked');
      }
      for (const p of ROOMS[id].props) if (!G.seen[p.id]) WALK.notes.push('Never looked at: ' + p.id + ' in ' + id);
    }
    for (const id in TREATS) if (G.treats.indexOf(id) < 0) WALK.notes.push('Never taken: ' + id);
    for (let n = 1; n <= built; n++) {
      const count = Object.keys(TREATS).filter(id => TREATS[id].ch === n).length;
      if (count < 3 || count > 6) throw new Error('Chapter ' + n + ' has ' + count + ' treats; the rule is 3 to 6');
    }
  }
  onKey('Space');                                          // back to the title from the last card
  if (UI.mode !== 'title') throw new Error('The last card did not return to the title');
  if (built >= 8 && readSave()) throw new Error('Finishing the game left a save behind: Continue would lead nowhere');
}

if (CHAPTERS.length === 1) throw new Error('No chapter is built');
fullRun(false);
const first = { frames: WALK.frames, rooms: Object.keys(ROOMS).length };
fullRun(true);
print('WALK OK');
print('  chapters built: ' + (CHAPTERS.length - 1) + ' · rooms: ' + first.rooms + ' · scenes: ' + Object.keys(SCENES).length + ' · fights: ' + Object.keys(FIGHTS).length);
print('  looked at ' + WALK.looked + ' things · took ' + WALK.taken + ' treats · possessed ' + WALK.possessed + ' props · ' + WALK.retries + ' retries timed · ' + WALK.saves + ' save resumes');
print('  ' + WALK.held + ' fights leaned on at the edge · ' + WALK.wayOut + ' saves checked on the way out of a room');
print('  normal run: ' + (first.frames * DT / 60).toFixed(1) + ' game-minutes at the bot’s pace · gentle run: ' + ((WALK.frames - first.frames) * DT / 60).toFixed(1) + ' · ' + DRAW_CALLS + ' draw calls checked');
for (const n of WALK.notes) print('  note: ' + n);
