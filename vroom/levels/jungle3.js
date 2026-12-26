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
  [220], [120,80], [140,0,{narrow:4.8,things:[['log',0.5,2]]}], [120,-90], [220,0,{tunnel:1}], [90,-90], [130,0,{things:[['mud',0.5,3]]}], [90,90], [110,0,{narrow:4.6}], [90,90], [200,0,{ford:1}], [90,-90], [240,0,{tunnel:1}], [130,-70],
  [120,0,{narrow:4.8,rocks:2}], [110,90], [180,0,{jump:1,things:[['log',0.3,-3.6]]}], [100,-50,{things:[['mud',0.5,3]]}], [300],
  ]),
  deco: { wall: 1.25, extra: 'columns', trees: 0.7 },
  ...JUNGLE,
  k: 1.515,
  get rivals() { return gang(this.k, ['toro', 'lince', 'buggy', 'muscle', 'falco']); },
  pay: 7,
};
