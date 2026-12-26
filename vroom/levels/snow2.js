// Montagna: Lago Gelato.
import { path, gang } from './path.js';
export default {
  id: 'snow2',
  world: 'snow',
  name: { it: 'Lago Gelato', en: 'Frozen Ridge', fr: 'La Crête Gelée' },
  points: path([[200], [100, -60], [100], [130, 110], [120], [130, -110], [80], [90, 60], [90, -60], [200], [120, 100], [180], [120, -100], [90], [100, 45], [160], [100, -45], [300]]),
  width: 13.5,
  finishFromEnd: 90,
  hills: [[0.06, 0], [0.2, 14], [0.35, 3], [0.5, 20], [0.6, 20], [0.78, 4], [0.9, 15]],
  ice: [[0.22, 0.28], [0.62, 0.69]],
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.23,
  get rivals() { return gang(this.k); },
  pay: 1.3,
};
