// Auto modellate dal codice. body, color, rim, spoiler, stripe: i pezzi che il garage cambierà.
import * as THREE from 'three';
import { merge, loft } from './geo.js';
import { patch, U } from './gfx.js';

// sezioni: [z, larghezza, fondo, linea di cintura, rotondità, restringimento in alto]
const SHAPES = {
  coupe: { w: 1.92, wheelZ: 1.3, r: 0.45,
    hull: [[-2.05,1.50,.50,.92],[-1.85,1.82,.38,1.04],[-1.30,1.98,.34,1.07],[-0.65,1.86,.32,1.00],[0.20,1.80,.32,.98],[0.80,1.86,.32,.95],[1.30,1.96,.34,.90],[1.80,1.78,.38,.79],[2.12,1.30,.44,.62]],
    cab: [[-1.45,1.40,.90,1.08],[-0.85,1.48,.90,1.46],[-0.15,1.46,.90,1.48],[0.35,1.44,.90,1.24],[0.85,1.38,.90,.97]], roof: [-0.95,-0.05,1.475,1.12], spoilerY: 1.36 },
  muscle: { w: 2.0, wheelZ: 1.34, r: 0.47,
    hull: [[-2.15,1.66,.48,1.02],[-1.95,1.94,.36,1.14],[-1.35,2.08,.34,1.16],[-0.70,1.94,.32,1.08],[0.20,1.90,.32,1.06],[0.90,1.96,.32,1.06],[1.40,2.04,.34,1.02],[1.90,1.96,.38,.94],[2.18,1.74,.46,.80]],
    cab: [[-1.45,1.46,1.0,1.16],[-0.95,1.56,1.0,1.52],[-0.20,1.54,1.0,1.54],[0.20,1.50,1.0,1.36],[0.60,1.46,1.0,1.08]], roof: [-1.0,-0.15,1.535,1.2], spoilerY: 1.42 },
  buggy: { w: 1.84, wheelZ: 1.3, r: 0.53,
    hull: [[-1.80,1.30,.66,1.02],[-1.45,1.62,.52,1.12],[-0.70,1.56,.46,1.04],[0.30,1.56,.46,1.02],[1.00,1.52,.48,1.02],[1.55,1.34,.54,.92],[1.92,0.96,.62,.80]],
    cab: [[-1.05,1.30,.98,1.20],[-0.75,1.36,.98,1.66],[-0.05,1.34,.98,1.66],[0.35,1.30,.98,1.38],[0.65,1.24,.98,1.05]], roof: [-0.85,0.05,1.66,1.06], spoilerY: 1.55 },
  scorpion: { w: 2.1, wheelZ: 1.4, r: 0.5,
    hull: [[-2.10,1.70,.52,1.12],[-1.80,2.10,.36,1.18],[-1.30,2.20,.34,1.14],[-0.60,1.96,.30,.98],[0.30,1.88,.30,.88],[1.00,2.00,.30,.82],[1.45,2.18,.32,.78],[1.95,1.70,.36,.62],[2.35,0.70,.40,.50]],
    cab: [[-1.20,1.30,.90,1.14],[-0.70,1.36,.90,1.36],[-0.10,1.32,.90,1.34],[0.40,1.26,.86,1.12],[0.95,1.18,.82,.86]], roof: [-0.75,-0.05,1.36,0.98], spoilerY: 1.45 },
  yeti: { w: 2.16, wheelZ: 1.36, r: 0.57,
    hull: [[-1.95,1.80,.72,1.30],[-1.70,2.12,.58,1.38],[-1.00,2.20,.52,1.34],[0.00,2.10,.52,1.26],[0.90,2.14,.52,1.22],[1.50,2.16,.58,1.16],[2.05,1.80,.66,1.00]],
    cab: [[-1.45,1.60,1.20,1.48],[-1.10,1.70,1.20,1.96],[-0.10,1.68,1.20,1.98],[0.35,1.62,1.20,1.68],[0.75,1.54,1.18,1.30]], roof: [-1.20,-0.05,1.97,1.40], spoilerY: 1.85 },
  // rally: corta e alta, il tetto arriva fino in coda
  lince: { w: 1.9, wheelZ: 1.22, r: 0.47,
    hull: [[-1.78,1.66,.52,1.14],[-1.55,1.90,.40,1.20],[-1.00,1.96,.36,1.16],[-0.20,1.86,.34,1.08],[0.60,1.88,.34,1.04],[1.20,1.94,.36,1.00],[1.65,1.78,.40,.90],[1.95,1.40,.46,.72]],
    cab: [[-1.72,1.50,1.02,1.40],[-1.35,1.56,1.0,1.70],[-0.30,1.52,1.0,1.70],[0.20,1.48,1.0,1.46],[0.70,1.40,1.0,1.08]], roof: [-1.35,-0.30,1.70,1.18], spoilerY: 1.72 },
  // pick-up: cabina davanti, cassone dietro
  toro: { w: 2.06, wheelZ: 1.45, r: 0.55,
    hull: [[-2.30,1.90,.64,1.16],[-2.05,2.04,.54,1.20],[-1.20,2.08,.50,1.20],[-0.20,2.00,.48,1.18],[0.70,2.02,.48,1.20],[1.45,2.06,.52,1.18],[2.00,1.94,.56,1.10],[2.30,1.70,.62,.96]],
    cab: [[-0.45,1.66,1.10,1.40],[-0.20,1.74,1.10,1.94],[0.55,1.72,1.10,1.94],[0.95,1.68,1.10,1.66],[1.30,1.62,1.10,1.22]], roof: [-0.20,0.55,1.94,1.45], spoilerY: 1.55 },
  // gran turismo: cofano lungo, abitacolo arretrato
  falco: { w: 1.98, wheelZ: 1.45, r: 0.46,
    hull: [[-2.10,1.56,.48,.94],[-1.85,1.92,.36,1.02],[-1.35,2.06,.32,1.00],[-0.60,1.84,.30,.90],[0.30,1.84,.30,.88],[1.20,1.94,.30,.86],[1.80,2.00,.32,.80],[2.20,1.78,.36,.68],[2.48,1.20,.42,.54]],
    cab: [[-1.65,1.30,.86,1.04],[-1.10,1.42,.86,1.34],[-0.50,1.40,.86,1.36],[0.00,1.36,.84,1.14],[0.45,1.30,.82,.88]], roof: [-1.15,-0.45,1.355,1.08], spoilerY: 1.24 },
  // hypercar: un cuneo basso e larghissimo
  cometa: { w: 2.14, wheelZ: 1.42, r: 0.47,
    hull: [[-2.10,1.96,.52,1.08],[-1.85,2.14,.36,1.10],[-1.30,2.20,.32,1.02],[-0.50,1.96,.28,.90],[0.40,1.94,.28,.80],[1.20,2.12,.28,.76],[1.70,2.10,.30,.66],[2.15,1.90,.32,.52],[2.40,1.50,.34,.44]],
    cab: [[-1.30,1.20,.80,1.04],[-0.60,1.40,.80,1.20],[0.10,1.38,.78,1.18],[0.70,1.30,.74,.98],[1.30,1.14,.68,.76]], roof: [-0.60,0.10,1.20,1.00], spoilerY: 1.30 },
  // monoposto: fusoliera stretta, ruote scoperte, due ali
  saetta: { w: 1.06, wheelZ: 1.5, r: 0.46, track: 1.02, open: true,
    hull: [[-1.95,0.60,.42,.82],[-1.50,0.90,.34,.96],[-0.80,1.06,.32,.86],[0.00,1.00,.32,.74],[0.70,0.70,.34,.70],[1.50,0.46,.36,.62],[2.20,0.36,.38,.52],[2.60,0.22,.40,.48]],
    cab: [[-1.55,0.40,.84,1.04],[-1.00,0.52,.80,1.34],[-0.65,0.50,.78,1.22],[-0.45,0.56,.76,.98],[0.20,0.50,.66,.78]], roof: [-1.05,-0.80,1.34,0.34], spoilerY: 1.30 },
  // volante della polizia del boss di città
  sirena: { w: 2.04, wheelZ: 1.38, r: 0.49,
    hull: [[-2.25,1.70,.50,1.02],[-2.00,1.98,.38,1.10],[-1.30,2.06,.34,1.10],[-0.60,1.96,.32,1.06],[0.30,1.94,.32,1.04],[1.10,2.00,.34,1.00],[1.75,1.96,.38,.92],[2.20,1.70,.46,.78]],
    cab: [[-1.40,1.56,.98,1.20],[-0.95,1.66,.98,1.62],[0.05,1.64,.98,1.64],[0.50,1.60,.98,1.40],[0.95,1.52,.98,1.06]], roof: [-0.95,0.05,1.64,1.30], spoilerY: 1.45 },
  // la pantera della giungla: lunga, liscia, con le orecchie
  pantera: { w: 2.08, wheelZ: 1.46, r: 0.5,
    hull: [[-2.25,1.30,.52,1.00],[-1.90,1.90,.38,1.16],[-1.30,2.14,.34,1.16],[-0.50,1.80,.30,.96],[0.50,1.78,.30,.92],[1.30,2.10,.32,1.00],[1.85,1.96,.36,.86],[2.35,1.20,.44,.62]],
    cab: [[-1.35,1.20,.90,1.14],[-0.80,1.34,.90,1.40],[-0.15,1.32,.90,1.40],[0.35,1.26,.88,1.18],[0.90,1.16,.84,.90]], roof: [-0.80,-0.15,1.40,0.96], spoilerY: 1.50 },
  // l'auto di lava dell'ultimo boss
  brace: { w: 2.18, wheelZ: 1.44, r: 0.55,
    hull: [[-2.20,1.90,.58,1.20],[-1.90,2.18,.42,1.28],[-1.20,2.24,.36,1.20],[-0.40,2.02,.34,1.02],[0.50,2.00,.34,.98],[1.25,2.18,.36,1.02],[1.85,2.06,.42,.90],[2.30,1.60,.50,.70]],
    cab: [[-1.20,1.30,.96,1.22],[-0.75,1.44,.96,1.52],[-0.10,1.42,.96,1.52],[0.35,1.36,.94,1.30],[0.80,1.26,.92,1.02]], roof: [-0.75,-0.10,1.52,1.06], spoilerY: 1.62 },
};

