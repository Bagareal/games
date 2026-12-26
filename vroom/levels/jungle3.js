// Cuore della Giungla
import { path, gang } from './path.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle3',
  world: 'jungle',
  name: { it: 'Cuore della Giungla', en: 'Heart of the Jungle', fr: 'Le Cœur de la Jungle' },
  points: path([[240], [100, 90], [130], [110, -110], [110], [110, 90], [260], [100, -80], [90], [100, -70], [120], [110, 110], [260], [100, -90], [90], [110, 90], [140], [100, -70], [300]]),
  width: 13.5,
  finishFromEnd: 90,
  ...JUNGLE,
  bridges: [[0.33, 0.39], [0.7, 0.76]],
  things: [['log', 0.1, 3.6], ['mud', 0.17, -3], ['log', 0.22, -3.6], ['mud', 0.28, 3], ['log', 0.45, 3.6], ['log', 0.5, -3.6], ['mud', 0.57, 3], ['mud', 0.62, -3], ['log', 0.82, -3.6], ['mud', 0.88, 3], ['log', 0.93, 3.6]],
  k: 1.54,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
