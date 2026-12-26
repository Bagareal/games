// Gara 2: gola stretta a mezzogiorno, una chicane dietro l'altra, niente lago.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'canyon2',
  name: { it: 'La Gola Stretta', en: 'The Narrows', fr: 'La Gorge Étroite' },
  width: 12.5,
  ...course([
  [200], [90,50], [110,-100,{narrow:4.8}], [90,50], [130,0,{ford:1}], [110,80], [150,0,{narrow:4.6,rocks:2}], [110,-85], [180,0,{tunnel:1}], [90,-60], [130,0,{ford:1}], [90,110],
  [80,-100,{narrow:4.8}], [120], [120,85,{bank:1}], [100], [120,-90,{bank:1}], [160,0,{narrow:4.6,rocks:2}], [80,60], [90,-75], [260],
  ]),
  deco: { wall: 1.5, trees: 0.6, extra: 'arches' },
  theme: { sky: [0x1f5fc0, 0xbfe0f5], sand: 0xc98f55, road: 0x7d6152, rock: [0x9c3a22, 0xc2512c, 0xd97a3c, 0xa8422a, 0xe8a060], water: 0x12a5b0 },
  light: { sun: 0xfff0d8, sunI: 4.2, sky: 0xb8d4ff, ground: 0xa85a30, hemi: 2.0, fog: 0xd8b49a, warm: 0xfff0d0 },
  k: 1.125,
  get rivals() { return gang(this.k); },
  pay: 1.15,
};
