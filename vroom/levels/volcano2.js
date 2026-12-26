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
  [220], [110,80], [230,0,{tunnel:1}], [120,-110], [130,0,{bridge:1}], [130,70,{narrow:4.8}], [260,-40,{tunnel:1}], [120,-60,{rocks:2}], [150,0,{jump:1}], [130,100,{bank:1}], [110,0,{narrow:4.6,rocks:2}], [280,30,{tunnel:1}], [120,-100], [140,0,{bridge:1}], [100,60], [130,-50,{rocks:2}], [320],
  ]),
  deco: { wall: 1.6, extra: 'arches' },
  ...VOLCANO,
  k: 1.61,
  get rivals() { return gang(this.k, ['cometa', 'falco', 'saetta', 'toro', 'cometa']); },
  pay: 10,
};
