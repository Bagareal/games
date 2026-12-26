// Il boss della montagna: lo Yeti, che fa franare la neve sulla pista.
import { tune } from './path.js';
import { course, fork } from './course.js';
const YETI = { name: 'Yeti', style: 'bully', color: 0xeef4ff, body: 'yeti', corner: 0.87, brake: 23, top: 0.93, accel: 1.0, regen: 0.018, boss: true, special: 'avalanche' };
export default {
  id: 'snowboss',
  world: 'snow',
  name: { it: 'La Vetta dello Yeti', en: 'The Yeti’s Summit', fr: 'Le Sommet du Yéti' },
  width: 13.5,
  ...course([
  [220,0,{h:8}], [120,75,{h:16}], [150,0,{h:20}], [140,-135,{bank:1,h:24}], [130,0,{ice:1,h:24}], [260,30,{tunnel:1,ice:1,h:30}], [130,90,{h:34}], [160,0,{jump:1,h:34}], [130,-60,{h:36}], fork(-1), [110,0,{rocks:2,h:36}],
  [150,130,{bank:1,h:40}], [180,0,{jump:1,h:40}], [140,-120,{h:34}], [110,0,{narrow:4.8,rocks:2,h:30}], [200,-40,{tunnel:1,ice:1,h:26}], [130,140,{bank:1,h:20}], [140,0,{ice:1,h:20}], [120,-80,{h:14}], [150,0,{jump:1,h:14}], [340,0,{h:10}],
  ]),
  deco: { wall: 0.9, trees: 0.25, extra: 'spires', snowfall: 1400 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.345,
  get rivals() { return [tune(YETI, this.k)]; },
  pay: 1.2,
  boss: true,
  prize: 'yeti',
};
