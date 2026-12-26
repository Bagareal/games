// Ostacoli: fango, tronchi, massi, traffico, posti di blocco. Solo regole, la grafica è in props.js
import { mulberry } from './rand.js';

// hw: mezza larghezza, hl: mezza lunghezza, keep: quanta velocità resta a chi ci sbatte
export const KINDS = {
  mud: { hw: 2.6, hl: 9 },
  log: { hw: 2.4, hl: 0.8, keep: 0.55, solid: true },
  rock: { hw: 1.3, hl: 1.3, keep: 0.5, solid: true },
  car: { hw: 1.0, hl: 2.2, keep: 0.62, solid: true },
  block: { hw: 3.4, hl: 1.2, keep: 0.4, solid: true },
};
export const thing = (t, s, d, extra) => ({ t, s, d, v: 0, drop: 0, wait: false, seen: new Set(), ...KINDS[t], ...extra });

// level.things = [[tipo, frazione di pista, d, extra]]; level.traffic = { n, v }
export function makeThings(level, track) {
  const list = (level.things || []).map(([t, f, d, extra]) => thing(t, f * track.finishS, d, extra));
  // due massi in mezzo a ogni scorciatoia
  track.branches.forEach((B, k) => [[0.36, 1.9], [0.66, -1.9]].forEach(([f, d]) => list.push(thing('rock', B.s0 + (B.s1 - B.s0) * f, d, { br: k + 1 }))));
  // massi che cadono: restano invisibili finché non ci si avvicina
  for (const o of list) if (o.fall) o.wait = true;
  if (level.traffic) {
    const rnd = mulberry(level.traffic.seed || 3), { n, v } = level.traffic;
    for (let i = 0; i < n; i++) {
      const s = 90 + (i + 0.6 * rnd()) * (track.finishS - 200) / n, d = (rnd() < 0.5 ? -1 : 1) * track.half * 0.48, o = thing('car', s, d, { v: v * (0.85 + rnd() * 0.3), look: (rnd() * 6) | 0 });
      if (!track.tun[Math.round(s / 2)]) list.push(o);
    }
  }
  return list;
}

export function stepThings(R, dt) {
  const P = R.player;
  for (const o of R.things) {
    if (o.wait) { if (o.s - P.s < 85) { o.wait = false; o.drop = 1.2; } else continue; }
    if (o.drop > 0) o.drop = Math.max(0, o.drop - dt);
    if (o.v) o.s += o.v * dt;
    if (o.drop > 0.12) continue;                                      // sta ancora cadendo
    for (const c of R.cars) {
      if ((c.br || 0) !== (o.br || 0) || Math.abs(c.s - o.s) > o.hl + 1.8 || Math.abs(c.d - o.d) > o.hw + 0.9 || c.air > 1) continue;
      if (o.t === 'mud') { c.mud = true; continue; }
      if (!o.seen.has(c)) {                                           // l'urto si paga una volta sola
        o.seen.add(c);
        const fx = Math.sin(c.h), fz = Math.cos(c.h), fwd = c.vx * fx + c.vz * fz, to = Math.max(o.v * 0.8, fwd * o.keep);
        if (to < fwd) { c.vx *= to / Math.max(1, fwd); c.vz *= to / Math.max(1, fwd); }
        c.stun = Math.max(c.stun, 0.35); c.hit = 1; c.drift = 0; c.driftT = 0;
      }
      // e si scivola di lato fino a liberarsi, verso dove c'è posto
      let side = Math.sign(c.d - o.d) || 1;
      if (Math.abs(o.d + side * (o.hw + 1)) > (c.br ? R.track.branches[c.br - 1].half : R.track.halfAt(c.i) + 0.5)) side = -side;
      const a = R.track.heading(c), step = 11 * dt * side;                 // d positivo è a destra di chi guida
      c.x += -Math.cos(a) * step; c.z += Math.sin(a) * step;
    }
  }
}

// gli avversari: se davanti c'è qualcosa sulla loro traiettoria, scelgono il lato libero
export function avoid(things, track, c, off, spd) {
  for (const o of things) {
    const gap = o.s - c.s;
    if ((o.br || 0) !== (c.br || 0) || o.wait || gap < -1 || gap > 14 + Math.max(0, spd - o.v) * 0.8 || Math.abs(off - o.d) > o.hw + 1.5) continue;
    const room = (c.br ? track.branches[c.br - 1].half : track.halfAt(c.i)) - 1.1;
    let side = Math.sign(c.d - o.d) || 1;
    if (Math.abs(o.d + side * (o.hw + 1.7)) > room) side = -side;
    off = Math.max(-room, Math.min(room, o.d + side * (o.hw + 1.7)));
  }
  return off;
}
