import * as THREE from 'three';
import { TX, toTex, col } from './textures.js';
import { TX2 } from './textures2.js';

/* second set of maps: gothic house, Christmas, Easter, museum, jungle, freeze frame, Japanese garden */
const H = 4.6;
const lam = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, ...extra });
const solid = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
const glow = (color) => new THREE.MeshBasicMaterial({ color });
const T = (canvas) => toTex(canvas);
const pick = (R, arr) => arr[Math.floor(R() * arr.length)];
const rnd = (R, a, b) => a + R() * (b - a);
const clear = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, ...extra });
const glass = (color) => new THREE.MeshLambertMaterial({ color, transparent: true, opacity: 0.45 });
const NOCOL = [];

export const THEME_LIST2 = ['gothic', 'xmas', 'easter', 'museum', 'jungle', 'freeze', 'zen'];
export const THEME_NAMES2 = {
  gothic: 'Villa Gotica', xmas: 'Villaggio di Natale', easter: 'Prato di Pasqua', museum: 'Museo dei Capolavori',
  jungle: 'Giungla Misteriosa', freeze: 'Fermo Immagine', zen: 'Giardino Giapponese',
};

/* ===================================================================== GOTHIC HOUSE */
function themeGothic(R) {
  const M = {
    floors: {
      wood: lam(T(TX.planks(R, 0x2c1c14, 56))), marble: lam(T(TX.checker(R, 0x23232b, 0x4a4a55, 6))),
      carpet: lam(T(TX.carpet(R, 0x4a0f18, 0x6a1a26, 0x8a6a2a))), cobble: lam(T(TX2.cobble(R, 0x55555e))),
    },
    wall: lam(T(TX2.damask(R, 0x241824, 0x5a3a52))), trim: solid(0x1a1014), ceil: lam(T(TX.plaster(R, 0x1c1620))),
    stone: lam(T(TX.bricks(R, 0x4a4650, 0x1c1a20, 0.15, 6))), dkWood: solid(0x2a1a12), iron: solid(0x2a2a30), steel: solid(0x7a8088),
    velvet: solid(0x5a1022), gold: solid(0xc89a3a), flame: glow(0xffb040), ember: glow(0xff6a20), bone: solid(0xdcd4c0), moss: solid(0x3a4a3a),
    books: new THREE.MeshLambertMaterial({ map: T(TX.books(R)) }), web: clear(T(TX2.web())), portrait: [0, 1, 2, 3].map(() => lam(T(TX2.portrait(R)))),
    glow: glass(0x6a5aff),
  };
  const P = {
    candle: { w: 0.7, d: 0.7, h: 1.9, build(L) {
      L.cyl(0.22, 0.28, 0.1, 0, 0, 0, M.iron); L.cyl(0.04, 0.04, 1.5, 0, 0.1, 0, M.iron);
      for (const x of [-0.3, 0, 0.3]) { L.cyl(0.05, 0.05, 0.25, x, 1.45 + (x === 0 ? 0.15 : 0), 0, M.bone); L.cone(0.05, 0.14, x, 1.7 + (x === 0 ? 0.15 : 0), 0, M.flame, 6); }
      L.box(0.7, 0.05, 0.05, 0, 1.4, 0, M.iron);
    }, colliders: [{ w: 0.4, h: 1.9, d: 0.4, x: 0, y0: 0, z: 0 }] },
    armor: { w: 0.9, d: 0.9, h: 2.4, build(L) {
      L.box(0.8, 0.15, 0.8, 0, 0, 0, M.stone, 1.5); L.cyl(0.13, 0.15, 0.9, -0.14, 0.15, 0, M.steel); L.cyl(0.13, 0.15, 0.9, 0.14, 0.15, 0, M.steel);
      L.box(0.55, 0.75, 0.32, 0, 1.0, 0, M.steel); L.box(0.18, 0.65, 0.18, -0.4, 1.05, 0, M.steel); L.box(0.18, 0.65, 0.18, 0.4, 1.05, 0, M.steel);
      L.sph(0.22, 0, 1.98, 0, M.steel); L.box(0.2, 0.04, 0.3, 0, 1.98, 0.05, M.iron); L.cone(0.04, 0.5, 0, 2.15, 0, M.velvet, 6);
      L.cyl(0.03, 0.03, 2.2, 0.5, 0.15, 0.1, M.iron); L.cone(0.1, 0.3, 0.5, 2.3, 0.1, M.steel, 4);
    }, colliders: [{ w: 0.9, h: 2.4, d: 0.9, x: 0, y0: 0, z: 0 }] },
    sofa: { w: 2.2, d: 1.0, h: 1.0, build(L) {
      L.box(2.2, 0.45, 1.0, 0, 0, 0, M.velvet); L.box(2.2, 0.6, 0.25, 0, 0.45, -0.375, M.velvet); L.box(0.25, 0.35, 0.8, -0.98, 0.45, 0.1, M.velvet); L.box(0.25, 0.35, 0.8, 0.98, 0.45, 0.1, M.velvet);
      L.box(2.3, 0.1, 0.1, 0, 1.0, -0.4, M.gold);
    } },
    dining: { w: 3.4, d: 1.3, h: 1.6, build(L, R) {
      L.box(3.4, 0.12, 1.3, 0, 0.78, 0, M.dkWood); for (const sx of [-1.5, 1.5]) for (const sz of [-0.5, 0.5]) L.box(0.14, 0.78, 0.14, sx, 0, sz, M.dkWood);
      L.box(3.4, 0.02, 0.5, 0, 0.9, 0, M.velvet);
      for (const x of [-1.1, 0, 1.1]) { L.cyl(0.04, 0.05, 0.5, x, 0.9, 0, M.gold); L.cone(0.04, 0.12, x, 1.4, 0, M.flame, 6); }
      L.sph(0.12, 0.5, 1.0, 0.3, M.bone);
    }, colliders: [{ w: 3.4, h: 0.9, d: 1.3, x: 0, y0: 0, z: 0 }] },
    fireplace: { w: 2.8, d: 0.9, h: 3.0, build(L) {
      L.box(2.8, 3.0, 0.9, 0, 0, 0, M.stone, 1.5); L.box(1.4, 1.2, 0.2, 0, 0.1, 0.35, solid(0x0a0608)); L.plane(1.2, 0.5, 0, 0.45, 0.46, M.ember);
      L.cone(0.2, 0.5, -0.3, 0.1, 0.45, M.flame, 6); L.cone(0.16, 0.4, 0.25, 0.1, 0.45, M.ember, 6); L.box(3.0, 0.14, 1.0, 0, 3.0, 0, M.dkWood);
    } },
    organ: { w: 3.0, d: 1.0, h: 3.6, build(L) {
      L.box(3.0, 1.1, 1.0, 0, 0, 0, M.dkWood); L.box(2.7, 0.08, 0.5, 0, 1.1, 0.35, M.bone);
      for (let i = 0; i < 9; i++) L.cyl(0.11, 0.11, 1.6 + (i % 3) * 0.7, -1.2 + i * 0.3, 1.1, -0.3, M.steel, 12);
    } },
    gargoyle: { w: 1.0, d: 1.0, h: 1.9, build(L) {
      L.box(1.0, 0.8, 1.0, 0, 0, 0, M.stone, 1.5); L.box(0.55, 0.6, 0.4, 0, 0.8, 0, M.stone, 1.5); L.sph(0.22, 0, 1.55, 0.08, M.stone);
      L.cone(0.07, 0.3, -0.14, 1.65, 0.05, M.stone, 5); L.cone(0.07, 0.3, 0.14, 1.65, 0.05, M.stone, 5);
      L.box(0.9, 0.5, 0.06, 0, 1.0, -0.3, M.iron); L.box(0.18, 0.08, 0.22, 0, 1.45, 0.28, M.stone);
    }, colliders: [{ w: 1.0, h: 1.9, d: 1.0, x: 0, y0: 0, z: 0 }] },
    coffin: { w: 2.2, d: 1.0, h: 0.9, build(L) {
      L.box(2.2, 0.75, 1.0, 0, 0, 0, M.dkWood); L.box(2.3, 0.1, 1.1, 0, 0.75, 0, M.iron); L.box(0.14, 0.02, 0.6, 0, 0.86, 0, M.gold); L.box(0.6, 0.02, 0.14, 0.4, 0.86, 0, M.gold);
    } },
    chandelier: { w: 1.6, d: 1.6, h: 1.4, build(L) {
      L.cyl(0.02, 0.02, 1.0, 0, 3.6, 0, M.iron);
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.04, 8, 24), M.iron); t.rotation.x = Math.PI / 2; t.position.set(0, 3.5, 0); L.add(t);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; L.cyl(0.04, 0.04, 0.22, Math.cos(a) * 0.6, 3.52, Math.sin(a) * 0.6, M.bone); L.cone(0.045, 0.13, Math.cos(a) * 0.6, 3.74, Math.sin(a) * 0.6, M.flame, 6); }
    }, colliders: NOCOL },
    wardrobe: { w: 1.7, d: 0.8, h: 2.6, build(L) {
      L.box(1.7, 2.6, 0.8, 0, 0, 0, M.dkWood); L.box(1.8, 0.12, 0.9, 0, 2.6, 0, M.trim); L.box(0.03, 2.2, 0.04, 0, 0.2, 0.41, M.gold);
      L.box(0.05, 0.3, 0.05, -0.12, 1.1, 0.43, M.gold); L.box(0.05, 0.3, 0.05, 0.12, 1.1, 0.43, M.gold);
    } },
    bookcase: { w: 2.4, d: 0.5, h: 2.9, build(L) { L.box(2.4, 2.9, 0.5, 0, 0, 0, M.dkWood); L.plane(2.2, 2.6, 0, 1.45, 0.26, M.books); L.box(2.5, 0.14, 0.6, 0, 2.9, 0, M.trim); } },
    tomb: { w: 1.2, d: 0.5, h: 1.4, build(L) { L.box(1.2, 0.2, 0.5, 0, 0, 0, M.stone, 1.5); L.box(0.9, 1.0, 0.25, 0, 0.2, 0, M.stone, 1.5); L.cone(0.45, 0.25, 0, 1.2, 0, M.stone, 4).rotation.y = Math.PI / 4; L.box(0.06, 0.5, 0.04, 0, 0.55, 0.14, M.moss); L.box(0.3, 0.06, 0.04, 0, 0.8, 0.14, M.moss); } },

    cauldron: { w: 1.4, d: 1.4, h: 1.5, build(L) {
      const iron = solid(0x1c1c22);
      L.sph(0.62, 0, 0.62, 0, iron).scale.y = 0.85; L.cyl(0.55, 0.55, 0.06, 0, 0.95, 0, glow(0x6aff4a), 18); L.cyl(0.7, 0.7, 0.1, 0, 0.9, 0, iron, 20);
      for (const [x, z] of [[-0.35, -0.3], [0.35, -0.3], [0, 0.4]]) L.cyl(0.05, 0.05, 0.3, x, 0, z, iron, 8);
    }, colliders: [{ w: 1.3, h: 1.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
    spiderweb: { w: 1.6, d: 1.6, h: 2.4, build(L) {
      const wood = solid(0x3a2418), web = glow(0xdddddd);
      L.cyl(0.12, 0.16, 2.4, -0.7, 0, 0, wood, 8); L.cyl(0.12, 0.16, 2.4, 0.7, 0, 0, wood, 8); L.box(1.6, 0.14, 0.14, 0, 2.3, 0, wood);
      for (let i = 0; i < 5; i++) L.box(1.3 - i * 0.2, 0.015, 0.015, 0, 0.5 + i * 0.35, 0, web);
      L.sph(0.12, 0.2, 1.4, 0, solid(0x111111)); L.box(0.015, 1.8, 0.015, 0, 0.5, 0, web);
    }, colliders: [{ w: 0.3, h: 2.4, d: 0.3, x: -0.7, y0: 0, z: 0 }, { w: 0.3, h: 2.4, d: 0.3, x: 0.7, y0: 0, z: 0 }] },
  };
  const recipes = [
    { floor: 'wood', wall: [['bookcase', 3], ['wardrobe', 2], ['candle', 2]], mid: [['dining', 1], ['sofa', 1], ['chandelier', 1], ['cauldron', 1]] },
    { floor: 'marble', wall: [['armor', 3], ['gargoyle', 2], ['fireplace', 1]], mid: [['coffin', 2], ['tomb', 2], ['chandelier', 1], ['spiderweb', 1], ['candle', 2]] },
    { floor: 'carpet', wall: [['fireplace', 1], ['bookcase', 3], ['sofa', 1]], mid: [['organ', 1], ['sofa', 1], ['candle', 3], ['chandelier', 1], ['cauldron', 1]] },
    { floor: 'cobble', wall: [['armor', 2], ['tomb', 3], ['candle', 3]], mid: [['gargoyle', 2], ['coffin', 1], ['tomb', 2], ['spiderweb', 1], ['cauldron', 1]] },
  ];
  const decor = (R, room, add) => {
    if (R() < 0.5) add(M.web, 1.3, 1.3, 3.8 + R() * 0.2); else add(pick(R, M.portrait), 1.2, 1.6, 2.1 + R() * 0.4);
    add(pick(R, M.portrait), 1.2, 1.6, 2.1 + R() * 0.4);
  };
  return { M, P, recipes, decor, light: { sky: 0x8a86c8, ground: 0x2a1a3a, hemi: 1.5, dir: 0xb8b0ff, dirI: 0.7, amb: 0.5, bg: 0x0c0a16, fog: 0x0e0a1a, fogFar: 55 } };
}

/* ===================================================================== CHRISTMAS */
function themeXmas(R) {
  const red = 0xd8283a, green = 0x1f7a3a;
  const M = {
    floors: {
      snow: lam(T(TX2.snow(R))), wood: lam(T(TX.planks(R, 0xb07a3e, 48))), carpet: lam(T(TX2.tartan(R, 0xb81c2c, 0x1f6a30))),
      cane: lam(T(TX.diag(R, 0xffffff, 0xd8283a, 8))),
    },
    wall: lam(T(TX.dots(R, 0x1f5a3a, 0xfff2c8, 64))), trim: solid(red), ceil: lam(T(TX.plaster(R, 0xfff4e6))),
    red: solid(red), green: solid(green), dgreen: solid(0x14602c), white: solid(0xffffff), gold: solid(0xf0c040), brown: solid(0x6a3e1e), wood: solid(0x8a5a2b),
    star: glow(0xffe060), orn: [solid(0xd8283a), solid(0xf0c040), solid(0x4a8aff), solid(0xffffff)], lights: [glow(0xff4a4a), glow(0xffe060), glow(0x60c0ff), glow(0x70ff80)],
    cane: lam(T(TX.diag(R, 0xffffff, 0xe8283a, 6))), coal: solid(0x1a1a1a), carrot: solid(0xff8a1a), gifts: [solid(0xd8283a), solid(0x2f6fd8), solid(0xf0c040), solid(0x3aa84a), solid(0xb25ad8)],
    wreath: clear(T(TX2.wreath())), stocking: clear(T(TX2.stocking(R))), cookie: lam(T(TX.cookie(R))),
  };
  M.cane.map = (() => { const t = M.cane.map.clone(); t.needsUpdate = true; t.repeat.set(1, 3); return t; })();
  const P = {
    tree: { w: 2.2, d: 2.2, h: 3.9, build(L, R) {
      L.cyl(0.18, 0.22, 0.5, 0, 0, 0, M.brown);
      L.cone(1.1, 1.5, 0, 0.4, 0, M.dgreen, 10); L.cone(0.85, 1.3, 0, 1.3, 0, M.green, 10); L.cone(0.55, 1.1, 0, 2.2, 0, M.dgreen, 10);
      L.cone(0.1, 0.35, 0, 3.3, 0, M.star, 5);
      for (let i = 0; i < 14; i++) { const a = R() * 6.28, y = 0.7 + R() * 2.0, r = Math.max(0.1, 1.05 - y * 0.3); L.sph(0.09, Math.cos(a) * r, y, Math.sin(a) * r, pick(R, M.lights)); }
      for (let i = 0; i < 6; i++) { const a = R() * 6.28, y = 0.8 + R() * 1.6, r = Math.max(0.1, 0.95 - y * 0.3); L.sph(0.12, Math.cos(a) * r, y, Math.sin(a) * r, pick(R, M.orn)); }
    }, colliders: [{ w: 0.5, h: 0.5, d: 0.5, x: 0, y0: 0, z: 0 }, { w: 1.6, h: 3.9, d: 1.6, x: 0, y0: 0.5, z: 0 }] },
    gift: { w: 1.1, d: 1.1, h: 1.2, build(L, R) {
      const c = pick(R, M.gifts); L.box(1.0, 0.9, 1.0, 0, 0, 0, c); L.box(1.04, 0.92, 0.16, 0, 0, 0, M.white); L.box(0.16, 0.92, 1.04, 0, 0, 0, M.white); L.box(0.4, 0.2, 0.4, 0, 0.9, 0, M.white);
    } },
    giftBig: { w: 1.8, d: 1.8, h: 2.0, build(L, R) {
      const c = pick(R, M.gifts); L.box(1.6, 1.4, 1.6, 0, 0, 0, c); L.box(1.64, 1.42, 0.22, 0, 0, 0, M.gold); L.box(0.22, 1.42, 1.64, 0, 0, 0, M.gold);
      L.box(0.7, 0.35, 0.18, -0.25, 1.4, 0, M.gold); L.box(0.7, 0.35, 0.18, 0.25, 1.4, 0, M.gold);
      L.box(0.9, 0.5, 0.9, 0.2, 1.4, 0.1, pick(R, M.gifts));
    } },
    snowman: { w: 1.5, d: 1.5, h: 2.4, build(L) {
      L.sph(0.62, 0, 0.58, 0, M.white); L.sph(0.45, 0, 1.38, 0, M.white); L.sph(0.32, 0, 2.0, 0, M.white);
      L.cone(0.05, 0.3, 0, 1.96, 0.3, M.carrot, 6).rotation.x = Math.PI / 2; L.sph(0.04, -0.1, 2.1, 0.28, M.coal); L.sph(0.04, 0.1, 2.1, 0.28, M.coal);
      L.cyl(0.2, 0.2, 0.3, 0, 2.28, 0, M.coal); L.cyl(0.3, 0.3, 0.04, 0, 2.28, 0, M.coal);
      L.cyl(0.03, 0.03, 0.9, -0.55, 1.3, 0, M.brown).rotation.z = 0.6; L.cyl(0.03, 0.03, 0.9, 0.55, 1.3, 0, M.brown).rotation.z = -0.6;
      for (let i = 0; i < 3; i++) L.sph(0.05, 0, 1.55 - i * 0.2, 0.42 - i * 0.02, M.coal);
    }, colliders: [{ w: 1.2, h: 1.2, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 0.8, h: 2.4, d: 0.8, x: 0, y0: 0, z: 0 }] },
    chimney: { w: 2.6, d: 1.0, h: 3.0, build(L) {
      L.box(2.6, 3.0, 1.0, 0, 0, 0, solid(0x8a4a3a), 1.5); L.box(1.3, 1.1, 0.2, 0, 0.1, 0.4, solid(0x120a08)); L.cone(0.2, 0.5, 0, 0.1, 0.4, glow(0xffa030), 6);
      L.box(2.9, 0.16, 1.2, 0, 3.0, 0, M.wood); L.plane(0.5, 0.8, -0.9, 2.5, 0.52, M.stocking); L.plane(0.5, 0.8, 0.9, 2.5, 0.52, M.stocking);
    } },
    sled: { w: 2.0, d: 0.9, h: 0.9, build(L) {
      L.box(1.8, 0.12, 0.7, 0, 0.35, 0, M.red); L.box(1.9, 0.05, 0.06, 0, 0.12, -0.3, M.gold); L.box(1.9, 0.05, 0.06, 0, 0.12, 0.3, M.gold);
      L.box(0.05, 0.25, 0.05, -0.6, 0.12, -0.3, M.gold); L.box(0.05, 0.25, 0.05, 0.6, 0.12, -0.3, M.gold); L.box(0.05, 0.25, 0.05, -0.6, 0.12, 0.3, M.gold); L.box(0.05, 0.25, 0.05, 0.6, 0.12, 0.3, M.gold);
      L.box(0.5, 0.4, 0.5, 0.4, 0.47, 0, pick(R, M.gifts)); L.box(0.4, 0.3, 0.4, -0.4, 0.47, 0, pick(R, M.gifts));
    }, colliders: [{ w: 1.9, h: 0.9, d: 0.8, x: 0, y0: 0, z: 0 }] },
    deer: { w: 1.8, d: 0.8, h: 2.3, build(L) {
      L.box(1.2, 0.6, 0.55, 0, 0.9, 0, M.brown); for (const x of [-0.45, 0.45]) for (const z of [-0.18, 0.18]) L.box(0.12, 0.9, 0.12, x, 0, z, M.brown);
      L.box(0.3, 0.7, 0.3, 0.6, 1.3, 0, M.brown); L.box(0.5, 0.35, 0.35, 0.85, 1.85, 0, M.brown); L.sph(0.09, 1.12, 1.9, 0, glow(0xff3030));
      L.cyl(0.03, 0.03, 0.5, 0.78, 2.15, -0.1, M.wood); L.cyl(0.03, 0.03, 0.5, 0.78, 2.15, 0.1, M.wood);
    }, colliders: [{ w: 1.7, h: 1.5, d: 0.6, x: 0, y0: 0, z: 0 }] },
    candycane: { w: 0.7, d: 0.7, h: H, build(L) { L.cyl(0.28, 0.28, H, 0, 0, 0, M.cane, 24); } },
    cocoa: { w: 1.8, d: 1.0, h: 1.3, build(L, R) {
      L.box(1.8, 0.1, 1.0, 0, 0.75, 0, M.wood); for (const sx of [-0.8, 0.8]) for (const sz of [-0.4, 0.4]) L.box(0.1, 0.75, 0.1, sx, 0, sz, M.wood);
      L.cyl(0.14, 0.11, 0.22, -0.4, 0.85, 0, M.white); L.cyl(0.14, 0.11, 0.22, 0.2, 0.85, 0.1, M.red); L.cyl(0.3, 0.3, 0.05, 0.6, 0.85, -0.1, M.cookie); L.cone(0.18, 0.4, 0.6, 0.9, -0.1, M.green, 8);
    }, colliders: [{ w: 1.8, h: 0.85, d: 1.0, x: 0, y0: 0, z: 0 }] },
    lamp: { w: 0.5, d: 0.5, h: 3.2, build(L) { L.cyl(0.06, 0.08, 3.0, 0, 0, 0, M.coal); L.sph(0.2, 0, 3.05, 0, M.star); L.cyl(0.18, 0.18, 0.08, 0, 2.8, 0, M.coal); }, colliders: [{ w: 0.2, h: 3.2, d: 0.2, x: 0, y0: 0, z: 0 }] },

    nutcracker: { w: 0.9, d: 0.8, h: 3.0, build(L, R) {
      const blue = solid(0x1f4aa8);
      L.box(0.7, 0.9, 0.5, 0, 0, 0, blue); L.box(0.74, 0.12, 0.54, 0, 0.55, 0, M.gold);
      L.box(0.7, 1.0, 0.5, 0, 0.9, 0, M.red); L.box(0.12, 1.0, 0.04, 0, 0.9, 0.27, M.gold);
      L.box(0.14, 0.7, 0.14, -0.45, 1.1, 0, M.red); L.box(0.14, 0.7, 0.14, 0.45, 1.1, 0, M.red);
      L.sph(0.3, 0, 2.15, 0, solid(0xf2c9a0)); L.cyl(0.32, 0.32, 0.7, 0, 2.3, 0, M.red); L.box(0.16, 0.07, 0.05, 0, 2.05, 0.3, M.coal);
    }, colliders: [{ w: 0.7, h: 3.0, d: 0.5, x: 0, y0: 0, z: 0 }] },
    gingerbread: { w: 2.4, d: 2.0, h: 2.2, build(L, R) {
      L.box(2.2, 1.2, 1.8, 0, 0, 0, M.cookie); L.cone(1.6, 1.0, 0, 1.2, 0, M.white, 4).rotation.y = Math.PI / 4;
      L.box(0.5, 0.8, 0.06, 0, 0, 0.91, M.brown); L.box(0.35, 0.35, 0.06, -0.7, 0.6, 0.91, M.star); L.box(0.35, 0.35, 0.06, 0.7, 0.6, 0.91, M.star);
      for (let i = 0; i < 7; i++) L.sph(0.1, rnd(R, -0.9, 0.9), 1.25 + R() * 0.2, 0.93, pick(R, M.orn));
    }, colliders: [{ w: 2.2, h: 1.2, d: 1.8, x: 0, y0: 0, z: 0 }, { w: 1.0, h: 1.0, d: 1.0, x: 0, y0: 1.2, z: 0 }] },
    ornament: { w: 1.4, d: 1.4, h: 2.2, build(L, R) {
      L.cyl(0.5, 0.55, 0.3, 0, 0, 0, M.wood); L.sph(0.85, 0, 1.15, 0, pick(R, M.orn)); L.cyl(0.88, 0.88, 0.05, 0, 1.1, 0, M.gold); L.cyl(0.18, 0.18, 0.2, 0, 1.95, 0, M.gold);
    }, colliders: [{ w: 1.4, h: 2.1, d: 1.4, x: 0, y0: 0, z: 0 }] },
    snowpile: { w: 2.2, d: 1.8, h: 1.0, build(L, R) {
      for (let i = 0; i < 5; i++) L.sph(rnd(R, 0.5, 0.8), rnd(R, -0.7, 0.7), 0.2, rnd(R, -0.5, 0.5), M.white).scale.y = 0.7;
    }, colliders: [{ w: 1.6, h: 0.7, d: 1.3, x: 0, y0: 0, z: 0 }] },
  };
  const recipes = [
    { floor: 'snow', wall: [['tree', 3], ['lamp', 2]], mid: [['snowman', 2], ['snowpile', 2], ['deer', 1], ['ornament', 1], ['gift', 1]] },
    { floor: 'wood', wall: [['chimney', 1], ['tree', 2], ['nutcracker', 2]], mid: [['cocoa', 2], ['sled', 1], ['gingerbread', 1], ['ornament', 2]] },
    { floor: 'carpet', wall: [['tree', 3], ['nutcracker', 2]], mid: [['candycane', 3], ['gingerbread', 1], ['snowman', 1], ['sled', 1]] },
    { floor: 'cane', wall: [['lamp', 3], ['tree', 2]], mid: [['deer', 2], ['snowpile', 2], ['snowman', 1], ['ornament', 1], ['cocoa', 1]] },
  ];
  const decor = (R, room, add) => { add(M.wreath, 1.4, 1.4, 2.3 + R() * 0.4); add(M.wreath, 1.4, 1.4, 2.3 + R() * 0.4); add(M.stocking, 0.7, 1.05, 1.6); };
  return { M, P, recipes, decor, light: { sky: 0xfff0e0, ground: 0xb8c8ff, hemi: 1.25, dir: 0xffe8c0, dirI: 0.55, bg: 0x16284a, fog: 0x1a2c52, fogFar: 72 } , open: true, edge: ['tree', 'tree', 'tree', 'lamp'], hill: 0xdfe8f8, sky: [0x0b1a3a, 0x3c5a8c], ground: lam(T(TX2.terrain(R, { base: 0xeef4ff, blobs: [0xd0e0fb, 0xffffff, 0xc4d6f2], dots: [0xffffff, 0xbfd4ff], dotN: 120 }))) };
}

/* ===================================================================== EASTER */
function themeEaster(R) {
  const pastel = [0xffb3d1, 0xb3e5ff, 0xfff3a0, 0xc9b3ff, 0xb3ffc9, 0xffd0a0];
  const M = {
    floors: {
      meadow: lam(T(TX2.meadow(R))), pink: lam(T(TX.checker(R, 0xffc9de, 0xfff0f6, 8))), lilac: lam(T(TX.diag(R, 0xd9c9ff, 0xf6f0ff, 10))), grass: lam(T(TX.grass(R, 0x8ad070))),
    },
    wall: lam(T(TX.stripes(R, 0xcfeeff, 0xfff6d0, 0xffb3d1, 6))), trim: solid(0xffb3d1), ceil: lam(T(TX.plaster(R, 0xeaf8ff))),
    pastel: pastel.map((c) => solid(c)), white: solid(0xffffff), eggs: pastel.map((c) => lam(T(TX2.egg(R, c)))), green: solid(0x4fae4a), dgreen: solid(0x2f8a3a), carrot: solid(0xff8a1a),
    straw: solid(0xe8c06a), wood: solid(0xb88a52), pink: solid(0xffa0c0), fur: solid(0xf6f0ea), furD: solid(0xd8d0c8), eye: solid(0x222222),
    petals: [solid(0xff6a9a), solid(0xffd93d), solid(0xb59bff), solid(0xffffff), solid(0x6ad0ff)], poster: [0, 1, 2].map(() => lam(T(TX2.eggPoster(R)))),
  };
  const P = {
    egg: { w: 1.6, d: 1.6, h: 2.0, build(L, R) {
      const m = L.sph(0.8, 0, 1.0, 0, pick(R, M.eggs)); m.scale.set(0.9, 1.22, 0.9);
    }, colliders: [{ w: 1.3, h: 2.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
    eggPile: { w: 2.2, d: 1.6, h: 1.0, build(L, R) {
      for (let i = 0; i < 7; i++) { const m = L.sph(0.34, -0.8 + (i % 4) * 0.5 + (i > 3 ? 0.25 : 0), 0.34 + (i > 3 ? 0.4 : 0), (i % 2 ? 0.25 : -0.25), pick(R, M.eggs)); m.scale.y = 1.2; }
    }, colliders: [{ w: 2.0, h: 0.8, d: 1.0, x: 0, y0: 0, z: 0 }] },
    basket: { w: 1.5, d: 1.5, h: 1.8, build(L, R) {
      L.cyl(0.75, 0.55, 0.7, 0, 0, 0, M.straw, 18);
      for (let i = 0; i < 6; i++) { const m = L.sph(0.22, rnd(R, -0.3, 0.3), 0.75, rnd(R, -0.3, 0.3), pick(R, M.eggs)); m.scale.y = 1.2; }
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.05, 8, 24, Math.PI), M.wood); t.position.set(0, 0.7, 0); L.add(t);
    }, colliders: [{ w: 1.4, h: 0.8, d: 1.4, x: 0, y0: 0, z: 0 }] },
    bunny: { w: 1.5, d: 1.4, h: 2.3, build(L) {
      L.sph(0.62, 0, 0.62, 0, M.fur); L.sph(0.4, 0, 1.4, 0.15, M.fur); L.sph(0.22, 0, 0.35, -0.55, M.fur);
      L.cyl(0.1, 0.12, 0.85, -0.17, 1.55, 0.1, M.fur).rotation.z = 0.12; L.cyl(0.1, 0.12, 0.85, 0.17, 1.55, 0.1, M.fur).rotation.z = -0.12;
      L.sph(0.05, -0.15, 1.5, 0.52, M.eye); L.sph(0.05, 0.15, 1.5, 0.52, M.eye); L.sph(0.07, 0, 1.38, 0.55, M.pink);
      L.sph(0.2, -0.3, 0.2, 0.5, M.fur); L.sph(0.2, 0.3, 0.2, 0.5, M.fur);
    }, colliders: [{ w: 1.2, h: 1.2, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 0.8, h: 2.3, d: 0.8, x: 0, y0: 0, z: 0.1 }] },
    flower: { w: 0.9, d: 0.9, h: 2.4, build(L, R) {
      L.cyl(0.05, 0.06, 1.8, 0, 0, 0, M.green); const c = pick(R, M.petals);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; L.sph(0.2, Math.cos(a) * 0.3, 1.95, Math.sin(a) * 0.3, c); }
      L.sph(0.18, 0, 1.95, 0, solid(0xffc83a)); L.box(0.5, 0.05, 0.2, 0.2, 0.7, 0, M.dgreen);
    }, colliders: [{ w: 0.25, h: 2.4, d: 0.25, x: 0, y0: 0, z: 0 }] },
    carrot: { w: 1.0, d: 1.0, h: 2.6, build(L) {
      L.cone(0.45, 1.8, 0, 0.1, 0, M.carrot, 10).rotation.x = Math.PI; L.cone(0.45, 1.8, 0, 0.1, 0, M.carrot, 10).visible = false;
      for (let i = 0; i < 4; i++) { const c = L.cone(0.12, 0.8, Math.cos(i * 1.6) * 0.12, 1.85, Math.sin(i * 1.6) * 0.12, M.green, 6); c.rotation.z = Math.cos(i * 1.6) * 0.3; c.rotation.x = Math.sin(i * 1.6) * 0.3; }
    }, colliders: [{ w: 0.9, h: 1.9, d: 0.9, x: 0, y0: 0, z: 0 }] },
    hay: { w: 1.6, d: 1.6, h: 1.2, build(L) { const m = L.cyl(0.8, 0.8, 1.2, 0, 0, 0, M.straw, 16); L.cyl(0.82, 0.82, 0.05, 0, 0.3, 0, M.wood, 16); L.cyl(0.82, 0.82, 0.05, 0, 0.8, 0, M.wood, 16); }, colliders: [{ w: 1.5, h: 1.2, d: 1.5, x: 0, y0: 0, z: 0 }] },
    picnic: { w: 2.4, d: 1.4, h: 1.0, build(L, R) {
      L.box(2.4, 0.08, 1.4, 0, 0.7, 0, M.wood); for (const sx of [-1.0, 1.0]) for (const sz of [-0.5, 0.5]) L.box(0.1, 0.7, 0.1, sx, 0, sz, M.wood);
      L.box(2.2, 0.02, 1.2, 0, 0.78, 0, M.pastel[0]); const e = L.sph(0.16, -0.5, 0.95, 0, pick(R, M.eggs)); e.scale.y = 1.2; L.cyl(0.18, 0.2, 0.3, 0.4, 0.78, 0.1, M.white);
    }, colliders: [{ w: 2.4, h: 0.8, d: 1.4, x: 0, y0: 0, z: 0 }] },
    hedge: { w: 3.0, d: 0.9, h: 1.7, build(L) { L.box(3.0, 1.6, 0.9, 0, 0, 0, M.dgreen); for (let i = 0; i < 5; i++) L.sph(0.2, -1.2 + i * 0.6, 1.6, 0, M.green); }, },
    tree2: { w: 2.4, d: 2.4, h: 4.2, build(L, R) { L.cyl(0.18, 0.26, 2.2, 0, 0, 0, M.wood); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; L.sph(0.8, Math.cos(a) * 0.7, 2.7 + (i % 2) * 0.35, Math.sin(a) * 0.7, M.green); } L.sph(0.9, 0, 3.2, 0, M.dgreen); for (let i = 0; i < 6; i++) { const a = R() * 6.28; L.sph(0.12, Math.cos(a) * 1.1, 2.5 + R() * 1.2, Math.sin(a) * 1.1, pick(R, M.pastel)); } }, colliders: [{ w: 0.5, h: 2.4, d: 0.5, x: 0, y0: 0, z: 0 }] },
    tulips: { w: 1.8, d: 0.7, h: 0.9, build(L, R) { L.box(1.8, 0.3, 0.7, 0, 0, 0, M.wood); for (let i = 0; i < 6; i++) { const c = pick(R, M.petals); L.cyl(0.03, 0.03, 0.4, -0.7 + i * 0.28, 0.3, 0, M.green); L.sph(0.12, -0.7 + i * 0.28, 0.78, 0, c); } } },

    windmill: { w: 2.0, d: 2.0, h: 4.0, build(L, R) {
      const wh = solid(0xf4f0e6), rd = solid(0xd8503a), wd = solid(0x8a5a2b);
      L.cyl(0.8, 1.0, 2.6, 0, 0, 0, wh, 12); L.cone(1.0, 1.0, 0, 2.6, 0, rd, 12);
      L.box(0.5, 0.8, 0.05, 0, 0, 0.95, wd);
      for (let i = 0; i < 4; i++) { const b = L.box(0.25, 1.7, 0.04, 0, 0, 0, wd); b.position.set(Math.sin(i * 1.5708) * 0.85, 2.3 + Math.cos(i * 1.5708) * 0.85, 1.1); b.rotation.z = -i * 1.5708; }
    }, colliders: [{ w: 1.8, h: 2.6, d: 1.8, x: 0, y0: 0, z: 0 }] },
    chick: { w: 1.4, d: 1.4, h: 1.6, build(L) {
      const y = solid(0xffe24a);
      L.sph(0.65, 0, 0.7, 0, y); L.sph(0.38, 0, 1.4, 0.1, y); L.cone(0.1, 0.25, 0, 1.4, 0.5, solid(0xff9a2a), 6).rotation.x = Math.PI / 2;
      L.sph(0.05, -0.15, 1.5, 0.42, solid(0x111111)); L.sph(0.05, 0.15, 1.5, 0.42, solid(0x111111));
      L.box(0.1, 0.2, 0.2, -0.2, 0, 0.2, solid(0xff9a2a)); L.box(0.1, 0.2, 0.2, 0.2, 0, 0.2, solid(0xff9a2a));
    }, colliders: [{ w: 1.2, h: 1.3, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 0.7, h: 0.5, d: 0.7, x: 0, y0: 1.2, z: 0 }] },
  };
  const recipes = [
    { floor: 'meadow', wall: [['hedge', 3], ['tulips', 2]], mid: [['egg', 3], ['bunny', 1], ['flower', 4], ['basket', 1], ['windmill', 1]] },
    { floor: 'pink', wall: [['tulips', 2], ['basket', 2]], mid: [['egg', 2], ['eggPile', 2], ['picnic', 1], ['flower', 2], ['carrot', 2], ['chick', 2]] },
    { floor: 'lilac', wall: [['hedge', 2], ['flower', 3]], mid: [['bunny', 2], ['egg', 3], ['hay', 2], ['carrot', 1], ['chick', 1], ['windmill', 1]] },
    { floor: 'grass', wall: [['hedge', 3], ['flower', 3]], mid: [['picnic', 1], ['hay', 2], ['basket', 2], ['eggPile', 1], ['flower', 3], ['egg', 1], ['chick', 1]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 3; i++) add(pick(R, M.poster), 1.4, 1.4, 2.0 + R() * 0.5); };
  return { M, P, recipes, decor, light: { sky: 0xffffff, ground: 0xc8f0b0, hemi: 1.4, dir: 0xfff6e0, dirI: 0.5, bg: 0xcdeaff, fog: 0xd8efff, fogFar: 85 } , open: true, edge: ['hedge', 'hedge', 'flower', 'tree2'], hill: 0x8fd070, sky: [0x6ab8f0, 0xdcf1ff], ground: lam(T(TX2.terrain(R, { base: 0x86c86a, blobs: [0x6fb85a, 0xa6d880, 0x7ac460], dots: [0xffffff, 0xffd93d, 0xff8fb8, 0xb59bff], dotN: 90 }))) };
}

/* ===================================================================== MUSEUM */
function themeMuseum(R) {
  const arts = [TX2.monaLisa, TX2.greatWave, TX2.starryNight, TX2.scream, TX2.pearlGirl, TX2.kiss, TX2.waterLilies, TX2.sunflowers].map((f) => lam(T(f(R))));
  const portrait = [arts[0], arts[4], arts[5], arts[7]], wide = [arts[1], arts[2], arts[3], arts[6]];
  const M = {
    floors: {
      marble: lam(T(TX.checker(R, 0xe8e0d0, 0x4a4a4a, 6))), parquet: lam(T(TX.planks(R, 0xb88a52, 40))), stone: lam(T(TX.plaster(R, 0xcdbf9f))), carpet: lam(T(TX.carpet(R, 0x1f4a38, 0x2f6a50, 0xc8a050))),
    },
    wall: lam(T(TX.plaster(R, 0xd9cdb4))), trim: solid(0x8a6a3a), ceil: lam(T(TX.plaster(R, 0xf4ecd8))),
    marbleW: solid(0xeee8dc), gold: solid(0xd9a43a), wood: solid(0x5a3a1c), velvet: solid(0x7a1a2a), glass: glass(0x9ad0e8), stoneM: lam(T(TX.bricks(R, 0xc8bea6, 0x8a8068, 0, 6))),
    black: solid(0x1a1a1e), sand: solid(0xc8a060), turq: solid(0x3aa8a0), arts, portrait, wide,
  };
  const P = {
    pedestal: { w: 0.9, d: 0.9, h: 2.1, build(L, R) {
      L.box(0.8, 1.1, 0.8, 0, 0, 0, M.marbleW); L.box(0.9, 0.08, 0.9, 0, 1.1, 0, M.marbleW);
      L.box(0.34, 0.5, 0.22, 0, 1.18, 0, M.marbleW); L.sph(0.2, 0, 1.9, 0, M.marbleW); L.box(0.12, 0.3, 0.12, -0.26, 1.35, 0, M.marbleW); L.box(0.12, 0.3, 0.12, 0.26, 1.35, 0, M.marbleW);
    }, colliders: [{ w: 0.9, h: 2.1, d: 0.9, x: 0, y0: 0, z: 0 }] },
    statue: { w: 1.4, d: 1.4, h: 3.0, build(L) {
      L.box(1.2, 0.8, 1.2, 0, 0, 0, M.marbleW); L.cyl(0.2, 0.26, 1.3, 0, 0.8, 0, M.marbleW); L.sph(0.3, 0, 2.3, 0, M.marbleW); L.cyl(0.08, 0.1, 0.9, -0.4, 1.4, 0, M.marbleW).rotation.z = 0.5;
      L.cyl(0.08, 0.1, 0.9, 0.35, 1.55, 0, M.marbleW).rotation.z = -1.1; L.cone(0.2, 0.6, 0, 2.6, 0, M.marbleW, 8);
    }, colliders: [{ w: 1.2, h: 0.8, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 0.6, h: 3.0, d: 0.6, x: 0, y0: 0.8, z: 0 }] },
    column: { w: 1.0, d: 1.0, h: H, build(L) { L.box(1.1, 0.4, 1.1, 0, 0, 0, M.marbleW, 1.5); L.cyl(0.4, 0.42, H - 0.8, 0, 0.4, 0, M.marbleW, 20); L.box(1.1, 0.4, 1.1, 0, H - 0.4, 0, M.marbleW, 1.5); } },
    bench: { w: 2.0, d: 0.8, h: 0.55, build(L) { L.box(2.0, 0.12, 0.8, 0, 0.4, 0, M.velvet); L.box(1.9, 0.4, 0.1, 0, 0, 0.3, M.wood); L.box(1.9, 0.4, 0.1, 0, 0, -0.3, M.wood); }, colliders: [{ w: 2.0, h: 0.55, d: 0.8, x: 0, y0: 0, z: 0 }] },
    case: { w: 1.6, d: 1.0, h: 1.6, build(L, R) {
      L.box(1.6, 0.9, 1.0, 0, 0, 0, M.wood); L.box(1.5, 0.7, 0.9, 0, 0.9, 0, M.glass);
      L.cyl(0.14, 0.18, 0.3, -0.3, 0.9, 0, M.gold); L.sph(0.2, 0.3, 1.1, 0, M.turq); L.box(0.4, 0.04, 0.3, 0.3, 0.9, 0, M.velvet);
    }, colliders: [{ w: 1.6, h: 1.6, d: 1.0, x: 0, y0: 0, z: 0 }] },
    sarcophagus: { w: 2.2, d: 1.0, h: 1.6, build(L) {
      L.box(2.2, 0.5, 1.0, 0, 0, 0, M.stoneM, 1.5); L.box(2.0, 0.7, 0.8, 0, 0.5, 0, M.gold); L.sph(0.26, -0.8, 1.35, 0, M.gold); L.box(0.9, 0.05, 0.5, 0.2, 1.2, 0, M.turq); L.box(0.4, 0.05, 0.4, 0.2, 1.25, 0, M.black);
    }, colliders: [{ w: 2.2, h: 1.2, d: 1.0, x: 0, y0: 0, z: 0 }] },
    panel: { w: 3.0, d: 0.3, h: 2.8, build(L, R) {
      L.box(3.0, 2.8, 0.22, 0, 0, 0, M.wood); L.plane(1.1, 1.5, -0.7, 1.5, 0.12, pick(R, M.portrait)); L.plane(1.1, 1.5, 0.7, 1.5, 0.12, pick(R, M.portrait));
      L.plane(1.5, 1.1, -0.5, 1.5, -0.12, pick(R, M.wide), Math.PI); L.plane(1.1, 1.5, 0.8, 1.5, -0.12, pick(R, M.portrait), Math.PI);
    } },
    easel: { w: 1.3, d: 1.2, h: 2.3, build(L, R) {
      L.box(0.07, 2.0, 0.07, -0.5, 0, 0.2, M.wood).rotation.z = 0.1; L.box(0.07, 2.0, 0.07, 0.5, 0, 0.2, M.wood).rotation.z = -0.1; L.box(0.07, 1.8, 0.07, 0, 0, -0.35, M.wood);
      L.box(1.0, 0.07, 0.15, 0, 0.8, 0.3, M.wood); L.plane(1.0, 1.4, 0, 1.55, 0.3, pick(R, M.portrait));
    }, colliders: [{ w: 1.1, h: 2.3, d: 0.8, x: 0, y0: 0, z: 0 }] },
    rope: { w: 3.0, d: 0.4, h: 1.0, build(L) { L.cyl(0.05, 0.05, 1.0, -1.4, 0, 0, M.gold); L.cyl(0.05, 0.05, 1.0, 1.4, 0, 0, M.gold); L.box(2.8, 0.05, 0.05, 0, 0.85, 0, M.velvet); }, colliders: [{ w: 3.0, h: 0.9, d: 0.2, x: 0, y0: 0, z: 0 }] },
    urn: { w: 1.0, d: 1.0, h: 1.8, build(L) { L.box(0.8, 0.9, 0.8, 0, 0, 0, M.stoneM, 1.5); const u = L.sph(0.42, 0, 1.3, 0, M.turq); u.scale.y = 1.2; L.cyl(0.14, 0.2, 0.2, 0, 1.7, 0, M.turq); }, colliders: [{ w: 0.9, h: 1.8, d: 0.9, x: 0, y0: 0, z: 0 }] },

    dino: { w: 2.6, d: 1.4, h: 2.2, build(L, R) {
      const bone = solid(0xe8e0c8);
      L.box(2.6, 0.1, 1.2, 0, 0, 0, M.dark ?? solid(0x2a2a30));
      L.box(2.4, 0.12, 0.12, 0, 1.0, 0, bone);
      for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.55 - Math.abs(i - 2.5) * 0.04, 0.04, 8, 18, Math.PI), bone); t.position.set(-0.9 + i * 0.36, 1.0, 0); t.rotation.y = Math.PI / 2; L.add(t); }
      L.sph(0.3, 1.45, 1.35, 0, bone).scale.set(1.6, 0.8, 0.8); for (const x of [-0.5, 0.5]) L.cyl(0.05, 0.05, 1.0, x, 0.1, 0, bone, 8);
    }, colliders: [{ w: 2.6, h: 1.7, d: 1.0, x: 0, y0: 0, z: 0 }] },
    bust: { w: 0.8, d: 0.8, h: 2.0, build(L) {
      const st = solid(0xd8d2c4);
      L.box(0.7, 1.3, 0.7, 0, 0, 0, st, 1.5); L.box(0.8, 0.1, 0.8, 0, 1.3, 0, st, 1.5);
      L.box(0.5, 0.35, 0.3, 0, 1.4, 0, st); L.sph(0.2, 0, 1.85, 0, st); L.box(0.08, 0.1, 0.1, 0, 1.8, 0.2, st);
    } },
  };
  const recipes = [
    { floor: 'marble', wall: [['pedestal', 3], ['urn', 2], ['bench', 1], ['bust', 1]], mid: [['statue', 2], ['column', 2], ['case', 1], ['rope', 1], ['dino', 1]] },
    { floor: 'parquet', wall: [['bench', 2], ['pedestal', 2], ['bust', 2]], mid: [['panel', 2], ['easel', 2], ['bench', 1], ['rope', 1]] },
    { floor: 'stone', wall: [['sarcophagus', 2], ['pedestal', 2], ['urn', 2]], mid: [['case', 2], ['sarcophagus', 1], ['column', 2], ['statue', 1], ['dino', 1]] },
    { floor: 'carpet', wall: [['bench', 3], ['urn', 2], ['bust', 1]], mid: [['panel', 2], ['statue', 1], ['case', 1], ['easel', 1], ['column', 1], ['dino', 1]] },
  ];
  const decor = (R, room, add) => { add(pick(R, M.portrait), 1.2, 1.6, 2.2); add(pick(R, M.wide), 1.6, 1.2, 2.3); add(pick(R, M.portrait), 1.2, 1.6, 2.2); add(pick(R, M.wide), 1.6, 1.2, 2.3); };
  return { M, P, recipes, decor, light: { sky: 0xfff4e0, ground: 0xa08a6a, hemi: 1.2, dir: 0xffe8c0, dirI: 0.55, bg: 0x2a2420, fog: 0x2a2420, fogFar: 75 } };
}

