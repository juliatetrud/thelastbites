"""Split a page's inline script into top-level chunks (functions, consts) and compute what each one uses.
Used by tools/port.py to carry code verbatim out of archive/game-v1/index.html and the art galleries.
No dependencies. Python 3."""
import re, sys, json
LINES = []; S0 = 0; S1 = 0
def use(path):
    """Point the scanner at a file. The first inline <script> block is scanned."""
    global LINES, S0, S1
    LINES = open(path, encoding='utf-8').read().split('\n')
    S0 = next(i for i, l in enumerate(LINES) if l.startswith('<script>')) + 1      # 0-based first script line
    S1 = next(i for i, l in enumerate(LINES) if i > S0 and l.startswith('</script>'))  # exclusive
REGEX_PREV = set('(,=:[!&|?{};+-*%<>~^')
KW_REGEX = {'return', 'typeof', 'case', 'in', 'of', 'do', 'else', 'void'}

def scan():
    """Yield per-line: (depth_at_line_end, code_text_with_strings_and_comments_blanked)."""
    depth = 0; state = 'code'; tstack = []          # tstack: brace depths where a template ${ opened
    out = []
    prev_sig = ';'; prev_word = ''
    for li in range(S0, S1):
        line = LINES[li]; code = []; i = 0; n = len(line)
        if state == 'line': state = 'code'
        while i < n:
            c = line[i]; nx = line[i+1] if i + 1 < n else ''
            if state == 'code':
                if c == '/' and nx == '/': break
                if c == '/' and nx == '*': state = 'block'; i += 2; continue
                if c in '"\'': state = c; code.append(' '); i += 1; continue
                if c == '`': state = 'tpl'; code.append(' '); i += 1; continue
                if c == '/':
                    if prev_sig in REGEX_PREV or prev_word in KW_REGEX:
                        j = i + 1; incls = False
                        while j < n:
                            if line[j] == '\\': j += 2; continue
                            if line[j] == '[': incls = True
                            elif line[j] == ']': incls = False
                            elif line[j] == '/' and not incls: break
                            j += 1
                        code.append(' ' * (j - i + 1)); i = j + 1; prev_sig = ')'; prev_word = ''; continue
                if c in '({[': depth += 1
                elif c in ')}]':
                    depth -= 1
                    if c == '}' and tstack and tstack[-1] == depth:
                        tstack.pop(); state = 'tpl'; code.append(' '); i += 1; continue
                code.append(c)
                if not c.isspace():
                    if (c.isascii() and c.isalnum()) or c in '_$':
                        m = re.match(r'[A-Za-z0-9_$]+', line[i:]); w = m.group(0)
                        code.extend(w[1:]); i += len(w); prev_word = w; prev_sig = 'a'; continue
                    prev_sig = c; prev_word = ''
                i += 1
            elif state == 'block':
                if c == '*' and nx == '/': state = 'code'; i += 2
                else: i += 1
            elif state in '"\'':
                if c == '\\': i += 2
                elif c == state: state = 'code'; prev_sig = 'a'; prev_word = ''; i += 1
                else: i += 1
            elif state == 'tpl':
                if c == '\\': i += 2
                elif c == '`': state = 'code'; prev_sig = 'a'; prev_word = ''; i += 1
                elif c == '$' and nx == '{': tstack.append(depth); depth += 1; state = 'code'; prev_sig = '('; i += 2
                else: i += 1
        out.append((depth, ''.join(code)))
    return out

def chunks():
    sc = scan(); res = []; start = None; pend = None
    for k, (d, code) in enumerate(sc):
        li = S0 + k
        blank = not code.strip()
        if start is None:
            if blank:
                if pend is None and LINES[li].strip(): pend = li     # leading comment
                if not LINES[li].strip(): pend = None
                continue
            start = li; cstart = pend if pend is not None else li
        if d == 0 and not blank:
            nxt = ''
            for kk in range(k + 1, len(sc)):
                if sc[kk][1].strip(): nxt = sc[kk][1].strip(); break
            if re.match(r'(else|catch|finally)\b|^[.?:]|^(&&|\|\|)', nxt): continue
            if re.search(r'[=,+\-*&|?:(\[]$|=>$', code.strip()) and not code.strip().endswith('++') and not code.strip().endswith('--'): continue
            body = '\n'.join(c for _, c in sc[start - S0:k + 1])
            res.append({'cstart': cstart, 'start': start, 'end': li, 'code': body})
            start = None; pend = None
    return res

def name_of(ch):
    first = ch['code'].lstrip()
    m = re.match(r'(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)', first)
    if m: return 'function', [m.group(1)]
    m = re.match(r'class\s+([A-Za-z_$][\w$]*)', first)
    if m: return 'class', [m.group(1)]
    m = re.match(r'(const|let|var)\s+', first)
    if m:
        names = []; d = 0; cur = first[m.end():]
        # split declarators at depth 0 commas
        part = ''; parts = []
        for c in cur:
            if c in '({[': d += 1
            elif c in ')}]': d -= 1
            if c == ',' and d == 0: parts.append(part); part = ''
            else: part += c
        parts.append(part)
        for p in parts:
            mm = re.match(r'\s*([A-Za-z_$][\w$]*)', p)
            if mm: names.append(mm.group(1))
            else: names += re.findall(r'[A-Za-z_$][\w$]*', p.split('=')[0])
        return m.group(1), names
    return 'stmt', []

IDENT = re.compile(r'(?<![\w$.])([A-Za-z_$][\w$]*)')
def build():
    cs = chunks(); decl = {}
    for i, ch in enumerate(cs):
        ch['kind'], ch['names'] = name_of(ch)
        for nm in ch['names']: decl.setdefault(nm, i)
    for ch in cs:
        ids = set(IDENT.findall(ch['code']))
        ch['deps'] = sorted(n for n in ids if n in decl and n not in ch['names'])
    return cs, decl

