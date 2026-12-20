import * as THREE from 'three';
import { mulberry, TX, toTex, col } from './textures.js';
import { TX2 } from './textures2.js';
import { THEME_LIST2, THEME_NAMES2, THEME_FN2 } from './themes2.js';

export const C = 12, H = 4.6, WT = 0.4, DOOR_H = 2.9;
export const THEME_LIST = ['library', 'arcade', 'candy', 'temple', ...THEME_LIST2];
export const THEME_NAMES = {
  library: 'Biblioteca Incantata',
  arcade: 'Sala Giochi Neon',
  candy: 'Fabbrica di Caramelle',
  temple: 'Tempio Perduto',
  ...THEME_NAMES2,
};

const lam = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, ...extra });
const solidMat = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
const glow = (color) => new THREE.MeshBasicMaterial({ color });
const T = (canvas) => toTex(canvas);
const pick = (R, arr) => arr[Math.floor(R() * arr.length)];
const rnd = (R, a, b) => a + R() * (b - a);

function rep(tex, x, y) {
  const t = tex.clone(); t.needsUpdate = true; t.repeat.set(x, y); return t;
}

/* ---------- geometry helpers ---------- */
const boxCache = new Map();
function geoBox(w, h, d, tm) {
  const key = [w, h, d, tm].map((n) => n.toFixed(3)).join(',');
  if (boxCache.has(key)) return boxCache.get(key);
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    uv.setXY(k, uv.getX(k) * faces[f][0] / tm, uv.getY(k) * faces[f][1] / tm);
  }
  boxCache.set(key, g);
  return g;
}
export function clearGeoCache() { boxCache.clear(); }

/* =====================================================================
   THEMES: materials + prop library + room recipes
   ===================================================================== */

function themeLibrary(R) {
  const wood = T(TX.planks(R, 0x7a4a22)), wood2 = T(TX.planks(R, 0xb07a3e, 48));
  const M = {
    floors: {
      wood: lam(wood), wood2: lam(wood2),
      carpet: lam(T(TX.carpet(R, 0x7a1f2b, 0xb23a48, 0xe8c070))),
      marble: lam(T(TX.checker(R, 0xefe6d6, 0x5c6b6b, 6))),
    },
    wall: lam(T(TX.stripes(R, 0x2f5a46, 0x3b6e56, 0xd9b36c, 8))),
    trim: solidMat(0x6b4222),
    ceil: lam(T(TX.plaster(R, 0xe8dcc0))),
    dkWood: solidMat(0x5a341a), wood: solidMat(0x8a5a2b), stone: lam(T(TX.bricks(R, 0xb8b2a2, 0x6a665a, 0, 6))),
    books: new THREE.MeshLambertMaterial({ map: T(TX.books(R)) }),
    books2: new THREE.MeshLambertMaterial({ map: T(TX.books(R)) }),
    leather: [solidMat(0xa8322c), solidMat(0x2f5a8a), solidMat(0x3a7a4a), solidMat(0xc9902f)],
    terracotta: solidMat(0xb5603a), leaf: [solidMat(0x2f7a38), solidMat(0x3f9a46)],
    brass: solidMat(0xd9a43a), globe: lam(T(TX.swirl(0x2f6fb3, 0x4a9a5a))), clockFace: lam(T(TX.circles(0xf3ead2, 0x222222))),
    paint: [0, 1, 2, 3, 4, 5].map(() => lam(T(TX.painting(R)))),
    bookCols: [0xb3342f, 0x2f6fb3, 0x3a9a5a, 0xd9a02f, 0x7b3fb0].map((c) => solidMat(c)),
  };
  const P = {
    shelf: { w: 2.4, d: 0.55, h: 2.7, build(L) {
      L.box(2.4, 2.7, 0.55, 0, 0, 0, M.dkWood); L.box(2.5, 0.14, 0.64, 0, 2.7, 0, M.trim);
      L.plane(2.2, 2.5, 0, 1.35, 0.28, M.books);
    } },
    island: { w: 2.4, d: 0.8, h: 2.2, build(L) {
      L.box(2.4, 2.2, 0.8, 0, 0, 0, M.dkWood); L.box(2.5, 0.12, 0.9, 0, 2.2, 0, M.trim);
      L.plane(2.2, 2.0, 0, 1.1, 0.41, M.books2); L.plane(2.2, 2.0, 0, 1.1, -0.41, M.books, Math.PI);
    } },
    table: { w: 2.0, d: 1.1, h: 0.85, build(L, R) {
      L.box(2.0, 0.1, 1.1, 0, 0.75, 0, M.wood);
      for (const sx of [-0.9, 0.9]) for (const sz of [-0.45, 0.45]) L.box(0.12, 0.75, 0.12, sx, 0, sz, M.dkWood);
      L.box(1.7, 0.12, 0.8, 0, 0.6, 0, M.dkWood);
      L.box(0.4, 0.12, 0.3, -0.5, 0.85, 0.1, pick(R, M.bookCols)); L.box(0.35, 0.1, 0.28, -0.5, 0.97, 0.1, pick(R, M.bookCols));
      L.cyl(0.12, 0.12, 0.05, 0.6, 0.85, -0.1, M.brass); L.cyl(0.03, 0.03, 0.35, 0.6, 0.9, -0.1, M.brass);
      L.box(0.3, 0.14, 0.14, 0.6, 1.2, -0.1, solidMat(0x2f7a50));
    }, colliders: [{ w: 2.0, h: 0.85, d: 1.1, x: 0, y0: 0, z: 0 }] },
    armchair: { w: 1.0, d: 1.0, h: 0.95, build(L, R) {
      const c = pick(R, M.leather);
      L.box(1.0, 0.45, 1.0, 0, 0, 0, c); L.box(1.0, 0.5, 0.25, 0, 0.45, -0.375, c);
      L.box(0.2, 0.3, 0.8, -0.4, 0.45, 0.1, c); L.box(0.2, 0.3, 0.8, 0.4, 0.45, 0.1, c);
      L.box(0.6, 0.12, 0.7, 0, 0.45, 0.1, solidMat(0xe9d6a8));
    } },
    globe: { w: 0.9, d: 0.9, h: 1.5, build(L) {
      L.cyl(0.35, 0.4, 0.1, 0, 0, 0, M.dkWood); L.cyl(0.05, 0.05, 0.7, 0, 0.1, 0, M.brass);
      L.sph(0.45, 0, 1.05, 0, M.globe); L.cyl(0.02, 0.02, 1.0, 0, 0.55, 0, M.brass);
    } },
    pillar: { w: 1.0, d: 1.0, h: H, build(L) {
      L.box(1.1, 0.35, 1.1, 0, 0, 0, M.stone, 1.5); L.cyl(0.42, 0.45, H - 0.7, 0, 0.35, 0, M.stone); L.box(1.1, 0.35, 1.1, 0, H - 0.35, 0, M.stone, 1.5);
    } },
    stack: { w: 0.6, d: 0.6, h: 0.5, build(L, R) {
      for (let i = 0; i < 4; i++) L.box(0.5 - i * 0.03, 0.12, 0.38, rnd(R, -0.04, 0.04), i * 0.125, rnd(R, -0.04, 0.04), pick(R, M.bookCols));
    } },
    clock: { w: 0.7, d: 0.5, h: 2.3, build(L) {
      L.box(0.7, 2.3, 0.5, 0, 0, 0, M.dkWood); L.plane(0.42, 0.42, 0, 1.75, 0.26, M.clockFace);
      L.box(0.3, 0.9, 0.04, 0, 0.45, 0.26, M.brass);
    } },
    plant: { w: 0.8, d: 0.8, h: 1.5, build(L, R) {
      L.cyl(0.3, 0.22, 0.5, 0, 0, 0, M.terracotta);
      for (let i = 0; i < 5; i++) L.sph(0.3, rnd(R, -0.2, 0.2), 0.8 + R() * 0.5, rnd(R, -0.2, 0.2), pick(R, M.leaf));
    } },
    rug: { w: 3.2, d: 2.2, h: 0.03, flat: true, build(L) { L.box(3.2, 0.03, 2.2, 0, 0, 0, M.floors.carpet, 2.5); } },

    lectern: { w: 0.7, d: 0.6, h: 1.3, build(L, R) {
      L.box(0.5, 1.0, 0.45, 0, 0, 0, M.dkWood); L.box(0.74, 0.08, 0.55, 0, 1.0, 0, M.wood).rotation.x = -0.35;
      L.box(0.42, 0.06, 0.34, 0, 1.12, 0, pick(R, M.bookCols)).rotation.x = -0.35;
    }, colliders: [{ w: 0.6, h: 1.3, d: 0.6, x: 0, y0: 0, z: 0 }] },
    telescope: { w: 1.2, d: 1.2, h: 2.0, build(L) {
      for (let i = 0; i < 3; i++) { const a = i * 2.094, l = L.cyl(0.03, 0.03, 1.3, Math.cos(a) * 0.28, 0, Math.sin(a) * 0.28, M.brass, 8); l.rotation.set(Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2); }
      const t = L.cyl(0.11, 0.15, 1.5, 0, 1.15, 0, M.brass, 14); t.rotation.z = 0.9; t.position.set(0.25, 1.65, 0);
      L.cyl(0.15, 0.15, 0.25, 0.25, 1.2, 0, M.dkWood, 12);
    }, colliders: [{ w: 0.7, h: 1.4, d: 0.7, x: 0, y0: 0, z: 0 }, { w: 1.2, h: 0.5, d: 0.4, x: 0.2, y0: 1.5, z: 0 }] },
    ladder: { w: 1.0, d: 0.5, h: 2.8, build(L) {
      L.box(0.08, 2.8, 0.08, -0.4, 0, 0, M.wood); L.box(0.08, 2.8, 0.08, 0.4, 0, 0, M.wood);
      for (let y = 0.3; y < 2.7; y += 0.35) L.box(0.8, 0.06, 0.1, 0, y, 0, M.wood);
    }, colliders: [{ w: 0.9, h: 2.8, d: 0.2, x: 0, y0: 0, z: 0 }] },
  };
  const recipes = [
    { floor: 'carpet', wall: [['shelf', 5], ['clock', 1], ['ladder', 1]], mid: [['island', 3], ['table', 1], ['stack', 3], ['lectern', 1]] },
    { floor: 'wood', wall: [['shelf', 3], ['clock', 1], ['plant', 2]], mid: [['rug', 1], ['table', 2], ['armchair', 3], ['globe', 1], ['telescope', 1]] },
    { floor: 'marble', wall: [['plant', 3], ['armchair', 2], ['ladder', 1]], mid: [['pillar', 4], ['globe', 1], ['rug', 1], ['stack', 2], ['lectern', 1]] },
    { floor: 'wood2', wall: [['shelf', 4], ['clock', 1]], mid: [['table', 1], ['armchair', 2], ['stack', 4], ['island', 1], ['telescope', 1]] },
  ];
  const decor = (R, room, add) => {
    for (let i = 0; i < 3; i++) add(pick(R, M.paint), 1.5, 1.05, 1.9 + R() * 0.6);
  };
  return { M, P, recipes, decor, light: { sky: 0xfff0d8, ground: 0x7a5a40, hemi: 1.15, dir: 0xffe2b0, dirI: 0.55, bg: 0x2a1a22, fog: 0x2a1a22, fogFar: 70 } };
}

