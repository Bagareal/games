// La Tana della Pantera
import { path, tune } from './path.js';
import { JUNGLE } from './themes.js';
const PANTERA = { name: 'Pantera', style: 'bully', color: 0x17151d, body: 'pantera', corner: 0.9, brake: 24, top: 0.95, accel: 1.03, regen: 0.02, boss: true, special: 'rain' };
export default {
  id: 'jungleboss',
  world: 'jungle',
  name: { it: 'La Tana della Pantera', en: 'The Panther’s Lair', fr: 'Le Repaire de la Panthère' },
  points: path([[240], [110, 80], [140], [120, -130], [160], [120, 130], [260], [100, -60], [90], [100, 60], [150], [120, -130], [240], [120, 110], [120], [110, -70], [340]]),
  width: 13.5,
  finishFromEnd: 90,
  ...JUNGLE,
  bridges: [[0.46, 0.53]],
  things: [['log', 0.16, 3.6], ['mud', 0.3, -3], ['log', 0.62, -3.6], ['mud', 0.74, 3], ['log', 0.87, 3.6]],
  k: 1.51,
  get rivals() { return [tune(PANTERA, this.k)]; },
  pay: 7,
  boss: true,
  prize: 'pantera',
};
