// Montagna: Lago Gelato.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'snow2',
  world: 'snow',
  name: { it: 'La Gola dei Ghiacci', en: 'Ice Gorge', fr: 'La Gorge de Glace' },
  width: 13,
  ...course([
  [300,0,{h:6}], [300,0,{narrow:4.8,h:10}], [220,70,{h:12}], [60], [220,-77,{bank:1,h:18}], [200,-76,{bank:1,h:22}], [220,-77,{bank:1,h:18}], [100,0,{h:16}], [200,-20,{tunnel:1,h:12}], [160,30,{bridge:1,h:8}], [350,0,{h:2}],
  ]),
  deco: { wall: 1.7, trees: 0.35, extra: 'arches' },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.215,
  get rivals() { return gang(this.k); },
  pay: 1.3,
};
