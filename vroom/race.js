// Stato di una gara: griglia, conto alla rovescia, classifica.
import { buildTrack } from './track.js';
import { BASE, STEP, makeCar, stepCar, collide } from './physics.js';
import { makeDriver, drive, rivalStats } from './ai.js';
import { makeThings, stepThings, thing } from './things.js';

export function makeRace(level, playerStats = BASE, boost = null) {
  const track = buildTrack(level), cars = [], drivers = [], rivals = level.rivals;
  const slot = i => ({ s: 26 - Math.floor(i / 2) * 7 - (i % 2) * 2.5, d: i % 2 ? 3 : -3 });
  rivals.forEach((p, i) => {
    const g = slot(i), c = makeCar(track, g.s, g.d, rivalStats(p), p.name);
    for (const k in boost) c.stats[k] *= boost[k];
    c.rival = p; c.mass = p.style === 'bully' ? 1.5 : 1;
    cars.push(c); drivers.push(makeDriver(track, c, p, i + 3));
  });
  const g = slot(rivals.length), player = makeCar(track, g.s, g.d, { ...playerStats }, 'you');
  cars.push(player);
  return { level, track, cars, drivers, player, things: makeThings(level, track), time: -(3.2 + Math.random() * 0.9), over: false, boss: cars.find(c => c.rival?.boss), storm: 0, nextStorm: 7 };
}

export function stepRace(R) {
  R.time += STEP;
  const go = R.time >= 0;
  if (go && R.level.elastic) elastic(R);
  startLine(R, go);
  for (const d of R.drivers) if (go) drive(d, R.track, R.cars, R.player, R.time, STEP, R.things);
  for (const c of R.cars) {
    if (!go) { c.px = c.x; c.pz = c.z; c.ph = c.h; continue; }
    if (c.finish) { const q = c.input; q.gas = 0; q.nitro = 0; q.brake = c.v > 6 ? 1 : 0; q.steer = Math.max(-1, Math.min(1, -Math.atan2(Math.sin(ahead(R.track, c) - c.h), Math.cos(ahead(R.track, c) - c.h)) * 2 + c.d * -0.08)); if (c.v <= 0.6) { q.brake = 0; c.vx = c.vz = 0; } }
    stepCar(c, R.track, STEP);
    if (!c.finish && c.s >= R.track.finishS) c.finish = R.time;
  }
  R.rams = [];
  if (go) { collide(R.cars, R.player, R.rams); stepThings(R, STEP); }
  if (go && R.boss && !R.boss.finish) MOVES[R.boss.rival.special](R);
  // contromano per più di un secondo e mezzo: l'auto viene rimessa nel verso giusto
  const P = R.player, T = R.track, wrong = go && !P.finish && P.v > 4 && Math.cos(P.h - T.heading(P)) < -0.3;
  R.wrong = wrong ? (R.wrong || 0) + STEP : 0;
  if (R.wrong > 1.5) { const q = P.br ? T.branches[P.br - 1].at(P.s, 0) : T.point(P.s, 0); Object.assign(P, { x: q.x, z: q.z, h: q.h, px: q.x, pz: q.z, ph: q.h, vx: 0, vz: 0, v: 0 }); R.wrong = 0; }
  if (R.player.finish) R.over = true;
}

const ahead = (T, c) => c.br ? T.heading(c) : T.h[Math.min(T.n - 1, c.i + 6)];

