// Guida arcade a passo fisso. Tutte le prestazioni stanno in car.stats: è lì che agiranno gli upgrade.
import { DS, RAMP_H } from './track.js';
export const STEP = 1 / 60;
export const BASE = { top: 46, accel: 15, brake: 27, grip: 8, turn: 1.9, nitro: 11 };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const GRAVITY = 14;            // quanto pesa la pendenza
export const ICE = { grip: 0.2, brake: 0.45, yaw: 0.8 };
// derapata: parte frenando in curva, si tiene col gas o col nitro, finisce raddrizzando; se è durata dà uno sprint
export const DRIFT = { arm: 0.18, grace: 0.45, tight: 0.78, wide: 0.28, counter: 0.08, keep: 0.85, lv1: 0.9, lv2: 1.9, kick: [0, 4, 6], boost: [0, 0.8, 1.5], push: [0, 14, 18], extra: [0, 8, 11] };
export const driftLevel = t => t >= DRIFT.lv2 ? 2 : t >= DRIFT.lv1 ? 1 : 0;
export const yawMax = (T, v) => T / (1 + v / 70);

export function makeCar(track, s, d, stats, name) {
  const p = track.point(s, d);
  return { name, x: p.x, z: p.z, h: p.h, px: p.x, pz: p.z, ph: p.h, vx: 0, vz: 0, v: 0, steer: 0, stats, mass: 1,
    i: Math.round(s / DS), s, d, nitro: 0.6, boosting: false, drifting: false, drift: 0, driftT: 0, dyaw: 0, arm: 0, loose: 0, sprint: 0, sprintLv: 0, fired: 0, air: 0, vy: 0, flying: false, br: 0, mud: false, spin: 0, off: false, hit: 0, stun: 0, ramCool: 0, finish: 0, input: { steer: 0, gas: 0, brake: 0, nitro: 0 } };
}

export function stepCar(c, track, dt) {
  const st = c.stats, inp = c.input;
  c.px = c.x; c.pz = c.z; c.ph = c.h; c.hit = Math.max(0, c.hit - dt * 4); c.stun = Math.max(0, c.stun - dt); c.ramCool = Math.max(0, c.ramCool - dt);
  // lo sterzo sale in fretta e torna ancora più in fretta
  const fly = c.flying;                                          // in volo: niente sterzo, gas o freno che tengano
  const want = inp.steer, rate = (want === 0 || Math.sign(want) !== Math.sign(c.steer)) ? 11 : 6;
  c.steer += clamp(want - c.steer, -rate * dt, rate * dt);
  let fx = Math.sin(c.h), fz = Math.cos(c.h);
  let fwd = c.vx * fx + c.vz * fz;
  const speed = Math.abs(fwd);
  stepDrift(c, speed, dt);
  const dir = fwd < -0.5 ? -1 : 1;
  const icy = track.ice[c.i] === 1;
  c.icy = icy;
  const bank = Math.abs(track.bank[c.i]);
  // in derapata la freccia dosa la curva: premuta stringe, lasciata allarga, opposta raddrizza
  let turn = c.steer;
  if (c.drifting) {
    const to = inp.steer === c.drift ? DRIFT.tight : inp.steer ? DRIFT.counter : DRIFT.wide;
    c.dyaw += (c.drift * to - c.dyaw) * Math.min(1, 7 * dt); turn = c.dyaw;
  }
  const yaw = yawMax(st.turn, speed) * turn * clamp(speed / 9, 0, 1) * (c.stun > 0 ? 0.5 : 1) * (icy ? ICE.yaw : 1) * dir * (fly ? 0.15 : 1) * (1 + bank * 1.3);
  c.h -= yaw * dt;
  fx = Math.sin(c.h); fz = Math.cos(c.h);
  const rx = -fz, rz = fx;
  fwd = c.vx * fx + c.vz * fz;
  let lat = c.vx * rx + c.vz * rz;
  c.off = !c.br && Math.abs(c.d) > track.halfAt(c.i) + 0.4;
  const ford = !c.br && track.ford[c.i] === 1 && c.air < 0.3;
  c.ford = ford;
  c.spin = Math.max(0, c.spin - dt); const bite = c.spin > 0 ? 0.3 : 1;     // ruote che pattinano in partenza
  c.boosting = !!inp.nitro && c.nitro > 0.02 && fwd > 3;
  let top = st.top * (c.off ? 0.66 : 1) * (c.mud ? 0.6 : 1) * (ford ? 0.8 : 1);
  if (c.sprint > 0) { c.sprint -= dt; top += DRIFT.extra[c.sprintLv]; fwd += DRIFT.push[c.sprintLv] * dt; }
  if (c.fired) fwd += DRIFT.kick[c.fired];
  if (c.boosting) { top += st.nitro; c.nitro = Math.max(0, c.nitro - dt / (st.nitroTime || 2.6)); fwd += st.nitro * dt; }
  else c.nitro = Math.min(1, c.nitro + dt * (c.drifting ? 0.16 : 0.018));
  if (fly) { /* la velocità resta quella */ }
  else if (c.drifting) { fwd -= (inp.brake ? 4 : 1) * dt; if (fwd < top) fwd += st.accel * (1.08 - (fwd / top) ** 2) * dt; }
  else if (inp.brake) {
    if (fwd > 0.5) fwd = Math.max(0, fwd - st.brake * (icy ? ICE.brake : 1) * dt);
    else fwd = Math.max(-11, fwd - 9 * dt);                  // da fermo: retromarcia
  } else if (inp.gas) {
    if (fwd < -0.5) fwd += st.brake * dt;
    else if (fwd < top) fwd += st.accel * bite * (1.08 - (fwd / top) ** 2) * dt;
  } else fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), 3.5 * dt);
  // in salita si arranca, in discesa si prende velocità
  const tilt = track.slope[c.i] * Math.cos(c.h - track.heading(c));
  if (!inp.brake || Math.abs(fwd) > 0.5) fwd -= GRAVITY * tilt * dt;
  if (tilt < 0) top *= 1 - tilt * 0.7;
  if (fwd > top) fwd -= Math.min(fwd - top, (c.off ? 24 : 9) * dt);
  fwd -= fwd * Math.abs(c.steer) * 0.05 * dt;
  const before = lat;
  lat *= Math.exp(-(fly ? 0.1 : c.stun > 0 ? 1.6 : c.drifting ? 2.8 : st.grip * (icy ? ICE.grip : 1) * (c.mud ? 0.6 : 1)) * dt);    // speronata: per un attimo scivola
  // in derapata la velocità persa di traverso torna quasi tutta in avanti, se no derapare non conviene
  if (c.drifting && fwd > 0) { const lost = before * before - lat * lat; fwd += (Math.sqrt(fwd * fwd + Math.max(0, lost)) - fwd) * DRIFT.keep; }
  c.vx = fx * fwd + rx * lat; c.vz = fz * fwd + rz * lat;
  c.x += c.vx * dt; c.z += c.vz * dt;
  const from = c.s;
  confine(c, track);
  c.v = c.vx * fx + c.vz * fz;
  if (c.flying) { c.vy -= 22 * dt; c.air += c.vy * dt; if (c.air <= 0) { c.air = 0; c.flying = false; c.hit = Math.max(c.hit, 0.3); } }
  else if (c.v > 14 && track.lips.some(l => from <= l && c.s > l)) { c.flying = true; c.air = RAMP_H; c.vy = Math.min(9, c.v * 0.14); c.drift = 0; c.driftT = 0; }
  else c.air = track.rampAt(c.s);
  c.mud = false;                                                 // lo rimette la gara finché si è nel fango
}

