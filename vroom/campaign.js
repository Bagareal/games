// La campagna: mondi, gare e sblocchi. Solo dati e regole.
import canyon from './levels/canyon.js';
import canyon2 from './levels/canyon2.js';
import canyon3 from './levels/canyon3.js';
import canyonboss from './levels/canyonboss.js';

export const WORLDS = [
  { id: 'canyon', levels: [canyon, canyon2, canyon3, canyonboss] },
  { id: 'snow', levels: [] }, { id: 'city', levels: [] }, { id: 'jungle', levels: [] }, { id: 'volcano', levels: [] },
];
export const LEVELS = WORLDS.flatMap(w => w.levels);
// gara normale: basta arrivare nei primi 3; il boss va battuto
export const passed = (save, level) => (save.done[level.id] || 99) <= (level.boss ? 1 : 3);
export const unlocked = (save, level) => { const i = LEVELS.indexOf(level); return i === 0 || passed(save, LEVELS[i - 1]); };
export function record(save, level, place) { if (place < (save.done[level.id] || 99)) save.done[level.id] = place; }
// la gara da proporre: la prima non ancora superata
export const current = save => LEVELS.find(l => !passed(save, l)) || LEVELS[LEVELS.length - 1];
