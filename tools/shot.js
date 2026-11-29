/* tools/shot.js — pictures of the game with no browser (Sprint 54).

     jsc tools/shot.js -- <out-dir> <spec.js> [game.html]   (from the repo root; jsc is the Mac's JavaScript shell)

   The third argument is for before-and-after pictures: it names another copy of the game to photograph
   (for example one written out with `git show <commit>:game/index.html`). Left out, it is game/index.html.

   It gives the game a small software canvas (rectangles, paths, gradients, layer blits: the
   features the game uses), runs <spec.js> in the game's own scope, and writes each picture the
   spec asks for as <out-dir>/<name>.png at twice size. tools/shot-lib.js holds what a spec can
   call: place(room, entry, {flags, done, x, alt}), tick(n), snap(name), paint(name, fn), view(...), storyboard(...).

   This is a check on layout, not on look: edges are not smoothed, glows are approximate and
   text is not drawn. A real browser is still the test (CLAUDE.md). No dependencies. */

var OUT = arguments[0], SPEC_PATH = arguments[1], GAME_PATH = arguments[2] || 'game/index.html';
var HTML = readFile(GAME_PATH);
var SCRIPT_AT = HTML.indexOf('<script>') + 8;
var GAME_SRC = HTML.slice(SCRIPT_AT, HTML.lastIndexOf('</script>'));
var PAGE_IDS = {}, PAGE_SIZE = {};
HTML.replace(/id="([^"]+)"/g, function (m, id) { PAGE_IDS[id] = true; return m; });
HTML.replace(/<canvas id="([^"]+)" width="(\d+)" height="(\d+)"/g, function (m, id, w, h) { PAGE_SIZE[id] = [Number(w), Number(h)]; return m; });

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

/* ---- colours and gradients ---- */
var COLORS = {};
function parseColor(s) {
  var c = COLORS[s];
  if (c) return c;
  var m;
  if (s.charAt(0) === '#') {
    var h = s.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    c = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  } else if ((m = /^rgba?\(([^)]+)\)$/.exec(s))) {
    var p = m[1].split(',').map(Number);
    c = [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  } else if (s === 'transparent') c = [0, 0, 0, 0];
  else if (s === 'black' || s === '#000') c = [0, 0, 0, 1];
  else if (s === 'white') c = [255, 255, 255, 1];
  else throw new Error('shot.js cannot read the colour ' + s);
  COLORS[s] = c;
  return c;
}
function Grad(kind, p) { this.kind = kind; this.p = p; this.stops = []; }
Grad.prototype.addColorStop = function (at, col) { this.stops.push([at, parseColor(col)]); this.stops.sort(function (a, b) { return a[0] - b[0]; }); };
Grad.prototype.at = function (x, y) {
  var p = this.p, t, s = this.stops;
  if (!s.length) return [0, 0, 0, 0];
  if (this.kind === 'linear') { var dx = p[2] - p[0], dy = p[3] - p[1], len = dx * dx + dy * dy || 1; t = ((x - p[0]) * dx + (y - p[1]) * dy) / len; }
  else { var d = Math.sqrt((x - p[0]) * (x - p[0]) + (y - p[1]) * (y - p[1])); t = (d - p[2]) / ((p[3] - p[2]) || 1); }
  if (t <= s[0][0]) return s[0][1];
  for (var i = 1; i < s.length; i++) {
    if (t <= s[i][0]) {
      var a = s[i - 1], b = s[i], k = (t - a[0]) / ((b[0] - a[0]) || 1), ca = a[1], cb = b[1];
      return [ca[0] + (cb[0] - ca[0]) * k, ca[1] + (cb[1] - ca[1]) * k, ca[2] + (cb[2] - ca[2]) * k, ca[3] + (cb[3] - ca[3]) * k];
    }
  }
  return s[s.length - 1][1];
};