function stepDrift(c, speed, dt) {
  const inp = c.input, want = inp.steer;
  c.fired = 0;                                                          // diverso da 0 solo nel passo in cui parte lo sprint
  if (!c.drift) {
    c.arm = inp.brake && inp.gas && want && speed > 18 && Math.abs(c.steer) > 0.45 && c.stun <= 0 ? c.arm + dt : 0;
    if (c.arm >= DRIFT.arm) { c.drift = Math.sign(want); c.driftT = 0; c.dyaw = c.drift * 0.95; c.loose = 0; c.arm = 0; }
  } else if (!inp.gas || speed < 14 || c.stun > 0 || c.hit > 0.35) {    // gas mollato, muro o speronata: niente premio
    c.drift = 0; c.driftT = 0;
  } else {
    // freccia lasciata: c'è un attimo per riprenderla; freccia opposta: si raddrizza il doppio più in fretta
    c.loose = want === c.drift ? 0 : c.loose + dt * (want ? 2 : 1);
    if (c.loose > DRIFT.grace) {
      const lv = driftLevel(c.driftT);
      if (lv) { c.sprintLv = lv; c.sprint = DRIFT.boost[lv]; c.fired = lv; }
      c.drift = 0; c.driftT = 0;
    } else c.driftT += dt;
  }
  c.drifting = c.drift !== 0;
}

// rocce e riva: si rimbalza poco e si striscia, senza incastrarsi
export function confine(c, track) {
  const l = track.locate(c.x, c.z, c.i);
  let i = l.i, s = l.s, d = l.d, a = track.h[i], lim = track.limit(i, Math.sign(d) || 1), br = 0;
  if (track.branches.length) {
    // nei bivi vale la strada in cui si è "più dentro"
    let best = Math.abs((c.x - track.x[i]) * Math.sin(a) + (c.z - track.z[i]) * Math.cos(a)) > 6 ? Infinity : Math.abs(d) - lim;
    track.branches.forEach((B, k) => {
      const m = B.locate(c.x, c.z);
      if (!m || Math.abs(m.d) - B.half >= best || (c.br !== k + 1 && Math.abs(c.s - m.s) > 45)) return;
      best = Math.abs(m.d) - B.half; br = k + 1; s = m.s; d = m.d; i = Math.round(s / DS); a = B.h; lim = B.half;
    });
  }
  c.br = br; c.i = i; c.s = s; c.d = d;
  const side = Math.sign(d) || 1, over = Math.abs(d) - lim;
  const nx = -Math.cos(a) * side, nz = Math.sin(a) * side;   // normale verso l'esterno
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
    if (Math.abs(A.x - B.x) > 6 || Math.abs(A.z - B.z) > 6 || Math.abs(A.air - B.air) > 1.4) continue;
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
