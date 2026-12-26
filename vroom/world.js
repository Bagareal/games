// Scenario costruito dal codice: terreno, strada, lago, rocce, fuochi, bandiere.
import * as THREE from 'three';
import { smooth } from './track.js';
import { U, patch, noise, mulberry, SUN, FOG_GLSL } from './gfx.js';
import { smoothNormals, merge } from './geo.js';
import { makeWater } from './water.js';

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

export function buildWorld(level, T) {
  const snow = level.world === 'snow';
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
    const p = near(x, z), lift = p.d < T.half + 8 ? T.y[p.i] : T.y[p.i] + (baseY(p.i) - T.y[p.i]) * smooth(T.half + 8, T.half + 30, p.d), d = p.d, base = T.half + 6.3;
    const lw = p.side === T.lakeSide ? T.lakeW(p.i * 2) : 0;
    const buttress = Math.abs(noise(x * 0.055, z * 0.055) - 0.5) * 2;             // contrafforti e gole
    const dd = d - base - buttress * 9;
    let top = 12 + fbm(x * 0.014, z * 0.014) * 24;
    const rise = smooth(0, 5, dd) * 0.45 + smooth(9, 14, dd) * 0.3 + smooth(20, 27, dd) * 0.25;   // tre gradoni
    let y = -0.08 + rise * top + smooth(-2, 2, dd) * noise(x * 0.16, z * 0.16) * 1.8 + smooth(30, 60, dd) * fbm(x * 0.03, z * 0.03) * 9;
    if (lw > 0) {
      const shore = smooth(T.half + 2.6, T.half + 7, d), deep = smooth(T.half + 20, T.half + 36, d), far = smooth(95 + buttress * 12, 118, d);
      const lake = -0.08 - shore * 1.3 - deep * 2.2 - noise(x * 0.12, z * 0.12) * 0.4 * shore + far * (top + 3.5);
      y += (lake - y) * lw;
    }
    return y + lift;
  };

  /* terreno liscio a riquadri, con l'ombra negli angoli calcolata sui vertici */
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (let i = 0; i < T.n; i++) { minX = Math.min(minX, T.x[i]); maxX = Math.max(maxX, T.x[i]); minZ = Math.min(minZ, T.z[i]); maxZ = Math.max(maxZ, T.z[i]); }
  const M = 160, ST = 3.6, TILE = 32, x0 = minX - M, z0 = minZ - M, nx = Math.ceil((maxX - minX + 2 * M) / ST / TILE) * TILE, nz = Math.ceil((maxZ - minZ + 2 * M) / ST / TILE) * TILE, W = nx + 1;
  const H = new Float32Array(W * (nz + 1)), P = new Float32Array(H.length * 3), N = new Float32Array(H.length * 3), AO = new Float32Array(H.length);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * W + i; let x = x0 + i * ST, z = z0 + j * ST;
    const y = height(x, z); H[k] = y;
    const rough = y - (level.hills ? T.y[near(x, z).i] : 0) > 1 ? 2.4 : 0;                                               // pareti frastagliate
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
  const terrainMat = patch(new THREE.MeshLambertMaterial(), { terrain: true, ao: true, snow });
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
  const strip = (cuts, y, colorAt) => {
    const pos = [], cols = [], ao = [], idx = [], nor = []; let v = 0;
    for (let i = 0; i < T.n - 1; i++) for (let s = 0; s < cuts.length - 1; s++) {
      for (const q of [i, i + 1]) for (const d of [cuts[s], cuts[s + 1]]) {
        const rx = -Math.cos(T.h[q]), rz = Math.sin(T.h[q]); pos.push(T.x[q] + rx * d, y + T.y[q], T.z[q] + rz * d); nor.push(0, 1, 0);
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
  strip(cuts, 0.02, (i, d, s) => T.ice[i] ? ice[s] : tones[s]);
  const curb = i => Math.abs(T.k[i]) > 1 / 80 ? (Math.floor(i / 2) % 2 ? 0xb52a18 : 0xf3e7d0) : snow ? 0xe8eef8 : 0xd9c49c;
  strip([-hw - 0.55, -hw], 0.05, curb); strip([hw, hw + 0.55], 0.05, curb);

  /* rocce, cespugli, cactus, con le loro ombre di contatto */
  const rockGeos = [0, 1, 2].map(v => { const q = new THREE.IcosahedronGeometry(1, 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 0.7 + noise(x * 1.7 + v * 9, y * 1.7 + z) * 0.55 + noise(z * 3.4, x * 3.4 + y * 2 + v) * 0.18; p.setXYZ(i, x * k, Math.max(-0.45, y * k), z * k); } return smoothNormals(q); });
  const rockMat = patch(new THREE.MeshLambertMaterial(), { rock: true, rim: 0.28 });
  const cactusMat = patch(new THREE.MeshLambertMaterial({ color: 0x3f6b2c }), { rim: 0.45 }), bushMat = patch(new THREE.MeshLambertMaterial({ color: 0x7a7438 }), { rim: 0.35 });
  const inst = (geo, mat, list) => {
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
  for (let from = 0; from < T.n; from += 100) {
    const rl = [[], [], []], cl = [], al = [], bl = [], bu = [];
    for (let i = from; i < Math.min(T.n, from + 100); i++) for (const side of [-1, 1]) {
      const lake = side === T.lakeSide && T.lakeW(i * 2) > 0.5;
      const rock = (d, s, y, sy) => { const p = T.point(i * 2, side * d); rl[(rnd() * 3) | 0].push({ x: p.x, y: y + p.y, z: p.z, s, sy, ry: rnd() * 6, c: th.rock[(rnd() * 5) | 0] }); bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.35 }); };
      if (lake) { if (i % 2 === 0) { const s = 0.5 + rnd() * 0.65; rock(T.half + 3.3 + rnd() * 0.9, s, 0.1, s * 0.8); } continue; }
      if (rnd() < 0.34) { const s = 0.35 + rnd() * rnd() * rnd() * 2.6; rock(T.half + 6 + rnd() * 2.8 + s * 0.3, s, s * 0.3, s * (0.6 + rnd() * 0.7)); }
      if (!snow && rnd() < 0.16) { const p = T.point(i * 2, side * (T.half + 1.7 + rnd() * 3.6)); bl.push({ x: p.x, y: p.y, z: p.z, s: 0.25 + rnd() * 0.55, ry: rnd() * 6 }); }
      if (snow) {                                                      // abeti innevati al posto dei cactus
        if (rnd() < 0.3) { const p = T.point(i * 2, side * (T.half + 5.6 + rnd() * 6)), s = 0.8 + rnd() * 1.1, y = height(p.x, p.z) - 0.2; cl.push({ x: p.x, y, z: p.z, s, ry: rnd() * 6 }); if (y - p.y < 0.6) bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: s * 1.3 }); }
      } else if (rnd() < 0.045) { const p = T.point(i * 2, side * (T.half + 5.6 + rnd())), h = 2.4 + rnd() * 2.8, yaw = rnd() * 6; cl.push({ x: p.x, y: p.y + h / 2, z: p.z, sx: 1, sy: h / 2, sz: 1, ry: yaw }); al.push({ x: p.x + Math.cos(yaw) * 0.6, y: p.y + h * 0.58, z: p.z - Math.sin(yaw) * 0.6, s: 1, ry: yaw }); bu.push({ x: p.x, y: p.y + 0.045, z: p.z, s: 1.1 }); }
    }
    rl.forEach((l, v) => l.length && inst(rockGeos[v], rockMat, l));
    if (bl.length) inst(bushGeo, bushMat, bl).layers.set(1);   // livello 1: fuori dal riflesso
    if (cl.length && snow) inst(pineGeo, pineMat, cl).layers.set(1);
    else if (cl.length) { inst(new THREE.CapsuleGeometry(0.33, 1.45, 3, 10).scale(1, 0.92, 1), cactusMat, cl).layers.set(1); inst(new THREE.TorusGeometry(0.55, 0.2, 6, 10, Math.PI / 2).rotateZ(-Math.PI / 2).translate(0, 0.5, 0), cactusMat, al).layers.set(1); }
    if (bu.length) { const m = inst(blobGeo, blobMat, bu); m.castShadow = m.receiveShadow = false; m.layers.set(1); blobs.push(m); }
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

  /* bracieri */
  const spots = [];
  for (const s of [6, 40, 250, 640, 1060, T.finishS - 60, T.finishS - 4, T.finishS + 30]) for (const side of [-1, 1]) { if (side === T.lakeSide && T.lakeW(s) > 0.3) continue; spots.push(T.point(s, side * (T.half + 2.6))); }
  const bowl = new THREE.LatheGeometry([[0, 0], [0.18, 0], [0.12, 0.9], [0.55, 1.15], [0.62, 1.45], [0.5, 1.4]].map(p => new THREE.Vector2(p[0], p[1])), 10);
  inst(bowl, patch(new THREE.MeshLambertMaterial({ color: 0x23201f, side: THREE.DoubleSide }), { rim: 0.5 }), spots.map(p => ({ x: p.x, y: p.y, z: p.z, s: 1 })));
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
  for (let s = 140; s < T.finishS; s += 75) { const p = T.point(s + rnd() * 30, (rnd() - 0.5) * 5); mistList.push({ x: p.x, y: p.y + 1.6, z: p.z, sx: 15 + rnd() * 5, sy: 4 + rnd() * 2 }); }
  const mist = billboards(mistList, `
    void main(){ vec2 p = (vUv-0.5)*2.0; float r = max(0.0, 1.0-dot(p,p));
      float n = texture2D(uGrain, vUv*vec2(1.6,0.7) + vec2(uTime*0.012+vSeed, 0.0)).r;
      float d = length(vW - cameraPosition);
      gl_FragColor = vec4(${snow ? '0.82, 0.88, 1.0' : '1.0, 0.68, 0.45'}, r*r*n*0.36*smoothstep(0.0, 0.3, vUv.y)*smoothstep(12.0, 45.0, d)); }`, {});
  g.add(mist);

  /* acqua e cielo */
  const water = makeWater(maxX - minX + 2 * M, maxZ - minZ + 2 * M, -0.75, th.water);
  water.mesh.position.set((minX + maxX) / 2, -0.75, (minZ + maxZ) / 2); g.add(water.mesh);
  const sky = makeSky(th); g.add(sky);

  const update = (t, cam) => { sky.position.copy(cam.position); };
  return { group: g, update, water, blobs, mist };
}

