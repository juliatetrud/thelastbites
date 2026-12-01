/* Babcia and Dziadek walking (1 Dec 2026, for Julia's approval). The drawings are drawBabciaWalk and drawDziadekWalk,
   from art/galleries/character-gallery.html. jsc tools/shot.js -- <an empty folder> tools/shots/review-walks.js */
const back = (g) => { rect(g, 0, 0, W, H, C.gp1); rect(g, 0, 200, W, H - 200, C.gp0); rect(g, 0, 200, W, 1, C.gpHi); };
paint('1-babcia-one-stride', (g) => { back(g); for (let i = 0; i < 8; i++) drawBabciaWalk(g, 40 + i * 57, 200, i / 8 * 0.56, false, { walk: true }); });
paint('2-dziadek-one-stride', (g) => { back(g); for (let i = 0; i < 8; i++) drawDziadekWalk(g, 40 + i * 57, 200, i / 8 * 0.74, false, { walk: true }); });
paint('3-babcia-takes-his-arm', (g) => { back(g); for (let i = 0; i < 5; i++) { const k = i / 4; drawDziadekWalk(g, 44 + i * 92, 200, 0, false, { walk: false, held: k, look: k > 0 }); drawBabciaWalk(g, 68 + i * 92, 200, 0, i === 4, { walk: false, reach: k, reachDir: -1, look: k > 0 }); } });
paint('4-standing-drawings-for-comparison', (g) => { back(g); drawDziadekStanding(g, 200, 200, 0, false); drawBabciaStanding(g, 224, 200, 0, false); drawDziadekWalk(g, 300, 200, 0, false, { walk: false }); drawBabciaWalk(g, 324, 200, 0, false, { walk: false }); });
const F8 = { float: 2, patu: true, meal: true, blade: true };
const last = (ok, name) => {
  HOME_WALK_OK = ok;
  place('ch8_kitchen', 'right', { done: { ch8_kitchen_in: true, 'fight-shadow': true, ch8_well: true, ch8_release: true, ch8_henrik: true, ch8_cook: true, ch8_veil: true, ch8_epilogue: true }, flags: Object.assign({ whole: true, 'free-pocong': true, pierogi: true, gifted: true, oneMore: true, crossed: true, epilogue: true, bagHome: true, wave: true }, F8), x: 406 });
  actor('henrik').hidden = true; const b = actor('babcia'), d = actor('dziadek'), K = ROOMS.ch8_kitchen;
  b.hidden = false; b.x = 58; b.face = 1; d.hidden = false; d.x = 34; d.face = 1; K.seenA = 1; K.reach = 1; K.saw = true; K.homeT = -1; pip.x = 406; tick(2); snap(name);
};
last(false, '5-the-last-picture-as-the-game-shows-it-now');
last(true, '6-the-last-picture-with-the-walk-approved');
HOME_WALK_OK = true;
place('ch8_kitchen', 'right', { done: { ch8_kitchen_in: true, 'fight-shadow': true, ch8_epilogue: true }, flags: Object.assign({ whole: true, 'free-pocong': true, crossed: true, epilogue: true }, F8), x: 406 });
actor('henrik').hidden = true; actor('babcia').hidden = false; actor('babcia').x = 70; actor('dziadek').hidden = false; actor('dziadek').x = 30; ROOMS.ch8_kitchen.homeT = 0; ROOMS.ch8_kitchen.reach = 0; ROOMS.ch8_kitchen.saw = false; tick(9); snap('7-coming-in-at-the-door-with-the-walk');
HOME_WALK_OK = false;
