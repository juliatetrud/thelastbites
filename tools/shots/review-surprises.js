/* Two more surprises (2 Dec 2026, issue #163): the captain's ghost on the bridge, and the Nøkken behind glass. Both are
   new rooms, so there is no "before".
     jsc tools/shot.js -- <an empty folder> tools/shots/review-surprises.js
   bridge-01 the passage on the sixth visit, with the CREW ONLY plate   -02 the way open   -03 the bridge   -04 the captain, close
   -05 the captain speaking
   below-01 the Chapter 2 lower deck, with the hatch   -02 the hatch open   -03 the room under it   -04 the Nøkken, close
   -05 the Nøkken while it is looked at: the bow is still and the eyes are up */
const ALL = {}; for (const id in SCENES) ALL[id] = true; for (const f in FIGHTS) ALL['fight-' + f] = true;
const FL = { float: 2, bed: true, patu: true, meal: true, sconce: true, janitor: true, pan: true, hatch: true, matches: true, blade: true };
const talk = (id) => { const p = ROOM.props.find(q => q.id === id); pip.x = p.x - 30; pip.body.facing = 'right'; say(id, typeof p.text === 'function' ? p.text() : p.text); for (let i = 0; i < 40 && !dialogue.lineComplete; i++) tick(1); };
const hush = () => { if (dialogue.active) { dialogue.active = false; dialogue.node = null; } UI.textRun = 0; };
PIPEYE.show = null;                                        // his ordinary eyes throughout
/* the bridge */
place('s6_hall', 'c646', { done: ALL, flags: FL, x: 1230 }); sceneStop(); tick(6); snap('bridge-01');
G.flags['way-s6-bridge'] = true; tick(2); snap('bridge-02');
place('s6_bridge', 'left', { done: ALL, flags: Object.assign({ 'way-s6-bridge': true }, FL), x: 190 }); sceneStop(); tick(8); snap('bridge-03');
viewTo({ z: 3, x: 282, y: 128 }, 0); snap('bridge-04');
talk('s6_bridge-res'); viewTo({ z: 3, x: 282, y: 128 }, 0); tick(3); snap('bridge-05'); hush(); viewReset();
/* below */
place('ch2_lower', 'left', { done: ALL, flags: FL, x: 150 }); sceneStop(); tick(6); snap('below-01');
G.flags['way-x2-below'] = true; tick(2); snap('below-02');
place('x2_below', 'left', { done: ALL, flags: Object.assign({ 'way-x2-below': true }, FL), x: 150 }); sceneStop(); tick(8); snap('below-03');
viewTo({ z: 3, x: 290, y: 108 }, 0); snap('below-04');
talk('x2_below-res'); viewTo({ z: 3, x: 290, y: 108 }, 0); tick(3); snap('below-05'); hush(); viewReset();
