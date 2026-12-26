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
  [260], [260,110,{bank:1}], [280,0,{tunnel:1}], [240,-90,{bank:1}], [220], [200,-80,{bank:1}], [240,0,{jump:1}], [260,120,{bank:1}], [320,0,{tunnel:1}], [220,-100,{bank:1}], [180], [160,60], [340],
  ]),
  deco: { city: 0.55 },
  ...CITY,
  traffic: { n: 15, v: 18, seed: 12 },
  k: 1.385,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
