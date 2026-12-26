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
  [620], [60,90], [103], fork(-1), [103], [60,90], [260,0,{tunnel:1}], [260], [60,90], [220,0,{narrow:5}], [220,0,{jump:1}], [60,90], [400,0,{bridge:1}], [60,90], [320,0,{tunnel:1}], [60,90], [280,0,{jump:1}], [60,90], [200,0,{narrow:4.8}], [60,90], [150],
  ]),
  deco: { extra: 'containers', city: 0.8 },
  ...CITY,
  traffic: { n: 8, v: 15, seed: 21 },
  k: 1.4,
  get rivals() { return [tune(SIRENA, this.k)]; },
  pay: 4,
  boss: true,
  prize: 'sirena',
};
