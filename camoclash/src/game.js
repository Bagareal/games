import * as THREE from 'three';
import { buildLevel, clearGeoCache, THEME_LIST } from './levels.js';
import { t as T, LANG, setLang, applyDom } from './i18n.js';
import { makeAvatar, makeHunterAvatar, setHunterArms, animateAvatar, applyPose, paintEyes, addHalo, hideHalo, POSES, POSE_KEYS, ATLAS, TILE, PADT, INNER, S_AV } from './avatar.js';

THREE.ColorManagement.enabled = false;

const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

/* ============================ renderer ============================ */
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(78, 1, 0.05, 160);
camera.rotation.order = 'YXZ';
function onResize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', onResize);
onResize();

/* ============================ audio ============================ */
let actx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null, muted = false;
function ac() {
  if (!actx) {
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = actx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.connect(actx.destination);
      master = actx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(comp);
      sfxBus = actx.createGain(); sfxBus.gain.value = 1.7; sfxBus.connect(master);
      musicBus = actx.createGain(); musicBus.gain.value = 1.5; musicBus.connect(master);
      actx.onstatechange = updateAudioBtn;
      noiseBuf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { actx = null; return null; }
  }
  if (actx.state !== 'running') actx.resume();
  return actx;
}
function tone(freq, dur, type, vol, delay = 0, bus = null, slideTo = 0) {
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + delay + 0.01;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(bus || sfxBus); o.start(t0); o.stop(t0 + dur + 0.03);
}
function noise(dur, vol, ftype, ffreq, delay = 0, bus = null) {
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + delay + 0.01;
  const src = a.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const f = a.createBiquadFilter(); f.type = ftype; f.frequency.value = ffreq;
  const g = a.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(bus || sfxBus); src.start(t0); src.stop(t0 + dur + 0.03);
}
function beep(freq, dur = 0.12, type = 'sine', vol = 0.1, delay = 0) { tone(freq, dur, type, vol * 2.6, delay); }
const sfx = {
  hit() { [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.16, 'triangle', 0.14, i * 0.07)); },
  miss() { beep(150, 0.25, 'sawtooth', 0.1); },
  tick() { beep(880, 0.07, 'square', 0.06); },
  end() { [392, 330, 262].forEach((f, i) => beep(f, 0.25, 'triangle', 0.14, i * 0.14)); },
  ok() { beep(660, 0.1, 'triangle', 0.1); beep(990, 0.12, 'triangle', 0.1, 0.08); },
  click() { beep(440, 0.06, 'square', 0.05); },
  paint() { beep(300 + Math.random() * 40, 0.04, 'sine', 0.03); },
  pick() { beep(1200, 0.09, 'sine', 0.09); },
  shot() { noise(0.22, 0.9, 'lowpass', 1800); tone(220, 0.18, 'sawtooth', 0.45, 0, null, 55); },
  jump() { tone(300, 0.14, 'sine', 0.18, 0, null, 620); },
  cling() { tone(180, 0.09, 'sine', 0.2, 0, null, 120); beep(740, 0.05, 'triangle', 0.05, 0.03); },
};
/* background music: tiny procedural chiptune loop */
const music = { on: false, step: 0, next: 0, tempo: 116, timer: 0 };
const CH = [[45, [0, 3, 7]], [41, [0, 4, 7]], [48, [0, 4, 7]], [43, [0, 4, 7]]];
const PENT = [0, 3, 5, 7, 10];
const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
function musicStep(i, t) {
  const a = actx, s = i % 16, bar = Math.floor(i / 16) % 4, [root, iv] = CH[bar];
  const note = (m, dur, type, vol, slide) => {
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(mf(m), t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + dur + 0.02);
  };
  if (s % 4 === 0 || s === 10 || s === 14) note(root + (s === 10 ? 12 : 0), 0.22, 'triangle', 0.34);
  const arp = [0, 1, 2, 1, 2, 1, 0, 1][s % 8];
  note(root + 24 + iv[arp % 3] + (s % 8 > 4 ? 12 : 0), 0.1, 'square', 0.07);
  if (s % 4 === 2 || (bar % 2 === 1 && s % 8 === 5)) note(69 + PENT[(i * 3 + bar * 2) % 5] + ((i >> 3) % 2) * 12, 0.2, 'triangle', 0.13);
  if (s % 4 === 0) { // kick
    const o = a.createOscillator(), g = a.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.14);
    g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.2);
  }
  const hat = (dur, vol, ff) => {
    const src = a.createBufferSource(); src.buffer = noiseBuf; const f = a.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = ff;
    const g = a.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(musicBus); src.start(t, Math.random()); src.stop(t + dur + 0.02);
  };
  if (s % 2 === 0) hat(0.04, 0.16, 7000);
  if (s === 4 || s === 12) hat(0.14, 0.3, 1800);
}
function musicTick() {
  if (!actx || muted) { if (actx) music.next = Math.max(music.next, actx.currentTime); return; }
  while (music.next < actx.currentTime + 0.3) {
    if (music.next < actx.currentTime) music.next = actx.currentTime + 0.02;
    musicStep(music.step++, music.next);
    music.next += 60 / music.tempo / 4;
  }
}
function startMusic() {
  if (music.on || !ac()) return;
  music.on = true; music.next = actx.currentTime + 0.1; music.timer = setInterval(musicTick, 90);
}
function updateAudioBtn() {
  const b = $('#mute'); if (!b) return;
  b.textContent = T(muted ? 'audio.off' : (actx && actx.state === 'running') ? 'audio.on' : 'audio.tap');
}
/* browsers only allow sound after a real tap/click/key: try on every kind of gesture until the context runs (iPad and Android need pointerup/touchend/click) */
function unlockAudio() {
  if (actx && actx.state === 'running' && music.on && actx.kicked) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* ignore */ }
  const a = ac(); startMusic();
  if (a && !a.kicked) {
    try { const src = a.createBufferSource(); src.buffer = a.createBuffer(1, 1, 22050); src.connect(a.destination); src.start(0); a.kicked = true; } catch (e) { /* ignore */ }
  }
  updateAudioBtn();
}
for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) window.addEventListener(ev, unlockAudio, { capture: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden && actx && actx.state !== 'running' && !S.paused) actx.resume(); });

/* ============================ state ============================ */
const PCOL = ['#ff4f7b', '#35e0ff', '#ffd23f', '#7cff6b', '#b78bff', '#ff9a3c', '#4fffd0', '#ff6bd6'];
const S = {
  phase: 'menu',
  names: ['', '', ''],
  hideTime: 60, paused: false,
  players: [], mapChoice: '', round: 0, themeQueue: [], lastTheme: null,
  rd: null,
};
try {
  const saved = JSON.parse(localStorage.getItem('camoclash') || 'null');
  if (saved) { if (Array.isArray(saved.names) && saved.names.length >= 3) S.names = saved.names.slice(0, 8); if (saved.hideTime) S.hideTime = saved.hideTime; }
} catch (e) { /* ignore */ }

let level = null;
let menuCam = { x: 0, z: 0, yaw: 0 };

function disposeLevel(l) {
  if (!l) return;
  scene.remove(l.group);
  const mats = new Set();
  l.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m)); });
  mats.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
  clearGeoCache();
}
function setLevel(l) {
  disposeLevel(level);
  level = l;
  scene.add(l.group);
  scene.background = new THREE.Color(l.light.bg);
  scene.fog = new THREE.Fog(l.light.fog, 8, l.light.fogFar);
}

/* ============================ player / physics ============================ */
let PRAD = 0.09, H_STAND = 1.2, H_CROUCH = 0.65, SC = 1, SPDM = 1, JUMPV = 5.9;
const EPS = 0.001;
const HUNTER_SCALE = 2; // the hunter is twice as big as a hider
/* body size: hiders are small, the hunter is a giant who has to lie down to look under things */
function setBody(hunter) {
  SC = hunter ? HUNTER_SCALE : 1;
  PRAD = hunter ? 0.2 : 0.09; H_STAND = hunter ? 1.8 : 1.2; H_CROUCH = hunter ? 0.55 : 0.65;
  REACH = hunter ? 3.2 : 1.9; SPDM = hunter ? 1.2 : 1; JUMPV = hunter ? 6.4 : 5.9;
}
const P = { pos: new THREE.Vector3(), vy: 0, yaw: 0, pitch: 0, onGround: false, crouch: false, eye: 1.05, mantle: null, vx: 0, vz: 0, climbing: false, climbT: 0, cling: null, pop: 0 };
const keys = {};
let locked = false, noLock = false;
const IS_TOUCH = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
const IS_PHONE = IS_TOUCH && Math.min(window.screen.width, window.screen.height) < 600;
if (IS_TOUCH) { noLock = true; document.body.classList.add('touch'); }
const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0, mag: 0 };

