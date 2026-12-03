/* tools/walk.js — the headless walk (Sprint 54).

   Runs the whole game with no browser, in the Mac's built-in JavaScript shell:

     /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc tools/walk.js

   from the repo root. It reads game/index.html, gives its script a stand-in page (canvas, DOM,
   audio, storage, timers), then hands over to tools/walk-driver.js, which plays the game from the
   title to the last built chapter: every room edge, every scene, every fight to a win.

   The stand-in canvas is strict on purpose: a NaN coordinate or a colour that is undefined throws,
   so a typo in a token name or a broken sum fails the walk instead of drawing nothing.

   This is not a browser and proves nothing about look, sound or feel. Those stay Julia's. */

var HTML = readFile('game/index.html');
var SCRIPT_AT = HTML.indexOf('<script>') + 8;
var GAME_SRC = HTML.slice(SCRIPT_AT, HTML.lastIndexOf('</script>'));
var SCRIPT_LINE = HTML.slice(0, SCRIPT_AT).split('\n').length;      // the game script's first line in the HTML file
var PAGE_IDS = {};
HTML.replace(/id="([^"]+)"/g, function (m, id) { PAGE_IDS[id] = true; return m; });

/* ---- time and timers: the driver moves the clock ---- */
var NOW = 0, TIMERS = [], TIMER_ID = 1;
var performance = { now: function () { return NOW; } };
function setTimeout(fn, ms) { TIMERS.push({ id: TIMER_ID, at: NOW + (ms || 0), fn: fn }); return TIMER_ID++; }
function clearTimeout(id) { TIMERS = TIMERS.filter(function (t) { return t.id !== id; }); }
function requestAnimationFrame() { return 0; }
function advanceTimers(ms) {
  NOW += ms;
  for (var guard = 0; guard < 100; guard++) {
    var due = TIMERS.filter(function (t) { return t.at <= NOW; });
    if (!due.length) return;
    TIMERS = TIMERS.filter(function (t) { return t.at > NOW; });
    due.forEach(function (t) { t.fn(); });
  }
}
var console = { log: print, warn: print, error: function (e) { print('console.error: ' + (e && e.stack ? e.stack : e)); } };

/* ---- a strict stand-in for the 2D canvas ---- */
var DRAW_CALLS = 0;
function makeCtx(canvas) {
  var state = { canvas: canvas, globalAlpha: 1, lineWidth: 1 };
  var gradient = { addColorStop: function (at, col) { if (!(at >= 0 && at <= 1)) throw new Error('addColorStop offset ' + at); if (typeof col !== 'string') throw new Error('addColorStop colour is ' + col); } };
  return new Proxy(state, {
    get: function (target, name) {
      if (name in target) return target[name];
      if (typeof name !== 'string') return undefined;
      return function () {
        DRAW_CALLS++;
        for (var i = 0; i < arguments.length; i++) {
          var a = arguments[i];
          if (typeof a === 'number' && !isFinite(a)) throw new Error('ctx.' + name + ' was given ' + a + ' (argument ' + (i + 1) + ')');
          if (a === undefined && name !== 'fill' && name !== 'clip' && name !== 'ellipse' && name !== 'arc') throw new Error('ctx.' + name + ' was given undefined (argument ' + (i + 1) + ')');
        }
        if (name === 'drawImage' && !arguments[0]) throw new Error('ctx.drawImage was given no image');
        if (name === 'createRadialGradient') { if (arguments[2] < 0 || arguments[5] < 0) throw new Error('createRadialGradient radius below 0'); return gradient; }
        if (name === 'createLinearGradient') return gradient;
        if (name === 'measureText') return { width: 10 };
        if (name === 'getImageData') return { data: [] };
        return undefined;
      };
    },
    set: function (target, name, value) {
      if ((name === 'fillStyle' || name === 'strokeStyle') && (value === undefined || value === null || (typeof value === 'string' && /undefined|NaN/.test(value)))) throw new Error('ctx.' + name + ' set to ' + value);
      if (name === 'globalAlpha' && !isFinite(value)) throw new Error('ctx.globalAlpha set to ' + value);
      target[name] = value;
      return true;
    }
  });
}

