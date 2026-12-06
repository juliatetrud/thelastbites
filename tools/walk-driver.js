/* tools/walk-driver.js — the bot that plays the game for tools/walk.js.

   It is evaluated in the same scope as the game's script, so it calls the game's own functions
   (update, render, onKey …) and reads its own state (G, ROOM, F, SEAL …). It presses the same
   keys a player would, with these differences, each of which is a deliberate test aid:
     - it answers narration at once and always takes the first choice;
     - in a fight it cannot be hurt. It wins every fight twice, in each mode, by calling the
       fight's own cheat(), which must grant an opening through the same code a real trick uses:
       first with none of the chapter's snacks eaten and no special move, then again from the
       moment before the fight with every one of them eaten, using each special move that fight
       has. In that second round it also loses on purpose three times, to test the retry, the
       checkpoint and the Gentle offer;
     - it presses the lit arrow in a chant (after one deliberate miss).

   It fails, loudly, on: any exception; Pip leaving the room; narration, a scene or a fight that
   never ends; a room edge never crossed; a scene never played; a fight never won; a chapter whose
   meal is not in the notebook; a retry slower than two seconds, or one that does not come back at
   the start of the phase it was lost in; a phase without its one hint line; a Gentle offer that
   comes early, late or twice; a save that does not resume; a ship visit between ports that is not
   crossed, has fewer than three new things to look at, loses its place on a quit, or whose hand-off
   is not said in Henrik's kitchen; a chapter card that speaks. */

const DT = 1 / 30;
/* The locks (2 Dec 2026, issue #166): Julia's ruled behaviours, written down in tools/locks.json. Most are tried by
   tools/locks-driver.js. Three can only be seen on a whole playthrough, and are tried here, on every frame of every walk:
   the drone's rooms, the radio in his pocket, and the last lines of the game. A lock changes only when Julia's request
   says to change that ruling. */
const LOCKS = JSON.parse(readFile('tools/locks.json'));
function lockBroken(ruling, what) { return new Error('LOCK BROKEN: ' + what + '\n  It protects: ' + ruling + '\n  A lock changes only when Julia’s request says to change that ruling (tools/locks.json).'); }
function lockTick() {
  const room = ROOM ? (CUT.on ? CUT.keep.room : ROOM) : null;
  if (MUS.want === 'dark' && (!room || LOCKS.music.drone.indexOf(room.id) < 0)) throw lockBroken(LOCKS.music.ruling, 'the drone is asked for in ' + (room ? room.id : 'no room') + '. It plays only in: ' + LOCKS.music.drone.join(', '));
  if (UI.mode === 'play' && room && G.chapter === 1 && !G.flags.radio && room.id !== 'ch1_hall' && room.id !== 'ch1_gp') throw lockBroken(LOCKS.radio.ruling, 'Pip is in ' + room.id + ' without the radio. It must not be possible to leave it upstairs');
  if (UI.mode === 'play' && room && G.flags.paged && !WALK.pagedIn) WALK.pagedIn = room.id;   // where he was standing when the call was made
  if (RUN.id === 'ch8_epilogue' && !WALK.epilogueAfter) WALK.epilogueAfter = G.done.ch8_last_bite ? 'yes' : 'no';
  if (dialogue.active && dialogue.node && dialogue.node !== WALK.lockNode && RUN.id) {
    WALK.lockNode = dialogue.node;
    const l = dialogue.node.lines[dialogue.node.lines.length - 1];
    WALK.lastSaid[RUN.id] = [(l.speaker ? l.speaker + '| ' : '') + l.text, room ? room.id : '?'];
    if (RUN.id === 'ch8_last_bite' || RUN.id === 'ch8_epilogue') for (const q of dialogue.node.lines) WALK.endSaid.push((q.speaker ? q.speaker + '| ' : '') + q.text);
  }
}
function lockEnd() {                                       // at the end of a whole playthrough
  const F = LOCKS.finalLine, E = LOCKS.epilogue, epi = WALK.lastSaid.ch8_epilogue, fin = F.speaker + '| ' + F.text, at = WALK.endSaid.indexOf(fin);
  if (WALK.pagedIn !== 'ch1_corridor') throw lockBroken(LOCKS.radio.ruling, 'the call to the janitor was made in ' + WALK.pagedIn + ', not from his pocket at the cart');
  if (at < 0 || WALK.endSaid.lastIndexOf(fin) !== at) throw lockBroken(F.ruling, 'the final line was ' + (at < 0 ? 'not said' : 'said twice') + ' at the last bite: ' + fin);
  if (WALK.endSaid.slice(at + 1).some(l => l.indexOf(F.speaker + '| ') === 0)) throw lockBroken(F.ruling, F.speaker + ' speaks again after the final line. It is the last thing he says');
  if (WALK.epilogueAfter !== 'yes') throw lockBroken(E.ruling, 'the epilogue did not come after the final line');
  if (!epi || epi[0] !== E.lastLine || epi[1] !== E.room) throw lockBroken(E.ruling, 'the game should end in ' + E.room + ' on ' + E.lastLine + '; it ended ' + (epi ? 'in ' + epi[1] + ' on ' + epi[0] : 'with no epilogue'));
}
/* The eye states (2 Dec 2026, issue #167), watched on every frame: "don't be suspicious" plays at most once in a visit
   to a room, only beside somebody marked for it, never in a fight, and with Julia's words exactly; and over a whole
   walk every state is seen. */
const enterRoomWas = enterRoom;
enterRoom = function (id, entry) { WALK.susHere = 0; return enterRoomWas(id, entry); };   // a visit to a room begins here
function eyeTick() {
  if (UI.mode !== 'play' || !ROOM) { WALK.susWas = false; return; }
  const room = CUT.on ? CUT.keep.room : ROOM;
  if (SUS.on && !WALK.susWas) {
    if (++WALK.susHere > 1) throw new Error('“don’t be suspicious” played twice in one visit to ' + room.id);
    if (!SUS.who || !SUS.who.sneak) throw new Error('He went on tiptoe in ' + room.id + ' beside nobody marked for it');
    if (document.getElementById('pip-whisper').textContent !== 'don’t be suspicious. don’t be suspicious') throw new Error('The whisper is not Julia’s line, word for word');
    WALK.sus[room.id] = (WALK.sus[room.id] || 0) + 1;
  }
  if (SUS.on && F.on) throw new Error('He is on tiptoe in a fight (' + room.id + ')');
  if (SUS.on && susPace() > 0.8) throw new Error('On tiptoe he is not slower than his walk');
  WALK.susWas = SUS.on;
  const k = pipEyeNow();
  if (k) WALK.eyes[k] = (WALK.eyes[k] || 0) + 1;
}
function sleepyCheck() {                                   // twenty seconds with no key: sleepy. Any key: awake
  for (const k in keysHeld) keysHeld[k] = false;
  tick(Math.round(19 / DT));
  if (pipEyeNow() === 'sleepy') throw new Error('Pip was sleepy after nineteen seconds; the rule is about twenty');
  tick(Math.round(2 / DT));
  if (pipEyeNow() !== 'sleepy') throw new Error('Pip was not sleepy after twenty-one seconds with no key pressed');
  onKey('ShiftLeft'); tick(1);
  if (pipEyeNow() === 'sleepy') throw new Error('A key did not wake Pip');
}
const WALK_DENSE = 8;                                      // Sprint 55: the chapters whose rooms have had the denser pass. Raise it as each chapter is done
const WALK = { frames: 0, edges: {}, rooms: {}, epoch: {}, doors: {}, looked: 0, taken: 0, wayOut: 0, held: 0, requit: {}, toyed: {}, possessed: 0, retries: 0, seals: 0, saves: 0, notes: [], gentle: false, sinceProgress: 0, sig: '', pulsed: 0, offers: 0, hints: 0, hintNode: null, ship: {}, handoffs: {}, rounds: false, treatsReal: null, moved: { slip: 0, charge: 0, push: 0 }, moveHints: 0 };