function curH() { return P.crouch ? H_CROUCH : H_STAND; }
function overlapAt(x, y, z, h) {
  for (const c of level.colliders) {
    if (x + PRAD > c.minX + EPS && x - PRAD < c.maxX - EPS && z + PRAD > c.minZ + EPS && z - PRAD < c.maxZ - EPS && y + h > c.minY + EPS && y < c.maxY - EPS) return c;
  }
  return null;
}
function hitsAnyAt(x, z) { return overlapAt(x, 0, z, H_STAND); }
function hitsAny() { return overlapAt(P.pos.x, P.pos.y, P.pos.z, curH()); }
function moveAxis(axis, d) {
  if (d === 0) return;
  P.pos[axis] += d;
  const h = curH();
  for (const c of level.colliders) {
    if (P.pos.x + PRAD > c.minX + EPS && P.pos.x - PRAD < c.maxX - EPS && P.pos.z + PRAD > c.minZ + EPS && P.pos.z - PRAD < c.maxZ - EPS && P.pos.y + h > c.minY + EPS && P.pos.y < c.maxY - EPS) {
      if (axis === 'x') P.pos.x = d > 0 ? c.minX - PRAD - EPS : c.maxX + PRAD + EPS;
      else P.pos.z = d > 0 ? c.minZ - PRAD - EPS : c.maxZ + PRAD + EPS;
    }
  }
}
/* climbing: Space next to a surface pulls the player up onto it; against a tall wall it climbs it */
let REACH = 1.9;
function frontProbe(dx, dz) {
  const fx = dx !== undefined ? dx : -Math.sin(P.yaw), fz = dz !== undefined ? dz : -Math.cos(P.yaw);
  for (const dist of [PRAD + 0.03, PRAD + 0.16, PRAD + 0.45]) {
    const px = P.pos.x + fx * dist, pz = P.pos.z + fz * dist;
    for (const c of level.colliders) {
      if (px < c.minX || px > c.maxX || pz < c.minZ || pz > c.maxZ) continue;
      if (c.maxY < P.pos.y + 0.3 * SC || c.minY > P.pos.y + 0.9 * SC) continue;
      if (dx === undefined) { // lie flat on the face that was actually reached, not along the viewing direction
        const ex = P.pos.x < c.minX ? c.minX - P.pos.x : P.pos.x > c.maxX ? P.pos.x - c.maxX : 0;
        const ez = P.pos.z < c.minZ ? c.minZ - P.pos.z : P.pos.z > c.maxZ ? P.pos.z - c.maxZ : 0;
        if (ex > 0 || ez > 0) {
          if (ex >= ez) return { c, px, pz, fx: P.pos.x < c.minX ? 1 : -1, fz: 0 };
          return { c, px, pz, fx: 0, fz: P.pos.z < c.minZ ? 1 : -1 };
        }
      }
      return { c, px, pz, fx, fz };
    }
  }
  return null;
}
/* E / Attach button: stick flat against the nearest volume of any height or shape, also from on top of another object */
function nearestFace(maxGap) {
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), y0 = P.pos.y + 0.3 * SC, y1 = P.pos.y + 0.9 * SC;
  let best = null, bs = 1e9;
  for (const c of level.colliders) {
    if (c.maxY < y0 || c.minY > y1) continue;
    const ex = P.pos.x < c.minX ? c.minX - P.pos.x : P.pos.x > c.maxX ? P.pos.x - c.maxX : 0;
    const ez = P.pos.z < c.minZ ? c.minZ - P.pos.z : P.pos.z > c.maxZ ? P.pos.z - c.maxZ : 0;
    if (ex === 0 && ez === 0) continue;
    if (Math.min(ex, ez) > PRAD * 0.6) continue; // diagonally past a corner: not in front of a face
    const gap = Math.max(ex, ez) - PRAD;
    if (gap > maxGap) continue;
    const nx = ex >= ez ? (P.pos.x < c.minX ? 1 : -1) : 0, nz = ex >= ez ? 0 : (P.pos.z < c.minZ ? 1 : -1);
    const score = gap - 0.2 * (nx * fx + nz * fz);
    if (score < bs) { bs = score; best = { c, nx, nz }; }
  }
  return best;
}
function tryCling() {
  if (P.mantle) return false;
  const f = nearestFace(0.8 * SC);
  if (!f) return false;
  const ox = P.pos.x, oz = P.pos.z, { c, nx, nz } = f;
  if (nx) P.pos.x = (nx > 0 ? c.minX : c.maxX) - nx * (PRAD + EPS * 2);
  else P.pos.z = (nz > 0 ? c.minZ : c.maxZ) - nz * (PRAD + EPS * 2);
  if (hitsAny()) { P.pos.x = ox; P.pos.z = oz; return false; }
  P.cling = { nx, nz, moving: false }; P.vy = 0; P.climbing = true; P.onGround = false; P.crouch = false;
  return true;
}
function toggleCling() {
  if (P.cling) { P.cling = null; P.vy = 0; return; }
  tryCling();
}
function tryMantle(fp) {
  const { c, px, pz, fx, fz } = fp;
  const rel = c.maxY - P.pos.y;
  if (rel > REACH) return false;
  let lx = px + fx * 0.32, lz = pz + fz * 0.32;
  lx = c.maxX - c.minX < 0.5 ? (c.minX + c.maxX) / 2 : clamp(lx, c.minX + 0.22, c.maxX - 0.22);
  lz = c.maxZ - c.minZ < 0.5 ? (c.minZ + c.maxZ) / 2 : clamp(lz, c.minZ + 0.22, c.maxZ - 0.22);
  if (overlapAt(lx, c.maxY + 0.01, lz, H_CROUCH + 0.05)) return false;
  P.mantle = { t: 0, dur: 0.38 + rel * 0.08, from: P.pos.clone(), to: new THREE.Vector3(lx, c.maxY, lz) };
  P.vy = 0; P.climbing = false;
  return true;
}
function movePlayer(dt) {
  // look with arrow keys (works even when the mouse can not be locked)
  if (keys.ArrowLeft) P.yaw += 1.9 * dt;
  if (keys.ArrowRight) P.yaw -= 1.9 * dt;
  if (keys.ArrowUp) P.pitch = clamp(P.pitch + 1.4 * dt, -1.2, 1.2);
  if (keys.ArrowDown) P.pitch = clamp(P.pitch - 1.4 * dt, -1.2, 1.2);
  P.vx = 0; P.vz = 0; P.climbing = false;

  if (P.mantle) {
    const m = P.mantle; m.t += dt; const k = Math.min(1, m.t / m.dur), e = k * k * (3 - 2 * k);
    P.pos.lerpVectors(m.from, m.to, e); P.pos.y += Math.sin(k * Math.PI) * 0.25;
    if (k >= 1) { P.mantle = null; P.pos.copy(m.to); P.vy = 0; P.onGround = true; }
  } else {
    let fw = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
    let rt = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
    let speed = (P.crouch ? 1.9 : (keys.ShiftLeft || keys.ShiftRight) ? 6.2 : 3.9) * SPDM;
    if (joy.mag > 0.12) { fw = joy.y; rt = joy.x; speed = (P.crouch ? 1.9 : joy.mag > 0.92 ? 6.2 : 3.9 * clamp(joy.mag / 0.7, 0.35, 1)) * SPDM; }
    let vx = 0, vz = 0;
    if (fw || rt) {
      const l = Math.hypot(fw, rt), sy = Math.sin(P.yaw), cy = Math.cos(P.yaw);
      vx = (-sy * fw + cy * rt) / l * speed; vz = (-cy * fw - sy * rt) / l * speed;
    }
    const ox = P.pos.x, oz = P.pos.z;
    if (P.cling) {
      /* hanging on a wall: stays there with no keys held; W/Space up, S down, A/D sideways, C lets go */
      const cl = P.cling, fp = frontProbe(cl.nx, cl.nz);
      let up = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) + (keys.Space ? 1 : 0);
      let side = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
      if (joy.mag > 0.12) { up = joy.y * 1.4; side = joy.x; }
      up = clamp(up, -1, 1);
      if (!fp) { P.cling = null; }
      else if (up > 0 && tryMantle(fp)) { P.cling = null; }
      else {
        const tx = -cl.nz, tz = cl.nx, cr = Math.cos(P.yaw), sr = Math.sin(P.yaw);
        const sp = side * clamp((cr * tx - sr * tz) * 2, -1, 1) * 2.3;
        moveAxis('x', tx * sp * dt); moveAxis('z', tz * sp * dt);
        P.vy = up * 2.8; P.climbing = true; P.onGround = false; cl.moving = up !== 0 || Math.abs(sp) > 0.05; cl.down = up < 0;
        P.vx = 0; P.vz = 0;
      }
    } else {
      moveAxis('x', vx * dt); moveAxis('z', vz * dt);
      P.vx = (P.pos.x - ox) / dt; P.vz = (P.pos.z - oz) / dt;
      if (keys.Space && !P.crouch) {
        const fp = frontProbe();
        if (fp && tryMantle(fp)) { /* pulled up */ }
        else if (fp && (!P.onGround || fp.c.maxY - P.pos.y > 1.0 * SC)) { // too high to climb onto, or no room on top: hang on the surface, whatever its height
          P.cling = { nx: fp.fx, nz: fp.fz, moving: true }; P.vy = 2.8; P.climbing = true; P.onGround = false;
        } else if (P.onGround) { P.vy = JUMPV; P.onGround = false; sfx.jump(); }
      }
    }
    if (!P.mantle) {
      if (!P.climbing) P.vy -= 16 * dt;
      P.pos.y += P.vy * dt; P.onGround = false;
      const h = curH();
      if (P.pos.y <= 0) { P.pos.y = 0; P.vy = 0; P.onGround = true; }
      for (const c of level.colliders) {
        if (P.pos.x + PRAD > c.minX + EPS && P.pos.x - PRAD < c.maxX - EPS && P.pos.z + PRAD > c.minZ + EPS && P.pos.z - PRAD < c.maxZ - EPS && P.pos.y + h > c.minY + EPS && P.pos.y < c.maxY - EPS) {
          if (P.vy <= 0) { P.pos.y = c.maxY; P.vy = 0; P.onGround = true; } else { P.pos.y = c.minY - h; P.vy = 0; }
        }
      }
      if (P.onGround && P.cling && P.cling.down) P.cling = null;
    }
  }
  const b = level.bounds;
  const edge = 0.2 + PRAD + EPS; // outer walls are 0.4 thick: right up to their face, not 0.4 m before it
  P.pos.x = clamp(P.pos.x, edge, b.maxX + 0.4 - edge); P.pos.z = clamp(P.pos.z, edge, b.maxZ + 0.4 - edge);
  tpCamera();
}
/* third person camera, over the shoulder for the hunter */
const _ct = new THREE.Vector3(), _cd = new THREE.Vector3();
function tpCamera() {
  const cy = Math.cos(P.yaw), sy = Math.sin(P.yaw), cp = Math.cos(P.pitch), sp = Math.sin(P.pitch);
  const fx = -sy * cp, fy = sp, fz = -cy * cp;
  const hunt = S.phase === 'hunt';
  if (hunt) { // the hunter sees through the giant's eyes: first person, a bit above normal eye height
    camera.position.set(P.pos.x, P.pos.y + (P.crouch ? 0.45 : 1.6), P.pos.z);
    camera.rotation.set(P.pitch, P.yaw, 0);
    return;
  }
  const dist = hunt ? (P.crouch ? 2.3 : 3.1) : 2.5, side = hunt ? 0.8 : 0.0;
  _ct.set(P.pos.x, P.pos.y + (hunt ? (P.crouch ? 0.55 : 1.75) : 0.75), P.pos.z);
  _cd.set(-fx * dist + cy * side, -fy * dist + (hunt ? 0.35 : 0.2), -fz * dist - sy * side);
  const len = _cd.length(); _cd.multiplyScalar(1 / len);
  _ray.set(_ct, _cd); _ray.far = len + 0.3;
  const h = _ray.intersectObjects(level.solids, false)[0]; _ray.far = Infinity;
  const k = h ? clamp(h.distance - 0.25, 0.15, len) : len;
  camera.position.set(_ct.x + _cd.x * k, Math.max(0.2, _ct.y + _cd.y * k), _ct.z + _cd.z * k);
  camera.rotation.set(P.pitch, P.yaw, 0);
}
/* the player's own stickman follows the player */
function angDiff(a, b) { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }
let animT = 0;
/* game feel, small tier: a short squash and overshoot (visual only) plus a soft thud the moment the stickman latches on */
const POP_DUR = 0.18;
let wasCling = false;
function clingPop(av, dt) {
  const on = !!P.cling;
  if (on && !wasCling) { P.pop = POP_DUR; sfx.cling(); }
  wasCling = on;
  if (P.pop > 0) {
    P.pop = Math.max(0, P.pop - dt);
    const m = (1 - P.pop / POP_DUR) - 1, e = 1 + 2.70158 * m * m * m + 1.70158 * m * m; // ease-out-back, 0 -> 1
    av.root.scale.set(1.25 + (1 - 1.25) * e, 0.8 + (1 - 0.8) * e, 1.25 + (1 - 1.25) * e);
  } else if (av.root.scale.x !== 1 || av.root.scale.y !== 1) av.root.scale.set(1, 1, 1); // snap to rest
}
function updatePlayerAvatar(dt) {
  const rd = S.rd; let av, kind;
  if (S.phase === 'hunt') { av = rd.hunterAv; kind = 'hunter'; }
  else if (S.phase === 'hide' && rd.mode === 'walk') { av = rd.cur.av; kind = 'hider'; }
  else return;
  clingPop(av, dt);
  if (P.cling) {
    av.yaw = wallYaw();
    placeAvatar(av, avPos(), av.yaw);
    if (P.cling.moving) animT += dt;
    animateAvatar(av, animT, 1, 'climb');
    return;
  }
  const sp = Math.hypot(P.vx, P.vz), amt = clamp(sp / 5.5, 0, 1);
  if (kind === 'hunter' && P.crouch) {
    /* lying flat on the belly, rifle forward, crawling */
    if (!av.hprone) { applyPose(av, 'prone'); av.hprone = true; }
    av.yaw = P.yaw; placeAvatar(av, P.pos, av.yaw);
    if (sp > 0.2) animT += dt;
    const j = av.joints, w = Math.sin(animT * 7) * clamp(sp / 2, 0, 1);
    setHunterArms(av, 1.8 + P.pitch * 0.5);
    av.body.rotation.set(-Math.PI / 2, 0, w * 0.1);
    j.hpR.rotation.set(w * 0.5, 0, 0.12); j.hpL.rotation.set(-w * 0.5, 0, -0.12);
    av.rig.position.y = av.baseY;
    return;
  }
  if (kind === 'hunter' && av.hprone) { av.hprone = false; applyPose(av, 'stand'); }
  if (kind === 'hunter') av.yaw = P.yaw;
  else {
    if (av.yaw === undefined) av.yaw = P.yaw;
    if (sp > 0.3) av.yaw += angDiff(av.yaw, Math.atan2(-P.vx, -P.vz)) * Math.min(1, dt * 12);
  }
  placeAvatar(av, P.pos, av.yaw);
  animT += dt * (P.climbing ? 1 : 1);
  if (P.climbing) animateAvatar(av, animT, 1, 'climb');
  else if (kind === 'hunter') animateAvatar(av, animT, 0, kind, P.pitch); // hunter: no running animation, the view stays steady
  else if (!P.onGround && !P.mantle) animateAvatar(av, animT, Math.max(amt, 0.6), kind, P.pitch);
  else if (amt > 0.03) animateAvatar(av, animT, amt, kind, P.pitch);
  else if (av.animating) applyPose(av, rd.cur ? rd.cur.pose : 'stand');
}
function toggleCrouch() {
  if (P.cling) { P.cling = null; P.vy = 0; return; }
  if (P.crouch) { P.crouch = false; if (hitsAny()) P.crouch = true; } else P.crouch = true;
}

