// Bocca del Drago
import { gang } from './path.js';
import { course } from './course.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano3',
  world: 'volcano',
  name: { it: 'L’Orlo del Cratere', en: 'Crater Rim', fr: 'Le Bord du Cratère' },
  width: 13.5,
  ...course([
  [220,0,{h:6}], [200,90,{bank:1,h:14}], [160,0,{jump:1,h:14}], [180,-110,{bank:1,h:20}], [140,0,{bridge:1,h:20}], [200,80,{bank:1,h:26}], [140,0,{rocks:3,h:26}], [180,-90,{bank:1,h:20}], [170,0,{jump:1,h:20}], [130,-60,{h:16}], [150,0,{bridge:1,h:16}], [190,110,{bank:1,h:10}], [130,0,{rocks:3,h:10}], [180,-100,{bank:1,h:6}], [150,0,{jump:1,h:6}], [300,0,{h:0}],
  ]),
  deco: { drop: 'lava' },
  ...VOLCANO,
  k: 1.625,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