/* ---- the canvas ---- */
function makeCtx(canvas) {
  var S = { fillStyle: '#000', strokeStyle: '#000', globalAlpha: 1, lineWidth: 1, lineCap: 'butt', globalCompositeOperation: 'source-over', m: [1, 0, 0, 1, 0, 0], clip: null };
  var stack = [], path = [], cur = null, buf = null, bw = 0, bh = 0;
  function B() { if (!buf || bw !== canvas.width || bh !== canvas.height) { bw = canvas.width; bh = canvas.height; buf = new Uint8ClampedArray(bw * bh * 4); canvas._buf = buf; } return buf; }
  function tx(x, y) { var m = S.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  function put(x, y, c, a) {                               // one pixel of colour c at alpha a, by the current composite rule
    if (x < 0 || y < 0 || x >= bw || y >= bh || a <= 0) return;
    var i = (y * bw + x) * 4;
    if (S.clip && !S.clip[y * bw + x]) return;
    if (a > 1) a = 1;
    if (S.globalCompositeOperation === 'destination-out') { buf[i + 3] = buf[i + 3] * (1 - a); return; }
    var da = buf[i + 3] / 255, oa = a + da * (1 - a);
    if (oa <= 0) return;
    buf[i] = (c[0] * a + buf[i] * da * (1 - a)) / oa; buf[i + 1] = (c[1] * a + buf[i + 1] * da * (1 - a)) / oa; buf[i + 2] = (c[2] * a + buf[i + 2] * da * (1 - a)) / oa;
    buf[i + 3] = oa * 255;
  }
  function paint(style) { return typeof style === 'string' ? parseColor(style) : style; }
  function span(y, x0, x1, src) {                          // fill device pixels x0..x1-1 on row y
    if (y < 0 || y >= bh) return;
    if (x0 < 0) x0 = 0; if (x1 > bw) x1 = bw;
    var ga = S.globalAlpha;
    if (src instanceof Grad) for (var x = x0; x < x1; x++) { var c = src.at(x + 0.5, y + 0.5); put(x, y, c, c[3] * ga); }
    else { var a = src[3] * ga; for (var x2 = x0; x2 < x1; x2++) put(x2, y, src, a); }
  }
  function fillPoly(subs, src) {                           // non-zero winding, sampled at pixel centres
    var y0 = 1e9, y1 = -1e9, i, j;
    for (i = 0; i < subs.length; i++) for (j = 0; j < subs[i].length; j++) { var py = subs[i][j][1]; if (py < y0) y0 = py; if (py > y1) y1 = py; }
    y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(bh - 1, Math.ceil(y1));
    for (var y = y0; y <= y1; y++) {
      var sy = y + 0.5, xs = [];
      for (i = 0; i < subs.length; i++) {
        var P = subs[i], n = P.length;
        if (n < 3) continue;
        for (j = 0; j < n; j++) {
          var a = P[j], b = P[(j + 1) % n];
          if ((a[1] <= sy && b[1] > sy) || (b[1] <= sy && a[1] > sy)) xs.push([a[0] + (sy - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), a[1] < b[1] ? 1 : -1]);
        }
      }
      xs.sort(function (p, q) { return p[0] - q[0]; });
      var wind = 0;
      for (i = 0; i < xs.length - 1; i++) { wind += xs[i][1]; if (wind !== 0) span(y, Math.round(xs[i][0]), Math.round(xs[i + 1][0]), src); }
    }
  }
  function line(a, b, src) {
    var w = S.lineWidth * Math.sqrt(Math.abs(S.m[0] * S.m[3] - S.m[1] * S.m[2]));
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy);
    if (w > 1.5 && len > 0) { var nx = -dy / len * w / 2, ny = dx / len * w / 2; fillPoly([[[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]], src); return; }
    var steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), lx = null, ly = null;
    for (var i = 0; i <= steps; i++) {
      var x = Math.floor(a[0] + dx * i / steps), y = Math.floor(a[1] + dy * i / steps);
      if (x === lx && y === ly) continue;
      lx = x; ly = y; span(y, x, x + 1, src);
    }
  }
  function arcPts(x, y, rx, ry, rot, a0, a1, ccw) {
    var sweep = a1 - a0;
    if (!ccw) { while (sweep < 0) sweep += Math.PI * 2; if (sweep > Math.PI * 2) sweep = Math.PI * 2; }
    else { while (sweep > 0) sweep -= Math.PI * 2; if (sweep < -Math.PI * 2) sweep = -Math.PI * 2; }
    var n = Math.max(8, Math.ceil(Math.abs(sweep) * Math.max(rx, ry) / 2)), out = [], cr = Math.cos(rot || 0), sr = Math.sin(rot || 0);
    for (var i = 0; i <= n; i++) { var t = a0 + sweep * i / n, ex = Math.cos(t) * rx, ey = Math.sin(t) * ry; out.push(tx(x + ex * cr - ey * sr, y + ex * sr + ey * cr)); }
    return out;
  }
  function add(pts) { if (!cur) { cur = []; path.push(cur); } for (var i = 0; i < pts.length; i++) cur.push(pts[i]); }
  function devRect(x, y, w, h) {                           // an axis-aligned rectangle in device pixels, or null if the transform turns it
    var m = S.m;
    if (m[1] !== 0 || m[2] !== 0) return null;
    var x0 = m[0] * x + m[4], x1 = m[0] * (x + w) + m[4], y0 = m[3] * y + m[5], y1 = m[3] * (y + h) + m[5];
    return [Math.round(Math.min(x0, x1)), Math.round(Math.min(y0, y1)), Math.round(Math.max(x0, x1)), Math.round(Math.max(y0, y1))];
  }
  var api = {
    canvas: canvas,
    save: function () { var c = {}; for (var k in S) c[k] = S[k]; c.m = S.m.slice(); stack.push(c); },
    restore: function () { if (stack.length) S = stack.pop(); },
    translate: function (x, y) { var m = S.m; m[4] += m[0] * x + m[2] * y; m[5] += m[1] * x + m[3] * y; },
    scale: function (x, y) { var m = S.m; m[0] *= x; m[1] *= x; m[2] *= y; m[3] *= y; },
    rotate: function (r) { var m = S.m, c = Math.cos(r), s = Math.sin(r), a = m[0], b = m[1]; m[0] = a * c + m[2] * s; m[1] = b * c + m[3] * s; m[2] = m[2] * c - a * s; m[3] = m[3] * c - b * s; },
    setTransform: function (a, b, c, d, e, f) { S.m = [a, b, c, d, e, f]; },
    createLinearGradient: function (x0, y0, x1, y1) { var a = tx(x0, y0), b = tx(x1, y1); return new Grad('linear', [a[0], a[1], b[0], b[1]]); },
    createRadialGradient: function (x0, y0, r0, x1, y1, r1) { var c = tx(x1, y1), k = Math.sqrt(Math.abs(S.m[0] * S.m[3] - S.m[1] * S.m[2])); return new Grad('radial', [c[0], c[1], r0 * k, r1 * k]); },
    fillRect: function (x, y, w, h) {
      B();
      var r = devRect(x, y, w, h), src = paint(S.fillStyle);
      if (!r) { fillPoly([[tx(x, y), tx(x + w, y), tx(x + w, y + h), tx(x, y + h)]], src); return; }
      for (var yy = Math.max(0, r[1]); yy < Math.min(bh, r[3]); yy++) span(yy, r[0], r[2], src);
    },
    clearRect: function (x, y, w, h) {
      B();
      var r = devRect(x, y, w, h) || [0, 0, bw, bh];
      for (var yy = Math.max(0, r[1]); yy < Math.min(bh, r[3]); yy++) for (var xx = Math.max(0, r[0]); xx < Math.min(bw, r[2]); xx++) { var i = (yy * bw + xx) * 4; buf[i] = buf[i + 1] = buf[i + 2] = buf[i + 3] = 0; }
    },
    strokeRect: function (x, y, w, h) { B(); var p = [tx(x, y), tx(x + w, y), tx(x + w, y + h), tx(x, y + h)], src = paint(S.strokeStyle); for (var i = 0; i < 4; i++) line(p[i], p[(i + 1) % 4], src); },
    beginPath: function () { path = []; cur = null; },
    moveTo: function (x, y) { cur = [tx(x, y)]; path.push(cur); },
    lineTo: function (x, y) { add([tx(x, y)]); },
    closePath: function () { if (cur && cur.length) { cur.closed = true; var first = cur[0]; cur = [first.slice()]; path.push(cur); } },
    rect: function (x, y, w, h) { var p = [tx(x, y), tx(x + w, y), tx(x + w, y + h), tx(x, y + h)]; p.closed = true; path.push(p); cur = null; },
    arc: function (x, y, r, a0, a1, ccw) { add(arcPts(x, y, r, r, 0, a0, a1, ccw)); },
    ellipse: function (x, y, rx, ry, rot, a0, a1, ccw) { add(arcPts(x, y, rx, ry, rot, a0, a1, ccw)); },
    quadraticCurveTo: function (cx, cy, x, y) {
      if (!cur || !cur.length) { cur = [tx(cx, cy)]; path.push(cur); }
      var p0 = cur[cur.length - 1], c = tx(cx, cy), p1 = tx(x, y);
      for (var i = 1; i <= 10; i++) { var t = i / 10, u = 1 - t; cur.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]); }
    },
    bezierCurveTo: function (ax, ay, bx, by, x, y) {
      if (!cur || !cur.length) { cur = [tx(ax, ay)]; path.push(cur); }
      var p0 = cur[cur.length - 1], a = tx(ax, ay), b = tx(bx, by), p1 = tx(x, y);
      for (var i = 1; i <= 12; i++) { var t = i / 12, u = 1 - t; cur.push([u * u * u * p0[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * p1[0], u * u * u * p0[1] + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * p1[1]]); }
    },
    fill: function () { B(); fillPoly(path, paint(S.fillStyle)); },
    stroke: function () {
      B();
      var src = paint(S.strokeStyle);
      for (var i = 0; i < path.length; i++) { var P = path[i]; for (var j = 0; j + 1 < P.length; j++) line(P[j], P[j + 1], src); if (P.closed && P.length > 2) line(P[P.length - 1], P[0], src); }
    },
    clip: function () {                                    // the current path becomes the only place that can be drawn on
      B();
      var mask = new Uint8Array(bw * bh), old = S.clip, keepOp = S.globalCompositeOperation;
      var realBuf = buf; buf = new Uint8ClampedArray(bw * bh * 4); S.clip = null; S.globalCompositeOperation = 'source-over';
      var ga = S.globalAlpha; S.globalAlpha = 1; fillPoly(path, [255, 255, 255, 1]); S.globalAlpha = ga;
      for (var i = 0; i < bw * bh; i++) mask[i] = buf[i * 4 + 3] > 0 && (!old || old[i]) ? 1 : 0;
      buf = realBuf; S.clip = mask; S.globalCompositeOperation = keepOp;
    },
    drawImage: function (img) {
      B();
      var sb = img._buf, sw = img.width, sh = img.height, a = arguments;
      if (!sb) return;                                     // nothing was ever drawn on it
      var sx = 0, sy = 0, sW = sw, sH = sh, dx, dy, dW, dH;
      if (a.length >= 9) { sx = a[1]; sy = a[2]; sW = a[3]; sH = a[4]; dx = a[5]; dy = a[6]; dW = a[7]; dH = a[8]; }
      else { dx = a[1]; dy = a[2]; dW = a.length >= 5 ? a[3] : sw; dH = a.length >= 5 ? a[4] : sh; }
      var m = S.m, p0 = tx(dx, dy), p1 = tx(dx + dW, dy + dH);
      var X0 = Math.round(Math.min(p0[0], p1[0])), X1 = Math.round(Math.max(p0[0], p1[0])), Y0 = Math.round(Math.min(p0[1], p1[1])), Y1 = Math.round(Math.max(p0[1], p1[1]));
      var ga = S.globalAlpha, c = [0, 0, 0, 1];
      for (var y = Math.max(0, Y0); y < Math.min(bh, Y1); y++) {
        var v = (y + 0.5 - p0[1]) / (p1[1] - p0[1]), yy = Math.floor(sy + v * sH);
        if (yy < 0 || yy >= sh) continue;
        for (var x = Math.max(0, X0); x < Math.min(bw, X1); x++) {
          var u = (x + 0.5 - p0[0]) / (p1[0] - p0[0]), xx = Math.floor(sx + u * sW);
          if (xx < 0 || xx >= sw) continue;
          var i = (yy * sw + xx) * 4, al = sb[i + 3];
          if (!al) continue;
          c[0] = sb[i]; c[1] = sb[i + 1]; c[2] = sb[i + 2];
          put(x, y, c, al / 255 * ga);
        }
      }
    },
    fillText: function () {}, strokeText: function () {}, setLineDash: function () {},
    measureText: function (s) { return { width: String(s).length * 6 }; },
    getImageData: function () { throw new Error('shot.js has no getImageData'); }
  };
  ['fillStyle', 'strokeStyle', 'globalAlpha', 'lineWidth', 'lineCap', 'globalCompositeOperation', 'lineJoin', 'font', 'textAlign', 'textBaseline', 'shadowBlur', 'shadowColor', 'filter', 'imageSmoothingEnabled'].forEach(function (k) {
    Object.defineProperty(api, k, { get: function () { return S[k]; }, set: function (v) { S[k] = v; } });
  });
  B();
  return api;
}

