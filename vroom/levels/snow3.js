// Montagna: Tornanti di Ghiaccio.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'snow3',
  world: 'snow',
  name: { it: 'Sopra le Nuvole', en: 'Above the Clouds', fr: 'Au-Dessus des Nuages' },
  width: 13,
  ...course([
  [200,0,{h:8}], [130,120,{bank:1,h:16}], [120,0,{h:22}], [150,-160,{bank:1,h:28}], [160,0,{jump:1,h:28}], [140,130,{bank:1,h:34}], [130,0,{ice:1,h:34}], [120,-70,{h:30}], [180,0,{jump:1,h:30}], [150,-90,{h:22}],
  [110,0,{bridge:1,h:22}], [150,160,{bank:1,h:16}], [120,0,{ice:1,h:12}], [160,-150,{bank:1,h:8}], [150,0,{jump:1,h:8}], [110,60,{h:4}], [300,0,{h:0}],
  ]),
  deco: { drop: 'clouds', trees: 0.8 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.33,
  get rivals() { return gang(this.k); },
  pay: 1.45,
};
