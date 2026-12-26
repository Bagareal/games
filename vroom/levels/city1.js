// Viale dei Neon
import { path, gang } from './path.js';
import { CITY } from './themes.js';
export default {
  id: 'city1',
  world: 'city',
  name: { it: 'Viale dei Neon', en: 'Neon Avenue', fr: 'L’Avenue des Néons' },
  points: path([[240], [80, 90], [160], [80, -90], [130], [80, -90], [120], [80, 90], [260], [80, 90], [110], [80, -90], [200], [80, -90], [100], [80, 90], [300]]),
  width: 14,
  finishFromEnd: 90,
  ...CITY,
  elastic: 0.1,
  traffic: { n: 9, v: 15, seed: 4 },
  k: 1.36,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
