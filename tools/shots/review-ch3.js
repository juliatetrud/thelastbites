/* Before-and-after pictures for Chapter 3 (Sprint 55). See review-ch1.js for how it is used. */
const F3 = { float: 2, patu: true };
const D3a = { ch3_opening: true, ch3_man: true, 'fight-shuck': true, ch3_shuck_after: true };
view('r1-lowerdeck-01', 'ch3_lower', 'start', { flags: F3, done: { ch3_opening: true }, x: 240 });
view('r1-lowerdeck-02', 'ch3_lower', 'start', { flags: Object.assign({ fore3: true }, F3), done: { ch3_opening: true }, x: 600 });
view('r1-lowerdeck-03', 'ch3_lower', 'right', { flags: Object.assign({ fore3: true }, F3), done: { ch3_opening: true } });
view('r2-docks-01', 'ch3_dock', 'left', { flags: F3, done: { ch3_opening: true, ch3_man: true }, x: 240 });
view('r2-docks-02', 'ch3_dock', 'left', { flags: F3, done: { ch3_opening: true, ch3_man: true }, x: 520 });
view('r2-docks-03', 'ch3_dock', 'right', { flags: F3, done: { ch3_opening: true, ch3_man: true } });
view('r3-dockgate-01', 'ch3_gate', 'right', { flags: F3, done: D3a, x: 240 });
view('r4-bevois-01', 'ch3_bevois', 'left', { flags: F3, done: D3a, x: 240 });
view('r4-bevois-02', 'ch3_bevois', 'left', { flags: F3, done: D3a, x: 520 });
view('r4-bevois-03', 'ch3_bevois', 'right', { flags: F3, done: D3a });
const K3F = Object.assign({ wine: true, wine3: true, cooked3: true }, F3), K3D = Object.assign({ ch3_edie: true, ch3_sandy: true, ch3_cook: true, ch3_michel: true }, D3a);
view('r5-kitchen-01', 'ch3_kitchen', 'left', { flags: K3F, done: K3D, x: 200 });
view('r5-kitchen-02', 'ch3_kitchen', 'left', { flags: K3F, done: K3D, x: 520 });
place('ch3_kitchen', 'left', { flags: K3F, done: K3D, x: 340 }); storyboard('s1-meal', 'ch3_meal', 18);
