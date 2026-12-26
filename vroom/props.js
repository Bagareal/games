// La grafica degli ostacoli di things.js: una mesh per ciascuno, creata quando compare
import * as THREE from 'three';
import { patch } from './gfx.js';
import { makeCarMesh } from './cars.js';
import { disposeCar } from './showroom.js';

const BODIES = ['coupe', 'lince', 'toro', 'muscle', 'falco', 'buggy'], PAINT = [0x2f6fb0, 0xd8d4cc, 0x3b8f5c, 0xb5533a, 0x8b8f9c, 0xd9a92c];

export function makeProps(scene) {
  const live = new Map();
  const mat = (color, o = {}) => patch(new THREE.MeshLambertMaterial({ color, ...o }), { rim: 0.25 });
  let M;
  const mats = () => M ||= {
    mud: new THREE.MeshLambertMaterial({ color: 0x3b2413, transparent: true, opacity: 0.94, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5 }),
    wood: mat(0x6b4326), end: mat(0xc99a62), rock: mat(0x4a3a38, { flatShading: true }),
    fire: mat(0x2a120c, { emissive: 0xff5a12, emissiveIntensity: 0.55, flatShading: true }),
    red: mat(0xd8321e), white: mat(0xf2ecdf),
    warn: new THREE.MeshBasicMaterial({ color: 0xff2a10, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 }),
  };
  function build(o, half) {
    const g = new THREE.Group(), m = mats(), add = (geo, material, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, material); q.position.set(x, y, z); q.castShadow = !material.transparent; g.add(q); return q; };
    const u = { g };
    if (o.t === 'mud') {
      const geo = new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), p = geo.attributes.position;
      for (let i = 1; i < p.count; i++) { const k = 0.82 + ((i * 7) % 5) * 0.07; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
      add(geo, m.mud, 0, 0.07).scale.set(o.hw, 1, o.hl);
    } else if (o.t === 'log') {
      add(new THREE.CylinderGeometry(0.55, 0.62, o.hw * 2, 10).rotateZ(Math.PI / 2), m.wood, 0, 0.55);
      for (const x of [-1, 1]) add(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 10).rotateZ(Math.PI / 2), m.end, x * (o.hw + 0.02), 0.55);
      add(new THREE.CylinderGeometry(0.12, 0.18, 0.9, 6), m.wood, o.hw * 0.4, 1.2).rotation.z = -0.4;
    } else if (o.t === 'rock') {
      u.body = add(new THREE.IcosahedronGeometry(o.hw, 0), o.fire ? m.fire : m.rock, 0, o.hw * 0.7);
      u.body.rotation.set(o.s % 3, o.s % 5, 0);
      if (o.drop) u.warn = add(new THREE.RingGeometry(o.hw * 0.8, o.hw * 1.35, 24).rotateX(-Math.PI / 2), m.warn, 0, 0.09);
    } else if (o.t === 'car') {
      const car = makeCarMesh({ body: BODIES[o.look % BODIES.length], color: PAINT[(o.look * 5) % PAINT.length], decal: 'none', spoiler: 'none' });
      g.add(car.root); u.car = car;
    } else if (o.t === 'block') {
      // transenne a strisce su tutta la larghezza e un'auto della polizia di traverso
      for (let x = -o.hw + 0.45; x <= o.hw - 0.4; x += 0.9) add(new THREE.BoxGeometry(0.9, 0.42, 0.18), Math.round((x + o.hw) / 0.9) % 2 ? m.white : m.red, x, 0.8, -0.9);
      for (const x of [-o.hw + 0.5, 0, o.hw - 0.5]) add(new THREE.BoxGeometry(0.14, 0.8, 0.5), m.white, x, 0.4, -0.9);
      const car = makeCarMesh({ body: 'sirena', color: 0x1c3f8f, decal: 'none', spoiler: 'none' }); car.root.rotation.y = Math.PI / 2; car.root.position.z = 0.6; g.add(car.root); u.car = car;
    }
    scene.add(g); live.set(o, u); return u;
  }
  function drop(u) {
    if (u.car) disposeCar(u.car);
    u.g.traverse(q => q.geometry?.dispose()); u.g.removeFromParent();
  }
  return {
    clear() { for (const u of live.values()) drop(u); live.clear(); },
    sync(R, dt) {
      const T = R.track, P = R.player;
      for (const o of R.things) {
        const near = !o.wait && o.s - P.s < 260 && o.s - P.s > -40 && o.s < T.length - 4;
        let u = live.get(o);
        if (!near) { if (u) { drop(u); live.delete(o); } continue; }
        u ||= build(o, T.half);
        const p = o.br ? { ...T.branches[o.br - 1].at(o.s, o.d), y: T.yAt(o.s) } : T.point(o.s, o.d);   // i massi della scorciatoia stanno sul ramo
        u.g.position.set(p.x, p.y + T.rampAt(o.s), p.z); u.g.rotation.order = 'YXZ'; u.g.rotation.set(-Math.atan(T.slopeAt(o.s)), p.h, 0);
        if (o.t === 'car') for (const w of u.car.wheels) w.rotation.x += o.v * dt / u.car.wheelRadius;
        if (o.t === 'rock') {
          const f = Math.min(1, o.drop / 1.2);
          u.body.position.y = o.hw * 0.7 + f * f * 24; u.body.rotation.x += o.drop ? dt * 5 : 0;
          if (u.warn) { u.warn.visible = o.drop > 0; u.warn.material.opacity = 0.35 + 0.45 * (1 - f); }
        }
      }
    },
  };
}
