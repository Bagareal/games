// La Tana della Pantera
import { tune } from './path.js';
import { course, fork } from './course.js';
import { JUNGLE } from './themes.js';
const PANTERA = { name: 'Pantera', style: 'bully', color: 0x17151d, body: 'pantera', corner: 0.9, brake: 24, top: 0.95, accel: 1.03, regen: 0.02, boss: true, special: 'rain' };
export default {
  id: 'jungleboss',
  world: 'jungle',
  name: { it: 'La Tana della Pantera', en: 'The Panther’s Lair', fr: 'Le Repaire de la Panthère' },
  width: 13.5,
  ...course([
  [150], [130,-90], [400,0,{ford:1}], [100,30], [100,-30], [150], [520,180,{bank:1}], [273,0,{things:[['log',0.5,3.6],['mud',0.85,-3]]}], fork(1), [273,0,{tunnel:1}], [520,-180,{bank:1}], [200,0,{ford:1}], [300,0,{bridge:1}], [100,-30,{narrow:5}], [100,30,{narrow:5}], [250,0,{jump:1}],
  ]),
  deco: { wall: 1.1 },
  ...JUNGLE,
  k: 1.495,
  get rivals() { return [tune(PANTERA, this.k)]; },
  pay: 7,
  boss: true,
  prize: 'pantera',
};
