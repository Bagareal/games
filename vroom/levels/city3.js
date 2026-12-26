// Tangenziale di Notte
import { gang } from './path.js';
import { course } from './course.js';
import { CITY } from './themes.js';
export default {
  id: 'city3',
  world: 'city',
  name: { it: 'Tangenziale di Notte', en: 'Night Ring Road', fr: 'La Rocade de Nuit' },
  width: 15,
  ...course([
  [360], [360,0,{jump:1}], [620,180,{bank:1}], [240], [480,0,{tunnel:1}], [240], [620,180,{bank:1}], [100],
  ]),
  deco: { city: 0.55 },
  ...CITY,
  traffic: { n: 15, v: 18, seed: 12 },
  k: 1.375,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
