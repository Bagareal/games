import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function rnd(seed) { // small deterministic random so the skyline is the same every time
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  if (srgb) tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
}

export function createArena(renderer, opts) {
  const low = !!opts.low;
  const scene = new THREE.Scene();
  const BG = new THREE.Color(0x0a1020);
  scene.background = BG.clone();
  scene.fog = new THREE.FogExp2(0x0a1020, 0.052);

  // soft reflections on the wet floor
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.28;

  // ---- lights
  const hemi = new THREE.HemisphereLight(0x4d63a0, 0x0e1222, 0.85); scene.add(hemi);
  const moon = new THREE.DirectionalLight(0xa9c1ff, 1.5);
  moon.position.set(3, 9, 6); moon.target.position.set(0, 0, 0);
  moon.castShadow = !low;
  moon.shadow.mapSize.set(1024, 1024);
  const sc = moon.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 4; sc.bottom = -3; sc.near = 1; sc.far = 24;
  moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.02;
  scene.add(moon, moon.target);
  const pinkL = new THREE.PointLight(0xff3fa0, 38, 16, 2); pinkL.position.set(-5.5, 3.2, -2.2); scene.add(pinkL);
  const cyanL = new THREE.PointLight(0x2fd8ff, 38, 16, 2); cyanL.position.set(5.5, 3.2, -2.2); scene.add(cyanL);
  const flash = new THREE.DirectionalLight(0xdfe8ff, 0); flash.position.set(-2, 10, 3); scene.add(flash);

  // ---- floor: wet concrete tiles with puddles (smooth = reflective)
  const floorMap = canvasTex(512, 512, (g, w, h) => {
    const r = rnd(7);
    g.fillStyle = '#2a2f3a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const v = 34 + r() * 26; g.fillStyle = `rgb(${v},${v + 3},${v + 10})`; g.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
    g.strokeStyle = 'rgba(8,10,16,.95)'; g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1.5;
    for (let i = 0; i < 7; i++) { g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 50; y += (r() - .5) * 50; g.lineTo(x, y); } g.stroke(); }
  });
  const rough = canvasTex(256, 256, (g, w, h) => {
    const r = rnd(21);
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h, rad = 28 + r() * 50; const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, '#202020'); gr.addColorStop(.7, '#3a3a3a'); gr.addColorStop(1, 'rgba(154,154,154,0)'); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  }, false);
  floorMap.repeat.set(7, 3); rough.repeat.set(3, 1.4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 12),
    new THREE.MeshStandardMaterial({ map: floorMap, roughnessMap: rough, roughness: 1, metalness: 0.15 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = -1; floor.receiveShadow = true; scene.add(floor);

  // fight lane marks
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 0.05), new THREE.MeshBasicMaterial({ color: 0x35e0ff, transparent: true, opacity: 0.18 }));
  lane.rotation.x = -Math.PI / 2; lane.position.set(0, 0.005, 0.7); scene.add(lane);
  const lane2 = lane.clone(); lane2.position.z = -0.9; scene.add(lane2);

  // ---- back wall and props
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1b2030, roughness: 0.85, metalness: 0.1 });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(28, 1.3, 0.5), wallMat); wall.position.set(0, 0.65, -4.2); wall.receiveShadow = true; scene.add(wall);
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x141824, roughness: 0.7, metalness: 0.4 });
  for (let i = -3; i <= 3; i++) { // fence posts and rails
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.6, 0.1), darkMat); p.position.set(i * 4, 2.6, -4.1); scene.add(p);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(28, 0.06, 0.06), darkMat); rail.position.set(0, 3.7, -4.1); scene.add(rail);
  const rail2 = rail.clone(); rail2.position.y = 2.6; scene.add(rail2);
  // vents and pipes
  for (const [x, w, h] of [[-8, 1.6, 1.0], [7, 2.2, 1.4], [-2.5, 1.0, 0.7]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.9), darkMat); b.position.set(x, 1.3 + h / 2, -3.6); b.castShadow = !low; scene.add(b);
  }
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6, 10), darkMat); pipe.rotation.z = Math.PI / 2; pipe.position.set(4.5, 1.15, -3.55); scene.add(pipe);
  // neon
  const neonMat = (c) => new THREE.MeshBasicMaterial({ color: c, fog: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.06, 8, 64), neonMat(0xff3fa0)); ring.position.set(-4.4, 4.4, -9); scene.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.05, 8, 64), neonMat(0x2fd8ff)); ring2.position.set(5.2, 5.6, -9.5); scene.add(ring2);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5, 0.12), neonMat(0x2fd8ff)); bar.position.set(-9.5, 5, -6); scene.add(bar);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4, 0.12), neonMat(0xff3fa0)); bar2.position.set(9.8, 4.5, -6); scene.add(bar2);

  // ---- skyline (merged into one draw call)
  const win = canvasTex(128, 256, (g, w, h) => {
    const r = rnd(5);
    g.fillStyle = '#05070d'; g.fillRect(0, 0, w, h);
    for (let y = 8; y < h - 6; y += 16) for (let x = 8; x < w - 6; x += 16) {
      if (r() < 0.32) { const k = r(); g.fillStyle = k < 0.6 ? '#ffd88a' : k < 0.85 ? '#7fd0ff' : '#ff7fc0'; g.globalAlpha = 0.55 + r() * 0.45; g.fillRect(x, y, 8, 10); g.globalAlpha = 1; }
    }
  });
  const rr = rnd(99), geos = [];
  for (let i = 0; i < 46; i++) {
    const w = 4 + rr() * 6, h = 9 + rr() * 26, d = 4 + rr() * 5;
    const g = new THREE.BoxGeometry(w, h, d);
    const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 4, uv.getY(k) * h / 8);
    g.translate(-38 + i * 1.7 + (rr() - .5) * 3, h / 2 - 1, -15 - rr() * 22);
    geos.push(g);
  }
  const sky = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshBasicMaterial({ map: win, color: 0x9aa6c8 }));
  scene.add(sky);

  // ---- rain: GPU streaks
  const N = low ? 1400 : 3200, H = 10;
  const pos = new Float32Array(N * 2 * 3), end = new Float32Array(N * 2), seed = new Float32Array(N * 2);
  const rn = rnd(3);
  for (let i = 0; i < N; i++) {
    const x = (rn() - .5) * 26, y = rn() * H, z = -6 + rn() * 13, s = rn();
    for (let k = 0; k < 2; k++) { const j = i * 2 + k; pos.set([x, y, z], j * 3); end[j] = k; seed[j] = s; }
  }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rg.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  rg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const rainU = { uTime: { value: 0 } };
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({
    uniforms: rainU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime; attribute float aEnd; attribute float aSeed; varying float vA;
      void main(){ float sp = 11.0 + aSeed*5.0; float y = mod(position.y - uTime*sp, ${H.toFixed(1)});
      vec3 p = vec3(position.x - y*0.06, y, position.z); p.y += aEnd*0.55; p.x -= aEnd*0.05;
      vA = (1.0 - aEnd*0.8) * (0.25 + aSeed*0.35);
      gl_Position = projectionMatrix * viewMatrix * vec4(p,1.0); }`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(0.62,0.76,1.0,vA); }`,
  }));
  rain.frustumCulled = false; scene.add(rain);

  // ---- splashes on the floor
  const M = low ? 140 : 360;
  const sp = new Float32Array(M * 3), ss = new Float32Array(M);
  for (let i = 0; i < M; i++) { sp.set([(rn() - .5) * 18, 0.02, -3 + rn() * 5.5], i * 3); ss[i] = rn(); }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sg.setAttribute('aSeed', new THREE.BufferAttribute(ss, 1));
  const splash = new THREE.Points(sg, new THREE.ShaderMaterial({
    uniforms: { uTime: rainU.uTime, uScale: { value: 400 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime; uniform float uScale; attribute float aSeed; varying float vP;
      void main(){ float ph = fract(uTime*(1.4+aSeed*1.6) + aSeed*9.0); vP = ph; vec4 mv = modelViewMatrix*vec4(position,1.0);
      gl_PointSize = (0.08 + ph*0.5) * uScale / -mv.z; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying float vP; void main(){ vec2 c = gl_PointCoord-0.5; float d = length(c)*2.0; float ring = smoothstep(0.78,0.95,d)*(1.0-smoothstep(0.95,1.0,d));
      float a = ring*(1.0-vP)*0.5; if(a<0.01) discard; gl_FragColor = vec4(0.7,0.82,1.0,a); }`,
  }));
  splash.frustumCulled = false; scene.add(splash);

  // ---- lightning
  let nextFlash = 5 + Math.random() * 5, flashT = -1, thunderCb = null, thunderAt = -1, clock = 0;
  const flashSeq = [[0, 1], [0.07, 0.15], [0.13, 0.9], [0.4, 0]];

  function update(dt, camera) {
    clock += dt;
    rainU.uTime.value = clock;
    splash.material.uniforms.uScale.value = renderer.domElement.height * 0.5;
    ring.rotation.z += dt * 0.1;
    nextFlash -= dt;
    if (nextFlash <= 0 && flashT < 0) { flashT = 0; nextFlash = 9 + Math.random() * 12; thunderAt = clock + 0.5 + Math.random() * 1.5; }
    if (flashT >= 0) {
      flashT += dt;
      let v = 0;
      for (let i = 0; i < flashSeq.length - 1; i++) {
        const [t0, v0] = flashSeq[i], [t1, v1] = flashSeq[i + 1];
        if (flashT >= t0 && flashT < t1) v = v0 + (v1 - v0) * (flashT - t0) / (t1 - t0);
      }
      if (flashT > 0.4) { flashT = -1; v = 0; }
      flash.intensity = v * 3.2; hemi.intensity = 0.85 + v * 1.4;
      scene.background.copy(BG).lerp(new THREE.Color(0x4a5a88), v * 0.7);
      scene.fog.color.copy(scene.background);
    }
    if (thunderAt > 0 && clock >= thunderAt) { thunderAt = -1; if (thunderCb) thunderCb(); }
    // neon flicker
    pinkL.intensity = 38 * (0.92 + 0.08 * Math.sin(clock * 9) * Math.sin(clock * 3.3));
  }

  return { scene, update, onThunder(cb) { thunderCb = cb; }, moon, dispose() { pm.dispose(); } };
}
