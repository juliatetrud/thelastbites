/* The music engine, tried against two stand-in players that behave like a browser's where it matters: a player is
   paused until play() is allowed, setting src starts the piece again from the top, a browser may refuse play()
   outside a gesture, and a piece with loop off ends. Run by tools/check.py:

       jsc tools/music-test.js        prints MUSIC OK, or throws at the first thing that is wrong

   It lifts the engine straight out of game/index.html (from the "---- music ----" banner to the recipe links), so
   it is the game's own code that is tried, with nothing copied. */
var html = readFile('game/index.html');
var a = html.indexOf('/* ---- music ----'), b = html.indexOf('/* ---- recipe links: the one place to edit');
if (a < 0 || b < a) throw new Error('music-test: the music engine was not found in game/index.html');
var ENGINE = html.slice(a, b);

var TEST = function () {
  var REFUSE = false;                                    // the browser says no to play() (no gesture yet)
  function El() {
    var el = this, src = '';
    el.volume = 1; el.paused = true; el.ended = false; el.error = null; el.loop = false; el.currentTime = 0;
    el.plays = 0; el.loads = 0; el.srcSets = 0;
    Object.defineProperty(el, 'src', { get: function () { return src; }, set: function (v) { src = v; el.srcSets++; el.paused = true; el.ended = false; el.currentTime = 0; } });
    el.play = function () {
      el.plays++;
      if (REFUSE) return { then: function (ok, no) { no({ name: 'NotAllowedError' }); } };
      if (el.ended) { el.ended = false; el.currentTime = 0; }
      el.paused = false;
      return { then: function (ok) { ok(); } };
    };
    el.pause = function () { el.paused = true; };
    el.load = function () { el.loads++; };
  }
  function finish(el) { el.ended = true; el.paused = true; }   // a piece with loop off reaches its end
  var droneTarget = null;
  function param() { return { value: 0, cancelScheduledValues: function () {}, setTargetAtTime: function (v) { droneTarget = v; } }; }
  function node() { return { connect: function () {}, start: function () {}, gain: param(), frequency: param(), Q: param(), type: '' }; }
  var sfx = { ctx: null }, music = { unlocked: true }, SET = { music: 0.4 }, CUT = { on: false, keep: null }, ROOM = { music: 'ashore' };
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function is(cond, what) { if (!cond) throw new Error('music-test: ' + what); }
  function near(x, y) { return Math.abs(x - y) < 0.002; }

  /*ENGINE*/

  MUS.els = [new El(), new El()];
  function run(sec) { for (var t = 0; t < sec - 1e-9; t += 1 / 60) musicTick(1 / 60); }
  function on() { return MUS.els[MUS.on]; }
  function off() { return MUS.els[1 - MUS.on]; }
  var POLKA = AUDIO_DIR + 'stowaway-polka.mp3', CHEFS = AUDIO_DIR + 'chefs.mp3';

  // 1. from silence: the piece is loaded once, started inside the same call, and faded in over about 1.2 seconds
  setMusic('main'); musicTick(0);
  is(on().src === POLKA && on().plays === 1 && !on().paused, 'the title piece was not started by the first call');
  run(0.6); is(on().volume > 0.15 && on().volume < 0.25, 'halfway through the fade in, the volume is ' + on().volume);
  run(0.7); is(near(on().volume, 0.4), 'after the fade in, the volume is ' + on().volume);

  // 2. a different piece: the two players cross over, and the old one stops
  var polka = on();
  setMusic('chefs'); run(0.6);
  is(on() !== polka && on().src === CHEFS && !on().paused && !polka.paused && polka.volume > 0.1 && on().volume > 0.1, 'halfway through a crossfade both pieces should be sounding');
  run(0.7); is(polka.paused && near(polka.volume, 0) && near(on().volume, 0.4), 'the crossfade did not finish');

  // 3. back again: the first player still holds its piece, so it is not loaded again (it picks up where it left off)
  setMusic('main'); run(1.3);
  is(on() === polka && polka.srcSets === 1 && !polka.paused, 'going back to a piece loaded it again from the top');

  // 4. another slot with the same file: nothing restarts
  var plays = polka.plays;
  setMusic('ashore'); run(1.3);
  is(on() === polka && polka.srcSets === 1 && polka.plays === plays && !polka.paused && near(polka.volume, 0.4), 'a second slot on the same file restarted it');

  // 5. a slot with its own share of the volume
  setMusic('chefs'); run(1.3); setMusic('memory'); run(1.3);
  is(on().src === CHEFS && on().srcSets === 1 && near(on().volume, 0.2), 'the memory slot should be the chefs piece at half volume, not ' + on().volume);

  // 6. silence, and a slot with no file yet
  setMusic('seal'); run(1.3);
  is(MUS.els[0].paused && MUS.els[1].paused, 'a slot with no file should be silence');
  setMusic('none'); run(0.1);

  // 7. the browser refuses a start: it is tried once, not every frame; the next gesture starts it
  REFUSE = true; setMusic('main'); run(1);
  is(MUS.blocked && on().paused && on().plays === plays + 1, 'a refused start should be tried once and remembered (tried ' + (on().plays - plays) + ' times)');
  REFUSE = false; audioWake();
  is(!on().paused && !MUS.blocked, 'the next gesture did not start the refused piece');
  run(1.3); is(near(on().volume, 0.4), 'the piece did not come up after the gesture');

  // 8. a piece that plays once: it is taken from the top, is not started again when it ends, and the theme can follow it
  setMusic('chefs'); run(1.3);
  polka.currentTime = 55;
  setMusic('ending'); musicTick(1 / 60);
  is(on() === polka && polka.currentTime === 0 && polka.loop === false && !polka.paused, 'the ending should start from the top, once');
  run(2); finish(polka); plays = polka.plays; run(2);
  is(polka.plays === plays && polka.paused, 'a piece that had ended was started again');
  setMusic('main'); run(0.1);
  is(!polka.paused && polka.loop === true && polka.currentTime === 0, 'the theme did not start again after the ending had run out');

  // 9. a piece that hands back to the room: with no file, after its seconds
  setMusic('resolved'); run(2.9); is(MUS.want === 'resolved', 'the resolved slot gave way too soon');
  run(0.3); is(MUS.want === 'ashore', 'the resolved slot did not hand back to the room, but to ' + MUS.want);

  // 10. the volume row at nothing, and back
  run(1.3); SET.music = 0; run(1.5);
  is(MUS.els[0].paused && MUS.els[1].paused, 'music volume 0 should stop both players');
  SET.music = 0.4; run(1.3);
  is(!on().paused && near(on().volume, 0.4), 'the music did not come back when the volume did');

  // 11. a phone that will not let a page set volume: a change of piece is a clean cut
  MUS.hard = true; var before = on();
  setMusic('chefs'); musicTick(1 / 60);
  is(before.paused && !on().paused, 'with no volume control, the old piece should stop at once');
  MUS.hard = false;

  // 12. the gesture opens a player that has never held anything, once
  MUS.els = [new El(), new El()]; MUS.file = [null, null]; MUS.primed = [false, false]; MUS.on = 0; MUS.v = [0, 0];
  setMusic('none'); musicTick(0); audioWake(); audioWake();
  is(MUS.els[0].loads === 1 && MUS.els[1].loads === 1, 'each player should be opened once inside the first gesture');

  // 13. the dark slot is the drone, at a share of the music volume, and it goes when the slot does
  sfx.ctx = { currentTime: 0, state: 'running', destination: {}, createBiquadFilter: node, createGain: node, createOscillator: node };
  setMusic('dark'); run(0.1); is(near(droneTarget, 0.04), 'the drone should be asked for at a tenth of the music volume, not ' + droneTarget);
  is(MUS.els[0].paused && MUS.els[1].paused, 'the drone slot should play no file');
  setMusic('main'); run(0.1); is(droneTarget === 0, 'the drone did not stop when the room changed');

  // 14. a slot that does not exist is a mistake, said at once
  var threw = false; try { setMusic('tittle'); } catch (e) { threw = true; }
  is(threw, 'a misspelt slot should throw');
  print('MUSIC OK · 14 checks');
};
(new Function('(' + TEST.toString().replace('/*ENGINE*/', function () { return ENGINE; }) + ')()'))();
