#!/bin/sh
# Put a batch of new code into game/index.html at its marker lines. Run from the repo root:
#
#     sh tools/insert-parts.sh <folder> <prefix>        e.g.  sh tools/insert-parts.sh /some/folder ch9
#
# It looks in <folder> for <prefix>-draft.js, -tokens.js, -palettes.js, -propart.js, -characters.js and
# <prefix>.js, and inserts each one that exists above its @@MARKER@@ line with tools/port.py (which also
# expands @@ARCHIVE ...@@ and @@GALLERY ...@@ lines inside a part). Parts are inserted once: the game file is
# the only source afterwards, so throw the parts away. This is the Sprint 54 build script with two changes:
# it takes the folder as an argument, and it no longer copies a saved base file over the game first.
set -e
R=${1:?the folder that holds the part files}; P=${2:?the prefix of the part files, such as ch9}
ins() { if [ -f "$R/$P$1" ]; then python3 tools/port.py insert game/index.html "$2" "$R/$P$1"; echo "inserted $P$1 at @@$2@@"; fi; }
ins -draft.js DRAFT-TEXT
ins -tokens.js TOKENS
ins -palettes.js PALETTES
ins -propart.js PROP-ART
ins -characters.js CHARACTERS
ins .js CHAPTERS
python3 tools/check.py | tail -4
