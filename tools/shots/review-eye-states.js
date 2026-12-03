/* Pip's eye states (2 Dec 2026, issue #167): his two old ones (open, blink) and the five new ones (squint, wink, wide,
   sleepy, suspicious), each on Pip himself and on four things he can slip into: a lamp, a ring, a pan, a barrel. One
   drawing draws them all, pipEyesDraw(), so these are the game's own eyes and not copies. Then a strip of the
   suspicious tiptoe, past the first sleeping cat in the Chapter 4 alley.
     jsc tools/shot.js -- <an empty folder> tools/shots/review-eye-states.js
   In each row of the contact sheet: 01 Pip, 02 the lamp, 03 the ring, 04 the pan, 05 the barrel.
   Since 2 Dec 2026 his eyes on a thing are never smaller than his own, so the things show the full form of each state.
   The whisper is page text, and these pictures draw no text: it is not in them. */
const FL = { float: 2, bed: true, patu: true, meal: true, sconce: true, janitor: true, pan: true, matches: true, blade: true };
const STATES = [['1-open', null], ['2-blink', 'blink'], ['3-squint', 'squint'], ['4-wink', 'wink'], ['5-wide', 'wide'], ['6-sleepy', 'sleepy'], ['7-suspicious', 'sus']];
function eyes(k, other) {                                  // put his eyes in a state. PIPEYE.show is the game's own slot for a review picture
  PIPEYE.shutT = k === 'blink' ? 9 : 0;
  UI.clock = 100 + (other ? 0.95 : 0);                     // sin(clock * 3.3) is above 0 at 100.95 and below it at 100: the two ways he glances. Both are clear of the sleepy blink
  PIPEYE.show = k === 'blink' ? null : k;
}
const steady = () => { for (let i = 0; i < 300 && ((NOW / 1000) % 4 < 0.4 || (NOW / 1000) % 4 > 3.5); i++) advanceTimers(SHOT_DT * 1000); };   // not in the middle of his own four-second blink
const shots = {};                                          // state → the pictures of it, in order
const keep = (state, fn) => { (shots[state] = shots[state] || []).push(fn); };
/* 01: Pip himself, four times life size */
place('ch1_kitchen', 'left', { flags: FL, x: 300 });
for (const [name, k] of STATES) keep(name, (file) => { eyes(k); steady(); paint(file, (g) => { rect(g, 0, 0, W, H, C.gp1); g.save(); g.scale(4, 4); g.translate(60, 56); drawPip(g, NOW / 1000, false); g.restore(); }); });
keep('7-suspicious', (file) => { eyes('sus', true); steady(); paint(file, (g) => { rect(g, 0, 0, W, H, C.gp1); g.save(); g.scale(4, 4); g.translate(60, 56); drawPip(g, NOW / 1000, false); g.restore(); }); });   // and glancing the other way
/* 02 to 05: the lamp, the ring, the pan, the barrel, each with Pip inside it, the camera pushed in four times */
const inside = (setup, pick) => {
  for (const [name, k] of STATES) keep(name, (file) => {
    setup();
    const p = pick();
    POSS.prop = p; pip.x = p.x; CAM.x = camFollow(); eyes(k); steady();
    viewTo({ z: 4, x: p.x, y: clamp(p.y, 40, 150) }, 0);
    snap(file);
    POSS.prop = null; viewReset(); eyes(null);
  });
};
inside(() => { place('ch1_junction', 'left', { flags: { bed: true, float: 2, sconce: true, janitor: true }, x: 50, ticks: 0 }); pip.x = 70; tick(150); runOn(4); tick(40); }, () => PROPS.find(p => p.kind === 'lamp'));
inside(() => { place('ch1_corridor', 'left', { done: (() => { const d = {}; for (const id in SCENES) d[id] = true; d['fight-spider'] = true; return d; })(), flags: FL }); sceneStop(); }, () => PROPS.find(p => p.id === 'dc-hoop'));
inside(() => { place('ch2_yard', 'left', { flags: { float: 2, pan: true }, ticks: 0 }); pip.x = 70; tick(70); runOn(4); tick(30); }, () => PROPS.find(p => p.id === 'pan'));
inside(() => { place('ch3_gate', 'left', { flags: { patuAway: true, float: 2, patu: true }, ticks: 0 }); pip.x = 80; tick(70); runOn(6); tick(20); }, () => PROPS.find(p => p.id === 'barrel'));
/* the pictures are taken state by state, so that each state's row reads Pip, lamp, ring, pan, barrel */
for (const [name] of STATES) shots[name].forEach((fn, i) => fn('eyes-' + name + '-0' + (name === '7-suspicious' && i === 1 ? 6 : i > 1 && name === '7-suspicious' ? i : i + 1)));
/* Small things, with his eyes at their full size (Julia, 2 Dec 2026: on a thing they are never smaller than his own).
   01 the book, 02 the globe, 03 the stick, 04 the candle. Eyes open. */
