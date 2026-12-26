// Gara 3: altopiano al mattino, curvoni larghissimi da fare a tutto gas, lago a sinistra.
import { gang } from './path.js';
import { course } from './course.js';
export default {
  id: 'canyon3',
  name: { it: 'Il Bordo della Mesa', en: 'The Mesa Rim', fr: 'Le Bord de la Mesa' },
  width: 15.5,
  ...course([
  [250,0,{h:4}], [200,0,{jump:1,h:8}], [200,0,{h:8}], [240,125,{bank:1,h:10}], [320,0,{h:10}], [100,-30], [100,30], [320,0,{jump:1,h:4}], [240,120,{bank:1,h:4}], [250,0,{h:6}], [150,0,{bridge:1,h:6}], [250,0,{h:0}],
  ]),
  deco: { drop: 'haze', trees: 0.7 },
  theme: { sky: [0x4a78b8, 0xffd9b0], sand: 0xc98f55, road: 0x8d6a58, rock: [0x7a4a52, 0xa86258, 0xcf8d68, 0x8c5550, 0xe0b088], water: 0x1c7fb8 },
  light: { sun: 0xffd6c0, sunI: 4.0, sky: 0xa8b8ff, ground: 0x7a4a48, hemi: 2.1, fog: 0xd9a8a0, warm: 0xffd8b8 },
  k: 1.15,
  get rivals() { return gang(this.k); },
  pay: 1.3,
};
