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
  [240], [180,60], [110,0,{ford:1}], [200,-100], [150], [160,80], [120,0,{ford:1,things:[['log',0.9,3.6]]}], [180,45], [240,-120,{things:[['mud',0.4,3.5],['mud',0.8,-3.5]]}], [140,0,{ford:1}], [150,75], [200,-60,{things:[['log',0.5,-3.6]]}], [320],
  ]),
  lake: { from: 0.5, to: 0.66, side: 1 },
  deco: { wall: 0.45 },
  ...JUNGLE,
  elastic: 0.1,
  k: 1.385,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
