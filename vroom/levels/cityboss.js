// Il Posto di Blocco della Sirena
import { tune } from './path.js';
import { course, fork } from './course.js';
import { CITY } from './themes.js';
const SIRENA = { name: 'Sirena', style: 'clean', color: 0x1c3f8f, body: 'sirena', corner: 0.9, brake: 24, top: 0.95, accel: 1.02, regen: 0.02, boss: true, special: 'roadblock' };
export default {
  id: 'cityboss',
  world: 'city',
  name: { it: 'Il Posto di Blocco della Sirena', en: 'The Siren’s Roadblock', fr: 'Le Barrage de la Sirène' },
  width: 13.5,
  ...course([
  [260], [90,90], [130,0,{narrow:5}], [90,-90], [90,-90], [180,0,{tunnel:1}], [90,90], [120], fork(1), [130], [90,90], [200,0,{jump:1}], [90,-90], [150,0,{narrow:4.8}], [180,-70,{bank:1}], [180,0,{bridge:1}],
  [90,-20], [90,90], [240,0,{tunnel:1}], [90,90], [130,0,{narrow:5}], [90,-90], [220,0,{jump:1}], [340],
  ]),
  deco: { extra: 'containers', city: 0.8 },
  ...CITY,
  traffic: { n: 8, v: 15, seed: 21 },
  k: 1.41,
  get rivals() { return [tune(SIRENA, this.k)]; },
  pay: 4,
  boss: true,
  prize: 'sirena',
};
