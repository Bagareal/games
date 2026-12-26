// Monete, potenziamenti, personalizzazione. Solo dati e regole, niente grafica.
import { BASE } from './physics.js';

export const REWARDS = [400, 300, 230, 180, 140, 110];     // dal primo all'ultimo posto
export const UPGRADES = ['engine', 'accel', 'tyres', 'steering', 'nitro'];
export const PRICES = [150, 300, 500, 800, 1200];          // livelli 1-5 sulla coupé
const GAIN = [0, 1, 2, 3, 3.5, 4];                        // i primi tre livelli come sempre, gli ultimi due valgono mezzo
// ogni auto: gradino di forza (0 = coupé) e il suo carattere. Le prime otto si comprano, le altre si vincono dai boss
export const CARS = {
  coupe: { tier: 0 }, buggy: { tier: 1, grip: .5 }, muscle: { tier: 2, top: 1.2, turn: -.02 }, lince: { tier: 3, grip: 1, turn: .05, top: -.8 },
  toro: { tier: 4, accel: 1, brake: 2 }, falco: { tier: 5, top: 1.2 }, cometa: { tier: 6, accel: 1, nitro: .5 }, saetta: { tier: 7, turn: .07, grip: .5 },
  scorpion: { tier: 2, top: 1.5, nitro: 1.2 }, yeti: { tier: 3, grip: 2.5, brake: 3 }, sirena: { tier: 4, accel: 2.4 }, pantera: { tier: 5, turn: .08, grip: 1.5 }, brace: { tier: 7, nitro: 2 },
};
export const statsFor = (up = {}, body = 'coupe') => {
  const C = CARS[body] || CARS.coupe, T = C.tier, n = k => GAIN[up[k] || 0], add = k => C[k] || 0;
  return {
    ...BASE,
    top: BASE.top + 2 * T + add('top') + 3 * n('engine'),
    accel: BASE.accel + 1.1 * T + add('accel') + 2.2 * n('accel'),
    grip: BASE.grip + 0.45 * T + add('grip') + 1.5 * n('tyres'),
    brake: BASE.brake + 1 * T + add('brake') + 3 * n('tyres'),
    turn: BASE.turn + 0.025 * T + add('turn') + 0.15 * n('steering'),
    nitro: BASE.nitro + 0.5 * T + add('nitro') + 2 * n('nitro'),
    nitroTime: 2.6 + 0.5 * n('nitro'),
  };
};
export const upsOf = (save, body = save.car.body) => save.ups[body] || {};
export const upPrice = (body, lv) => PRICES[lv] === undefined ? undefined : Math.round(PRICES[lv] * (1 + (CARS[body] || CARS.coupe).tier * 0.1) / 10) * 10;
export const myStats = save => statsFor(upsOf(save), save.car.body);
export const LOOKS = {
  body: [['coupe', 0], ['buggy', 2000], ['muscle', 3500], ['lince', 5500], ['toro', 8000], ['falco', 11000], ['cometa', 15000], ['saetta', 20000], ['scorpion', -1], ['yeti', -1], ['sirena', -1], ['pantera', -1], ['brace', -1]],   // -1: non si compra, si vince
  color: [[0xc81e14, 0], [0x1763c6, 50], [0xf2b10c, 50], [0x178a4c, 50], [0x6d31b8, 50], [0xe9e6de, 50], [0x17181c, 50], [0xe8620f, 50]],
  rim: [[0xe4e6ea, 0], [0xd9a92c, 100], [0x2a2b30, 100], [0xb8673a, 100]],
  spoiler: [['std', 0], ['none', 0], ['big', 120]],
  decal: [['stripes', 0], ['none', 0], ['number', 80], ['flames', 80]],
};

// colore, cerchi, spoiler e adesivi sono di ogni auto; car è quella in uso, looks ricorda le altre
const STYLE = ['color', 'rim', 'spoiler', 'decal'];
const styleOf = look => Object.fromEntries(STYLE.map(k => [k, LOOKS[k].some(o => o[0] === look?.[k]) ? look[k] : LOOKS[k][0][0]]));
export const lookOf = (save, body) => body === save.car.body ? save.car : { ...styleOf(save.looks[body]), body, num: save.car.num };

// versione delle piste: quando cambiano, i tempi migliori fatti su quelle vecchie non valgono più
export const TRACKS = 2;
export function newSave() {
  return { tracks: TRACKS, coins: 0, ups: {}, times: {}, looks: {}, car: { ...Object.fromEntries(Object.entries(LOOKS).map(([k, v]) => [k, v[0][0]])), num: 7 }, owned: [], done: {} };
}
export function loadSave(text) {
  const s = newSave();
  try {
    const d = JSON.parse(text);
    s.coins = Math.max(0, d.coins | 0);
    // i salvataggi di prima avevano una sola auto: i suoi livelli restano sulla coupé
    const ups = d.ups || { coupe: d.up || {} };
    for (const body in CARS) if (ups[body]) s.ups[body] = Object.fromEntries(UPGRADES.map(k => [k, Math.max(0, Math.min(PRICES.length, ups[body][k] | 0))]));
    for (const k in s.car) if (k !== 'num' && LOOKS[k].some(o => o[0] === d.car?.[k])) s.car[k] = d.car[k];
    s.car.num = Math.max(1, Math.min(99, d.car?.num | 0 || 7));
    // chi aveva potenziato e guidava muscle o buggy non si ritrova di colpo un'auto più lenta
    if (!d.ups && Object.values(d.up || {}).some(v => v > 0) && ['muscle', 'buggy'].includes(s.car.body)) s.car.body = 'coupe';
    for (const body in CARS) if (d.looks?.[body]) s.looks[body] = styleOf(d.looks[body]);
    if (Array.isArray(d.owned)) s.owned = d.owned.filter(x => typeof x === 'string');
    s.times = d.tracks === TRACKS ? { ...d.times } : {}; s.done = { ...d.done };
  } catch { /* salvataggio nuovo */ }
  return s;
}
export function setNumber(save, n) { save.car.num = Math.max(1, Math.min(99, n | 0)); }

export const owns = (save, slot, value) => LOOKS[slot].find(o => o[0] === value)[1] === 0 || save.owned.includes(slot + ':' + value);

export function buyUpgrade(save, k) {
  const body = save.car.body, lv = upsOf(save)[k] || 0, price = upPrice(body, lv);
  if (price === undefined || save.coins < price) return false;
  save.coins -= price; (save.ups[body] ||= {})[k] = lv + 1; return true;
}
// monta il pezzo; se non è ancora tuo lo compra
export function pickLook(save, slot, value) {
  if (!owns(save, slot, value)) {
    const price = LOOKS[slot].find(o => o[0] === value)[1];
    if (price < 0 || save.coins < price) return false;
    save.coins -= price; save.owned.push(slot + ':' + value);
  }
  // cambiando auto si mette via il suo aspetto e si riprende quello dell'altra
  if (slot === 'body') { save.looks[save.car.body] = styleOf(save.car); Object.assign(save.car, styleOf(save.looks[value])); }
  save.car[slot] = value; return true;
}
export function reward(save, place, level = {}) {
  const c = level.boss ? Math.round((place === 1 ? 900 : 120) * (level.pay || 1) / 10) * 10 : Math.round((REWARDS[place - 1] || 0) * (level.pay || 1) / 10) * 10;
  save.coins += c; return c;
}
