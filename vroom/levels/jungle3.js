// Cuore della Giungla
import { gang } from './path.js';
import { course } from './course.js';
import { JUNGLE } from './themes.js';
export default {
  id: 'jungle3',
  world: 'jungle',
  name: { it: 'Il Tempio Perduto', en: 'The Lost Temple', fr: 'Le Temple Perdu' },
  width: 13.5,
  ...course([
  [260], [70,90], [220,0,{things:[['log',0.5,3]]}], [70,-90], [220,0,{tunnel:1}], [70,-90], [220,0,{narrow:4.8}], [70,90], [220,0,{things:[['mud',0.5,-3]]}], [70,-90], [200,0,{ford:1}], [70,-90], [220,0,{narrow:4.8,rocks:2}], [70,90], [220,0,{tunnel:1}], [70,-90], [220,0,{jump:1}], [70,-90], [220,0,{things:[['mud',0.5,3]]}], [70,90], [150],
  ]),
  deco: { wall: 1.25, extra: 'columns', trees: 0.7 },
  ...JUNGLE,
  k: 1.525,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
