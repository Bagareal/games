// Montagna: Tornanti di Ghiaccio.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'snow3',
  world: 'snow',
  name: { it: 'Sopra le Nuvole', en: 'Above the Clouds', fr: 'Au-Dessus des Nuages' },
  width: 13,
  ...course([
  [160,0,{h:4}], [130,-90,{h:8}], [260,0,{h:10}], [210,180,{bank:1,h:16}], [420,0,{ice:1,h:18}], [210,-180,{bank:1,h:24}], [420,0,{jump:1,h:26}], [210,180,{bank:1,h:32}], [420,0,{h:34}], [210,-180,{bank:1,h:40}], [260,0,{h:42}], [120,90], [150,0,{h:44}],
  ]),
  deco: { drop: 'clouds', trees: 0.8 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.3,
  get rivals() { return gang(this.k); },
  pay: 1.45,
};
