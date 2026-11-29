/* Before-and-after pictures for Chapter 7 (Sprint 55). See review-ch1.js for how it is used. */
const F7 = { float: 2, patu: true, matches: true, blade: true, fore7: true };
view('r1-lower-01', 'ch7_lower', 'start', { flags: F7, done: { ch7_opening: true }, x: 200 });
view('r1-lower-02', 'ch7_lower', 'start', { flags: F7, done: { ch7_opening: true }, x: 520 });
const D7a = { ch7_opening: true, ch7_dock_in: true, 'fight-boitata': true, ch7_boitata_after: true };
view('r2-dock-01', 'ch7_dock', 'left', { flags: F7, done: D7a, x: 240 });
const D7b = Object.assign({ ch7_capuchin: true }, D7a);
view('r3-forest-01', 'ch7_forest', 'left', { flags: F7, done: D7b, x: 200 });
view('r3-forest-02', 'ch7_forest', 'left', { flags: F7, done: D7b, x: 480 });
view('r3-forest-03', 'ch7_forest', 'left', { flags: F7, done: D7b, x: 740 });
const D7c = Object.assign({ ch7_arrival: true }, D7b);
view('r4-house-01', 'ch7_house', 'left', { flags: F7, done: D7c, x: 330 });
const D7d = Object.assign({ ch7_two_things: true, ch7_cook: true, ch7_meal: true, ch7_after_taste: true, ch7_departure: true, ch7_erik: true }, D7c);
view('r5-galley-01', 'ch7_galley', 'left', { flags: Object.assign({ talk7: true, cooked7: true, meal7: true }, F7), done: D7d, x: 200 });
view('r5-galley-02', 'ch7_galley', 'left', { flags: Object.assign({ talk7: true, cooked7: true, meal7: true }, F7), done: D7d, x: 520 });
place('ch7_house', 'left', { flags: Object.assign({ talk7: true, cooked7: true }, F7), done: Object.assign({ ch7_two_things: true, ch7_cook: true }, D7c), x: 318 }); storyboard('s1-meal', 'ch7_meal', 30);
place('ch7_galley', 'left', { flags: Object.assign({ talk7: true, cooked7: true, meal7: true, talkE: 4 }, F7), done: D7d, x: 360 }); storyboard('s2-gift', 'ch7_gift', 20);
