/* Before-and-after pictures for Chapter 8 (Sprint 55). See review-ch1.js for how it is used. */
const F8 = { float: 2, patu: true, matches: true, blade: true };
const D8s = { ch8_opening: true, ch8_street2: true, ch8_stoop: true };
view('r1-street-01', 'ch8_street', 'start', { flags: F8, done: D8s, x: 200 });
view('r1-street-02', 'ch8_street', 'start', { flags: F8, done: D8s, x: 480 });
view('r1-street-03', 'ch8_street', 'start', { flags: F8, done: D8s, x: 740 });
const D8h = Object.assign({ ch8_hallway: true }, D8s);
view('r2-hall-01', 'ch8_hall', 'left', { flags: F8, done: D8h, x: 240 });
const D8k = Object.assign({ ch8_kitchen_in: true, 'fight-shadow': true, ch8_well: true }, D8h);
view('r3-kitchen-01', 'ch8_kitchen', 'left', { flags: Object.assign({ whole: true }, F8), done: D8k, x: 200 });
const F8b = Object.assign({ whole: true, 'free-pocong': true, pierogi: true, veil: true, oneMore: true }, F8);
const D8b = Object.assign({ ch8_release: true, ch8_henrik: true, ch8_cook: true, ch8_veil: true, ch8_one_more: true, ch8_walk_babcia: true, ch8_babcia_in: true, ch8_babcia_look: true }, D8k);
view('r4-babcia-01', 'ch8_babcia', 'left', { flags: F8b, done: D8b, x: 200 });
place('ch8_kitchen', 'left', { flags: F8, done: Object.assign({ ch8_kitchen_in: true, 'fight-shadow': true }, D8h), x: 200 }); storyboard('s1-well', 'ch8_well', 34);
place('ch8_kitchen', 'left', { flags: Object.assign({ whole: true, 'free-pocong': true, pierogi: true }, F8), done: Object.assign({ ch8_release: true, ch8_henrik: true, ch8_cook: true }, D8k), x: 250 }); storyboard('s2-veil', 'ch8_veil', 24);
