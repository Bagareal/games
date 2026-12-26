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
  [240], [120,-60], [180,0,{bridge:1}], [110,90], [140,0,{narrow:5}], [90,-90], [90,-90], [160], [90,90], [90,90], [180,0,{bridge:1}], [120,-50], [130,0,{narrow:4.8}], [100,60], [200,0,{jump:1}], [90,-70], [300],
  ]),
  deco: { drop: 'sea', extra: 'containers', city: 0.2 },
  ...CITY,
  traffic: { n: 11, v: 16, seed: 9 },
  k: 1.265,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
