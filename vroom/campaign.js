// La campagna: mondi, gare e sblocchi. Solo dati e regole.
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
// gara normale: basta arrivare nei primi 3; il boss va battuto
export const passed = (save, level) => (save.done[level.id] || 99) <= (level.boss ? 1 : 3);
export const unlocked = (save, level) => { const i = LEVELS.indexOf(level); return i === 0 || passed(save, LEVELS[i - 1]); };
export function record(save, level, place) { if (place < (save.done[level.id] || 99)) save.done[level.id] = place; }
// la gara da proporre: la prima non ancora superata
export const current = save => LEVELS.find(l => !passed(save, l)) || LEVELS[LEVELS.length - 1];