/* ============================ avatar ============================ */
const _ray = new THREE.Raycaster();
function newAvatar() {
  const av = makeAvatar();
  av.proxies.forEach((p) => { p.userData.av = av; });
  return av;
}
const _ap = new THREE.Vector3();
/* where the stickman is drawn: when hanging on a wall it is pressed against it */
function avPos() {
  _ap.copy(P.pos);
  if (P.cling) {
    const d = clingGap(), off = clamp(d - 0.06 * SC, 0, 0.75);
    _ap.x += P.cling.nx * off; _ap.z += P.cling.nz * off;
  }
  return _ap;
}
/* distance from the player's axis to the real visible surface in front (round or slanted shapes are not boxes) */
const _cr = new THREE.Raycaster(), _co = new THREE.Vector3(), _cdir = new THREE.Vector3();
function clingGap() {
  const cl = P.cling; let best = PRAD;
  _cdir.set(cl.nx, 0, cl.nz); let found = false, m = 9;
  for (const hh of [0.25, 0.65, 1.05]) {
    _co.set(P.pos.x, P.pos.y + hh * SC, P.pos.z);
    _cr.set(_co, _cdir); _cr.far = 1.2;
    const h = _cr.intersectObjects(level.solids, false)[0];
    if (h && h.distance < m) { m = h.distance; found = true; }
  }
  return found ? m : best;
}
function wallYaw() { return Math.atan2(-P.cling.nx, -P.cling.nz); }
function placeAvatar(av, pos, yaw) {
  av.root.position.copy(pos);
  av.root.rotation.y = yaw;
  av.root.updateMatrixWorld(true);
}
/* the stickman may touch walls and objects but never sink into them: measure its real shape and nudge the player out */
const _bb = new THREE.Box3(), _mb = new THREE.Box3();
function avatarBox(av) {
  _bb.makeEmpty();
  for (const m of av.meshes) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); _mb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); _bb.union(_mb); }
  return _bb;
}
function pushOutAvatar(av, yaw) {
  const TOL = 0.012;
  for (let it = 0; it < 8; it++) {
    placeAvatar(av, avPos(), yaw);
    const b = avatarBox(av); let moved = false;
    for (const c of level.colliders) {
      if (b.max.x <= c.minX + TOL || b.min.x >= c.maxX - TOL || b.max.z <= c.minZ + TOL || b.min.z >= c.maxZ - TOL) continue;
      if (b.max.y <= c.minY + TOL || b.min.y >= c.maxY - 0.03) continue;
      const d = [[b.max.x - c.minX, -1, 0], [c.maxX - b.min.x, 1, 0], [b.max.z - c.minZ, 0, -1], [c.maxZ - b.min.z, 0, 1]].sort((u, v) => u[0] - v[0])[0];
      P.pos.x += d[1] * (d[0] + 0.004); P.pos.z += d[2] * (d[0] + 0.004); moved = true; break;
    }
    if (!moved) break;
  }
  placeAvatar(av, avPos(), yaw);
}
function avatarCenter(av, out = new THREE.Vector3()) { return av.parts.torso.getWorldPosition(out); }
function setAvatarsVisible(v) { if (S.rd) for (const h of S.rd.hiders) if (h.av) h.av.root.visible = v && h.av.root.parent === scene; }

