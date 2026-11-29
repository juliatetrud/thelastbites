/* Before-and-after pictures for Chapter 4 (Sprint 55). See review-ch1.js for how it is used. */
const F4 = { float: 2, patu: true, matches: true };
view('r1-alley-01', 'ch4_alley', 'start', { flags: F4, done: { ch4_opening: true }, x: 240 });
view('r1-alley-02', 'ch4_alley', 'start', { flags: Object.assign({ patuAway4: true }, F4), done: { ch4_opening: true, ch4_bolt: true }, x: 560 });
view('r1-alley-03', 'ch4_alley', 'start', { flags: Object.assign({ patuAway4: true, fore4: true }, F4), done: { ch4_opening: true, ch4_bolt: true }, x: 860 });
view('r1-alley-04', 'ch4_alley', 'right', { flags: Object.assign({ patuAway4: true, fore4: true }, F4), done: { ch4_opening: true, ch4_bolt: true } });
const D4a = { ch4_opening: true, ch4_bolt: true, ch4_square_in: true, 'fight-kara': true, ch4_kara_after: true };
view('r2-square-01', 'ch4_square', 'left', { flags: F4, done: D4a, x: 240 });
view('r3-kitchen-01', 'ch4_kitchen', 'left', { flags: Object.assign({ walnuts: true }, F4), done: Object.assign({ ch4_door: true, ch4_walnuts: true }, D4a), x: 250 });
view('r4-galley-01', 'ch4_galley', 'left', { flags: Object.assign({ walnuts: true, cooked4: true, meal4: true, talk4: true, jar4: true }, F4), done: Object.assign({ ch4_door: true, ch4_walnuts: true, ch4_cook: true, ch4_meal: true, ch4_omer: true, ch4_photo: true }, D4a), x: 200 });
view('r4-galley-02', 'ch4_galley', 'left', { flags: Object.assign({ walnuts: true, cooked4: true, meal4: true, talk4: true, jar4: true }, F4), done: Object.assign({ ch4_door: true, ch4_walnuts: true, ch4_cook: true, ch4_meal: true, ch4_omer: true, ch4_photo: true }, D4a), x: 520 });
place('ch4_kitchen', 'left', { flags: Object.assign({ walnuts: true, cooked4: true }, F4), done: Object.assign({ ch4_door: true, ch4_walnuts: true, ch4_cook: true }, D4a), x: 300 }); storyboard('s1-meal', 'ch4_meal', 16);
