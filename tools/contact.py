#!/usr/bin/env python3
"""Before-and-after pictures and one contact sheet, from two folders of tools/shot.js pictures.

    python3 tools/contact.py <before-dir> <after-dir> <out-dir> "Title"

Copies the pictures into <out-dir> as before-<name>.png and after-<name>.png (compressed, at the game's own
480x270; at most twelve evenly spaced frames of any one scene), and writes
<out-dir>/contact-sheet.png: for each room or scene, the BEFORE pictures in a row and the AFTER pictures in the row
under it, at the game's own size (480x270), four across. Pictures are grouped by name without the trailing frame
number ("mirror-03" belongs to "mirror"). Reads and writes plain 8-bit RGB PNG. No dependencies. Python 3."""
import os, re, struct, sys, zlib

MAXF = 12                                                  # at most this many frames of one scene, on each side
FONT = {  # 5x7, one string per glyph, rows top to bottom, 5 bits each
 'A':'0111010001100011111110001100011000100000','B':'1111010001100011111010001100011111000000','C':'0111010001100001000010000100010111000000',
 'D':'1111010001100011000110001100011111000000','E':'1111110000100001111010000100001111100000','F':'1111110000100001111010000100001000000000',
 'G':'0111010001100001011110001100010111100000','H':'1000110001100011111110001100011000100000','I':'0111000100001000010000100001000111000000',
 'J':'0011100010000100001000010100100110000000','K':'1000110010101001100010100100101000100000','L':'1000010000100001000010000100001111100000',
 'M':'1000111011101011010110001100011000100000','N':'1000111001101011001110001100011000100000','O':'0111010001100011000110001100010111000000',
 'P':'1111010001100011111010000100001000000000','Q':'0111010001100011000110101100100110100000','R':'1111010001100011111010100100101000100000',
 'S':'0111110000100000111000001000011111000000','T':'1111100100001000010000100001000010000000','U':'1000110001100011000110001100010111000000',
 'V':'1000110001100011000110001010100010000000','W':'1000110001100011010110101110111000100000','X':'1000110001010100010001010100011000100000',
 'Y':'1000110001010100010000100001000010000000','Z':'1111100001000100010001000100001111100000',
 '0':'0111010001100111010111001100010111000000','1':'0010001100001000010000100001000111000000','2':'0111010001000010001000100010001111100000',
 '3':'1111000001000010111000001000011111000000','4':'0001000110010101001011111000100001000000','5':'1111110000111100000100001100010111000000',
 '6':'0011001000100001111010001100010111000000','7':'1111100001000100010001000010000100000000','8':'0111010001100010111010001100010111000000',
 '9':'0111010001100010111100001000100110000000','-':'0000000000000001111100000000000000000000','.':'0000000000000000000000000001100011000000',
 ':':'0000001100011000000001100011000000000000','/':'0000100001000100010001000100001000000000',' ':'0'*40,'(':'0001000100010000100001000001000001000000',
 ')':'0100000100000100001000010001000100000000','_':'0000000000000000000000000000001111100000',
}

def read_png(path):
    d = open(path, 'rb').read()
    assert d[:8] == b'\x89PNG\r\n\x1a\n', path
    i = 8; idat = b''; w = h = 0
    while i < len(d):
        n, typ = struct.unpack('>I4s', d[i:i + 8]); body = d[i + 8:i + 8 + n]; i += 12 + n
        if typ == b'IHDR': w, h, depth, ctype = struct.unpack('>IIBB', body[:10]); assert (depth, ctype) == (8, 2), 'only 8-bit RGB: ' + path
        elif typ == b'IDAT': idat += body
    raw = zlib.decompress(idat); stride = w * 3 + 1; rows = []
    for y in range(h):
        assert raw[y * stride] == 0, 'only unfiltered rows: ' + path
        rows.append(raw[y * stride + 1:(y + 1) * stride])
    return w, h, rows

