// Bocca del Drago
import { path, gang } from './path.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano3',
  world: 'volcano',
  name: { it: 'Bocca del Drago', en: 'Dragon’s Mouth', fr: 'La Gueule du Dragon' },
  points: path([[240], [100, 90], [150], [110, -120], [120], [110, 90], [280], [100, -90], [90], [100, -60], [150], [110, 100], [260], [100, -80], [100], [110, 90], [150], [100, -80], [320]]),
  width: 13.5,
  finishFromEnd: 90,
  ...VOLCANO,
  bridges: [[0.4, 0.46]],
  jumps: [0.2, 0.58, 0.84],
  lake: { from: 0.62, to: 0.74, side: 1 },
  things: [['rock', 0.09, 3.2, { fall: true }], ['rock', 0.14, -3.2, { fall: true }], ['rock', 0.27, 0, { fall: true }], ['rock', 0.33, 3.2, { fall: true }], ['rock', 0.5, -3.2, { fall: true }], ['rock', 0.54, 2.5, { fall: true }], ['rock', 0.67, -3, { fall: true }], ['rock', 0.77, 3.2, { fall: true }], ['rock', 0.9, -2, { fall: true }], ['rock', 0.95, 2, { fall: true }]],
  k: 1.67,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
