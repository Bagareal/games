// Progressi fra dispositivi e punteggio in classifica. Solo dati, niente grafica.
import { loadSave } from './garage.js';

const BLOCK = 10000000;   // una gara superata vale più di qualunque somma di tempi

// prima le gare superate, poi la somma dei loro tempi migliori (in decimi)
export function score(save, levels, passed) {
  const ok = levels.filter(l => passed(save, l) && save.times[l.id]);
  return ok.length ? ok.length * BLOCK - ok.reduce((n, l) => n + Math.round(save.times[l.id] * 10), 0) : 0;
}
export function readScore(n) { const races = Math.ceil(n / BLOCK); return { races, time: (races * BLOCK - n) / 10 }; }

// due salvataggi: monete, potenziamenti e auto da quello che ha scelto l'account,
// piazzamenti, tempi e pezzi comprati dal meglio dei due
export function merge(mine, other) {
  const s = loadSave(JSON.stringify(other));
  for (const k in mine.done) s.done[k] = Math.min(mine.done[k], s.done[k] || 99);
  for (const k in mine.times) s.times[k] = Math.min(mine.times[k], s.times[k] || Infinity);
  s.owned = [...new Set([...s.owned, ...mine.owned])];
  return s;
}
