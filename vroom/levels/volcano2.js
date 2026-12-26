// Ponte sulla Lava
import { gang } from './path.js';
import { course } from './course.js';
import { VOLCANO } from './themes.js';
export default {
  id: 'volcano2',
  world: 'volcano',
  name: { it: 'Le Grotte di Ossidiana', en: 'Obsidian Caves', fr: 'Les Grottes d’Obsidienne' },
  width: 13,
  ...course([
  [260], [300,0,{tunnel:1}], [240,180], [420,0,{narrow:4.8,rocks:3}], [200,-180], [420,0,{tunnel:1}], [240,180], [120], [80,-35,{narrow:4.6}], [80,35,{narrow:4.6}], [260,0,{bridge:1}],
  ]),
  deco: { wall: 1.6, extra: 'arches' },
  ...VOLCANO,
  k: 1.635,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