def write_png(path, w, h, rows):
    def chunk(t, b): return struct.pack('>I', len(b)) + t + b + struct.pack('>I', zlib.crc32(t + b) & 0xffffffff)
    raw = b''.join(b'\x00' + bytes(r) for r in rows)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))

def half(w, h, rows):                                      # the pictures are the game's pixels doubled: take every other one
    return w // 2, h // 2, [bytes(b for x in range(0, w, 2) for b in r[x * 3:x * 3 + 3]) for r in rows[::2]]

def text(canvas, cw, x, y, s, col, k=2):
    for ch in s.upper():
        g = FONT.get(ch, FONT[' '])
        for r in range(7):
            for c in range(5):
                if g[r * 5 + c] == '1':
                    for dy in range(k):
                        row = canvas[y + r * k + dy]; o = (x + c * k) * 3
                        row[o:o + 3 * k] = bytes(col) * k
        x += 6 * k

def main(before, after, out, title):
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(out):
        if re.match(r'(before|after)-.*\.png$|contact-sheet\.png$', f): os.remove(os.path.join(out, f))
    sets = {}
    for tag, d in (('before', before), ('after', after)):
        groups = {}
        for f in sorted(os.listdir(d)):
            if f.endswith('.png'): groups.setdefault(re.sub(r'-\d\d$', '', f[:-4]), []).append(f)
        for group, files in groups.items():
            if len(files) > MAXF: files = [files[round(i * (len(files) - 1) / (MAXF - 1))] for i in range(MAXF)]   # a long scene: twelve frames, evenly spaced
            for f in files:
                w, h, rows = half(*read_png(os.path.join(d, f)))                   # kept at the game's own size, 480x270: a third of the bytes
                write_png(os.path.join(out, '%s-%s' % (tag, f)), w, h, rows)
                sets.setdefault(group, {'before': [], 'after': []})[tag].append((w, h, rows))
    TW, TH, PER, GUT, PAD, BAR = 480, 270, 4, 96, 6, 24
    W = GUT + PER * (TW + PAD) + PAD
    def rows_for(n): return max(1, -(-n // PER))
    H = 40 + sum(BAR + (rows_for(len(g['before'])) + rows_for(len(g['after']))) * (TH + PAD) + 10 for g in sets.values())
    bg = (14, 14, 22); canvas = [bytearray(bytes(bg) * W) for _ in range(H)]
    text(canvas, W, PAD, 10, title + '  -  BEFORE ABOVE, AFTER BELOW', (232, 220, 190))
    y = 40
    for group in sets:
        g = sets[group]
        for r in range(y, y + BAR - 4): canvas[r][0:W * 3] = bytes((34, 34, 52)) * W
        text(canvas, W, PAD, y + 3, group, (255, 230, 150))
        y += BAR
        for tag, col in (('before', (150, 150, 170)), ('after', (140, 220, 170))):
            pics = g[tag]
            for i in range(rows_for(len(pics)) * PER):
                r, c = divmod(i, PER); x0 = GUT + c * (TW + PAD); y0 = y + r * (TH + PAD)
                if c == 0: text(canvas, W, PAD, y0 + 4, tag, col)
                if i < len(pics):
                    w, h, rows = pics[i]
                    for k in range(min(h, TH)): canvas[y0 + k][x0 * 3:(x0 + w) * 3] = rows[k]
                elif i == 0: text(canvas, W, x0 + 8, y0 + 8, 'NOT IN THE GAME ' + ('BEFORE' if tag == 'before' else 'NOW'), (110, 110, 130))
            y += rows_for(len(pics)) * (TH + PAD)
        y += 10
    write_png(os.path.join(out, 'contact-sheet.png'), W, H, canvas)
    n = sum(len(g['before']) + len(g['after']) for g in sets.values())
    print('contact: %d pictures in %d groups; sheet %dx%d, %d KB' % (n, len(sets), W, H, os.path.getsize(os.path.join(out, 'contact-sheet.png')) // 1024))

if __name__ == '__main__':
    if len(sys.argv) != 5: sys.exit(__doc__)
    main(*sys.argv[1:])
