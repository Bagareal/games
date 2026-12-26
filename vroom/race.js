// Stato di una gara: griglia, conto alla rovescia, classifica.
import { buildTrack } from './track.js';
import { BASE, STEP, makeCar, stepCar, collide } from './physics.js';
import { makeDriver, drive, rivalStats } from './ai.js';

export function makeRace(level, playerStats = BASE) {
  const track = buildTrack(level), cars = [], drivers = [], rivals = level.rivals;
  const slot = i => ({ s: 26 - Math.floor(i / 2) * 7 - (i % 2) * 2.5, d: i % 2 ? 3 : -3 });
  rivals.forEach((p, i) => {
    const g = slot(i), c = makeCar(track, g.s, g.d, rivalStats(p), p.name);
    c.rival = p; c.mass = p.style === 'bully' ? 1.5 : 1;
    cars.push(c); drivers.push(makeDriver(track, c, p, i + 3));
  });
  const g = slot(rivals.length), player = makeCar(track, g.s, g.d, { ...playerStats }, 'you');
  cars.push(player);
  return { level, track, cars, drivers, player, time: -3.2, over: false, boss: cars.find(c => c.rival?.boss), storm: 0, nextStorm: 7 };
}

export function stepRace(R) {
  R.time += STEP;
  const go = R.time >= 0;
  if (go && R.level.elastic) elastic(R);
  for (const d of R.drivers) if (go) drive(d, R.track, R.cars, R.player, R.time, STEP);
  for (const c of R.cars) {
    if (!go) { c.px = c.x; c.pz = c.z; c.ph = c.h; continue; }
    if (c.finish) { const q = c.input; q.gas = 0; q.nitro = 0; q.brake = c.v > 6 ? 1 : 0; q.steer = Math.max(-1, Math.min(1, -Math.atan2(Math.sin(R.track.h[Math.min(R.track.n - 1, c.i + 6)] - c.h), Math.cos(R.track.h[Math.min(R.track.n - 1, c.i + 6)] - c.h)) * 2 + c.d * -0.08)); if (c.v <= 0.6) { q.brake = 0; c.vx = c.vz = 0; } }
    stepCar(c, R.track, STEP);
    if (!c.finish && c.s >= R.track.finishS) c.finish = R.time;
  }
  R.rams = [];
  if (go) collide(R.cars, R.player, R.rams);
  if (go && R.boss && !R.boss.finish) sandstorm(R);
  // contromano per più di un secondo e mezzo: l'auto viene rimessa nel verso giusto
  const P = R.player, T = R.track, wrong = go && !P.finish && P.v > 4 && Math.cos(P.h - T.h[P.i]) < -0.3;
  R.wrong = wrong ? (R.wrong || 0) + STEP : 0;
  if (R.wrong > 1.5) { const q = T.point(P.s, 0); Object.assign(P, { x: q.x, z: q.z, h: q.h, px: q.x, pz: q.z, ph: q.h, vx: 0, vz: 0, v: 0 }); R.wrong = 0; }
  if (R.player.finish) R.over = true;
}

// elastico: un avversario rimasto avanti perde velocità e ripresa, così un errore si può recuperare
function elastic(R) {
  for (const { car } of R.drivers) {
    car.base ||= { top: car.stats.top, accel: car.stats.accel };
    const m = 1 - Math.min(R.level.elastic, Math.max(0, car.s - R.player.s - 8) * 0.003);
    car.stats.top = car.base.top * m; car.stats.accel = car.base.accel * m;
  }
}

// mossa del boss: ogni tanto scatta e alza una nuvola di sabbia; chi ci finisce dentro rallenta
function sandstorm(R) {
  const B = R.boss, P = R.player;
  if (R.time >= R.nextStorm) { R.storm = 2.6; R.nextStorm = R.time + 11; }
  R.blind = false;
  if (R.storm <= 0) return;
  R.storm -= STEP; B.nitro = Math.max(B.nitro, 0.5); B.input.nitro = 1;
  const gap = B.s - P.s;
  if (gap > 0 && gap < 55) { R.blind = true; const k = 1 - 0.22 * STEP; P.vx *= k; P.vz *= k; }
}

export function ranking(R) {
  return [...R.cars].sort((a, b) => (a.finish && b.finish) ? a.finish - b.finish : a.finish ? -1 : b.finish ? 1 : b.s - a.s);
}
export function estTime(R, c) { return c.finish || R.time + (R.track.finishS - c.s) / 36; }
