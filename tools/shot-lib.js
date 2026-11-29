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
