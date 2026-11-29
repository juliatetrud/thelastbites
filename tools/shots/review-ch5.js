/* Before-and-after pictures for Chapter 5 (Sprint 55). See review-ch1.js for how it is used. */
const F5 = { float: 2, patu: true, matches: true, fore5: true };
view('r1-hold-01', 'ch5_lower', 'start', { flags: F5, done: { ch5_opening: true }, x: 200 });
view('r1-hold-02', 'ch5_lower', 'start', { flags: F5, done: { ch5_opening: true }, x: 520 });
const D5a = { ch5_opening: true, ch5_iris: true, ch5_thud: true, 'fight-mamlambo': true, ch5_seal: true, ch5_after: true };
const F5a = Object.assign({ iris: 8, irisGone: true, blade: true }, F5);
view('r2-storage-01', 'ch5_storage', 'left', { flags: F5a, done: D5a, x: 240 });
view('r3-street-01', 'ch5_saldanha', 'left', { flags: F5a, done: D5a, x: 200 });
view('r3-street-02', 'ch5_saldanha', 'left', { flags: F5a, done: D5a, x: 480 });
view('r3-street-03', 'ch5_saldanha', 'left', { flags: F5a, done: D5a, x: 740 });
view('r4-yard-01', 'ch5_courtyard', 'left', { flags: Object.assign({ bagOn: true }, F5a), done: Object.assign({ ch5_courtyard_in: true, ch5_messenger: true }, D5a), x: 200 });
const D5b = Object.assign({ ch5_messenger: true, ch5_cook: true, ch5_meal: true, ch5_farewell: true, ch5_henrik: true }, D5a);
view('r5-galley-01', 'ch5_galley', 'left', { flags: Object.assign({ bagOn: true, cooked5: true, meal5: true }, F5a), done: D5b, x: 200 });
view('r5-galley-02', 'ch5_galley', 'left', { flags: Object.assign({ bagOn: true, cooked5: true, meal5: true }, F5a), done: D5b, x: 520 });
place('ch5_storage', 'left', { flags: Object.assign({}, F5, { iris: 4 }), done: { ch5_opening: true, ch5_iris: true }, x: 236 }); storyboard('s1-hold', 'ch5_hold', 14);
place('ch5_storage', 'left', { flags: Object.assign({}, F5, { iris: 7 }), done: { ch5_opening: true, ch5_iris: true, ch5_hold: true }, x: 236 }); storyboard('s2-send', 'ch5_send', 40);
place('ch5_courtyard', 'left', { flags: Object.assign({ bagOn: true, cooked5: true }, F5a), done: Object.assign({ ch5_courtyard_in: true, ch5_messenger: true, ch5_cook: true }, D5a), x: 170 }); storyboard('s3-meal', 'ch5_meal', 14);
