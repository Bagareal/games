// Gara 2: gola stretta a mezzogiorno, una chicane dietro l'altra, niente lago.
import { path, gang } from './path.js';
export default {
  id: 'canyon2',
  name: { it: 'La Gola Stretta', en: 'The Narrows', fr: 'La Gorge Étroite' },
  points: path([[180], [70, 55], [80, -110], [70, 55], [120], [90, 95], [60], [90, -95], [160], [60, -60], [70, 120], [70, -120], [60, 60], [100], [130, 100], [90], [130, -100], [150], [70, -70], [80, 140], [70, -70], [240]]),
  width: 11.5,
  finishFromEnd: 90,
  theme: { sky: [0x1f5fc0, 0xbfe0f5], sand: 0xc98f55, road: 0x7d6152, rock: [0x9c3a22, 0xc2512c, 0xd97a3c, 0xa8422a, 0xe8a060], water: 0x12a5b0 },
  light: { sun: 0xfff0d8, sunI: 4.2, sky: 0xb8d4ff, ground: 0xa85a30, hemi: 2.0, fog: 0xd8b49a, warm: 0xfff0d0 },
  k: 1.1,
  get rivals() { return gang(this.k); },
  pay: 1.15,
};
