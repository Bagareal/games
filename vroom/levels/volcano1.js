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
  [240,0,{h:2}], [200,50,{h:6}], [150,0,{jump:1,rocks:2,h:6}], [180,-95,{h:2}], [200,0,{h:8,rocks:2}], [160,70,{h:10}], [180,0,{jump:1,h:10}], [220,-60,{h:4}], [140,0,{rocks:2,h:2}], [180,90,{bank:1,h:2}], [130,-100,{h:6}], [320,0,{h:0}],
  ]),
  lake: { from: 0.44, to: 0.58, side: 1 },
  deco: { wall: 0.35, ash: 700 },
  ...VOLCANO,
  elastic: 0.1,
  k: 1.565,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
