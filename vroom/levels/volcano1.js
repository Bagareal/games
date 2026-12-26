// Pendici di Cenere
import { path, gang } from './path.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano1',
  world: 'volcano',
  name: { it: 'Pendici di Cenere', en: 'Ash Slopes', fr: 'Les Pentes de Cendre' },
  points: path([[260], [120, 60], [220], [120, -90], [160], [120, 70], [280], [120, -60], [200], [120, -70], [140], [120, 80], [360]]),
  width: 14,
  finishFromEnd: 90,
  ...VOLCANO,
  elastic: 0.1,
  jumps: [0.34, 0.72],
  lake: { from: 0.44, to: 0.62, side: 1 },
  things: [['rock', 0.14, 3.2, { fall: true }], ['rock', 0.24, -3.2, { fall: true }], ['rock', 0.48, -3.2, { fall: true }], ['rock', 0.6, -1, { fall: true }], ['rock', 0.84, 3.2, { fall: true }]],
  k: 1.58,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
