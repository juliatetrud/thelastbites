place('ch1_cabin', 'left', { x: 280 });
function cinShot(name, draw, state, at) { if (state) { state.elapsed = at; state.lastNow = NOW; } ctx.clearRect(0, 0, W, H); draw(NOW); SHOT(name); }
cinShot('c1-mirror-human', drawMirrorCinematic, mirrorCinState, 1.0);
cinShot('c2-mirror-ghost', drawMirrorCinematic, mirrorCinState, 6.0);
cinShot('c3-bed', drawBedRevealCinematic, bedRevealCinState, 2.5);
cinShot('c4-wire', drawWireShockCinematic, wireShockCin, 0.6);
cinShot('c5-meeting', drawKitchenMeetingCinematic, kitchenCin, 3.0);
cinShot('c6-sits', drawHenrikSitsDownCinematic, henrikSitsDownCin, 5.0);
paint('c7-mem6a', () => { drawMemory6aScene(3); ctx.globalAlpha = 0.5; drawMemoryMist(NOW); ctx.globalAlpha = 1; });
paint('c8-mem6b', () => { drawMemory6bScene(3); });
paint('c9-post', () => { drawPostMemoryScene(3); });
paint('c10-farewell', () => drawDockFarewellCinematic(NOW));
nokkenGlimpse.elapsed = 1.5; paint('c11-nokken', () => drawNokkenGlimpse(NOW));
paint('c12-offer', () => drawHenriksOfferCinematic(NOW));
place('ch1_deck', 'left', { flags: { float: 2, meal: true, story: true }, x: 560, done: {ch1_farewell: true} }); snap('16-deck-gangway');
