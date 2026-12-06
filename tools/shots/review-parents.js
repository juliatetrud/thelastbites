/* Pip's parents (3 Dec 2026): three options each, for Julia to pick. GALLERY ART ONLY: none of it is in the game.
   The drawings are read out of art/galleries/character-gallery.html (the block "PIP'S PARENTS") and drawn by the
   gallery's own functions. Babcia, Dziadek, Henrik, Erik and ghost Pip beside them are the game's own drawings.
     jsc tools/shot.js -- <an empty folder> tools/shots/review-parents.js
     python3 tools/contact.py <another empty folder> <that folder> tools/shots/review-parents "PIPS PARENTS - GALLERY ONLY - NOT IN THE GAME"
   The contact sheet's rows:
   1-mother-a-b-c-with-babcia-dziadek-henrik    -01 Babcia, mother A, B, C, Dziadek, Henrik, twice life size   -02 four faces, five times: Babcia, A, B, C
   2-father-a-b-c-with-babcia-dziadek-henrik    -01 Babcia, Dziadek, father A, B, C, Henrik, twice life size   -02 four faces, four times: Henrik, A, B, C
   3-everyone-at-game-size-then-the-veil-look   -01 Babcia, Dziadek, Henrik, mother A B C, ghost Pip, father A B C, Erik, at the game's own size
                                                -02 option A: mother solid, mother at the veil, Erik as the game draws him, father at the veil, father solid
   4-mother-steps-through-then-kneels           -01 to -03 stepping through   -04 kneeling, her arms open, Pip coming
   5-father-steps-through-then-the-embrace      -01 to -03 stepping through behind her   -04 the embrace, Pip between them   -05 the same, four times life size
   6-in-the-kitchen-01-is-the-game-today        -01 the game as it is: the two placeholder shapes   -02 option A in the same room, in the veil's light
                                                -03 the embrace in the room   -04 the embrace at the game's close camera
   In row 6 the room, its light and its camera are the game's; only the 'parents' actor is drawn by the gallery, and only
   inside this spec. These pictures draw no text. */
const GAL = readFile('art/galleries/character-gallery.html');
const GA = GAL.indexOf("/* =============================================================\n   PIP'S PARENTS"), GB = GAL.indexOf("/* ── end of Pip's parents ── */");
if (GA < 0 || GB < 0) throw new Error("review-parents: the block PIP'S PARENTS is not in the character gallery");
const PP = eval('(function () {' + GAL.slice(GA, GB) + '\nreturn { A: drawPipsMotherCh8OptionA, B: drawPipsMotherCh8OptionB, C: drawPipsMotherCh8OptionC, fA: drawPipsFatherCh8OptionA, fB: drawPipsFatherCh8OptionB, fC: drawPipsFatherCh8OptionC, mVeil: drawPipsMotherVeilStand, fVeil: drawPipsFatherVeilStand, mStep: drawPipsMotherVeilStep, fStep: drawPipsFatherVeilStep, mKneel: drawPipsMotherVeilKneel, embrace: drawPipsFatherVeilEmbrace }; })()');
PIPEYE.show = null;                                        // Pip's ordinary eyes throughout
const T = 2.2;                                             // a moment when nobody is blinking
const zoom = (g, k, fn) => { g.save(); g.scale(k, k); fn(); g.restore(); };
const warm = (g, w, fl) => { rect(g, 0, 0, w, fl, C.gp2); rect(g, 0, fl, w, 80, C.gp1); rect(g, 0, fl, w, 1, C.gp3); rect(g, 0, 0, w, fl + 80, ca(C.dcWarm, 0.26)); softGlow(w / 2, fl - 70, w * 0.6, C.dcWarm, 0.16); };   // the kitchen with the lamp on, as it is at the pierogi table
const dusk = (g, w, fl, lightX) => { rect(g, 0, 0, w, fl, C.gp0); rect(g, 0, fl, w, 80, C.m0); rect(g, 0, fl, w, 1, C.gp1); if (lightX !== undefined) softGlow(lightX, fl - 50, 110, C.echoHi, 0.3); };   // the kitchen at the veil
const pipAt = (g, x, fl, alt) => { g.save(); g.translate(x, fl - (alt || 4)); drawPip(g, T, false); g.restore(); };

/* 1, 2: the options, solid and warm, beside Babcia, Dziadek and Henrik */
paint('1-mother-a-b-c-with-babcia-dziadek-henrik-01', (g) => zoom(g, 2, () => { warm(g, 240, 118); drawBabcia(g, 22, 118, T, false); PP.A(g, 60, 118, T, false); PP.B(g, 94, 118, T, false); PP.C(g, 128, 118, T, false); drawDziadek(g, 164, 118, T, false); drawHenrik(g, 204, 118, T, false); }));
paint('1-mother-a-b-c-with-babcia-dziadek-henrik-02', (g) => zoom(g, 5, () => { warm(g, 96, 54); drawBabcia(g, 12, 82, T, false); PP.A(g, 36, 79, T, false); PP.B(g, 60, 79, T, false); PP.C(g, 84, 79, T, false); }));
paint('2-father-a-b-c-with-babcia-dziadek-henrik-01', (g) => zoom(g, 2, () => { warm(g, 240, 118); drawBabcia(g, 16, 118, T, false); drawDziadek(g, 46, 118, T, false); PP.fA(g, 84, 118, T, false); PP.fB(g, 122, 118, T, false); PP.fC(g, 160, 118, T, false); drawHenrik(g, 206, 118, T, false); }));
paint('2-father-a-b-c-with-babcia-dziadek-henrik-02', (g) => zoom(g, 4, () => { warm(g, 120, 68); drawHenrik(g, 15, 104, T, false); PP.fA(g, 45, 100, T, false); PP.fB(g, 75, 100, T, false); PP.fC(g, 105, 100, T, false); }));

