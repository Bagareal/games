// Sentiero Verde
import { gang } from './path.js';
import { course } from './course.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle1',
  world: 'jungle',
  name: { it: 'Il Fiume Verde', en: 'Green River', fr: 'La Rivière Verte' },
  width: 14,
  ...course([
  [150], [120,-90], [120,0,{ford:1}], [330,160], [60], [380,-190,{things:[['mud',0.5,3.5]]}], [60,0,{ford:1}], [380,190,{things:[['log',0.6,-3.6]]}], [60], [380,-190,{things:[['mud',0.4,-3.5]]}], [60,0,{ford:1}], [300,150,{things:[['log',0.5,3.6]]}], [120], [120,-80], [150],
  ]),
  lake: { from: 0.42, to: 0.6, side: 1 },
  deco: { wall: 0.45 },
  ...JUNGLE,
  elastic: 0.1,
  k: 1.41,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
