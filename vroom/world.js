// Scenario costruito dal codice: terreno, strada, lago, rocce, fuochi, bandiere.
import * as THREE from 'three';
import { smooth } from './track.js';
import { addFeatures, makeSea, makeWeather } from './features.js';
import { U, patch, noise, mulberry, SUN, FOG_GLSL } from './gfx.js';
import { smoothNormals, merge } from './geo.js';
import { makeWater, makeLava } from './water.js';

const BILL_VERT = `
  attribute float seed; varying vec2 vUv; varying float vSeed; varying vec3 vW;
  void main(){ vUv = uv; vSeed = seed;
    vec3 c = (modelMatrix * instanceMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
    float sx = length(instanceMatrix[0].xyz), sy = length(instanceMatrix[1].xyz);
    vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
    vW = c + right * position.x * sx + vec3(0.0, 1.0, 0.0) * position.y * sy;
    gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`;

function billboards(list, frag, opts) {
  const geo = new THREE.PlaneGeometry(1, 1), seeds = new Float32Array(list.map(() => Math.random() * 10));
  geo.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 1));
  const m = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: BILL_VERT, fragmentShader: 'uniform float uTime, uFire; varying vec2 vUv; varying float vSeed; varying vec3 vW; uniform sampler2D uGrain;\n' + frag, transparent: true, depthWrite: false, ...opts }), list.length);
  const o = new THREE.Object3D();
  list.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.scale.set(p.sx, p.sy, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
  m.frustumCulled = false; m.layers.set(1); return m;
}

