// Il Cratere di Brace
import { tune } from './path.js';
import { course, fork } from './course.js';
import { VOLCANO } from './themes.js';
const BRACE = { name: 'Brace', style: 'bully', color: 0x2a1410, body: 'brace', corner: 0.91, brake: 25, top: 0.95, accel: 1.03, regen: 0.02, boss: true, special: 'eruption' };
export default {
  id: 'volcanoboss',
  world: 'volcano',
  name: { it: 'Il Cratere di Brace', en: 'Ember’s Crater', fr: 'Le Cratère de Braise' },
  width: 13.5,
  ...course([
  [220], [130,90], [150,0,{rocks:2}], [140,-130,{bank:1}], [180,0,{jump:1}], [220,40,{tunnel:1}], [120,80], fork(1), [120,0,{rocks:2}], [140,-120,{bank:1}], [180,0,{bridge:1}], [130,100], [120,0,{narrow:4.8,rocks:2}], [110,-70], [200,0,{jump:1}], [260,-40,{tunnel:1}], [150,130,{bank:1}], [130,0,{rocks:3}], [160,-110], [170,0,{bridge:1}], [120,60], [150,0,{jump:1}], [340],
  ]),
  lake: { from: 0.66, to: 0.76, side: -1 },
  deco: { wall: 1.1 },
  ...VOLCANO,
  k: 1.72,
  get rivals() { return [tune(BRACE, this.k)]; },
  pay: 10,
  boss: true,
  prize: 'brace',
};
