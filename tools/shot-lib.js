/* tools/shot-lib.js — what a picture spec can call (see tools/shot.js). Evaluated in the game's own scope. */
const SHOT_DT = 1 / 30;
function tick(n) { for (let i = 0; i < (n || 1); i++) { advanceTimers(SHOT_DT * 1000); update(SHOT_DT); } render(NOW); }
/* Put Pip in a room as if the story had reached it. opts: { flags, done, treats, jars, x, alt, ticks } */
function place(roomId, entry, opts) {
  opts = opts || {};
  if (UI.mode === 'gate') gateOpen();
  sceneStop();
  G = freshGame();
  G.chapter = ROOMS[roomId].ch;
  Object.assign(G.flags, opts.flags || {}); Object.assign(G.done, opts.done || {});
  if (opts.treats) G.treats = opts.treats;
  if (opts.jars) G.jars = opts.jars;
  UI.mode = 'play'; FADE.a = 0; FADE.to = 0;
  document.getElementById('title-screen').style.display = 'none';
  enterRoom(roomId, entry || 'left');
  if (opts.x !== undefined) pip.x = opts.x;
  if (opts.alt) pip.float.altitude = opts.alt;
  CAM.x = camFollow();
  tick(opts.ticks === undefined ? 4 : opts.ticks);
}
function snap(name) { render(NOW); SHOT(name); }
/* A picture that is not a room: paint(name, (g, t) => dishView(g, t, foodLefse)) */
function paint(name, fn) { ctx.clearRect(0, 0, W, H); fn(ctx, NOW / 1000); SHOT(name); }
/* Let narration and scenes run on, answering Space, for up to n frames or until the player has the controls. */
function runOn(n) {
  for (let i = 0; i < n; i++) {
    if (dialogue.active && !dialogue.closing) { if (dialogue.showingChoices) confirmChoice(0); else onKey('Space'); }
    else if (UI.wantKey) onKey(UI.wantKey);
    else if (isFree() && !F.on) break;
    advanceTimers(SHOT_DT * 1000); update(SHOT_DT);
  }
  render(NOW);
}
/* One picture of a room: view(name, room, entry, opts) is place() and snap() together. */
function view(name, roomId, entry, opts) { place(roomId, entry, opts); snap(name); }
/* A scene as a strip of pictures, for before-and-after sheets: place() Pip first, then storyboard(name, sceneId, max).
   A frame is taken each time the scene stops for the player (a finished line of text, a key it asks for) and about
   once a second while a picture is held over the room, the close camera is in, or a stage is up. A frame that matches the one before it is dropped. It names
   no drawing function, so the same spec photographs the game before and after a cinematic is redrawn. */
function frameSig() { const b = document.getElementById('canvas')._buf; let h = 7; for (let i = 0; i < b.length; i += 61) h = (h * 31 + b[i]) | 0; return h; }
function storyboard(name, sceneId, max) {
  let n = 0, last = null, since = 9;
  const take = () => { render(NOW); const s = frameSig(); since = 0; if (s === last) return; last = s; n++; SHOT(name + '-' + String(n).padStart(2, '0')); };
  const room = ROOM;
  playScene(sceneId);
  const here = () => (typeof CUT !== 'undefined' && CUT.on ? CUT.keep.room : ROOM);    // a scene that cuts to a stage is still in its room
  for (let i = 0; i < 9000 && n < (max || 12) && UI.mode === 'play' && here() === room && (RUN.it || dialogue.active || TRANS.on); i++) {
    if (dialogue.active && !dialogue.closing) {
      if (dialogue.showingChoices) { take(); confirmChoice(0); }
      else if (!dialogue.lineComplete) onKey('Space');
      else { take(); onKey('Space'); }
    } else if (UI.wantKey) { take(); onKey(UI.wantKey); }
    else if (since >= 1.2 && (VIG.paint || (typeof VIEW !== 'undefined' && (VIEW.z !== 1 || VIEW.bars > 0)) || (typeof CUT !== 'undefined' && CUT.on))) take();   // a held picture, the close camera, or a stage
    advanceTimers(SHOT_DT * 1000); update(SHOT_DT); since += SHOT_DT;
  }
  render(NOW);
}