/* ---- painting ---- */
const paint = {
  tool: 'brush', color: [230, 60, 60], auto: true, size: 0.03, recent: [], altDrop: false,
  undo: [], stroking: false, last: null, orbit: { yaw: 0, pitch: 0.15, dist: 1.7 }, dragging: null,
};
function rgb(c) { return `rgb(${c[0]},${c[1]},${c[2]})`; }
function hex(c) { return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); }
function showSwatch(c) { $('#swatch').style.background = rgb(c); }
function setColor(c, remember = true) {
  paint.color = c; showSwatch(c);
  if (!remember) return;
  const key = c.join(',');
  paint.recent = paint.recent.filter((r) => r.join(',') !== key);
  paint.recent.unshift(c); paint.recent = paint.recent.slice(0, 8);
  const box = $('#recent'); box.innerHTML = '';
  paint.recent.forEach((r) => {
    const b = document.createElement('button'); b.className = 'chip'; b.style.background = rgb(r); b.title = hex(r);
    b.onclick = () => { setAuto(false); paint.color = r; showSwatch(r); };
    box.appendChild(b);
  });
}
function setAuto(v) { paint.auto = v; $('#auto').checked = v; }
function stampAt(av, px, py, mesh, c) {
  const u = mesh.userData;
  const rx = paint.size * INNER / (u.C * S_AV), ry = paint.size * INNER / (u.L * S_AV);
  const col = Math.floor(px / TILE), row = Math.floor(py / TILE);
  const ctx = av.ctx;
  ctx.save();
  ctx.beginPath(); ctx.rect(col * TILE + PADT, row * TILE + PADT, INNER, INNER); ctx.clip();
  const s = `${c[0]},${c[1]},${c[2]}`;
  for (const ox of [0, -INNER, INNER]) {
    ctx.save(); ctx.translate(px + ox, py); ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(${s},1)`); g.addColorStop(0.75, `rgba(${s},1)`); g.addColorStop(1, `rgba(${s},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  return rx;
}
function pushUndo(av) {
  paint.undo.push(av.ctx.getImageData(0, 0, ATLAS, ATLAS));
  if (paint.undo.length > 8) paint.undo.shift();
}
function doUndo() {
  const av = S.rd && S.rd.cur && S.rd.cur.av; if (!av || !paint.undo.length) return;
  av.ctx.putImageData(paint.undo.pop(), 0, 0); av.tex.needsUpdate = true;
}
function resetPaint() {
  const av = S.rd.cur.av; pushUndo(av);
  av.ctx.fillStyle = '#f4f4f4'; av.ctx.fillRect(0, 0, ATLAS, ATLAS); paintEyes(av);
}

/* backdrop = what is behind the figure (scene rendered without avatars): used by the dropper and the auto colour */
const bd = { rt: null, buf: null, w: 0, h: 0, ok: false };
function captureBD() {
  const w = renderer.domElement.width, h = renderer.domElement.height;
  if (!bd.rt || bd.w !== w || bd.h !== h) {
    if (bd.rt) bd.rt.dispose();
    bd.rt = new THREE.WebGLRenderTarget(w, h); bd.buf = new Uint8Array(w * h * 4); bd.w = w; bd.h = h;
  }
  setAvatarsVisible(false);
  renderer.setRenderTarget(bd.rt); renderer.render(scene, camera); renderer.setRenderTarget(null);
  renderer.readRenderTargetPixels(bd.rt, 0, 0, w, h, bd.buf);
  setAvatarsVisible(true);
  bd.ok = true;
}
function sampleBD(cx, cy, rad = 1) {
  if (!bd.ok) return [128, 128, 128];
  const px = Math.round(cx / window.innerWidth * bd.w), py = bd.h - 1 - Math.round(cy / window.innerHeight * bd.h);
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) {
    const X = clamp(px + x, 0, bd.w - 1), Y = clamp(py + y, 0, bd.h - 1), i = (Y * bd.w + X) * 4;
    r += bd.buf[i]; g += bd.buf[i + 1]; b += bd.buf[i + 2]; n++;
  }
  return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}
let bdTimer = 0;
function scheduleBD() { clearTimeout(bdTimer); bdTimer = setTimeout(() => { if (S.phase === 'hide' && S.rd.mode === 'paint') captureBD(); }, 140); }

function avatarHit(ev) {
  const av = S.rd.cur.av;
  const ndc = new THREE.Vector2(ev.clientX / window.innerWidth * 2 - 1, -(ev.clientY / window.innerHeight) * 2 + 1);
  _ray.setFromCamera(ndc, camera);
  return _ray.intersectObjects(av.meshes, false)[0] || null;
}
function strokeTo(ev, hit) {
  const av = S.rd.cur.av, mesh = hit.object;
  const c = paint.auto ? sampleBD(ev.clientX, ev.clientY) : paint.color;
  if (paint.auto) { paint.color = c; showSwatch(c); }
  const px = hit.uv.x * ATLAS, py = (1 - hit.uv.y) * ATLAS;
  let rx = 4;
  if (paint.last && paint.last.mesh === mesh && Math.abs(paint.last.px - px) < INNER / 2) {
    const dx = px - paint.last.px, dy = py - paint.last.py, dist = Math.hypot(dx, dy);
    rx = mesh.userData.C ? paint.size * INNER / (mesh.userData.C * S_AV) : 4;
    const step = Math.max(2, rx * 0.22), n = Math.min(40, Math.floor(dist / step));
    for (let i = 1; i < n; i++) stampAt(av, paint.last.px + dx * i / n, paint.last.py + dy * i / n, mesh, c);
  }
  stampAt(av, px, py, mesh, c);
  paint.last = { mesh, px, py };
  av.tex.needsUpdate = true;
  if (Math.random() < 0.15) sfx.paint();
}
function bucketFill(ev) {
  const av = S.rd.cur.av;
  const c = paint.auto ? sampleBD(ev.clientX, ev.clientY, 3) : paint.color;
  pushUndo(av);
  av.ctx.fillStyle = rgb(c); av.ctx.fillRect(0, 0, ATLAS, ATLAS); paintEyes(av);
  if (paint.auto) { paint.color = c; showSwatch(c); }
}
function pickColor(ev) {
  const c = sampleBD(ev.clientX, ev.clientY, 1);
  setAuto(false); setColor(c); sfx.pick();
  toast(T('toast.copied', { hex: hex(c) }), 1100);
}
function updateCursor(ev) {
  const bc = $('#brushcursor'), lp = $('#loupe');
  bc.style.left = ev.clientX + 'px'; bc.style.top = ev.clientY + 'px';
  if (!(S.phase === 'hide' && S.rd.mode === 'paint')) return;
  const dropper = paint.tool === 'drop' || paint.altDrop;
  const under = sampleBD(ev.clientX, ev.clientY, 1);
  bc.classList.toggle('on', !dropper);
  lp.classList.toggle('on', dropper);
  if (dropper) {
    lp.style.left = ev.clientX + 'px'; lp.style.top = ev.clientY + 'px';
    $('#loupe-c').style.background = rgb(under); $('#loupe-t').textContent = hex(under);
    canvas.style.cursor = 'crosshair';
  } else {
    const c = paint.auto ? under : paint.color;
    bc.style.background = `rgba(${c[0]},${c[1]},${c[2]},0.55)`;
    if (paint.auto && !paint.stroking) showSwatch(under);
    canvas.style.cursor = 'none';
  }
}

/* ============================ paint camera ============================ */
const _t = new THREE.Vector3();
function paintCamera() {
  const av = S.rd.cur.av, o = paint.orbit;
  avatarCenter(av, _t);
  const dir = new THREE.Vector3(Math.sin(o.yaw) * Math.cos(o.pitch), Math.sin(o.pitch), Math.cos(o.yaw) * Math.cos(o.pitch)).normalize();
  let d = o.dist;
  _ray.set(_t, dir); _ray.far = d + 0.3;
  const h = _ray.intersectObjects(level.solids, false)[0];
  _ray.far = Infinity;
  if (h) d = Math.max(0.45, Math.min(d, h.distance - 0.2));
  camera.position.copy(_t).addScaledVector(dir, d);
  camera.lookAt(_t.x, _t.y - 0.1 * d, _t.z); // figure sits a bit higher, clear of the toolbar
  const px = paint.size * (window.innerHeight / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * d);
  const bc = $('#brushcursor'); bc.style.width = bc.style.height = Math.max(6, px * 2) + 'px';
}
function placePoses() { $('#poses').style.bottom = ($('#toolbar').offsetHeight + 22) + 'px'; }
window.addEventListener('resize', () => { if (S.rd && S.rd.mode === 'paint') placePoses(); });
function setPose(key) {
  const cur = S.rd.cur; applyPose(cur.av, key); cur.pose = key;
  if (S.rd.mode === 'paint') pushOutAvatar(cur.av, cur.av.yaw ?? P.yaw);
  document.querySelectorAll('#poses .pose').forEach((b) => b.classList.toggle('sel', b.dataset.pose === key));
  if (S.rd.mode === 'paint') { paintCamera(); captureBD(); }
}
function cyclePose(d) {
  const i = POSE_KEYS.indexOf(S.rd.cur.pose || 'stand');
  setPose(POSE_KEYS[(i + d + POSE_KEYS.length) % POSE_KEYS.length]);
}
function rotateAvatar(d) {
  const cur = S.rd.cur; cur.av.yaw = (cur.av.yaw ?? P.yaw) + d;
  pushOutAvatar(cur.av, cur.av.yaw);
  captureBD();
}
function enterPaint() {
  const rd = S.rd, cur = rd.cur, av = cur.av;
  P.pop = 0; wasCling = !!P.cling; av.root.scale.set(1, 1, 1);
  const cl = P.cling;
  if (cl) { av.yaw = wallYaw() + Math.PI; if (!cur.pose || cur.pose === 'stand') setPose('star'); } // back against the wall, arms spread
  else if (av.yaw === undefined) av.yaw = P.yaw;
  applyPose(av, cur.pose || 'stand');
  pushOutAvatar(av, av.yaw);
  scene.add(av.root); rd.avatarOn = true;
  rd.mode = 'paint';
  if (document.pointerLockElement) document.exitPointerLock();
  paint.orbit.yaw = cl ? wallYaw() : P.yaw; paint.orbit.pitch = 0.12; paint.orbit.dist = 1.7; $('#zoom').value = 1.7;
  paintCamera();
  captureBD();
  $('#toolbar').classList.add('on'); $('#poses').classList.add('on'); $('#brushcursor').classList.add('on');
  placePoses();
  $('#crosshair').classList.remove('on'); $('#lockhint').classList.remove('on');
  updateHint();
}
function exitPaint() {
  const rd = S.rd;
  rd.mode = 'walk';
  $('#toolbar').classList.remove('on'); $('#poses').classList.remove('on'); $('#brushcursor').classList.remove('on'); $('#loupe').classList.remove('on');
  canvas.style.cursor = '';
  $('#crosshair').classList.add('on');
  if (!noLock && canvas.requestPointerLock) canvas.requestPointerLock();
  updateHint();
}

/* ============================ UI helpers ============================ */
function showScreen(id) { document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === id)); }
function hud(on) { $('#hud').classList.toggle('on', on); $('#pausebtn').classList.toggle('on', on); }
function updateHint() {
  const rd = S.rd; const h = $('#hint'); let k = null;
  if (S.phase === 'hide') k = rd.mode === 'walk' ? 'hint.walk' : 'hint.paint';
  else if (S.phase === 'hunt') k = 'hint.hunt';
  if (k) { h.innerHTML = T(k + (IS_TOUCH ? 'Touch' : '')); h.classList.add('on'); } else h.classList.remove('on');
}
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function flash(kind) { const f = $('#flash'); f.className = ''; void f.offsetWidth; f.className = kind; }
let toastT = 0;
function toast(msg, ms = 1800) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
function esc(s) { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ============================ menu ============================ */
function renderPlayers() {
  const box = $('#plist'); box.innerHTML = '';
  S.names.forEach((n, i) => {
    const row = document.createElement('div'); row.className = 'prow';
    const dot = document.createElement('span'); dot.className = 'pdot'; dot.style.background = PCOL[i];
    const inp = document.createElement('input'); inp.type = 'text'; inp.value = n; inp.placeholder = T('player.default', { n: i + 1 }); inp.maxLength = 14; inp.oninput = () => { S.names[i] = inp.value; };
    const rm = document.createElement('button'); rm.className = 'rm'; rm.textContent = 'x'; rm.title = T('menu.remove'); rm.disabled = S.names.length <= 3;
    rm.onclick = () => { S.names.splice(i, 1); renderPlayers(); };
    row.append(dot, inp, rm); box.appendChild(row);
  });
  $('#addp').disabled = S.names.length >= 8;
}
function startMenu() {
  S.phase = 'menu'; music.tempo = 116;
  setLevel(buildLevel(THEME_LIST[Math.floor(Math.random() * THEME_LIST.length)], Math.floor(Math.random() * 1e9)));
  const sp = level.spawns[Math.floor(Math.random() * level.spawns.length)];
  menuCam = { x: sp.x, z: sp.z, yaw: Math.random() * 6 };
  hud(false); $('#toolbar').classList.remove('on'); $('#poses').classList.remove('on'); $('#brushcursor').classList.remove('on'); $('#loupe').classList.remove('on'); $('#crosshair').classList.remove('on'); updateHint();
  renderPlayers();
  $('#htime').value = S.hideTime; $('#htimev').textContent = S.hideTime + ' s';
  showScreen('scr-menu');
}

/* ============================ game flow ============================ */
function startGame() {
  const names = S.names.map((n, i) => (n || '').trim() || T('player.default', { n: i + 1 }));
  const seen = {};
  S.players = names.map((n, i) => { seen[n] = (seen[n] || 0) + 1; return { name: seen[n] > 1 ? n + ' ' + seen[n] : n, score: 0, color: PCOL[i] }; });
  try { localStorage.setItem('camoclash', JSON.stringify({ names: S.names, hideTime: S.hideTime })); } catch (e) { /* ignore */ }
  newMatch();
  startRound();
}
/* a match is always 4 rounds, on 4 different random maps; with 5+ players only 4 of them hunt */
const MATCH_ROUNDS = 4;
function newMatch() {
  const n = S.players.length;
  S.round = 0;
  S.matchThemes = THEME_LIST.includes(S.mapChoice) ? Array(MATCH_ROUNDS).fill(S.mapChoice) : shuffle(THEME_LIST.slice()).slice(0, MATCH_ROUNDS);
  const order = shuffle(S.players.map((_, i) => i));
  S.hunters = []; for (let i = 0; i < MATCH_ROUNDS; i++) S.hunters.push(order[i % n]);
}
function nextTheme() {
  if (!S.themeQueue.length) {
    S.themeQueue = shuffle(THEME_LIST.slice());
    if (S.themeQueue[S.themeQueue.length - 1] === S.lastTheme) S.themeQueue.reverse();
  }
  S.lastTheme = S.themeQueue.pop();
  return S.lastTheme;
}
function startRound() {
  const n = S.players.length, hunter = S.hunters[S.round];
  const hiders = [];
  for (let k = 1; k < n; k++) hiders.push({ pi: (hunter + k) % n, av: null, pos: null, yaw: 0, pose: 'stand', found: false, foundAt: 0 });
  const theme = S.matchThemes[S.round];
  setLevel(buildLevel(theme, Math.floor(Math.random() * 1e9), n >= 6 ? 6 : 4)); // 4 rooms up to 5 players, 6 rooms from 6 players
  S.rd = {
    hunter, hiders, theme, hideIdx: 0, mode: 'walk', cur: null, avatarOn: false,
    huntTime: 60 + 25 * hiders.length, tries: 3 * hiders.length, triesLeft: 0, deadline: 0, huntStart: 0, usedSpawns: [], fx: [], revealIdx: 0, revealList: [],
  };
  S.phase = 'intro';
  hud(false); updateHint(); $('#crosshair').classList.remove('on'); $('#toolbar').classList.remove('on'); $('#poses').classList.remove('on');
  const hn = S.players[hunter].name;
  $('#intro-round').textContent = T('intro.round', { n: S.round + 1, m: MATCH_ROUNDS });
  $('#intro-map').textContent = T('theme.' + theme);
  $('#intro-text').innerHTML = T('intro.hiders', { s: S.hideTime });
  $('#intro-hunter').textContent = hn;
  const sp = level.spawns[Math.floor(Math.random() * level.spawns.length)];
  menuCam = { x: sp.x, z: sp.z, yaw: Math.random() * 6 };
  showScreen('scr-intro');
}
function handoverHide(k) {
  const rd = S.rd; rd.hideIdx = k; S.phase = 'handover';
  const h = rd.hiders[k], pl = S.players[h.pi];
  hud(false); $('#crosshair').classList.remove('on');
  $('#ho-kicker').textContent = T('ho.hideKicker', { k: k + 1, n: rd.hiders.length });
  $('#ho-name').textContent = pl.name; $('#ho-name').style.color = pl.color;
  $('#ho-text').innerHTML = T('ho.hideText', { name: esc(pl.name), hunter: esc(S.players[rd.hunter].name) });
  $('#ho-info').innerHTML = T(IS_TOUCH ? 'ho.hideInfoTouch' : 'ho.hideInfo', { s: S.hideTime });
  $('#ho-btn').textContent = T('ho.hideBtn', { name: pl.name });
  $('#ho-btn').onclick = () => { sfx.click(); beginHide(k); };
  showScreen('scr-handover');
}

function pickSpawn(avoid = [], minDist = 0) {
  const sps = shuffle(level.spawns.slice());
  for (const sp of sps) if (avoid.every((a) => Math.hypot(a.x - sp.x, a.z - sp.z) >= minDist)) return sp;
  return sps[0];
}
function lockMouse() {
  if (noLock || !canvas.requestPointerLock) return;
  try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => { noLock = true; $('#lockhint').classList.remove('on'); toast(T('toast.nolock'), 3500); }); } catch (e) { noLock = true; }
}
function beginHide(k) {
  const rd = S.rd, cur = rd.hiders[k]; rd.cur = cur;
  if (!cur.av) cur.av = newAvatar();
  cur.pose = 'stand'; applyPose(cur.av, 'stand'); cur.av.yaw = undefined;
  const sp = pickSpawn(rd.usedSpawns, 7); rd.usedSpawns.push(sp);
  P.pos.set(sp.x, 0, sp.z); P.vy = 0; P.yaw = rand(0, 6.28); P.pitch = 0; P.crouch = false; P.eye = 1.05; P.mantle = null; P.cling = null; setBody(false);
  rd.mode = 'walk'; rd.avatarOn = true; P.climbT = 0; P.climbing = false; P.vx = 0; P.vz = 0;
  cur.av.yaw = P.yaw; placeAvatar(cur.av, P.pos, P.yaw); scene.add(cur.av.root);
  paint.undo = []; paint.last = null; paint.stroking = false;
  document.querySelectorAll('#poses .pose').forEach((b) => b.classList.toggle('sel', b.dataset.pose === 'stand'));
  S.phase = 'hide';
  rd.deadline = performance.now() + S.hideTime * 1000; rd.lastTick = -1;
  const pl = S.players[cur.pi];
  $('#hud-role').innerHTML = T('hud.hiding', { name: `<span style="color:${pl.color}">${esc(pl.name)}</span>` });
  $('#hud-info').textContent = T('theme.' + rd.theme);
  hud(true); $('#crosshair').classList.add('on'); updateHint();
  showScreen(null);
  if (!paint.recent.length) setColor(paint.color);
  lockMouse();
  camera.fov = 78; camera.updateProjectionMatrix();
}
function finishHide() {
  const rd = S.rd, cur = rd.cur;
  P.pop = 0; wasCling = false; cur.av.root.scale.set(1, 1, 1);
  if (P.cling) { cur.av.yaw = wallYaw() + Math.PI; if (!cur.pose || cur.pose === 'stand') setPose('star'); }
  applyPose(cur.av, cur.pose || 'stand');
  pushOutAvatar(cur.av, cur.av.yaw !== undefined ? cur.av.yaw : P.yaw);
  scene.remove(cur.av.root); rd.avatarOn = false;
  cur.pos = avPos().clone(); cur.yaw = cur.av.yaw !== undefined ? cur.av.yaw : P.yaw;
  P.cling = null;
  rd.mode = 'walk';
  $('#toolbar').classList.remove('on'); $('#poses').classList.remove('on'); $('#brushcursor').classList.remove('on'); $('#loupe').classList.remove('on');
  canvas.style.cursor = '';
  if (document.pointerLockElement) document.exitPointerLock();
  sfx.ok();
  if (rd.hideIdx + 1 < rd.hiders.length) handoverHide(rd.hideIdx + 1); else handoverHunt();
}
function handoverHunt() {
  const rd = S.rd; S.phase = 'handover';
  const pl = S.players[rd.hunter];
  hud(false); $('#crosshair').classList.remove('on'); updateHint();
  $('#ho-kicker').textContent = T('ho.huntKicker');
  $('#ho-name').textContent = pl.name; $('#ho-name').style.color = pl.color;
  $('#ho-text').innerHTML = T('ho.huntText', { name: esc(pl.name) });
  $('#ho-info').innerHTML = T(IS_TOUCH ? 'ho.huntInfoTouch' : 'ho.huntInfo', { time: fmtTime(rd.huntTime), tries: rd.tries, n: rd.hiders.length });
  $('#ho-btn').textContent = T('ho.huntBtn');
  $('#ho-btn').onclick = () => { sfx.click(); beginHunt(); };
  showScreen('scr-handover');
}
function makeLabel(text, color = '#ffffff', depth = true) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.font = '800 64px "Trebuchet MS",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 12; g.strokeStyle = 'rgba(0,0,0,0.85)'; g.strokeText(text, 256, 64);
  g.fillStyle = color; g.fillText(text, 256, 64);
  const tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: depth, transparent: true, fog: false }));
  sp.scale.set(1.5, 0.375, 1);
  return sp;
}
function attachLabel(h, text, color, depth) {
  const av = h.av;
  if (av.label) { av.label.visible = true; return; }
  const lab = makeLabel(text, color, depth);
  av.parts.head.getWorldPosition(_t);
  av.root.worldToLocal(_t.add(new THREE.Vector3(0, 0.4, 0)));
  lab.position.copy(_t); av.root.add(lab); av.label = lab;
}
function beginHunt() {
  const rd = S.rd;
  for (const h of rd.hiders) {
    placeAvatar(h.av, h.pos, h.yaw);
    h.av.root.visible = true; scene.add(h.av.root);
  }
  if (!rd.hunterAv) { rd.hunterAv = makeHunterAvatar(S.players[rd.hunter].color); rd.hunterAv.root.scale.setScalar(HUNTER_SCALE); }
  rd.hunterAv.hprone = false; applyPose(rd.hunterAv, 'stand');
  for (const n of ['head', 'torso', 'lL', 'lR']) rd.hunterAv.parts[n].visible = false; // first person: only arms and rifle are seen
  rd.hunterAv.gun.position.set(0.07, 0.4, 0);
  rd.bullets = []; scene.add(rd.hunterAv.root);
  const sp = pickSpawn(rd.hiders.map((h) => h.pos), 9);
  setBody(true);
  P.pos.set(sp.x, 0, sp.z);
  for (let r = 0; r < 4 && hitsAnyAt(P.pos.x, P.pos.z); r += 0.25) { // the giant needs room: step to the nearest free spot
    let ok = false;
    for (let a = 0; a < 16 && !ok; a++) { const x = sp.x + Math.cos(a * 0.3927) * r, z = sp.z + Math.sin(a * 0.3927) * r; if (!hitsAnyAt(x, z)) { P.pos.x = x; P.pos.z = z; ok = true; } }
    if (ok) break;
  } P.vy = 0; P.yaw = rand(0, 6.28); P.pitch = 0; P.crouch = false; P.eye = 1.05; P.mantle = null; P.cling = null; P.climbT = 0; music.tempo = 138;
  rd.triesLeft = rd.tries; rd.huntStart = performance.now(); rd.deadline = rd.huntStart + rd.huntTime * 1000; rd.lastTick = -1; rd.endingTries = false;
  S.phase = 'hunt';
  const pl = S.players[rd.hunter];
  $('#hud-role').innerHTML = T('hud.hunting', { name: `<span style="color:${pl.color}">${esc(pl.name)}</span>` });
  hud(true); updateHint(); renderHuntInfo();
  $('#crosshair').classList.add('on');
  showScreen(null);
  lockMouse();
}
function renderHuntInfo() {
  const rd = S.rd, found = rd.hiders.filter((h) => h.found).length;
  let dots = ''; for (let i = 0; i < rd.tries; i++) dots += `<i class="${i < rd.triesLeft ? 'full' : ''}"></i>`;
  $('#hud-info').innerHTML = `${T('hud.found')} <b>${found}/${rd.hiders.length}</b> &nbsp; ${T('hud.shots')} <span class="dots">${dots}</span>`;
}

