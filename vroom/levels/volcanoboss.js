// Il Cratere di Brace
import { path, tune } from './path.js';
import { VOLCANO } from './themes.js';
const BRACE = { name: 'Brace', style: 'bully', color: 0x2a1410, body: 'brace', corner: 0.91, brake: 25, top: 0.95, accel: 1.03, regen: 0.02, boss: true, special: 'eruption' };
export default {
  id: 'volcanoboss',
  world: 'volcano',
  name: { it: 'Il Cratere di Brace', en: 'Ember’s Crater', fr: 'Le Cratère de Braise' },
  points: path([[260], [110, 80], [160], [130, -140], [150], [130, 130], [260], [100, -60], [90], [100, 60], [180], [130, -140], [240], [130, 120], [140], [110, -80], [360]]),
  width: 13.5,
  finishFromEnd: 90,
  ...VOLCANO,
  bridges: [[0.48, 0.54]],
  jumps: [0.24, 0.76],
  lake: { from: 0.6, to: 0.72, side: -1 },
  k: 1.73,
  get rivals() { return [tune(BRACE, this.k)]; },
  pay: 10,
  boss: true,
  prize: 'brace',
};