// roughness e metalness per tipo: 0 vernice satinata, 1 cromatura (l'unica lucida), 2 gomma, 3 vetro scuro
const ROUGH = [0.62, 0.07, 0.95, 0.35], METAL = [0.0, 1.0, 0.0, 0.2];
const data = new Uint8Array(16), rmTex = new THREE.DataTexture(data, 4, 1);
export function setRoughnessMap(on) {
  for (let i = 0; i < 4; i++) data.set([0, Math.round((on ? ROUGH[i] : 0.45) * 255), Math.round((on ? METAL[i] : 0.15) * 255), 255], i * 4);
  rmTex.needsUpdate = true;
}
rmTex.magFilter = rmTex.minFilter = THREE.NearestFilter; setRoughnessMap(true);

let bodyMat, lampMat, shadowTex, flameMat;
export function materials(env) {
  bodyMat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, roughnessMap: rmTex, metalnessMap: rmTex, envMap: env, envMapIntensity: 1.1 }), { rim: 0.45 });
  lampMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 3.2, 4.5), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
}

// i numeri sono disegnati una volta per cifra e riusati
const numMats = new Map();
function numberMat(num) {
  if (!numMats.has(num)) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
    c.fillStyle = '#f2ecdf'; c.beginPath(); c.arc(64, 64, 62, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#16161a'; c.font = '400 ' + (num > 9 ? 68 : 82) + 'px Russo, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(num), 64, 70);
    const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    numMats.set(num, new THREE.MeshBasicMaterial({ map, color: 0xd8d8d8, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
  }
  return numMats.get(num);
}

export function makeCarMesh({ body = 'coupe', color = 0xc81e14, rim = 0xe4e6ea, spoiler = 'std', stripe = 0xf2ecdf, decal = 'stripes', num = 7 } = {}) {
  const S = SHAPES[body], root = new THREE.Group(), lean = new THREE.Group(); root.add(lean);
  const rk = rim === 0x2a2b30 ? 3 : 1;   // i cerchi neri sono satinati: da lucidi specchiavano il cielo e sembravano blu
  const parts = [], lamps = [];
  const add = (g, col, kind = 0, ao = false, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const h = g.clone(); if (rx) h.rotateX(rx); if (ry) h.rotateY(ry); if (rz) h.rotateZ(rz); h.translate(x, y, z); parts.push({ g: h, color: col, kind, ao }); };
  const R = S.r, WZ = S.wheelZ, CHROME = 0xe4e6ea, TX = S.track || S.w / 2 - 0.1;
  // passaruota: il fondo della carrozzeria si alza sopra le ruote
  const dense = [];
  for (let i = 0; i < S.hull.length - 1; i++) for (let k = 0; k < 4; k++) { const a = S.hull[i], b = S.hull[i + 1], t = k / 4; dense.push(a.map((v, j) => v + (b[j] - v) * t)); }
  dense.push(S.hull[S.hull.length - 1]);
  add(loft(dense.map(([z, w, y0, y1]) => { let lo = y0; for (const c of [-WZ, WZ]) { const d = Math.abs(z - c); if (d < R + 0.12) lo = Math.max(lo, Math.min(y1 - 0.16, R + Math.sqrt((R + 0.12) ** 2 - d * d) * 0.92)); } return [z, w, lo, y1, 0.5, 0.9]; }), 20), color, 0, true);
  add(loft(S.cab.map(([z, w, y0, y1]) => [z, w, y0, y1, 0.42, 0.74]), 16), 0x0c1822, 3);
  const [r0, r1, ry, rw] = S.roof;
  add(loft([[r0, rw * .96, ry - .09, ry + .02], [(r0 + r1) / 2, rw, ry - .08, ry + .05], [r1, rw * .96, ry - .09, ry + .02]], 14), color);
  if (decal === 'stripes') add(new THREE.BoxGeometry(0.34, 0.03, r1 - r0 - 0.1), stripe, 0, false, 0, ry + 0.06, (r0 + r1) / 2);
  const hoodY = S.hull[S.hull.length - 3][3];
  if (decal === 'stripes') add(new THREE.BoxGeometry(0.34, 0.03, 0.9), stripe, 0, false, 0, hoodY + 0.045, WZ, 0.12);
  // parafanghi e sottoscocca
  for (const x of [-1, 1]) for (const z of S.open ? [] : [-WZ, WZ]) add(new THREE.TorusGeometry(R + 0.11, 0.075, 6, 14, Math.PI), body === 'buggy' ? 0x1b1c20 : color, body === 'buggy' ? 2 : 0, false, x * (S.w / 2 - 0.05), R, z, 0, Math.PI / 2);
  add(new THREE.BoxGeometry(S.w * 0.62, 0.22, WZ * 2 + 0.9), 0x121216, 2, false, 0, 0.42, 0);
  if (S.open) for (const z of [-WZ, WZ]) add(new THREE.BoxGeometry(TX * 2, 0.07, 0.16), 0x2a2b30, 2, false, 0, R, z);   // semiassi
  // cromature: paraurti, scarichi, specchietti, modanature
  const front = S.hull[S.hull.length - 1], back = S.hull[0];
  add(new THREE.CapsuleGeometry(0.07, front[1] * 0.85, 3, 8), CHROME, 1, false, 0, front[2] + 0.03, front[0] + 0.02, 0, 0, Math.PI / 2);
  add(new THREE.CapsuleGeometry(0.07, back[1] * 0.85, 3, 8), CHROME, 1, false, 0, back[2] + 0.02, back[0] - 0.02, 0, 0, Math.PI / 2);
  for (const x of [-0.55, 0.55]) add(new THREE.CylinderGeometry(0.1, 0.1, 0.36, 10), CHROME, 1, false, x, back[2] + 0.02, back[0] - 0.02, Math.PI / 2);
  for (const x of [-1, 1]) {
    add(new THREE.SphereGeometry(0.11, 8, 6), color, 0, false, x * (S.cab[3][1] / 2 + 0.17), S.cab[3][2] + 0.17, S.cab[3][0] + 0.12);
    add(new THREE.BoxGeometry(0.03, 0.035, WZ * 2 - 1.3), CHROME, 1, false, x * (S.w / 2 - 0.035), 0.62, 0);
  }
  if (spoiler && spoiler !== 'none') {
    const big = spoiler === 'big', z = back[0] + (big ? 0.12 : 0.22), y = S.spoilerY + (big ? 0.3 : 0), span = big ? 1.1 : 0.98, chord = big ? 1.5 : 1;
    add(loft([[-0.22 * chord, S.w * (span - .04), -.02, .03], [0, S.w * span, -.035, .045], [0.2 * chord, S.w * (span - .08), -.02, .02]], 10), color, 0, false, 0, y, z);
    for (const x of [-0.6, 0.6]) add(new THREE.BoxGeometry(0.07, y - back[3] + 0.05, 0.15), 0x18191d, 2, false, x, (y + back[3]) / 2 - 0.03, z);
    if (big) for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.06, 0.34, 0.52), color, 0, false, x * S.w * span / 2, y, z);
  }
  // adesivi sulle fiancate
  for (const x of [-1, 1]) {
    const side = x * (S.w / 2 - 0.02), cy = (S.hull[3][2] + S.hull[3][3]) / 2 + 0.03;
    if (decal === 'flames') [[0.14, 1.15, 0xf2b10c], [0, 1.45, 0xe8620f], [-0.14, 0.95, 0xf2b10c]].forEach(([dy, len, col]) => {
      // lingue di fuoco: triangoli dalla ruota anteriore verso la coda
      add(new THREE.ConeGeometry(0.11, len, 4).scale(0.22, 1, 1), col, 0, false, x * (S.w / 2 - 0.015), cy + dy, WZ - 0.55 - len / 2, -Math.PI / 2);
    });
  }
  if (S.open) {
    // ala anteriore bassa, ala posteriore di serie
    add(new THREE.BoxGeometry(2.1, 0.07, 0.5), color, 0, false, 0, 0.3, front[0] - 0.05);
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.07, 0.26, 0.56), 0x18191d, 2, false, x * 1.05, 0.4, front[0] - 0.05);
    add(new THREE.BoxGeometry(1.7, 0.09, 0.46), color, 0, false, 0, 1.24, back[0] + 0.05);
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.07, 0.5, 0.56), 0x18191d, 2, false, x * 0.85, 1.14, back[0] + 0.05);
    add(new THREE.BoxGeometry(0.1, 0.5, 0.18), 0x18191d, 2, false, 0, 1.0, back[0] + 0.12);
  }
  if (body === 'lince') {
    add(new THREE.BoxGeometry(0.5, 0.14, 0.5), 0x18191d, 2, false, 0, ry + 0.11, r1 - 0.2);
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.42, 0.4, 0.05), 0x18191d, 2, false, x * (TX + 0.05), 0.42, -WZ - R - 0.1);
    for (const x of [-0.54, -0.18, 0.18, 0.54]) { add(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 10), 0x18191d, 2, false, x, front[3] + 0.08, front[0] - 0.04, Math.PI / 2); lamps.push({ g: new THREE.SphereGeometry(0.11, 8, 6).translate(x, front[3] + 0.08, front[0] + 0.02), color: new THREE.Color(3, 2.7, 1.8) }); }
  }
  if (body === 'toro') {
    // sponde del cassone, roll bar e paraurti alto
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.14, 0.26, 1.7), color, 0, false, x * (S.w / 2 - 0.14), 1.3, -1.36);
    add(new THREE.BoxGeometry(S.w - 0.2, 0.26, 0.14), color, 0, false, 0, 1.3, -2.16);
    add(new THREE.TorusGeometry(0.78, 0.07, 6, 16, Math.PI), 0x18191d, 2, false, 0, 1.2, -0.6);
    add(new THREE.BoxGeometry(1.5, 0.12, 0.14), CHROME, 1, false, 0, 1.0, front[0] + 0.06);
  }
  if (body === 'cometa') for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.07, 0.34, 1.0), color, 0, false, x * 0.95, 1.16, -1.45, -0.12);
  if (body === 'sirena') {
    add(new THREE.BoxGeometry(1.24, 0.08, 0.34), 0x18191d, 2, false, 0, ry + 0.09, (r0 + r1) / 2);
    for (const [x, c] of [[-0.36, [4, 0.1, 0.1]], [0.36, [0.1, 0.5, 4.5]]]) lamps.push({ g: new THREE.BoxGeometry(0.46, 0.2, 0.3).translate(x, ry + 0.22, (r0 + r1) / 2), color: new THREE.Color(...c) });
    for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.04, 0.34, 1.5), 0xf2ecdf, 0, false, x * (S.w / 2 - 0.02), 0.78, -0.05);
    add(new THREE.BoxGeometry(1.5, 0.3, 0.12), 0x18191d, 2, false, 0, 0.62, front[0] + 0.1);
  }
  if (body === 'pantera') {
    for (const x of [-1, 1]) {
      add(new THREE.ConeGeometry(0.17, 0.42, 4), color, 0, false, x * 0.5, ry + 0.2, -0.65, -0.2, 0, -x * 0.2);
      lamps.push({ g: new THREE.BoxGeometry(0.34, 0.07, 0.06).rotateZ(x * 0.35).translate(x * 0.42, front[3] + 0.04, front[0] - 0.02), color: new THREE.Color(0.6, 4, 0.5) });
    }
    add(new THREE.TorusGeometry(0.6, 0.08, 8, 16, Math.PI * 0.8), color, 0, false, 0, 1.0, back[0] + 0.1, 0, Math.PI / 2);
  }
  if (body === 'brace') {
    for (const x of [-1, 1]) {
      for (let i = 0; i < 3; i++) { add(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 8), 0x2a2b30, 2, false, x * 0.66, 1.3 + i * 0.04, -1.75 + i * 0.3, -0.5); lamps.push({ g: new THREE.SphereGeometry(0.09, 6, 4).translate(x * 0.66, 1.52 + i * 0.04, -1.86 + i * 0.3), color: new THREE.Color(5, 1.6, 0.2) }); }
      for (const [z, len] of [[-0.55, 0.9], [0.5, 0.7]]) lamps.push({ g: new THREE.BoxGeometry(0.04, 0.07, len).translate(x * 1.02, 0.72, z), color: new THREE.Color(5, 1.4, 0.15) });
      add(new THREE.ConeGeometry(0.15, 0.6, 6), 0x2a1410, 0, false, x * 0.6, ry + 0.22, 0.1, 0.5, 0, -x * 0.35);
    }
  }
  if (body === 'scorpion') {
    // coda col pungiglione e due chele davanti
    add(new THREE.TorusGeometry(0.75, 0.09, 8, 18, Math.PI * 0.85), color, 0, false, 0, 1.18, back[0] + 0.45, 0, Math.PI / 2);
    add(new THREE.ConeGeometry(0.14, 0.55, 8), 0xff7a1e, 1, false, 0, 1.55, back[0] + 1.22, 2.3);
    for (const x of [-1, 1]) add(new THREE.ConeGeometry(0.13, 0.9, 6), 0xff7a1e, 1, false, x * 0.78, 0.55, front[0] - 0.05, Math.PI / 2, -x * 0.35);
  }
  if (body === 'yeti') {
    // corna, zanne sul muso e ciuffi di pelo sul tetto e sui fianchi
    for (const x of [-1, 1]) {
      add(new THREE.ConeGeometry(0.17, 0.8, 8), 0x8fd8ff, 1, false, x * 0.72, ry + 0.34, r1 - 0.1, 0.25, 0, -x * 0.55);
      add(new THREE.ConeGeometry(0.09, 0.42, 6), 0xf6f8ff, 0, false, x * 0.42, front[2] + 0.02, front[0] + 0.06, Math.PI);
      for (let i = 0; i < 6; i++) add(new THREE.ConeGeometry(0.13, 0.34, 5), color, 0, false, x * (S.w / 2 - 0.08), 0.92 + (i % 2) * 0.1, -1.2 + i * 0.45, -0.9, 0, -x * 0.5);
    }
    for (let i = 0; i < 9; i++) add(new THREE.ConeGeometry(0.14, 0.4, 5), color, 0, false, ((i % 3) - 1) * 0.5, ry + 0.14, r0 + 0.2 + Math.floor(i / 3) * 0.4, -0.7);
  }
  if (body === 'buggy') { add(new THREE.TorusGeometry(0.72, 0.055, 6, 16, Math.PI), rim, rk, false, 0, 1.12, -1.05); for (const x of [-0.42, 0.42]) lamps.push({ g: new THREE.SphereGeometry(0.12, 8, 6).translate(x, ry + 0.16, r1), color: new THREE.Color(3, 2.7, 1.8) }); }
  for (const x of [-0.56, 0.56]) {
    lamps.push({ g: new THREE.CapsuleGeometry(0.065, 0.22, 3, 8).rotateZ(Math.PI / 2).translate(x * front[1] / 1.6, front[3] - 0.06, front[0] + 0.02), color: new THREE.Color(2.6, 2.3, 1.6) });
    lamps.push({ g: new THREE.BoxGeometry(0.42, 0.1, 0.07).translate(x, back[3] - 0.12, back[0] - 0.02), color: new THREE.Color(1.7, 0.04, 0.03) });
  }
  const hull = new THREE.Mesh(merge(parts), bodyMat); hull.castShadow = true; lean.add(hull);
  const lg = merge(lamps), lc = lg.attributes.color; let k = 0; for (const l of lamps) { const n = l.g.index ? l.g.index.count : l.g.attributes.position.count; for (let i = 0; i < n; i++, k++) lc.setXYZ(k, l.color.r, l.color.g, l.color.b); }
  lean.add(new THREE.Mesh(lg, lampMat));
  // ruote: gomma, cerchio cromato a cinque razze
  const wp = [], W = 0.44;
  const tw = (g, col, kind) => wp.push({ g, color: col, kind });
  tw(new THREE.LatheGeometry([[R * .62, -W / 2], [R * .93, -W / 2], [R, -W * .3], [R, W * .3], [R * .93, W / 2], [R * .62, W / 2]].map(p => new THREE.Vector2(p[0], p[1])), 20).rotateZ(Math.PI / 2), 0x0d0d10, 2);
  tw(new THREE.CylinderGeometry(R * .63, R * .63, W * .7, 20, 1, true).rotateZ(Math.PI / 2), 0x55565c, 1);
  for (const x of [-W / 2 + 0.03, W / 2 - 0.03]) {
    tw(new THREE.TorusGeometry(R * .6, 0.035, 6, 22).rotateY(Math.PI / 2).translate(x, 0, 0), rim, rk);
    tw(new THREE.CylinderGeometry(R * .15, R * .15, 0.08, 10).rotateZ(Math.PI / 2).translate(x, 0, 0), rim, rk);
    for (let i = 0; i < 5; i++) tw(new THREE.BoxGeometry(0.05, R * .56, 0.09).translate(0, R * .33, 0).rotateX(i * Math.PI * 2 / 5).translate(x, 0, 0), rim, rk);
  }
  const wheelGeo = merge(wp), wheels = [], steer = [];
  for (const [x, z] of [[-1, WZ], [1, WZ], [-1, -WZ], [1, -WZ]]) {
    const piv = new THREE.Group(); piv.position.set(x * TX, R, z); root.add(piv);
    const w = new THREE.Mesh(wheelGeo, bodyMat); w.castShadow = true; piv.add(w); wheels.push(w); if (z > 0) steer.push(piv);
  }
  // ombra di contatto (parte dell'ambient occlusion)
  if (!shadowTex) { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'), gr = c.createRadialGradient(32, 32, 6, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(.55, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); shadowTex = new THREE.CanvasTexture(cv); }
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 5.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); sh.position.y = 0.075; root.add(sh);
  const flame = new THREE.Group();
  for (const x of [-0.55, 0.55]) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.3, 8).rotateX(-Math.PI / 2).translate(0, 0, -0.65), flameMat); f.position.x = x; flame.add(f); }
  flame.position.set(0, back[2] + 0.02, back[0] - 0.18); flame.visible = false; lean.add(flame);
  if (decal === 'number') {
    // sulle fiancate e sul tetto, che si vede da chi insegue
    const disc = (d, x, y, z, rx, ry2) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(d, d), numberMat(num)); m.position.set(x, y, z); m.rotation.set(rx, ry2, 0, 'YXZ'); lean.add(m); };
    const dw = S.hull.reduce((w, h) => Math.abs(h[0]) < 0.9 ? Math.max(w, h[1]) : w, S.w * 0.8), dy = (S.hull[3][2] + S.hull[3][3]) / 2 + 0.03;
    for (const x of [-1, 1]) disc(0.56, x * (dw / 2 + 0.012), dy, -0.05, 0, x * Math.PI / 2);
    // sulla monoposto il tetto è troppo piccolo: il numero va sull'ala
    if (S.open) disc(0.44, 0, 1.292, back[0] + 0.05, -Math.PI / 2, Math.PI);
    else disc(Math.min(0.86, rw * 0.8), 0, ry + 0.085, (r0 + r1) / 2, -Math.PI / 2, Math.PI);
  }
  return { root, lean, wheels, steer, flame, contact: sh, wheelRadius: R };
}
