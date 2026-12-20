/* Prova i quadri di levels.js col risolutore: node tools/check-levels.js [da] [a] */
'use strict';
const { load, solve } = require('./sim');

(async () => {
  const api = await load();
  const from = parseInt(process.argv[2] || '1', 10);
  const to = parseInt(process.argv[3] || String(api.LEVELS.length), 10);
  let bad = 0;
  for (let n = from; n <= to; n++) {
    const t0 = Date.now();
    const r = solve(api, n, { maxExpand: 1000000 });
    console.log('livello ' + n + ': ' + (r.ok ? 'ok ' + (r.frames / 60).toFixed(1) + 's' : 'NON RISOLTO') +
      ' (' + r.expanded + ' nodi, ' + (Date.now() - t0) + ' ms)');
    if (!r.ok) bad++;
  }
  console.log(bad ? bad + ' quadri non risolti' : 'tutti risolti');
  process.exit(bad ? 1 : 0);
})();
