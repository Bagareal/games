// I pezzi speciali delle piste (gallerie, strettoie, scorciatoie, guadi) e gli arredi che rendono diversa ogni gara.
import * as THREE from 'three';
import { U, patch, noise, FOG_GLSL } from './gfx.js';

const lambert = (color, o = {}, p = { rim: 0.2 }) => patch(new THREE.MeshLambertMaterial({ color, ...o }), p);
const mesh = (pos, colors, idx, material) => {
  const g = new THREE.BufferGeometry(); g.setIndex(idx);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); if (colors) g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals(); return new THREE.Mesh(g, material);
};
// nastro di sezioni: pts(i) dà i punti di una sezione
const loft = (rows, pts, tint, material) => {
  const pos = [], cols = [], idx = []; let n = 0;
  rows.forEach((r, k) => { const list = pts(r, k); n = list.length; list.forEach(p => { pos.push(...p); if (tint) { const c = tint(k); cols.push(c, c, c); } }); });
  for (let k = 0; k < rows.length - 1; k++) for (let j = 0; j < n - 1; j++) { const a = k * n + j; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
  return mesh(pos, tint ? cols : null, idx, material);
};
const runs = (flags, n) => { const out = []; for (let i = 0; i < n; i++) if (flags(i)) { const a = i; while (i < n - 1 && flags(i + 1)) i++; out.push([a, i]); } return out; };
const TUBE = { '': [0x5a2e1a, 0x8a3f28, 0xffc870], snow: [0x2a5a8a, 0xbcd6f4, 0xbff0ff], city: [0x343844, 0x2a2f44, 0xffb040], jungle: [0x3c4a30, 0x5a6a4a, 0xffd860], volcano: [0x22141a, 0x2a2022, 0xff5a18] };

export function addFeatures(W) {
  const { g, T, level, deco, rnd, inst, near, height, drop, city } = W, half = T.half;
  const at = (s, d, y = 0) => { const p = T.point(s, d); return [p.x, p.y + y, p.z]; };
  const [inner, outer, lamp] = TUBE[level.world || ''];

  /* gallerie: tubo illuminato dentro, montagna fuori */
  const lamps = [];
  for (const [a, b] of runs(i => T.tun[i], T.n)) {
    const rows = []; for (let i = a; i < b; i += 2) rows.push(i); rows.push(b);
    const N = 14, ring = (i, R, H, rough) => Array.from({ length: N + 1 }, (_, j) => {
      const q = j / N * Math.PI, k = rough ? (noise(i * 0.23 + j, j * 1.7) - 0.5) * rough * Math.sin(q) : 0;
      return at(i * 2, Math.cos(q) * (R + k), Math.sin(q) * (H + k) - 0.4);
    });
    const R = half + 4.6, H = 8.4;
    g.add(loft(rows, i => ring(i, R, H), k => k % 4 < 2 ? 1.25 : 0.55, lambert(inner, { vertexColors: true, emissive: inner, emissiveIntensity: 0.22, side: THREE.DoubleSide }, {})));
    // anelli di luce ogni 24 m: si sente la velocità
    for (let i = a + 6; i < b - 3; i += 12) g.add(loft([i, i + 0.35], q => ring(q, R - 0.18, H - 0.18, 0), null, new THREE.MeshBasicMaterial({ color: new THREE.Color(lamp).multiplyScalar(0.9), side: THREE.DoubleSide })));
    const shell = loft(rows, i => ring(i, R + 3.6, city ? H + 2 : H + 6, city ? 0 : 5), null, lambert(outer, { side: THREE.DoubleSide, flatShading: !city }, { rim: 0.25 }));
    shell.castShadow = true; g.add(shell);
    for (const i of [a, b]) g.add(loft([0, 1], k => ring(i, k ? R + 3.6 : R, k ? (city ? H + 2 : H + 6) : H, k && !city ? 5 : 0), null, lambert(city ? 0x6a7086 : outer, { side: THREE.DoubleSide, emissive: outer, emissiveIntensity: 0.2 })));
    for (let i = a + 3; i < b - 2; i += 6) for (const side of [-1, 1]) { const p = T.point(i * 2, side * Math.cos(0.45) * (R - 0.35)); lamps.push({ x: p.x, y: p.y + Math.sin(0.45) * (H - 0.35) - 0.4, z: p.z, s: 1, ry: p.h }); }
  }
  if (lamps.length) inst(new THREE.BoxGeometry(0.3, 0.3, 2.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(lamp).multiplyScalar(2.6) }), lamps, true).castShadow = false;

  /* strettoie: barriere a strisce sul bordo */
  const red = [], white = [];
  for (let i = 0; i < T.n; i++) if (T.nar[i] > 0.35) for (const side of [-1, 1]) { const p = T.point(i * 2, side * (T.halfAt(i) + 1.25)); (i % 2 ? red : white).push({ x: p.x, y: p.y + 0.45, z: p.z, s: 1, ry: p.h }); }
  const block = new THREE.BoxGeometry(0.55, 0.9, 1.9);
  if (red.length) inst(block, lambert(0xd8321e), red, true);
  if (white.length) inst(block, lambert(0xf2ecdf), white, true);

  /* guadi: un velo d'acqua sulla strada, con sassi ai lati */
  const stones = [];
  for (const [a, b] of runs(i => T.ford[i], T.n)) {
    const rows = []; for (let i = a; i <= b; i++) rows.push(i);
    const water = loft(rows, i => [-1, -0.5, 0, 0.5, 1].map(k => at(i * 2, k * (half + 2.5), 0.09)), k => 0.85 + noise(k * 0.9, 3) * 0.3,
      lambert(0x5fc8d8, { vertexColors: true, transparent: true, opacity: 0.62, depthWrite: false, emissive: 0x0e4a58, side: THREE.DoubleSide }, {}));
    g.add(water);
    for (let i = a; i <= b; i++) for (const side of [-1, 1]) if (rnd() < 0.7) { const p = T.point(i * 2, side * (half + 1.2 + rnd() * 2)), s = 0.3 + rnd() * 0.6; stones.push({ x: p.x, y: p.y + s * 0.3, z: p.z, s, ry: rnd() * 6 }); }
  }
  const boulder = new THREE.IcosahedronGeometry(1, 0);
  if (stones.length) inst(boulder, lambert(0x8a8478, { flatShading: true }), stones, true);

  /* scorciatoie: strada stretta, cordoli e cartelli */
  const sign = (kind, side) => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const c = cv.getContext('2d');
    c.fillStyle = '#ffc21a'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#17130f'; c.lineWidth = 10; c.strokeRect(6, 6, 244, 116);
    c.fillStyle = '#17130f';
    const arrow = (x, y, ang) => { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(34, 0); c.lineTo(0, -34); c.lineTo(0, -13); c.lineTo(-36, -13); c.lineTo(-36, 13); c.lineTo(0, 13); c.lineTo(0, 34); c.fill(); c.restore(); };
    if (kind === 'split') { arrow(side > 0 ? 190 : 66, 62, side > 0 ? -0.75 : -Math.PI + 0.75); arrow(side > 0 ? 70 : 186, 66, -Math.PI / 2); }
    else { arrow(side > 0 ? 160 : 96, 64, side > 0 ? 0 : Math.PI); c.font = '900 92px sans-serif'; c.textAlign = 'center'; c.fillText('!', side > 0 ? 62 : 196, 96); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const board = (x, y, z, h, map) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide })); m.position.set(x, y + 2.6, z); m.rotation.y = h + Math.PI; g.add(m);
    for (const k of [-1.6, 1.6]) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.6, 0.2), lambert(0x2c2a28)); post.position.set(x + Math.cos(h) * k, y + 1.3, z - Math.sin(h) * k); g.add(post); }
  };
  for (const B of T.branches) {
    const rows = []; for (let s = B.s0; s <= B.s1; s += (B.s1 - B.s0) / Math.ceil(B.len / 2)) rows.push(s);
    const p3 = (s, d, y) => { const q = B.at(s, d); return [q.x, T.yAt(s) + y, q.z]; };
    const dirt = new THREE.Color(W.th.road).multiplyScalar(0.88);
    const road = loft(rows, s => [-1, -0.5, 0, 0.5, 1].map(k => p3(s, k * B.half, 0.012)), k => k % 2 ? 1 : 0.88, lambert(dirt, { vertexColors: true, side: THREE.DoubleSide }, {}));
    road.receiveShadow = true; g.add(road);
    for (const side of [-1, 1]) for (let k = 0; k < rows.length - 1; k += 2) {
      const q = B.at(rows[k], side * (B.half + 0.3)), m = near(q.x, q.z);
      if (m.d < half + 0.8) continue;
      g.add(loft([rows[k], rows[k + 1]], s => [p3(s, side * B.half, 0.04), p3(s, side * (B.half + 0.6), 0.04)], null, lambert(k % 4 ? 0xb52a18 : 0xf3e7d0, { side: THREE.DoubleSide }, {})));
    }
    // cartello di avviso prima del bivio e cartello sullo spartitraffico, dove le due strade si separano
    const w = T.point(B.s0 - 45, B.side * (half + 3)); board(w.x, w.y, w.z, w.h, sign('warn', B.side));
    for (let s = B.s0 + 10; s < B.s0 + 160; s += 2) {
      const a = T.point(s, 0), b = B.at(s, 0);
      if (Math.hypot(a.x - b.x, a.z - b.z) < half + B.half + 3) continue;
      const k = (half + 2) / Math.hypot(a.x - b.x, a.z - b.z);
      board(a.x + (b.x - a.x) * k, a.y, a.z + (b.z - a.z) * k, a.h, sign('split', B.side)); break;
    }
  }

  /* arredi */
  const free = s => { const i = Math.round(s / 2); return !T.tun[i] && !T.tun[Math.min(T.n - 1, i + 8)] && !T.forkAt(s, 40) && !T.ford[i] && T.bank[i] === 0 && T.bw[i] === 0; };
  if (deco.extra === 'arches' && !drop) {
    const m = lambert(W.th.rock[1], { flatShading: true }, { rock: true, rim: 0.3 });
    for (let s = 420; s < T.finishS - 100; s += 430) {
      if (!free(s)) continue;
      const R = T.halfAt(Math.round(s / 2)) + 5.5, geo = new THREE.TorusGeometry(R, 1.8, 7, 22, Math.PI), P = geo.attributes.position;
      for (let i = 0; i < P.count; i++) { const k = (noise(P.getX(i) * 0.5 + s, P.getY(i) * 0.5 + P.getZ(i)) - 0.5) * 2.2; P.setXYZ(i, P.getX(i) + k * 0.5, P.getY(i) * 0.72 + k, P.getZ(i) * 1.5 + k); }
      geo.computeVertexNormals();
      const a = new THREE.Mesh(geo, m), p = T.point(s, 0); a.position.set(p.x, p.y - 0.4, p.z); a.rotation.y = p.h; a.castShadow = true; g.add(a);
    }
  }
  if (deco.extra === 'columns') {
    const stone = lambert(0xb8b09a, { flatShading: true }), moss = lambert(0x6a8a4a, { flatShading: true }), cols = [], caps = [], beams = [];
    for (let i = 20; i < T.n - 20; i += 7) for (const side of [-1, 1]) {
      if (rnd() < 0.45) continue;
      const p = T.point(i * 2, side * (half + 5.8 + rnd() * 1.5)), h = 2 + rnd() * 5;
      cols.push({ x: p.x, y: p.y + h / 2 - 0.3, z: p.z, s: 1, sy: h, ry: rnd() * 6 }); if (h > 4) caps.push({ x: p.x, y: p.y + h - 0.1, z: p.z, s: 1, ry: p.h });
    }
    for (let s = 260; s < T.finishS - 100; s += 330) {
      if (!free(s)) continue;
      const w = half + 5.4;
      for (const side of [-1, 1]) { const p = T.point(s, side * w); cols.push({ x: p.x, y: p.y + 3.2, z: p.z, s: 1.3, sy: 7, ry: 0 }); }
      const p = T.point(s, 0); beams.push({ x: p.x, y: p.y + 7.4, z: p.z, s: 1, sx: 2 * w + 2, ry: p.h });
    }
    inst(new THREE.CylinderGeometry(0.7, 0.8, 1, 8), stone, cols);
    if (caps.length) inst(new THREE.BoxGeometry(2, 0.6, 2), moss, caps);
    if (beams.length) inst(new THREE.BoxGeometry(1, 1.3, 1.6), stone, beams, true);
  }
  if (deco.extra === 'containers') {
    const boxes = [], paint = [0xb53a2a, 0x2a6a9a, 0x3a8a4a, 0xd89a20, 0x8a8f9c];
    for (let i = 14; i < T.n - 14; i += 5) for (const side of [-1, 1]) {
      if (T.bw[i] > 0 || T.tun[i] || T.forkAt(i * 2, 30) || rnd() < 0.55) continue;
      const q = T.point(i * 2, side * (half + 7)), m = near(q.x, q.z);
      if (m.d < half + 6) continue;
      const stack = 1 + (rnd() < 0.35);
      for (let k = 0; k < stack; k++) boxes.push({ x: q.x, y: q.y + 1.3 + k * 2.6, z: q.z, s: 1, ry: q.h + (rnd() - 0.5) * 0.12, c: paint[(rnd() * 5) | 0] });
    }
    inst(new THREE.BoxGeometry(2.6, 2.55, 7.6), lambert(0xffffff), boxes, true);
  }
  if (deco.extra === 'spires') {
    const list = [];
    for (let i = 10; i < T.n - 10; i += 3) for (const side of [-1, 1]) {
      if (rnd() < 0.6) continue;
      const p = T.point(i * 2, side * (half + 7 + rnd() * 10)), h = 3 + rnd() * rnd() * 14;
      if (near(p.x, p.z).d < half + 6) continue;
      list.push({ x: p.x, y: height(p.x, p.z) + h / 2 - 0.5, z: p.z, s: 0.7 + rnd(), sy: h, ry: rnd() * 6 });
    }
    inst(new THREE.ConeGeometry(1, 1, 5), lambert(0x9fd8ff, { emissive: 0x1a5a8a, transparent: true, opacity: 0.88, flatShading: true }, { rim: 0.6 }), list);
  }
}

