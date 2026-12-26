// Centro Storto
import { gang } from './path.js';
import { course } from './course.js';
import { CITY } from './themes.js';
export default {
  id: 'city2',
  world: 'city',
  name: { it: 'Il Porto', en: 'The Harbour', fr: 'Le Port' },
  width: 13.5,
  ...course([
  [160], [60,-90], [80], [60,90], [260,0,{bridge:1}], [60,90], [80], [60,-90], [140,0,{narrow:5}], [60,-90], [80], [60,90], [260,0,{jump:1}], [60,90], [80], [60,-90], [140,0,{narrow:4.8}], [60,-90], [80], [60,90], [260,0,{bridge:1}], [60,90], [80], [60,-90], [200],
  ]),
  deco: { drop: 'sea', extra: 'containers', city: 0.2 },
  ...CITY,
  traffic: { n: 11, v: 16, seed: 9 },
  k: 1.255,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