function themeArcade(R) {
  const pal = [0xff2f92, 0x2ff3ff, 0xfff02f, 0x8cff3a, 0xb35cff, 0xff7a2f];
  const M = {
    floors: {
      grid: lam(T(TX.neonGrid(R, 0x14102a, 0x2ff3ff, 0xff2f92))),
      checker: lam(T(TX.checker(R, 0x1a1a38, 0x2c1f50, 8))),
      carpet: lam(T(TX.carpet(R, 0x1b0f3a, 0x5a1f8a, 0x2ff3ff))),
    },
    wall: lam(T(TX.neonWall(R, 0x16162e, 0xff2f92, 0x2ff3ff))),
    trim: glow(0x2ff3ff), ceil: lam(T(TX.plaster(R, 0x161628))),
    dark: solidMat(0x1d1d30), dark2: solidMat(0x2b2b44), steel: solidMat(0x8a90a8), black: solidMat(0x101018),
    bodies: pal.map((c) => solidMat(c, { emissive: 0x000000 })),
    glows: pal.map((c) => glow(c)),
    screens: [0, 1, 2, 3].map(() => glow(0xffffff)),
    poster: [0, 1, 2, 3, 4].map(() => glow(0xffffff)),
    pinTop: lam(T(TX.poster(R, true))),
    crates: [0, 1, 2].map(() => lam(T(TX.poster(R, true)))),
    speaker: lam(T(TX.circles(0x15151f, 0x3a3a52))),
    couch: pal.map((c) => solidMat(c)),
  };
  M.screens.forEach((m) => { m.map = T(TX.arcadeScreen(R)); m.needsUpdate = true; });
  M.poster.forEach((m) => { m.map = T(TX.poster(R, true)); m.needsUpdate = true; });
  const P = {
    cabinet: { w: 0.95, d: 0.95, h: 1.95, build(L, R) {
      const b = pick(R, M.bodies);
      L.box(0.95, 1.7, 0.8, 0, 0, -0.05, b); L.box(0.95, 0.28, 0.85, 0, 1.67, -0.03, pick(R, M.glows));
      L.plane(0.7, 0.55, 0, 1.2, 0.36, pick(R, M.screens));
      L.box(0.9, 0.1, 0.34, 0, 0.92, 0.35, M.dark2);
      L.cyl(0.025, 0.025, 0.14, -0.15, 1.0, 0.4, M.steel); L.sph(0.05, -0.15, 1.16, 0.4, pick(R, M.glows));
    }, colliders: [{ w: 0.95, h: 1.95, d: 0.95, x: 0, y0: 0, z: 0 }] },
    pinball: { w: 0.85, d: 1.6, h: 1.2, build(L, R) {
      L.box(0.8, 0.8, 1.5, 0, 0, 0, M.dark2); L.box(0.82, 0.14, 1.52, 0, 0.8, 0, M.dark);
      L.plane(0.7, 1.3, 0, 0.88, 0, M.pinTop, 0, -Math.PI / 2); L.box(0.84, 0.3, 0.1, 0, 0.9, -0.74, pick(R, M.glows));
    } },
    couch: { w: 2.2, d: 0.95, h: 0.95, build(L, R) {
      const c = pick(R, M.couch);
      L.box(2.2, 0.45, 0.95, 0, 0, 0, c); L.box(2.2, 0.5, 0.25, 0, 0.45, -0.35, c);
      L.box(0.25, 0.3, 0.8, -0.98, 0.45, 0.1, c); L.box(0.25, 0.3, 0.8, 0.98, 0.45, 0.1, c);
    } },
    pillar: { w: 0.8, d: 0.8, h: H, build(L, R) {
      L.cyl(0.3, 0.3, H, 0, 0, 0, M.dark2);
      for (let y = 0.6; y < H; y += 1.1) L.cyl(0.33, 0.33, 0.1, 0, y, 0, pick(R, M.glows));
    } },
    speakers: { w: 1.0, d: 0.8, h: 1.9, build(L) {
      for (let i = 0; i < 3; i++) { L.box(1.0, 0.62, 0.8, 0, i * 0.63, 0, M.dark); L.plane(0.55, 0.55, 0, i * 0.63 + 0.31, 0.41, M.speaker); }
    } },
    crate: { w: 1.2, d: 1.2, h: 1.2, build(L, R) {
      L.box(1.2, 1.2, 1.2, 0, 0, 0, pick(R, M.crates), 1.2);
    } },
    tires: { w: 1.1, d: 1.1, h: 1.4, build(L, R) {
      const rim = pick(R, M.glows);
      for (let i = 0; i < 3; i++) { L.cyl(0.55, 0.55, 0.45, 0, i * 0.46, 0, M.black); L.cyl(0.3, 0.3, 0.47, 0, i * 0.46 - 0.01, 0, rim); }
    } },
    vending: { w: 1.1, d: 0.9, h: 1.95, build(L, R) {
      L.box(1.1, 1.95, 0.9, 0, 0, 0, pick(R, M.bodies)); L.plane(0.8, 1.3, -0.05, 1.05, 0.46, pick(R, M.poster));
    } },

    claw: { w: 1.3, d: 1.1, h: 2.4, build(L, R) {
      const gl = new THREE.MeshLambertMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.38 }), c = pick(R, M.bodies);
      L.box(1.3, 0.9, 1.1, 0, 0, 0, c); L.box(1.3, 0.12, 1.1, 0, 2.28, 0, c);
      for (const sx of [-0.6, 0.6]) for (const sz of [-0.5, 0.5]) L.box(0.1, 1.38, 0.1, sx, 0.9, sz, M.dark2);
      L.box(1.15, 1.38, 0.95, 0, 0.9, 0, gl);
      for (let i = 0; i < 9; i++) L.sph(0.14, rnd(R, -0.45, 0.45), 1.05, rnd(R, -0.35, 0.35), pick(R, M.glows));
      L.cyl(0.02, 0.02, 0.5, 0.1, 1.7, 0, M.steel); L.cone(0.12, 0.2, 0.1, 1.5, 0, M.steel, 6);
    } },
    airhockey: { w: 2.2, d: 1.1, h: 0.95, build(L, R) {
      const c = pick(R, M.glows);
      L.box(2.2, 0.8, 1.1, 0, 0, 0, M.dark2); L.box(2.0, 0.05, 0.9, 0, 0.8, 0, M.glows[1]);
      L.box(2.2, 0.15, 0.1, 0, 0.8, 0.5, c); L.box(2.2, 0.15, 0.1, 0, 0.8, -0.5, c); L.box(0.1, 0.15, 1.1, 1.05, 0.8, 0, c); L.box(0.1, 0.15, 1.1, -1.05, 0.8, 0, c);
      L.cyl(0.1, 0.1, 0.06, -0.5, 0.85, 0.1, M.glows[0]); L.cyl(0.14, 0.14, 0.1, 0.6, 0.85, -0.1, M.glows[2]);
    } },
    jukebox: { w: 1.1, d: 0.8, h: 1.9, build(L, R) {
      const c = pick(R, M.bodies);
      L.box(1.0, 1.4, 0.7, 0, 0, 0, c);
      const t = L.cyl(0.5, 0.5, 0.7, 0, 1.4, 0, c); t.rotation.x = Math.PI / 2; t.position.set(0, 1.4, 0);
      L.box(0.6, 0.8, 0.05, 0, 0.5, 0.36, M.glows[2]); L.box(0.5, 0.12, 0.05, 0, 1.45, 0.36, M.glows[1]);
    } },
    dancepad: { w: 2.4, d: 2.4, h: 0.04, flat: true, build(L, R) {
      for (let x = 0; x < 3; x++) for (let z = 0; z < 3; z++) L.box(0.76, 0.04, 0.76, -0.8 + x * 0.8, 0, -0.8 + z * 0.8, (x + z) % 2 ? M.dark2 : pick(R, M.glows), 1);
    } },
    neontower: { w: 0.9, d: 0.9, h: 3.6, build(L, R) {
      L.box(0.9, 0.3, 0.9, 0, 0, 0, M.dark2); L.box(0.4, 3.0, 0.4, 0, 0.3, 0, M.dark);
      for (let y = 0.7; y < 3.3; y += 0.55) L.box(0.9, 0.14, 0.9, 0, y, 0, pick(R, M.glows));
      L.cone(0.35, 0.4, 0, 3.3, 0, M.glows[0], 4);
    }, colliders: [{ w: 0.9, h: 0.3, d: 0.9, x: 0, y0: 0, z: 0 }, { w: 0.5, h: 3.3, d: 0.5, x: 0, y0: 0.3, z: 0 }] },
  };
  const recipes = [
    { floor: 'grid', wall: [['cabinet', 8], ['vending', 1], ['speakers', 1]], mid: [['pinball', 3], ['couch', 1], ['pillar', 2], ['dancepad', 1], ['neontower', 1]] },
    { floor: 'checker', wall: [['couch', 2], ['speakers', 2], ['cabinet', 3]], mid: [['claw', 3], ['pillar', 2], ['tires', 2], ['airhockey', 1], ['neontower', 1]] },
    { floor: 'carpet', wall: [['cabinet', 4], ['vending', 1], ['jukebox', 2]], mid: [['tires', 3], ['airhockey', 2], ['claw', 1], ['pinball', 2], ['dancepad', 1], ['neontower', 1]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 3; i++) add(pick(R, M.poster), 1.8, 1.8, 2.0 + R() * 0.7); };
  return { M, P, recipes, decor, light: { sky: 0xb8a8ff, ground: 0x30204a, hemi: 1.25, dir: 0xff9ad8, dirI: 0.5, bg: 0x07071a, fog: 0x0a0a22, fogFar: 60, amb: 0.6 } };
}

