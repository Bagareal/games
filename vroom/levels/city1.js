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
  [300], [60,-90], [180], [60,90], [220,0,{tunnel:1}], [60,-90], [180], [60,90], [220,0,{jump:1}], [60,-90], [320], [60,90], [220,0,{narrow:5}], [60,-90], [260],
  ]),
  ...CITY,
  elastic: 0.1,
  traffic: { n: 9, v: 15, seed: 4 },
  k: 1.345,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
