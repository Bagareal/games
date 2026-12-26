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
  [240], [120,85], [130,0,{ford:1}], [160,-140,{bank:1}], [180,0,{things:[['log',0.4,3.6],['mud',0.75,-3]]}], [150,130,{bank:1}], fork(-1), [130,0,{ford:1}], [130,-70], [240,0,{tunnel:1}], [120,90], [190,0,{bridge:1}], [150,-120,{bank:1}],
  [140,0,{narrow:4.8,things:[['mud',0.5,2]]}], [120,80], [200,0,{jump:1}], [130,-60,{things:[['log',0.5,-3.6]]}], [150,0,{ford:1}], [140,100,{bank:1}], [130,-80], [340],
  ]),
  deco: { wall: 1.1 },
  ...JUNGLE,
  k: 1.535,
  get rivals() { return [tune(PANTERA, this.k)]; },
  pay: 7,
  boss: true,
  prize: 'pantera',
};