/* ---- a stand-in page (as tools/walk.js) ---- */
var ELS = {};
function makeEl(tag, id) {
  var classes = {};
  var el = {
    tagName: (tag || 'div').toUpperCase(), id: id || '', style: {}, dataset: {}, children: [], hidden: false,
    textContent: '', innerHTML: '', value: '', width: 0, height: 0, volume: 1, muted: false, src: '', currentTime: 0, clientWidth: 1440, clientHeight: 810,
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
    play: function () { return { then: function (ok) { ok(); }, catch: function () {} }; }, pause: function () {}, load: function () {},
    getContext: function () { if (!el._ctx) el._ctx = makeCtx(el); return el._ctx; }
  };
  if (PAGE_SIZE[id]) { el.width = PAGE_SIZE[id][0]; el.height = PAGE_SIZE[id][1]; }
  return el;
}
var document = {
  hidden: false, body: makeEl('body', 'body'),
  getElementById: function (id) { if (!PAGE_IDS[id]) return null; if (!ELS[id]) ELS[id] = makeEl('div', id); return ELS[id]; },
  createElement: function (tag) { return makeEl(tag); },
  querySelectorAll: function () { return []; }, querySelector: function () { return null; }, addEventListener: function () {}, dispatchEvent: function () {}
};
var window = globalThis;
window.addEventListener = function () {};
window.innerWidth = 1440; window.innerHeight = 900; window.devicePixelRatio = 2;
var navigator = { maxTouchPoints: 0 };
var STORE = {};
var localStorage = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(STORE, k) ? STORE[k] : null; }, setItem: function (k, v) { STORE[k] = String(v); }, removeItem: function (k) { delete STORE[k]; } };
function KeyboardEvent(type, init) { this.type = type; this.code = init && init.code; }
function audioParam() { return { value: 0, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, exponentialRampToValueAtTime: function () {}, setTargetAtTime: function () {}, cancelScheduledValues: function () {} }; }
function audioNode() { return { connect: function () {}, disconnect: function () {}, start: function () {}, stop: function () {}, gain: audioParam(), frequency: audioParam(), Q: audioParam(), delayTime: audioParam(), type: '', buffer: null, loop: false }; }
function AudioContext() {
  this.currentTime = 0; this.sampleRate = 2000; this.state = 'running'; this.destination = {};
  this.resume = function () {};
  this.createOscillator = audioNode; this.createGain = audioNode; this.createBiquadFilter = audioNode; this.createBufferSource = audioNode; this.createDelay = audioNode;
  this.createBuffer = function (ch, n) { var d = new Float32Array(n); return { getChannelData: function () { return d; } }; };
}

