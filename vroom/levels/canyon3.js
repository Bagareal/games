// Gara 3: altopiano al mattino, curvoni larghissimi da fare a tutto gas, lago a sinistra.
import { path, gang } from './path.js';
export default {
  id: 'canyon3',
  name: { it: 'La Grande Mesa', en: 'The Great Mesa', fr: 'La Grande Mesa' },
  points: path([[220], [260, 75], [180], [420, -150], [220], [360, 130], [260], [300, -110], [180], [200, 55], [300]]),
  width: 17,
  finishFromEnd: 90,
  lake: { from: 0.55, to: 0.76, side: -1 },
  theme: { sky: [0x4a78b8, 0xffd9b0], sand: 0xc98f55, road: 0x8d6a58, rock: [0x7a4a52, 0xa86258, 0xcf8d68, 0x8c5550, 0xe0b088], water: 0x1c7fb8 },
  light: { sun: 0xffd6c0, sunI: 4.0, sky: 0xa8b8ff, ground: 0x7a4a48, hemi: 2.1, fog: 0xd9a8a0, warm: 0xffd8b8 },
  k: 1.14,
  get rivals() { return gang(this.k); },
  pay: 1.3,
};
