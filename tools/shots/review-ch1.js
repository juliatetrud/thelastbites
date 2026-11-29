/* Before-and-after pictures for Chapter 1 (Sprint 55): every room, then each scene that holds a picture.
   It names no drawing function, so the same file photographs the game before and after the pass:
     jsc tools/shot.js -- <dir> tools/shots/review-ch1.js [old-game.html]
   then python3 tools/contact.py <before-dir> <after-dir> tools/shots/review-ch1 "Chapter 1". */
const W1 = { ch1_wake: true };
view('r1-hall-01', 'ch1_hall', 'start', { done: W1, x: 240 });
view('r1-hall-02', 'ch1_hall', 'gp', { done: W1, x: 720 });
view('r1-hall-03', 'ch1_hall', 'gp', { done: W1, x: 1080 });
view('r1-hall-04', 'ch1_hall', 'right', { done: W1, flags: { bed: true, float: 1 } });
view('r2-grandparents-01', 'ch1_gp', 'left', { done: { ch1_gp_first: true, ch1_gp_call: true }, x: 230 });
view('r3-cabin646-01', 'ch1_cabin', 'left', { x: 240 });
const CD = { ch1_corr_nudge: true, ch1_sconce_pre: true };
view('r4-corridor-01', 'ch1_corridor', 'left', { done: CD, flags: { bed: true, float: 1 }, x: 250 });
view('r4-corridor-02', 'ch1_corridor', 'left', { done: CD, flags: { bed: true, float: 2, sconce: true }, x: 300 });
view('r4-corridor-03', 'ch1_corridor', 'left', { done: CD, flags: { bed: true, float: 2, sconce: true }, x: 720 });
view('r5-junction-01', 'ch1_junction', 'right', { flags: { bed: true, float: 2, sconce: true, janitor: true }, done: { 'fight-spider': true, ch1_spider_after: true }, x: 250 });
place('ch1_junction', 'left', { flags: { bed: true, float: 2, sconce: true, janitor: true }, x: 50, ticks: 0 });
pip.x = 70; tick(150); runOn(4); tick(160); snap('r5-junction-02');
view('r6-kitchen-01', 'ch1_kitchen', 'left', { flags: { float: 2 }, done: { 'fight-spider': true }, x: 200 });
view('r6-kitchen-02', 'ch1_kitchen', 'left', { flags: { float: 2, meal: true, talk: 2 }, done: { 'fight-spider': true, ch1_plate: true, ch1_meal: true }, x: 520 });
view('r7-deck-01', 'ch1_deck', 'left', { flags: { float: 2, meal: true, story: true }, x: 200 });
view('r7-deck-02', 'ch1_deck', 'left', { flags: { float: 2, meal: true, story: true, glimpse: true }, done: { ch1_farewell: true }, x: 560 });

place('ch1_gp', 'left', { ticks: 0, x: 60 }); storyboard('s1-grandparents', 'ch1_gp_first', 6);
place('ch1_cabin', 'left', { x: 262 }); storyboard('s2-mirror', 'ch1_mirror', 12);
place('ch1_cabin', 'left', { x: 400, flags: { mirror: true } }); storyboard('s3-bed', 'ch1_bed', 8);
place('ch1_corridor', 'left', { done: CD, flags: { bed: true, float: 1 }, x: 420 }); storyboard('s4-wire', 'ch1_wire_shock', 8);
place('ch1_kitchen', 'left', { flags: { float: 2 }, done: { 'fight-spider': true, ch1_plate: true }, x: 330 }); storyboard('s5-meal', 'ch1_meal', 36);
place('ch1_deck', 'left', { flags: { float: 2, meal: true, story: true }, x: 560 }); storyboard('s6-farewell', 'ch1_farewell', 12);
place('ch1_deck', 'left', { flags: { float: 2, meal: true, story: true, glimpse: true }, done: { ch1_farewell: true }, x: 560 }); storyboard('s7-offer', 'ch1_offer', 8);
