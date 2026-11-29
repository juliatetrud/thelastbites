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
const WALK = { frames: 0, edges: {}, rooms: {}, looked: 0, taken: 0, possessed: 0, retries: 0, seals: 0, saves: 0, notes: [], gentle: false, sinceProgress: 0, sig: '' };

function tick(n) {
  for (let i = 0; i < (n || 1); i++) {
    advanceTimers(DT * 1000);
    update(DT);
    render(NOW);
    WALK.frames++;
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
  const id = F.def.id, st = FOUGHT[id] || (FOUGHT[id] = { t: 0, retried: false, resumed: false, props: false, cheats: 0, sinceCheat: 0 });
  if (typeof F.def.cheat !== 'function') throw new Error('Fight ' + id + ' has no cheat() for the walk to win it with');
  st.t += DT;
  if (st.t > 400) throw new Error('Fight ' + id + ' ran for 400 seconds without ending (' + where() + ')');
  if (F.retry) return;
  if (!/^p\d/.test(F.state)) return;                       // entrances, tangles and exits play themselves
  if (!WALK.gentle && !st.props) {                         // once: slip into every prop in the arena, trick it, slip out
    st.props = true;
    for (const p of PROPS.slice()) {
      if (!F.on || p.locked || p.spent > 0) continue;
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
function progressSig() {
  return Object.keys(G.done).length + '/' + Object.keys(G.flags).length + '/' + G.meals.length + '/' + G.treats.length + '/' + G.jars.length + '/' + G.chapter + '/' + Object.keys(G.seen).length;
}
function chores() {                                        // look at everything, take every treat, try every prop
  const room = ROOM;
  for (const p of (room.props || []).slice()) {
    if (ROOM !== room || UI.mode !== 'play') return;
    if (G.seen[p.id] || (p.when && !p.when())) continue;
    walkTo(p.x); settle();
    if (ROOM !== room || UI.mode !== 'play' || !isFree()) return;
    if (Math.abs(pip.x - p.x) > 22) continue;              // something stopped Pip short; he will be back
    onKey('ArrowUp');
    if (POSS.prop) { onKey('Space'); tick(10); if (POSS.prop) onKey('ArrowDown'); settle(); WALK.notes.push('In ' + room.id + ', looking at ' + p.id + ' slipped into a prop first'); continue; }
    if (!dialogue.active && !RUN.it) throw new Error('Looking at ' + p.id + ' in ' + room.id + ' did nothing');
    WALK.looked++;
    settle();
  }
  for (const tr of treatsHere().slice()) {
    if (ROOM !== room || UI.mode !== 'play') return;
    walkTo(tr.x); settle();
    if (ROOM !== room || UI.mode !== 'play' || !isFree() || Math.abs(pip.x - tr.x) > 18) continue;
    onKey('ArrowDown');
    if (G.treats.indexOf(tr.id) < 0) throw new Error('Taking ' + tr.id + ' in ' + room.id + ' did nothing');
    WALK.taken++;
    tick(50); settle();
  }
  if (!WALK.rooms[room.id + ':props']) {
    WALK.rooms[room.id + ':props'] = true;
    for (const p of PROPS.slice()) {
      if (ROOM !== room || UI.mode !== 'play' || !isFree() || F.on) return;
      if (p.locked || p.spent > 0) continue;
      walkTo(p.x); settle();
      if (ROOM !== room || !isFree()) return;
      POSS.cool = 0;
      pip.float.altitude = clamp(FLOOR_Y - p.y - 18, 0, floatCap());
      onKey('ArrowUp');
      if (POSS.prop !== p) { WALK.notes.push('In ' + room.id + ', prop ' + p.id + ' could not be reached from the floor below it'); continue; }
      tick(3); onKey('Space'); tick(20);
      if (POSS.prop) onKey('ArrowDown');
      WALK.possessed++;
      tick(5); settle();
    }
  }
}
function playThrough() {
  const tries = {};
  for (let guard = 0; guard < 4000; guard++) {
    settle();
    if (UI.mode !== 'play') return;
    const sig = progressSig();
    if (sig !== WALK.sig) { WALK.sig = sig; WALK.sinceProgress = 0; for (const k in tries) delete tries[k]; }
    if (++WALK.sinceProgress > 60) throw new Error('No progress after 60 moves (' + where() + '; flags ' + JSON.stringify(G.flags) + ')');
    const room = ROOM;
    WALK.rooms[room.id] = (WALK.rooms[room.id] || 0) + 1;
    chores();
    settle();
    if (UI.mode !== 'play' || ROOM !== room) continue;
    const sides = ['right', 'left'].filter(s => room.exits && room.exits[s]);
    // an open edge never yet crossed comes first, so every edge is walked; then whatever the room still holds; then onward
    const fresh = sides.filter(s => WALK.edges[room.id + ':' + s] !== 'crossed' && !tries[room.id + s] && !(room.exits[s].gate && room.exits[s].gate()));
    const tr = (room.triggers || []).find(t => !tries['t' + room.id + t.x0] && (t.scene ? !G.done[t.scene] : t.fight ? !G.done['fight-' + t.fight] : false) && (!t.when || t.when()));
    if (!fresh.length && tr) { tries['t' + room.id + tr.x0] = true; walkTo((tr.x0 + tr.x1) / 2); tick(2); continue; }
    if (!sides.length) throw new Error('Room ' + room.id + ' has nothing left to do and no way out (' + where() + ')');
    sides.sort((a, b) => ((WALK.edges[room.id + ':' + a] ? 1 : 0) - (WALK.edges[room.id + ':' + b] ? 1 : 0)) || ((tries[room.id + a] || 0) - (tries[room.id + b] || 0)));
    const side = fresh.length ? fresh[0] : sides[0], key = side === 'left' ? 'ArrowLeft' : 'ArrowRight';
    tries[room.id + side] = (tries[room.id + side] || 0) + 1;
    walkTo(side === 'left' ? room.minX + 20 : room.maxX - 20);
    for (const k in keysHeld) keysHeld[k] = false;
    tick(2);                                               // let go, so the edge takes a fresh press
    keysHeld[key] = true;
    for (let i = 0; i < 900 && UI.mode === 'play' && ROOM === room && !dialogue.active && !RUN.it && !F.on; i++) tick(1);
    keysHeld[key] = false;
    if (ROOM !== room) WALK.edges[room.id + ':' + side] = 'crossed';
    else if (dialogue.active && dialogue.node && /^gate-/.test(dialogue.node.id)) { if (!WALK.edges[room.id + ':' + side]) WALK.edges[room.id + ':' + side] = ''; }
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
  settle();
  if (UI.mode !== 'play' || G.chapter !== 1 || Object.keys(G.done).length) throw new Error('Restart Chapter did not put the chapter back to its start (' + where() + ')');
}

/* ---- stage 1 only: with no chapter built yet, a small fixture exercises every part of the engine ---- */
function fixture() {
  JARS.testjar = { name: 'Test jar', note: 'A fixture.', freed: 'Empty.', dark: true };
  room({
    id: 'fx_a', ch: 1, w: 960, minX: 30, maxX: 930, entry: { left: 60, right: 900, start: 80 },
    exits: { right: { to: 'fx_b', entry: 'left', gate: () => (G.done.fx_scene ? null : '*Not yet.') } },
    paint(L) { kitInterior(L.wall, 0, 960, PAL.ship, { seed: 3, cover: 'paper' }); kitInterior(L.deep, 0, 900, PAL.ship, { seed: 4, cover: 'plate', floor: 'plates' }); kitPipe(L.wall, 0, 960, 28, 7, mulberry(1)); kitPorthole(L.wall, 300, 72, 9); kitDoor(L.wall, 400, PAL.ship, '646'); kitSconce(L.wall, 200, 70); kitNiche(L.wall, 500, PAL.ship); kitCrate(L.wall, 600, FLOOR_Y, 28, 24); kitFrame(L.wall, 700, 60, 30, 22, null); kitShelf(L.wall, 760, 90, 40); kitRunner(L.wall, 30, 900, mulberry(2), C.runner, C.runnerEdge, C.runnerMotif, C.dcRunnerShade, C.dcBoard2); kitFloorFade(L.wall, 0, 960); kitWeb(L.fore, 10, 0, 30, 1, 0.2); kitDrape(L.near, 100, 0, 60, 20, 0.2); kitDownpipe(L.wall, 96, 35, 168); kitValve(L.wall, 150, 41); },
    light: { dark: 0.65, aura: 72, lights: (camX, t) => [[200 - camX, 70, 40, 0.6 * flick(t, 1), 0.2]] },
    live(camX, t) { drawJar(ctx, 760 - camX + 10, 90, JARS.testjar, G.jars.length ? 1 : 0, t); },
    glow(camX, t) { drawFlame(200 - camX, 70, flick(t, 1)); },
    props: [{ id: 'fx_p1', x: 300, y: 72, text: ['A porthole.', '*Round.'] }, { id: 'fx_p2', x: 700, y: 60, text: () => ['A frame.'] }, { id: 'fx_p3', x: 600, y: 150, text: ['A crate.'] }],
    treats: [{ id: 'fx_t1', x: 500, name: 'Fixture sweet', note: 'For the walk only.', kind: 'twist' }, { id: 'fx_t2', x: 540, name: 'Fixture bar', note: 'For the walk only.', kind: 'bar' },
             { id: 'fx_t3', x: 560, name: 'Bun', note: '.', kind: 'bun' }, { id: 'fx_t4', x: 580, name: 'Tin', note: '.', kind: 'tin' }, { id: 'fx_t5', x: 620, name: 'Cone', note: '.', kind: 'cone' }],
    possess: [{ id: 'fx_lamp', kind: 'lamp', x: 420, y: 90, trick: 'swing', onTrick(p) { p.busy = 0.4; p.ang = 0.3; } }, { id: 'fx_candle', kind: 'candle', x: 250, y: 168, trick: 'light', onTrick(p) { p.lit = !p.lit; p.busy = 0.2; } },
              { id: 'fx_crate', kind: 'crate', x: 660, y: 166, w: 20, h: 20, trick: 'slam', onTrick(p) { p.busy = 0.3; } }, { id: 'fx_valve', kind: 'valve', x: 150, y: 44, trick: 'turn', onTrick(p) { p.busy = 0.3; } },
              { id: 'fx_pot', kind: 'pot', x: 340, y: 100, trick: 'spill', onTrick(p) { p.busy = 0.3; } }, { id: 'fx_lantern', kind: 'lantern', x: 380, y: 168, trick: 'light', onTrick(p) { p.lit = true; p.busy = 0.2; } },
              { id: 'fx_hatch', kind: 'hatch', x: 820, y: 176, trick: 'slam', onTrick(p) { p.busy = 0.3; } }, { id: 'fx_rope', kind: 'rope', x: 860, y: 100, trick: 'swing', onTrick(p) { p.busy = 0.3; p.ang = -0.4; } },
              { id: 'fx_barrel', kind: 'barrel', x: 890, y: 170, trick: 'roll', onTrick(p) { p.busy = 0.3; } }],
    actors: [{ id: 'cat', name: 'CAT', draw: (g, cx, fl, t) => { g.save(); g.translate(cx, fl); drawPatu(g, t); g.restore(); }, x: 800 }],
    triggers: [{ scene: 'fx_scene', x0: 700, x1: 760 }],
  });
  room({
    id: 'fx_b', ch: 1, w: 480, minX: 30, maxX: 450, entry: { left: 60, right: 420 },
    exits: { left: { to: 'fx_a', entry: 'right' } },
    paint(L) { kitInterior(L.wall, 0, 480, PAL.ship, { seed: 5, cover: 'panel', floor: 'tiles' }); },
    props: [{ id: 'fx_q1', x: 70, y: 100, text: ['One.'] }, { id: 'fx_q2', x: 110, y: 100, text: ['Two.'] }, { id: 'fx_q3', x: 150, y: 100, text: ['Three.'] }],
    triggers: [{ fight: 'fx_fight', x0: 200, x1: 300 }, { scene: 'fx_end', x0: 100, x1: 400, when: () => G.done.fx_after }],
  });
  scene('fx_scene', function* () {
    G.flags.float = true;
    yield S.say(['A fixture line.', '*A thought.', 'CAT| "Mrow."']);
    yield S.wait(0.3);
    yield S.walk(pip.x - 40);
    yield S.move(actor('cat'), 760, 80);
    yield S.rise(20); yield S.rise(0);
    yield S.fade(0.5, 0.2); yield S.fade(0, 0.2);
    yield S.until(() => true);
  });
  fight({
    id: 'fx_fight', ch: 1, arena: { camX: 0, minX: 40, maxX: 440, start: 80 }, phases: 2, need: 2,
    boss: () => ({ x: 380, y: 150, vis: true }),
    props: () => [{ id: 'fx_fl', kind: 'lamp', x: 240, y: 90, trick: 'swing', onTrick(p) { p.busy = 0.3; if (FIGHTS.fx_fight.cheat()) p.spent = 1; } }],
    begin(resume) { fightSet('p1_idle'); },
    states: {
      p1_idle(dt, t) { if (t > 0.6) fightSet('p1_hit'); },
      p1_hit(dt, t) { F.B.x = 240 + Math.cos(t * 2) * 140; if (touchesPip(F.B.x, F.B.y, 14)) fightHurt(); hitPossessed(F.B.x, 90, 20); if (t > 3) fightSet('p1_idle'); },
      stagger(dt, t) { if (t > 0.5) fightNextPhase(); },
    },
    cheat() { if (!/^p1/.test(F.state)) return false; if (fightMark()) fightSet('stagger'); return true; },
    phaseStart(n) { fightSet('p1_idle'); },
    finish() {
      fightSet('sealing');
      sealStart({ x: F.B.x, y: F.B.y, eyes: { tint: C.bloodIron, lines: ['Through its eyes: a fixture.'] }, count: 4, jar: Object.assign({ id: 'testjar' }, JARS.testjar),
        drawCreature(sx, sy, k, a, t) { softGlow(sx, sy, Math.max(2, Math.round(20 * k)), C.bloodIron, a); }, onDone: fightWin });
    },
    drawBoss(camX, t) { softGlow(Math.round(F.B.x - camX), F.B.y, 20, C.bloodIron, 0.8); },
    lights(camX, L) { L.push([F.B.x - camX, F.B.y, 30, 0.5, 0.2]); },
    after: 'fx_after',
  });
  scene('fx_after', function* () { yield S.say(['The fixture fight is over.']); });
  scene('fx_end', function* () {
    vigShow((g, t, age) => { rect(g, 100, 60, 280, 120, ca(C.uiInk, 0.8)); drawTreat(g, 240, 120, TREATS.fx_t1, 4); });
    yield S.say(['The fixture meal.']);
    vigHide();
    sealStart({ practice: true, count: 3, onDone: null });
    yield S.until(() => !SEAL.on);
    G.meals.push(1);
    endChapter();
  });
  chapter({ n: 1, num: 'I', place: 'FIXTURE', sub: 'the engine, exercised', room: 'fx_a', entry: 'start', handoff: ['HENRIK| "A hand-off line."'], dish: 'Fixture stew', recipe: 'recipe-lefse-gravlaks', memory: 'A fixture memory.' });
  validateRooms();
}

/* ---- the run ---- */
function fullRun(gentle) {
  WALK.gentle = gentle;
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
  if (!gentle) {
    for (const id in ROOMS) for (const side of ['left', 'right']) {
      if (ROOMS[id].exits && ROOMS[id].exits[side] && WALK.edges[id + ':' + side] !== 'crossed') throw new Error('Room edge never crossed: ' + id + ' ' + side);
    }
    for (const id in ROOMS) {
      if ((ROOMS[id].props || []).length < 3) throw new Error('Room ' + id + ' has fewer than three things to look at');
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
}

if (CHAPTERS.length === 1) { print('No chapter is built yet: walking the engine fixture.'); fixture(); }
fullRun(false);
const first = { frames: WALK.frames, rooms: Object.keys(ROOMS).length };
fullRun(true);
print('WALK OK');
print('  chapters built: ' + (CHAPTERS.length - 1) + ' · rooms: ' + first.rooms + ' · scenes: ' + Object.keys(SCENES).length + ' · fights: ' + Object.keys(FIGHTS).length);
print('  looked at ' + WALK.looked + ' things · took ' + WALK.taken + ' treats · possessed ' + WALK.possessed + ' props · ' + WALK.retries + ' retries timed · ' + WALK.saves + ' save resumes');
print('  normal run: ' + (first.frames * DT / 60).toFixed(1) + ' game-minutes at the bot’s pace · gentle run: ' + ((WALK.frames - first.frames) * DT / 60).toFixed(1) + ' · ' + DRAW_CALLS + ' draw calls checked');
for (const n of WALK.notes) print('  note: ' + n);
