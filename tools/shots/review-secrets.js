/* The hidden rooms (30 Nov 2026): one in each chapter, and the cubby behind the lighthouse in each ship visit.
   jsc tools/shot.js -- <an empty folder> tools/shots/review-secrets.js */
const FX = { float: 2, patu: true, meal: true, bed: true };
for (let n = 1; n <= 8; n++) { place('x' + n + '_nook', 'left', { flags: FX, x: 180 }); tick(6); snap('ch' + n + '-hidden-room'); }
for (const n of [1, 4, 7]) { place('s' + n + '_nook', 'left', { flags: FX, x: 180 }); tick(6); snap('ship-visit-' + n + '-cubby'); }
place('ch1_corridor', 'left', { flags: Object.assign({ sconce: true, janitor: true }, FX), x: 350 }); tick(8); snap('way-1-crack-in-the-corridor');
place('ch2_kasmu', 'left', { flags: Object.assign({ 'way-x2-way': true, pan: true }, FX), x: 215 }); tick(8); snap('way-2-door-in-the-boulder');
place('ch3_lower', 'start', { flags: Object.assign({ 'way-x3-way': true }, FX), x: 450 }); tick(8); snap('way-3-where-the-fish-went');
place('s1_hall', 'c646', { flags: Object.assign({ 'way-s1-way': true }, FX), x: 1000 }); tick(8); snap('way-ship-behind-the-lighthouse');
place('ch5_lower', 'start', { flags: FX, x: 480 }); tick(8); snap('finds-5-up-high-in-the-hold');
/* The surprise (1 Dec 2026): the last snail of the great snail breakout, behind the wardrobe in Cabin 646. */
place('s1_cabin', 'door', { flags: Object.assign({ 'way-snail': true }, FX), x: 110 }); tick(8); snap('snail-0-the-way-behind-the-wardrobe');
place('s1_snail', 'left', { flags: FX, x: 110 }); tick(8); snap('snail-1-after-bergen');
place('s7_snail', 'left', { flags: FX, x: 330 }); tick(8); snap('snail-7-after-alter-do-chao');
/* Its wink, after its last line (Julia, 1 Dec 2026). The camera is pushed in four times: eyes open, then mid-wink. */
place('s4_snail', 'left', { flags: FX, x: 230 }); tick(8); VIEW.z = 4; VIEW.x = 272; VIEW.y = FLOOR_Y - 22; render(NOW); snap('snail-wink-1-eyes-open');
SNAIL.t0 = UI.clock - 0.55; render(NOW); snap('snail-wink-2-mid-wink'); SNAIL.t0 = -9; VIEW.z = 1;
