import { gang } from './path.js';

// Gara 1 del canyon: solo dati. Un nuovo livello = un nuovo file come questo.
export default {
  id: 'canyon',
  name: { it: 'Canyon del Lago', en: 'Lake Canyon', fr: 'Canyon du Lac' },
  // punti della pista [x, z], dalla partenza al traguardo
  points: [[0,0],[0,130],[0,230],[35,285],[105,290],[140,340],[140,450],[110,500],[40,505],[-40,520],[-75,580],[-70,700],[-95,770],[-160,800],[-185,870],[-150,930],[-60,935],[60,940],[150,975],[165,1050],[120,1100],[20,1110],[-40,1150],[-45,1240],[0,1290],[90,1300],[130,1360],[125,1470],[60,1520],[50,1600],[50,1700],[50,1800]],
  width: 14,
  jumps: [0.74],
  deco: { extra: 'arches' },
  finishFromEnd: 90,              // metri di sfogo dopo il traguardo
  lake: { from: 0.36, to: 0.57, side: 1 },   // frazioni della pista, side 1 = a destra
  theme: { sky: [0x2a5a9c, 0xf6a862], fog: 0xe9b684, sand: 0xc98f55, road: 0x9a6c49, rock: [0x8a3f28, 0xb65c34, 0xd08a4e, 0x9c4a2e, 0xe0a866], water: 0x12a5b0 },
  // avversari: corner = quanto sfrutta la sterzata, brake = frenata (m/s2), top = velocità massima relativa
  k: 0.98,                          // forza degli avversari
  elastic: 0.14,                    // chi scappa avanti rallenta fino a questa frazione
  get rivals() { return gang(this.k); },
  pay: 1,                         // moltiplica il premio
};
