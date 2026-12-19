import * as THREE from 'three';

export const ATLAS = 1024, TILE = 256, PADT = 2, INNER = 252, S_AV = 0.9;

const PI = Math.PI;
// stickman: head, torso, 2 arms, 2 legs (one piece each, no elbows / knees)
const DEFS = [
  // name, kind, size params, C (circumference), L (length along v)
  ['head', 'sph', [0.075], 2 * PI * 0.075, PI * 0.075],
  ['torso', 'cap', [0.06, 0.22], 2 * PI * 0.06, 0.34],
  ['aL', 'cap', [0.03, 0.24], 2 * PI * 0.03, 0.3],
  ['aR', 'cap', [0.03, 0.24], 2 * PI * 0.03, 0.3],
  ['lL', 'cap', [0.042, 0.34], 2 * PI * 0.042, 0.424],
  ['lR', 'cap', [0.042, 0.34], 2 * PI * 0.042, 0.424],
];
const PROXY = {
  head: ['sph', [0.14]], torso: ['cap', [0.15, 0.2]], aL: ['cap', [0.09, 0.2]], aR: ['cap', [0.09, 0.2]],
  lL: ['cap', [0.1, 0.3]], lR: ['cap', [0.1, 0.3]],
};

export const POSES = {
  stand: { n: 'Dritto', shR: [0, 0.12], shL: [0, -0.12], hpR: [0, 0.04], hpL: [0, -0.04], pitch: 0 },
  tee: { n: 'Braccia aperte', shR: [0, 1.5], shL: [0, -1.5], hpR: [0, 0.1], hpL: [0, -0.1], pitch: 0 },
  up: { n: 'Braccia su', shR: [0, 2.9], shL: [0, -2.9], hpR: [0, 0.03], hpL: [0, -0.03], pitch: 0 },
  star: { n: 'Stella', shR: [0, 2.3], shL: [0, -2.3], hpR: [0, 0.55], hpL: [0, -0.55], pitch: 0 },
  wave: { n: 'Saluto', shR: [0, 2.9], shL: [0, -0.12], hpR: [0, 0.04], hpL: [0, -0.04], pitch: 0 },
  bow: { n: 'Inchino', shR: [1.2, 0.1], shL: [1.2, -0.1], hpR: [1.25, 0.04], hpL: [1.25, -0.04], pitch: -1.25 },
  ball: { n: 'Pallina', shR: [1.8, 0.1], shL: [1.8, -0.1], hpR: [2.3, 0.08], hpL: [2.3, -0.08], pitch: -1.0 },
  sit: { n: 'Seduto', shR: [0.4, 0.2], shL: [0.4, -0.2], hpR: [1.55, 0.1], hpL: [1.55, -0.1], pitch: 0 },
  lie: { n: 'Disteso', shR: [0, 0.15], shL: [0, -0.15], hpR: [0, 0.04], hpL: [0, -0.04], pitch: PI / 2 },
  prone: { n: 'A pancia', shR: [0, 0.15], shL: [0, -0.15], hpR: [0, 0.04], hpL: [0, -0.04], pitch: -PI / 2 },
};
export const POSE_KEYS = Object.keys(POSES);

function geo(kind, p) {
  if (kind === 'sph') return new THREE.SphereGeometry(p[0], 18, 14);
  return new THREE.CapsuleGeometry(p[0], p[1], 5, 14);
}
function remapUV(g, col, row) {
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i), v = uv.getY(i);
    uv.setXY(i, (col * TILE + PADT + u * INNER) / ATLAS, 1 - (row * TILE + PADT + (1 - v) * INNER) / ATLAS);
  }
}
const invisible = new THREE.MeshBasicMaterial({ visible: false });
const _v = new THREE.Vector3();