// baked: altezze già calcolate (vedi terrain.js). keep: le restituisce, per generare quei file
export function buildWorld(level, T, baked, keep) {
  const snow = level.world === 'snow', city = level.world === 'city', jungle = level.world === 'jungle', volcano = level.world === 'volcano';
  const W0 = level.world || '', deco = level.deco || {}, drop = deco.drop, dropY = { clouds: -13, lava: -12, mist: -12, haze: -16, sea: -1.6 }[drop];
  const th = level.theme, g = new THREE.Group(), rnd = mulberry(7), col = new THREE.Color();
  const CELL = 40, grid = new Map();
  for (let i = 0; i < T.n; i += 2) { const k = Math.floor(T.x[i] / CELL) + ',' + Math.floor(T.z[i] / CELL); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
  const near = (x, z) => {
    let bi = -1, bd = Infinity; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    for (let r = 0; r < 6; r++) {
      for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; for (const i of grid.get((cx + a) + ',' + (cz + b)) || []) { const d = (x - T.x[i]) ** 2 + (z - T.z[i]) ** 2; if (d < bd) { bd = d; bi = i; } } }
      if (bi >= 0 && Math.sqrt(bd) < r * CELL) break;
    }
    if (bi < 0) return { i: 0, d: 999, side: 1 };
    const side = Math.sign((x - T.x[bi]) * -Math.cos(T.h[bi]) + (z - T.z[bi]) * Math.sin(T.h[bi])) || 1;
    return { i: bi, d: Math.sqrt(bd), side };
  };
  const fbm = (x, z) => noise(x, z) * 0.6 + noise(x * 2.3, z * 2.3) * 0.28 + noise(x * 5.1, z * 5.1) * 0.12;
  // quota di base del terreno: quella del tratto di pista più vicino, addolcita
  const baseY = i => { if (!level.hills) return 0; let s = 0; for (let j = -5; j <= 5; j++) s += T.y[Math.max(0, Math.min(T.n - 1, i + j * 3))]; return s / 11; };
  const height = (x, z) => {
    const p = near(x, z);
    // nelle strettoie le pareti si fanno sotto; accanto a una scorciatoia conta la distanza da quella
    let i = p.i, d = p.d, nar = T.nar[i];
    d += (T.half - T.halfAt(i) + 2) * nar;
    for (const B of T.branches) { const q = B.dist(x, z), e = q.d + T.half - B.half + 2.5; if (e < d) { d = e; i = Math.round((B.s0 + q.t * (B.s1 - B.s0)) / 2); nar = 0; } }
    const lift = (p.d < T.half + 8 || i !== p.i ? T.y[i] : T.y[i] + (baseY(i) - T.y[i]) * smooth(T.half + 8, T.half + 30, d))
      + (T.bank[i] ? T.bankOff(i * 2, i === p.i ? p.side * p.d : 0) * (1 - smooth(T.half + 7, T.half + 22, p.d)) - 0.05 : 0), base = T.half + 6.3;
    const lw = p.side === T.lakeSide ? T.lakeW(i * 2) : 0;
    const buttress = Math.abs(noise(x * 0.055, z * 0.055) - 0.5) * 2;             // contrafforti e gole
    const dd = d - base - buttress * 9 * (1 - nar);
    let top = (12 + fbm(x * 0.014, z * 0.014) * 24) * (deco.wall || 1);
    const rise = smooth(0, 5, dd) * 0.45 + smooth(9, 14, dd) * 0.3 + smooth(20, 27, dd) * 0.25;   // tre gradoni
    let y = -0.08 + rise * top + smooth(-2, 2, dd) * noise(x * 0.16, z * 0.16) * 1.8 + smooth(30, 60, dd) * fbm(x * 0.03, z * 0.03) * 9;
    if (lw > 0) {
      const shore = smooth(T.half + 2.6, T.half + 7, d), deep = smooth(T.half + 20, T.half + 36, d), far = smooth(95 + buttress * 12, 118, d);
      const lake = -0.08 - shore * 1.3 - deep * 2.2 - noise(x * 0.12, z * 0.12) * 0.4 * shore + far * (top + 3.5);
      y += (lake - y) * lw;
    }
    if (city) y = -0.08;                                                          // in città il terreno è piano: i muri sono i palazzi
    else if (jungle) y = -0.08 + smooth(0, 12, dd - 3) * (3 + fbm(x * 0.02, z * 0.02) * 9) + smooth(-2, 3, dd) * noise(x * 0.14, z * 0.14) * 1.6;
    if (drop) {                                                                   // strada sospesa: ai lati si precipita, con qualche cima lontana
      const far = smooth(55, 110, d) * smooth(0.52, 0.75, noise(x * 0.018 + 7, z * 0.018));
      y = -0.08 - smooth(0, drop === 'sea' ? 2 : 9, d - base) * (drop === 'sea' ? 4 : 30) + (drop === 'sea' ? 0 : far * (28 + fbm(x * 0.05, z * 0.05) * 26));
    }
    const bridge = T.bw[i];                                                       // sotto i ponti c'è il vuoto
    if (bridge > 0) y += ((drop && drop !== 'sea' ? dropY - 8 : -3.4) - y) * bridge * smooth(4.6, 5.4, d) * (1 - smooth(34, 52, d));
    return y + lift;
  };

  /* terreno liscio a riquadri, con l'ombra negli angoli calcolata sui vertici */
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (let i = 0; i < T.n; i++) { minX = Math.min(minX, T.x[i]); maxX = Math.max(maxX, T.x[i]); minZ = Math.min(minZ, T.z[i]); maxZ = Math.max(maxZ, T.z[i]); }
  const M = 160, ST = 3.6, TILE = 32, x0 = minX - M, z0 = minZ - M, nx = Math.ceil((maxX - minX + 2 * M) / ST / TILE) * TILE, nz = Math.ceil((maxZ - minZ + 2 * M) / ST / TILE) * TILE, W = nx + 1;
  const H = new Float32Array(W * (nz + 1)), P = new Float32Array(H.length * 3), N = new Float32Array(H.length * 3), AO = new Float32Array(H.length);
  // il file vale solo se è della pista di adesso: si ricalcolano 200 punti e devono tornare
  let ready = baked && baked.length === H.length ? baked : null;
  for (let n = 0; ready && n < 200; n++) { const k = Math.floor(n * (H.length - 1) / 199); if (Math.abs(height(x0 + (k % W) * ST, z0 + Math.floor(k / W) * ST) - (ready[k] >> 1) / 50) > 0.05) ready = null; }
  const out = keep ? new Int16Array(H.length) : null;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * W + i; let x = x0 + i * ST, z = z0 + j * ST;
    const y = ready ? (ready[k] >> 1) / 50 : height(x, z); H[k] = y;
    const jagged = ready ? ready[k] & 1 : Math.abs(y - (level.hills ? T.y[near(x, z).i] : 0)) > 1 ? 1 : 0;
    if (out) out[k] = Math.round(y * 50) * 2 + jagged;
    const rough = jagged ? 2.4 : 0;                                               // pareti frastagliate
    P[3 * k] = x + (noise(x * 0.23, z * 0.23) - 0.5) * rough; P[3 * k + 1] = y; P[3 * k + 2] = z + (noise(z * 0.23, x * 0.23 + 9) - 0.5) * rough;
  }
  const at = (i, j) => H[Math.max(0, Math.min(nz, j)) * W + Math.max(0, Math.min(nx, i))];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * W + i, gx = (at(i + 1, j) - at(i - 1, j)) / (2 * ST), gz = (at(i, j + 1) - at(i, j - 1)) / (2 * ST), l = Math.hypot(gx, 1, gz);
    N[3 * k] = -gx / l; N[3 * k + 1] = 1 / l; N[3 * k + 2] = -gz / l;
    let occ = 0; for (const s of [1, 3]) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) occ += Math.max(0, Math.min(1, (at(i + a * s, j + b * s) - H[k]) / (s * ST * 1.6)));
    AO[k] = Math.max(0.38, 1 - occ / 16 * 1.5);
  }
  /* ombre lunghe del sole basso: per ogni punto, la quota sotto la quale le pareti lo coprono */
  {
    const hl = Math.hypot(SUN.x, SUN.z), sx = SUN.x / hl, sz = SUN.z / hl, rise = SUN.y / hl, data = new Uint8Array(H.length);
    const bil = (fi, fj) => { const i = Math.max(0, Math.min(nx - 1, Math.floor(fi))), j = Math.max(0, Math.min(nz - 1, Math.floor(fj))), u = Math.min(1, Math.max(0, fi - i)), v = Math.min(1, Math.max(0, fj - j)), k = j * W + i; return H[k] * (1 - u) * (1 - v) + H[k + 1] * u * (1 - v) + H[k + W] * (1 - u) * v + H[k + W + 1] * u * v; };
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      let m = -8; for (let t = 3.5; t < 230; t += Math.max(3, t * 0.09)) { const h = bil(i + sx * t / ST, j + sz * t / ST) - t * rise; if (h > m) m = h; }
      data[j * W + i] = Math.max(0, Math.min(255, Math.round((m + 8) * 2)));
    }
    const t = new THREE.DataTexture(data, W, nz + 1, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
    U.uShade.value = t; U.uShadeRect.value.set(x0 - ST / 2, z0 - ST / 2, 1 / (W * ST), 1 / ((nz + 1) * ST));
  }
  const terrainMat = patch(new THREE.MeshLambertMaterial(), { terrain: true, ao: true, snow, world: W0 });
  for (let tj = 0; tj < nz; tj += TILE) for (let ti = 0; ti < nx; ti += TILE) {
    const n = TILE + 1, pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), ao = new Float32Array(n * n), idx = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = (tj + j) * W + ti + i, q = j * n + i; pos.set(P.subarray(3 * k, 3 * k + 3), 3 * q); nor.set(N.subarray(3 * k, 3 * k + 3), 3 * q); ao[q] = AO[k]; }
    for (let j = 0; j < TILE; j++) for (let i = 0; i < TILE; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('ao', new THREE.BufferAttribute(ao, 1));
    const m = new THREE.Mesh(geo, terrainMat); m.receiveShadow = true; g.add(m);
  }

  /* strada */
  const roadMat = patch(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { road: true, ao: true });
  const hw = T.half;
  const strip = (cuts, y, colorAt, skip) => {
    const pos = [], cols = [], ao = [], idx = [], nor = []; let v = 0;
    for (let i = 0; i < T.n - 1; i++) for (let s = 0; s < cuts.length - 1; s++) {
      if (skip?.(i, cuts[s])) continue;
      for (const q of [i, i + 1]) for (const d of [cuts[s], cuts[s + 1]]) {
        const rx = -Math.cos(T.h[q]), rz = Math.sin(T.h[q]), dd = d * T.halfAt(q) / hw; pos.push(T.x[q] + rx * dd, y + T.y[q] + T.rampAt(q * 2) + T.bankOff(q * 2, dd), T.z[q] + rz * dd); nor.push(0, 1, 0);
        col.set(colorAt(i, d, s)); cols.push(col.r, col.g, col.b); ao.push(1);
      }
      idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); v += 4;
    }
    const geo = new THREE.BufferGeometry(); geo.setIndex(idx);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.setAttribute('ao', new THREE.Float32BufferAttribute(ao, 1));
    const m = new THREE.Mesh(geo, roadMat); m.receiveShadow = true; g.add(m);
  };
  const road = new THREE.Color(th.road), tones = [0.9, 1.0, 0.82, 0.98, 1.0, 0.98, 0.82, 1.0, 0.9].map(k => road.clone().multiplyScalar(k));
  const cuts = [-hw, -hw * 0.66, -hw * 0.33, -hw * 0.18, -0.4, 0.4, hw * 0.18, hw * 0.33, hw * 0.66, hw];
  const ice = tones.map((c, i) => new THREE.Color(0x9fd8f4).multiplyScalar(i % 2 ? 1 : 0.86));
  const plank = [road.clone().multiplyScalar(1.15), road.clone().multiplyScalar(0.7)], WHITE = new THREE.Color(0xd8d4c4), ramp = [new THREE.Color(0xf2b10c), new THREE.Color(0x231c1a)];
  strip(cuts, 0.02, (i, d, s) => T.rampAt(i * 2 + 1.9) ? ramp[(Math.floor(i / 2) + s) % 2] : T.bw[i] > 0.5 ? plank[i % 2] : T.ice[i] ? ice[s] : city && Math.abs(d) < 0.2 && i % 5 < 2 ? WHITE : tones[s]);
  // il muso delle rampe
  for (const l of T.lips) { const p = T.point(l, 0), face = new THREE.Mesh(new THREE.PlaneGeometry(2 * hw, 2.2), patch(new THREE.MeshLambertMaterial({ color: 0x17130f, side: THREE.DoubleSide }), {})); face.position.set(p.x, p.y + 1.1, p.z); face.rotation.y = p.h; g.add(face); }
  const curb = i => Math.abs(T.k[i]) > 1 / 80 ? (Math.floor(i / 2) % 2 ? 0xb52a18 : 0xf3e7d0) : snow ? 0xe8eef8 : city ? 0x9aa0b4 : jungle ? 0x8a7448 : volcano ? 0xc2521c : 0xd9c49c;
  // i cordoli non attraversano l'imbocco delle scorciatoie
  const mouth = (i, d) => T.branches.some(B => { const p = T.point(i * 2, d < 0 ? -hw - 0.3 : hw + 0.3), m = B.locate(p.x, p.z); return m && Math.abs(m.d) < B.half + 0.4; });
  strip([-hw - 0.55, -hw], 0.05, curb, mouth); strip([hw, hw + 0.55], 0.05, curb, mouth);

  /* rocce, cespugli, cactus, con le loro ombre di contatto */
  const rockGeos = [0, 1, 2].map(v => { const q = new THREE.IcosahedronGeometry(1, 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 0.7 + noise(x * 1.7 + v * 9, y * 1.7 + z) * 0.55 + noise(z * 3.4, x * 3.4 + y * 2 + v) * 0.18; p.setXYZ(i, x * k, Math.max(-0.45, y * k), z * k); } return smoothNormals(q); });
  const rockMat = patch(new THREE.MeshLambertMaterial(), { rock: true, rim: 0.28 });
  const cactusMat = patch(new THREE.MeshLambertMaterial({ color: 0x3f6b2c }), { rim: 0.45 }), bushMat = patch(new THREE.MeshLambertMaterial({ color: 0x7a7438 }), { rim: 0.35 });
  const blocked = p => {
    if (T.branches.some(B => B.dist(p.x, p.z).d < B.half + 1.6)) return true;
    if (!T.tun.some(v => v) && !drop) return false;
    const q = near(p.x, p.z);
    return (T.tun[q.i] && q.d < T.half + 11) || (drop && q.d > T.half + 6.2);
  };
  const inst = (geo, mat, list, keep) => {
    if (!keep) list = list.filter(p => !blocked(p));
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
    list.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.set(p.rx || 0, p.ry || 0, 0); o.scale.set(p.sx || p.s, p.sy || p.s, p.sz || p.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (p.c !== undefined) m.setColorAt(i, col.set(p.c)); });
    m.computeBoundingSphere(); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
  };
  const ac = document.createElement('canvas'); ac.width = ac.height = 64; { const c = ac.getContext('2d'), gr = c.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); }
  const blobMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(ac), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), blobGeo = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), blobs = [];
  const bushGeo = (() => { const list = []; for (let i = 0; i < 9; i++) list.push({ g: new THREE.ConeGeometry(0.16, 1, 5).translate(0, 0.45, 0).rotateZ((rnd() - 0.5) * 1.7).rotateY(rnd() * 6), color: 0xffffff }); return merge(list); })();
  const pineMat = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { rim: 0.25 });
  const pineGeo = snow && merge([
    { g: new THREE.CylinderGeometry(0.16, 0.24, 1, 6).translate(0, 0.5, 0), color: 0x3a2416 },
    ...[[1.5, 2.0, 1.6], [1.15, 1.8, 2.6], [0.8, 1.6, 3.6]].flatMap(([r, h, y]) => [{ g: new THREE.ConeGeometry(r, h, 9).translate(0, y, 0), color: 0x14402c }, { g: new THREE.ConeGeometry(r * 0.56, h * 0.52, 9).translate(0, y + h * 0.27, 0), color: 0xdfe8f6 }]),
  ]);
  const api = { g, T, level, deco, th, rnd, inst, near, height, billboards, drop, strip, snow, city, jungle, volcano };
  if (city) cityScape(); else if (jungle) jungleScape(); else if (volcano) volcanoScape();
  for (let from = 0; from < (city || jungle || volcano ? 0 : T.n); from += 100) {
    const rl = [[], [], []], cl = [], al = [], bl = [], bu = [];
    for (let i = from; i < Math.min(T.n, from + 100); i++) for (const side of [-1, 1]) {
      const lake = side === T.lakeSide && T.lakeW(i * 2) > 0.5;
      const rock = (d, s, y, sy) => { const p = T.point(i * 2, side * d); rl[(rnd() * 3) | 0].push({ x: p.x, y: y + p.y, z: p.z, s, sy, ry: rnd() * 6, c: th.rock[(rnd() * 5) | 0] }); bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.35 }); };
      if (lake) { if (i % 2 === 0) { const s = 0.5 + rnd() * 0.65; rock(T.half + 3.3 + rnd() * 0.9, s, 0.1, s * 0.8); } continue; }
      if (rnd() < 0.34 * (deco.rocks ?? 1)) { const s = 0.35 + rnd() * rnd() * rnd() * 2.6; rock(T.half + 6 + rnd() * 2.8 + s * 0.3, s, s * 0.3, s * (0.6 + rnd() * 0.7)); }
      if (!snow && rnd() < 0.16) { const p = T.point(i * 2, side * (T.half + 1.7 + rnd() * 3.6)); bl.push({ x: p.x, y: p.y, z: p.z, s: 0.25 + rnd() * 0.55, ry: rnd() * 6 }); }
      if (snow) {                                                      // abeti innevati al posto dei cactus
        if (rnd() < Math.min(0.95, 0.3 * (deco.trees ?? 1))) { const p = T.point(i * 2, side * (T.half + 5.6 + rnd() * (deco.trees > 2 ? 16 : 6))), s = 0.8 + rnd() * 1.1, y = height(p.x, p.z) - 0.2; cl.push({ x: p.x, y, z: p.z, s, ry: rnd() * 6 }); if (y - p.y < 0.6) bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.3 }); }
      } else if (rnd() < 0.045 * (deco.trees ?? 1)) { const p = T.point(i * 2, side * (T.half + 5.6 + rnd())), h = 2.4 + rnd() * 2.8, yaw = rnd() * 6; cl.push({ x: p.x, y: p.y + h / 2, z: p.z, sx: 1, sy: h / 2, sz: 1, ry: yaw }); al.push({ x: p.x + Math.cos(yaw) * 0.6, y: p.y + h * 0.58, z: p.z - Math.sin(yaw) * 0.6, s: 1, ry: yaw }); bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: 1.1 }); }
    }
    rl.forEach((l, v) => l.length && inst(rockGeos[v], rockMat, l));
    if (bl.length) inst(bushGeo, bushMat, bl).layers.set(1);   // livello 1: fuori dal riflesso
    if (cl.length && snow) inst(pineGeo, pineMat, cl).layers.set(1);
    else if (cl.length) { inst(new THREE.CapsuleGeometry(0.33, 1.45, 3, 10).scale(1, 0.92, 1), cactusMat, cl).layers.set(1); inst(new THREE.TorusGeometry(0.55, 0.2, 6, 10, Math.PI / 2).rotateZ(-Math.PI / 2).translate(0, 0.5, 0), cactusMat, al).layers.set(1); }
    if (bu.length) { const m = inst(blobGeo, blobMat, bu); m.castShadow = m.receiveShadow = false; m.layers.set(1); blobs.push(m); }
  }

  function cityScape() {
    // palazzi con le finestre accese: tre altezze, due file, mai sopra un altro pezzo di strada
    const windows = (cols, rows) => { const cv = document.createElement('canvas'); cv.width = cols * 8; cv.height = rows * 8; const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height);
      for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) if (rnd() < 0.42) { c.fillStyle = ['#ffd27a', '#ffe9b8', '#8fd0ff', '#ff9a5a'][(rnd() * rnd() * 4) | 0]; c.fillRect(a * 8 + 2, b * 8 + 2, 4, 5); }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t; };
    const kinds = [[9, 11, 4, 5], [10, 20, 4, 9], [11, 31, 5, 14]].map(([w, h, cols, rows]) => {
      const geo = new THREE.BoxGeometry(w, h, w).translate(0, h / 2, 0), uv = geo.attributes.uv;
      for (let i = 8; i < 16; i++) uv.setXY(i, 0, 0);                          // tetto senza finestre
      return { w, geo, mat: patch(new THREE.MeshLambertMaterial({ color: 0x2a2f44, emissive: 0xffffff, emissiveIntensity: 0.85, emissiveMap: windows(cols, rows) }), {}), list: [] };
    });
    for (let i = 0; i < T.n; i += 6) for (const side of [-1, 1]) for (const [off, pick] of [[7, () => (rnd() * 2) | 0], [23, () => 1 + ((rnd() * 2) | 0)]]) {
      const k = kinds[pick()], p = T.point(i * 2, side * (T.half + off + k.w / 2 + rnd() * 3));
      if (near(p.x, p.z).d > T.half + 4 + k.w * 0.7 && rnd() < 0.85 * (deco.city ?? 1) && !T.branches.some(B => B.dist(p.x, p.z).d < B.half + k.w)) k.list.push({ x: p.x, y: -0.2, z: p.z, s: 1, ry: p.h });
    }
    for (const k of kinds) if (k.list.length) inst(k.geo, k.mat, k.list, true).castShadow = false;
    // lampioni
    const poles = [], heads = [], glows = [];
    for (let i = 8; i < T.n - 8; i += 14) { const side = (i / 14) % 2 < 1 ? -1 : 1, p = T.point(i * 2, side * (T.half + 1.5)), q = T.point(i * 2, side * (T.half + 0.5)); poles.push({ x: p.x, y: p.y, z: p.z, s: 1 }); heads.push({ x: q.x, y: q.y + 6.2, z: q.z, s: 1, ry: p.h }); glows.push({ x: q.x, y: q.y + 6, z: q.z, sx: 3.4, sy: 3.4 }); }
    inst(new THREE.CylinderGeometry(0.09, 0.14, 6.4, 6).translate(0, 3.2, 0), patch(new THREE.MeshLambertMaterial({ color: 0x2c303c }), { rim: 0.4 }), poles);
    inst(new THREE.BoxGeometry(1.5, 0.18, 0.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.6, 1.5) }), heads).castShadow = false;
    g.add(billboards(glows.filter(p => !blocked(p)), 'void main(){ float r = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55; gl_FragColor = vec4(vec3(1.6, 1.15, 0.55) * a, a); }', { blending: THREE.AdditiveBlending }));
  }
  // ponti: parapetti di legno (giungla) o di pietra (vulcano)
  function railings(color) {
    const posts = [], rails = [];
    for (let i = 0; i < T.n - 1; i++) if (T.bw[i] > 0.5) for (const side of [-1, 1]) {
      const p = T.point(i * 2 + 1, side * (T.halfAt(i) + 0.7));
      if (i % 2 === 0) posts.push({ x: p.x, y: p.y, z: p.z, s: 1 });
      rails.push({ x: p.x, y: p.y + 0.85, z: p.z, s: 1, ry: p.h });
    }
    if (!posts.length) return;
    const m = patch(new THREE.MeshLambertMaterial({ color }), { rim: 0.3 });
    inst(new THREE.BoxGeometry(0.24, 1.1, 0.24).translate(0, 0.45, 0), m, posts, true); inst(new THREE.BoxGeometry(0.14, 0.14, 2.1), m, rails, true);
  }
  function jungleScape() {
    railings(0x6b4a2a);
    const leafy = patch(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { rim: 0.3 });
    const tree = (a, b) => merge([
      { g: new THREE.CylinderGeometry(0.22, 0.38, 4.4, 6).translate(0, 2.2, 0), color: 0x4a3420 },
      ...[[0, 5.2, 0, 2.1, a], [1.3, 4.4, 0.4, 1.4, b], [-1.2, 4.6, -0.5, 1.5, a], [0.2, 6.6, 0.3, 1.3, b]].map(([x, y, z, r, color]) => ({ g: new THREE.IcosahedronGeometry(r, 0).scale(1, 0.72, 1).translate(x, y, z), color })),
    ]);
    const geos = [tree(0x1d5c22, 0x2f7a2a), tree(0x14492a, 0x3c8a28), tree(0x27641c, 0x5a9a2c)];
    const palm = merge([
      { g: new THREE.CylinderGeometry(0.14, 0.24, 5.4, 6).translate(0, 2.7, 0).rotateZ(0.08), color: 0x6a5030 },
      ...Array.from({ length: 7 }, (_, i) => ({ g: new THREE.ConeGeometry(0.55, 3.2, 4).scale(1, 1, 0.18).translate(0, 1.6, 0).rotateZ(1.85).rotateY(i * Math.PI * 2 / 7).translate(-0.43, 5.35, 0), color: i % 2 ? 0x2c8a30 : 0x49a838 })),
    ]);
    const ferns = patch(new THREE.MeshLambertMaterial({ color: 0x3f8a2a }), { rim: 0.4 }), stone = patch(new THREE.MeshLambertMaterial(), { rock: true, rim: 0.2 });
    for (let from = 0; from < T.n; from += 100) {
      const tl = [[], [], [], []], bl = [], rl = [], bu = [];
      for (let i = from; i < Math.min(T.n, from + 100); i++) for (const side of [-1, 1]) {
        const over = T.bw[i] > 0.15;
        for (const [a, b, chance] of [[5.8, 5, 0.5], [12, 12, 0.6]]) if (rnd() < chance) {
          const p = T.point(i * 2, side * (T.half + a + rnd() * b));
          if (near(p.x, p.z).d < T.half + 4.5 || (over && a < 10)) continue;
          const y = height(p.x, p.z) - 0.25, s = 0.75 + rnd() * 0.8;
          if (y < -1) continue;
          tl[(rnd() * 4) | 0].push({ x: p.x, y, z: p.z, s, ry: rnd() * 6 });
          if (y - p.y < 0.6 && a < 10) bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.3 });
        }
        if (!over && rnd() < 0.55) { const p = T.point(i * 2, side * (T.half + 1.4 + rnd() * 3.8)); bl.push({ x: p.x, y: p.y, z: p.z, s: 0.5 + rnd() * 0.9, ry: rnd() * 6 }); }
        if (!over && rnd() < 0.07) { const p = T.point(i * 2, side * (T.half + 5.6 + rnd() * 2)), s = 0.5 + rnd() * 1.1; rl.push({ x: p.x, y: p.y + s * 0.3, z: p.z, s, ry: rnd() * 6, c: th.rock[(rnd() * 5) | 0] }); }
      }
      tl.forEach((l, v) => l.length && inst(v < 3 ? geos[v] : palm, leafy, l).layers.set(1));
      if (bl.length) inst(bushGeo, ferns, bl).layers.set(1);
      if (rl.length) inst(rockGeos[0], stone, rl);
      if (bu.length) { const m = inst(blobGeo, blobMat, bu); m.castShadow = m.receiveShadow = false; m.layers.set(1); blobs.push(m); }
    }
  }
  function volcanoScape() {
    railings(0x3a302e);
    const stone = patch(new THREE.MeshLambertMaterial(), { rock: true, rim: 0.4 }), coal = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 0.9, 0.1) });
    const spike = smoothNormals(new THREE.ConeGeometry(1, 2.6, 7).translate(0, 1.1, 0));
    for (let from = 0; from < T.n; from += 100) {
      const rl = [[], [], []], sp = [], em = [], bu = [];
      for (let i = from; i < Math.min(T.n, from + 100); i++) for (const side of [-1, 1]) {
        if (T.bw[i] > 0.15 || (side === T.lakeSide && T.lakeW(i * 2) > 0.5)) continue;
        if (rnd() < 0.32) { const s = 0.4 + rnd() * rnd() * 2.2, p = T.point(i * 2, side * (T.half + 6 + rnd() * 3 + s * 0.3)); rl[(rnd() * 3) | 0].push({ x: p.x, y: p.y + s * 0.3, z: p.z, s, sy: s * (0.6 + rnd() * 0.8), ry: rnd() * 6, c: th.rock[(rnd() * 5) | 0] }); bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.35 }); }
        if (rnd() < 0.1) { const s = 0.7 + rnd() * 1.6, p = T.point(i * 2, side * (T.half + 7 + rnd() * 9)), y = height(p.x, p.z) - 0.3; if (near(p.x, p.z).d > T.half + 5) sp.push({ x: p.x, y, z: p.z, s, sy: s * (1 + rnd()), ry: rnd() * 6, c: th.rock[(rnd() * 5) | 0] }); }
        if (rnd() < 0.09) { const p = T.point(i * 2, side * (T.half + 1.3 + rnd() * 3.6)); em.push({ x: p.x, y: p.y + 0.02, z: p.z, s: 0.1 + rnd() * 0.22, ry: rnd() * 6 }); }
      }
      rl.forEach((l, v) => l.length && inst(rockGeos[v], stone, l));
      if (sp.length) inst(spike, stone, sp);
      if (em.length) { const m = inst(rockGeos[1], coal, em); m.castShadow = false; m.layers.set(1); }
      if (bu.length) { const m = inst(blobGeo, blobMat, bu); m.castShadow = m.receiveShadow = false; m.layers.set(1); blobs.push(m); }
    }
  }

  /* partenza, traguardo, bandiere che lasciano passare la luce */
  const checker = (nxc, nyc) => { const cv = document.createElement('canvas'); cv.width = nxc * 16; cv.height = nyc * 16; const c = cv.getContext('2d'); for (let i = 0; i < nxc; i++) for (let j = 0; j < nyc; j++) { c.fillStyle = (i + j) % 2 ? '#141217' : '#f3eee2'; c.fillRect(i * 16, j * 16, 16, 16); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx; };
  const flagMat = (map, tint) => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...U, map: { value: map }, tint: { value: new THREE.Color(tint) } },
    vertexShader: 'uniform float uTime; varying vec2 vUv; varying vec3 vW; varying float vB; void main(){ vUv=uv; vec3 p=position; float k=uv.x; p.z += sin(p.x*2.1 - uTime*7.0 + p.y)*0.22*k; vB = cos(p.x*2.1 - uTime*7.0 + p.y)*k; vec4 w=modelMatrix*vec4(p,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'uniform sampler2D map; uniform float uSSS, uFog; uniform vec3 tint, uSun, uFogColor, uFogWarm; varying vec2 vUv; varying vec3 vW; varying float vB;\n' + FOG_GLSL + `
      void main(){ vec3 base = texture2D(map, vUv).rgb * tint; vec3 v = normalize(cameraPosition - vW);
        float shade = 0.5 + 0.22*vB;
        vec3 col = base * shade;
        float back = pow(max(dot(-v, uSun), 0.0), 3.0);                       // controluce
        float thin = 0.75 + 0.25*vB;
        col += uSSS * (base*0.7 + tint*0.05) * vec3(1.6,1.05,0.55) * (0.2 + back*1.6) * thin;
        gl_FragColor = vec4(applyFog(col, vW), 1.0); }`,
  });
  const wood = patch(new THREE.MeshLambertMaterial({ color: 0x4a2c1c }), { rim: 0.3 });
  const flag = (parent, x, y, w, h, map, tint) => { const geo = new THREE.PlaneGeometry(w, h, 16, 4).translate(w / 2, 0, 0); const f = new THREE.Mesh(geo, flagMat(map, tint)); f.position.set(x, y, 0); if (x < 0) f.rotation.y = Math.PI; parent.add(f); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, h + 1.4, 8), wood); pole.position.set(x, y - 0.4, 0); pole.castShadow = true; parent.add(pole); };
  const arch = (s, finish) => {
    const p = T.point(s, 0), a = new THREE.Group(); a.position.set(p.x, p.y, p.z); a.rotation.y = p.h;
    for (const x of [-hw - 1.3, hw + 1.3]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 7, 10), wood); post.position.set(x, 3.5, 0); post.castShadow = true; a.add(post); }
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(2 * hw + 2.6, 1.2, 24, 1), flagMat(checker(24, 2), 0xffffff)); ban.position.y = 6.2; a.add(ban);
    const line = new THREE.Mesh(new THREE.PlaneGeometry(2 * hw, 2.2).rotateX(-Math.PI / 2), patch(new THREE.MeshLambertMaterial({ map: checker(14, 2), polygonOffset: true, polygonOffsetFactor: -2 }), {})); line.position.y = 0.07; line.receiveShadow = true; a.add(line);
    if (finish) {
      for (const x of [-hw - 1.3, hw + 1.3]) flag(a, x, 8.6, 3.6, 2.3, checker(6, 4), 0xffffff);
      for (const x of [-hw - 4, hw + 4]) flag(a, x, 6, 2.6, 1.6, checker(1, 1), 0xff5a22);
    }
    g.add(a);
  };
  arch(12, false); arch(T.finishS, true);
  addFeatures(api);

  /* bracieri */
  const spots = [];
  for (const s of city || jungle ? [6, T.finishS - 4] : [6, 40, 250, 640, 1060, T.finishS - 60, T.finishS - 4, T.finishS + 30]) for (const side of [-1, 1]) { if (side === T.lakeSide && T.lakeW(s) > 0.3) continue; const p = T.point(s, side * (T.half + 2.6)); if (s > 0 && s < T.length && !blocked(p)) spots.push(p); }
  const bowl = new THREE.LatheGeometry([[0, 0], [0.18, 0], [0.12, 0.9], [0.55, 1.15], [0.62, 1.45], [0.5, 1.4]].map(p => new THREE.Vector2(p[0], p[1])), 10);
  inst(bowl, patch(new THREE.MeshLambertMaterial({ color: 0x23201f, side: THREE.DoubleSide }), { rim: 0.5 }), spots.map(p => ({ x: p.x, y: p.y, z: p.z, s: 1 })), true);
  const emberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.6, 0.25) });
  const embers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.46, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.4, 1), emberMat, spots.length);
  { const o = new THREE.Object3D(); spots.forEach((p, i) => { o.position.set(p.x, p.y + 1.36, p.z); o.updateMatrix(); embers.setMatrixAt(i, o.matrix); }); embers.computeBoundingSphere(); g.add(embers); }
  const flames = billboards(spots.map(p => ({ x: p.x, y: p.y + 2.3, z: p.z, sx: 1.5, sy: 2.2 })), `
    void main(){ vec2 p = vUv; float t = uTime*1.7 + vSeed;
      float n = texture2D(uGrain, vec2(p.x*0.6 + vSeed, p.y*0.5 - t*0.55)).r*0.65 + texture2D(uGrain, vec2(p.x*1.4, p.y*1.1 - t*1.1)).r*0.35;
      float x = (p.x-0.5)*2.0 + (n-0.5)*1.1*p.y;
      float shape = 1.0 - smoothstep(0.0, 1.0, abs(x)/max(0.02, 0.8*(1.0-p.y)) );
      float a = smoothstep(0.25, 0.75, shape*(0.6+n)*smoothstep(0.0,0.14,p.y)) * uFire;
      vec3 col = mix(vec3(3.2,0.45,0.03), vec3(5.0,2.8,0.7), smoothstep(0.35,0.95,shape*(1.0-p.y)));
      gl_FragColor = vec4(col*a, a); }`, { blending: THREE.AdditiveBlending });
  g.add(flames);

  /* banchi di foschia bassa */
  const mistList = [];
  for (let s = 140; s < T.finishS; s += 75) { const p = T.point(s + rnd() * 30, (rnd() - 0.5) * 5); if (!T.tun[Math.min(T.n - 1, Math.round(s / 2))] && !T.tun[Math.min(T.n - 1, Math.round(s / 2) + 15)]) mistList.push({ x: p.x, y: p.y + 1.6, z: p.z, sx: 15 + rnd() * 5, sy: 4 + rnd() * 2 }); }
  const mist = billboards(mistList, `
    void main(){ vec2 p = (vUv-0.5)*2.0; float r = max(0.0, 1.0-dot(p,p));
      float n = texture2D(uGrain, vUv*vec2(1.6,0.7) + vec2(uTime*0.012+vSeed, 0.0)).r;
      float d = length(vW - cameraPosition);
      gl_FragColor = vec4(${snow ? '0.82, 0.88, 1.0' : city ? '0.3, 0.36, 0.62' : jungle ? '0.55, 0.78, 0.6' : volcano ? '0.55, 0.22, 0.16' : '1.0, 0.68, 0.45'}, r*r*n*0.36*smoothstep(0.0, 0.3, vUv.y)*smoothstep(12.0, 45.0, d)); }`, {});
  g.add(mist);

  /* acqua e cielo */
  const wy = dropY ?? -0.75, wet = volcano ? makeLava(maxX - minX + 2 * M, maxZ - minZ + 2 * M, wy) : makeWater(maxX - minX + 2 * M, maxZ - minZ + 2 * M, wy, th.water);
  const water = drop && drop !== 'sea' && drop !== 'lava' ? makeSea(maxX - minX + 4 * M, maxZ - minZ + 4 * M, wy, drop) : wet;
  water.mesh.position.set((minX + maxX) / 2, wy, (minZ + maxZ) / 2); g.add(water.mesh);
  const sky = makeSky(th); g.add(sky);

  const weather = deco.snowfall ? makeWeather(deco.snowfall, 0xf2f6ff, 7, 9) : deco.ash ? makeWeather(deco.ash, 0xff8a3a, 1.6, 6, 1.8) : null;
  if (weather) g.add(weather);
  const update = (t, cam) => { sky.position.copy(cam.position); if (weather) weather.visible = !T.tun[near(cam.position.x, cam.position.z).i]; };
  return { heights: out, baked: !!ready, group: g, update, water, blobs, mist };
}

export function makeSky(th) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { ...U, gl: { value: new THREE.Color(...(th.glow || [1.0, 0.6, 0.25])) }, disc: { value: new THREE.Color(...(th.disc || [1.0, 0.85, 0.55])) }, a: { value: new THREE.Color(th.sky[0]) }, b: { value: new THREE.Color(th.sky[1]) }, cl: { value: new THREE.Color(th.cloud ?? 0xffffff) } },
    vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 a,b,cl,gl,disc,uSun,uFogColor; uniform sampler2D uGrain; uniform float uTime; varying vec3 p;
      void main(){ vec3 d=normalize(p); float t=smoothstep(0.02,0.55,d.y);
        vec3 col = mix(b, a*0.8, t); col = mix(uFogColor, col, smoothstep(0.0,0.16,d.y));
        float s = max(dot(d,uSun),0.0);
        col += gl*pow(s,8.0)*0.35 + disc*(pow(s,90.0)*0.7 + smoothstep(0.9993,0.9996,s)*14.0);
        vec2 q = d.xz/(d.y+0.12);
        float c = smoothstep(0.52,0.75, texture2D(uGrain, q*vec2(0.07,0.19)+vec2(uTime*0.0015,0.0)).r*0.7 + texture2D(uGrain,q*0.33).r*0.3);
        col = mix(col, ${th.cloud ? 'cl' : 'vec3(1.15,0.72,0.5)'}+pow(s,6.0)*0.8, c*0.55*smoothstep(0.03,0.22,d.y));
        gl_FragColor = vec4(col,1.0); }`,
  }));
  sky.frustumCulled = false; sky.renderOrder = -1; return sky;
}
