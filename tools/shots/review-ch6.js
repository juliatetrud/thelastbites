/* Before-and-after pictures for Chapter 6 (Sprint 55). See review-ch1.js for how it is used. */
const F6 = { float: 2, patu: true, matches: true, blade: true, fore6: true };
view('r1-lower-01', 'ch6_lower', 'start', { flags: F6, done: { ch6_opening: true }, x: 200 });
view('r1-lower-02', 'ch6_lower', 'start', { flags: F6, done: { ch6_opening: true }, x: 520 });
const D6a = { ch6_opening: true, ch6_grove_in: true, 'fight-pocong': true, ch6_pocong_after: true, ch6_soothe: true };
view('r2-grove-01', 'ch6_grove', 'left', { flags: F6, done: D6a, x: 240 });
view('r3-town-01', 'ch6_kolonodale', 'left', { flags: F6, done: D6a, x: 200 });
view('r3-town-02', 'ch6_kolonodale', 'left', { flags: F6, done: D6a, x: 480 });
view('r3-town-03', 'ch6_kolonodale', 'left', { flags: F6, done: D6a, x: 740 });
const D6b = Object.assign({ ch6_tirta: true }, D6a);
view('r4-warung-01', 'ch6_warung', 'left', { flags: F6, done: D6b, x: 330 });
const D6c = Object.assign({ ch6_cook: true, ch6_meal: true, ch6_after_taste: true, ch6_farewell: true, ch6_flash: true, ch6_photo: true }, D6b);
view('r5-galley-01', 'ch6_galley', 'left', { flags: Object.assign({ cooked6: true, meal6: true }, F6), done: D6c, x: 200 });
view('r5-galley-02', 'ch6_galley', 'left', { flags: Object.assign({ cooked6: true, meal6: true }, F6), done: D6c, x: 520 });
place('ch6_warung', 'left', { flags: Object.assign({ cooked6: true }, F6), done: Object.assign({ ch6_cook: true }, D6b), x: 380 }); storyboard('s1-meal', 'ch6_meal', 18);
