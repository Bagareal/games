import { gang } from './path.js';
import { course } from './course.js';

// Gara 1 del canyon: solo dati. Un nuovo livello = un nuovo file come questo.
export default {
  id: 'canyon',
  name: { it: 'Canyon del Lago', en: 'Lake Canyon', fr: 'Canyon du Lac' },
  width: 14,
  ...course([
  [400,0], [140,45], [100,-30,{ford:1}], [200,75], [250,0,{narrow:5}], [230,90,{bank:1}], [200], [120,-30,{jump:1}], [120,30], [400],
  ]),
  deco: { extra: 'arches' },
  lake: { from: 0.36, to: 0.53, side: -1 },   // frazioni della pista, side 1 = a destra
  theme: { sky: [0x2a5a9c, 0xf6a862], fog: 0xe9b684, sand: 0xc98f55, road: 0x9a6c49, rock: [0x8a3f28, 0xb65c34, 0xd08a4e, 0x9c4a2e, 0xe0a866], water: 0x12a5b0 },
  // avversari: corner = quanto sfrutta la sterzata, brake = frenata (m/s2), top = velocità massima relativa
  k: 1.01,                          // forza degli avversari
  elastic: 0.14,                    // chi scappa avanti rallenta fino a questa frazione
  get rivals() { return gang(this.k); },
  pay: 1,                         // moltiplica il premio
};
