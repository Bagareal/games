import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { createArena } from './arena.js';
import { FX } from './fx.js';
import { Fighter } from './fighter.js';
import { CHARS } from './chars.js';
import { AI } from './ai.js';
import { Input } from './input.js';
import { sfx, unlock, isMuted, setMuted } from './audio.js';
import { t, setLang, applyDom } from './i18n.js';

const $ = (id) => document.getElementById(id);
const touchDevice = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
const DEBUG = /[?&]debug/.test(location.search);
const ROUNDS_TO_WIN = 2, ROUND_TIME = 60, ARENA_X = 4.3;

const G = {
  state: 'menu', time: 0, hitstop: 0, trauma: 0, slow: 1, fov: 0,
  fighters: [], projectiles: [], pending: [], combo: { n: 0, owner: null, t: 0 },
  wins: [0, 0], round: 1, timer: ROUND_TIME, stateT: 0, threatId: 0,
  charId: 'a', level: 1, sfx,
};

// ---------------------------------------------------------------- renderer
let renderer;
const canvas = $('c');
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !touchDevice, powerPreference: 'high-performance' });
} catch (e) {
  $('scr-err').classList.add('on'); applyDom(); throw e;
}
const PR_MAX = touchDevice ? 1.0 : 1.5;
let pixelRatio = Math.min(devicePixelRatio || 1, PR_MAX);
renderer.setPixelRatio(pixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !touchDevice; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const arena = createArena(renderer, { low: touchDevice });
const scene = arena.scene;
const fx = new FX(scene, touchDevice);
const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 120);
const camPos = new THREE.Vector3(1, 1.4, 6), camLook = new THREE.Vector3(0, 1, 0);
arena.onThunder(() => sfx.thunder());

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));
if (window.visualViewport) visualViewport.addEventListener('resize', resize);
resize();

// ---------------------------------------------------------------- assets
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const models = {}; let loaded = 0;
const loadP = Promise.all(Object.values(CHARS).map((c) => new Promise((res, rej) => {
  loader.load(c.model, (g) => { models[c.id] = g; loaded++; $('loadbar').style.width = (loaded / 2 * 100) + '%'; res(); }, undefined, rej);
})));

// ---------------------------------------------------------------- input / ui
const input = new Input(() => togglePause());
if (touchDevice) { $('touch').classList.add('on'); input.bindTouch($('touch')); document.body.classList.add('touch'); }

function show(id) { document.querySelectorAll('.screen').forEach((s) => { if (s.id === id) s.classList.add('on'); else if (!s.classList.contains('block')) s.classList.remove('on'); }); }
function hideAll() { document.querySelectorAll('.screen').forEach((s) => { if (!s.classList.contains('block')) s.classList.remove('on'); }); }

function banner(text, ms, cls = '') {
  const b = $('banner'); b.textContent = text; b.className = 'on ' + cls;
  clearTimeout(banner.tm); if (ms) banner.tm = setTimeout(() => { b.className = ''; }, ms);
}

// menu
document.querySelectorAll('.char').forEach((el) => el.addEventListener('click', () => { G.charId = el.dataset.char; syncMenu(); sfx.ui(); }));
document.querySelectorAll('.diff button').forEach((el) => el.addEventListener('click', () => { G.level = +el.dataset.lv; syncMenu(); sfx.ui(); }));
function syncMenu() {
  document.querySelectorAll('.char').forEach((el) => el.classList.toggle('sel', el.dataset.char === G.charId));
  document.querySelectorAll('.diff button').forEach((el) => el.classList.toggle('sel', +el.dataset.lv === G.level));
}
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); sfx.ui(); }));
$('start').addEventListener('click', () => { unlock(); sfx.ui(); startMatch(); });
$('pausebtn').addEventListener('click', () => togglePause());
$('pa-resume').addEventListener('click', () => togglePause());
$('pa-restart').addEventListener('click', () => { hideAll(); startMatch(); });
$('pa-menu').addEventListener('click', () => toMenu());
$('end-again').addEventListener('click', () => { hideAll(); startMatch(); });
$('end-menu').addEventListener('click', () => toMenu());
const muteBtn = $('mute');
function syncMute() { muteBtn.textContent = isMuted() ? t('mute.off') : t('mute.on'); }
muteBtn.addEventListener('click', () => { setMuted(!isMuted()); syncMute(); unlock(); });
applyDom(); syncMute(); syncMenu();
document.addEventListener('click', () => unlock(), { once: true });
document.addEventListener('visibilitychange', () => { if (document.hidden && G.state === 'fight') togglePause(); });