const small = (file, setup, pick) => { setup(); const p = pick(); POSS.prop = p; pip.x = p.x; CAM.x = camFollow(); eyes(null); steady(); viewTo({ z: 4, x: p.x, y: clamp(p.y, 40, 150) }, 0); snap(file); POSS.prop = null; viewReset(); };
const gp = () => { place('ch1_gp', 'left', { done: (() => { const d = {}; for (const id in SCENES) d[id] = true; return d; })(), flags: FL }); sceneStop(); };
small('small-things-full-size-eyes-01', gp, () => PROPS.find(p => p.id === 'gp-book'));
small('small-things-full-size-eyes-02', gp, () => PROPS.find(p => p.id === 'gp-globe'));
small('small-things-full-size-eyes-03', () => { place('ch3_gate', 'left', { flags: { patuAway: true, float: 2, patu: true }, ticks: 0 }); pip.x = 80; tick(70); runOn(6); tick(20); }, () => PROPS.find(p => (p.kind || p.id) === 'stick'));
small('small-things-full-size-eyes-04', () => { place('ch4_square', 'left', { flags: { patuAway4: true, float: 2, patu: true, matches: true, meal: true }, done: { ch4_square_in: true }, ticks: 2 }); pip.x = 100; tick(4); runOn(8); tick(40); }, () => PROPS.find(p => (p.kind || p.id) === 'candle'));
/* His eyes on the three creatures he is held in, in the chant ring, with the pale rim they were given on 2 Dec 2026
   (on the Mamlambo they had been dark on dark). 01 the Mamlambo, 02 the Pocong, 03 the Boitatá. */
const ringShot = (label, file) => {
  FIGHTS[label].finish();
  for (let i = 0; i < 900 && !(SEAL.on && SEAL.step === 'chant'); i++) { runOn(2); advanceTimers(SHOT_DT * 1000); update(SHOT_DT); }
  eyes(null); steady(); viewTo({ z: 2, x: CAM.x + W / 2, y: 130 }, 0);
  snap(file); viewReset();
};
place('ch5_storage', 'left', { done: { ch5_iris: true, ch5_thud: true }, flags: { iris: 8, irisGone: true, blade: true, float: 2, patu: true, meal: true }, x: 120, ticks: 2 }); runOn(6); tick(20); ringShot('mamlambo', 'his-eyes-on-a-creature-01');
place('ch6_grove', 'left', { done: { ch6_grove_in: true }, flags: { float: 2, patu: true, meal: true, blade: true }, x: 60, ticks: 2 }); pip.x = 110; tick(4); runOn(8); tick(30); ringShot('pocong', 'his-eyes-on-a-creature-02');
place('ch7_dock', 'left', { done: { ch7_dock_in: true }, flags: { match: true, float: 2, patu: true, meal: true, blade: true, matches: true }, x: 60, ticks: 2 }); pip.x = 100; tick(4); runOn(8); tick(40); ringShot('boitata', 'his-eyes-on-a-creature-03');
/* the tiptoe: he walks in from the left, and goes on tiptoe as he comes to the first cat */
place('ch4_alley', 'left', { flags: Object.assign({ patu: true }, FL), done: (() => { const d = {}; for (const id in SCENES) d[id] = true; return d; })(), x: 70 }); sceneStop(); eyes(null); UI.clock = 50; PIPEYE.inputAt = 50;
PIPEYE.show = undefined;                                   // from here the game decides for itself
keysHeld.ArrowRight = true;
for (let i = 0; i < 400 && !SUS.on; i++) tick(1);
for (let n = 1; n <= 8; n++) { viewTo({ z: 3, x: pip.x + 20, y: FLOOR_Y - 34 }, 0); snap('tiptoe-past-a-sleeping-cat-0' + n); viewReset(); tick(n % 2 ? 3 : 4); }
keysHeld.ArrowRight = false;