export function makeAvatar(baseColor = '#f4f4f4') {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = ATLAS;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseColor; ctx.fillRect(0, 0, ATLAS, ATLAS);
  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.anisotropy = 1;
  const mat = new THREE.MeshBasicMaterial({ map: tex });

  const root = new THREE.Group();
  const rig = new THREE.Group(); rig.scale.setScalar(S_AV); root.add(rig);
  const body = new THREE.Group(); body.position.set(0, 0.5, 0); rig.add(body);

  const parts = {}, meshes = [], proxies = [];
  DEFS.forEach(([name, kind, p, C, L], i) => {
    const g = geo(kind, p); remapUV(g, i % 4, Math.floor(i / 4));
    const m = new THREE.Mesh(g, mat);
    m.userData = { part: name, C, L };
    const pr = PROXY[name];
    const px = new THREE.Mesh(pr[0] === 'sph' ? new THREE.SphereGeometry(pr[1][0], 8, 6) : new THREE.CapsuleGeometry(pr[1][0], pr[1][1], 3, 8), invisible);
    px.userData = { proxyOf: name };
    m.add(px);
    parts[name] = m; meshes.push(m); proxies.push(px);
  });
  const grp = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const put = (parent, name, x, y, z) => { parts[name].position.set(x, y, z); parent.add(parts[name]); };

  put(body, 'torso', 0, 0.17, 0);
  const neck = grp(body, 0, 0.33, 0); put(neck, 'head', 0, 0.07, 0);
  const shL = grp(body, -0.085, 0.29, 0), shR = grp(body, 0.085, 0.29, 0);
  put(shL, 'aL', 0, -0.15, 0); put(shR, 'aR', 0, -0.15, 0);
  const hpL = grp(body, -0.045, 0, 0), hpR = grp(body, 0.045, 0, 0);
  put(hpL, 'lL', 0, -0.212, 0); put(hpR, 'lR', 0, -0.212, 0);

  const av = { root, rig, body, joints: { shL, shR, hpL, hpR, neck }, parts, meshes, proxies, canvas, ctx, tex, mat, halo: [], label: null, pose: 'stand', yaw: undefined, baseY: 0, animating: false, eyes: [] };
  applyPose(av, 'stand');
  tex.needsUpdate = true;
  return av;
}

// kept for compatibility: stickmen have no eyes
export function paintEyes(av) { av.tex.needsUpdate = true; }

export function applyPose(av, key) {
  const p = POSES[key]; if (!p) return;
  av.pose = key; av.animating = false;
  const j = av.joints;
  j.shR.rotation.set(p.shR[0], 0, p.shR[1]); j.shL.rotation.set(p.shL[0], 0, p.shL[1]);
  j.hpR.rotation.set(p.hpR[0], 0, p.hpR[1]); j.hpL.rotation.set(p.hpL[0], 0, p.hpL[1]);
  j.neck.rotation.set(0, 0, 0);
  av.body.rotation.set(p.pitch, 0, 0);
  if (av.gun) av.gun.visible = false;
  // put the lowest vertex exactly on the floor
  av.rig.position.y = 0;
  av.root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(av.root.matrixWorld).invert();
  let minY = Infinity;
  for (const m of av.meshes) {
    const pos = m.geometry.attributes.position, mw = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
    for (let i = 0; i < pos.count; i += 2) { _v.fromBufferAttribute(pos, i).applyMatrix4(mw); if (_v.y < minY) minY = _v.y; }
  }
  av.rig.position.y = -minY;
  av.baseY = -minY;
  av.root.updateMatrixWorld(true);
}

