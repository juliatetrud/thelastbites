/* Before-and-after pictures for Chapter 2 (Sprint 55). See review-ch1.js for how it is used. */
const F2 = { float: 2, patu: false };
view('r1-lowerdeck-01', 'ch2_lower', 'start', { flags: F2, done: { ch2_opening: true }, x: 240 });
view('r1-lowerdeck-02', 'ch2_lower', 'start', { flags: F2, done: { ch2_opening: true }, x: 520 });
view('r1-lowerdeck-03', 'ch2_lower', 'start', { flags: Object.assign({ hatch: true }, F2), done: { ch2_opening: true, ch2_patu: true }, x: 760 });
view('r2-kasmu-01', 'ch2_kasmu', 'left', { flags: Object.assign({ pan: true, hatch: true }, F2), x: 240 });
view('r2-kasmu-02', 'ch2_kasmu', 'left', { flags: Object.assign({ pan: true, hatch: true }, F2), x: 600 });
view('r2-kasmu-03', 'ch2_kasmu', 'left', { flags: Object.assign({ pan: true, hatch: true }, F2), x: 960 });
view('r3-yard-01', 'ch2_yard', 'right', { flags: Object.assign({ pan: true, hatch: true }, F2), done: { 'fight-haldjas': true, ch2_leida_meets: true }, x: 240 });
view('r4-cottage-01', 'ch2_cottage', 'left', { flags: Object.assign({ pan: true, hatch: true }, F2), done: { 'fight-haldjas': true, ch2_leida_meets: true }, x: 200 });
view('r4-cottage-02', 'ch2_cottage', 'left', { flags: Object.assign({ pan: true, hatch: true, cooked: true, meal2: true }, F2), done: { 'fight-haldjas': true, ch2_leida_meets: true, ch2_cook: true, ch2_meal: true }, x: 330 });
place('ch2_lower', 'start', { flags: Object.assign({ hatch: true }, F2), done: { ch2_opening: true, ch2_patu: true }, x: 712 }); storyboard('s1-pan', 'ch2_pan', 12);
place('ch2_cottage', 'left', { flags: Object.assign({ pan: true, hatch: true, cooked: true }, F2), done: { 'fight-haldjas': true, ch2_leida_meets: true, ch2_cook: true }, x: 300 }); storyboard('s2-meal', 'ch2_meal', 18);