/* 3: everyone at the game's own size; then the veil look, option A, beside Erik */
paint('3-everyone-at-game-size-then-the-veil-look-01', (g) => { warm(g, 480, 200); drawBabcia(g, 34, 200, T, false); drawDziadek(g, 72, 200, T, false); drawHenrik(g, 112, 200, T, false); PP.A(g, 162, 200, T, false); PP.B(g, 196, 200, T, false); PP.C(g, 230, 200, T, false); pipAt(g, 270, 200); PP.fA(g, 314, 200, T, false); PP.fB(g, 358, 200, T, false); PP.fC(g, 402, 200, T, false); drawErik(g, 446, 200, T, false); });

paint('3-everyone-at-game-size-then-the-veil-look-02', (g) => zoom(g, 2, () => { dusk(g, 240, 118, 120); PP.A(g, 26, 118, T, false); PP.mVeil(g, 72, 118, T, false); drawErik(g, 120, 118, T, false); PP.fVeil(g, 166, 118, T, false); PP.fA(g, 214, 118, T, false); }));

/* 4: his mother steps through, and kneels */
[[0.2, 0.9, 152], [0.6, -0.9, 140], [1, 0, 128]].forEach(([thru, st, x], i) => paint('4-mother-steps-through-then-kneels-0' + (i + 1), (g) => zoom(g, 2, () => { dusk(g, 240, 118, 170); pipAt(g, 70, 118); PP.mStep(g, x, 118, T, false, { thru, st }); })));
paint('4-mother-steps-through-then-kneels-04', (g) => zoom(g, 2, () => { dusk(g, 240, 118, 170); pipAt(g, 88, 118); PP.mKneel(g, 126, 118, T, false); }));

/* 5: his father steps through behind her, and puts his arms round them both */
[[0.2, 0.9, 176], [0.6, -0.9, 162], [1, 0, 150]].forEach(([thru, st, x], i) => paint('5-father-steps-through-then-the-embrace-0' + (i + 1), (g) => zoom(g, 2, () => { dusk(g, 240, 118, 170); pipAt(g, 88, 118); PP.mKneel(g, 126, 118, T, false); PP.fStep(g, x, 118, T, false, { thru, st }); })));
paint('5-father-steps-through-then-the-embrace-04', (g) => zoom(g, 2, () => { dusk(g, 240, 118, 150); PP.embrace(g, 120, 118, T, false); }));
paint('5-father-steps-through-then-the-embrace-05', (g) => zoom(g, 4, () => { dusk(g, 120, 62, 60); PP.embrace(g, 60, 62, T, false); }));

/* 6: in the kitchen itself: the game's room, light and camera */
const F8 = { float: 2, patu: true, meal: true, blade: true };
const kitchen = (x) => { place('ch8_kitchen', 'left', { done: { ch8_kitchen_in: true, 'fight-shadow': true, ch8_well: true, ch8_release: true, ch8_henrik: true, ch8_cook: true, ch8_veil: true }, flags: Object.assign({ whole: true, 'free-pocong': true, pierogi: true, veil: true }, F8), x }); pip.body.facing = 'right'; };
kitchen(380); tick(2); snap('6-in-the-kitchen-01-is-the-game-today-01');                                            // as the game is now
const placeholder = actor('parents').draw;
kitchen(380); actor('parents').draw = (g, cx, fl, t, sp) => { PP.fVeil(g, cx + 24, fl, t, false); PP.mVeil(g, cx - 14, fl, t, sp); }; tick(2); snap('6-in-the-kitchen-01-is-the-game-today-02');
kitchen(404); G.flags.oneMore = true; actor('parents').draw = (g, cx, fl, t, sp) => PP.embrace(g, cx - 6, fl, t, sp, { dir: -1 }); tick(2);   // oneMore: so that no "look" arrow hangs over them
pip.float.altitude = 900; snap('6-in-the-kitchen-01-is-the-game-today-03');                                         // the game's own Pip is lifted out of the picture: the embrace draws him, by his own function, where he was
viewTo({ z: 2, x: 404, y: 112, bars: 16 }, 0); snap('6-in-the-kitchen-01-is-the-game-today-04'); viewReset();
actor('parents').draw = placeholder; kitchen(380);                                             // the room's own drawing, back as it was
