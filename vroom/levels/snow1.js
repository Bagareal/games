// Montagna: Passo Alto.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'snow1',
  world: 'snow',
  name: { it: 'Il Bosco Gelato', en: 'Frozen Forest', fr: 'La Forêt Gelée' },
  width: 14.5,
  ...course([
  [300], [120,-25], [120,25,{h:4}], [350,0,{h:8}], [320,-95,{h:14}], [250,0,{ice:1,h:14}], [160,40,{h:8}], [160,-40,{h:6}], [200,0,{jump:1,h:6}], [400,0,{h:0}],
  ]),
  lake: { from: 0.4, to: 0.56, side: -1 },
  deco: { wall: 0.3, trees: 3.2 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x9fd0ee },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.185,
  elastic: 0.1,
  get rivals() { return gang(this.k); },
  pay: 1.2,
};
