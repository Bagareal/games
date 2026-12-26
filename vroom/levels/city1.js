// Viale dei Neon
import { gang } from './path.js';
import { course } from './course.js';
import { CITY } from './themes.js';
export default {
  id: 'city1',
  world: 'city',
  name: { it: 'Viale dei Neon', en: 'Neon Avenue', fr: 'L’Avenue des Néons' },
  width: 14,
  ...course([
  [260], [90,90], [180], [90,-90], [150], [90,-90], [140], [90,90], [280,0,{tunnel:1}], [90,90], [130], [90,-90], [220,0,{jump:1}], [90,-90], [110], [90,90], [320],
  ]),
  ...CITY,
  elastic: 0.1,
  traffic: { n: 9, v: 15, seed: 4 },
  k: 1.375,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
