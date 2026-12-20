/* Troll — il motore del gioco, senza schermo.
 *
 * Carica levels.js e script.js dentro un contesto finto (nessun browser) e
 * prova un quadro con un risolutore: cerca una sequenza di comandi che porta
 * il quadrato da A a B con la fisica vera del gioco, non una copia.
 * Strumento di lavoro, non fa parte del sito.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function stub() {
  const style = {};
  const fn = function () {};
  return new Proxy(fn, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => 0;
      if (k === 'style') return style;
      return stub();
    },
    set() { return true; },
    apply() { return stub(); },
  });
}

async function load(levelsFile) {
  const dir = path.join(__dirname, '..');
  const lv = fs.readFileSync(levelsFile || path.join(dir, 'levels.js'), 'utf8');
  const sc = fs.readFileSync(path.join(dir, 'script.js'), 'utf8');
  const clock = { now: 0 };
  const win = {
    innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
    addEventListener() {}, removeEventListener() {},
  };
  const sandbox = {
    window: win,
    document: stub(),
    navigator: { maxTouchPoints: 0 },
    localStorage: { getItem() { return null; }, setItem() {} },
    performance: { now: () => clock.now },
    requestAnimationFrame() {},
    setTimeout() {},
    console,
  };
  vm.createContext(sandbox);
  vm.runInContext(lv + '\n' + sc, sandbox, { filename: 'troll' });
  await new Promise(r => setImmediate(r));
  const api = vm.runInContext(`({ state, held, LEVELS, stepPhysics, updateWorld, startLevel,
    STEP, BUFFER, TILE, COLS, ROWS, PSIZE, RUN, TIMED, VW, VH, draw, drawStatic, resetAttempt, PALETTES })`, sandbox);
  api.clock = clock;
  return api;
}

const HOLD = 3;   // ogni comando dura almeno 3 fotogrammi (50 ms): nessun quadro chiede riflessi da macchina
const ACTIONS = [];
for (const d of [0, 1, -1]) for (const j of [0, 1]) ACTIONS.push([d, j]);

function snap(api) {
  const s = api.state, p = s.player;
  return {
    p: Object.assign({}, p),
    grid: s.baseHasCrumble ? s.grid.map(r => r.slice()) : null,
    crumbling: s.crumbling.map(k => Object.assign({}, k)),
    inverted: s.inverted,
    flips: s.flips.slice(), holdDir: s.holdDir, turnT: s.turnT,
    portals: s.portals.map(x => x.side),
    fleeStep: s.fleeStep, goal: Object.assign({}, s.goal),
    clk: s.clock, gs: s.gs, flipIn: s.flipIn,
    ambush: Object.assign({}, s.ambush),
    phase: s.phase, jump: api.held.jump, now: api.clock.now,
  };
}
function restore(api, z) {
  const s = api.state;
  s.player = Object.assign({}, z.p);
  if (z.grid) s.grid = z.grid.map(r => r.slice());
  s.crumbling = z.crumbling.map(k => Object.assign({}, k));
  s.inverted = z.inverted;
  s.flips = z.flips.slice(); s.holdDir = z.holdDir; s.turnT = z.turnT;
  s.portals.forEach((p, i) => { p.side = z.portals[i]; });
  s.fleeStep = z.fleeStep; s.goal = Object.assign({}, z.goal);
  s.goalSlide = null;
  s.clock = z.clk; s.gs = z.gs; s.flipIn = z.flipIn;
  s.ambush = Object.assign({}, z.ambush);
  s.phase = z.phase;
  api.held.jump = !!z.jump;
  api.clock.now = z.now;
}
function tick(api, a) {
  const s = api.state, h = api.held;
  h.left = a[0] < 0; h.right = a[0] > 0;
  const jump = !!a[1];
  if (jump && !h.jump) s.player.buffer = api.BUFFER;
  h.jump = jump;
  for (let i = 0; i < 4; i++) api.stepPhysics(api.STEP);
  api.clock.now += 1000 / 60;
  api.updateWorld(api.clock.now, 1 / 60);
}

function key(api, hasClock, hasAmbush) {
  const s = api.state, p = s.player;
  let k = Math.round(p.x) + ',' + Math.round(p.y) + ',' + Math.round(p.vy / 40) + ',' +
    (p.onGround ? 1 : 0) + (p.coyote > 0 ? 1 : 0) + (api.held.jump ? 1 : 0) + (p.bouncing ? 1 : 0) +
    (p.buffer > 0 ? 1 : 0) + (s.inverted ? 1 : 0) + s.fleeStep + (s.gs > 0 ? 1 : 0) + (s.flipIn ? 1 : 0);
  if (s.flips.length || s.holdDir || s.turnT > 0) {
    k += 'f' + s.flips.length + 'h' + s.holdDir + 'r' + (s.turnT > 0 ? 1 : 0);
  }
  if (s.crumbling.length || s.baseHasCrumble) {
    k += 'c' + s.crumbling.map(c => c.idx).join('.');
    let n = 0;
    for (const row of s.grid) for (const ch of row) if (ch === 'c') n++;
    k += '/' + n;
  }
  if (hasClock) k += 't' + (Math.round(s.clock * 60) % 90);
  if (hasAmbush) {
    for (const i in s.ambush) k += 'u' + i + Math.min(8, Math.round((s.clock - s.ambush[i]) * 60));
  }
  return k;
}

// Cerca una soluzione. Restituisce { ok, frames, expanded, actions }.
function solve(api, n, opts) {
  opts = opts || {};
  const maxExp = opts.maxExpand || 250000;
  api.startLevel(n);
  api.held.left = api.held.right = api.held.jump = false;
  api.clock.now = 0;
  const s = api.state;
  const flat = s.baseGrid.map(r => r.join('')).join('');
  const hasClock = /[tTpP]/.test(flat), hasAmbush = /u/.test(flat);
  s.baseHasCrumble = /c/.test(flat);

  // coda a priorità: heap binario
  const heap = [];
  const push = (f, node) => {
    heap.push([f, node]);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        let l = 2 * i + 1, r = l + 1, m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const h = () => {
    const p = s.player;
    const gx = s.goal.col * api.TILE + 8, gy = s.goal.row * api.TILE + 8;
    return (Math.abs(p.x + 6 - gx) + 0.6 * Math.abs(p.y + 6 - gy)) / 2.2;
  };

  const seen = new Set();
  seen.add(key(api, hasClock, hasAmbush));
  push(h() * 2, { z: snap(api), g: 0, parent: null, a: null });
  let expanded = 0;
  while (heap.length && expanded < maxExp) {
    const [, node] = pop();
    expanded++;
    for (let ai = 0; ai < ACTIONS.length; ai++) {
      restore(api, node.z);
      for (let hh = 0; hh < HOLD && s.phase === 'play'; hh++) tick(api, ACTIONS[ai]);
      if (s.phase === 'dead') continue;
      if (s.phase === 'won') {
        const out = [ACTIONS[ai]];
        for (let q = node; q && q.a; q = q.parent) out.push(q.a);
        out.reverse();
        return { ok: true, frames: out.length * HOLD, expanded, actions: out };
      }
      const k = key(api, hasClock, hasAmbush);
      if (seen.has(k)) continue;
      seen.add(k);
      const g = node.g + 1;
      push(g + 2 * h(), { z: snap(api), g, parent: node, a: ACTIONS[ai] });
    }
  }
  return { ok: false, expanded };
}

module.exports = { load, solve };