function toMenu() {
  G.state = 'menu'; G.paused = false; hideAll(); show('scr-menu');
  $('hud').classList.remove('on'); $('pausebtn').classList.remove('on'); $('touch').classList.remove('live'); banner('', 1);
  for (const f of G.fighters) f.dispose(scene); G.fighters = [];
  clearProjectiles();
}

function togglePause() {
  if (G.state === 'menu' || G.state === 'matchend' || G.state === 'loading') return;
  if (G.paused) { G.paused = false; hideAll(); input.clear(); }
  else { G.paused = true; show('scr-pause'); input.clear(); }
}

// ---------------------------------------------------------------- match flow
let ai = null;
function startMatch() {
  if (!models.a || !models.b) { show('scr-loading'); loadP.then(startMatch); return; }
  for (const f of G.fighters) f.dispose(scene);
  clearProjectiles();
  const mine = CHARS[G.charId], theirs = CHARS[G.charId === 'a' ? 'b' : 'a'];
  G.fighters = [new Fighter(mine, models[mine.id], scene, G), new Fighter(theirs, models[theirs.id], scene, G)];
  ai = new AI(G.level);
  G.wins = [0, 0]; G.round = 1; G.paused = false;
  hideAll();
  $('hud').classList.add('on'); $('pausebtn').classList.add('on'); $('touch').classList.add('live');
  $('name0').textContent = t('hud.you'); $('name1').textContent = t('hud.cpu');
  startRound();
}

function startRound() {
  const [a, b] = G.fighters;
  a.reset(-1.5, 1); b.reset(1.5, -1);
  clearProjectiles(); ai.reset();
  G.timer = ROUND_TIME; G.state = 'intro'; G.stateT = 0; G.slow = 1; G.hitstop = 0; G.combo.n = 0; G.introStep = 0;
  G.pending.length = 0; G.threatId = 0;
  banner(t('hud.round', { n: G.round }), 0);
  sfx.bell(); input.clear(); syncHud(true);
}

function endRound(winner) { // winner: 0, 1 or -1 (draw)
  G.state = 'roundend'; G.stateT = 0;
  if (winner >= 0) G.wins[winner]++;
  const txt = winner === 0 ? t('hud.win') : winner === 1 ? t('hud.lose') : t('hud.draw');
  banner(txt, 0, winner === 0 ? 'win' : winner === 1 ? 'lose' : '');
  for (const f of G.fighters) { if (f.state !== 'ko' && f.state !== 'down') { f.state = 'win'; } }
  syncHud();
}

function onKO(f) {
  if (G.state !== 'fight') return;
  G.state = 'ko'; G.stateT = 0; G.slow = 0.3;
  sfx.ko(); banner(t('hud.ko'), 0, 'ko'); G.trauma = Math.min(1, G.trauma + 0.7);
  G.koWho = G.fighters.indexOf(f);
}

function clearProjectiles() {
  for (const p of G.projectiles) fx.remove(p.mesh);
  G.projectiles.length = 0;
}

