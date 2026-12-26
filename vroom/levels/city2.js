// Centro Storto
import { path, gang } from './path.js';
import { CITY } from './themes.js';
export default {
  id: 'city2',
  world: 'city',
  name: { it: 'Centro Storto', en: 'Crooked Downtown', fr: 'Le Centre Tordu' },
  points: path([[200], [80, -90], [90], [80, 90], [90], [80, 90], [140], [130, -180], [120], [130, 180], [180], [80, -90], [90], [80, 90], [160], [80, 90], [90], [80, -90], [280]]),
  width: 13.5,
  finishFromEnd: 90,
  ...CITY,
  traffic: { n: 11, v: 16, seed: 9 },
  k: 1.3,
  get rivals() { return gang(this.k, ['lince', 'muscle', 'toro', 'coupe', 'falco']); },
  pay: 4,
};
