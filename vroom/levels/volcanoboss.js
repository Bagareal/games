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
  [280,0,{narrow:4.8,rocks:2}], [170,-70], [280,71,{bank:1}], [310,78,{rocks:3}], [280,71,{bank:1}], [280,0,{jump:1}], [220,-110], [280,0,{bridge:1}], [280,71,{bank:1}], [310,78,{tunnel:1}], [280,71,{bank:1}], fork(-1), [170,-90], [170,90], [70,0,{jump:1}],
  ]),
  deco: { wall: 1.1 },
  ...VOLCANO,
  k: 1.67,
  get rivals() { return [tune(BRACE, this.k)]; },
  pay: 10,
  boss: true,
  prize: 'brace',
};