/* ---- shooting ---- */
function shoot() {
  const rd = S.rd; if (!rd || S.phase !== 'hunt' || rd.triesLeft <= 0) return;
  _ray.setFromCamera(new THREE.Vector2(0, 0), camera);
  _ray.far = 90;
  const sHit = _ray.intersectObjects(level.solids, false)[0];
  const open = rd.hiders.filter((h) => !h.found);
  const pHit = _ray.intersectObjects(open.flatMap((h) => h.av.proxies), false)[0];
  const farPt = _ray.ray.at(70, new THREE.Vector3());
  _ray.far = Infinity;
  rd.triesLeft--;
  sfx.shot();
  const from = rd.hunterAv.muzzle.getWorldPosition(new THREE.Vector3());
  muzzleFlash(from);
  if (pHit && (!sHit || pHit.distance < sHit.distance + 0.01)) {
    const h = open.find((x) => x.av === pHit.object.userData.av);
    h.found = true; h.foundAt = (performance.now() - rd.huntStart) / 1000;
    addHalo(h.av, 0x38ff7a);
    attachLabel(h, S.players[h.pi].name, '#9dffb6', true);
    const tgt = pHit.point.clone();
    spawnBullet(from, tgt, () => { ring(avatarCenter(h.av, new THREE.Vector3()), 0x38ff7a, 1.4); sfx.hit(); });
    flash('hit'); toast(T('toast.found', { name: S.players[h.pi].name }));
  } else {
    const p = sHit ? sHit.point.clone() : farPt;
    spawnBullet(from, p, sHit ? () => { ring(p, 0xff4f4f, 0.5); sfx.miss(); } : null);
    flash('miss');
  }
  renderHuntInfo();
}
const _bm = new THREE.MeshBasicMaterial({ color: 0xfff1a8, fog: false });
const _bt = new THREE.MeshBasicMaterial({ color: 0xffb02e, transparent: true, opacity: 0.55, fog: false, depthWrite: false });
function spawnBullet(from, to, onArrive) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), _bm));
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 1.1, 8), _bt); tr.rotation.x = Math.PI / 2; tr.position.z = 0.6; g.add(tr);
  g.position.copy(from); g.lookAt(to); scene.add(g);
  const dir = to.clone().sub(from), dist = dir.length(); dir.normalize();
  let trav = 0;
  S.rd.fx.push({ obj: g, update(dt) {
    const step = 60 * dt; trav += step; g.position.addScaledVector(dir, step);
    if (trav >= dist) { if (onArrive) onArrive(); return true; }
    return false;
  } });
}
function muzzleFlash(pos) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.95, fog: false }));
  m.position.copy(pos); scene.add(m); let t = 0;
  S.rd.fx.push({ obj: m, update(dt) { t += dt; m.scale.setScalar(1 + t * 10); m.material.opacity = Math.max(0, 0.95 - t * 9); return t > 0.1; } });
}
function ring(pos, color, size) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.24, 40), new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide, depthTest: false, fog: false }));
  m.position.copy(pos); m.renderOrder = 10; scene.add(m);
  let t = 0;
  S.rd.fx.push({ obj: m, update(dt) {
    t += dt; const k = t / 0.8;
    m.scale.setScalar(1 + k * size * 4); m.material.opacity = 1 - k; m.quaternion.copy(camera.quaternion);
    return k >= 1;
  } });
}
function disposeFx(f) { scene.remove(f.obj); f.obj.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== _bt && o.material !== _bm) o.material.dispose(); }); }
function updateFx(dt) {
  const rd = S.rd; if (!rd) return;
  for (let i = rd.fx.length - 1; i >= 0; i--) {
    if (rd.fx[i].update(dt)) { disposeFx(rd.fx[i]); rd.fx.splice(i, 1); }
  }
}
function clearFx() { const rd = S.rd; if (!rd) return; rd.fx.forEach(disposeFx); rd.fx = []; }

