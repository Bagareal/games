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
  [33,0,{h:2}], fork(-1), [33,0,{h:6}], [150,-60], [400,0,{jump:1,h:10}], [150,-60], [370,0,{tunnel:1,ice:1,h:16}], [150,-60], [330,0,{rocks:3,h:20}], [150,-60,{bank:1}], [290,0,{ice:1,h:24}], [150,-60], [250,0,{jump:1,h:28}], [150,-60,{bank:1}], [210,0,{narrow:4.8,h:32}], [150,-60], [170,0,{tunnel:1,ice:1,h:36}], [150,-60], [130,0,{jump:1,h:40}], [150,-60], [90], [150,-60,{bank:1,h:44}], [200,0,{h:46}],
  ]),
  deco: { wall: 0.9, trees: 0.25, extra: 'spires', snowfall: 1400 },
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.325,
  get rivals() { return [tune(YETI, this.k)]; },
  pay: 1.2,
  boss: true,
  prize: 'yeti',
};