/* sotto le strade sospese: mare di nuvole, nebbia o foschia del fondovalle */
const SEA = { clouds: [0xeef4ff, 0x9fb6da], mist: [0xcfe6c0, 0x4a7a5a], haze: [0xf0c08a, 0x8a4a30] };
export function makeSea(w, d, y, kind) {
  const [hi, lo] = SEA[kind].map(c => new THREE.Color(c));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { ...U, hi: { value: hi }, lo: { value: lo } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }',
    fragmentShader: `uniform sampler2D uGrain; uniform float uTime, uFog; uniform vec3 uSun, uFogColor, uFogWarm, hi, lo; varying vec3 vW;
    ${FOG_GLSL}
    void main(){
      float a = texture2D(uGrain, vW.xz*0.0045 + uTime*vec2(0.002,0.001)).r, b = texture2D(uGrain, vW.xz*0.017 - uTime*vec2(0.001,0.003)).r;
      vec3 col = mix(lo, hi, smoothstep(0.32, 0.7, a*0.65 + b*0.35));
      gl_FragColor = vec4(applyFog(col, vW), 1.0);
    }`,
  }));
  m.layers.set(1);
  return { mesh: m, reflect() {}, uni: { uRef: { value: 0 } }, dispose() {} };
}

/* neve o cenere che cadono attorno alla camera */
export function makeWeather(n, color, fall, size, glow) {
  const seed = new Float32Array(n * 3); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(seed, 3));
  const p = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: { ...U, tint: { value: new THREE.Color(color).multiplyScalar(glow || 1) } }, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime; void main(){ vec3 box = vec3(60.0, 26.0, 60.0);
      vec3 w = position*box + vec3(sin(uTime + position.y*40.0)*1.5 + uTime*1.3, -uTime*${fall.toFixed(1)}*(0.7 + position.x*0.6), cos(uTime*0.7 + position.x*30.0));
      w = mod(w - cameraPosition, box) - box*0.5 + cameraPosition;
      vec4 mv = viewMatrix*vec4(w,1.0); gl_PointSize = ${size.toFixed(1)}*(14.0/max(3.0,-mv.z)); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: 'uniform vec3 tint; void main(){ float r = length(gl_PointCoord - 0.5)*2.0; gl_FragColor = vec4(tint, max(0.0, 1.0 - r)*0.85); }',
  }));
  p.frustumCulled = false;
  return p;
}
