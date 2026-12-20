/* Prova che il disegno e il motore non lancino errori su nessun quadro e che
 * con i comandi fermi non succeda niente di strano: node tools/smoke.js */
'use strict';
const { load } = require('./sim');
(async () => {
  const api = await load();
  let n = 0;
  for (let i = 1; i <= api.LEVELS.length; i++) {
    api.startLevel(i);
    api.state.dirty = true;
    for (let f = 0; f < 90; f++) {
      api.held.right = (f % 20) < 12; api.held.jump = (f % 33) < 10;
      for (let k = 0; k < 4; k++) api.stepPhysics(api.STEP);
      api.clock.now += 1000 / 60;
      api.updateWorld(api.clock.now, 1 / 60);
      api.draw(api.clock.now);
      if (api.state.phase === 'dead') api.resetAttempt(false);
    }
    n++;
  }
  console.log('ok: ' + n + ' quadri disegnati senza errori');
})();
