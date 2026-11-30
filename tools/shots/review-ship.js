/* Pictures of the ship between ports (Sprint 59): for each of the seven visits, Cabin 646, the passage outside it
   (at the cabin door, and at the stairs) and Henrik's kitchen.
     jsc tools/shot.js -- <dir> tools/shots/review-ship.js
   then python3 tools/contact.py <an empty folder> <dir> tools/shots/review-ship "THE SHIP BETWEEN PORTS".
   These rooms were not in the game before, so the sheet's BEFORE rows are empty. */
const SHIP_TO = [null, 'kasmu', 'southampton', 'istanbul', 'saldanha', 'kolonodale', 'alter-do-chao', 'greenpoint'];
const SHIP_DONE = [null, {}, {}, {}, { ch4_photo: true }, { ch5_henrik: true }, { ch6_photo: true }, { ch7_erik: true }];
for (let n = 1; n <= 7; n++) {
  const name = n + '-to-' + SHIP_TO[n], flags = { float: 2, patu: n >= 2, off: n, talkE: 9 }, jars = ['mamlambo', 'pocong', 'boitata'].slice(0, Math.max(0, n - 4));
  const done = Object.assign({ ['s' + n + '_aboard']: true, ['s' + n + '_henrik']: true }, SHIP_DONE[n]);
  const meals = () => { G.meals = []; for (let k = 1; k <= n; k++) G.meals.push(k); };
  place('s' + n + '_cabin', 'door', { flags, done, jars, x: 250 }); meals(); snap(name + '-01');
  place('s' + n + '_hall', 'c646', { flags, done, jars, x: 1130 }); meals(); snap(name + '-02');
  place('s' + n + '_hall', 'right', { flags, done, jars, x: 1340 }); meals(); snap(name + '-03');
  place(n <= 3 ? 's' + n + '_galley' : 'ch' + n + '_galley', 'left', { flags, done, jars, x: 250 }); meals(); snap(name + '-04');
}
