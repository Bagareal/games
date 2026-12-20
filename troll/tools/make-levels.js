/* Troll — generatore dei quadri dal 6 al 100.
 *
 *   node tools/make-levels.js gen [da] [a]   genera e prova i quadri (salva in tools/generated/)
 *   node tools/make-levels.js build          scrive levels.js dai quadri a mano + quelli generati
 *
 * Ogni quadro nasce da un seme: un percorso di piattaforme da A a B, poi i
 * trucchi del suo mondo messi sopra. Il quadro entra solo se tools/sim.js,
 * giocando con la fisica vera del gioco, riesce ad arrivare in B. Strumento
 * di lavoro, non fa parte del sito.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, solve } = require('./sim');

const COLS = 40, ROWS = 22;
const GEN_DIR = path.join(__dirname, 'generated');

// ---------- caso con seme ----------
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ri = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (R, arr) => arr[Math.floor(R() * arr.length)];
const chance = (R, p) => R() < p;
function shuffle(R, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- griglia ----------
function newGrid() { return Array.from({ length: ROWS }, () => Array(COLS).fill('.')); }
function put(g, c, r, ch) { if (c >= 0 && c < COLS && r >= 0 && r < ROWS) g[r][c] = ch; }
function at(g, c, r) { return (c >= 0 && c < COLS && r >= 0 && r < ROWS) ? g[r][c] : '#'; }

// ---------- il percorso: piattaforme da sinistra a destra ----------
// { c0, c1, S, kind }  S = riga della superficie; 'ground' pieno fino in fondo, 'slab' sospeso
const STYLES = ['ground', 'islands', 'climb', 'descent', 'valley', 'ground', 'islands'];

function makeTrack(R, style, d, maxC) {
  const plats = [];
  let c = 0;
  let S;
  const gapMax = d > 0.55 ? 4 : 3;
  const widthMin = d > 0.6 ? 2 : 3;
  const kindFor = i => (style === 'ground' || i === 0) ? 'ground'
    : (style === 'islands' || style === 'climb' || style === 'descent' || style === 'valley') ? 'slab' : 'ground';
  if (style === 'climb') S = ri(R, 17, 19);
  else if (style === 'descent') S = ri(R, 6, 9);
  else if (style === 'valley') S = ri(R, 8, 11);
  else S = ri(R, 12, 18);
  let w = ri(R, 3, 5);
  plats.push({ c0: 0, c1: w - 1, S, kind: 'ground' });
  c = w;
  let down = true;
  for (let guard = 0; guard < 30; guard++) {
    const gap = ri(R, 2, gapMax);
    let dS;
    if (style === 'climb') dS = -ri(R, 1, 2);
    else if (style === 'descent') dS = ri(R, 1, 4);
    else if (style === 'valley') { dS = down ? ri(R, 1, 3) : -ri(R, 1, 2); if (S > 16) down = false; }
    else dS = pick(R, [-2, -1, -1, 0, 0, 1, 1, 2, 3]);
    if (dS < 0 && gap > 3) dS = 0;
    let nS = S + dS;
    const lo = style === 'ground' ? 9 : 5, hi = style === 'ground' ? 19 : 19;
    if (nS < lo) nS = S + Math.abs(dS) % 3;
    if (nS > hi) nS = S - 1;
    const wd = ri(R, widthMin, style === 'ground' ? 7 : 4);
    if (c + gap + wd > 36) break;
    const p = { c0: c + gap, c1: c + gap + wd - 1, S: nS, kind: kindFor(plats.length) };
    plats.push(p);
    S = nS; c = p.c1 + 1;
    if (c >= (maxC || 30)) break;
  }
  // arrivo: ultima piattaforma, larga almeno 3, che arriva al bordo destro libero
  const last = plats[plats.length - 1];
  if (last.c1 - last.c0 < 2) last.c1 = Math.min(38, last.c0 + 2);
  if (plats.length < 3) return null;
  return plats;
}

// sposta di k colonne tutte le piattaforme dopo la i (e di dS righe); falso se non ci stanno
function shiftAfter(plats, i, k, dS) {
  if (plats[plats.length - 1].c1 + k > 38) return false;
  for (let j = i + 1; j < plats.length; j++) {
    const nS = plats[j].S + dS;
    if (nS < 6 || nS > 19) return false;
  }
  for (let j = i + 1; j < plats.length; j++) {
    plats[j].c0 += k; plats[j].c1 += k; plats[j].S += dS;
  }
  return true;
}
function widen(plats, i, k) {
  if (plats[plats.length - 1].c1 + k > 38) return false;
  plats[i].c1 += k;
  for (let j = i + 1; j < plats.length; j++) { plats[j].c0 += k; plats[j].c1 += k; }
  return true;
}

// ---------- che trucchi ha un quadro ----------
const MECH = ['w', 'belt', 't', 'p', 'a', 'u'];
const BASIC = ['x', 'm', 'g', 'c'];

function pickFeatures(n, R) {
  const world = Math.floor((n - 1) / 10), j = (n - 1) % 10;
  const f = { mech: [], basic: [], s: false, flee: 0, extra: 0 };
  const mechOfWorld = { 1: ['w'], 2: ['belt'], 3: ['t'], 4: ['p'], 5: ['a'], 6: ['u'] };
  if (world === 0) {
    f.basic = shuffle(R, BASIC).slice(0, Math.min(4, 1 + Math.floor((j - 5) * 0.8) + 1));
    f.basic = ['x'].concat(shuffle(R, ['m', 'g', 'c']).slice(0, Math.max(0, Math.floor((j - 5) / 1.6))));
    if (j >= 8) f.s = chance(R, 0.7);
    if (j === 9) f.flee = 1;
    f.extra = j;
  } else if (world <= 6) {
    f.mech = mechOfWorld[world].slice();
    const nb = Math.min(4, Math.floor(j / 2.2));
    f.basic = ['x'].concat(shuffle(R, ['m', 'g', 'c']).slice(0, Math.max(0, nb - (j < 2 ? 1 : 0)))).slice(0, 1 + nb);
    if (j === 0) f.basic = chance(R, 0.5) ? ['x'] : [];
    if (j >= 6) f.s = chance(R, 0.35);
    if (j >= 7) f.flee = chance(R, 0.5) ? 1 : 0;
    if (j >= 5 && world > 1) f.mech.push(pick(R, mechOfWorld[ri(R, 1, world - 1)]));
    f.extra = j + 3 * world;
  } else if (world === 7) {
    f.mech = shuffle(R, MECH).slice(0, 2 + (j >= 6 ? 1 : 0));
    f.basic = shuffle(R, BASIC).slice(0, 2 + Math.floor(j / 4));
    f.s = j >= 3 && chance(R, 0.6);
    f.flee = j >= 6 ? 1 : 0;
    f.extra = 5 + j;
  } else if (world === 8) {
    f.mech = shuffle(R, MECH).slice(0, 3 + (j >= 7 ? 1 : 0));
    f.basic = shuffle(R, BASIC).slice(0, 3);
    f.s = chance(R, 0.65);
    f.flee = j >= 3 ? ri(R, 1, 2) : 1;
    f.extra = 8 + j;
  } else {
    f.mech = shuffle(R, MECH).slice(0, n === 100 ? 6 : 4);
    f.basic = BASIC.slice();
    f.s = true;
    f.flee = n === 100 ? 3 : ri(R, 1, 3);
    f.extra = 12 + j;
  }
  // la fascia della gravità vuole un corridoio largo: con lei i trucchi sono al massimo tre
  if (f.mech.indexOf('a') !== -1 && f.mech.length > 3 && n !== 100) {
    f.mech = ['a'].concat(f.mech.filter(m => m !== 'a').slice(0, 2));
  }
  if (n === 100) f.mech = ['a', 't', 'u', 'belt', 'w'];
  return f;
}

// ---------- il quadro ----------
function build(n, attempt) {
  const R = rng(n * 7919 + attempt * 104729 + 12345);
  const world = Math.floor((n - 1) / 10);
  const d = (n - 1) / 99;
  const f = pickFeatures(n, R);
  let style = pick(R, STYLES);
  if (f.mech.indexOf('a') !== -1 && world <= 6) style = pick(R, ['ground', 'ground', 'islands']);
  const need = (f.mech.indexOf('a') !== -1 ? 14 : 0) + (f.mech.indexOf('p') !== -1 ? 7 : 0) + (f.mech.indexOf('w') !== -1 ? 5 : 0);
  const plats = makeTrack(R, style, d, Math.max(18, Math.min(30, 31 - need)));
  if (!plats) return null;

  const g = newGrid();
  const notes = { style, features: f };
  let fleeTo = null;

  // --- trucchi che cambiano la forma del percorso ---
  const deco = [];   // cose da scrivere nella griglia dopo aver disegnato le piattaforme
  const used = new Set();   // piattaforme già usate da un trucco
  const flipUsed = new Set(), trampUsed = new Set();
  // t, u e nastri possono dividere una piattaforma con altri trucchi, tranne il corridoio della gravità
  const anyPlat = (lo, noTramp) => {
    const idx = [];
    for (let i = lo; i < plats.length; i++) if (!flipUsed.has(i) && !(noTramp && trampUsed.has(i))) idx.push(i);
    return idx;
  };
  const free = (lo) => {
    const idx = [];
    for (let i = lo; i < plats.length - 1; i++) if (!used.has(i)) idx.push(i);
    return idx;
  };

  const reps = [];
  f.mech.forEach(m => {
    let k = 1 + Math.floor(n / ((m === 'a' || m === 'p') ? 60 : 38));
    if (world <= 6 && (n - 1) % 10 < 3) k = 1;
    for (let q = 0; q < k; q++) reps.push(m);
  });
  // i trucchi che chiedono più spazio vanno per primi: a, poi p, poi gli altri
  reps.sort((x, y) => 'apw'.indexOf(y) - 'apw'.indexOf(x) > 0 ? 1 : -1);
  reps.sort((x, y) => { const o = { a: 0, p: 1, w: 2 }; return (o[x] == null ? 9 : o[x]) - (o[y] == null ? 9 : o[y]); });
  for (const m of reps) {
    if (m === 'w') {
      const cand = free(1).concat(free(0).slice(0, 1));
      if (!cand.length) continue;
      const i = pick(R, cand);
      const up = chance(R, 0.6);
      if (up) {
        const rise = ri(R, 3, 5);
        if (plats[i].c1 - plats[i].c0 < 2) { if (!widen(plats, i, 2)) continue; }
        if (!shiftAfter(plats, i, 0, -rise)) continue;
        // il ripiano più alto sta attaccato al trampolino: gap 0-2
        const gapNow = plats[i + 1].c0 - plats[i].c1 - 1;
        const wantGap = ri(R, 0, 2);
        if (gapNow !== wantGap) { if (!shiftAfter(plats, i, wantGap - gapNow, 0)) continue; }
        deco.push({ t: 'tramp', i }); trampUsed.add(i);
      } else {
        const gapNow = plats[i + 1].c0 - plats[i].c1 - 1;
        const want = ri(R, 5, 7);
        if (!shiftAfter(plats, i, want - gapNow, 0)) continue;
        plats[i + 1].S = plats[i].S;
        if (plats[i].c1 - plats[i].c0 < 2) { if (!widen(plats, i, 2)) continue; }
        deco.push({ t: 'tramp', i }); trampUsed.add(i);
      }
      used.add(i);
    } else if (m === 'p') {
      const cand = free(0);
      if (!cand.length) continue;
      const i = pick(R, cand);
      const gapNow = plats[i + 1].c0 - plats[i].c1 - 1;
      const want = ri(R, 4, 8);
      if (!shiftAfter(plats, i, want - gapNow, 0)) continue;
      const dS = plats[i].S - plats[i + 1].S;
      if (Math.abs(dS) > 1) plats[i + 1].S = plats[i].S;   // un ponte non regge dislivelli
      deco.push({ t: 'blink', i });
      used.add(i);
    } else if (m === 'a') {
      const cand = free(1);
      if (!cand.length) continue;
      const i = pick(R, cand);
      const w = plats[i].c1 - plats[i].c0 + 1;
      const need = ri(R, 13, 16);
      if (w < need && !widen(plats, i, need - w)) continue;
      if (plats[i].S < 8) continue;
      deco.push({ t: 'flip', i });
      used.add(i); flipUsed.add(i);
    } else if (m === 'belt') {
      const cand = anyPlat(0, true).filter(i => plats[i].c1 - plats[i].c0 >= 3);
      const pool = cand.length ? cand : anyPlat(0, true);
      if (!pool.length) continue;
      const i = pick(R, pool);
      deco.push({ t: 'belt', i, dir: chance(R, 0.5) ? '>' : '<' });
    } else if (m === 't') {
      const pool = anyPlat(1).filter(i => plats[i].c1 - plats[i].c0 >= 4);
      const use = pool.length ? pool : anyPlat(1).filter(i => plats[i].c1 - plats[i].c0 >= 3);
      if (!use.length) continue;
      deco.push({ t: 'timed', i: pick(R, use) });
    } else if (m === 'u') {
      const pool = anyPlat(1);
      if (!pool.length) continue;
      const picks = shuffle(R, pool).slice(0, Math.min(pool.length, 2));
      picks.forEach(i => deco.push({ t: 'ambush', i }));
    }
  }

  // --- disegno delle piattaforme ---
  plats.forEach(p => {
    for (let c = p.c0; c <= p.c1; c++) {
      if (p.kind === 'ground') for (let r = p.S; r < ROWS; r++) put(g, c, r, '#');
      else { put(g, c, p.S, '#'); put(g, c, p.S + 1, '#'); }
    }
  });
  // il vuoto fra le piattaforme ground si vede come un fossato; a volte con le spine dentro
  const spikePits = chance(R, 0.3);

  // --- scrittura dei trucchi che stanno nella griglia ---
  for (const dd of deco) {
    const p = plats[dd.i];
    const w = p.c1 - p.c0 + 1;
    if (dd.t === 'tramp') {
      for (let c = Math.max(p.c0, p.c1 - 1); c <= p.c1; c++) put(g, c, p.S, 'w');
    } else if (dd.t === 'blink') {
      const nx = plats[dd.i + 1];
      const gs = p.c1 + 1, ge = nx.c0 - 1;
      let c = gs;
      let ph = chance(R, 0.5) ? 'p' : 'P';
      const bw = ri(R, 1, 2);
      const row = p.S;
      while (c <= ge) {
        for (let k = 0; k < bw && c <= ge; k++, c++) put(g, c, row, ph);
        ph = ph === 'p' ? 'P' : 'p';
      }
    } else if (dd.t === 'flip') {
      const a1 = p.c0 + 3, a2 = p.c1 - 3;
      const Rc = p.S - 5;
      for (let c = a1 - 1; c <= a2 + 1; c++) { put(g, c, Rc, '#'); put(g, c, Rc - 1, '#'); }
      for (let r = p.S - 4; r <= p.S - 1; r++) { put(g, a1, r, 'a'); put(g, a2, r, 'a'); }
      // pavimento coperto di spine fra le due fasce: si cammina sul soffitto
      for (let c = a1 + 2; c <= a2 - 1; c++) put(g, c, p.S - 1, '^');
      // sul soffitto: buchi e spine nascoste
      const mid = [];
      for (let c = a1 + 3; c <= a2 - 3; c++) mid.push(c);
      shuffle(R, mid).slice(0, ri(R, 1, 2 + (f.extra > 6 ? 1 : 0))).forEach(c => {
        if (chance(R, 0.5)) { put(g, c, Rc, '.'); put(g, c, Rc - 1, '.'); }
        else put(g, c, p.S - 4, 'x');
      });
    } else if (dd.t === 'belt') {
      const c0 = p.c0 + (w > 4 ? 1 : 0), c1 = p.c1 - (w > 4 ? 1 : 0);
      for (let c = c0; c <= c1; c++) put(g, c, p.S, dd.dir);
    } else if (dd.t === 'timed') {
      const len = Math.min(w - 2, ri(R, 2, 4 + (f.extra > 5 ? 1 : 0)));
      let c = p.c0 + 1 + ri(R, 0, Math.max(0, w - 2 - len));
      let ch = chance(R, 0.5) ? 't' : 'T';
      for (let k = 0; k < len; k++, c++) {
        put(g, c, p.S - 1, ch);
        ch = ch === 't' ? 'T' : 't';
      }
    } else if (dd.t === 'ambush') {
      const k = ri(R, 1, w > 4 ? 2 : 1);
      const lo = w >= 5 ? 2 : 1;
      const cols = shuffle(R, Array.from({ length: Math.max(1, w - 1 - lo) }, (_, q) => p.c0 + lo + q)).slice(0, k);
      cols.forEach(c => put(g, c, p.S - 1, 'u'));
    }
  }

  // --- trucchi di base ---
  const B = f.basic;
  const nb = 1 + Math.floor(f.extra / 2.2);
  const inner = [];
  for (let i = 1; i < plats.length; i++) inner.push(i);
  if (B.indexOf('x') !== -1) {
    shuffle(R, inner).slice(0, Math.min(inner.length, nb + 1)).forEach(i => {
      const p = plats[i];
      const w = p.c1 - p.c0 + 1;
      const times = 1 + (n > 45 && chance(R, 0.5) ? 1 : 0) + (n > 80 && chance(R, 0.5) ? 1 : 0);
      for (let q = 0; q < times; q++) {
        const c = p.c0 + pick(R, [0, 1, Math.floor(w / 2), w - 2, w - 1].filter(z => z >= 0 && z < w));
        if (at(g, c, p.S - 1) === '.' && (i < plats.length - 1 || c < p.c1 - 1)) put(g, c, p.S - 1, 'x');
      }
    });
  }
  if (B.indexOf('m') !== -1) {
    shuffle(R, inner.slice(0, -1)).slice(0, nb).forEach(i => {
      const p = plats[i], nx = plats[i + 1];
      const gs = p.c1 + 1, ge = nx.c0 - 1;
      if (ge < gs) return;
      const c = ri(R, gs, ge);
      const r = Math.min(p.S, nx.S) - 3;
      if (at(g, c, r) === '.') put(g, c, r, 'm');
    });
  }
  if (B.indexOf('g') !== -1) {
    shuffle(R, inner).slice(0, Math.max(1, Math.floor(nb / 2))).forEach(i => {
      const p = plats[i];
      const w = p.c1 - p.c0 + 1;
      if (p.kind !== 'ground' || w < 6) return;
      const c = p.c0 + ri(R, 2, w - 3);
      for (let r = p.S; r < ROWS; r++) if (at(g, c, r) === '#') put(g, c, r, 'g');
    });
  }
  if (B.indexOf('c') !== -1) {
    shuffle(R, inner).slice(0, Math.max(1, Math.floor(nb / 2))).forEach(i => {
      const p = plats[i];
      if (p.kind !== 'slab') return;
      for (let c = p.c0; c <= p.c1; c++) { if (at(g, c, p.S) === '#') put(g, c, p.S, 'c'); put(g, c, p.S + 1, '.'); }
    });
  }

  // --- portali specchio ---
  if (f.s && plats.length >= 4) {
    const i = ri(R, 0, plats.length - 3);
    const j2 = ri(R, i + 2, plats.length - 1);
    const ca = plats[i].c1 - ri(R, 0, 1);
    const cb = plats[j2].c0 + ri(R, 0, 1);
    if (cb - ca >= 6) {
      [ca, cb].forEach(col => {
        for (let r = 0; r < ROWS; r++) if (at(g, col, r) === '.') put(g, col, r, 's');
      });
    }
  }

  // --- fossati con le spine ---
  if (spikePits) {
    for (let i = 0; i < plats.length - 1; i++) {
      if (plats[i].kind !== 'ground' || plats[i + 1].kind !== 'ground') continue;
      for (let c = plats[i].c1 + 1; c < plats[i + 1].c0; c++) {
        if (at(g, c, ROWS - 1) === '.') put(g, c, ROWS - 1, '^');
      }
    }
  }

  // --- partenza e arrivo ---
  const first = plats[0], lastP = plats[plats.length - 1];
  const ax = 1, ay = first.S - 1;
  const bx = Math.min(lastP.c1, 38) - (lastP.c1 - lastP.c0 >= 3 ? 1 : 0), by = lastP.S - 1;
  const clear = (c, r) => {
    for (let q = c - 1; q <= c + 1; q++) {
      const ch = at(g, q, r);
      if ('xu^tTmgs'.indexOf(ch) !== -1) put(g, q, r, '.');
    }
  };
  clear(ax, ay); clear(bx, by);
  put(g, ax, ay, 'A'); put(g, bx, by, 'B');

  // --- l'arrivo che scappa ---
  if (f.flee) {
    const targets = [];
    const pool = shuffle(R, plats.slice(1).map((p, k) => k + 1));
    for (const i of pool) {
      if (targets.length >= f.flee) break;
      const p = plats[i];
      const c = p.c0 + Math.floor((p.c1 - p.c0) / 2);
      if (i === plats.length - 1 && Math.abs(c - bx) < 1) continue;
      if (at(g, c, p.S - 1) !== '.') continue;
      targets.push([c, p.S - 1]);
    }
    // l'ultima fuga va sempre a destra, in un posto che non ha trappole
    if (targets.length) fleeTo = targets;
  }

  // --- specchio orizzontale ---
  let rows = g.map(r => r.slice());
  let mirrored = false;
  if (chance(R, 0.5)) {
    mirrored = true;
    rows = rows.map(r => r.reverse().map(ch => ch === '>' ? '<' : ch === '<' ? '>' : ch));
    if (fleeTo) fleeTo = fleeTo.map(([c, r]) => [COLS - 1 - c, r]);
  }
  const strRows = rows.map(r => r.join('').replace(/\.+$/, ''));
  while (strRows.length && strRows[strRows.length - 1] === '') strRows.pop();
  const lvl = { rows: strRows };
  if (fleeTo) lvl.fleeTo = fleeTo.length === 1 ? fleeTo[0] : fleeTo;
  notes.mirrored = mirrored;
  return { level: lvl, notes };
}

// ogni trucco promesso a un quadro deve esserci davvero scritto sopra
const MECH_CHARS = { w: 'w', belt: '><', t: 'tT', p: 'pP', a: 'a', u: 'u' };
function hasMechs(lvl, mech, allowMissing) {
  const all = lvl.rows.join('');
  const miss = mech.filter(m => !MECH_CHARS[m].split('').some(ch => all.indexOf(ch) !== -1));
  return miss.length <= (allowMissing || 0);
}

// Dopo ogni portale, dalla parte dove si va verso l'arrivo, le 4 colonne
// vicine restano senza spine (a vista, nascoste, a tempo, a sorpresa): appena
// girati i comandi serve un tratto in cui non si muore per un errore di
// orientamento. Le spine sul fondo delle buche restano dove sono. Non usa il
// caso e toglie soltanto: un quadro già risolvibile resta risolvibile.
const SAFE_COLS = 4;
function clearPortalExits(rows, fleeTo) {
  const g = rows.map(r => r.padEnd(COLS, '.').split(''));
  while (g.length < ROWS) g.push('.'.repeat(COLS).split(''));
  const touched = new Set();
  let bx = -1;
  g.forEach(r => r.forEach((ch, c) => { if (ch === 'B') bx = c; }));
  // se l'arrivo scappa, quello che conta è dove finisce l'ultima volta
  if (fleeTo && fleeTo.length) bx = Array.isArray(fleeTo[0]) ? fleeTo[fleeTo.length - 1][0] : fleeTo[0];
  const cols = [];
  for (let c = 0; c < COLS; c++) if (g.some(r => r[c] === 's')) cols.push(c);
  const groups = [];
  cols.forEach(c => {
    const last = groups[groups.length - 1];
    if (last && c === last.c1 + 1) last.c1 = c; else groups.push({ c0: c, c1: c });
  });
  groups.forEach(gp => {
    const toRight = bx < 0 || bx > gp.c1;
    for (let k = 1; k <= SAFE_COLS; k++) {
      const c = toRight ? gp.c1 + k : gp.c0 - k;
      if (c < 0 || c >= COLS) continue;
      for (let r = 0; r < ROWS - 1; r++) if ('^xutT'.indexOf(g[r][c]) !== -1) { g[r][c] = '.'; touched.add(r); }
    }
  });
  // le righe che non cambiano restano com'erano scritte, fino all'ultimo carattere
  return rows.map((orig, r) => touched.has(r) ? g[r].join('').replace(/\.+$/, '') : orig);
}

function hazards(lvl) {
  const w = { x: 1, u: 2, t: 1, T: 1, g: 1, m: 1, c: 0.7, p: 0.7, P: 0.7, w: 1.5, '>': 0.4, '<': 0.4, a: 0.8, s: 0.8, '^': 0.2 };
  let n = 0;
  for (const r of lvl.rows) for (const ch of r) if (w[ch]) n += w[ch];
  return Math.round(n);
}

// ---------- genera ----------
async function gen(from, to) {
  fs.mkdirSync(GEN_DIR, { recursive: true });
  const api = await load(path.join(__dirname, 'probe-levels.js'));
  for (let n = from; n <= to; n++) {
    const file = path.join(GEN_DIR, String(n).padStart(3, '0') + '.json');
    if (fs.existsSync(file)) continue;
    const t0 = Date.now();
    let done = false, tries = 0, fails = { build: 0, hazard: 0, solve: 0 };
    for (let attempt = 0; attempt < 300 && !done; attempt++) {
      const b = build(n, attempt);
      if (!b) { fails.build++; continue; }
      b.level.rows = clearPortalExits(b.level.rows, b.level.fleeTo);
      if (!hasMechs(b.level, b.notes.features.mech, n === 100 ? 1 : 0)) { fails.build++; continue; }
      const hz = hazards(b.level);
      const j0 = (n - 1) % 10;
      const need = Math.floor((2 + n * 0.42) * (j0 < 2 ? 0.45 : j0 < 4 ? 0.7 : 1) * parseFloat(process.env.HZ_FACTOR || "1"));
      if (hz < need) { fails.hazard++; continue; }
      tries++;
      // il quadro da provare entra come LEVELS[n-1]
      api.LEVELS.length = 0;
      for (let q = 0; q < n - 1; q++) api.LEVELS.push({ rows: [] });
      api.LEVELS.push(b.level);
      const r = solve(api, n, { maxExpand: 6000 });
      if (!r.ok) { fails.solve++; continue; }
      const out = { level: b.level, attempt, frames: r.frames, hazards: hz, notes: b.notes, expanded: r.expanded };
      fs.writeFileSync(file, JSON.stringify(out));
      console.log('livello ' + n + ' ok: tentativo ' + attempt + ', ' + (r.frames / 60).toFixed(1) + ' s, ' + hz +
        ' trucchi, stile ' + b.notes.style + ', mech [' + b.notes.features.mech + '] (' + (Date.now() - t0) + ' ms)');
      done = true;
    }
    if (!done) console.log('livello ' + n + ': NIENTE (' + JSON.stringify(fails) + ')');
  }
}

// ---------- scrive levels.js ----------
function rowsToJs(rows) {
  return '[' + rows.map(r => "'" + r + "'").join(', ') + ']';
}
function levelToJs(l, indent) {
  let out = indent + '{\n' + indent + '  rows: [\n';
  const rows = clearPortalExits(l.rows, l.fleeTo);
  for (const r of rows) out += indent + "    '" + r + "',\n";
  out += indent + '  ],\n';
  if (l.fleeTo) out += indent + '  fleeTo: ' + JSON.stringify(l.fleeTo) + ',\n';
  out += indent + '},\n';
  return out;
}
function buildFile() {
  const hand = require('./hand-levels');
  const head = fs.readFileSync(path.join(__dirname, 'levels-head.txt'), 'utf8');
  let out = head + '\nconst LEVELS = [\n';
  out += '  // ===== Mondo 1: si impara a morire =====\n';
  hand.forEach(l => { out += handToJs(l); });
  let missing = [];
  for (let n = 6; n <= 100; n++) {
    if ((n - 1) % 10 === 0) out += '  // ===== Mondo ' + ((n - 1) / 10 + 1) + ': ' + WORLD_NAMES[(n - 1) / 10] + ' =====\n';
    const file = path.join(GEN_DIR, String(n).padStart(3, '0') + '.json');
    if (!fs.existsSync(file)) { missing.push(n); continue; }
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    out += '  // ' + n + '\n' + levelToJs(j.level, '  ');
  }
  out += '];\n';
  if (missing.length) console.log('mancano: ' + missing.join(','));
  fs.writeFileSync(path.join(__dirname, '..', 'levels.js'), out);
  console.log('levels.js scritto');
}
const WORLD_NAMES = ['si impara a morire', 'molle', 'nastri', 'spine a turno', 'ponti che lampeggiano',
  'sottosopra', 'imboscate', 'tutto un po\'', 'senza pietà', 'la fine'];
function handToJs(l) {
  let out = '  {\n    rows: [\n';
  clearPortalExits(l.rows, l.fleeTo).forEach(r => { out += "      '" + r + "',\n"; });
  out += '    ],\n';
  if (l.hints) out += '    hints: ' + JSON.stringify(l.hints).replace(/"([a-z]+)":/g, '$1:').replace(/"/g, "'") + ',\n';
  if (l.fleeTo) out += '    fleeTo: ' + JSON.stringify(l.fleeTo) + ',\n';
  out += '  },\n';
  return out;
}

if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === 'gen') gen(parseInt(process.argv[3] || '6', 10), parseInt(process.argv[4] || '100', 10));
  else if (cmd === 'build') buildFile();
  else console.log('uso: node tools/make-levels.js gen [da] [a] | build');
}
module.exports = { build, hazards, hasMechs, clearPortalExits };
