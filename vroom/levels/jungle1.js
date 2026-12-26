// Sentiero Verde
import { path, gang } from './path.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle1',
  world: 'jungle',
  name: { it: 'Sentiero Verde', en: 'Green Trail', fr: 'Le Sentier Vert' },
  points: path([[240], [120, 60], [140], [120, -80], [120], [120, 70], [260], [110, -55], [120], [120, -70], [130], [120, 90], [200], [120, -60], [320]]),
  width: 14,
  finishFromEnd: 90,
  ...JUNGLE,
  elastic: 0.1,
  things: [['mud', 0.14, 3.5], ['mud', 0.3, -3.5], ['log', 0.43, 3.6], ['mud', 0.56, 3], ['log', 0.68, -3.6], ['mud', 0.8, -3], ['log', 0.89, 3.6]],
  k: 1.39,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