/* ---- end of hunt, reveal, scores ---- */
function endHunt(reason) {
  const rd = S.rd; if (S.phase !== 'hunt') return;
  if (S.paused) { setTimeout(() => endHunt(reason), 300); return; }
  S.phase = 'huntEnd';
  if (document.pointerLockElement) document.exitPointerLock();
  $('#crosshair').classList.remove('on'); $('#lockhint').classList.remove('on');
  const msg = T('banner.' + reason);
  const b = $('#banner'); b.textContent = msg; b.classList.add('on');
  reason === 'all' ? sfx.hit() : sfx.end();
  setTimeout(() => { b.classList.remove('on'); startReveal(); }, 1700);
}
function startReveal() {
  const rd = S.rd;
  rd.revealList = rd.hiders.filter((h) => !h.found); rd.revealIdx = 0;
  if (!rd.revealList.length) return roundEnd();
  showReveal();
}
let revealAng = 0;
function showReveal() {
  const rd = S.rd, h = rd.revealList[rd.revealIdx], pl = S.players[h.pi];
  S.phase = 'reveal'; revealAng = Math.random() * 6; hud(false); updateHint();
  addHalo(h.av, 0xffd23f);
  attachLabel(h, pl.name, '#ffe27a', false);
  $('#rv-name').textContent = pl.name; $('#rv-name').style.color = pl.color;
  $('#rv-count').textContent = T('rv.count', { i: rd.revealIdx + 1, n: rd.revealList.length });
  $('#rv-btn').textContent = rd.revealIdx + 1 < rd.revealList.length ? T('next') : T('rv.scores');
  showScreen('scr-reveal'); sfx.ok();
}
function nextReveal() {
  const rd = S.rd; sfx.click();
  const h = rd.revealList[rd.revealIdx]; hideHalo(h.av); if (h.av.label) h.av.label.visible = false;
  rd.revealIdx++;
  if (rd.revealIdx < rd.revealList.length) showReveal(); else roundEnd();
}
function roundEnd() {
  const rd = S.rd; S.phase = 'roundend';
  const rows = [];
  let hp = 0;
  for (const h of rd.hiders) {
    if (h.found) hp += 100 + Math.round(Math.max(0, rd.huntTime - h.foundAt));
    const surv = h.found ? Math.round(h.foundAt) : rd.huntTime;
    const pts = surv + (h.found ? 0 : 50);
    S.players[h.pi].score += pts;
    rows.push({ pi: h.pi, role: T('re.hider'), res: h.found ? T('re.foundAt', { s: Math.round(h.foundAt) }) : T('re.never'), pts });
  }
  S.players[rd.hunter].score += hp;
  rows.unshift({ pi: rd.hunter, role: T('re.hunter'), res: T('re.huntRes', { f: rd.hiders.filter((h) => h.found).length, n: rd.hiders.length }), pts: hp });
  const tb = $('#re-rows'); tb.innerHTML = '';
  for (const r of rows) {
    const pl = S.players[r.pi];
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><span class="pdot" style="background:${pl.color}"></span>${esc(pl.name)}</td><td>${r.role}</td><td>${r.res}</td><td class="num">+${r.pts}</td><td class="num tot">${pl.score}</td>`;
    tb.appendChild(tr);
  }
  const last = S.round + 1 >= MATCH_ROUNDS;
  $('#re-title').textContent = T('re.title', { n: S.round + 1 });
  $('#re-next').textContent = last ? T('re.final') : T('re.next');
  $('#re-next').onclick = () => { sfx.click(); S.round++; last ? finalScreen() : startRound(); };
  $('#re-end').style.display = last ? 'none' : '';
  hud(false); showScreen('scr-roundend');
  for (const h of rd.hiders) scene.remove(h.av.root);
  if (rd.hunterAv) scene.remove(rd.hunterAv.root);
  clearFx(); music.tempo = 116;
}
function finalScreen() {
  S.phase = 'final';
  const sorted = S.players.slice().sort((a, b) => b.score - a.score);
  const box = $('#fin-list'); box.innerHTML = '';
  sorted.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'frow' + (i === 0 ? ' gold' : i === 1 ? ' silver' : i === 2 ? ' bronze' : '');
    d.innerHTML = `<span class="pos">${i + 1}</span><span class="pdot" style="background:${p.color}"></span><span class="fn">${esc(p.name)}</span><span class="fs">${p.score}</span>`;
    box.appendChild(d);
  });
  $('#fin-win').textContent = sorted[0].name;
  showScreen('scr-final'); [523, 659, 784, 1047, 1319].forEach((f, i) => beep(f, 0.2, 'triangle', 0.1, i * 0.1));
}

/* ============================ pause ============================ */
let pauseAt = 0;
function pauseGame() {
  if (S.paused || !(S.phase === 'hide' || S.phase === 'hunt')) return;
  S.paused = true; pauseAt = performance.now();
  if (document.pointerLockElement) document.exitPointerLock();
  for (const k in keys) keys[k] = false;
  resetJoy(); paint.stroking = false; paint.last = null; paint.altDrop = false;
  $('#lockhint').classList.remove('on'); $('#loupe').classList.remove('on');
  try { if (actx) actx.suspend(); } catch (e) { /* ignore */ }
  armPauseButtons();
  showScreen('scr-pause');
}
function resumeGame() {
  if (!S.paused) return;
  const rd = S.rd, d = performance.now() - pauseAt;
  S.paused = false; rd.deadline += d; if (rd.huntStart) rd.huntStart += d;
  try { if (actx) actx.resume(); } catch (e) { /* ignore */ }
  showScreen(null);
  if (S.phase === 'hide' && rd.mode === 'paint') $('#brushcursor').classList.add('on');
  if (!noLock && (S.phase === 'hunt' || (S.phase === 'hide' && rd.mode === 'walk'))) lockMouse();
}
/* throw away the running round and every trace of it */
function teardownRound() {
  const rd = S.rd;
  if (rd) { for (const h of rd.hiders) if (h.av) scene.remove(h.av.root); if (rd.hunterAv) scene.remove(rd.hunterAv.root); clearFx(); }
  if (document.pointerLockElement) document.exitPointerLock();
  S.paused = false;
  try { if (actx) actx.resume(); } catch (e) { /* ignore */ }
  for (const id of ['#toolbar', '#poses', '#brushcursor', '#loupe', '#crosshair', '#lockhint', '#banner']) $(id).classList.remove('on');
  canvas.style.cursor = '';
  for (const k in keys) keys[k] = false;
  resetJoy(); P.cling = null; P.mantle = null; P.crouch = false; P.vx = P.vz = 0; setBody(false);
  hud(false);
}
let sureTimer = 0;
function askSure(btn, fn) {
  if (btn.dataset.sure === '1') { clearTimeout(sureTimer); fn(); return; }
  document.querySelectorAll('#scr-pause .btn').forEach((b) => { b.dataset.sure = ''; });
  const was = btn.textContent; btn.dataset.sure = '1'; btn.textContent = T('pause.sure');
  clearTimeout(sureTimer); sureTimer = setTimeout(() => { btn.dataset.sure = ''; btn.textContent = was; }, 2600);
}
function armPauseButtons() {
  document.querySelectorAll('#scr-pause .btn').forEach((b) => { b.dataset.sure = ''; });
  applyDom();
}
$('#pa-resume').onclick = () => { sfx.click(); resumeGame(); };
$('#pa-round').onclick = (e) => askSure(e.currentTarget, () => { teardownRound(); startRound(); });
$('#pa-all').onclick = (e) => askSure(e.currentTarget, () => { teardownRound(); S.players.forEach((p) => { p.score = 0; }); newMatch(); startRound(); });
$('#pa-menu').onclick = (e) => askSure(e.currentTarget, () => { teardownRound(); startMenu(); });
$('#pausebtn').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); pauseGame(); });

/* ============================ input ============================ */
function setTool(t) {
  paint.tool = t;
  document.querySelectorAll('#toolbar .tool').forEach((b) => b.classList.toggle('sel', b.dataset.tool === t));
}
window.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') return;
  if (e.code === 'KeyP' || (e.code === 'Escape' && !(S.phase === 'hide' && S.rd && S.rd.mode === 'paint'))) {
    if (S.paused) resumeGame(); else pauseGame();
    return;
  }
  if (S.paused) { if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); return; }
  if (e.key === 'Alt') { e.preventDefault(); if (!paint.altDrop) { paint.altDrop = true; if (S.phase === 'hide' && S.rd.mode === 'paint') { $('#brushcursor').classList.remove('on'); $('#loupe').classList.add('on'); } } return; }
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && S.phase !== 'menu') e.preventDefault();
  const rd = S.rd;
  if (S.phase === 'hide') {
    if (e.code === 'KeyC' && rd.mode === 'walk') toggleCrouch();
    if (e.code === 'KeyE' && rd.mode === 'walk') toggleCling();
    if (e.code === 'KeyF') { if (rd.mode === 'walk') enterPaint(); else exitPaint(); }
    if (e.code === 'Escape' && rd.mode === 'paint') exitPaint();
    if (e.code === 'Enter') finishHide();
    if (rd.mode === 'paint') {
      if (e.code === 'KeyB' || e.code === 'Digit1') setTool('brush');
      if (e.code === 'Digit2') setTool('drop');
      if (e.code === 'Digit3') setTool('bucket');
      if (e.code === 'BracketLeft') { paint.size = clamp(paint.size - 0.004, 0.008, 0.08); $('#bsize').value = paint.size; }
      if (e.code === 'BracketRight') { paint.size = clamp(paint.size + 0.004, 0.008, 0.08); $('#bsize').value = paint.size; }
      if (e.code === 'KeyZ' && (e.ctrlKey || e.metaKey)) doUndo();
      if (e.code === 'KeyQ') rotateAvatar(0.2);
      if (e.code === 'KeyE') rotateAvatar(-0.2);
      if (e.code === 'KeyR') cyclePose(e.shiftKey ? -1 : 1);
    }
  } else if (S.phase === 'hunt') {
    if (e.code === 'KeyC') toggleCrouch();
  } else if (S.phase === 'reveal') {
    if (e.code === 'Space' || e.code === 'Enter') nextReveal();
  }
});
window.addEventListener('keyup', (e) => {
  if (e.key === 'Alt') {
    paint.altDrop = false;
    if (S.phase === 'hide' && S.rd.mode === 'paint' && paint.tool !== 'drop') { $('#loupe').classList.remove('on'); $('#brushcursor').classList.add('on'); }
    return;
  }
  keys[e.code] = false;
});
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#toolbar,#poses') && e.target.blur) e.target.blur(); });
document.addEventListener('change', (e) => { if (e.target.blur && e.target.type !== 'text') e.target.blur(); });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; paint.altDrop = false; });

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  const need = !locked && !noLock && !S.paused && ((S.phase === 'hunt') || (S.phase === 'hide' && S.rd.mode === 'walk'));
  if (need) pauseGame(); // Esc (or alt-tab) frees the mouse: show the pause menu
});
document.addEventListener('pointerlockerror', () => {
  noLock = true; $('#lockhint').classList.remove('on');
  toast(T('toast.nolock'), 4000);
});
document.addEventListener('mousemove', (e) => {
  if (!locked) return;
  if ((S.phase === 'hunt') || (S.phase === 'hide' && S.rd.mode === 'walk')) {
    P.yaw -= e.movementX * 0.0022; P.pitch = clamp(P.pitch - e.movementY * 0.0022, -1.5, 1.5);
  }
});
$('#lockhint').addEventListener('click', () => {
  canvas.requestPointerLock();
  setTimeout(() => { if (!locked) { noLock = true; $('#lockhint').classList.remove('on'); toast(T('toast.nolock'), 4000); } }, 700);
});

let lookDrag = null;
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (S.phase === 'hunt' || (S.phase === 'hide' && S.rd.mode === 'walk')) {
    if (locked) { if (S.phase === 'hunt' && e.button === 0) shoot(); return; }
    if (noLock) { lookDrag = { x: e.clientX, y: e.clientY, moved: 0 }; canvas.setPointerCapture(e.pointerId); }
    else lockMouse();
    return;
  }
  if (S.phase !== 'hide') return;
  const rd = S.rd;
  // paint mode
  canvas.setPointerCapture(e.pointerId);
  if (e.button === 2 || (e.button === 0 && (paint.tool === 'drop' || paint.altDrop))) { paint.picking = true; updateCursor(e); return; }
  if (e.button !== 0) return;
  const hit = avatarHit(e);
  if (hit && paint.tool === 'bucket') { bucketFill(e); return; }
  if (hit && paint.tool === 'brush') { pushUndo(rd.cur.av); paint.stroking = true; paint.last = null; strokeTo(e, hit); return; }
  paint.dragging = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointermove', (e) => {
  if (lookDrag) {
    const dx = e.clientX - lookDrag.x, dy = e.clientY - lookDrag.y;
    lookDrag.moved += Math.abs(dx) + Math.abs(dy); lookDrag.x = e.clientX; lookDrag.y = e.clientY;
    P.yaw -= dx * 0.0035; P.pitch = clamp(P.pitch - dy * 0.0035, -1.5, 1.5);
    return;
  }
  if (S.phase !== 'hide' || S.rd.mode !== 'paint') return;
  updateCursor(e);
  if (paint.stroking) { const hit = avatarHit(e); if (hit) strokeTo(e, hit); else paint.last = null; return; }
  if (paint.dragging) {
    const o = paint.orbit;
    o.yaw -= (e.clientX - paint.dragging.x) * 0.006; o.pitch = clamp(o.pitch + (e.clientY - paint.dragging.y) * 0.005, -0.6, 1.3);
    paint.dragging = { x: e.clientX, y: e.clientY };
  }
});
function endPointer(e) {
  if (lookDrag) { const ld = lookDrag; lookDrag = null; if (S.phase === 'hunt' && ld.moved < 6 && e.button === 0) shoot(); return; }
  if (S.phase !== 'hide' || S.rd.mode !== 'paint') return;
  if (paint.picking) {
    paint.picking = false; pickColor(e);
    if (paint.tool === 'drop') setTool('brush');
    updateCursor(e);
    if (!paint.altDrop && !paint.keepLoupe) $('#loupe').classList.remove('on');
    return;
  }
  const wasDrag = !!paint.dragging;
  paint.stroking = false; paint.last = null; paint.dragging = null;
  if (wasDrag) { paintCamera(); captureBD(); }
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  if (S.phase !== 'hide' || S.rd.mode !== 'paint') return;
  e.preventDefault();
  paint.orbit.dist = clamp(paint.orbit.dist * (e.deltaY > 0 ? 1.1 : 0.9), 0.5, 4); $('#zoom').value = paint.orbit.dist;
  scheduleBD();
}, { passive: false });

/* ============================ buttons ============================ */
$('#addp').onclick = () => { if (S.names.length < 8) { S.names.push(''); renderPlayers(); } };
$('#htime').oninput = (e) => { S.hideTime = +e.target.value; $('#htimev').textContent = S.hideTime + ' s'; };
$('#start').onclick = () => { sfx.click(); startGame(); };
$('#intro-btn').onclick = () => { sfx.click(); handoverHide(0); };
$('#rv-btn').onclick = nextReveal;
$('#re-end').onclick = () => { sfx.click(); S.round++; finalScreen(); };
$('#fin-again').onclick = () => { sfx.click(); startMenu(); };
$('#mute').onclick = () => { muted = !muted; ac(); if (master) master.gain.value = muted ? 0 : 1; updateAudioBtn(); };
document.querySelectorAll('#toolbar .tool').forEach((b) => { b.onclick = () => { sfx.click(); setTool(b.dataset.tool); }; });
document.querySelectorAll('#poses .pose').forEach((b) => { b.onclick = () => { sfx.click(); setPose(b.dataset.pose); }; });
$('#rotl').onclick = () => rotateAvatar(0.3);
$('#rotr').onclick = () => rotateAvatar(-0.3);
$('#auto').onchange = (e) => { paint.auto = e.target.checked; };
$('#bsize').oninput = (e) => { paint.size = +e.target.value; paintCamera(); };
$('#zoom').oninput = (e) => { paint.orbit.dist = +e.target.value; paintCamera(); scheduleBD(); };
$('#undo').onclick = doUndo;
$('#reset').onclick = () => { if (S.phase === 'hide') resetPaint(); };
$('#walk').onclick = () => { if (S.phase === 'hide' && S.rd.mode === 'paint') exitPaint(); };
$('#done').onclick = () => { if (S.phase === 'hide') finishHide(); };

/* ============================ touch controls (tablet) ============================ */
function resetJoy() { joy.id = null; joy.x = joy.y = joy.mag = 0; $('#joy').classList.remove('on'); }
let touchMode = '';
function syncTouch() {
  let m = '';
  if (IS_TOUCH) { if (S.phase === 'hunt') m = 'hunt'; else if (S.phase === 'hide' && S.rd.mode === 'walk') m = 'walk'; }
  if (m === touchMode) return;
  touchMode = m;
  const el = $('#touch');
  el.classList.toggle('on', !!m); el.classList.toggle('hunt', m === 'hunt'); el.classList.toggle('walk', m === 'walk');
  if (!m) { resetJoy(); keys.Space = false; }
}
(function initTouch() {
  const jz = $('#joyzone'), lz = $('#lookzone'), R = 56;
  jz.addEventListener('pointerdown', (e) => {
    if (joy.id !== null) return;
    joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; jz.setPointerCapture(e.pointerId);
    const j = $('#joy'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.classList.add('on');
    $('#joyknob').style.transform = 'translate(0,0)';
  });
  jz.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joy.id) return;
    let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const l = Math.hypot(dx, dy);
    if (l > R) { dx = dx / l * R; dy = dy / l * R; }
    joy.x = dx / R; joy.y = -dy / R; joy.mag = Math.hypot(joy.x, joy.y);
    $('#joyknob').style.transform = `translate(${dx}px,${dy}px)`;
  });
  const jend = (e) => { if (e.pointerId === joy.id) resetJoy(); };
  jz.addEventListener('pointerup', jend); jz.addEventListener('pointercancel', jend);
  let lid = null, lx = 0, ly = 0;
  lz.addEventListener('pointerdown', (e) => { if (lid !== null) return; lid = e.pointerId; lx = e.clientX; ly = e.clientY; lz.setPointerCapture(e.pointerId); });
  lz.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lid) return;
    P.yaw -= (e.clientX - lx) * 0.005; P.pitch = clamp(P.pitch - (e.clientY - ly) * 0.005, -1.2, 1.2);
    lx = e.clientX; ly = e.clientY;
  });
  const lend = (e) => { if (e.pointerId === lid) lid = null; };
  lz.addEventListener('pointerup', lend); lz.addEventListener('pointercancel', lend);
  const press = (id, fn) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); fn(true); b.classList.add('down'); b.setPointerCapture(e.pointerId); }); const up = () => { fn(false); b.classList.remove('down'); }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); };
  press('#tb-jump', (d) => { keys.Space = d; });
  press('#tb-shoot', (d) => { if (d) shoot(); });
  press('#tb-prone', (d) => { if (d) toggleCrouch(); });
  press('#tb-cling', (d) => { if (d && S.phase === 'hide' && S.rd.mode === 'walk') toggleCling(); });
  press('#tb-paint', (d) => { if (d && S.phase === 'hide' && S.rd.mode === 'walk') { enterPaint(); } });
  press('#tb-done', (d) => { if (d && S.phase === 'hide') finishHide(); });
})();

/* ============================ language ============================ */
function fillMaps() {
  const sel = $('#mapsel'); sel.innerHTML = '';
  const o0 = document.createElement('option'); o0.value = ''; o0.textContent = T('menu.mapRandom'); sel.appendChild(o0);
  for (const id of THEME_LIST) { const o = document.createElement('option'); o.value = id; o.textContent = T('theme.' + id); sel.appendChild(o); }
  sel.value = S.mapChoice || '';
}
$('#mapsel').onchange = (e) => { S.mapChoice = e.target.value; };
function refreshLang() {
  applyDom(); fillMaps();
  document.querySelectorAll('#langs button').forEach((b) => b.classList.toggle('sel', b.dataset.lang === LANG));
  updateAudioBtn();
  renderPlayers();
  const p = S.phase; if (p === 'hide' || p === 'hunt') updateHint();
}
document.querySelectorAll('#langs button').forEach((b) => { b.onclick = () => { setLang(b.dataset.lang); refreshLang(); }; });

/* ============================ main loop ============================ */
let last = performance.now();
const _ctr = new THREE.Vector3();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  syncTouch();
  const rd = S.rd;
  if (S.paused) { /* frozen while paused */ } else if (S.phase === 'menu' || S.phase === 'intro') {
    menuCam.yaw += dt * 0.12;
    camera.position.set(menuCam.x, 1.7, menuCam.z); camera.rotation.set(-0.08, menuCam.yaw, 0);
    camera.fov = 70; camera.updateProjectionMatrix();
  } else if (S.phase === 'hide') {
    const left = (rd.deadline - now) / 1000;
    $('#hud-time').textContent = fmtTime(left);
    $('#hud-time').classList.toggle('low', left <= 10);
    $('#hud-bar').style.width = Math.max(0, left / S.hideTime * 100) + '%';
    if (left <= 5 && Math.ceil(left) !== rd.lastTick) { rd.lastTick = Math.ceil(left); sfx.tick(); }
    if (rd.mode === 'walk') { movePlayer(dt); updatePlayerAvatar(dt); } else paintCamera();
    if (left <= 0) finishHide();
  } else if (S.phase === 'hunt') {
    const left = (rd.deadline - now) / 1000;
    $('#hud-time').textContent = fmtTime(left);
    $('#hud-time').classList.toggle('low', left <= 15);
    $('#hud-bar').style.width = Math.max(0, left / rd.huntTime * 100) + '%';
    if (left <= 5 && Math.ceil(left) !== rd.lastTick) { rd.lastTick = Math.ceil(left); sfx.tick(); }
    movePlayer(dt); updatePlayerAvatar(dt);
    if (rd.hiders.every((h) => h.found)) endHunt('all');
    else if (left <= 0) endHunt('time');
    else if (rd.triesLeft <= 0 && !rd.endingTries) { rd.endingTries = true; setTimeout(() => { if (S.phase === 'hunt') endHunt(rd.hiders.every((h) => h.found) ? 'all' : 'tries'); }, 900); }
    updateFx(dt);
  } else if (S.phase === 'reveal') {
    const h = rd.revealList[rd.revealIdx];
    revealAng += dt * 0.5;
    avatarCenter(h.av, _ctr);
    const dir = new THREE.Vector3(Math.sin(revealAng), 0.2, Math.cos(revealAng)).normalize();
    let d = 2.0;
    _ray.set(_ctr, dir); _ray.far = d + 0.3;
    const hh = _ray.intersectObjects(level.solids, false)[0]; _ray.far = Infinity;
    if (hh) d = Math.max(0.6, Math.min(d, hh.distance - 0.25));
    camera.position.copy(_ctr).addScaledVector(dir, d); camera.lookAt(_ctr);
    camera.fov = 70; camera.updateProjectionMatrix();
    updateFx(dt);
  } else if (S.phase === 'huntEnd') {
    updateFx(dt);
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

/* ============================ boot ============================ */
applyDom(); refreshLang();
if (IS_PHONE) { document.getElementById('scr-phone').classList.add('on'); } else { startMenu(); requestAnimationFrame(frame); }
document.getElementById('scr-rotate').classList.add('ok');

window.__dbg = {
  S, P, paint, get level() { return level; }, keys, movePlayer, updatePlayerAvatar,
  loadTheme(id, n = 4) { setLevel(buildLevel(id, Math.floor(Math.random() * 1e9), n)); return level.rooms.length; },
  quick(names, hideTime) { S.names = names; S.hideTime = hideTime; startGame(); },
  enterPaint, exitPaint, finishHide, shoot, captureBD, sampleBD, strokeTo, avatarHit, paintCamera, endHunt, nextReveal, setPose, rotateAvatar,
  look(yaw, pitch) { P.yaw = yaw; P.pitch = pitch; },
  tp(x, z) { P.pos.set(x, 0, z); },
  setNoLock() { noLock = true; },
  gunInfo() { const a = S.rd.hunterAv, v = new THREE.Vector3(), h = new THREE.Vector3(); a.muzzle.getWorldPosition(v); a.parts.head.getWorldPosition(h); return { muzzle: v.toArray().map((x) => +x.toFixed(2)), head: h.toArray().map((x) => +x.toFixed(2)), cam: camera.position.toArray().map((x) => +x.toFixed(2)), pos: P.pos.toArray().map((x) => +x.toFixed(2)), gunVis: a.gun.visible, armsVis: [a.parts.aL.visible, a.parts.aR.visible] }; },
  abox() { const b = avatarBox(S.rd.cur.av); return [b.min.x, b.max.x, b.min.z, b.max.z, b.min.y, b.max.y].map((v) => +v.toFixed(3)); },
  audio() { return actx ? { state: actx.state, t: actx.currentTime, muted, gain: master && master.gain.value, music: music.on, step: music.step } : null; },
  rms() { if (!actx) return null; if (!window.__an) { window.__an = actx.createAnalyser(); window.__an.fftSize = 2048; master.connect(window.__an); } const d = new Float32Array(2048); window.__an.getFloatTimeDomainData(d); let s = 0; for (const v of d) s += v * v; return Math.sqrt(s / d.length); },
};
