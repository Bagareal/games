// Monete, potenziamenti, personalizzazione. Solo dati e regole, niente grafica.
import { BASE } from './physics.js';

export const REWARDS = [400, 300, 230, 180, 140, 110];     // dal primo all'ultimo posto
export const UPGRADES = ['engine', 'accel', 'tyres', 'steering', 'nitro'];
export const PRICES = [150, 300, 500];                      // livelli 1, 2, 3

// cosa cambia alla guida: qui si tara
export function statsFor(up = {}) {
  const n = k => up[k] || 0;
  return { ...BASE,
    top: BASE.top + 3 * n('engine'),
    accel: BASE.accel + 2.2 * n('accel'),
    grip: BASE.grip + 1.5 * n('tyres'), brake: BASE.brake + 3 * n('tyres'),
    turn: BASE.turn + 0.15 * n('steering'),
    nitro: BASE.nitro + 2 * n('nitro'), nitroTime: 2.6 + 0.5 * n('nitro') };
}

// ogni voce: [valore, prezzo]. La prima è di serie.
export const LOOKS = {
  body: [['coupe', 0], ['muscle', 300], ['buggy', 300], ['scorpion', -1], ['yeti', -1]],   // -1: non si compra, si vince
  color: [[0xc81e14, 0], [0x1763c6, 50], [0xf2b10c, 50], [0x178a4c, 50], [0x6d31b8, 50], [0xe9e6de, 50], [0x17181c, 50], [0xe8620f, 50]],
  rim: [[0xe4e6ea, 0], [0xd9a92c, 100], [0x2a2b30, 100], [0xb8673a, 100]],
  spoiler: [['std', 0], ['none', 0], ['big', 120]],
  decal: [['stripes', 0], ['none', 0], ['number', 80], ['flames', 80]],
};

export function newSave() { return { coins: 0, up: {}, times: {}, car: Object.fromEntries(Object.entries(LOOKS).map(([k, v]) => [k, v[0][0]])), owned: [], done: {} }; }
export function loadSave(text) {
  const s = newSave();
  try {
    const d = JSON.parse(text);
    s.coins = Math.max(0, d.coins | 0);
    for (const k of UPGRADES) s.up[k] = Math.max(0, Math.min(PRICES.length, d.up?.[k] | 0));
    for (const k in LOOKS) if (LOOKS[k].some(o => o[0] === d.car?.[k])) s.car[k] = d.car[k];
    if (Array.isArray(d.owned)) s.owned = d.owned;
    for (const k in d.times || {}) if (d.times[k] > 0) s.times[k] = +d.times[k];
    for (const k in d.done || {}) if (d.done[k] > 0) s.done[k] = d.done[k] | 0;
  } catch { /* primo avvio o dati rovinati: si riparte da zero */ }
  return s;
}

export const owns = (save, slot, value) => LOOKS[slot].find(o => o[0] === value)[1] === 0 || save.owned.includes(slot + ':' + value);

export function buyUpgrade(save, k) {
  const lv = save.up[k] || 0, price = PRICES[lv];
  if (price === undefined || save.coins < price) return false;
  save.coins -= price; save.up[k] = lv + 1; return true;
}
// monta il pezzo; se non è ancora tuo lo compra
export function pickLook(save, slot, value) {
  if (!owns(save, slot, value)) {
    const price = LOOKS[slot].find(o => o[0] === value)[1];
    if (price < 0 || save.coins < price) return false;
    save.coins -= price; save.owned.push(slot + ':' + value);
  }
  save.car[slot] = value; return true;
}
export function reward(save, place, level = {}) {
  const c = level.boss ? (place === 1 ? 900 : 120) : Math.round((REWARDS[place - 1] || 0) * (level.pay || 1) / 10) * 10;
  save.coins += c; return c;
}
