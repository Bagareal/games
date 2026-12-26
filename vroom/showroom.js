// La scena del garage: l'auto che gira su una pedana. Trascinando si ruota.
import * as THREE from 'three';
import { U } from './gfx.js';
import { makeCarMesh } from './cars.js';

export function disposeCar(m) { m.root.traverse(o => o.geometry?.dispose()); m.root.removeFromParent(); }

export function makeShowroom() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x140906);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.3, 60); camera.layers.enable(1);
  camera.position.set(0, 3.1, 10.5); camera.lookAt(0, 0.55, 0);
  scene.add(new THREE.HemisphereLight(0xa9bcff, 0x5a2a18, 1.6));
  const key = new THREE.DirectionalLight(0xffc48a, 3.2); key.position.set(-4, 6, 5); scene.add(key);
  const back = new THREE.DirectionalLight(0x7fa8ff, 1.6); back.position.set(5, 3, -6); scene.add(back);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.5, 0.3, 48), new THREE.MeshStandardMaterial({ color: 0x3a241c, roughness: 0.55, metalness: 0.3 })); stand.position.y = -0.16; scene.add(stand);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.035, 6, 64).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.3, 0.3) })); scene.add(ring);
  // due pedane piccole e spente per le auto in fondo
  const dim = new THREE.MeshBasicMaterial({ color: 0x6a3a14 });
  const sides = [-1, 1].map(u => { const g = new THREE.Group(), base = new THREE.Mesh(stand.geometry, stand.material), edge = new THREE.Mesh(ring.geometry, dim);
    base.position.y = -0.16; g.add(base, edge); g.position.set(u * 7.6, -0.7, -7); g.scale.setScalar(0.85); scene.add(g); return g; });
  // tre posti: l'auto scelta davanti, la precedente e la successiva lontane ai lati
  let cars = [], slide = 0, yaw = 2.4, idle = 0, W = 1, H = 1, side = false;
  const place = () => { for (const s of sides) s.visible = !side; cars.forEach((m, i) => {
    const u = i - 1 + slide, a = Math.abs(u);
    m.root.position.set(u * 7.6, -0.7 * Math.min(1, a), -7 * Math.min(1, a));
    m.root.rotation.y = a < 0.5 ? yaw : 2.4;
    m.root.visible = side ? i === 1 : a < 1.6;
  }); };
  const frame = () => { camera.aspect = W / H; camera.setViewOffset(W, H, side ? W * 0.235 : 0, side ? 0 : H * 0.13, W, H); camera.updateProjectionMatrix(); };
  return {
    scene, camera,
    // looks: [precedente, scelta, successiva]; dir: da che parte si sta girando
    set(looks, dir = 0) {
      cars.forEach(disposeCar);
      cars = looks.map(l => { const m = makeCarMesh(l); m.contact.position.y = 0.01; scene.add(m.root); return m; });
      slide = dir; place();
    },
    // col pannello dei colori aperto l'auto va a sinistra e resta sola
    aside(v) { side = v; frame(); place(); },
    drag(dx) { yaw += dx * 0.012; idle = 2; },
    size(w, h) { W = w; H = h; frame(); },
    render(post, dt) {
      if (idle > 0) idle -= dt; else yaw += dt * 0.45;
      slide *= Math.exp(-dt * 9); place();
      const wall = U.uWall.value; U.uWall.value = 0;       // niente ombre del canyon sull'auto in garage
      post.render(scene, camera); U.uWall.value = wall;
    },
  };
}
