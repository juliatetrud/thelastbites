/* Pip himself, drawn by drawPip (1 Dec 2026). His eyes moved out of drawPip into one shared function, pipEyesDraw, so
   that whatever he slips into has the very same eyes. These pictures are taken of the game as it was before that and
   as it is after: they must be the same to the pixel.
     git show 050a2d9:game/index.html > old.html
     jsc tools/shot.js -- <before folder> tools/shots/review-possess-eyes-pip.js old.html
     jsc tools/shot.js -- <after folder>  tools/shots/review-possess-eyes-pip.js */
const back = (g) => { rect(g, 0, 0, W, H, C.gp1); };
const pipShot = (name, t, speaking, opts, left) => paint(name, (g) => { back(g); g.save(); g.scale(4, 4); g.translate(60, 56); if (left) g.scale(-1, 1); drawPip(g, t, speaking, opts); g.restore(); });
pipShot('pip-1-eyes-open', 1.0, false); pipShot('pip-2-mid-blink', 4.05, false); pipShot('pip-3-speaking', 1.3, true); pipShot('pip-4-blink-forced-as-in-the-mirror', 1.0, false, { blink: true }); pipShot('pip-5-facing-left', 2.0, false, undefined, true);
place('ch1_kitchen', 'left', { flags: { float: 2, bed: true, sconce: true, janitor: true }, x: 300 }); tick(9); snap('pip-6-in-the-game');
