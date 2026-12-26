// I Ponti Sospesi
import { gang } from './path.js';
import { course } from './course.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle2',
  world: 'jungle',
  name: { it: 'I Ponti Sospesi', en: 'Hanging Bridges', fr: 'Les Ponts Suspendus' },
  width: 13.5,
  ...course([
  [200], [100,-60], [180], [240,0,{bridge:1}], [190,150,{bank:1}], [120,0,{things:[['mud',0.5,3]]}], [300,0,{bridge:1}], [190,-150,{bank:1}], [210,0,{jump:1}], [210,0,{bridge:1}], [190,150,{bank:1}], [120,0,{things:[['log',0.5,-3.6]]}], [300,0,{bridge:1}], [150],
  ]),
  deco: { drop: 'mist' },
  ...JUNGLE,
  k: 1.45,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
