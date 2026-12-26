// Montagna: Passo Alto.
import { path, gang } from './path.js';
export default {
  id: 'snow1',
  world: 'snow',
  name: { it: 'Passo Alto', en: 'High Pass', fr: 'Le Col Haut' },
  points: path([[220], [110, 45], [140], [110, -70], [90], [110, 70], [200], [100, -50], [130], [120, 80], [100, -80], [240], [110, 55], [150], [110, -55], [320]]),
  width: 14,
  finishFromEnd: 90,
  hills: [[0.08, 0], [0.3, 16], [0.42, 16], [0.56, 6], [0.72, 22], [0.82, 22], [0.95, 8]],
  ice: [[0.44, 0.49]],
  theme: { sky: [0x14285c, 0x8fb8e8], cloud: 0xdfe8ff, sand: 0xdfe8f6, road: 0x454c60, rock: [0x5a6478, 0x6c768c, 0x4a5266, 0x7c869c, 0x545e74], water: 0x2a8ab8 },
  light: { sun: 0xffe0b8, sunI: 3.3, sky: 0x9ab8ff, ground: 0x4a5a80, hemi: 2.2, fog: 0x9fb6da, warm: 0xffe2c4 },
  k: 1.17,
  elastic: 0.1,
  get rivals() { return gang(this.k); },
  pay: 1.2,
};
