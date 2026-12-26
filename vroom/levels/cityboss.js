// Il Posto di Blocco della Sirena
import { path, tune } from './path.js';
import { CITY } from './themes.js';
const SIRENA = { name: 'Sirena', style: 'clean', color: 0x1c3f8f, body: 'sirena', corner: 0.9, brake: 24, top: 0.95, accel: 1.02, regen: 0.02, boss: true, special: 'roadblock' };
export default {
  id: 'cityboss',
  world: 'city',
  name: { it: 'Il Posto di Blocco della Sirena', en: 'The Siren’s Roadblock', fr: 'Le Barrage de la Sirène' },
  points: path([[260], [80, 90], [150], [130, -180], [160], [80, 90], [90], [80, -90], [220], [130, 180], [150], [80, -90], [90], [80, 90], [200], [80, 90], [130], [80, -90], [340]]),
  width: 13.5,
  finishFromEnd: 90,
  ...CITY,
  traffic: { n: 8, v: 15, seed: 21 },
  k: 1.41,
  get rivals() { return [tune(SIRENA, this.k)]; },
  pay: 4,
  boss: true,
  prize: 'sirena',
};