export function makeSky(th) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { ...U, a: { value: new THREE.Color(th.sky[0]) }, b: { value: new THREE.Color(th.sky[1]) }, cl: { value: new THREE.Color(th.cloud ?? 0xffffff) } },
    vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 a,b,cl,uSun,uFogColor; uniform sampler2D uGrain; uniform float uTime; varying vec3 p;
      void main(){ vec3 d=normalize(p); float t=smoothstep(0.02,0.55,d.y);
        vec3 col = mix(b, a*0.8, t); col = mix(uFogColor, col, smoothstep(0.0,0.16,d.y));
        float s = max(dot(d,uSun),0.0);
        col += vec3(1.0,0.6,0.25)*pow(s,8.0)*0.35 + vec3(1.0,0.85,0.55)*(pow(s,90.0)*0.7 + smoothstep(0.9993,0.9996,s)*14.0);
        vec2 q = d.xz/(d.y+0.12);
        float c = smoothstep(0.52,0.75, texture2D(uGrain, q*vec2(0.07,0.19)+vec2(uTime*0.0015,0.0)).r*0.7 + texture2D(uGrain,q*0.33).r*0.3);
        col = mix(col, ${th.cloud ? 'cl' : 'vec3(1.15,0.72,0.5)'}+pow(s,6.0)*0.8, c*0.55*smoothstep(0.03,0.22,d.y));
        gl_FragColor = vec4(col,1.0); }`,
  }));
  sky.frustumCulled = false; sky.renderOrder = -1; return sky;
}
