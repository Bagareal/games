// Guida arcade a passo fisso. Tutte le prestazioni stanno in car.stats: è lì che agiranno gli upgrade.
import { DS } from './track.js';
export const STEP = 1 / 60;
export const BASE = { top: 46, accel: 15, brake: 27, grip: 8, turn: 1.9, nitro: 11 };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const GRAVITY = 14;            // quanto pesa la pendenza
export const ICE = { grip: 0.2, brake: 0.45, yaw: 0.8 };
export const yawMax = (T, v) => T / (1 + v / 70);

export function makeCar(track, s, d, stats, name) {
  const p = track.point(s, d);
  return { name, x: p.x, z: p.z, h: p.h, px: p.x, pz: p.z, ph: p.h, vx: 0, vz: 0, v: 0, steer: 0, stats, mass: 1,
    i: Math.round(s / DS), s, d, nitro: 0.6, boosting: false, drifting: false, off: false, hit: 0, stun: 0, ramCool: 0, finish: 0, input: { steer: 0, gas: 0, brake: 0, nitro: 0 } };
}

export function stepCar(c, track, dt) {
  const st = c.stats, inp = c.input;
  c.px = c.x; c.pz = c.z; c.ph = c.h; c.hit = Math.max(0, c.hit - dt * 4); c.stun = Math.max(0, c.stun - dt); c.ramCool = Math.max(0, c.ramCool - dt);
  // lo sterzo sale in fretta e torna ancora più in fretta
  const want = inp.steer, rate = (want === 0 || Math.sign(want) !== Math.sign(c.steer)) ? 11 : 6;
  c.steer += clamp(want - c.steer, -rate * dt, rate * dt);
  let fx = Math.sin(c.h), fz = Math.cos(c.h);
  let fwd = c.vx * fx + c.vz * fz;
  const speed = Math.abs(fwd);
  c.drifting = inp.brake && inp.gas && speed > 18 && Math.abs(c.steer) > 0.45;
  const dir = fwd < -0.5 ? -1 : 1;
  const icy = track.ice[c.i] === 1;
  c.icy = icy;
  const yaw = yawMax(st.turn, speed) * c.steer * clamp(speed / 9, 0, 1) * (c.drifting ? 1.28 : 1) * (c.stun > 0 ? 0.5 : 1) * (icy ? ICE.yaw : 1) * dir;
  c.h -= yaw * dt;
  fx = Math.sin(c.h); fz = Math.cos(c.h);
  const rx = -fz, rz = fx;
  fwd = c.vx * fx + c.vz * fz;
  let lat = c.vx * rx + c.vz * rz;
  c.off = Math.abs(c.d) > track.half + 0.4;
  c.boosting = !!inp.nitro && c.nitro > 0.02 && fwd > 3;
  let top = st.top * (c.off ? 0.66 : 1);
  if (c.boosting) { top += st.nitro; c.nitro = Math.max(0, c.nitro - dt / (st.nitroTime || 2.6)); fwd += st.nitro * dt; }
  else c.nitro = Math.min(1, c.nitro + dt * (c.drifting ? 0.16 : 0.018));
  if (c.drifting) fwd -= 4 * dt;
  else if (inp.brake) {
    if (fwd > 0.5) fwd = Math.max(0, fwd - st.brake * (icy ? ICE.brake : 1) * dt);
    else fwd = Math.max(-11, fwd - 9 * dt);                  // da fermo: retromarcia
  } else if (inp.gas) {
    if (fwd < -0.5) fwd += st.brake * dt;
    else if (fwd < top) fwd += st.accel * (1.08 - (fwd / top) ** 2) * dt;
  } else fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), 3.5 * dt);
  // in salita si arranca, in discesa si prende velocità
  const tilt = track.slope[c.i] * Math.cos(c.h - track.h[c.i]);
  if (!inp.brake || Math.abs(fwd) > 0.5) fwd -= GRAVITY * tilt * dt;
  if (tilt < 0) top *= 1 - tilt * 0.7;
  if (fwd > top) fwd -= Math.min(fwd - top, (c.off ? 24 : 9) * dt);
  fwd -= fwd * Math.abs(c.steer) * 0.05 * dt;
  lat *= Math.exp(-(c.stun > 0 ? 1.6 : c.drifting ? 2.8 : st.grip * (icy ? ICE.grip : 1)) * dt);    // speronata: per un attimo scivola
  c.vx = fx * fwd + rx * lat; c.vz = fz * fwd + rz * lat;
  c.x += c.vx * dt; c.z += c.vz * dt;
  confine(c, track);
  c.v = c.vx * fx + c.vz * fz;
}

