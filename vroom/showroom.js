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
  let car = null, yaw = 2.4, idle = 0;
  return {
    scene, camera,
    set(look) { if (car) disposeCar(car); car = makeCarMesh(look); car.contact.position.y = 0.01; car.root.rotation.y = yaw; scene.add(car.root); },
    drag(dx) { yaw += dx * 0.012; idle = 2; },
    // l'auto va a sinistra, il pannello occupa la destra
    size(w, h) { camera.aspect = w / h; camera.setViewOffset(w, h, w * 0.235, 0, w, h); camera.updateProjectionMatrix(); },
    render(post, dt) {
      if (idle > 0) idle -= dt; else yaw += dt * 0.45;
      if (car) car.root.rotation.y = yaw;
      const wall = U.uWall.value; U.uWall.value = 0;       // niente ombre del canyon sull'auto in garage
      post.render(scene, camera); U.uWall.value = wall;
    },
  };
}
