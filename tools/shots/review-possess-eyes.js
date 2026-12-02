/* Every kind of thing Pip can slip into, in the game itself, with his eyes on it: open, and mid-blink (1 Dec 2026).
   The eyes are drawn by possEyes(), which calls the same pipEyesDraw() that draws Pip's own. The camera is pushed in
   four times so they can be judged. In each pair, 01 is eyes open and 02 is mid-blink.
   jsc tools/shot.js -- <an empty folder> tools/shots/review-possess-eyes.js
   Pip himself, before and after, is tools/shots/review-possess-eyes-pip.js (run it against the game as it was, and as it is). */
const ALL = {}; for (const id in SCENES) ALL[id] = true; for (const f in FIGHTS) ALL['fight-' + f] = true;
const FL = { float: 2, bed: true, patu: true, meal: true, sconce: true, janitor: true, pan: true, matches: true, blade: true };
const kindOf = (p) => p.kind || String(p.id).replace(/\d+$/, '');
const steady = () => { for (let i = 0; i < 300 && ((NOW / 1000) % 4 < 0.4 || (NOW / 1000) % 4 > 3.5); i++) advanceTimers(SHOT_DT * 1000); };   // not in the middle of his own blink
const done = {};
let n = 0;
const inside = (label, p, z) => {                          // Pip inside p: eyes open, then shut
  n++;
  const name = 'thing-' + (n < 10 ? '0' : '') + n + '-' + label;
  POSS.prop = p; pip.x = p.x; CAM.x = camFollow(); PIPEYE.shutT = 0; steady();
  viewTo({ z: z || 4, x: p.x, y: clamp(p.y, 40, 150) }, 0);
  snap(name + '-01');                                      // 01: eyes open
  PIPEYE.shutT = 9; snap(name + '-02'); PIPEYE.shutT = 0;  // 02: mid-blink
  POSS.prop = null; viewReset();
};
/* the things in rooms: the first room that has each kind */
for (const id in ROOMS) {
  if (!(ROOMS[id].possess || []).some(p => !done[kindOf(p)])) continue;
  place(id, 'left', { done: ALL, flags: FL }); sceneStop();
  for (const p of PROPS) { const k = kindOf(p); if (done[k]) continue; done[k] = true; inside(k, p, p.h > 50 ? 2 : 4); }
}
place('ch1_corridor', 'left', { done: ALL, flags: { bed: true, float: 1 }, x: 400 }); sceneStop(); { const w = PROPS.find(q => q.id === 'wire'); if (w) inside('wire', w); }   // the fallen wire is only there until the lights are mended
/* the things in fights: each fight is begun as its own picture spec begins it */
const fightProps = (fight) => { const seen = {}; for (const p of PROPS) { const k = kindOf(p); if (seen[k]) continue; seen[k] = true; inside(k + '-in-the-' + fight + '-fight', p); } };
place('ch1_junction', 'left', { flags: { bed: true, float: 2, sconce: true, janitor: true }, x: 50, ticks: 0 }); pip.x = 70; tick(150); runOn(4); tick(40); fightProps('spider');
place('ch2_yard', 'left', { flags: { float: 2, pan: true }, ticks: 0 }); pip.x = 70; tick(70); runOn(4); tick(30); fightProps('haldjas');
place('ch3_gate', 'left', { flags: { patuAway: true, float: 2, patu: true }, ticks: 0 }); pip.x = 80; tick(70); runOn(6); tick(20); fightProps('shuck');
place('ch4_square', 'left', { flags: { patuAway4: true, float: 2, patu: true, matches: true, meal: true }, done: { ch4_square_in: true }, ticks: 2 }); pip.x = 100; tick(4); runOn(8); tick(40); fightProps('kara');
place('ch5_storage', 'left', { done: { ch5_iris: true, ch5_thud: true }, flags: { iris: 8, irisGone: true, blade: true, float: 2, patu: true, meal: true }, x: 120, ticks: 2 }); runOn(6); tick(20); fightProps('mamlambo');
const ring = (label) => {                                  // worn down, slipped into, and held in the ring: the creature has his eyes
  FIGHTS[label].finish();
  for (let i = 0; i < 900 && !(SEAL.on && SEAL.step === 'chant'); i++) { runOn(2); advanceTimers(SHOT_DT * 1000); update(SHOT_DT); }
  PIPEYE.shutT = 0; steady(); viewTo({ z: 2, x: CAM.x + W / 2, y: 130 }, 0);
  snap('creature-' + label + '-01'); PIPEYE.shutT = 9; snap('creature-' + label + '-02'); PIPEYE.shutT = 0; viewReset();
};
ring('mamlambo');
place('ch6_grove', 'left', { done: { ch6_grove_in: true }, flags: { float: 2, patu: true, meal: true, blade: true }, x: 60, ticks: 2 }); pip.x = 110; tick(4); runOn(8); tick(30); fightProps('pocong'); ring('pocong');
place('ch7_dock', 'left', { done: { ch7_dock_in: true }, flags: { match: true, float: 2, patu: true, meal: true, blade: true, matches: true }, x: 60, ticks: 2 }); pip.x = 100; tick(4); runOn(8); tick(40); fightProps('boitata'); ring('boitata');
