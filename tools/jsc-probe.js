print('readFile:', typeof readFile, ' load:', typeof load, ' performance:', typeof performance, ' setTimeout:', typeof setTimeout, ' console:', typeof console, ' globalThis:', typeof globalThis);
try { const s = readFile('index.html'); print('readFile ok, chars', s.length); } catch (e) { print('readFile failed: ' + e); }
function* gen() { const a = yield 1; yield a + 1; }
const it = gen(); it.next(); print('generators ok:', it.next(5).value === 6);
try { (0, eval)('const zz = 3; var yy = 4; function ff() { return zz; }'); print('indirect eval: yy', typeof yy, 'ff', typeof ff, 'zz', typeof zz); } catch (e) { print('eval err ' + e); }
print('args:', typeof arguments, typeof scriptArgs);
