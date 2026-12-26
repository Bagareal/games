// Il boss della montagna: lo Yeti, che fa franare la neve sulla pista.
import { path, tune } from './path.js';
const YETI = { name: 'Yeti', style: 'bully', color: 0xeef4ff, body: 'yeti', corner: 0.87, brake: 23, top: 0.93, accel: 1.0, regen: 0.018, boss: true, special: 'avalanche' };
export default {
  id: 'snowboss',
  world: 'snow',
  name: { it: 'La Vetta dello Yeti', en: 'The Yeti’s Summit', fr: 'Le Sommet du Yéti' },
  points: path([[220], [110, 70], [150], [130, -130], [160], [130, 130], [140], [90, -50], [90, 50], [200], [130, -140], [130], [130, 130], [120], [100, -70], [160], [110, 60], [340]]),
  width: 13.5,
  finishFromEnd: 90,
  hills: [[0.05, 0], [0.28, 20], [0.36, 15], [0.55, 34], [0.66, 34], [0.84, 10], [0.93, 18]],
  ice: [[0.37, 0.42], [0.68, 0.73]],
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.33,
  get rivals() { return [tune(YETI, this.k)]; },
  pay: 1.2,
  boss: true,
  prize: 'yeti',
};
