// Una pista a pezzi: ogni pezzo è [metri, gradi di curva, extra]. Le frazioni che servono al motore si calcolano da sole.
// extra: h (quota a fine pezzo), tunnel, narrow (mezza larghezza), bank, ford, bridge, ice, jump (rampa a fine pezzo),
//        rocks (massi che cadono), things ([[tipo, punto 0..1 del pezzo, d]])
import { path } from './path.js';

// bivio: la strada fa un largo giro, la scorciatoia taglia dritta. side 1 = scorciatoia a destra, -1 = a sinistra
export const fork = side => ({ fork: side });

export function course(pieces, finishFromEnd = 90) {
  const list = [], marks = [];
  for (const p of pieces) {
    if (p.fork) {
      const from = list.length;
      for (const [len, turn] of [[90, 55], [40, 0], [180, -110], [40, 0], [90, 55]]) list.push([len, turn * p.fork, {}]);
      marks.push({ from, to: list.length, side: p.fork });
    } else list.push([p[0], p[1] || 0, p[2] || {}]);
  }
  const start = [0]; for (const [len] of list) start.push(start.at(-1) + len);
  const total = start.at(-1), f = m => +(m / total).toFixed(4);
  const out = { points: path(list.map(([len, turn]) => [len, turn])), finishFromEnd, hills: [], tunnels: [], narrows: [], banks: [], fords: [], bridges: [], jumps: [], ice: [], things: [], forks: marks.map(m => ({ a: f(start[m.from]), b: f(start[m.to]), side: m.side })) };
  // due pezzi di fila con lo stesso extra diventano un tratto solo
  const add = (arr, a, b, ...more) => { const last = arr.at(-1); if (last && Math.abs(last[1] - f(a)) < 0.001 && last[2] === more[0]) last[1] = f(b); else arr.push([f(a), f(b), ...more]); };
  let hilly = false;
  list.forEach(([len, , o], i) => {
    const a = start[i], b = start[i + 1], at = t => +((a + len * t) / (total - finishFromEnd)).toFixed(4);
    if (o.h !== undefined) { out.hills.push([f(b), o.h]); hilly = true; }
    for (const [key, arr] of [['tunnel', out.tunnels], ['bank', out.banks], ['ford', out.fords], ['bridge', out.bridges], ['ice', out.ice]]) if (o[key]) add(arr, a, b);
    if (o.narrow) add(out.narrows, a, b, o.narrow);
    if (o.jump) out.jumps.push(f(b));
    for (let k = 0; k < (o.rocks || 0); k++) out.things.push(['rock', at((k + 0.5) / o.rocks), [3.2, -3.2, 0.8, -1.4][(i + k) % 4], { fall: true }]);
    for (const [t, q, d] of o.things || []) out.things.push([t, at(q), d]);
  });
  if (!hilly) delete out.hills;
  return out;
}