/* ---- writing a PNG (stored, not compressed: these are scratch files) ---- */
var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(bytes, from, to) { var c = 0xffffffff; for (var i = from; i < to; i++) c = CRC[(c ^ bytes[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function writePng(path, rgba, w, h, scale) {
  var W2 = w * scale, H2 = h * scale, raw = new Uint8Array(H2 * (W2 * 3 + 1)), o = 0;
  for (var y = 0; y < H2; y++) {
    raw[o++] = 0;
    var sy = Math.floor(y / scale);
    for (var x = 0; x < W2; x++) { var i = (sy * w + Math.floor(x / scale)) * 4, a = rgba[i + 3] / 255; raw[o++] = rgba[i] * a; raw[o++] = rgba[i + 1] * a; raw[o++] = rgba[i + 2] * a; }   // over black
  }
  var blocks = Math.ceil(raw.length / 65535), z = new Uint8Array(2 + raw.length + blocks * 5 + 4), p = 0, s1 = 1, s2 = 0;
  z[p++] = 0x78; z[p++] = 0x01;
  for (var b = 0; b < blocks; b++) {
    var from = b * 65535, n = Math.min(65535, raw.length - from);
    z[p++] = b === blocks - 1 ? 1 : 0; z[p++] = n & 255; z[p++] = n >> 8; z[p++] = ~n & 255; z[p++] = (~n >> 8) & 255;
    for (var k = 0; k < n; k++) { var v = raw[from + k]; z[p++] = v; s1 = (s1 + v) % 65521; s2 = (s2 + s1) % 65521; }
  }
  z[p++] = s2 >> 8; z[p++] = s2 & 255; z[p++] = s1 >> 8; z[p++] = s1 & 255;
  var out = new Uint8Array(8 + 25 + 12 + z.length + 12), q = 0;
  function chunk(type, data) {
    var n = data.length, at = q + 4;
    out[q++] = n >>> 24; out[q++] = (n >> 16) & 255; out[q++] = (n >> 8) & 255; out[q++] = n & 255;
    for (var i = 0; i < 4; i++) out[q++] = type.charCodeAt(i);
    out.set(data, q); q += n;
    var c = crc32(out, at, q);
    out[q++] = c >>> 24; out[q++] = (c >> 16) & 255; out[q++] = (c >> 8) & 255; out[q++] = c & 255;
  }
  [137, 80, 78, 71, 13, 10, 26, 10].forEach(function (v) { out[q++] = v; });
  chunk('IHDR', new Uint8Array([W2 >>> 24, (W2 >> 16) & 255, (W2 >> 8) & 255, W2 & 255, H2 >>> 24, (H2 >> 16) & 255, (H2 >> 8) & 255, H2 & 255, 8, 2, 0, 0, 0]));
  chunk('IDAT', z);
  chunk('IEND', new Uint8Array(0));
  writeFile(path, out);
}
function SHOT(name) {
  var c = document.getElementById('canvas');
  writePng(OUT + '/' + name + '.png', c._buf, c.width, c.height, 2);
  print('shot: ' + OUT + '/' + name + '.png');
}

try {
  (0, eval)(GAME_SRC + '\n' + readFile('tools/shot-lib.js') + '\n' + readFile(SPEC_PATH));
} catch (e) {
  print('SHOT FAILED: ' + e + (e && e.line ? ' (combined line ' + e.line + ')' : ''));
  if (e && e.stack) print(String(e.stack).split('\n').slice(0, 6).join('\n'));
  quit(1);
}
