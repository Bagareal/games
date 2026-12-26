// I Ponti Sospesi
import { path, gang } from './path.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle2',
  world: 'jungle',
  name: { it: 'I Ponti Sospesi', en: 'Hanging Bridges', fr: 'Les Ponts Suspendus' },
  points: path([[260], [110, 60], [260], [110, -80], [100], [110, -60], [280], [120, 90], [100], [120, 70], [260], [110, -90], [120], [110, 60], [260], [110, -60], [300]]),
  width: 13.5,
  finishFromEnd: 90,
  ...JUNGLE,
  bridges: [[0.2, 0.27], [0.5, 0.58], [0.78, 0.84]],
  things: [['log', 0.12, -3.6], ['mud', 0.36, 3], ['log', 0.43, 3.6], ['mud', 0.66, -3], ['log', 0.72, -3.6], ['mud', 0.92, 3]],
  k: 1.46,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