/* ---- Sprint 58: the test mode's beats, recorded on this bot's own route (the Normal run) ----
   game/dev.js says what a beat is (devHooks). Here each one is kept the first time it happens in its chapter: for a
   room, a scene, a fight and a phase, what changed in the saved game since the beat before; for a beat inside a scene,
   which scene and how far into it. Nothing is written by hand: a jump in the test mode loads what this bot's game held. */
const REC = { on: false, beats: [], at: {}, prev: {}, proof: {}, scene: -1, meals: {}, fresh: [], run: null };
function recDiff(a, b, path, out) {                        // every place b differs from a: [path, value], or [path] where b has no such key
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    for (const k in b) recDiff(a[k], b[k], path.concat(k), out);
    for (const k in a) if (!(k in b)) out.push([path.concat(k)]);
  } else if (JSON.stringify(a) !== JSON.stringify(b)) out.push([path, b]);
}
function recCanon(o) { return o && typeof o === 'object' && !Array.isArray(o) ? '{' + Object.keys(o).sort().map(k => JSON.stringify(k) + ':' + recCanon(o[k])).join(',') + '}' : JSON.stringify(o); }
function recState() {                                      // the saved game as it stands
  const g = clone(G);
  for (const id in g.fstat) { g.fstat[id].lost = 0; g.fstat[id].asked = false; }   // the losses this bot takes on purpose are its own business, not the story's
  if (WALK.treatsReal) g.treats = WALK.treatsReal.slice();  // and so are the snacks it puts aside or is handed for its two rounds of a fight
  return g;
}
function recKeep(b, g) {
  b.d = []; recDiff(REC.prev, g, [], b.d); REC.prev = g;
  devPatch(REC.proof, b.d);                                // the changes, put back together, must be the game that was saved
  if (recCanon(REC.proof) !== recCanon(g)) throw new Error('The recorded changes for beat ' + devKey(b) + ' do not rebuild its saved game');
  REC.at[devKey(b)] = REC.beats.length;
  REC.beats.push(b);
}
function recEmit(e) {
  if (!REC.on) return;
  const key = e.ch + ':' + e.kind + ':' + e.id, seen = key in REC.at;
  const b = { k: e.kind, id: e.id, ch: e.ch, room: ROOM ? ROOM.id : null };
  if (e.kind === 'scene') {                                // a scene played a second time (Henrik's stories come a run at a time) is kept only if something new happens in it
    b.x = Math.round(pip.x);
    REC.scene = seen ? -1 : REC.beats.length;
    REC.run = seen ? { b, g: recState() } : null;
  }
  if (seen) return;
  if (e.sub) {                                             // inside a scene: reached by playing that scene from its start
    if (REC.scene < 0 && REC.run && REC.run.b.id === RUN.id) { REC.run.b.again = true; REC.scene = REC.beats.length; recKeep(REC.run.b, REC.run.g); REC.run = null; }
    const sc = REC.beats[REC.scene];
    if (!sc || sc.k !== 'scene' || sc.id !== RUN.id) throw new Error('The beat ' + key + ' happened outside the scene the recorder is in (' + where() + ')');
    b.of = REC.scene; b.sub = e.sub; b.raw = e.raw;
    REC.fresh.push(b);                                     // where it leaves the game is read when this frame is over (a scene may do two things in one instant)
    REC.at[key] = REC.beats.length;
    REC.beats.push(b);
  } else {
    if (e.kind === 'fight') b.x = Math.round(pip.x);
    recKeep(b, recState());
  }
}
function recTick() {                                       // a meal: the dish held up in the scene where it is eaten
  if (!REC.on) return;
  for (const b of REC.fresh) { b.room = ROOM ? ROOM.id : null; if (UI.mode !== 'play') b.m = UI.mode; }
  REC.fresh.length = 0;
  for (const n of G.meals) if (!REC.meals[n]) {
    REC.meals[n] = true;
    const b = REC.beats.find(q => q.of === REC.scene && q.raw === 'vig');
    if (!b) throw new Error('Meal ' + n + ' was eaten in a scene with no held picture of the dish: the test mode has no beat to give it');
    b.k = 'meal'; b.n = n;
  }
}
devHooks(recEmit);

