// Pendici di Cenere
import { gang } from './path.js';
import { course } from './course.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano1',
  world: 'volcano',
  name: { it: 'Pendici di Cenere', en: 'Ash Slopes', fr: 'Les Pentes de Cendre' },
  width: 14,
  ...course([
  [360,0,{h:2}], [240,0,{jump:1,rocks:2,h:6}], [360,0,{rocks:2,h:6}], [310,-125,{bank:1,h:10}], [360,0,{jump:1,h:8}], [100,30], [100,-30], [300,0,{rocks:3,h:4}], [240,0,{jump:1,h:2}], [300,0,{h:0}],
  ]),
  lake: { from: 0.3, to: 0.42, side: 1 },
  deco: { wall: 0.35, ash: 700 },
  ...VOLCANO,
  elastic: 0.1,
  k: 1.53,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
