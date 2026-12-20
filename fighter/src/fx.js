import * as THREE from 'three';

function radial(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function crescentTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.translate(60, 128);
  for (let i = 0; i < 3; i++) {
    g.beginPath(); g.arc(0, 0, 112 - i * 6, -1.0, 1.0);
    g.arc(-34 + i * 8, 0, 100 - i * 6, 0.92, -0.92, true); g.closePath();
    g.fillStyle = i === 0 ? 'rgba(120,200,255,.55)' : i === 1 ? 'rgba(200,235,255,.8)' : 'rgba(255,255,255,1)';
    g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function streakTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.7, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,1)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(0, 32); g.lineTo(256, 6); g.lineTo(256, 58); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class FX {
  constructor(scene, low) {
    this.scene = scene;
    this.glowTex = radial([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.75)'], [0.6, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]);
    this.crescent = crescentTex();
    this.streak = streakTex();
    this.sprites = [];     // flashes
    this.rings = [];       // floor shockwaves
    // particle system (CPU updated)
    this.max = low ? 220 : 500; this.cursor = 0;
    this.pp = new Float32Array(this.max * 3); this.pv = new Float32Array(this.max * 3);
    this.pc = new Float32Array(this.max * 3); this.pl = new Float32Array(this.max); this.pl0 = new Float32Array(this.max);
    this.ps = new Float32Array(this.max); this.pa = new Float32Array(this.max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pp, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.pc, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.ps, 1));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.pa, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 400 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
      vertexShader: `attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = color; vA = aAlpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = aSize*uScale/-mv.z; gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord-0.5)*2.0; float a = (1.0-d); if(a<=0.0) discard; gl_FragColor = vec4(vC, a*a*vA); }`,
    }));
    this.points.frustumCulled = false; scene.add(this.points);
    this.tmp = new THREE.Color();
  }

  flash(x, y, z, color, size, life = 0.2) {
    const m = new THREE.SpriteMaterial({ map: this.glowTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const s = new THREE.Sprite(m); s.position.set(x, y, z); s.scale.setScalar(size * 0.3);
    this.scene.add(s); this.sprites.push({ s, t: 0, life, size });
  }

  ring(x, z, color, size, life = 0.5) {
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const r = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 40), m);
    r.rotation.x = -Math.PI / 2; r.position.set(x, 0.03, z); r.scale.setScalar(0.1);
    this.scene.add(r); this.rings.push({ r, t: 0, life, size });
  }

  burst(x, y, z, color, n, speed, life, size, dirX = 0) {
    this.tmp.set(color);
    for (let i = 0; i < n; i++) {
      const k = this.cursor; this.cursor = (this.cursor + 1) % this.max;
      const a = Math.random() * Math.PI * 2, e = (Math.random() - 0.3) * 1.4, sp = speed * (0.35 + Math.random() * 0.65);
      this.pp[k * 3] = x; this.pp[k * 3 + 1] = y; this.pp[k * 3 + 2] = z;
      this.pv[k * 3] = Math.cos(a) * sp * 0.6 + dirX * sp * 0.6; this.pv[k * 3 + 1] = Math.sin(e) * sp; this.pv[k * 3 + 2] = Math.sin(a) * sp * 0.6;
      this.pc[k * 3] = this.tmp.r; this.pc[k * 3 + 1] = this.tmp.g; this.pc[k * 3 + 2] = this.tmp.b;
      this.pl[k] = this.pl0[k] = life * (0.6 + Math.random() * 0.6); this.ps[k] = size * (0.6 + Math.random() * 0.8); this.pa[k] = 1;
    }
  }

  hit(x, y, z, color, power, dirX = 0) {
    this.flash(x, y, z, 0xffffff, 1.6 + power * 1.6, 0.12);
    this.flash(x, y, z, color, 2.4 + power * 2.2, 0.22);
    this.burst(x, y, z, 0xffffff, 12 + Math.floor(power * 14), 5 + power * 5, 0.32, 0.06, dirX * 0.8);
    this.burst(x, y, z, color, 14 + Math.floor(power * 18), 3 + power * 4, 0.6, 0.1, dirX * 0.5);
    this.ring(x, 0, color, 1.2 + power, 0.3);
  }

  // ---- builders for things the game moves around by itself
  orb(color, size) {
    const g = new THREE.Group();
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    core.scale.setScalar(size * 0.7);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    halo.scale.setScalar(size * 2.2);
    const light = new THREE.PointLight(color, 14, 5, 2);
    g.add(halo, core, light); this.scene.add(g); return g;
  }

  crescentWave(color, w, h, dir) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.crescent, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    s.scale.set(w * dir, h, 1);
    const g = new THREE.Group(); g.add(s);
    const light = new THREE.PointLight(color, 10, 4.5, 2); g.add(light);
    this.scene.add(g); return g;
  }

  groundWave(color, len, dir) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.55), new THREE.MeshBasicMaterial({ map: this.streak, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.scale.x = dir;
    const g = new THREE.Group(); g.add(m);
    const light = new THREE.PointLight(color, 10, 4, 2); light.position.y = 0.4; g.add(light);
    this.scene.add(g); return g;
  }

  pillar(color, h, r) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.7, r, h, 20, 1, true), new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(color) }, uA: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uA; varying vec2 vUv; void main(){ float a = (1.0-vUv.y*0.85)*(0.55+0.45*sin(vUv.x*40.0)) ; gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.45), a*uA); }`,
    }));
    m.position.y = h / 2;
    const g = new THREE.Group(); g.add(m);
    const light = new THREE.PointLight(color, 40, 7, 2); light.position.y = 1.2; g.add(light);
    g.userData.mat = m.material; this.scene.add(g); return g;
  }

  remove(obj) {
    this.scene.remove(obj);
    obj.traverse((o) => { if (o.material) { if (o.material.map === undefined || true) o.material.dispose && o.material.dispose(); } if (o.geometry) o.geometry.dispose(); });
  }

  update(dt, pixelHeight) {
    this.points.material.uniforms.uScale.value = pixelHeight * 0.5;
    for (let i = this.sprites.length - 1; i >= 0; i--) {
      const f = this.sprites[i]; f.t += dt; const k = f.t / f.life;
      if (k >= 1) { this.scene.remove(f.s); f.s.material.dispose(); this.sprites.splice(i, 1); continue; }
      f.s.scale.setScalar(f.size * (0.3 + k * 1.1)); f.s.material.opacity = 1 - k;
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const f = this.rings[i]; f.t += dt; const k = f.t / f.life;
      if (k >= 1) { this.scene.remove(f.r); f.r.geometry.dispose(); f.r.material.dispose(); this.rings.splice(i, 1); continue; }
      f.r.scale.setScalar(f.size * (0.1 + k * 0.9)); f.r.material.opacity = (1 - k) * 0.8;
    }
    for (let k = 0; k < this.max; k++) {
      if (this.pl[k] <= 0) { this.pa[k] = 0; continue; }
      this.pl[k] -= dt; const l = this.pl[k] / this.pl0[k];
      this.pv[k * 3 + 1] -= 5 * dt;
      this.pp[k * 3] += this.pv[k * 3] * dt; this.pp[k * 3 + 1] += this.pv[k * 3 + 1] * dt; this.pp[k * 3 + 2] += this.pv[k * 3 + 2] * dt;
      this.pa[k] = Math.max(0, l);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
    g.attributes.aSize.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true;
  }
}