// ---------------------------------------------------------------- combat
G.threat = function (me) {
  const opp = G.fighters[0] === me ? G.fighters[1] : G.fighters[0];
  let th = false;
  if (opp.state === 'attack' && opp.move && Math.abs(opp.x - me.x) < 2.3 && opp.face === (me.x > opp.x ? 1 : -1)) {
    const m = opp.move; if (!m.act || opp.ct <= m.act[1] + 0.05) th = true;
    if (m.spawn || m.multi) th = true;
  }
  for (const p of G.projectiles) if (p.owner !== me && Math.abs(p.x - me.x) < 3.2 && Math.sign(me.x - p.x) === p.dir) th = true;
  for (const q of G.pending) if (q.owner !== me && Math.abs(q.x - me.x) < 1.6) th = true;
  if (th) { const key = (opp.moveId || '') + (opp.stateT > 0 ? Math.floor(G.time * 2) : 0); if (opp._thKey !== key) { opp._thKey = key; G.threatId++; } }
  return th;
};

function canBeHit(d) { return d.state !== 'ko' && d.state !== 'down' && d.state !== 'getup' && d.invul <= 0 && d.state !== 'win'; }

const _pts = [];
G.tryMelee = function (att, def, m) {
  if (!canBeHit(def)) return;
  const pts = att.effectorPoints(m.eff, _pts);
  for (const p of pts) {
    if (Math.abs(p.x - def.x) < m.rad + 0.26 && p.y > def.yOff && p.y < def.yOff + 2.1 && Math.sign(def.x - att.x) === att.face) {
      att.hitDone = true;
      applyHit(att, def, { dmg: m.dmg, hs: m.hs, bs: m.bs, kb: m.kb, knock: m.knock, gain: m.gain, power: m.power || 1, unblockable: m.unblockable }, p);
      return;
    }
  }
};

G.tryMulti = function (att, def, m, last) {
  if (!canBeHit(def)) return;
  const pts = att.effectorPoints(m.eff, _pts);
  for (const p of pts) {
    if (Math.abs(p.x - def.x) < m.rad + 0.35 && p.y > def.yOff && p.y < def.yOff + 2.2) {
      att.contact = true;
      applyHit(att, def, { dmg: last ? m.lastDmg : m.dmg, hs: last ? 0.6 : 0.22, bs: m.bs, kb: last ? 0.5 : m.kb, knock: last, gain: 0, power: last ? 1.3 : 0.7, unblockable: true, multi: true }, p);
      return;
    }
  }
};

function applyHit(att, def, info, p) {
  const blocked = !info.unblockable && def.blocking && def.face === -att.face && !def.invul;
  let dmg = info.dmg * (att.furyT > 0 ? 1.25 : 1);
  att.contact = true;
  if (blocked) {
    def.takeHit({ blocked: true, dmg, bs: info.bs || 0.2, kb: info.kb || 0.3 });
    att.vx = -att.face * 1.4;
    fx.flash(p.x, p.y, p.z, 0x9fd0ff, 0.9, 0.12); fx.burst(p.x, p.y, p.z, 0x9fd0ff, 8, 3, 0.3, 0.05);
    sfx.block(); G.hitstop = 0.05; G.trauma = Math.min(1, G.trauma + 0.12);
    att.fury = Math.min(100, att.fury + 2); def.fury = Math.min(100, def.fury + 3);
    updateHp(def);
    return;
  }
  const wasCombo = def.state === 'hitstun' || def.state === 'fly' || def.state === 'down';
  if (!info.multi) { def.combo = wasCombo ? def.combo + 1 : 1; dmg *= Math.max(0.35, 1 - 0.12 * (def.combo - 1)); }
  def.takeHit({ dmg, hs: info.hs * (def.combo > 2 ? 0.8 : 1), kb: info.kb || 0.3, knock: info.knock });
  att.fury = Math.min(100, att.fury + (info.gain || 0)); def.fury = Math.min(100, def.fury + dmg * 0.8);
  const col = att.furyT > 0 ? 0xff8a30 : 0xffffff;
  fx.hit(p.x, p.y, p.z, col, info.power, att.face);
  const heavy = info.power > 1 || info.knock;
  heavy ? sfx.heavy() : sfx.hit(info.power);
  G.hitstop = Math.max(G.hitstop, 0.07 + 0.07 * info.power);
  G.trauma = Math.min(1, G.trauma + 0.3 + 0.35 * info.power); G.fov = 2.5 + info.power * 4;
  if (heavy) screenFlash();
  const owner = G.fighters.indexOf(att);
  if (G.combo.owner === owner && G.combo.t > 0) G.combo.n++; else G.combo.n = 1;
  G.combo.owner = owner; G.combo.t = 1.5;
  updateHp(def);
  if (def.hp <= 0) onKO(def);
}