/* ---- a stand-in page ---- */
var ELS = {};
function makeEl(tag, id) {
  var classes = {};
  var el = {
    tagName: (tag || 'div').toUpperCase(), id: id || '', style: {}, dataset: {}, children: [], hidden: false,
    textContent: '', innerHTML: '', value: '', width: 0, height: 0, volume: 1, muted: false, src: '', currentTime: 0, paused: true, ended: false, error: null, loop: false, clientWidth: 1440, clientHeight: 810,
    classList: {
      add: function () { for (var i = 0; i < arguments.length; i++) classes[arguments[i]] = true; },
      remove: function () { for (var i = 0; i < arguments.length; i++) delete classes[arguments[i]]; },
      toggle: function (c, on) { if (on === undefined) on = !classes[c]; if (on) classes[c] = true; else delete classes[c]; return on; },
      contains: function (c) { return !!classes[c]; }
    },
    appendChild: function (c) { el.children.push(c); return c; },
    addEventListener: function () {}, removeEventListener: function () {},
    setAttribute: function () {}, focus: function () {}, blur: function () {}, select: function () {},
    querySelectorAll: function () { return []; }, querySelector: function () { return null; }, closest: function () { return null; },
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 100, height: 20 }; },
    play: function () { el.paused = false; return { then: function (ok) { ok(); }, catch: function () {} }; }, pause: function () { el.paused = true; }, load: function () {},
    getContext: function () { if (!el._ctx) el._ctx = makeCtx(el); return el._ctx; }
  };
  return el;
}
var document = {
  hidden: false,
  body: makeEl('body', 'body'),
  head: makeEl('head', 'head'),
  getElementById: function (id) {
    if (!PAGE_IDS[id]) return null;                      // an id the page does not have is null, as in a browser
    if (!ELS[id]) ELS[id] = makeEl('div', id);
    return ELS[id];
  },
  createElement: function (tag) { return makeEl(tag); },
  querySelectorAll: function () { return []; },
  querySelector: function () { return null; },
  addEventListener: function () {},
  dispatchEvent: function () {}
};
var window = globalThis;
window.addEventListener = function () {};
window.innerWidth = 1440; window.innerHeight = 900; window.devicePixelRatio = 2;
var navigator = { maxTouchPoints: 0 };
var STORE = {};
var localStorage = {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(STORE, k) ? STORE[k] : null; },
  setItem: function (k, v) { STORE[k] = String(v); },
  removeItem: function (k) { delete STORE[k]; }
};
function KeyboardEvent(type, init) { this.type = type; this.code = init && init.code; }

/* ---- a stand-in for Web Audio, strict about the numbers it is given ---- */
function audioParam() {
  function chk(v) { if (typeof v !== 'number' || !isFinite(v)) throw new Error('audio value ' + v); }
  return { value: 0, setValueAtTime: function (v, t) { chk(v); chk(t); }, linearRampToValueAtTime: function (v, t) { chk(v); chk(t); },
           exponentialRampToValueAtTime: function (v, t) { chk(v); chk(t); if (v <= 0) throw new Error('exponential ramp to ' + v); },
           setTargetAtTime: function (v, t, k) { chk(v); chk(t); chk(k); if (k <= 0) throw new Error('time constant ' + k); }, cancelScheduledValues: function (t) { chk(t); } };
}
function audioNode(extra) {
  var n = { connect: function (to) { if (!to) throw new Error('audio node connected to nothing'); }, disconnect: function () {}, start: function () {}, stop: function () {}, gain: audioParam(), frequency: audioParam(), Q: audioParam(), delayTime: audioParam(), type: '', buffer: null, loop: false };
  for (var k in extra) n[k] = extra[k];
  return n;
}
function AudioContext() {
  this.currentTime = 0; this.sampleRate = 2000; this.state = 'running'; this.destination = {};
  this.resume = function () {};
  this.createOscillator = function () { return audioNode(); };
  this.createGain = function () { return audioNode(); };
  this.createBiquadFilter = function () { return audioNode(); };
  this.createBufferSource = function () { return audioNode(); };
  this.createDelay = function () { return audioNode(); };
  this.createBuffer = function (ch, n) { var d = new Float32Array(n); return { getChannelData: function () { return d; } }; };
}

/* ---- run the game, then the driver, in one scope so the driver can see the game's own names ---- */
/* `jsc tools/walk.js -- locks` runs the locks (tools/locks-driver.js, held to tools/locks.json) on this same stand-in page, in place of the walk. */
var LOCKS_MODE = typeof arguments !== 'undefined' && Array.prototype.indexOf.call(arguments, 'locks') >= 0;
var DRIVER_FILE = LOCKS_MODE ? 'tools/locks-driver.js' : 'tools/walk-driver.js';
var DRIVER_SRC = readFile(DRIVER_FILE);
/* Sprint 58: the test mode. game/dev.js is loaded here as the page loads it with ?dev, so the walk can record the beats
   through its hooks and then jump to every one. `jsc tools/walk.js -- record` prints the beats for tools/dev-beats.py
   instead of checking the ones on disk. */
var RECORD = typeof arguments !== 'undefined' && Array.prototype.indexOf.call(arguments, 'record') >= 0;
var DEV_SRC = readFile('game/dev.js'), BEATS_SRC = 'var DEV_BEATS = [];';
try { BEATS_SRC = readFile('game/dev-beats.js'); } catch (e) { /* not made yet: tools/dev-beats.py makes it */ }
var PARTS = [['game/index.html', GAME_SRC, SCRIPT_LINE - 1], ['game/dev.js', DEV_SRC, 0], ['game/dev-beats.js', BEATS_SRC, 0], [DRIVER_FILE, DRIVER_SRC, 0]];
function whereIs(line) {                                 // a line in the combined source → a place a person can open
  for (var i = 0; i < PARTS.length; i++) {
    var n = PARTS[i][1].split('\n').length;
    if (line <= n) return PARTS[i][0] + ':' + (line + PARTS[i][2]);
    line -= n;
  }
  return '?';
}
try {
  (0, eval)(PARTS.map(function (p) { return p[1]; }).join('\n'));
} catch (e) {
  print((LOCKS_MODE ? 'LOCKS FAILED: ' : 'WALK FAILED: ') + (e && e.message ? e.message : e));
  if (e && e.line) print('  at ' + whereIs(e.line));
  if (e && e.stack) print(String(e.stack).split('\n').slice(0, 8).map(function (l) {
    return '  ' + l.replace(/:(\d+):(\d+)$/, function (m, ln) { return ' → ' + whereIs(Number(ln)); });
  }).join('\n'));
  quit(1);
}