/* ===================================================================== JUNGLE */
function themeJungle(R) {
  const M = {
    floors: {
      grass: lam(T(TX.grass(R, 0x2f6a2a))), mud: lam(T(TX.plaster(R, 0x5a4028))), moss: lam(T(TX.bricks(R, 0x6a7a5a, 0x2a3a22, 0.7, 5))), wood: lam(T(TX.planks(R, 0x5a3a1c, 48))),
    },
    wall: lam(T(TX2.canopy(R))), trim: solid(0x4a3018), ceil: lam(T(TX2.canopy(R))),
    trunk: lam(T(TX.planks(R, 0x6a4426, 128))), bark: solid(0x5a3a20), leaf: [solid(0x2f8a38), solid(0x3fae48), solid(0x1f6a30)], palm: solid(0x2a9a3a), stone: lam(T(TX.bricks(R, 0x8a9078, 0x3a4030, 0.8, 5))),
    gold: solid(0xe8c23a), red: solid(0xd8283a), orange: solid(0xff8a1a), bamboo: lam(T(TX2.bamboo(R))), vines: new THREE.MeshLambertMaterial({ map: T(TX.leaves(R)), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }),
    mural: [0, 1].map(() => lam(T(TX2.jungleMural(R)))), mush: lam(T(TX.mushroom(R))), cream: solid(0xefe2c8), rope: solid(0xb89a5a), dark: solid(0x2a2a22), water: solid(0x3a8aa0),
  };
  const P = {
    tree: { w: 2.6, d: 2.6, h: H, build(L, R) {
      L.cyl(0.7, 0.9, H, 0, 0, 0, M.trunk, 14);
      for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28, c = L.cone(0.35, 1.2, Math.cos(a) * 0.95, 0.4, Math.sin(a) * 0.95, M.bark, 6); c.rotation.z = Math.cos(a) * 0.5; c.rotation.x = -Math.sin(a) * 0.5; }
    }, colliders: [{ w: 1.8, h: H, d: 1.8, x: 0, y0: 0, z: 0 }] },
    palm: { w: 2.6, d: 2.6, h: 4.0, build(L, R) {
      const t = L.cyl(0.14, 0.22, 3.3, 0, 0, 0, M.bark, 8); t.rotation.z = 0.08; t.position.x = 0.13;
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, c = L.cone(0.28, 1.8, 0.2 + Math.cos(a) * 0.8, 3.3, Math.sin(a) * 0.8, M.palm, 4); c.rotation.z = -Math.cos(a) * 1.25; c.rotation.x = Math.sin(a) * 1.25; }
      L.sph(0.13, 0.15, 3.25, 0.1, M.bark); L.sph(0.13, 0.28, 3.2, -0.1, M.bark);
    }, colliders: [{ w: 0.5, h: 3.4, d: 0.5, x: 0.1, y0: 0, z: 0 }] },
    fern: { w: 1.5, d: 1.5, h: 1.2, build(L, R) { for (let i = 0; i < 9; i++) { const c = L.cone(0.35, rnd(R, 0.9, 1.5), rnd(R, -0.5, 0.5), 0, rnd(R, -0.5, 0.5), pick(R, M.leaf), 7); c.rotation.z = rnd(R, -0.35, 0.35); c.rotation.x = rnd(R, -0.35, 0.35); } }, colliders: [{ w: 1.0, h: 0.9, d: 1.0, x: 0, y0: 0, z: 0 }] },
    flower: { w: 1.6, d: 1.6, h: 2.2, build(L, R) {
      L.cyl(0.07, 0.1, 1.5, 0, 0, 0, M.leaf[2]); const c = pick(R, [M.red, M.orange, solid(0xff6ad0)]);
      for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28, p = L.cone(0.35, 1.0, Math.cos(a) * 0.35, 1.5, Math.sin(a) * 0.35, c, 5); p.rotation.z = -Math.cos(a) * 0.5; p.rotation.x = Math.sin(a) * 0.5; }
      L.sph(0.22, 0, 1.75, 0, M.gold); L.box(0.7, 0.05, 0.3, 0.4, 0.5, 0, M.leaf[0]);
    }, colliders: [{ w: 0.3, h: 2.2, d: 0.3, x: 0, y0: 0, z: 0 }] },
    rock: { w: 2.0, d: 1.7, h: 1.3, build(L) { const m = L.sph(0.9, 0, 0.55, 0, M.stone); m.scale.set(1.1, 0.78, 0.95); const m2 = L.sph(0.5, 0.65, 0.35, 0.3, M.stone); m2.scale.set(1, 0.8, 1); for (let i = 0; i < 3; i++) L.sph(0.25, -0.4 + i * 0.4, 0.85, 0, M.leaf[i % 3]).scale.y = 0.4; }, colliders: [{ w: 1.8, h: 1.0, d: 1.5, x: 0, y0: 0, z: 0 }] },
    totem: { w: 1.1, d: 1.1, h: 3.2, build(L) {
      for (let i = 0; i < 3; i++) { L.box(0.9 - i * 0.1, 0.95, 0.9 - i * 0.1, 0, i * 0.95, 0, M.stone, 1.5); L.box(0.5, 0.15, 0.06, 0, i * 0.95 + 0.55, 0.43 - i * 0.05, M.dark); L.box(0.14, 0.14, 0.06, -0.18, i * 0.95 + 0.3, 0.43 - i * 0.05, M.gold); L.box(0.14, 0.14, 0.06, 0.18, i * 0.95 + 0.3, 0.43 - i * 0.05, M.gold); }
      L.cone(0.3, 0.4, 0, 2.85, 0, M.gold, 4);
    }, colliders: [{ w: 1.0, h: 3.2, d: 1.0, x: 0, y0: 0, z: 0 }] },
    bamboo: { w: 1.8, d: 1.8, h: 4.2, build(L, R) { for (let i = 0; i < 7; i++) L.cyl(0.07, 0.08, 3.4 + R() * 0.8, rnd(R, -0.6, 0.6), 0, rnd(R, -0.6, 0.6), M.bamboo, 8); }, colliders: [{ w: 1.3, h: 4.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
    log: { w: 3.0, d: 1.0, h: 1.0, build(L) { const l = L.cyl(0.45, 0.45, 3.0, 0, 0, 0, M.trunk, 12); l.rotation.z = Math.PI / 2; l.position.y = 0.45; L.cyl(0.46, 0.46, 0.02, 1.5, 0.45, 0, M.cream, 12).rotation.z = Math.PI / 2; }, colliders: [{ w: 3.0, h: 0.9, d: 0.9, x: 0, y0: 0, z: 0 }] },
    shroom: { w: 1.5, d: 1.5, h: 2.1, build(L) { L.cyl(0.25, 0.3, 1.2, 0, 0, 0, M.cream); const c = L.sph(0.95, 0, 1.2, 0, M.mush); c.scale.y = 0.55; }, colliders: [{ w: 0.5, h: 1.2, d: 0.5, x: 0, y0: 0, z: 0 }, { w: 1.5, h: 0.5, d: 1.5, x: 0, y0: 1.2, z: 0 }] },
    hut: { w: 3.0, d: 2.4, h: 3.2, build(L) {
      L.box(0.2, 1.8, 0.2, -1.3, 0, -1.0, M.bark); L.box(0.2, 1.8, 0.2, 1.3, 0, -1.0, M.bark); L.box(0.2, 1.8, 0.2, -1.3, 0, 1.0, M.bark); L.box(0.2, 1.8, 0.2, 1.3, 0, 1.0, M.bark);
      L.box(3.0, 0.14, 2.4, 0, 1.8, 0, M.wood2 || M.bark); L.cone(2.1, 1.3, 0, 1.95, 0, solid(0xc8a050), 4).rotation.y = Math.PI / 4;
    }, colliders: [{ w: 0.3, h: 1.9, d: 0.3, x: -1.3, y0: 0, z: -1.0 }, { w: 0.3, h: 1.9, d: 0.3, x: 1.3, y0: 0, z: -1.0 }, { w: 0.3, h: 1.9, d: 0.3, x: -1.3, y0: 0, z: 1.0 }, { w: 0.3, h: 1.9, d: 0.3, x: 1.3, y0: 0, z: 1.0 }, { w: 3.0, h: 1.3, d: 2.4, x: 0, y0: 1.9, z: 0 }] },
    pond: { w: 3.0, d: 2.6, h: 0.3, build(L) { L.box(3.0, 0.1, 2.6, 0, 0, 0, M.water); for (let i = 0; i < 4; i++) L.cyl(0.35, 0.35, 0.03, -0.9 + i * 0.6, 0.1, (i % 2 ? 0.4 : -0.3), M.leaf[0]); }, },

    hammock: { w: 2.6, d: 1.0, h: 1.6, build(L, R) {
      const wd = solid(0x6a4a2a);
      L.cyl(0.1, 0.12, 1.6, -1.2, 0, 0, wd, 8); L.cyl(0.1, 0.12, 1.6, 1.2, 0, 0, wd, 8);
      L.box(2.3, 0.08, 0.6, 0, 0.75, 0, solid(0xd8503a)); L.box(0.5, 0.12, 0.35, -0.8, 0.83, 0, solid(0xf2e0b0));
    }, colliders: [{ w: 0.25, h: 1.6, d: 0.25, x: -1.2, y0: 0, z: 0 }, { w: 0.25, h: 1.6, d: 0.25, x: 1.2, y0: 0, z: 0 }, { w: 2.3, h: 0.15, d: 0.6, x: 0, y0: 0.7, z: 0 }] },
    waterfall: { w: 2.6, d: 1.6, h: 3.4, build(L, R) {
      const st = solid(0x6a6a62); const wt = new THREE.MeshLambertMaterial({ color: 0x7ad0ff, transparent: true, opacity: 0.7 });
      for (const [x, y, z, r] of [[-0.6, 0.6, 0, 0.8], [0.7, 0.5, 0.1, 0.7], [0, 1.6, -0.3, 0.9], [-0.4, 2.4, -0.4, 0.6]]) L.sph(r, x, y, z, st).scale.y = 0.9;
      L.box(0.8, 2.6, 0.12, 0, 0.5, 0.35, wt); L.cyl(0.9, 0.9, 0.08, 0, 0.02, 0.7, wt, 20);
    }, colliders: [{ w: 2.2, h: 1.4, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 1.4, h: 2.0, d: 1.0, x: 0, y0: 1.4, z: -0.3 }] },
  };
  const recipes = [
    { floor: 'grass', wall: [['tree', 3], ['fern', 3]], mid: [['palm', 2], ['flower', 2], ['rock', 2], ['fern', 3], ['log', 1], ['hammock', 1]] },
    { floor: 'mud', wall: [['bamboo', 3], ['rock', 2]], mid: [['hut', 1], ['totem', 1], ['log', 2], ['flower', 2], ['shroom', 2], ['waterfall', 1]] },
    { floor: 'moss', wall: [['tree', 2], ['totem', 2]], mid: [['rock', 3], ['shroom', 2], ['pond', 1], ['palm', 1], ['fern', 2], ['waterfall', 1]] },
    { floor: 'wood', wall: [['bamboo', 2], ['fern', 3]], mid: [['hut', 1], ['palm', 2], ['totem', 1], ['flower', 2], ['pond', 1], ['hammock', 1]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 4; i++) add(M.vines, 1.6, 3.2, 2.2 + R() * 0.8, true); add(pick(R, M.mural), 1.5, 1.1, 2.0); };
  return { M, P, recipes, decor, light: { sky: 0xd0ffd0, ground: 0x2a4a22, hemi: 1.1, dir: 0xfff0b0, dirI: 0.6, bg: 0x0f2a18, fog: 0x102f1a, fogFar: 55 } , open: true, edge: ['tree', 'palm', 'bamboo', 'tree', 'fern'], hill: 0x1f5a2a, sky: [0x2a6a5a, 0xa8d8a8], ground: lam(T(TX2.terrain(R, { base: 0x2f6a2a, blobs: [0x244f20, 0x5a4028, 0x3f8a36], leaves: [0x1f6a30, 0x3fae48, 0x2a8a38] }))) };
}

/* ===================================================================== FREEZE FRAME (action movie, everything stopped mid-action) */
function themeFreeze(R) {
  const M = {
    floors: {
      road: lam(T(TX2.road(R))), plate: lam(T(TX2.plate(R))), concrete: lam(T(TX.checker(R, 0x8a8a90, 0x777780, 4))), tile: lam(T(TX.bricks(R, 0x7a7a80, 0x30303a, 0, 6))),
    },
    wall: lam(T(TX2.facade(R))), trim: solid(0x2a2a30), ceil: lam(T(TX2.sunset())),
    red: solid(0xc8202a), blue: solid(0x2a4aa8), white: solid(0xeeeeee), black: solid(0x14141a), dark: solid(0x2a2a30), steel: solid(0x8a9098), rubber: solid(0x1a1a1a), yellow: solid(0xf0c030), orange: solid(0xe8641a),
    fire: glow(0xff7a1a), fireY: glow(0xffd24a), fireR: glow(0xff3a1a), bullet: glow(0xffe890), flash: glow(0xfff0a0), sparks: glow(0xffc84a), glass: glass(0x9ad8f0), water: glass(0x5ab0ff), siren: glow(0xff2a2a), sirenB: glow(0x3a6aff),
    skin: solid(0xe8b890), suit: solid(0x1a1a24), shirt: solid(0xf4f4f4), vest: solid(0x5a3a2a), tie: solid(0xb81c2c), asphalt: solid(0x2a2a30), barrelR: solid(0xb83a1a), crate: solid(0x9a6a3a),
    poster: [0, 1, 2].map(() => lam(T(TX2.actionPoster(R)))), graffiti: clear(T(TX2.graffiti(R))),
  };
  const gun = (L, x, y, z, dirx) => { L.box(0.28 * dirx, 0.07, 0.07, x, y, z, M.dark); L.box(0.07, 0.14, 0.07, x - 0.08 * dirx, y - 0.1, z, M.dark); };
  const man = (L, x, y0, z, lean, suit, face) => { // a frozen stickman-style action figure, leaning, arm out with a pistol
    L.cyl(0.07, 0.07, 0.85, x - 0.1, y0, z, suit).rotation.z = -lean * 0.6; L.cyl(0.07, 0.07, 0.85, x + 0.14, y0 + 0.02, z, suit).rotation.z = lean * 0.4;
    L.box(0.34, 0.6, 0.2, x, y0 + 0.82, z, suit).rotation.z = -lean * 0.4; L.sph(0.14, x - lean * 0.18, y0 + 1.58, z, M.skin);
    L.cyl(0.05, 0.05, 0.75, x + face * 0.35, y0 + 1.18, z, M.skin).rotation.z = Math.PI / 2; gun(L, x + face * 0.82, y0 + 1.2, z, face);
    L.cyl(0.05, 0.05, 0.55, x - face * 0.2, y0 + 1.0, z - 0.2, M.skin).rotation.z = lean * 0.8;
  };
  const P = {
    flipCar: { w: 4.6, d: 2.6, h: 3.6, build(L) {
      const s = L.sub(0, 2.0, 0, 0.35, 0.15, 1.05); // car tumbling in mid-air, floating
      s.box(4.2, 0.7, 1.9, 0, 0, 0, M.red); s.box(2.2, 0.7, 1.7, -0.2, 0.7, 0, M.red); s.box(2.0, 0.55, 1.62, -0.2, 0.74, 0, M.glass);
      s.box(0.5, 0.18, 1.7, 1.9, 0.3, 0, M.white); for (const x of [-1.3, 1.3]) for (const z of [-1.0, 1.0]) s.cyl(0.4, 0.4, 0.3, x, -0.3, z, M.rubber, 14).rotation.x = Math.PI / 2;
      s.box(0.2, 0.2, 0.5, 2.1, 0.25, 0.6, M.fireY); s.box(0.2, 0.2, 0.5, 2.1, 0.25, -0.6, M.fireY);
      for (let i = 0; i < 6; i++) L.box(0.12, 0.12, 0.12, -1.6 + i * 0.7, 0.4 + (i % 3) * 0.6, (i % 2 ? 0.9 : -0.9), M.glass);
      L.sph(0.2, 1.6, 0.35, 0.6, M.sparks); L.sph(0.12, 1.9, 0.7, -0.4, M.sparks);
    }, colliders: [{ w: 4.4, h: 2.1, d: 2.6, x: 0, y0: 1.5, z: 0 }] },
    shootout: { w: 5.0, d: 1.4, h: 2.2, build(L) {
      man(L, -2.1, 0, 0, 0.35, M.suit, 1); man(L, 2.1, 0, 0, -0.35, M.vest, -1);
      L.cone(0.1, 0.35, -1.3, 1.17, 0, M.flash, 6).rotation.z = -Math.PI / 2; L.cone(0.1, 0.35, 1.3, 1.17, 0, M.flash, 6).rotation.z = Math.PI / 2;
      for (const [x, y] of [[-0.6, 1.22], [0.6, 1.17], [0.0, 1.2]]) L.cyl(0.03, 0.03, 0.3, x, y - 0.0, 0, M.bullet).rotation.z = Math.PI / 2;
      L.box(0.04, 0.04, 0.04, -1.5, 1.0, 0.1, M.yellow); L.box(0.04, 0.04, 0.04, 1.6, 0.8, -0.2, M.yellow);
    }, colliders: [{ w: 0.5, h: 2.0, d: 0.5, x: -2.1, y0: 0, z: 0 }, { w: 0.5, h: 2.0, d: 0.5, x: 2.1, y0: 0, z: 0 }] },
    fireball: { w: 3.0, d: 3.0, h: 3.6, build(L, R) {
      L.sph(0.9, 0, 1.0, 0, M.fire); L.sph(0.65, 0.3, 1.6, 0.1, M.fireY); L.sph(0.55, -0.55, 0.8, 0.2, M.fireR); L.sph(0.5, 0.5, 0.55, -0.4, M.fire); L.sph(0.4, -0.2, 2.1, -0.1, M.fireR); L.sph(0.3, 0.4, 2.4, 0.2, M.fireY);
      for (let i = 0; i < 12; i++) { const a = R() * 6.28, d = 1.0 + R() * 0.6; L.box(0.15 + R() * 0.2, 0.1 + R() * 0.15, 0.15, Math.cos(a) * d, 0.3 + R() * 2.4, Math.sin(a) * d, pick(R, [M.dark, M.steel, M.crate])).rotation.set(R() * 3, R() * 3, R() * 3); }
    }, colliders: [{ w: 2.0, h: 2.6, d: 2.0, x: 0, y0: 0, z: 0 }] },
    moto: { w: 3.0, d: 1.2, h: 3.0, build(L) {
      const s = L.sub(0, 1.7, 0, 0, 0.3, -0.45);
      s.cyl(0.4, 0.4, 0.14, -0.95, 0, 0, M.rubber, 14).rotation.x = Math.PI / 2; s.cyl(0.4, 0.4, 0.14, 0.95, 0, 0, M.rubber, 14).rotation.x = Math.PI / 2;
      s.box(1.8, 0.25, 0.3, 0, 0.25, 0, M.blue); s.box(0.6, 0.35, 0.34, -0.1, 0.5, 0, M.red); s.box(0.5, 0.1, 0.4, -0.5, 0.75, 0, M.black); s.box(0.08, 0.6, 0.08, 0.75, 0.3, 0, M.steel).rotation.z = -0.3; s.box(0.08, 0.08, 0.7, 0.85, 0.85, 0, M.steel);
      s.box(0.3, 0.6, 0.22, -0.55, 0.95, 0, M.suit); s.sph(0.17, -0.45, 1.45, 0, M.red);
      L.cone(0.14, 0.5, -1.0, 1.4, 0.1, M.fire, 6).rotation.z = Math.PI / 2;
    }, colliders: [{ w: 2.4, h: 1.8, d: 0.8, x: 0, y0: 1.2, z: 0 }] },
    hydrant: { w: 1.6, d: 1.6, h: 3.2, build(L) {
      L.cyl(0.25, 0.3, 0.9, 0, 0, 0, M.red); L.sph(0.27, 0, 0.95, 0, M.red); L.cyl(0.35, 0.35, 0.08, 0, 0.5, 0, M.red); L.cyl(0.1, 0.1, 0.8, 0, 0.55, 0.3, M.red).rotation.x = Math.PI / 2;
      L.cone(0.18, 1.6, 0.1, 1.15, 0.3, M.water, 8); L.sph(0.14, 0.2, 2.8, 0.4, M.water); L.sph(0.1, -0.1, 2.4, 0.5, M.water); L.sph(0.12, 0.45, 2.0, 0.2, M.water); L.sph(0.08, 0.6, 1.4, 0.7, M.water);
    }, colliders: [{ w: 0.7, h: 1.2, d: 0.7, x: 0, y0: 0, z: 0 }] },
    barrels: { w: 1.8, d: 1.2, h: 1.9, build(L, R) {
      L.cyl(0.4, 0.4, 1.0, -0.45, 0, 0, M.barrelR, 14); L.cyl(0.4, 0.4, 1.0, 0.45, 0, 0, M.barrelR, 14); L.cyl(0.4, 0.4, 1.0, 0, 1.0, 0, M.barrelR, 14);
      L.cyl(0.41, 0.41, 0.06, -0.45, 0.5, 0, M.dark, 14); L.cyl(0.41, 0.41, 0.06, 0.45, 0.5, 0, M.dark, 14);
    }, colliders: [{ w: 1.8, h: 1.0, d: 0.9, x: 0, y0: 0, z: 0 }, { w: 0.9, h: 1.9, d: 0.9, x: 0, y0: 0, z: 0 }] },
    crates: { w: 2.0, d: 1.4, h: 1.7, build(L) { L.box(1.0, 1.0, 1.0, -0.5, 0, 0, M.crate, 1); L.box(1.0, 1.0, 1.0, 0.55, 0, 0.1, M.crate, 1); L.box(0.9, 0.9, 0.9, 0, 1.0, 0.05, M.crate, 1).rotation.y = 0.3; L.box(0.5, 0.5, 0.5, 0.7, 1.0, 0.4, M.crate, 1).rotation.y = -0.4; } },
    dumpster: { w: 2.6, d: 1.3, h: 1.5, build(L) { L.box(2.6, 1.2, 1.3, 0, 0.2, 0, solid(0x2a6a3a)); L.box(2.7, 0.12, 1.4, 0, 1.4, 0, M.dark); for (const x of [-1.0, 1.0]) L.cyl(0.14, 0.14, 0.1, x, 0, 0.5, M.rubber, 10).rotation.x = Math.PI / 2; }, colliders: [{ w: 2.6, h: 1.5, d: 1.3, x: 0, y0: 0, z: 0 }] },
    policeCar: { w: 4.4, d: 1.9, h: 1.7, build(L) {
      L.box(4.2, 0.7, 1.8, 0, 0.3, 0, M.white); L.box(2.0, 0.55, 1.6, -0.2, 1.0, 0, M.white); L.box(2.0, 0.45, 1.64, -0.2, 1.05, 0, M.glass); L.box(2.3, 0.28, 1.84, 0, 0.5, 0, M.blue);
      L.box(0.5, 0.15, 0.5, -0.2, 1.55, 0.35, M.siren); L.box(0.5, 0.15, 0.5, -0.2, 1.55, -0.35, M.sirenB);
      for (const x of [-1.3, 1.3]) for (const z of [-0.9, 0.9]) L.cyl(0.35, 0.35, 0.25, x, 0, z, M.rubber, 14).rotation.x = Math.PI / 2;
    }, colliders: [{ w: 4.2, h: 1.0, d: 1.8, x: 0, y0: 0, z: 0 }, { w: 2.0, h: 1.7, d: 1.6, x: -0.2, y0: 0, z: 0 }] },
    glassBurst: { w: 2.4, d: 2.4, h: 3.0, build(L, R) {
      for (let i = 0; i < 24; i++) { const a = R() * 6.28, d = R() * 1.1; L.box(0.1 + R() * 0.25, 0.02, 0.1 + R() * 0.2, Math.cos(a) * d, 0.3 + R() * 2.4, Math.sin(a) * d, M.glass).rotation.set(R() * 3, R() * 3, R() * 3); }
    }, colliders: NOCOL },
    lamp: { w: 0.6, d: 0.6, h: 3.4, build(L) { L.cyl(0.07, 0.1, 3.2, 0, 0, 0, M.dark); L.box(0.6, 0.12, 0.2, 0.2, 3.2, 0, M.dark); L.box(0.3, 0.08, 0.2, 0.42, 3.12, 0, M.fireY); }, colliders: [{ w: 0.25, h: 3.4, d: 0.25, x: 0, y0: 0, z: 0 }] },

    phonebooth: { w: 1.0, d: 1.0, h: 2.5, build(L) {
      L.box(1.0, 0.1, 1.0, 0, 0, 0, M.red); L.box(1.0, 0.2, 1.0, 0, 2.3, 0, M.red);
      for (const sx of [-0.45, 0.45]) for (const sz of [-0.45, 0.45]) L.box(0.1, 2.2, 0.1, sx, 0.1, sz, M.red);
      L.box(0.8, 1.9, 0.04, 0, 0.3, -0.46, M.glass); L.box(0.04, 1.9, 0.8, -0.46, 0.3, 0, M.glass); L.box(0.04, 1.9, 0.8, 0.46, 0.3, 0, M.glass);
      L.box(0.3, 0.4, 0.15, 0, 1.2, -0.38, M.dark);
    } },
    busstop: { w: 3.2, d: 0.9, h: 2.6, build(L) {
      L.box(3.0, 0.1, 0.9, 0, 2.4, 0, M.dark); L.box(0.1, 2.4, 0.1, -1.4, 0, -0.35, M.steel); L.box(0.1, 2.4, 0.1, 1.4, 0, -0.35, M.steel);
      L.box(2.8, 1.5, 0.04, 0, 0.7, -0.4, M.glass); L.box(2.0, 0.1, 0.5, 0, 0.5, -0.1, M.dark); L.box(0.7, 1.0, 0.04, 1.0, 0.9, -0.36, pick(R, M.poster));
    }, colliders: [{ w: 3.0, h: 0.6, d: 0.5, x: 0, y0: 0, z: -0.1 }, { w: 3.0, h: 0.2, d: 0.9, x: 0, y0: 2.4, z: 0 }, { w: 0.15, h: 2.4, d: 0.15, x: -1.4, y0: 0, z: -0.35 }, { w: 0.15, h: 2.4, d: 0.15, x: 1.4, y0: 0, z: -0.35 }] },
    newsstand: { w: 2.0, d: 1.4, h: 2.2, build(L, R) {
      L.box(2.0, 1.0, 1.0, 0, 0, 0.2, M.blue); L.box(2.1, 0.08, 1.1, 0, 1.0, 0.2, M.dark);
      for (let i = 0; i < 4; i++) L.box(0.35, 0.45, 0.04, -0.7 + i * 0.47, 1.1, 0.5, pick(R, M.poster));
      L.box(0.08, 1.2, 0.08, -0.95, 1.1, -0.25, M.steel); L.box(0.08, 1.2, 0.08, 0.95, 1.1, -0.25, M.steel); L.box(2.2, 0.1, 1.2, 0, 2.2, 0.15, M.yellow);
    }, colliders: [{ w: 2.0, h: 1.0, d: 1.0, x: 0, y0: 0, z: 0.2 }, { w: 2.2, h: 0.1, d: 1.2, x: 0, y0: 2.2, z: 0.15 }] },
    cones: { w: 1.6, d: 1.6, h: 1.0, build(L, R) {
      for (let i = 0; i < 3; i++) { const x = -0.45 + i * 0.5, z = (i % 2) * 0.4 - 0.2; L.cone(0.2, 0.7, x, 0, z, M.orange, 12); L.cyl(0.14, 0.14, 0.12, x, 0.3, z, M.white, 12); L.box(0.4, 0.05, 0.4, x, 0, z, M.dark); }
    }, colliders: [{ w: 1.4, h: 0.7, d: 0.9, x: 0, y0: 0, z: 0 }] },
  };
  const recipes = [
    { floor: 'road', wall: [['policeCar', 1], ['lamp', 2], ['dumpster', 1]], mid: [['flipCar', 1], ['hydrant', 1], ['glassBurst', 1], ['cones', 2]] },
    { floor: 'concrete', wall: [['newsstand', 1], ['barrels', 2], ['dumpster', 1]], mid: [['shootout', 1], ['phonebooth', 2], ['glassBurst', 1], ['cones', 1]] },
    { floor: 'plate', wall: [['busstop', 1], ['barrels', 2], ['lamp', 1]], mid: [['fireball', 1], ['moto', 1], ['phonebooth', 1], ['barrels', 1]] },
    { floor: 'tile', wall: [['dumpster', 2], ['policeCar', 1], ['lamp', 2], ['newsstand', 1]], mid: [['shootout', 1], ['hydrant', 1], ['moto', 1], ['fireball', 1], ['cones', 1]] },
  ];
  const decor = (R, room, add) => { add(pick(R, M.poster), 1.2, 1.5, 2.2); add(M.graffiti, 2.4, 1.8, 2.0); add(pick(R, M.poster), 1.2, 1.5, 2.2); };
  return { M, P, recipes, decor, light: { sky: 0xffd6a0, ground: 0x40302a, hemi: 1.15, dir: 0xffb070, dirI: 0.8, bg: 0x3a2030, fog: 0x4a2a38, fogFar: 60 } };
}

/* ===================================================================== JAPANESE GARDEN */
function themeZen(R) {
  const M = {
    floors: {
      sand: lam(T(TX2.raked(R))), moss: lam(T(TX.grass(R, 0x5a8a4a))), stone: lam(T(TX2.cobble(R, 0x9a9aa0))), wood: lam(T(TX.planks(R, 0xa8743a, 56))),
    },
    wall: lam(T(TX2.shoji(R))), trim: solid(0x6a4226), ceil: lam(T(TX2.skyday())),
    red: solid(0xc8202a), dkred: solid(0x8a1a22), wood: solid(0x8a5a2b), dkWood: solid(0x5a3a1c), stone: lam(T(TX.bricks(R, 0xa8a8a0, 0x5a5a54, 0.4, 5))), grey: solid(0x9a9a98), black: solid(0x2a2a30),
    pink: [solid(0xffb3d1), solid(0xff9ac0), solid(0xffd0e0)], maple: [solid(0xd8382a), solid(0xe8641a), solid(0xc02a2a)], green: [solid(0x2f7a38), solid(0x3f9a46)], pine: solid(0x1f5a30),
    water: solid(0x3a8ab0), koi: [solid(0xff7a1a), solid(0xffffff), solid(0xff3a2a)], bamboo: lam(T(TX2.bamboo(R))), paper: glow(0xffe8a0), gold: solid(0xe0b040),
    scroll: [0, 1].map(() => lam(T(TX2.kakemono(R)))), trunk: solid(0x4a3020), roof: solid(0x3a3a44),
  };
  const P = {
    sakura: { w: 3.2, d: 3.2, h: 4.2, build(L, R) {
      L.cyl(0.18, 0.3, 2.4, 0, 0, 0, M.trunk, 8); L.cyl(0.08, 0.12, 1.2, 0.4, 1.8, 0, M.trunk, 6).rotation.z = -0.8; L.cyl(0.08, 0.12, 1.2, -0.4, 1.9, 0, M.trunk, 6).rotation.z = 0.8;
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = i === 0 ? 0 : 0.95; L.sph(0.65 + R() * 0.25, Math.cos(a) * r, 2.9 + (i % 3) * 0.3, Math.sin(a) * r, pick(R, M.pink)); }
    }, colliders: [{ w: 0.6, h: 2.6, d: 0.6, x: 0, y0: 0, z: 0 }, { w: 2.4, h: 1.4, d: 2.4, x: 0, y0: 2.6, z: 0 }] },
    maple: { w: 2.6, d: 2.6, h: 3.6, build(L, R) { L.cyl(0.14, 0.22, 1.9, 0, 0, 0, M.trunk, 8); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; L.sph(0.6, Math.cos(a) * 0.7, 2.4 + (i % 2) * 0.35, Math.sin(a) * 0.7, pick(R, M.maple)); } L.sph(0.7, 0, 2.9, 0, M.maple[1]); }, colliders: [{ w: 0.5, h: 2.0, d: 0.5, x: 0, y0: 0, z: 0 }, { w: 1.9, h: 1.6, d: 1.9, x: 0, y0: 2.0, z: 0 }] },
    lantern: { w: 0.9, d: 0.9, h: 2.0, build(L) {
      L.box(0.7, 0.2, 0.7, 0, 0, 0, M.stone, 1.5); L.cyl(0.14, 0.14, 0.8, 0, 0.2, 0, M.stone, 8); L.box(0.6, 0.12, 0.6, 0, 1.0, 0, M.stone, 1.5);
      L.box(0.4, 0.4, 0.4, 0, 1.12, 0, M.paper); L.box(0.2, 0.4, 0.02, 0, 1.12, 0.21, M.dkWood); L.cone(0.5, 0.35, 0, 1.52, 0, M.stone, 4).rotation.y = Math.PI / 4; L.sph(0.1, 0, 1.92, 0, M.stone);
    }, colliders: [{ w: 0.7, h: 2.0, d: 0.7, x: 0, y0: 0, z: 0 }] },
    torii: { w: 4.2, d: 0.9, h: 4.0, build(L) {
      L.cyl(0.24, 0.28, 3.4, -1.55, 0, 0, M.red, 12); L.cyl(0.24, 0.28, 3.4, 1.55, 0, 0, M.red, 12); L.box(4.2, 0.32, 0.4, 0, 3.4, 0, M.black); L.box(3.7, 0.2, 0.3, 0, 2.8, 0, M.red); L.box(4.6, 0.12, 0.5, 0, 3.72, 0, M.black);
      L.box(0.5, 0.5, 0.3, 0, 2.95, 0, M.dkred);
    }, colliders: [{ w: 0.6, h: 3.4, d: 0.6, x: -1.55, y0: 0, z: 0 }, { w: 0.6, h: 3.4, d: 0.6, x: 1.55, y0: 0, z: 0 }, { w: 4.4, h: 0.7, d: 0.5, x: 0, y0: 3.4, z: 0 }] },
    pond: { w: 3.4, d: 2.6, h: 0.5, build(L, R) {
      L.box(3.0, 0.1, 2.2, 0, 0, 0, M.water); for (const [x, z, w, d] of [[0, -1.2, 3.4, 0.3], [0, 1.2, 3.4, 0.3], [-1.6, 0, 0.3, 2.2], [1.6, 0, 0.3, 2.2]]) L.box(w, 0.4, d, x, 0, z, M.stone, 1.5);
      for (let i = 0; i < 3; i++) { const k = L.sph(0.14, -0.8 + i * 0.7, 0.12, (i % 2 ? 0.4 : -0.3), M.koi[i]); k.scale.set(1.6, 0.4, 0.7); }
      L.cyl(0.35, 0.35, 0.03, 0.7, 0.11, 0.5, M.green[1], 14);
    }, colliders: [{ w: 3.4, h: 0.4, d: 0.3, x: 0, y0: 0, z: -1.2 }, { w: 3.4, h: 0.4, d: 0.3, x: 0, y0: 0, z: 1.2 }, { w: 0.3, h: 0.4, d: 2.2, x: -1.6, y0: 0, z: 0 }, { w: 0.3, h: 0.4, d: 2.2, x: 1.6, y0: 0, z: 0 }] },
    bridge: { w: 3.6, d: 1.4, h: 1.2, build(L) {
      L.box(3.6, 0.18, 1.2, 0, 0.5, 0, M.red); L.box(1.6, 0.18, 1.2, 0, 0.68, 0, M.red);
      for (const z of [-0.55, 0.55]) { L.box(3.6, 0.07, 0.07, 0, 1.15, z, M.red); for (const x of [-1.7, -0.6, 0.6, 1.7]) L.box(0.08, 0.65, 0.08, x, 0.5, z, M.red); }
      L.box(0.3, 0.5, 0.3, -1.65, 0, 0.0, M.stone, 1.5); L.box(0.3, 0.5, 0.3, 1.65, 0, 0.0, M.stone, 1.5);
    }, colliders: [{ w: 3.6, h: 0.68, d: 1.2, x: 0, y0: 0, z: 0 }] },
    rock: { w: 2.0, d: 1.7, h: 1.4, build(L) { const m = L.sph(0.9, 0, 0.55, 0, M.stone); m.scale.set(1.1, 0.8, 0.95); const m2 = L.sph(0.5, 0.65, 0.35, 0.3, M.stone); m2.scale.set(1, 0.8, 1); L.sph(0.3, -0.3, 0.95, 0, M.green[0]).scale.y = 0.4; }, colliders: [{ w: 1.8, h: 1.1, d: 1.5, x: 0, y0: 0, z: 0 }] },
    bamboo: { w: 1.8, d: 1.8, h: 4.2, build(L, R) { for (let i = 0; i < 7; i++) L.cyl(0.07, 0.08, 3.4 + R() * 0.8, rnd(R, -0.6, 0.6), 0, rnd(R, -0.6, 0.6), M.bamboo, 8); }, colliders: [{ w: 1.3, h: 4.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
    pine: { w: 2.2, d: 2.2, h: 2.4, build(L, R) { L.cyl(0.12, 0.18, 1.2, 0, 0, 0, M.trunk, 8); for (let i = 0; i < 3; i++) { const c = L.sph(0.65 - i * 0.12, i * 0.15 - 0.1, 1.3 + i * 0.4, 0, M.pine); c.scale.y = 0.55; } }, colliders: [{ w: 1.3, h: 2.0, d: 1.3, x: 0, y0: 0, z: 0 }] },
    gazebo: { w: 3.6, d: 3.6, h: 3.6, build(L) {
      for (const x of [-1.5, 1.5]) for (const z of [-1.5, 1.5]) L.box(0.22, 2.6, 0.22, x, 0, z, M.dkWood);
      L.box(3.6, 0.14, 3.6, 0, 2.6, 0, M.dkWood); L.cone(3.0, 1.0, 0, 2.74, 0, M.roof, 4).rotation.y = Math.PI / 4; L.box(3.2, 0.1, 3.2, 0, 0, 0, M.wood);
    }, colliders: [{ w: 0.3, h: 2.7, d: 0.3, x: -1.5, y0: 0, z: -1.5 }, { w: 0.3, h: 2.7, d: 0.3, x: 1.5, y0: 0, z: -1.5 }, { w: 0.3, h: 2.7, d: 0.3, x: -1.5, y0: 0, z: 1.5 }, { w: 0.3, h: 2.7, d: 0.3, x: 1.5, y0: 0, z: 1.5 }, { w: 3.6, h: 1.0, d: 3.6, x: 0, y0: 2.6, z: 0 }] },
    bench: { w: 2.0, d: 0.7, h: 0.8, build(L) { L.box(2.0, 0.08, 0.6, 0, 0.45, 0, M.wood); for (const x of [-0.85, 0.85]) L.box(0.1, 0.45, 0.5, x, 0, 0, M.dkWood); }, colliders: [{ w: 2.0, h: 0.55, d: 0.6, x: 0, y0: 0, z: 0 }] },
    bonsai: { w: 1.2, d: 1.2, h: 1.7, build(L) { L.box(0.9, 0.7, 0.9, 0, 0, 0, M.dkWood); L.cyl(0.25, 0.3, 0.2, 0, 0.7, 0, M.black); L.cyl(0.05, 0.07, 0.45, 0, 0.9, 0, M.trunk, 6); const s = L.sph(0.32, 0.05, 1.4, 0, M.green[0]); s.scale.y = 0.6; L.sph(0.2, -0.25, 1.25, 0, M.green[1]); }, colliders: [{ w: 0.9, h: 1.7, d: 0.9, x: 0, y0: 0, z: 0 }] },
    gravel: { w: 3.4, d: 3.4, h: 0.12, flat: true, build(L) { L.box(3.4, 0.1, 3.4, 0, 0, 0, M.stone, 1.5); } },

    drum: { w: 1.4, d: 1.0, h: 1.6, build(L) {
      const rd = solid(0xb8231c), wd = solid(0x4a2a18), sk = solid(0xe8d8b0);
      L.box(0.12, 1.2, 0.8, -0.6, 0, 0, wd); L.box(0.12, 1.2, 0.8, 0.6, 0, 0, wd); L.box(1.4, 0.1, 0.8, 0, 1.2, 0, wd);
      const d = L.cyl(0.5, 0.5, 0.8, 0, 0.6, 0, rd, 22); d.rotation.z = Math.PI / 2; d.position.set(0, 0.7, 0);
      const f = L.cyl(0.52, 0.52, 0.02, 0.4, 0.7, 0, sk, 22); f.rotation.z = Math.PI / 2; f.position.set(0.41, 0.7, 0);
    }, colliders: [{ w: 1.4, h: 1.3, d: 0.8, x: 0, y0: 0, z: 0 }] },
    shrine: { w: 1.4, d: 1.4, h: 1.8, build(L) {
      const st = solid(0x9a9a92), rd = solid(0xb8231c);
      L.box(1.2, 0.25, 1.2, 0, 0, 0, st, 1.5); L.box(0.7, 0.7, 0.7, 0, 0.25, 0, st, 1.5); L.box(1.0, 0.12, 1.0, 0, 0.95, 0, rd); L.cone(0.8, 0.5, 0, 1.07, 0, rd, 4).rotation.y = Math.PI / 4;
      L.box(0.3, 0.3, 0.05, 0, 0.45, 0.36, glow(0xffd060));
    }, colliders: [{ w: 1.2, h: 0.25, d: 1.2, x: 0, y0: 0, z: 0 }, { w: 0.7, h: 1.7, d: 0.7, x: 0, y0: 0.25, z: 0 }] },
  };
  const recipes = [
    { floor: 'sand', wall: [['bamboo', 3], ['lantern', 2]], mid: [['rock', 3], ['pine', 2], ['bonsai', 1], ['lantern', 1], ['drum', 1]] },
    { floor: 'moss', wall: [['maple', 2], ['lantern', 2], ['bamboo', 1]], mid: [['sakura', 2], ['pond', 1], ['bridge', 1], ['rock', 2], ['shrine', 1]] },
    { floor: 'stone', wall: [['bench', 2], ['bamboo', 2], ['pine', 1]], mid: [['torii', 1], ['gazebo', 1], ['sakura', 1], ['lantern', 2], ['drum', 1]] },
    { floor: 'wood', wall: [['bonsai', 2], ['bench', 2], ['lantern', 2]], mid: [['maple', 2], ['gazebo', 1], ['pond', 1], ['rock', 2], ['shrine', 1]] },
  ];
  const decor = (R, room, add) => { for (let i = 0; i < 3; i++) add(pick(R, M.scroll), 0.9, 1.8, 2.2); };
  return { M, P, recipes, decor, light: { sky: 0xe8f4ff, ground: 0xa8c890, hemi: 1.3, dir: 0xfff6e0, dirI: 0.55, bg: 0xbfe4f4, fog: 0xcfeaf6, fogFar: 80 } , open: true, edge: ['sakura', 'maple', 'pine', 'bamboo', 'sakura'], hill: 0x7aa070, sky: [0x7ac0ee, 0xeaf6ff], ground: lam(T(TX2.terrain(R, { base: 0x6a9a58, blobs: [0x5a8a4a, 0xe6dcc4, 0x7aaa66], stones: true }))) };
}

export const THEME_FN2 = { gothic: themeGothic, xmas: themeXmas, easter: themeEaster, museum: themeMuseum, jungle: themeJungle, freeze: themeFreeze, zen: themeZen };