function themeCandy(R) {
  const cp = [0xff5fa2, 0x5fd0ff, 0xffd93d, 0x7be08a, 0xb78bff, 0xff9a5f];
  const M = {
    floors: {
      pink: lam(T(TX.checker(R, 0xff9ec4, 0xfff5f8, 8))), mint: lam(T(TX.diag(R, 0x9ee8d0, 0xf6fffb, 10))),
      choco: lam(T(TX.waffle(R))), lemon: lam(T(TX.checker(R, 0xffe58a, 0xfff9dd, 6))),
    },
    wall: lam(T(TX.stripes(R, 0xffc2d9, 0xfff0f6, 0xffffff, 6))),
    trim: solidMat(0xff5fa2), ceil: lam(T(TX.plaster(R, 0xfff0f6))),
    cols: cp.map((c) => solidMat(c)), white: solidMat(0xfff7f0), choco: solidMat(0x6a3a1e),
    swirl: cp.map((c, i) => lam(T(TX.swirl(c, cp[(i + 2) % cp.length])))),
    cane: lam(T(TX.diag(R, 0xffffff, 0xe8283a, 6))), sprinkle: lam(T(TX.sprinkles(R, 0xffb3d1))), sprinkle2: lam(T(TX.sprinkles(R, 0xfff3c4))),
    cookie: lam(T(TX.cookie(R))), conveyor: lam(T(TX.conveyor(R))), cherry: solidMat(0xd8142e),
    paint: [0, 1, 2, 3].map(() => lam(T(TX.poster(R, false)))),
  };
  M.cane.map = rep(M.cane.map, 1, 3);
  const P = {
    lolli: { w: 1.5, d: 0.5, h: 2.6, build(L, R) {
      L.cyl(0.07, 0.07, 1.9, 0, 0, 0, M.white);
      const m = L.cyl(0.75, 0.75, 0.14, 0, 1.9, 0, pick(R, M.swirl)); m.rotation.x = Math.PI / 2; m.position.set(0, 1.95, 0);
    }, colliders: [{ w: 0.25, h: 1.9, d: 0.25, x: 0, y0: 0, z: 0 }, { w: 1.5, h: 1.5, d: 0.3, x: 0, y0: 1.2, z: 0 }] },
    cake: { w: 2.3, d: 2.3, h: 2.0, build(L, R) {
      L.cyl(1.15, 1.15, 0.6, 0, 0, 0, M.sprinkle); L.cyl(0.8, 0.8, 0.6, 0, 0.6, 0, M.sprinkle2); L.cyl(0.5, 0.5, 0.6, 0, 1.2, 0, M.sprinkle);
      L.sph(0.2, 0, 1.95, 0, M.cherry);
    }, colliders: [{ w: 2.2, h: 0.6, d: 2.2, x: 0, y0: 0, z: 0 }, { w: 1.5, h: 1.2, d: 1.5, x: 0, y0: 0, z: 0 }, { w: 0.95, h: 1.8, d: 0.95, x: 0, y0: 0, z: 0 }] },
    cane: { w: 0.7, d: 0.7, h: H, build(L) { L.cyl(0.3, 0.3, H, 0, 0, 0, M.cane, 24); } },
    gumdrop: { w: 1.5, d: 1.5, h: 0.8, build(L, R) {
      const m = L.sph(0.78, 0, 0, 0, pick(R, M.cols)); m.scale.y = 0.95;
    }, colliders: [{ w: 1.3, h: 0.8, d: 1.3, x: 0, y0: 0, z: 0 }] },
    cookie: { w: 1.9, d: 1.9, h: 0.85, build(L) {
      L.cyl(0.95, 0.95, 0.12, 0, 0.72, 0, M.cookie, 28); L.cyl(0.14, 0.2, 0.72, 0, 0, 0, M.choco);
    }, colliders: [{ w: 1.8, h: 0.85, d: 1.8, x: 0, y0: 0, z: 0 }] },
    jelly: { w: 1.9, d: 1.9, h: 1.7, build(L, R) {
      for (let x = 0; x < 2; x++) for (let z = 0; z < 2; z++) L.box(0.85, 0.85, 0.85, -0.45 + x * 0.9, 0, -0.45 + z * 0.9, pick(R, M.cols));
      L.box(0.85, 0.85, 0.85, 0, 0.86, 0, pick(R, M.cols));
    }, colliders: [{ w: 1.8, h: 0.85, d: 1.8, x: 0, y0: 0, z: 0 }, { w: 0.85, h: 1.7, d: 0.85, x: 0, y0: 0, z: 0 }] },
    donut: { w: 2.0, d: 2.0, h: 0.8, build(L, R) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.32, 14, 28), pick(R, M.swirl)); t.rotation.x = Math.PI / 2; t.position.set(0, 0.32, 0);
      L.add(t);
    }, colliders: [{ w: 1.0, h: 0.64, d: 2.0, x: 0, y0: 0, z: 0 }, { w: 2.0, h: 0.64, d: 1.0, x: 0, y0: 0, z: 0 }] },
    conveyor: { w: 3.6, d: 1.0, h: 1.1, build(L, R) {
      L.box(3.6, 0.8, 1.0, 0, 0, 0, M.conveyor, 1); L.box(3.6, 0.1, 0.12, 0, 0.8, 0.5, M.trim); L.box(3.6, 0.1, 0.12, 0, 0.8, -0.5, M.trim);
      L.box(0.5, 0.4, 0.5, -1, 0.8, 0, pick(R, M.cols)); L.box(0.5, 0.3, 0.5, 0.5, 0.8, 0, pick(R, M.cols));
    } },
    cone: { w: 1.1, d: 1.1, h: 2.0, build(L, R) {
      L.cone(0.5, 1.2, 0, 0, 0, solidMat(0xe0a860), 16).rotation.x = Math.PI;
      L.sph(0.5, 0, 1.45, 0, pick(R, M.cols));
    } },

    jar: { w: 1.3, d: 1.3, h: 1.7, build(L, R) {
      const gl = new THREE.MeshLambertMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.38 });
      for (let i = 0; i < 18; i++) L.sph(0.12, rnd(R, -0.33, 0.33), 0.15 + R() * 0.95, rnd(R, -0.33, 0.33), pick(R, M.cols));
      L.cyl(0.52, 0.52, 1.25, 0, 0, 0, gl); L.cyl(0.42, 0.42, 0.14, 0, 1.25, 0, M.trim); L.sph(0.12, 0, 1.55, 0, M.cherry);
    }, colliders: [{ w: 1.0, h: 1.5, d: 1.0, x: 0, y0: 0, z: 0 }] },
    cupcake: { w: 1.6, d: 1.6, h: 2.2, build(L, R) {
      L.cyl(0.8, 0.55, 0.8, 0, 0, 0, pick(R, M.cols), 20);
      L.sph(0.82, 0, 1.0, 0, M.white).scale.y = 0.75; L.sph(0.55, 0, 1.55, 0, pick(R, M.swirl)).scale.y = 0.8; L.sph(0.17, 0, 2.05, 0, M.cherry);
    }, colliders: [{ w: 1.3, h: 0.8, d: 1.3, x: 0, y0: 0, z: 0 }, { w: 1.1, h: 1.4, d: 1.1, x: 0, y0: 0.8, z: 0 }] },
    macarons: { w: 1.3, d: 1.3, h: 1.3, build(L, R) {
      for (let i = 0; i < 4; i++) { const c = pick(R, M.cols), y = i * 0.32; L.cyl(0.55, 0.55, 0.12, 0, y, 0, c, 24); L.cyl(0.5, 0.5, 0.1, 0, y + 0.12, 0, M.white, 24); L.cyl(0.55, 0.55, 0.1, 0, y + 0.22, 0, c, 24); }
    }, colliders: [{ w: 1.1, h: 1.28, d: 1.1, x: 0, y0: 0, z: 0 }] },
    gummy: { w: 1.5, d: 1.2, h: 2.2, build(L, R) {
      const c = pick(R, M.cols);
      L.sph(0.6, 0, 0.85, 0, c).scale.set(1, 1.15, 0.8); L.sph(0.38, 0, 1.75, 0, c).scale.set(1, 0.95, 0.85);
      L.sph(0.16, -0.3, 2.05, 0, c); L.sph(0.16, 0.3, 2.05, 0, c);
      L.sph(0.22, -0.62, 1.1, 0, c); L.sph(0.22, 0.62, 1.1, 0, c); L.sph(0.24, -0.3, 0.25, 0, c); L.sph(0.24, 0.3, 0.25, 0, c);
      L.sph(0.05, -0.12, 1.8, 0.3, M.choco); L.sph(0.05, 0.12, 1.8, 0.3, M.choco);
    }, colliders: [{ w: 1.3, h: 1.4, d: 0.8, x: 0, y0: 0, z: 0 }, { w: 0.8, h: 0.8, d: 0.7, x: 0, y0: 1.4, z: 0 }] },
  };
  const recipes = [
    { floor: 'pink', wall: [['jar', 4], ['cane', 2]], mid: [['cake', 2], ['lolli', 3], ['gumdrop', 3], ['cupcake', 1]] },
    { floor: 'mint', wall: [['conveyor', 2], ['macarons', 3]], mid: [['jelly', 2], ['cookie', 2], ['cone', 2], ['donut', 1], ['gummy', 1]] },
    { floor: 'choco', wall: [['lolli', 4], ['gumdrop', 3]], mid: [['cane', 3], ['donut', 2], ['cupcake', 2], ['cake', 1], ['gummy', 1]] },
    { floor: 'lemon', wall: [['jar', 3], ['cone', 2]], mid: [['gumdrop', 4], ['lolli', 2], ['cookie', 2], ['macarons', 2]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 3; i++) add(pick(R, M.paint), 1.4, 1.4, 2.0 + R() * 0.5); };
  return { M, P, recipes, decor, light: { sky: 0xffffff, ground: 0xe8a8c8, hemi: 1.35, dir: 0xffffff, dirI: 0.5, bg: 0xffd6e8, fog: 0xffd6e8, fogFar: 85 } };
}

