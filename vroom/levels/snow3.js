// Montagna: Tornanti di Ghiaccio.
import { path, gang } from './path.js';
export default {
  id: 'snow3',
  world: 'snow',
  name: { it: 'Tornanti di Ghiaccio', en: 'Ice Hairpins', fr: 'Les Lacets de Glace' },
  points: path([[180], [130, 130], [130], [130, -140], [110], [130, 140], [150], [80, -50], [80, 50], [130, -140], [200], [130, 120], [110], [130, -110], [90], [90, 40], [300]]),
  width: 13,
  finishFromEnd: 90,
  hills: [[0.06, 0], [0.25, 18], [0.33, 18], [0.48, 32], [0.55, 32], [0.7, 12], [0.8, 20], [0.95, 4]],
  ice: [[0.18, 0.22], [0.5, 0.57], [0.74, 0.78]],
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.32,
  get rivals() { return gang(this.k); },
  pay: 1.45,
};
