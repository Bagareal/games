// La campagna: mondi, gare e sblocchi. Solo dati e regole.
import { statsFor, myStats } from './garage.js';
import canyon from './levels/canyon.js';
import canyon2 from './levels/canyon2.js';
import canyon3 from './levels/canyon3.js';
import canyonboss from './levels/canyonboss.js';
import snow1 from './levels/snow1.js';
import snow2 from './levels/snow2.js';
import snow3 from './levels/snow3.js';
import snowboss from './levels/snowboss.js';
import city1 from './levels/city1.js';
import city2 from './levels/city2.js';
import city3 from './levels/city3.js';
import cityboss from './levels/cityboss.js';
import jungle1 from './levels/jungle1.js';
import jungle2 from './levels/jungle2.js';
import jungle3 from './levels/jungle3.js';
import jungleboss from './levels/jungleboss.js';
import volcano1 from './levels/volcano1.js';
import volcano2 from './levels/volcano2.js';
import volcano3 from './levels/volcano3.js';
import volcanoboss from './levels/volcanoboss.js';

export const WORLDS = [
  { id: 'canyon', levels: [canyon, canyon2, canyon3, canyonboss] },
  { id: 'snow', levels: [snow1, snow2, snow3, snowboss] }, 
  { id: 'city', levels: [city1, city2, city3, cityboss] },
  { id: 'jungle', levels: [jungle1, jungle2, jungle3, jungleboss] },
  { id: 'volcano', levels: [volcano1, volcano2, volcano3, volcanoboss] },
];
export const LEVELS = WORLDS.flatMap(w => w.levels);

// l'auto su cui è tarata ogni gara: [modello, livelli dei potenziamenti]
const up = (engine = 0, nitro = 0, accel = 0, tyres = 0, steering = 0) => ({ engine, nitro, accel, tyres, steering });
const A = up(2, 2, 2, 1, 1), B = up(2, 2, 2, 2, 2), C = up(3, 3, 2, 2, 2), L1 = up(1, 1, 1, 1), L2 = up(2, 2, 1, 1, 1);
const REF = { canyon: ['coupe', up()], canyon2: ['coupe', up(1, 1)], canyon3: ['coupe', L1], canyonboss: ['coupe', L2],
  snow1: ['coupe', A], snow2: ['coupe', B], snow3: ['coupe', C], snowboss: ['coupe', C],
  city1: ['coupe', C], city2: ['lince', L1], city3: ['lince', L2], cityboss: ['lince', A],
  jungle1: ['lince', A], jungle2: ['toro', L2], jungle3: ['toro', A], jungleboss: ['falco', L2],
  volcano1: ['falco', A], volcano2: ['cometa', L2], volcano3: ['cometa', A], volcanoboss: ['cometa', B] };
// nelle gare non ancora superate, se la tua auto è più forte di quella prevista gli avversari crescono con lei
export function rivalBoost(save, level) {
  if (passed(save, level)) return null;
  const [body, ups] = REF[level.id], ref = statsFor(ups, body), me = myStats(save);
  const more = k => Math.max(0, me[k] / ref[k] - 1), edge = Math.min(0.04, more('top') * 0.6);   // il di più: chi guida vale più del pilota simulato
  return { top: 1 + more('top') + edge, accel: 1 + more('accel') + edge, turn: 1 + more('turn'), nitro: 1 + more('nitro') };
}
// gara normale: basta arrivare nei primi 3; il boss va battuto
export const passed = (save, level) => (save.done[level.id] || 99) <= (level.boss ? 1 : 3);
export const unlocked = (save, level) => { const i = LEVELS.indexOf(level); return !!save.test || i === 0 || passed(save, LEVELS[i - 1]); };
export function record(save, level, place) { if (place < (save.done[level.id] || 99)) save.done[level.id] = place; }
// la gara da proporre: la prima non ancora superata
export const current = save => LEVELS.find(l => !passed(save, l)) || LEVELS[LEVELS.length - 1];