function themeTemple(R) {
  const M = {
    floors: {
      stone: lam(T(TX.checker(R, 0x8a8f84, 0x767b70, 6))), moss: lam(T(TX.grass(R, 0x4f7f3a))),
      sand: lam(T(TX.plaster(R, 0xc9ae7a))), tile: lam(T(TX.bricks(R, 0x6f8a86, 0x3a4a48, 0.5, 4))),
    },
    wall: lam(T(TX.bricks(R, 0x8c9088, 0x3c3f3c, 1.0))), trim: solidMat(0xd9a43a),
    ceil: lam(T(TX.bricks(R, 0x6a6e66, 0x30332f, 0.4))),
    stone: lam(T(TX.bricks(R, 0x9a9e94, 0x4a4d46, 0.6, 6))), gold: solidMat(0xe0b040), dark: solidMat(0x3a3d38),
    leaf: [solidMat(0x2f7a38), solidMat(0x3f9a46), solidMat(0x1f6a30)],
    cap: lam(T(TX.mushroom(R))), trunk: solidMat(0xefe2c8), flame: glow(0xffa030), wood: solidMat(0x6a4426),
    vines: new THREE.MeshLambertMaterial({ map: T(TX.leaves(R)), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }),
    jade: solidMat(0x4aa88a),
  };
  const P = {
    pillar: { w: 1.3, d: 1.3, h: H, build(L) {
      L.box(1.3, 0.4, 1.3, 0, 0, 0, M.stone, 1.5); L.cyl(0.52, 0.56, H - 0.8, 0, 0.4, 0, M.stone, 16); L.box(1.3, 0.4, 1.3, 0, H - 0.4, 0, M.stone, 1.5);
    } },
    statue: { w: 1.0, d: 1.0, h: 2.6, build(L, R) {
      L.box(1.0, 1.0, 1.0, 0, 0, 0, M.stone, 1.5); L.box(0.6, 0.9, 0.4, 0, 1.0, 0, M.jade); L.sph(0.28, 0, 2.2, 0, M.jade);
      L.box(0.2, 0.7, 0.2, -0.42, 1.1, 0, M.jade); L.box(0.2, 0.7, 0.2, 0.42, 1.1, 0, M.jade);
    }, colliders: [{ w: 1.0, h: 1.0, d: 1.0, x: 0, y0: 0, z: 0 }, { w: 0.7, h: 1.8, d: 0.5, x: 0, y0: 1.0, z: 0 }] },
    altar: { w: 2.6, d: 2.0, h: 1.2, build(L) {
      L.box(2.6, 0.4, 2.0, 0, 0, 0, M.stone, 1.5); L.box(2.0, 0.4, 1.5, 0, 0.4, 0, M.stone, 1.5); L.box(1.4, 0.4, 1.0, 0, 0.8, 0, M.stone, 1.5);
      L.sph(0.22, 0, 1.45, 0, M.gold);
    }, colliders: [{ w: 2.6, h: 0.4, d: 2.0, x: 0, y0: 0, z: 0 }, { w: 2.0, h: 0.8, d: 1.5, x: 0, y0: 0, z: 0 }, { w: 1.4, h: 1.2, d: 1.0, x: 0, y0: 0, z: 0 }] },
    fern: { w: 1.5, d: 1.5, h: 1.2, build(L, R) {
      for (let i = 0; i < 9; i++) {
        const c = L.cone(0.35, rnd(R, 0.9, 1.5), rnd(R, -0.5, 0.5), 0, rnd(R, -0.5, 0.5), pick(R, M.leaf), 7);
        c.rotation.z = rnd(R, -0.35, 0.35); c.rotation.x = rnd(R, -0.35, 0.35);
      }
    }, colliders: [{ w: 1.0, h: 0.9, d: 1.0, x: 0, y0: 0, z: 0 }] },
    boulder: { w: 1.9, d: 1.6, h: 1.3, build(L, R) {
      const m = L.sph(0.85, 0, 0.55, 0, M.stone); m.scale.set(1.1, 0.78, 0.95);
      const m2 = L.sph(0.5, 0.6, 0.35, 0.3, M.stone); m2.scale.set(1, 0.8, 1);
    }, colliders: [{ w: 1.7, h: 0.95, d: 1.5, x: 0, y0: 0, z: 0 }] },
    torch: { w: 0.5, d: 0.5, h: 1.9, build(L) {
      L.cyl(0.07, 0.1, 1.4, 0, 0, 0, M.wood); L.cyl(0.18, 0.1, 0.2, 0, 1.4, 0, M.dark); L.cone(0.16, 0.45, 0, 1.6, 0, M.flame, 8);
    }, colliders: [{ w: 0.3, h: 1.9, d: 0.3, x: 0, y0: 0, z: 0 }] },
    arch: { w: 3.6, d: 1.0, h: 3.6, build(L) {
      L.box(0.9, 3.0, 1.0, -1.35, 0, 0, M.stone, 1.5); L.box(0.9, 3.0, 1.0, 1.35, 0, 0, M.stone, 1.5); L.box(3.6, 0.6, 1.0, 0, 3.0, 0, M.stone, 1.5);
    }, colliders: [{ w: 0.9, h: 3.0, d: 1.0, x: -1.35, y0: 0, z: 0 }, { w: 0.9, h: 3.0, d: 1.0, x: 1.35, y0: 0, z: 0 }, { w: 3.6, h: 0.6, d: 1.0, x: 0, y0: 3.0, z: 0 }] },
    shroom: { w: 1.5, d: 1.5, h: 2.1, build(L) {
      L.cyl(0.25, 0.3, 1.2, 0, 0, 0, M.trunk); const c = L.sph(0.95, 0, 1.2, 0, M.cap); c.scale.y = 0.55;
    }, colliders: [{ w: 0.5, h: 1.2, d: 0.5, x: 0, y0: 0, z: 0 }, { w: 1.5, h: 0.5, d: 1.5, x: 0, y0: 1.2, z: 0 }] },
    sarco: { w: 2.2, d: 1.0, h: 0.95, build(L) {
      L.box(2.2, 0.6, 1.0, 0, 0, 0, M.stone, 1.5); L.box(2.3, 0.25, 1.1, 0, 0.6, 0, M.jade, 1.5); L.box(1.2, 0.1, 0.6, 0, 0.85, 0, M.gold);
    } },
    ruin: { w: 3.2, d: 0.6, h: 1.5, build(L, R) {
      L.box(3.2, 1.0, 0.6, 0, 0, 0, M.stone, 1.5); L.box(1.4, 0.5, 0.6, -0.7, 1.0, 0, M.stone, 1.5);
    }, colliders: [{ w: 3.2, h: 1.0, d: 0.6, x: 0, y0: 0, z: 0 }, { w: 1.4, h: 1.5, d: 0.6, x: -0.7, y0: 0, z: 0 }] },

    obelisk: { w: 1.1, d: 1.1, h: 3.6, build(L) {
      const st = solidMat(0xc8b890);
      L.box(1.1, 0.3, 1.1, 0, 0, 0, st, 1.5); L.cone(0.62, 3.0, 0, 0.3, 0, st, 4).rotation.y = Math.PI / 4; L.cone(0.1, 0.3, 0, 3.3, 0, solidMat(0xe8c040), 4);
    }, colliders: [{ w: 1.1, h: 0.3, d: 1.1, x: 0, y0: 0, z: 0 }, { w: 0.8, h: 3.0, d: 0.8, x: 0, y0: 0.3, z: 0 }] },
    pots: { w: 1.6, d: 1.4, h: 1.2, build(L, R) {
      const c = [solidMat(0xb5603a), solidMat(0x8a4a2a), solidMat(0xc9703a)];
      for (const [x, z, r, h] of [[-0.4, 0.1, 0.38, 0.9], [0.4, -0.2, 0.3, 0.75], [0.05, 0.45, 0.25, 0.6]]) { L.cyl(r * 0.6, r * 0.55, h, x, 0, z, pick(R, c), 14); L.sph(r, x, h * 0.55, z, pick(R, c)).scale.y = 1.1; L.cyl(r * 0.45, r * 0.5, 0.15, x, h * 0.55 + r * 0.8, z, pick(R, c), 14); }
    }, colliders: [{ w: 1.5, h: 1.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
  };
  const recipes = [
    { floor: 'stone', wall: [['statue', 3], ['torch', 3]], mid: [['pillar', 4], ['altar', 1], ['ruin', 2], ['obelisk', 1]] },
    { floor: 'moss', wall: [['fern', 5], ['boulder', 2]], mid: [['shroom', 3], ['fern', 4], ['boulder', 3], ['ruin', 1], ['pots', 1], ['obelisk', 1]] },
    { floor: 'sand', wall: [['torch', 2], ['sarco', 2], ['statue', 2]], mid: [['arch', 1], ['sarco', 1], ['boulder', 3], ['pillar', 2], ['obelisk', 2], ['pots', 2]] },
    { floor: 'tile', wall: [['fern', 3], ['torch', 2]], mid: [['shroom', 2], ['statue', 2], ['arch', 1], ['fern', 3], ['pots', 1], ['obelisk', 1]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 4; i++) add(M.vines, 1.6, 3.2, 2.2 + R() * 0.8, true); };
  return { M, P, recipes, decor, light: { sky: 0xd8f0ff, ground: 0x4a5a3a, hemi: 1.2, dir: 0xfff0c0, dirI: 0.6, bg: 0x1c2a22, fog: 0x1c2a22, fogFar: 65 } };
}

const THEME_FN = { library: themeLibrary, arcade: themeArcade, candy: themeCandy, temple: themeTemple, ...THEME_FN2 };

/* =====================================================================
   LEVEL BUILDER
   ===================================================================== */

/* nRooms: 4 (2x2) up to 5 players, 6 (3x2) from 6 players */
export function buildLevel(themeId, seed, nRooms = 4) {
  const GX = nRooms >= 6 ? 3 : 2, GZ = 2;
  const R = mulberry(seed);
  const th = THEME_FN[themeId](R);
  const { M, P } = th;
  const group = new THREE.Group();
  const solids = [];
  const colliders = [];
  const rooms = [];
  const propLog = []; // names of the props placed, per room (used by the variety check)

  function addWorldBox(cx, y0, cz, w, h, d, mat, tm = 3, collide = true) {
    const m = new THREE.Mesh(geoBox(w, h, d, tm), mat);
    m.position.set(cx, y0 + h / 2, cz);
    group.add(m); solids.push(m);
    if (collide) colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minY: y0, maxY: y0 + h, minZ: cz - d / 2, maxZ: cz + d / 2 });
    return m;
  }

  // rooms
  for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) {
    rooms.push({ i, j, x0: i * C, x1: (i + 1) * C, z0: j * C, z1: (j + 1) * C, doors: [], occ: [], recipe: th.recipes[Math.floor(R() * th.recipes.length)] });
  }
  const roomAt = (i, j) => rooms[j * GX + i];

  const open = !!th.open; // landscape maps: no walls, no ceiling, just open ground under the sky
  if (open) {
    const W = GX * C, D = GZ * C;
    const gm = new THREE.Mesh(geoBox(320, 0.3, 320, 10), th.ground); gm.position.set(W / 2, -0.15, D / 2); group.add(gm); solids.push(gm);
    for (const r of rooms) { r.recipe = r.recipe; }
  } else {
  // maze: spanning tree + extra openings
  const openV = {}, openH = {}; // openV[i,j] = wall between (i,j) and (i+1,j); openH[i,j] = between (i,j) and (i,j+1)
  const seen = new Set(['0,0']);
  const stack = [[0, 0]];
  while (stack.length) {
    const [ci, cj] = stack[stack.length - 1];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [ci + a, cj + b, a, b]).filter(([a, b]) => a >= 0 && b >= 0 && a < GX && b < GZ && !seen.has(a + ',' + b));
    if (!nb.length) { stack.pop(); continue; }
    const [ni, nj, a, b] = nb[Math.floor(R() * nb.length)];
    if (a === 1) openV[ci + ',' + cj] = 1; else if (a === -1) openV[ni + ',' + nj] = 1;
    else if (b === 1) openH[ci + ',' + cj] = 1; else openH[ni + ',' + nj] = 1;
    seen.add(ni + ',' + nj); stack.push([ni, nj]);
  }
  for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) {
    if (i < GX - 1 && R() < 0.35) openV[i + ',' + j] = 1;
    if (j < GZ - 1 && R() < 0.35) openH[i + ',' + j] = 1;
  }

  const wallMat = M.wall, trimMat = M.trim;
  const wallZ = (x, za, zb) => addWorldBox(x, 0, (za + zb) / 2, WT, H, zb - za, wallMat, 3);
  const wallX = (z, xa, xb) => addWorldBox((xa + xb) / 2, 0, z, xb - xa, H, WT, wallMat, 3);

  // outer walls
  wallX(0, -WT / 2, GX * C + WT / 2); wallX(GZ * C, -WT / 2, GX * C + WT / 2);
  wallZ(0, -WT / 2, GZ * C + WT / 2); wallZ(GX * C, -WT / 2, GZ * C + WT / 2);

  // internal walls
  for (let j = 0; j < GZ; j++) for (let i = 0; i < GX - 1; i++) {
    const x = (i + 1) * C, za = j * C - WT / 2, zb = (j + 1) * C + WT / 2, zc = (j + 0.5) * C;
    if (!openV[i + ',' + j]) { wallZ(x, za, zb); continue; }
    const g = R() < 0.3 ? 5 : 2.8;
    wallZ(x, za, zc - g / 2); wallZ(x, zc + g / 2, zb);
    addWorldBox(x, DOOR_H, zc, WT, H - DOOR_H, g, trimMat, 2, true);
    roomAt(i, j).doors.push({ side: 'E', x: x, z: zc, w: g }); roomAt(i + 1, j).doors.push({ side: 'W', x: x, z: zc, w: g });
  }
  for (let j = 0; j < GZ - 1; j++) for (let i = 0; i < GX; i++) {
    const z = (j + 1) * C, xa = i * C - WT / 2, xb = (i + 1) * C + WT / 2, xc = (i + 0.5) * C;
    if (!openH[i + ',' + j]) { wallX(z, xa, xb); continue; }
    const g = R() < 0.3 ? 5 : 2.8;
    wallX(z, xa, xc - g / 2); wallX(z, xc + g / 2, xb);
    addWorldBox(xc, DOOR_H, z, g, H - DOOR_H, WT, trimMat, 2, true);
    roomAt(i, j).doors.push({ side: 'S', x: xc, z: z, w: g }); roomAt(i, j + 1).doors.push({ side: 'N', x: xc, z: z, w: g });
  }

  // floors + ceilings
  for (const r of rooms) {
    addWorldBox((r.x0 + r.x1) / 2, -0.3, (r.z0 + r.z1) / 2, C, 0.3, C, M.floors[r.recipe.floor], 3, false);
    addWorldBox((r.x0 + r.x1) / 2, H, (r.z0 + r.z1) / 2, C, 0.3, C, M.ceil, 3, false);
    for (const d of r.doors) {
      const hw = d.w / 2 + 0.7;
      if (d.side === 'E' || d.side === 'W') r.occ.push([d.side === 'E' ? d.x - 2.6 : d.x, d.side === 'E' ? d.x : d.x + 2.6, d.z - hw, d.z + hw]);
      else r.occ.push([d.x - hw, d.x + hw, d.side === 'S' ? d.z - 2.6 : d.z, d.side === 'S' ? d.z : d.z + 2.6]);
    }
  }

  }

  // props
  function makeL(parent, track = true) {
    const add = (m) => { parent.add(m); if (track) solids.push(m); return m; };
    return {
      add,
      box(w, h, d, x, y0, z, mat, tm = 2) { const m = new THREE.Mesh(geoBox(w, h, d, tm), mat); m.position.set(x, y0 + h / 2, z); return add(m); },
      cyl(rt, rb, h, x, y0, z, mat, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y0 + h / 2, z); return add(m); },
      sph(r, x, y, z, mat) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat); m.position.set(x, y, z); return add(m); },
      cone(r, h, x, y0, z, mat, seg = 12) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat); m.position.set(x, y0 + h / 2, z); return add(m); },
      sub(x, y, z, rx = 0, rz = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); parent.add(g); return makeL(g, track); },
      plane(w, h, x, y, z, mat, ry = 0, rx = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); parent.add(m); return m; },
    };
  }

  function overlap(a, b) { return a[0] < b[1] && a[1] > b[0] && a[2] < b[3] && a[3] > b[2]; }

  function placeProp(room, name, mode) {
    const def = P[name];
    for (let t = 0; t < 50; t++) {
      let rot = 0, x, z;
      if (mode === 'wall' && !def.flat && !open) {
        const side = Math.floor(R() * 4);
        rot = [0, Math.PI, Math.PI / 2, -Math.PI / 2][side];
        const gap = 0.06;
        if (side < 2) { x = room.x0 + 1.2 + def.w / 2 + R() * (C - 2.4 - def.w); z = side === 0 ? room.z0 + WT / 2 + def.d / 2 + gap : room.z1 - WT / 2 - def.d / 2 - gap; }
        else { z = room.z0 + 1.2 + def.w / 2 + R() * (C - 2.4 - def.w); x = side === 2 ? room.x0 + WT / 2 + def.d / 2 + gap : room.x1 - WT / 2 - def.d / 2 - gap; }
      } else {
        rot = R() < 0.5 ? 0 : Math.PI / 2;
        x = room.x0 + 2 + R() * (C - 4); z = room.z0 + 2 + R() * (C - 4);
      }
      const swap = Math.abs(Math.sin(rot)) > 0.5;
      const fw = swap ? def.d : def.w, fd = swap ? def.w : def.d, m = def.flat ? 0 : 0.35;
      const rect = [x - fw / 2 - m, x + fw / 2 + m, z - fd / 2 - m, z + fd / 2 + m];
      if (!def.flat && room.occ.some((o) => overlap(rect, o))) continue;
      if (!def.flat) room.occ.push(rect);
      const g = new THREE.Group();
      g.position.set(x, 0, z); g.rotation.y = rot;
      def.build(makeL(g), R);
      group.add(g); propLog.push({ name, room: room.j * GX + room.i, h: def.h });
      if (!def.flat) {
        const cols = def.colliders || [{ w: def.w, h: def.h, d: def.d, x: 0, y0: 0, z: 0 }];
        const s = Math.sin(rot), c = Math.cos(rot);
        for (const k of cols) {
          const wx = x + k.x * c + k.z * s, wz = z - k.x * s + k.z * c;
          const w2 = swap ? k.d : k.w, d2 = swap ? k.w : k.d;
          colliders.push({ minX: wx - w2 / 2, maxX: wx + w2 / 2, minY: k.y0, maxY: k.y0 + k.h, minZ: wz - d2 / 2, maxZ: wz + d2 / 2 });
        }
      }
      return true;
    }
    return false;
  }

  for (const room of rooms) {
    const rc = room.recipe;
    for (const [name, n] of rc.mid) { const k = Math.max(1, Math.round(n * rnd(R, 0.7, 1.2))); for (let q = 0; q < k; q++) placeProp(room, name, 'mid'); }
    for (const [name, n] of rc.wall) { const k = Math.max(1, Math.round(n * rnd(R, 0.7, 1.2))); for (let q = 0; q < k; q++) placeProp(room, name, 'wall'); }
    // wall decor
    if (!open) th.decor(R, room, (mat, w, h, y, doubleSide) => {
      for (let t = 0; t < 10; t++) {
        const side = Math.floor(R() * 4);
        const along = 2 + R() * (C - 4);
        const hasDoorHere = room.doors.some((d) => (side === 0 && d.side === 'N') || (side === 1 && d.side === 'S') || (side === 2 && d.side === 'W') || (side === 3 && d.side === 'E'));
        if (hasDoorHere && Math.abs(along - C / 2) < 3.4) continue;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        const o = WT / 2 + 0.02;
        if (side === 0) { m.position.set(room.x0 + along, y, room.z0 + o); }
        else if (side === 1) { m.position.set(room.x0 + along, y, room.z1 - o); m.rotation.y = Math.PI; }
        else if (side === 2) { m.position.set(room.x0 + o, y, room.z0 + along); m.rotation.y = Math.PI / 2; }
        else { m.position.set(room.x1 - o, y, room.z0 + along); m.rotation.y = -Math.PI / 2; }
        group.add(m);
        return;
      }
    });
  }

  let Lg = th.light;
  if (open) {
    const W = GX * C, D = GZ * C, cx = W / 2, cz = D / 2;
    const [skyTop, skyBot] = th.sky;
    Lg = { ...th.light, bg: skyBot, fog: skyBot, fogFar: 125 };
    // sky dome, centred on the map, not affected by fog
    const dome = new THREE.Mesh(new THREE.SphereGeometry(125, 24, 14), new THREE.MeshBasicMaterial({ map: T(TX2.skyDome(R, skyTop, skyBot)), side: THREE.BackSide, fog: false, depthWrite: false }));
    dome.position.set(cx, 0, cz); group.add(dome);
    // far hills on the horizon
    const hillMat = new THREE.MeshLambertMaterial({ color: th.hill });
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2 + R() * 0.3, d = 58 + R() * 28, r = 14 + R() * 18;
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), hillMat);
      m.scale.y = 0.45 + R() * 0.3; m.position.set(cx + Math.cos(a) * d, -r * 0.1, cz + Math.sin(a) * d); group.add(m);
    }
    // a belt of scenery just outside the playing field: it is what you see as the "edge" of the map
    const place = (name, x, z, rot, sc) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc);
      P[name].build(makeL(g, false), R); group.add(g);
    };
    for (let row = 0; row < 2; row++) {
      const step = row ? 5.5 : 3.4, off = row ? 5 + R() * 2 : 1.0 + R() * 1.2;
      for (let t = -2; t < W + 2; t += step) for (const [z, rot] of [[-off, 0], [D + off, 0]]) place(pick(R, th.edge), t + R() * 1.2, z + R() * 0.8, rot, rnd(R, 1.1, 1.7));
      for (let t = 0; t < D; t += step) for (const [x, rot] of [[-off, Math.PI / 2], [W + off, Math.PI / 2]]) place(pick(R, th.edge), x + R() * 0.8, t + R() * 1.2, rot, rnd(R, 1.1, 1.7));
    }
  }
  // lights
  
  group.add(new THREE.HemisphereLight(Lg.sky, Lg.ground, Lg.hemi));
  group.add(new THREE.AmbientLight(0xffffff, Lg.amb ?? 0.45));
  const dir = new THREE.DirectionalLight(Lg.dir, Lg.dirI);
  dir.position.set(10, 30, 8); group.add(dir);
  const dir2 = new THREE.DirectionalLight(Lg.dir, Lg.dirI * 0.5);
  dir2.position.set(-12, 20, -14); group.add(dir2);

  group.updateMatrixWorld(true);

  // free spawn spots
  function freeAt(x, z, r = 0.5, h = 1.3) {
    for (const c of colliders) {
      if (c.minY >= h || c.maxY <= 0) continue;
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return false;
    }
    return true;
  }
  const spawns = [];
  for (const room of rooms) {
    let n = 0;
    for (let t = 0; t < 40 && n < 4; t++) {
      const x = room.x0 + 1.5 + R() * (C - 3), z = room.z0 + 1.5 + R() * (C - 3);
      if (freeAt(x, z)) { spawns.push({ x, z, room: room.j * GX + room.i }); n++; }
    }
  }

  return {
    themeId, name: THEME_NAMES[themeId], group, solids, colliders, spawns, rooms, light: Lg, open, props: propLog,
    bounds: { minX: 0.4, maxX: GX * C - 0.4, minZ: 0.4, maxZ: GZ * C - 0.4 },
    freeAt,
  };
}
