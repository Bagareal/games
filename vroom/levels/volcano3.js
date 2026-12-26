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
  [320,0,{h:4}], [160,-60,{h:8}], [390,60,{bank:1,h:14}], [390,60,{bank:1,h:18}], [390,60,{bank:1,h:20,rocks:3}], [390,60,{bank:1,h:18}], [390,60,{bank:1,h:12}], [160,-60,{jump:1,h:8}], [390,0,{h:0}],
  ]),
  deco: { drop: 'lava' },
  ...VOLCANO,
  k: 1.565,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
