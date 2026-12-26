// Tangenziale di Notte
import { path, gang } from './path.js';
import { CITY } from './themes.js';
export default {
  id: 'city3',
  world: 'city',
  name: { it: 'Tangenziale di Notte', en: 'Night Ring Road', fr: 'La Rocade de Nuit' },
  points: path([[300], [80, 90], [180], [80, -90], [240], [80, -90], [150], [80, 90], [200], [120, 60], [140], [120, -60], [260], [80, 90], [170], [80, -90], [140], [80, -90], [190], [80, 90], [320]]),
  width: 13.5,
  finishFromEnd: 90,
  ...CITY,
  traffic: { n: 15, v: 18, seed: 12 },
  k: 1.39,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
