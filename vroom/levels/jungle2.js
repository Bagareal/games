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
  [220], [120,70], [170,0,{bridge:1}], [110,-100,{bank:1}], [120,0,{things:[['mud',0.5,3]]}], [200,0,{bridge:1}], [120,110,{bank:1}], [130,0,{jump:1}], [140,0,{bridge:1}], [130,-90], [110,0,{things:[['log',0.5,-3.6]]}], [180,0,{bridge:1}],
  [120,-70,{bank:1}], [150,0,{jump:1}], [170,0,{bridge:1}], [120,100], [130,-60,{things:[['mud',0.5,-3]]}], [300],
  ]),
  deco: { drop: 'mist' },
  ...JUNGLE,
  k: 1.455,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
