// Avversari: stessa fisica del giocatore, cambiano solo comandi e carattere.
import { DS } from './track.js';
import { BASE } from './physics.js';
import { avoid } from './things.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export function makeDriver(track, car, p, seed = 1) {
  // velocità massima per ogni metro, poi all'indietro per sapere dove frenare
  const n = track.n, v = new Float32Array(n), T = car.stats.turn * p.corner;
  for (let i = 0; i < n; i++) { const k = Math.abs(track.k[i]) * 0.82; const Ti = T * (track.ice[i] ? 0.66 : 1) * (1 + Math.abs(track.bank[i]) * 1.3); v[i] = k < 1e-4 ? 200 : (-k + Math.sqrt(k * k + 4 * k * Ti / 70)) / (2 * k / 70); }
  for (let i = n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * Math.max(6, p.brake * (track.ice[i] ? 0.45 : 1) + 14 * track.slope[i]) * DS));
  let r = seed * 9301 + 49297;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  // chi rischia la scorciatoia al bivio
  const takes = track.branches.map(() => rnd() < (p.boss ? 0.55 : p.style === 'wild' || p.style === 'nitro' ? 0.6 : 0.2));
  return { car, p, v, rnd, takes, lane: 0, wob: 0, err: 0, next: 4 + rnd() * 5, attack: 0, rest: 2 + rnd() * 4 };
}

export function drive(d, track, cars, player, t, dt, things = []) {
  const c = d.car, p = d.p, i = c.i, inp = c.input, spd = Math.max(0, c.v);
  let target = d.v[Math.min(track.n - 1, i + 2)];
  const L = 9 + spd * 0.32, s = c.s + L, j = Math.min(track.n - 1, Math.round(s / DS));
  // sorpasso: se c'è qualcuno davanti, si sposta dal lato libero
  let lane = 0;
  for (const o of cars) if (o !== c) { const gap = o.s - c.s; if (gap > 0 && gap < 6 + spd * 0.3 && Math.abs(o.d - c.d) < 2.6) lane = (o.d > c.d ? -3.2 : 3.2); }
  // speronata: quando ti ha di fianco, ogni tanto ti si butta addosso (Bruto e il boss più spesso)
  if (player && !player.finish && t > 6) {
    const gap = player.s - c.s, side = player.d - c.d;
    d.rest -= dt; d.attack -= dt;
    if (d.rest <= 0 && Math.abs(gap) < 7 && Math.abs(side) < 7) { d.attack = 0.9; d.rest = (p.style === 'bully' ? 3 : p.boss ? 4 : 6) + d.rnd() * 3; }
    if (d.attack > 0) lane = player.d + Math.sign(side) * 1.5 - track.line[j] * (p.style === 'clean' ? 1 : p.style === 'bully' ? 0.6 : 0.85);
  }
  if (p.style === 'wild') {
    d.next -= dt;
    if (d.next < 0) { d.err = 0.8 + d.rnd() * 0.6; d.wob = (d.rnd() < 0.5 ? -1 : 1) * (4 + d.rnd() * 3); d.next = 6 + d.rnd() * 6; }
    if (d.err > 0) { d.err -= dt; lane += d.wob; target *= 1.07; }
  }
  const quick = d.attack > 0 ? 16 : 9;
  d.lane += clamp(lane - d.lane, -quick * dt, quick * dt);
  const lineK = p.style === 'clean' ? 1 : p.style === 'bully' ? 0.6 : 0.85;
  const room = track.halfAt(j) - 1.2;
  let off = clamp(track.line[j] * lineK + d.lane, -room, room), q = null;
  const k = track.branches.findIndex(B => c.s > B.s0 - 45 && c.s < B.s1 - 8);
  if (k >= 0) {
    const B = track.branches[k];
    if (d.takes[k] && (c.br === k + 1 || c.s < B.s0 + 30)) {
      const ahead = c.s + L * (B.s1 - B.s0) / B.len;
      off = avoid(things, track, c, clamp(d.lane, -1.5, 1.5), spd);
      if (ahead < B.s1) { q = B.at(ahead, off); if (c.s > B.s0 - 10) target = 200; }
    } else if (c.s < B.s0 + 70) off = B.side > 0 ? Math.min(off, 0) : Math.max(off, 0);   // si tiene lontano dall'imbocco
  }
  if (!q) q = track.point(s, avoid(things, track, c, off, spd));
  const ang = Math.atan2(Math.sin(Math.atan2(q.x - c.x, q.z - c.z) - c.h), Math.cos(Math.atan2(q.x - c.x, q.z - c.z) - c.h));
  inp.steer = clamp(-ang * 3.4, -1, 1);
  inp.brake = spd > target + 1.5 ? 1 : 0;
  inp.gas = !inp.brake && spd < target ? 1 : 0;
  // nitro: solo con strada dritta davanti
  let straight = true;
  for (let a = i; a < Math.min(track.n, i + 55); a += 5) if (Math.abs(track.k[a]) > 0.006) straight = false;
  inp.nitro = straight && inp.gas && c.s > 80 && (c.boosting || c.nitro > (p.style === 'nitro' ? 0.12 : 0.35)) ? 1 : 0;
  if (!c.boosting) c.nitro = Math.min(1, c.nitro + dt * p.regen);   // recuperano nitro come chi derapa
}

export const rivalStats = p => ({ ...BASE, top: BASE.top * p.top, accel: BASE.accel * p.accel });