G.sfxThud = function (f) { sfx.hit(0.7); fx.ring(f.x, 0, 0xaec8ff, 1.2, 0.4); fx.burst(f.x, 0.1, 0, 0x8fb0ff, 8, 2.2, 0.5, 0.06); G.trauma = Math.min(1, G.trauma + 0.2); };

G.onFuryStart = function (f) {
  sfx.fury(); fx.ring(f.x, 0, 0xff7a2a, 3.2, 0.6); fx.flash(f.x, 1.1, 0, 0xff8a30, 3.5, 0.35);
  G.trauma = Math.min(1, G.trauma + 0.45); fx.burst(f.x, 1.0, 0, 0xff8030, 30, 4, 0.8, 0.09);
};

G.spawnProjectile = function (att, def, m) {
  const s = m.spawn; const hand = att.bone.RightHand; const hp = new THREE.Vector3();
  hand.getWorldPosition(hp);
  const dir = att.face, color = att.def.magic;
  const x0 = att.x + dir * 0.55, y0 = s.y || hp.y;
  if (s.kind === 'orb') {
    const mesh = fx.orb(color, s.size); mesh.position.set(x0, y0, 0);
    G.projectiles.push({ kind: 'orb', mesh, x: x0, y: y0, dir, owner: att, speed: s.speed, dmg: s.dmg, hs: s.hs, gain: s.gain, knock: s.knock, pierce: s.pierce, unblockable: s.unblockable, size: s.size, life: 2.2, hit: false });
    sfx.magic(); fx.flash(x0, y0, 0, color, 1.6, 0.2);
  } else if (s.kind === 'crescent') {
    const mesh = fx.crescentWave(color, s.size, s.size * 1.1, dir); mesh.position.set(x0, y0, 0);
    G.projectiles.push({ kind: 'crescent', mesh, x: x0, y: y0, dir, owner: att, speed: s.speed, dmg: s.dmg, hs: s.hs, gain: s.gain, size: s.size * 0.5, life: 2.0 });
    sfx.magic(); fx.flash(x0, y0, 0, color, 1.4, 0.2);
  } else if (s.kind === 'ground') {
    const mesh = fx.groundWave(color, 1.8, dir); mesh.position.set(x0 + dir * 0.3, 0.05, 0);
    G.projectiles.push({ kind: 'ground', mesh, x: x0, y: 0.1, dir, owner: att, speed: s.speed, dmg: s.dmg, hs: s.hs, gain: s.gain, knock: s.knock, size: 0.5, life: 1.5 });
    sfx.blast(); fx.ring(att.x + dir * 0.6, 0, color, 1.4, 0.4); G.trauma = Math.min(1, G.trauma + 0.25);
  } else if (s.kind === 'pillar') {
    const tx = def.x; fx.ring(tx, 0, color, 1.1, s.delay + 0.1);
    G.pending.push({ at: G.time + s.delay, x: tx, owner: att, s, color, warn: 0 });
    sfx.magic();
  }
};

