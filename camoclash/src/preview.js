import * as THREE from 'three';
import { buildLevel, THEME_LIST } from './levels.js';
THREE.ColorManagement.enabled = false;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setSize(960, 540, false);
window.__shot = (theme, seed, rx, rz, yaw, pitch) => {
  const lvl = buildLevel(theme, seed);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(lvl.light.bg);
  scene.fog = new THREE.Fog(lvl.light.fog, 8, lvl.light.fogFar);
  scene.add(lvl.group);
  const cam = new THREE.PerspectiveCamera(72, 960 / 540, 0.05, 150);
  cam.rotation.order = 'YXZ';
  cam.position.set(rx, 1.6, rz); cam.rotation.set(pitch, yaw, 0);
  renderer.render(scene, cam);
  return { solids: lvl.solids.length, colliders: lvl.colliders.length, spawns: lvl.spawns.length };
};
