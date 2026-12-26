// Il boss del canyon: uno contro uno, tornanti al crepuscolo.
import { tune } from './path.js';
import { course, fork } from './course.js';
const SCORPIONE = { name: 'Scorpione', style: 'clean', color: 0x17161c, body: 'scorpion', corner: 0.9, brake: 24, top: 0.95, accel: 1.02, regen: 0.02, boss: true, special: 'sandstorm' };
export default {
  id: 'canyonboss',
  name: { it: 'La Tana dello Scorpione', en: 'The Scorpion’s Den', fr: 'L’Antre du Scorpion' },
  width: 13,
  ...course([
  [500], [120,-60], [120,60], [120,60,{narrow:5}], [120,-60], [300,0,{rocks:3}], [330,95,{bank:1}], fork(-1), [330,95,{bank:1}], [200,0,{tunnel:1}], [220,0,{ford:1}], [280,95], [200,0,{jump:1}], [230,100,{bank:1}], [90], [150,90],
  ]),
  deco: { wall: 1.3, trees: 0.8, extra: 'arches' },
  theme: { sky: [0x241a4a, 0xe8603a], sand: 0xc98f55, road: 0x6c4c48, rock: [0x5a2430, 0x8a3028, 0xa84a30, 0x642a34, 0xb86a48], water: 0x12a5b0 },
  light: { sun: 0xff7a48, sunI: 4.4, sky: 0x8a80e0, ground: 0x5a2434, hemi: 2.1, fog: 0x9a4a58, warm: 0xff8a50 },
  k: 1.095,
  elastic: 0.12,                    // se scappa avanti rallenta: un errore si recupera
  get rivals() { return [tune(SCORPIONE, this.k)]; },
  pay: 1,
  boss: true,
  prize: 'scorpion',
};