function updateProjectiles(dt) {
  for (let i = G.projectiles.length - 1; i >= 0; i--) {
    const p = G.projectiles[i];
    p.x += p.dir * p.speed * dt; p.life -= dt;
    p.mesh.position.x = p.x;
    if (p.kind === 'orb') p.mesh.rotation.z += dt * 8;
    if (p.kind === 'ground') { if (Math.random() < dt * 40) fx.burst(p.x, 0.1, 0, 0xb8dcff, 2, 1.5, 0.35, 0.05); }
    let dead = p.life <= 0 || Math.abs(p.x) > 9;
    const d = G.fighters.find((f) => f !== p.owner);
    if (!dead && d && !p.hit && canBeHit(d) && Math.abs(p.x - d.x) < p.size * 0.5 + 0.38 && (p.kind === 'ground' ? d.yOff < 0.35 : (p.y > d.yOff + 0.1 && p.y < d.yOff + 2.1))) {
      const pt = new THREE.Vector3(p.x, Math.max(p.y, 0.5), 0);
      applyHit(p.owner, d, { dmg: p.dmg, hs: p.hs, bs: 0.3, kb: 0.5, knock: p.knock, gain: p.gain, power: p.pierce ? 1.4 : 0.8, unblockable: p.unblockable }, pt);
      if (!p.pierce) dead = true; else p.hit = true;
      if (!p.pierce) { fx.burst(p.x, p.y, 0, p.owner.def.magic, 16, 4, 0.5, 0.08); fx.ring(p.x, 0, p.owner.def.magic, 1.4, 0.4); }
    }
    if (dead) { fx.remove(p.mesh); G.projectiles.splice(i, 1); }
  }
  for (let i = G.pending.length - 1; i >= 0; i--) {
    const q = G.pending[i];
    if (G.time < q.at) continue;
    G.pending.splice(i, 1);
    const mesh = fx.pillar(q.color, 4.2, 0.55); mesh.position.set(q.x, 0, 0);
    G.projectiles.push({ kind: 'pillar', mesh, x: q.x, y: 1, dir: 0, owner: q.owner, speed: 0, dmg: q.s.dmg, hs: q.s.hs, gain: q.s.gain, knock: true, size: 0.9, life: 0.45, age: 0, hit: false });
    sfx.blast(); fx.flash(q.x, 0.5, 0, q.color, 3, 0.3); G.trauma = Math.min(1, G.trauma + 0.35);
    const d = G.fighters.find((f) => f !== q.owner);
    if (d && canBeHit(d) && d.yOff < 0.5 && Math.abs(d.x - q.x) < 0.75) {
      applyHit(q.owner, d, { dmg: q.s.dmg, hs: q.s.hs, bs: 0.3, kb: 0.4, knock: true, gain: q.s.gain, power: 1.2 }, new THREE.Vector3(d.x, 1.0, 0));
    }
  }
  for (const p of G.projectiles) if (p.kind === 'pillar') {
    p.age += dt; const k = p.age / 0.45;
    p.mesh.scale.set(1 - k * 0.5, 1, 1 - k * 0.5); p.mesh.userData.mat.uniforms.uA.value = 1 - k;
  }
}

// ---------------------------------------------------------------- HUD
const hud = { hp0: $('hp0'), hp1: $('hp1'), g0: $('gh0'), g1: $('gh1'), f0: $('fu0'), f1: $('fu1'), time: $('time') };
let lastTimeTxt = '';
let sfT = 0;
function screenFlash() { const e = $('sflash'); e.style.opacity = '0.55'; clearTimeout(sfT); sfT = setTimeout(() => { e.style.opacity = '0'; }, 70); }
function updateHp() { /* bars are refreshed every frame in syncHud */ }
function syncHud(force) {
  const [a, b] = G.fighters; if (!a) return;
  const p0 = Math.max(0, a.hp) / a.def.hp * 100, p1 = Math.max(0, b.hp) / b.def.hp * 100;
  hud.hp0.style.width = p0 + '%'; hud.hp1.style.width = p1 + '%';
  hud.g0.style.width = p0 + '%'; hud.g1.style.width = p1 + '%';
  hud.f0.style.width = a.fury + '%'; hud.f1.style.width = b.fury + '%';
  hud.f0.parentElement.classList.toggle('full', a.fury >= 100); hud.f1.parentElement.classList.toggle('full', b.fury >= 100);
  const ts = String(Math.max(0, Math.ceil(G.timer)));
  if (ts !== lastTimeTxt) { hud.time.textContent = ts; lastTimeTxt = ts; }
  hud.time.classList.toggle('low', G.timer <= 10);
  for (let i = 0; i < 2; i++) { const pips = document.querySelectorAll('.pips' + i + ' i'); pips.forEach((el, k) => el.classList.toggle('on', k < G.wins[i])); }
  const furyBtn = $('tb-fury'); if (furyBtn) furyBtn.classList.toggle('ready', a.fury >= 100);
  const cb = $('combo');
  if (G.combo.n >= 2 && G.combo.t > 0) { cb.textContent = t('hud.hits', { n: G.combo.n }); cb.className = 'on s' + G.combo.owner; } else cb.className = '';
}