// partenza: gas appena scatta il verde = sprint; premuto prima = le ruote pattinano
export const PERFECT = 0.35;
function startLine(R, go) {
  const P = R.player, gas = !!P.input.gas, press = gas && !R.held;
  R.held = gas;
  if (!go) { if (press) R.early = true; return; }
  if (R.launch !== undefined) return;
  if (R.early) { if (gas) { P.spin = 0.9; R.launch = 'early'; } else if (R.time > PERFECT) R.launch = ''; }
  else if (press && R.time <= PERFECT) { P.sprintLv = 1; P.sprint = 1.2; P.vx += Math.sin(P.h) * 5; P.vz += Math.cos(P.h) * 5; R.launch = 'perfect'; }
  else if (R.time > PERFECT) R.launch = '';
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
  if (R.time >= R.nextStorm) { R.storm = 2.6; R.nextStorm = R.time + 14; }
  R.blind = false;
  if (R.storm <= 0) return;
  R.storm -= STEP; B.nitro = Math.max(B.nitro, 0.5); B.input.nitro = 1;
  const gap = B.s - P.s;
  if (gap > 0 && gap < 55) { R.blind = true; const k = 1 - 0.14 * STEP; P.vx *= k; P.vz *= k; }
}

// lo Yeti: fa franare la neve sulla pista davanti a te, su un lato; chi la prende in pieno si impantana
function avalanche(R) {
  const B = R.boss, P = R.player, T = R.track;
  R.storm = Math.max(0, R.storm - STEP);
  if (R.time >= R.nextStorm && B.s - P.s > -40) {
    R.nextStorm = R.time + 8;
    const s = Math.min(T.finishS - 10, P.s + 75), side = Math.sign(P.d) || 1;
    if (!T.forkAt(s, 20) && !T.tun[Math.round(s / 2)]) { R.storm = 2.4; R.slide = { s, side, t: 0 }; }
  }
  const q = R.slide;
  if (!q) return;
  q.t += STEP;
  if (q.t > 9) { R.slide = null; return; }
  if (q.t < 0.9) return;                                             // sta ancora cadendo: c'è il tempo di spostarsi
  if (!q.hit && Math.abs(P.s - q.s) < 5 && P.d * q.side > -0.6) {
    q.hit = true; P.vx *= 0.45; P.vz *= 0.45; P.stun = 0.6; P.hit = 1;
  }
}

// la Sirena: posti di blocco davanti a te, su un lato della strada
function roadblock(R) {
  const P = R.player, T = R.track;
  R.storm = Math.max(0, R.storm - STEP);
  if (R.time < R.nextStorm || R.boss.s - P.s < -40) return;
  R.nextStorm = R.time + 9; R.storm = 2.4;
  const s = P.s + 120, side = Math.sign(P.d) || 1;
  if (s < T.finishS - 30 && !T.forkAt(s, 20)) R.things.push(thing('block', s, side * (T.half - 3.4)));
}

// la Pantera: scroscio di pioggia che copre la vista e fa scivolare un po'
function rain(R) {
  if (R.time >= R.nextStorm) { R.storm = 4; R.nextStorm = R.time + 11; }
  R.storm = Math.max(0, R.storm - STEP);
  R.rain = R.storm > 0;
}

// Brace: il vulcano erutta e piovono massi infuocati davanti a te
function eruption(R) {
  const P = R.player, T = R.track;
  R.storm = Math.max(0, R.storm - STEP);
  if (R.time < R.nextStorm || R.boss.s - P.s < -60) return;
  R.nextStorm = R.time + 8; R.storm = 2.4;
  const first = Math.sign(P.d) || 1;
  [[95, first], [135, -first], [175, 0]].forEach(([ahead, side], i) => {
    if (P.s + ahead < T.finishS - 20 && !T.forkAt(P.s + ahead, 10)) R.things.push(thing('rock', P.s + ahead, side * T.half * 0.5, { drop: 1.2 + i * 0.25, fire: true }));
  });
}
const MOVES = { sandstorm, avalanche, roadblock, rain, eruption };

export function ranking(R) {
  return [...R.cars].sort((a, b) => (a.finish && b.finish) ? a.finish - b.finish : a.finish ? -1 : b.finish ? 1 : b.s - a.s);
}
export function estTime(R, c) { return c.finish || R.time + (R.track.finishS - c.s) / 36; }