function tick(n) {
  for (let i = 0; i < (n || 1); i++) {
    advanceTimers(DT * 1000);
    const inScene = UI.mode === 'play' && !!RUN.it;
    update(DT);
    render(NOW);
    WALK.frames++;
    musicCheck();
    lockTick();
    eyeTick();
    recTick();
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
/* Sprint 60: every fight is won twice. Round one: none of the chapter's snacks eaten, so no extra hits and no power, and
   no special move. When it is won, the game is put back to the moment before the fight, every snack of the chapter is
   counted as eaten, and round two is fought with the moves. Afterwards the snacks are what the bot had really found. */
function fightState(id) { return FOUGHT[id] || (FOUGHT[id] = { t: 0, round: 0, wins: 0, resumed: false, props: false, pulse: false, third: false, edge: false, moves: false, cheats: 0, sinceCheat: 0, hints: {} }); }
const gameFightStart = fightStart, gameFightWin = fightWin;
fightStart = function (id, resume) {
  const st = fightState(id), ch = FIGHTS[id].ch;
  if (WALK.rounds && !resume && !st.round) {
    st.round = 1; st.real = G.treats.slice(); st.at = { g: JSON.stringify(G), x: pip.x, room: ROOM.id };
    G.treats = G.treats.filter(t => TREATS[t].ch !== ch);
    WALK.treatsReal = st.real;
  }
  gameFightStart(id, resume);
  if (WALK.rounds && st.round === 1 && (F.power !== 0 || fightLife(ch) !== DIFF[ch].hits)) throw new Error('Round one of fight ' + id + ' should have no snacks: life ' + fightLife(ch) + ', power ' + F.power);
};
fightWin = function () {
  const id = F.def.id, st = fightState(id), ch = F.def.ch;
  if (WALK.rounds && st.round === 1 && (F.power !== 0 || F.move || snacksEaten(ch))) throw new Error('Fight ' + id + ' was to be won with no snacks and no moves, and was not');
  gameFightWin();
  if (!WALK.rounds) return;
  st.wins++;
  if (st.round === 1) {                                    // again, from the moment before it, with every snack of the chapter eaten
    st.round = 2; st.t = 0; st.sinceCheat = 0;
    G = JSON.parse(st.at.g);
    for (const t in TREATS) if (TREATS[t].ch === ch && G.treats.indexOf(t) < 0) G.treats.push(t);
    enterRoom(st.at.room, G.entry); pip.x = st.at.x;
    UI.textRun = 0;                                        // the bot's own rewind is not something the player sat through
    fightStart(id, false);
    const all = Object.keys(TREATS).filter(t => TREATS[t].ch === ch).length;
    if (F.power !== all || fightLife(ch) !== DIFF[ch].hits + DIFF[ch].snack * all) throw new Error('Round two of fight ' + id + ': ' + all + ' snacks should give life ' + (DIFF[ch].hits + DIFF[ch].snack * all) + ' and power ' + all + ', not ' + fightLife(ch) + ' and ' + F.power);
  } else {                                                 // both rounds won: the snacks are the ones the bot really found
    if (!st.moves) throw new Error('Fight ' + id + ' was won a second time without its special moves being tried');
    G.treats = st.real.slice(); WALK.treatsReal = null; saveGame();
  }
};
/* The special moves, each tried once in round two of a fight that has it. A move must cost one light, do its one thing,
   and do nothing at all when there is no light for it. In Chapter 1 the keys must do nothing. */
function tryMoves(id) {
  const ch = F.def.ch, A = F.def.arena, key = (k) => { POSS.cool = 0; onKey(k); }, run = (n) => { for (let i = 0; i < n && F.move; i++) { settle1(); tick(1); } };   // a hint line may come up in the middle: it is answered, and the move goes on
  if (ch < MOVES.slip.from) {                              // Chapter 1: no move exists
    const pw = F.power; key('KeyE'); key('KeyR');
    if (F.move || F.power !== pw) throw new Error('A special move worked in Chapter ' + ch + ', before any has arrived');
    return;
  }
  if (POSS.prop) possLeave(true);
  // not enough power: the key does nothing but its small cue
  const pw0 = F.power; F.power = 0; key('KeyE');
  if (F.move || !(F.noPower > 0)) throw new Error('With no power, the slip in fight ' + id + ' did not just say "not enough"');
  F.power = pw0; F.noPower = 0;
  // the slip
  pip.x = (A.minX + A.maxX) / 2; pip.body.facing = 'right'; pip.float.altitude = 0;
  const x0 = pip.x; key('KeyE');
  if (!F.move || F.move.id !== 'slip') throw new Error('E did not start the slip in fight ' + id + ' (' + where() + ')');
  tick(5); F.hurtT = 0; const h0 = F.hits; fightHurt();
  if (F.hits !== h0) throw new Error('Pip was hit in the middle of a slip, in fight ' + id);
  run(30);
  if (pip.x - x0 < 50 || F.power !== pw0 - 1) throw new Error('The slip in fight ' + id + ' moved Pip ' + Math.round(pip.x - x0) + ' px and left ' + F.power + ' of ' + pw0 + ' lights');
  tick(12); F.hurtT = 0; fightHurt();
  if (F.hits !== h0 + 1) throw new Error('After a slip Pip could still not be hit: it is to last less than half a second');
  F.hits = h0; pip.stomach.value = pip.stomach.max; F.hurtT = 2;
  WALK.moved.slip++;
  // the held trick
  if (ch >= MOVES.charge.from && PROPS.length) {
    for (let i = 0; i < 200 && !(isFree() && /^p\d/.test(F.state) && PROPS.some(q => !q.locked && !(q.spent > 0))); i++) { settle1(); tick(1); }
    const p = PROPS.find(q => !q.locked && !(q.spent > 0));
    if (!p || !F.on) throw new Error('No prop to make the held trick from, in fight ' + id + ' (' + where() + ')');
    pip.x = p.x; pip.float.altitude = clamp(FLOOR_Y - p.y - 18, 0, floatCap()); key('ArrowUp');
    if (POSS.prop !== p) throw new Error('Could not slip into ' + p.id + ' for the held trick');
    p.busy = 0; const pw = F.power; onKey('KeyQ');
    if (!F.move || F.move.id !== 'charge') throw new Error('Q inside a thing did not start the held trick in fight ' + id);
    run(30);
    if (!(F.charge > 0 || F.hold > 0) || F.power !== pw - 1) throw new Error('The held trick in fight ' + id + ' did not take (charge ' + F.charge + ', power ' + F.power + ' of ' + pw + ')');
    let held = F.hold > 0;                                 // its own trick may have earned the mark; if not, the bot earns one inside its three seconds
    for (let i = 0; i < 300 && !held && F.on; i++) { settle1(); if (/^p\d/.test(F.state)) { F.charge = Math.max(F.charge, 1); F.def.cheat(); } held = F.hold > 0; if (!held) tick(1); }
    if (!held) throw new Error('A mark earned after a held trick did not hold the creature, in fight ' + id + ' (' + where() + ')');
    for (let i = 0; i < 200 && (dialogue.active || UI.wantKey); i++) { settle1(); tick(1); }
    const state = F.state, ft = F.t; if (F.hold > 0.5 && !SEAL.on) tick(10);
    if (F.hold > 0 && !SEAL.on && (F.state !== state || F.t !== ft)) throw new Error('The creature moved while it was held, in fight ' + id);
    WALK.moved.charge++;
    let held2 = 0;                                         // narration stops the fight's clock, and the hold with it: only frames of the fight count
    for (let i = 0; i < 600 && F.hold > 0; i++) { if (dialogue.active || UI.wantKey || SEAL.on) settle1(); else held2++; tick(1); }
    if (F.hold > 0 || held2 > 75) throw new Error('The hold after a held trick lasted more than two seconds (' + held2 + ' frames)');
    if (POSS.prop) possLeave(true);
  }
  // the cold push: something thrown is put in front of him, and must be gone
  if (ch >= MOVES.push.from && F.on) {
    for (let i = 0; i < 300 && !(isFree() && /^p\d/.test(F.state) && !F.move); i++) { settle1(); tick(1); }
    if (POSS.prop) possLeave(true);
    pip.x = A.minX + 40; pip.body.facing = 'right'; pip.float.altitude = 0; F.power = Math.max(F.power, 1);
    const V = F.v, pw = F.power;
    if (id === 'pocong') V.ring = { x: pip.x + 70, r: 10 };
    else if (id === 'boitata') V.wave = { x: pip.x + 80, dir: -1 };
    else if (id === 'shadow') V.lash = { x: pip.x + 80, y: SH.lowY };
    else throw new Error('Fight ' + id + ' has the cold push but the walk does not know what it throws');
    onKey('KeyR');
    if (!F.move || F.move.id !== 'push') throw new Error('R did not start the cold push in fight ' + id + ' (' + where() + ')');
    tick(6);
    if (V.ring || V.wave || V.lash || F.power !== pw - 1) throw new Error('The cold push in fight ' + id + ' did not knock aside what was thrown');
    run(30);
    WALK.moved.push++;
  }
}
function settle1() {                                       // one step of answering whatever has come up, inside a fight
  if (dialogue.active) { if (!dialogue.closing) { if (dialogue.showingChoices) confirmChoice(0); else onKey('Space'); } }
  else if (UI.wantKey) onKey(UI.wantKey);
  else if (SEAL.on && SEAL.step === 'chant') onKey(ARROWS[SEAL.seq[SEAL.idx]]);
}
function offerUp() { return dialogue.active && !!dialogue.node && dialogue.node.id === 'gentle-offer'; }
function loseOnPurpose(id) {                               // take this chapter's number of hits; time the retry; the fight must come back at the start of the phase it was in
  const phase = F.phase, t0 = WALK.frames, n = fightLife(F.def.ch);
  if (POSS.prop) possLeave(true);
  POSS.cool = 0;
  for (let i = 1; i <= n; i++) {                           // the meter empties on hit n, and not before
    F.hurtT = 0; fightHurt();
    if (F.hits !== i || Math.abs(F.hurtT - INVULN) > 1e-9) throw new Error('Hit ' + i + ' in fight ' + id + ' did not land, or left Pip without his ' + INVULN + ' s (' + where() + ')');
    if (i === 1) { fightHurt(); if (F.hits !== 1) throw new Error('A second hit landed inside the ' + INVULN + ' s after the first, in fight ' + id); }
    if (!!F.retry !== (i === n)) throw new Error('Fight ' + id + ' allows ' + n + ' hits, but the attempt ' + (F.retry ? 'ended on hit ' : 'did not end on hit ') + i);
  }
  while (F.retry) tick(1);
  const secs = (WALK.frames - t0) * DT;
  if (secs > 2) throw new Error('The retry in fight ' + id + ' took ' + secs.toFixed(2) + ' s; the limit is 2 s');
  if (F.phase !== phase || F.marks !== 0 || F.hits !== 0 || pip.stomach.value !== pip.stomach.max) throw new Error('After a retry, fight ' + id + ' is not back at the start of phase ' + phase + ' with full strength (' + where() + ')');
  WALK.retries++;
}
function driveFight() {
  const id = F.def.id, st = fightState(id);
  const fs = fightStat(id), last = F.def.phases, two = st.round === 2;
  if (typeof F.def.cheat !== 'function') throw new Error('Fight ' + id + ' has no cheat() for the walk to win it with');
  st.t += DT;
  if (st.t > 400) throw new Error('Fight ' + id + ' ran for 400 seconds without ending (' + where() + ')');
  if (F.retry) return;
  F.hurtT = Math.max(F.hurtT, 2);                          // the bot cannot be hurt: every loss in this walk is one it chose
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
  if (!WALK.gentle && !st.pulse) {                         // once: ten seconds without a mark, and what the phase is won with must be there to pulse
    st.pulse = true;
    if (id === 'shadow') { if (F.def.goal) throw new Error('The Shadow has no props: its dark memory pulses in its own drawing'); return; }
    for (const p of PROPS) p.spent = 0;
    if (id === 'spider') { const l = PROPS[1]; spLine(l.x - 30, SP.ceilY, l.x - 10, FLOOR_Y - 8); spLine(l.x + 30, SP.ceilY, l.x + 10, FLOOR_Y - 8); }   // two of her lines by the middle lamp
    if (id === 'mamlambo') { F.v.eye = 0; F.v.eyeA = 1; PROPS[0].shutT = 0; fightSet('p0_tell_eye'); }                                                    // its eye at the first port
    if (id === 'boitata' && F.phase === 1) F.v.burn[0] = 0.5;                                                                                             // a fire under the first bucket
    const g = F.def.goal();
    if (!g.length || g.some(p => !isFinite(p.x) || !isFinite(p.y))) throw new Error('Fight ' + id + ' has nothing to pulse after ten seconds without a mark (' + where() + ')');
    F.stall = STALL + 1; tick(2);                          // and it is drawn
    WALK.pulsed++;
    return;
  }
  if (two && !st.moves && isFree() && (WALK.gentle ? st.t > 1.5 : id === 'shuck' ? fs.lost >= 1 : st.third)) {   // round two, once: each special move this fight has. In Normal, after the losses on purpose (the Shuck's last loss ends its fight, so there it comes before)
    st.moves = true;
    tryMoves(id);
    return;
  }
  if (two && !WALK.gentle && fs.lost === 0 && st.t > 3) {  // the first loss: the retry, timed. One loss is not enough for the offer
    loseOnPurpose(id);
    if (offerUp()) throw new Error('Gentle mode was offered after one loss in fight ' + id);
    return;
  }
  if (two && !WALK.gentle && !st.resumed && fs.lost >= 1 && F.phase >= 2) {   // once, past the first checkpoint: leave to the title and come back
    st.resumed = true;
    const phase = F.phase;
    showTitle();
    titleContinue();
    if (!F.on || F.def.id !== id || F.phase !== phase || F.marks !== 0) throw new Error('Leaving during fight ' + id + ' did not resume at the start of phase ' + phase + ' (' + where() + ')');
    WALK.saves++;
    return;
  }
  /* The second loss, after a mark in a later phase: the fight comes back at that phase, not at its start, and Gentle is
     offered. The spider's bot says yes in phase 2 and plays on; the Shuck's says yes in the last phase, which Gentle
     leaves out, so the fight must end there; every other bot says no. Gentle is switched back off for the rest of this run. */
  if (two && !WALK.gentle && fs.lost === 1 && F.phase === (id === 'shuck' ? last : 2) && (F.marks >= 1 || F.def.need === 1)) {
    loseOnPurpose(id);
    if (!offerUp()) throw new Error('Two losses in fight ' + id + ' and Gentle mode was not offered (' + where() + ')');
    const yes = id === 'spider' || id === 'shuck', phase = F.phase;
    for (let i = 0; offerUp() && i < 600; i++) { if (dialogue.showingChoices) confirmChoice(yes ? 0 : 1); else if (!dialogue.closing) onKey('Space'); tick(1); }
    if (offerUp()) throw new Error('The Gentle offer in fight ' + id + ' would not close');
    if (SET.gentle !== yes) throw new Error('Answering ' + (yes ? 'yes' : 'no') + ' to the Gentle offer left Gentle mode ' + (SET.gentle ? 'on' : 'off'));
    if (id === 'shuck' ? /^p\d/.test(F.state) : !F.on || F.phase !== phase) throw new Error('After the Gentle offer, fight ' + id + ' is in the wrong place (' + where() + ')');
    SET.gentle = false; saveSettings();
    WALK.offers++;
    return;
  }
  if (two && !WALK.gentle && fs.lost === 2 && !st.third) {        // a third loss: it is not offered again in this fight, whatever the answer was
    st.third = true;
    loseOnPurpose(id);
    if (offerUp()) throw new Error('Gentle mode was offered a second time in fight ' + id);
    return;
  }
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
      if (UI.mode === 'card') throw new Error('A chapter card spoke (' + (dialogue.node ? dialogue.node.id : '?') + '): Henrik’s hand-off belongs in his kitchen');
      if (dialogue.node && /^handoff-\d$/.test(dialogue.node.id)) WALK.handoffs[dialogue.node.id] = ROOM.id;   // where each hand-off was said
      if (dialogue.node && dialogue.node.id === 'move-hint' && dialogue.node !== WALK.hintNode) { WALK.hintNode = dialogue.node; WALK.moveHints++; }
      if (dialogue.node && dialogue.node.id === 'fight-hint' && dialogue.node !== WALK.hintNode) {   // a fight's hint line: counted by fight and phase
        WALK.hintNode = dialogue.node;
        if (!F.on || !FOUGHT[F.def.id]) throw new Error('A fight hint came up outside a fight');
        if (dialogue.node.lines.length !== 1) throw new Error('A fight hint is ' + dialogue.node.lines.length + ' lines; it is to be one');
        FOUGHT[F.def.id].hints[F.phase] = (FOUGHT[F.def.id].hints[F.phase] || 0) + 1;
      }
      if (dialogue.closing) { tick(1); continue; }
      if (dialogue.showingChoices) confirmChoice(0); else onKey('Space');
      tick(1);
      continue;
    }
    if (UI.mode === 'card') { if (CARD.said) onKey('Space'); tick(2); continue; }
    if (UI.wantKey) { if (!UI.wantHint) throw new Error('A scene waits for ' + UI.wantKey + ' without a hint'); onKey('Space'); if (!UI.wantKey) throw new Error('Space answered a wait for ' + UI.wantKey); onKey(UI.wantKey); tick(1); continue; }
    if (SEAL.on) {
      if (SEAL.step === 'chant') {
        if (SEAL.wait && SEAL.idx === 0 && !WALK.waited[SEAL.o.practice ? 'lesson' : 'first']) {   // the lesson's ring, and the first real one, wait for the player to begin: nothing runs out
          WALK.waited[SEAL.o.practice ? 'lesson' : 'first'] = true;
          tick(Math.round(4 / DT));
          if (!SEAL.on || SEAL.step !== 'chant' || SEAL.idx !== 0 || SEAL.flash > 0) throw new Error('The chant ring did not wait for its first arrow (' + where() + ')');
        }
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
  return Object.keys(G.done).length + '/' + JSON.stringify(G.flags) + '/' + G.meals.length + '/' + G.treats.length + '/' + G.jars.length + '/' + G.chapter + '/' + Object.keys(G.seen).length + '/' + G.finds.length;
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
      { const e = possEyeSpot(p), es = e[2], ex0 = e[0] + Math.round(-5 * es) - 1, ex1 = e[0] + Math.round(3 * es) + Math.max(1, Math.round(3 * es)) + 1, ey0 = e[1] + Math.round(-2 * es), ey1 = ey0 + Math.max(2, Math.round(5 * es));   // Pip's eyes, on the thing he is in, must sit inside it (a pixel either side is the way he looks)
        if (ex0 < -p.w / 2 - 2 || ex1 > p.w / 2 + 2 || ey0 < -p.h / 2 - 1 || ey1 > p.h / 2 + 1) throw new Error('Pip\'s eyes do not fit inside the ' + (p.kind || p.id) + ' (' + p.w + ' by ' + p.h + '): they span ' + ex0 + '..' + ex1 + ', ' + ey0 + '..' + ey1); }
      tick(3); onKey('Space'); tick(20);
      if (p.toy && !(p.n > 0)) throw new Error('The toy ' + p.id + ' in ' + room.id + ' did nothing when tricked');
      if (POSS.prop) { onKey('ArrowDown'); if (!(p.blinkOut > 0) || !(PIPEYE.shutT > 0)) throw new Error('Leaving ' + p.id + ' did not blink'); }
      WALK.possessed++;
      tick(5); settle();
    }

  return true;
}
function chores() {                                        // look at everything, take every treat, try every prop
  const room = ROOM;
  if (!WALK.sleepyTried && room.id === 'ch1_hall' && isFree() && !F.on) { WALK.sleepyTried = true; sleepyCheck(); }
  if (!tryProps(room, true)) return;                       // toys first: they change nothing, and a scene may end the chapter before there is another chance
  for (const tr of treatsHere().slice()) {
    if (ROOM !== room || UI.mode !== 'play') return;
    for (let k = 0; k < 4 && Math.abs(pip.x - tr.x) > 16; k++) { walkTo(tr.x); settle(); if (ROOM !== room || UI.mode !== 'play') return; }
    if (!isFree() || Math.abs(pip.x - tr.x) > 16) continue;
    if (tr.high && floatCap() < tr.high - 12) continue;      // kept up high, and he cannot float that far yet: he will be back
    if (tr.high) {                                           // a treat up high cannot be had from the floor
      onKey('ArrowDown');
      if (G.treats.indexOf(tr.id) >= 0) throw new Error('The treat ' + tr.id + ' in ' + room.id + ' is kept up high, and was taken from the floor');
      tick(30); settle(); pip.float.altitude = clamp(tr.high, 0, floatCap());
    }
    onKey('ArrowDown');
    if (G.treats.indexOf(tr.id) < 0) throw new Error('Taking ' + tr.id + ' in ' + room.id + ' did nothing');
    WALK.taken++;
    tick(50); settle();
  }
  if (WALK.secrets) for (const f of findsHere().slice()) {   // the second walk: every scrap and every lost thing
    if (ROOM !== room || UI.mode !== 'play') return;
    for (let k = 0; k < 4 && Math.abs(pip.x - f.x) > 12; k++) { walkTo(f.x); settle(); if (ROOM !== room || UI.mode !== 'play') return; }
    if (!isFree() || Math.abs(pip.x - f.x) > 12) continue;
    if (f.high && floatCap() < f.high - 12) continue;
    if (f.high) pip.float.altitude = clamp(f.high, 0, floatCap());
    onKey('ArrowDown');
    if (G.finds.indexOf(f.id) < 0) throw new Error('Taking the find ' + f.id + ' in ' + room.id + ' did nothing (' + where() + ')');
    WALK.found++;
    tick(10); settle();
  }
  for (const p of (room.props || []).slice()) {
    if (ROOM !== room || UI.mode !== 'play' || afterOwed()) return;   // in the beat after a fight nothing answers; the main loop waits it out
    if (p.when && !p.when()) continue;
    if (p.secret && (!WALK.secrets || G.seen[p.id])) continue;        // a secret way: only the second walk takes it, and once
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
/* Sprint 59: the ship between ports. In each visit's passage, once: quit to the title and come back, and be in the same
   place. In the second visit, once the hand-off is said: walk on into the stairs instead of pressing ↑ at them. */
function shipChecks(room) {
  const m = /^s(\d)_hall$/.exec(room.id);
  if (!m || WALK.gentle || !isFree()) return;
  const n = Number(m[1]);
  if (!WALK.ship[n]) {
    WALK.ship[n] = 1;
    showTitle(); titleContinue(); settle();
    if (UI.mode !== 'play' || ROOM.id !== room.id || G.chapter !== n) throw new Error('Quitting during ship visit ' + n + ' did not resume in its passage (' + where() + ')');
    WALK.saves++;
  }
  if (n === 2 && G.flags.off === 2 && WALK.ship[2] === 1) {
    WALK.ship[2] = 2;
    for (const k in keysHeld) keysHeld[k] = false;
    tick(2); pip.x = ROOM.maxX - 1; keysHeld.ArrowRight = true; tick(8); keysHeld.ArrowRight = false;
    if (RUN.id !== 's2_leave' && UI.mode === 'play' && !G.done.s2_leave) throw new Error('Walking on into the stairs after the hand-off did not leave the ship (' + where() + ')');
  }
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
    shipChecks(room);
    if (UI.mode !== 'play' || ROOM !== room || RUN.it) continue;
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
function fullRun(gentle, secrets) {
  WALK.gentle = gentle; WALK.secrets = !!secrets; WALK.found = 0;
  WALK.rounds = true; WALK.treatsReal = null; WALK.moveHints = 0;
  REC.on = false;                                          // the test mode's beats are taken from the walk that goes everywhere, hidden rooms too: switched on as that walk presses Play
  WALK.waited = {};
  WALK.sus = {}; WALK.eyes = {}; WALK.susWas = false; WALK.susHere = 0;
  WALK.pagedIn = null; WALK.epilogueAfter = null; WALK.lastSaid = {}; WALK.endSaid = []; WALK.lockNode = null;   // the locks' own notes
  WALK.rooms = {}; WALK.epoch = {}; WALK.edges = {}; WALK.doors = {}; WALK.toyed = {}; WALK.slots = {}; WALK.ship = {}; WALK.handoffs = {}; WALK.sig = ''; WALK.sinceProgress = 0;   // each run starts knowing nothing
  STORE = {};
  SET.gentle = gentle;
  for (const k in FOUGHT) delete FOUGHT[k];
  if (UI.mode !== 'gate') showTitle();
  settle();
  if (UI.mode !== 'title') throw new Error('The game did not reach its title (' + where() + ')');
  tick(2);                                                 // the title's own music is asked for, and checked
  if (TITLE.items.length < 2) throw new Error('The title menu has no entries');
  onKey('ArrowDown'); onKey('ArrowUp');
  aboutShow(true); onKey('Space');
  if (TITLE.about) throw new Error('The About panel did not close');
  G = freshGame();                                         // nothing of the walk before this one is left for the recorder to find
  REC.on = !!secrets;
  TITLE.items[0][1]();                                     // Play
  if (!gentle && CHAPTERS[1]) sideChecks();
  playThrough();
  const built = CHAPTERS.length - 1, want = built >= 8 ? 'credits' : 'end';
  if (UI.mode !== want) throw new Error('The game ended in mode ' + UI.mode + ', not ' + want);
  for (let n = 1; n <= built; n++) if (G.meals.indexOf(n) < 0) throw new Error('Chapter ' + n + ' finished without its meal in the notebook');
  for (const id in SCENES) if (!G.done[id] && (secrets || !/^s\d_bonus$/.test(id))) throw new Error('Scene ' + id + ' was never played to its end' + (secrets ? ' (not found: ' + Object.keys(FINDS).filter(k => !findGot(k)).join(', ') + '; ways not taken: ' + WAYS.filter(w => !G.seen[w.id]).map(w => w.id).join(', ') + ')' : ''));
  for (const id in FIGHTS) if (!G.done['fight-' + id]) throw new Error('Fight ' + id + ' was never won');
  for (const id in FIGHTS) {                               // Sprint 57: every phase that was played showed its one hint line, once, however many times it was lost
    const st = FOUGHT[id], played = FIGHTS[id].phases - (gentle ? 1 : 0);
    for (let n = 1; n <= FIGHTS[id].phases; n++) {
      const got = (st && st.hints[n]) || 0, want = n <= played ? 2 : 0;   // once in each of the two rounds; never again after a loss
      if (got !== want) throw new Error('Fight ' + id + ', phase ' + n + ': its hint line came up ' + got + ' time(s), not ' + want + (gentle ? ' (Gentle)' : ''));
      WALK.hints += got;
    }
    if (!gentle && fightStat(id).lost !== (id === 'shuck' ? 2 : 3)) throw new Error('Fight ' + id + ' was lost ' + fightStat(id).lost + ' times; the walk loses each on purpose a set number of times');
  }
  if (SET.gentle !== gentle) throw new Error('Gentle mode ended the run ' + (SET.gentle ? 'on' : 'off'));
  for (const id in FIGHTS) if (!FOUGHT[id] || FOUGHT[id].wins !== 2) throw new Error('Fight ' + id + ' was won ' + (FOUGHT[id] ? FOUGHT[id].wins : 0) + ' time(s); it is to be won twice, without snacks and with them');
  if (WALK.moveHints !== 3 || !G.flags['knows-slip'] || !G.flags['knows-charge'] || !G.flags['knows-push']) throw new Error('The three special moves were taught ' + WALK.moveHints + ' time(s) in this run, not once each');
  WALK.rounds = false;
  for (let n = 1; n <= 7; n++) {                           // Sprint 59: every ship visit was crossed, and keeps the rules
    const kitchen = n <= 3 ? 's' + n + '_galley' : 'ch' + n + '_galley', rooms = ['s' + n + '_cabin', 's' + n + '_hall', kitchen].map(id => ROOMS[id]);
    if (rooms.some(r => !r || r.ch !== n)) throw new Error('Ship visit ' + n + ' lacks its cabin, its passage or its kitchen');
    for (const r of rooms) if (!WALK.rooms[r.id]) throw new Error('Ship visit ' + n + ': the walk never stood in ' + r.id);
    if (!G.done['s' + n + '_aboard'] || !G.done['s' + n + '_leave']) throw new Error('Ship visit ' + n + ' was not walked from its arrival to the stairs');
    if (WALK.handoffs['handoff-' + (n + 1)] !== kitchen) throw new Error('The hand-off for Chapter ' + (n + 1) + ' was said in ' + WALK.handoffs['handoff-' + (n + 1)] + ', not in Henrik’s kitchen (' + kitchen + ')');
    const fresh = [].concat(...rooms.map(r => r.props)).filter(p => !p.go && new RegExp('^[sg]' + n + '-').test(p.id) && !/-(henrik|stairs)$/.test(p.id));
    if (fresh.length < 3) throw new Error('Ship visit ' + n + ' has ' + fresh.length + ' things to look at that are new for it; the rule is three');
    for (const q of fresh) if (!G.seen[q.id]) throw new Error('Ship visit ' + n + ': ' + q.id + ' was never looked at');
    if (rooms.some(r => (r.triggers || []).some(t => t.fight))) throw new Error('Ship visit ' + n + ' has a fight in it');
    if (!gentle && WALK.ship[n] !== (n === 2 ? 2 : 1)) throw new Error('Ship visit ' + n + ': the quit-and-return check did not run');
  }
  if (!G.flags.radio || !G.flags.paged) throw new Error('The hand radio was never pocketed, or never used at the cart');
  if (built >= 8) lockEnd();
  if (built >= 8) {                                        // the eye states: each seen, and the tiptoe where it belongs
    for (const k of ['squint', 'wink', 'wide', 'sus']) if (!WALK.eyes[k]) throw new Error('Pip’s eyes were never ' + k + ' in a whole playthrough');
    for (const id of LOCKS.tiptoe.rooms) if (!WALK.sus[id]) throw lockBroken(LOCKS.tiptoe.ruling, 'he never went on tiptoe in ' + id);
    for (const id of ['ch3_kitchen', 'ch4_alley'].concat(secrets ? ['x2_nook'] : [])) if (!WALK.sus[id]) throw new Error('He never went on tiptoe in ' + id);   // Kate, the cats, the echo-creatures below decks, the capuchin (and, on the walk that finds everything, the hedgehog)
    if (!WALK.sleepyTried) throw new Error('The sleepy check never ran');
  }
  for (const id in MUSIC) if (!WALK.slots[id]) throw new Error('The music slot ' + id + ' was never asked for in a whole playthrough');
  if (!gentle) {
    for (const id in ROOMS) for (const side of ['left', 'right']) {
      if (ROOMS[id].secret && !secrets) { if (WALK.rooms[id]) throw new Error('The plain walk went into the hidden room ' + id + ': the main path must never need one'); continue; }
      if (ROOMS[id].exits && ROOMS[id].exits[side] && WALK.edges[id + ':' + side] !== 'crossed') throw new Error('Room edge never crossed: ' + id + ' ' + side);
    }
    if (!WALK.waited.lesson || !WALK.waited.first) throw new Error('The chant ring was never seen waiting: lesson ' + !!WALK.waited.lesson + ', first seal ' + !!WALK.waited.first);
    if (!G.flags.chanted || G.flags.chantJar !== 2) throw new Error('The lesson did not leave steam in the jar, or the first seal was not marked');
    if (secrets) {                                         // the second walk: every way opened, every hidden room stood in, every find found, every bonus played
      for (const w of WAYS) if (!G.seen[w.id] || !WALK.rooms[w.to]) throw new Error('The secret way ' + w.id + ' (' + w.way + ', from ' + w.from + ') was never taken');
      for (const id in FINDS) if (!findGot(id)) throw new Error('The find ' + id + ' was never found');
      if (!(SNAIL.t0 >= 0)) throw new Error('The snail never said its last line and winked');
      for (let n = 1; n <= 8; n++) {
        const fs = findsOf(n), inside = fs.filter(f => f.room ? ROOMS[f.room].secret : f.treat ? Object.keys(ROOMS).some(r => ROOMS[r].secret && (ROOMS[r].treats || []).indexOf(TREATS[f.treat]) >= 0) : true).length;
        if (fs.length !== 8) throw new Error('Chapter ' + n + ' has ' + fs.length + ' finds; the rule is eight');
        if (inside < 4) throw new Error('Chapter ' + n + ' has only ' + inside + ' of its finds in hidden rooms; the rule is at least half');
        if (n <= 7 && !G.done['s' + n + '_bonus']) throw new Error('All of Chapter ' + n + ' was found, and Henrik’s moment on the next visit did not play');
      }
    } else for (let n = 1; n <= 7; n++) if (G.done['s' + n + '_bonus']) throw new Error('A bonus moment played on the plain walk');
    for (const id in ROOMS) {
      if (ROOMS[id].secret && !secrets) continue;
      if ((ROOMS[id].props || []).length < 3) throw new Error('Room ' + id + ' has fewer than three things to look at');
      if (ROOMS[id].ch <= WALK_DENSE && !ROOMS[id].secret) {                    // Sprint 55, chapter by chapter: five things to look at, two toys to slip into
        const looks = ROOMS[id].props.filter(p => !p.go).length, toys = (ROOMS[id].possess || []).filter(p => p.toy).length;
        if (looks < 5) throw new Error('Room ' + id + ' has ' + looks + ' things to look at; Sprint 55 asks for five');
        if (toys < 2) throw new Error('Room ' + id + ' has ' + toys + ' toys to slip into; Sprint 55 asks for two');
        for (const t of ROOMS[id].possess.filter(p => p.toy)) if (!WALK.toyed[t.id]) throw new Error('The toy ' + t.id + ' in ' + id + ' was never slipped into and tricked');
      }
      if (secrets) for (const p of ROOMS[id].props) if (!G.seen[p.id]) WALK.notes.push('Never looked at: ' + p.id + ' in ' + id);
    }
    if (secrets) for (const id in TREATS) if (G.treats.indexOf(id) < 0) throw new Error('The walk that finds everything never took the treat ' + id);
    for (let n = 1; n <= built; n++) {
      const count = Object.keys(TREATS).filter(id => TREATS[id].ch === n).length;
      if (count < 3 || count > 6) throw new Error('Chapter ' + n + ' has ' + count + ' treats; the rule is 3 to 6');
    }
  }
  onKey('Space');                                          // back to the title from the last card
  if (UI.mode !== 'title') throw new Error('The last card did not return to the title');
  if (built >= 8 && readSave()) throw new Error('Finishing the game left a save behind: Continue would lead nowhere');
}

/* ---- Sprint 58: the test mode, tried. Every beat in game/dev-beats.js is jumped to: it must load without an error, in
   the room and the mode the bot was in. Every scene is then skipped to its end (N) and must be done; every fight is
   taken to its next phase (J) and won (K), and must be won. ---- */
function devCheck() {
  const want = REC.beats.map(devKey), have = DEV_BEATS.map(devKey);
  const missing = want.filter(k => have.indexOf(k) < 0), extra = have.filter(k => want.indexOf(k) < 0);
  if (missing.length || extra.length) throw new Error('game/dev-beats.js is out of date (' + (missing.length ? 'missing ' + missing.slice(0, 4).join(', ') : 'no longer in the game: ' + extra.slice(0, 4).join(', ')) + '). Run: python3 tools/dev-beats.py');
  WALK.gentle = false; SET.gentle = false;
  DEVS.beats = DEV_BEATS;
  const n = { scenes: 0, fights: 0 };
  for (let i = 0; i < DEV_BEATS.length; i++) {
    const b = DEV_BEATS[i], at = 'beat ' + (i + 1) + ', ' + b.k + ' ' + b.id;
    devJump(i);
    if (b.sub && DEVS.sub < b.sub) throw new Error('The test mode did not reach ' + at + ': its scene ended first (' + where() + ')');
    const here = b.of === undefined ? G.room : ROOM ? ROOM.id : null;   // a scene may cut to a stage in its first instant: its room is the one Pip is standing in
    if (UI.mode !== (b.m || 'play') || here !== b.room) throw new Error('The test mode jumped to ' + at + ' and is in ' + here + ', mode ' + UI.mode + '; the bot was in ' + b.room + ', mode ' + (b.m || 'play'));
    if (b.of === undefined && G.chapter !== b.ch) throw new Error('The test mode jumped to ' + at + ' and is in chapter ' + G.chapter);
    for (let k = 0; k < 3; k++) { advanceTimers(DT * 1000); update(DT); render(NOW); }   // and it runs, and draws
    if (b.k === 'scene') {                                 // N: to the end, as if it had played
      devSkip();
      if (!G.done[b.id]) throw new Error('N did not carry scene ' + b.id + ' to its end (' + where() + ')');
      n.scenes++;
    }
    if (b.k === 'fight') {                                 // J, then K, then the fight's own ending
      devPhase();
      if (!F.on || F.phase !== 2 || F.marks !== 0) throw new Error('J did not take fight ' + b.id + ' to phase 2 (' + where() + ')');
      devWin();
      if (/^p\d/.test(F.state)) throw new Error('K did not end fight ' + b.id + ' (' + where() + ')');
      WALK.gentle = true;                                  // the bot only watches now: no losses on purpose
      for (let k = 0; k < 6000 && F.on; k++) { settle(); if (F.on) tick(1); }
      WALK.gentle = false;
      if (!G.done['fight-' + b.id]) throw new Error('K did not win fight ' + b.id + ' by its own ending (' + where() + ')');
      n.fights++;
    }
  }
  /* The page's side of it, on the stand-in page: the mode starts itself as it does with ?dev, builds its label and its
     list, and each key does its one job. Keys that are not its own are left for the game. */
  showTitle();
  DEVS.at = -1;                                           // as a page is when it has just loaded
  devBoot();
  const loader = document.head.children.filter(c => c.src === 'dev-beats.js')[0];
  if (!loader || typeof loader.onload !== 'function') throw new Error('The test mode did not ask for dev-beats.js');
  loader.onload();
  if (!DEVS.chip || !/^DEV/.test(DEVS.chip.textContent) || !DEVS.list) throw new Error('The test mode built no label or no list');
  let taken = false;
  const key = (code) => { taken = false; devOnKey({ code, repeat: false, preventDefault() { taken = true; }, stopImmediatePropagation() {} }); return taken; };
  for (const code of ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Tab', 'KeyP', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyH', 'Digit1']) {
    if (key(code)) throw new Error('The test mode took the key ' + code + ', which is the game\'s');
  }
  if (!key('BracketRight') || DEVS.at !== 0 || UI.mode !== 'play') throw new Error('] from the title did not go to the first beat');
  key('BracketRight'); key('BracketRight'); key('BracketLeft');
  if (DEVS.at !== 1) throw new Error('] ] [ did not land on the second beat');
  key('Backquote');
  const clock = UI.clock;
  update(DT);
  if (!DEVS.open || UI.clock !== clock) throw new Error('The list did not open, or the game ran on under it');
  if (!key('ArrowDown') || !key('Space')) throw new Error('With the list open, a key reached the game');
  key('ArrowDown'); key('Enter');
  if (DEVS.open || DEVS.at !== 3) throw new Error('Enter in the list did not jump to the beat picked (' + DEVS.at + ')');
  const sc = DEV_BEATS.findIndex(b => b.k === 'scene' && !b.again), fi = DEV_BEATS.findIndex(b => b.k === 'fight');
  devJump(sc); key('KeyN');
  if (!G.done[DEV_BEATS[sc].id]) throw new Error('The N key did not carry a scene to its end');
  // Sprint 60: snacks and power, set in the list and kept through a jump to a fight
  const f5 = DEV_BEATS.findIndex(b => b.k === 'fight' && b.ch === 5);
  devJump(f5); devSnacks(-9); devSnacks(1); devSnacks(1); devPower(-9); devPower(1);
  devJump(f5);
  if (snacksEaten(5) !== 2 || fightLife(5) !== DIFF[5].hits + 2 * DIFF[5].snack || F.power !== 1) throw new Error('The test mode set 2 snacks and 1 power for the Chapter 5 fight; the game has ' + snacksEaten(5) + ' snacks, life ' + fightLife(5) + ', power ' + F.power);
  DEVS.snacks = 0; DEVS.power = null; devJump(f5);
  if (snacksEaten(5) !== 0 || F.power !== 0 || fightLife(5) !== DIFF[5].hits) throw new Error('The test mode set no snacks for the Chapter 5 fight, and it still has some');
  DEVS.snacks = null;
  devJump(fi); key('KeyJ');
  if (!F.on || F.phase !== 2) throw new Error('The J key did not go to the next phase');
  key('KeyK');
  if (/^p\d/.test(F.state)) throw new Error('The K key did not end the fight');
  showTitle();
  return n;
}

if (CHAPTERS.length === 1) throw new Error('No chapter is built');
if (RECORD) {                                              // tools/dev-beats.py: only the walk that goes everywhere, for its beats
  fullRun(false, true);
  for (const b of REC.beats) delete b.raw;
  print('DEV-BEATS:' + JSON.stringify(REC.beats));
  quit(0);
}
fullRun(false);
REC.on = false;
WALK.shipFresh = [1, 2, 3, 4, 5, 6, 7].map(n => [].concat(ROOMS['s' + n + '_cabin'].props, ROOMS['s' + n + '_hall'].props, ROOMS[n <= 3 ? 's' + n + '_galley' : 'ch' + n + '_galley'].props).filter(p => !p.go && new RegExp('^[sg]' + n + '-').test(p.id) && !/-(henrik|stairs)$/.test(p.id)).length);
const first = { frames: WALK.frames, rooms: Object.keys(ROOMS).length };
fullRun(true);
if (WALK.moved.slip !== 14 || WALK.moved.charge !== 8 || WALK.moved.push !== 6) throw new Error('The special moves were tried ' + JSON.stringify(WALK.moved) + ' times; expected the slip in 7 fights, the held trick in 4 and the cold push in 3, in each mode');
for (const k of [0, 0.5, 1]) { drawBabciaWalk(ctx, 100, FLOOR_Y, k, false, { walk: k < 1, reach: k, reachDir: -1, look: k > 0 }); drawDziadekWalk(ctx, 76, FLOOR_Y, k, false, { walk: k < 1, held: k }); }   // the walk drawings are not used until approved (HOME_WALK_OK): at least they must draw
const plainFrames = WALK.frames;
fullRun(false, true);                                    // the second walk (30 Nov 2026): every secret way, every hidden room, every find
REC.on = false;
const found = WALK.found;
const dev = devCheck();
print('WALK OK');
print('DEV OK · ' + DEV_BEATS.length + ' beats jumped to · ' + dev.scenes + ' scenes skipped to their end · ' + dev.fights + ' fights won from the test mode');
print('  chapters built: ' + (CHAPTERS.length - 1) + ' · rooms: ' + first.rooms + ' · scenes: ' + Object.keys(SCENES).length + ' · fights: ' + Object.keys(FIGHTS).length);
print('  looked at ' + WALK.looked + ' things · took ' + WALK.taken + ' treats · possessed ' + WALK.possessed + ' props · ' + WALK.retries + ' retries timed · ' + WALK.saves + ' save resumes');
print('  ' + WALK.held + ' fights leaned on at the edge · ' + WALK.wayOut + ' saves checked on the way out of a room');
print('  7 ship visits crossed in each mode · new things to look at in each: ' + WALK.shipFresh.join(', ') + ' · 7 hand-offs said in Henrik’s kitchen, none on a card');
print('  every fight won twice in each mode: with no snacks and no moves, then with all snacks · moves tried: ' + WALK.moved.slip + ' slips, ' + WALK.moved.charge + ' held tricks, ' + WALK.moved.push + ' cold pushes');
print('  ' + WALK.hints + ' fight hints shown, once in each round · ' + WALK.pulsed + ' goals pulsed · ' + WALK.offers + ' Gentle offers answered');
print('  normal run: ' + (first.frames * DT / 60).toFixed(1) + ' game-minutes at the bot’s pace · gentle run: ' + ((WALK.frames - first.frames) * DT / 60).toFixed(1) + ' · ' + DRAW_CALLS + ' draw calls checked');
print('  the walk that finds everything: ' + WAYS.length + ' secret ways taken · ' + Object.keys(ROOMS).filter(r => ROOMS[r].secret).length + ' hidden rooms · ' + Object.keys(FINDS).length + ' finds found (' + found + ' picked up, the rest met or eaten) · 7 moments with Henrik · the two plain walks went into no hidden room');
for (const n of WALK.notes) print('  note: ' + n);
