// Montagna: Passo Alto.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'snow1',
  world: 'snow',
  name: { it: 'Il Bosco Gelato', en: 'Frozen Forest', fr: 'La Forêt Gelée' },
  width: 14.5,
  ...course([
  [260], [180,40,{h:6}], [140,0,{h:10}], [200,-75,{h:6}], [120], [220,65,{h:2}], [240,0,{ice:1}], [180,45,{h:8}], [200,-90,{h:14}], [130,0,{jump:1,h:14}], [220,-40,{h:6}], [180,80,{h:2}], [320,0,{h:0}],
  ]),
  lake: { from: 0.46, to: 0.62, side: -1 },
  deco: { wall: 0.3, trees: 3.2 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x9fd0ee },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.18,
  elastic: 0.1,
  get rivals() { return gang(this.k); },
  pay: 1.2,
};