// ---------------------------------------------------------------- main loop
let last = performance.now(), frames = 0, acc = 0;
const _tmp = new THREE.Vector3();

function updateCamera(dt) {
  const [a, b] = G.fighters.length ? G.fighters : [{ x: -1.5 }, { x: 1.5 }];
  const mid = (a.x + b.x) / 2, dx = Math.abs(a.x - b.x);
  const asp = camera.aspect;
  let dz = THREE.MathUtils.clamp(3.9 + dx * 0.6, 4.6, 8.2) * Math.max(1, 1.78 / asp);
  const targetPos = _tmp.set(mid + 1.1, 1.35 + dx * 0.03, dz);
  const k = 1 - Math.pow(0.002, dt);
  camPos.lerp(targetPos, k);
  camLook.x += (mid - camLook.x) * k; camLook.y += ((1.0 + 0.55 * Math.max(a.yOff || 0, b.yOff || 0)) - camLook.y) * k; camLook.z = 0;
  G.trauma = Math.max(0, G.trauma - dt * 1.7);
  const sh = G.trauma * G.trauma, tm = performance.now() * 0.03;
  camera.position.set(camPos.x + Math.sin(tm * 1.3) * 0.2 * sh, camPos.y + Math.cos(tm * 1.7) * 0.15 * sh, camPos.z);
  camera.lookAt(camLook);
  camera.rotation.z += Math.sin(tm * 0.9) * 0.025 * sh;
  G.fov = Math.max(0, G.fov - dt * 14);
  const fov = 33 - G.fov;
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

function stepFight(step, dtReal) {
  const [p, c] = G.fighters;
  G.time += step;
  const pc = (G.state === 'fight') ? input.cmd() : (input.clear(), { mx: 0, down: false, guard: false, press: [] });
  const cc = ai.cmd(c, p, G, step);
  p.update(step, pc, c); c.update(step, cc, p);
  p.mixer.update(step); c.mixer.update(step);
  p.post(step, G.time); c.post(step, G.time);
  // bodies do not overlap, arena has walls
  const minD = 0.62;
  if (Math.abs(p.x - c.x) < minD && p.state !== 'down' && c.state !== 'down') {
    const push = (minD - Math.abs(p.x - c.x)) / 2, s = p.x <= c.x ? 1 : -1;
    p.x -= s * push; c.x += s * push;
  }
  for (const f of [p, c]) {
    if (f.x > ARENA_X) { const o = f.x - ARENA_X; f.x = ARENA_X; const other = f === p ? c : p; if (other.state !== 'down') other.x -= o * 0.8; }
    if (f.x < -ARENA_X) { const o = -ARENA_X - f.x; f.x = -ARENA_X; const other = f === p ? c : p; if (other.state !== 'down') other.x += o * 0.8; }
    f.root.position.x = f.x;
  }
  updateProjectiles(step);
  if (G.combo.t > 0) G.combo.t -= step;
  // fury aura sparks
  for (const f of G.fighters) if (f.furyT > 0 && Math.random() < step * 60) fx.burst(f.x + (Math.random() - 0.5) * 0.6, 0.2, (Math.random() - 0.5) * 0.4, 0xff7a20, 1, 1.4, 0.7, 0.06);
  if (G.state === 'fight') {
    G.timer -= dtReal;
    if (G.timer <= 0) {
      G.timer = 0; sfx.bell(); banner(t('hud.time'), 0, 'ko');
      const w = p.hp === c.hp ? -1 : p.hp > c.hp ? 0 : 1; G.state = 'timeup'; G.stateT = 0; G.timeWinner = w;
    }
  }
}

function tick(dtReal) {
  const dt = Math.min(dtReal, 0.05);
  if (!G.paused && G.fighters.length) {
    G.stateT += dt;
    let step = dt * G.slow;
    if (G.hitstop > 0) { G.hitstop -= dt; step = 0; }
    switch (G.state) {
      case 'intro':
        if (G.introStep === 0 && G.stateT > 1.3) { G.introStep = 1; banner(t('hud.fight'), 900, 'fight'); sfx.bell(); }
        if (G.stateT > 1.9) { G.state = 'fight'; G.stateT = 0; }
        break;
      case 'ko':
        if (G.stateT > 2.4) { G.slow = 1; endRound(G.koWho === 0 ? 1 : 0); }
        break;
      case 'timeup':
        if (G.stateT > 1.4) endRound(G.timeWinner);
        break;
      case 'roundend':
        if (G.stateT > 2.4) {
          banner('', 1);
          if (G.wins[0] >= ROUNDS_TO_WIN || G.wins[1] >= ROUNDS_TO_WIN) matchEnd();
          else { G.round++; startRound(); }
        }
        break;
    }
    if (G.state !== 'matchend' && G.fighters.length) stepFight(step, dt * (G.state === 'fight' ? 1 : 0));
    syncHud();
    fx.update(step, renderer.domElement.height);
  } else if (!G.fighters.length) {
    fx.update(dt, renderer.domElement.height);
  }
  arena.update(G.paused ? 0 : dt, camera);
  updateCamera(dt);
  if (!G.noRender) renderer.render(scene, camera);
  adaptQuality(dtReal);
}

function matchEnd() {
  G.state = 'matchend';
  const won = G.wins[0] > G.wins[1];
  $('end-title').textContent = won ? t('hud.win') : t('hud.lose');
  $('end-title').className = won ? 'win' : 'lose';
  $('hud').classList.remove('on'); $('pausebtn').classList.remove('on'); $('touch').classList.remove('live');
  show('scr-end');
}

function adaptQuality(dtReal) {
  if (G.state !== 'fight') return;
  acc += dtReal; frames++;
  if (frames >= 90) {
    const avg = acc / frames; frames = 0; acc = 0;
    if (avg > 0.028 && pixelRatio > 0.65) { pixelRatio = Math.max(0.65, pixelRatio - 0.2); renderer.setPixelRatio(pixelRatio); resize(); }
    else if (avg < 0.0145 && pixelRatio < PR_MAX - 0.05) { pixelRatio = Math.min(PR_MAX, pixelRatio + 0.1); renderer.setPixelRatio(pixelRatio); resize(); }
  }
}

function loop(now) {
  const dtReal = (now - last) / 1000; last = now;
  if (!(DEBUG && (window.__manual || /[?&]manual/.test(location.search)))) tick(dtReal);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// show the menu as soon as the models are in
loadP.then(() => { $('scr-loading').classList.remove('on'); show('scr-menu'); }).catch(() => { show('scr-err'); });
show('scr-loading');

if (DEBUG) {
  window.__fight = {
    G, camera, renderer, scene, fx, models, startMatch, startRound, toMenu, input, ai: () => ai,
    manual() { window.__manual = true; },
    advance(sec, cmdFn) { const n = Math.round(sec * 60); G.noRender = true; for (let i = 0; i < n; i++) { if (i === n - 1) G.noRender = false; if (cmdFn) cmdFn(i / 60); tick(1 / 60); } G.noRender = false; },
    render() { renderer.render(scene, camera); },
  };
}