/* ---------- running: deliberately weird ---------- */
// amt 0..1 how fast it moves, t seconds, kind 'hider' | 'hunter' | 'climb'
export function animateAvatar(av, t, amt, kind, aimPitch = 0) {
  const j = av.joints;
  if (kind === 'hunter') setHunterArms(av, aimPitch);
  av.animating = true;
  const ph = t * (7 + amt * 5);
  const s = Math.sin(ph), c = Math.cos(ph);
  if (kind === 'climb') {
    const q = t * 9;
    j.shR.rotation.set(2.9 + Math.sin(q) * 0.35, 0, 0.35); j.shL.rotation.set(2.9 - Math.sin(q) * 0.35, 0, -0.35);
    j.hpR.rotation.set(Math.sin(q + 1.6) * 0.8, 0, 0.2); j.hpL.rotation.set(-Math.sin(q + 1.6) * 0.8, 0, -0.2);
    av.body.rotation.set(0.15, 0, Math.sin(q) * 0.12);
    j.neck.rotation.set(0.3, 0, 0);
    av.rig.position.y = av.baseY;
    return;
  }
  const k = Math.min(1, amt * 1.4);
  // legs: huge uneven strides with splay
  j.hpR.rotation.set(s * 1.25 * k, 0, 0.12 + (0.28 + 0.25 * Math.max(0, c)) * k);
  j.hpL.rotation.set(-s * 1.25 * k, 0, -0.12 - (0.28 + 0.25 * Math.max(0, -c)) * k);
  if (kind === 'hider') {
    // arms flail like windmills, out of phase with each other
    j.shR.rotation.set(Math.sin(ph * 0.9 + 2) * 2.6 * k, 0, 0.5 + 0.9 * k + Math.sin(ph * 0.5) * 0.5 * k);
    j.shL.rotation.set(Math.sin(ph * 1.1) * 2.6 * k, 0, -0.5 - 0.9 * k - Math.cos(ph * 0.5) * 0.5 * k);
  }
  // wobbly lean, head rolling, big hops
  av.body.rotation.set(-0.4 * k, Math.sin(ph * 0.5) * 0.35 * k, s * 0.28 * k);
  j.neck.rotation.set(Math.sin(ph * 2) * 0.2 * k, 0, Math.sin(ph * 0.5 + 1) * 0.5 * k);
  av.rig.position.y = av.baseY + (Math.abs(s) * 0.13 + 0.04 * Math.sin(ph * 2)) * k;
}

/* ---------- hunter's rifle ---------- */
export function addRifle(av) {
  const pivot = new THREE.Group(); pivot.position.set(0, 0.29, 0); av.body.add(pivot);
  const dark = new THREE.MeshBasicMaterial({ color: 0x23262e }), mid = new THREE.MeshBasicMaterial({ color: 0x4a505e }), wood = new THREE.MeshBasicMaterial({ color: 0x8a5a2b }), hot = new THREE.MeshBasicMaterial({ color: 0xffb02e });
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); pivot.add(b); return b; };
  box(0.034, 0.045, 0.46, dark, 0, -0.09, -0.3);        // barrel + receiver
  box(0.05, 0.06, 0.18, mid, 0, -0.09, -0.12);          // body
  box(0.04, 0.085, 0.14, wood, 0, -0.105, 0.03);        // stock
  box(0.03, 0.09, 0.04, dark, 0, -0.16, -0.14);         // magazine
  box(0.014, 0.03, 0.014, hot, 0, -0.055, -0.5);        // front sight
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, -0.09, -0.54); pivot.add(muzzle);
  av.gun = pivot; av.muzzle = muzzle; pivot.visible = true;
  return av;
}
export function setHunterArms(av, pitch) {
  const j = av.joints;
  j.shR.rotation.set(1.45 + pitch * 0.9, 0, -0.28); j.shL.rotation.set(1.45 + pitch * 0.9, 0, 0.28);
  if (av.gun) { av.gun.visible = true; av.gun.rotation.set(pitch * 0.9, 0, 0); }
}
export function makeHunterAvatar(colorHex) {
  const av = makeAvatar(colorHex);
  const ctx = av.ctx;
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  for (let i = 0; i < 16; i++) ctx.fillRect(0, i * 64, ATLAS, 10);
  av.tex.needsUpdate = true;
  addRifle(av);
  setHunterArms(av, 0);
  return av;
}

export function addHalo(av, color) {
  if (av.halo.length) { av.halo.forEach((h) => { h.visible = true; h.material.color.setHex(color); }); return; }
  const mat = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide, fog: false });
  for (const m of av.meshes) {
    const h = new THREE.Mesh(m.geometry, mat); h.scale.setScalar(1.45); m.add(h); av.halo.push(h);
  }
  av.haloMat = mat;
  av.halo.forEach((h) => { h.material = mat; });
}
export function hideHalo(av) { av.halo.forEach((h) => { h.visible = false; }); }
export function setHaloColor(av, color) { if (av.haloMat) av.haloMat.color.setHex(color); }