// rocce e riva: si rimbalza poco e si striscia, senza incastrarsi
export function confine(c, track) {
  const l = track.locate(c.x, c.z, c.i); c.i = l.i; c.s = l.s; c.d = l.d;
  const side = Math.sign(l.d) || 1, lim = track.limit(l.i, side), over = Math.abs(l.d) - lim;
  const a = track.h[l.i], nx = -Math.cos(a) * side, nz = Math.sin(a) * side;   // normale verso l'esterno
  if (over > 0) {
    c.x -= nx * over; c.z -= nz * over; c.d = side * lim;
    const vn = c.vx * nx + c.vz * nz;
    if (vn > 0) {
      c.vx -= nx * vn * 1.25; c.vz -= nz * vn * 1.25;
      const loss = 1 - Math.min(0.35, vn / 45); c.vx *= loss; c.vz *= loss;
      if (vn > 4) c.hit = Math.min(1, vn / 16);
      // raddrizza il muso lungo la parete
      const diff = Math.atan2(Math.sin(a - c.h), Math.cos(a - c.h));
      if (Math.abs(diff) < 1.6) c.h += diff * Math.min(0.35, vn / 30);
    }
  }
  if (c.s < 0) { const f = track.point(0, c.d); c.x = f.x; c.z = f.z; c.vx = c.vz = 0; c.s = 0; }
}

// speronata: chi la prende sbanda di lato, gira un po' il muso e perde velocità; chi la dà tira dritto
function ram(a, v, nx, nz, closing) {
  const fx = Math.sin(v.h), fz = Math.cos(v.h), rx = -fz, rz = fx;
  let side = nx * rx + nz * rz;
  if (Math.abs(side) < 0.25) side = (v.x - a.x) * rx + (v.z - a.z) * rz;    // tamponamento: va dal lato dov'è già
  side = Math.sign(side) || 1;
  const push = Math.min(10, 4 + closing * 0.6) * (a.boosting ? 1.35 : 1) * clamp(a.mass / v.mass, 0.7, 1.5);
  const fwd = (v.vx * fx + v.vz * fz) * (v.rival ? 0.8 : 0.92);     // a te costa meno, per poter recuperare
  v.vx = fx * fwd + rx * side * push; v.vz = fz * fwd + rz * side * push;
  v.h += side * 0.14 * Math.min(1, push / 8);
  a.vx *= 0.96; a.vz *= 0.96;
  v.stun = 0.7; v.ramCool = 1.2; v.hit = 1; a.hit = Math.max(a.hit, 0.45);
}

// urti fra auto: due cerchi per auto. Le speronate valgono solo se c'è di mezzo il giocatore
export function collide(cars, player, rams) {
  const R = 1.0, O = 1.05;
  for (let a = 0; a < cars.length; a++) pair: for (let b = a + 1; b < cars.length; b++) {
    const A = cars[a], B = cars[b];
    if (Math.abs(A.x - B.x) > 6 || Math.abs(A.z - B.z) > 6) continue;
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      const dx = B.x + Math.sin(B.h) * O * j - (A.x + Math.sin(A.h) * O * i), dz = B.z + Math.cos(B.h) * O * j - (A.z + Math.cos(A.h) * O * i);
      const d = Math.hypot(dx, dz); if (d >= 2 * R || d < 1e-4) continue;
      const nx = dx / d, nz = dz / d, pen = 2 * R - d, wa = B.mass / (A.mass + B.mass), wb = 1 - wa;
      A.x -= nx * pen * wa; A.z -= nz * pen * wa; B.x += nx * pen * wb; B.z += nz * pen * wb;
      const rel = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz;
      if (rel >= 0) continue;
      if ((A === player || B === player) && rel < -2.5) {
        const byA = A.vx * nx + A.vz * nz > -(B.vx * nx + B.vz * nz), att = byA ? A : B, vic = byA ? B : A;
        if (!vic.ramCool && !att.stun) {
          ram(att, vic, byA ? nx : -nx, byA ? nz : -nz, -rel);
          rams?.push({ x: (A.x + B.x) / 2, z: (A.z + B.z) / 2, by: att, to: vic });
          continue pair;
        }
      }
      const J = -rel * 0.7; A.vx -= nx * J * wa; A.vz -= nz * J * wa; B.vx += nx * J * wb; B.vz += nz * J * wb;
      const k = Math.min(1, -rel / 14); if (k > 0.2) { A.hit = Math.max(A.hit, k); B.hit = Math.max(B.hit, k); }
    }
  }
}
