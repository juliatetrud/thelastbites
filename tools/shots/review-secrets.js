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
