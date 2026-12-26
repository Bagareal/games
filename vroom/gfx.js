// Texture generate dal codice, uniform condivisi e la "toppa" che aggiunge gli effetti ai materiali di three.
import * as THREE from 'three';
import { mulberry } from './rand.js';

export const SUN = new THREE.Vector3(-0.4, 0.3, 0.84).normalize();   // davanti a chi corre: il traguardo è in controluce
export const U = {
  uTime: { value: 0 }, uSun: { value: SUN },
  uSand: { value: 1 }, uNormal: { value: 1 }, uAO: { value: 1 }, uCaustic: { value: 1 }, uRim: { value: 1 }, uFog: { value: 1 }, uFire: { value: 1 }, uSSS: { value: 1 },
  uFogColor: { value: new THREE.Color(0xe6ae80) }, uFogWarm: { value: new THREE.Color(0xffd9a0) },
  uGrain: { value: null }, uRockN: { value: null },
  uShade: { value: null }, uShadeRect: { value: new THREE.Vector4() }, uWall: { value: 1 }, uShadowOn: { value: 1 }, uBaseY: { value: 0 },
};

export { mulberry };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y, px = 1e9) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = n => ((n % px) + px) % px;
  const a = hash(w(i), w(j)), b = hash(w(i + 1), w(j)), c = hash(w(i), w(j + 1)), d = hash(w(i + 1), w(j + 1));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function tex(n, fill) {
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d.set(fill(x, y), (y * n + x) * 4);
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export function makeTextures() {
  const N = 256;
  // grana della sabbia: rumore procedurale (chiazze, increspature, granelli)
  U.uGrain.value = tex(N, (x, y) => {
    const u = x / N, v = y / N;
    const blot = noise(u * 8, v * 8, 8) * 0.6 + noise(u * 32, v * 32, 32) * 0.4;
    const rip = 0.5 + 0.5 * Math.sin((v * 22 + noise(u * 6, v * 6, 6) * 2.6) * Math.PI * 2);
    const g = hash(x, y);
    return [Math.round(128 + (blot - 0.5) * 120), Math.round(rip * 255), Math.round(g * 255), 255];
  });
  // rocce: una mappa di altezze (crepe e strati) trasformata in normal map
  const H = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, warp = noise(u * 4, v * 4, 4) * 1.4;
    const crack = Math.abs(noise(u * 9 + warp, v * 5 + warp, 1e9) - 0.5) * 2;
    H[y * N + x] = noise(u * 6, v * 6, 6) * 0.5 + noise(u * 16, v * 16, 16) * 0.25 + noise(u * 48, v * 48, 48) * 0.1 + Math.min(1, crack * 4) * 0.35 + Math.abs(Math.sin((v * 9 + warp * 0.3) * Math.PI)) * 0.25;
  }
  U.uRockN.value = tex(N, (x, y) => {
    const h = (a, b) => H[((b + N) % N) * N + (a + N) % N];
    const dx = (h(x + 1, y) - h(x - 1, y)) * 5, dy = (h(x, y + 1) - h(x, y - 1)) * 5, l = Math.hypot(dx, dy, 1);
    return [Math.round((-dx / l * 0.5 + 0.5) * 255), Math.round((-dy / l * 0.5 + 0.5) * 255), Math.round((1 / l * 0.5 + 0.5) * 255), 255];
  });
}

const VERT_HEAD = 'varying vec3 vW; varying vec3 vWN;\n';
const VERT_BODY = `
  { vec4 wp = vec4(transformed, 1.0); vec3 wn = objectNormal;
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
    #endif
    vW = (modelMatrix * wp).xyz; vWN = normalize(mat3(modelMatrix) * wn); }`;
const FRAG_HEAD = `varying vec3 vW; varying vec3 vWN;
uniform float uTime,uSand,uNormal,uAO,uCaustic,uRim,uFog; uniform vec3 uSun,uFogColor,uFogWarm; uniform sampler2D uGrain,uRockN,uShade; uniform vec4 uShadeRect; uniform float uWall,uShadowOn;
`;
// nebbia: distanza, più densa in basso e dorata verso il sole (simulazione di quella volumetrica)
export const FOG_GLSL = `
uniform float uBaseY;
vec3 applyFog(vec3 col, vec3 w){
  vec3 r = w - cameraPosition; float d = length(r);
  float f = smoothstep(120.0, 390.0, d);
  float low = exp(-max(w.y - uBaseY, 0.0) * 0.11);
  float v = (1.0 - exp(-max(d - 18.0, 0.0) * 0.0048 * low)) * uFog;
  float s = pow(max(dot(r / max(d, 0.001), uSun), 0.0), 5.0);
  vec3 fc = mix(uFogColor, uFogWarm * 1.1, s * uFog);
  return mix(col, fc, clamp(max(f, v * 0.85) , 0.0, 1.0));
}`;

export function patch(mat, { terrain = false, road = false, rock = false, rim = 0, ao = false, snow = false, world = '' } = {}) {
  mat.fog = false;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = VERT_HEAD + (ao ? 'attribute float ao; varying float vAo;\n' : '') + sh.vertexShader.replace('#include <fog_vertex>', VERT_BODY + (ao ? '\n vAo = ao;' : ''));
    let f = FRAG_HEAD + (ao ? 'varying float vAo;\n' : '') + FOG_GLSL + '\n' + sh.fragmentShader;
    let color = '', normal = '', emis = '';
    if (terrain && snow) {
      color = `
      { float flatK = smoothstep(0.62, 0.86, vWN.y);
        float wob = texture2D(uGrain, vW.xz * 0.011).r;
        float band = vW.y * 0.3 + wob * 2.4;
        float b = fract(sin(floor(band) * 91.7) * 437.5);
        vec3 rc = mix(vec3(0.075,0.095,0.15), vec3(0.20,0.23,0.31), b) * (0.85 + 0.3 * smoothstep(0.0, 0.25, fract(band)));
        vec3 sn = vec3(0.66, 0.73, 0.86);
        vec4 g1 = texture2D(uGrain, vW.xz * 0.09), g2 = texture2D(uGrain, vW.xz * 0.47);
        sn *= 1.0 + ((g1.r - 0.5) * 0.28 + (g2.b - 0.5) * 0.12) * uSand;
        diffuseColor.rgb = mix(rc, sn, flatK); }`;
    } else if (terrain && world === 'city') {
      color = `
      { vec2 tile = abs(fract(vW.xz / 3.2) - 0.5);
        float joint = smoothstep(0.46, 0.49, max(tile.x, tile.y));
        vec4 g1 = texture2D(uGrain, vW.xz * 0.11);
        vec3 base = vec3(0.075, 0.08, 0.105) * (1.0 + (g1.r - 0.5) * 0.5 * uSand);
        diffuseColor.rgb = mix(base, base * 1.3, joint); }`;
    } else if (terrain && world === 'jungle') {
      color = `
      { float flatK = smoothstep(0.66, 0.9, vWN.y);
        vec4 g1 = texture2D(uGrain, vW.xz * 0.07), g2 = texture2D(uGrain, vW.xz * 0.47);
        vec3 grass = mix(vec3(0.030,0.135,0.020), vec3(0.11,0.27,0.035), smoothstep(0.35,0.65,g1.r));
        grass *= 1.0 + (g2.b - 0.5) * 0.7 * uSand;
        vec3 rc = mix(vec3(0.055,0.075,0.028), vec3(0.16,0.11,0.05), texture2D(uGrain, vec2(vW.y * 0.07, vW.x * 0.01)).r);
        diffuseColor.rgb = mix(rc, grass, flatK);
        if (vW.y < -0.72) diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.45, 0.35), smoothstep(0.62, 1.7, -vW.y)); }`;
    } else if (terrain && world === 'volcano') {
      color = `
      { vec4 g1 = texture2D(uGrain, vW.xz * 0.09), g2 = texture2D(uGrain, vW.xz * 0.47);
        float band = vW.y * 0.34 + texture2D(uGrain, vW.xz * 0.011).r * 2.2;
        float b = fract(sin(floor(band) * 91.7) * 437.5);
        vec3 rc = mix(vec3(0.022,0.016,0.018), vec3(0.11,0.055,0.045), b);
        rc *= 1.0 + ((g1.r - 0.5) * 0.6 + (g2.b - 0.5) * 0.5) * uSand;
        diffuseColor.rgb = rc; }`;
      emis = `
      { float n = texture2D(uGrain, vW.xz * 0.021).r * 0.7 + texture2D(uGrain, vW.xz * 0.067).r * 0.3;
        float crack = 1.0 - smoothstep(0.0, 0.018, abs(n - 0.5));
        float pulse = 0.75 + 0.25 * sin(uTime * 1.7 + vW.x * 0.11 + vW.z * 0.07);
        totalEmissiveRadiance += vec3(1.9, 0.38, 0.03) * crack * pulse * smoothstep(0.7, 0.9, vWN.y); }`;
    } else if (terrain) {
      color = `
      { float flatK = smoothstep(0.80, 0.93, vWN.y);
        float wob = texture2D(uGrain, vW.xz * 0.011).r;
        float band = vW.y * 0.36 + wob * 2.2;
        float b = fract(sin(floor(band) * 91.7) * 437.5);
        vec3 rc = b < 0.25 ? vec3(0.275,0.062,0.028) : b < 0.5 ? vec3(0.47,0.135,0.045) : b < 0.75 ? vec3(0.62,0.245,0.075) : vec3(0.71,0.40,0.17);
        rc *= 0.9 + 0.2 * smoothstep(0.0, 0.25, fract(band));
        vec3 sand = vec3(0.60, 0.33, 0.125);
        float sandK = max(flatK * (1.0 - smoothstep(1.0, 3.0, vW.y)), flatK * 0.45);
        vec3 base = mix(rc, sand, sandK);
        vec4 g1 = texture2D(uGrain, vW.xz * 0.13), g2 = texture2D(uGrain, vW.xz * 0.47);
        float grain = 1.0 + ((g1.r - 0.5) * 0.75 + (g1.g - 0.5) * 0.26 + (g2.b - 0.5) * 0.6) * uSand;
        base *= mix(1.0, grain, sandK);
        if (vW.y < -0.72) base *= mix(vec3(1.0), vec3(0.16, 0.62, 0.68), smoothstep(0.62, 1.7, -vW.y));
        diffuseColor.rgb = base; }`;
      emis = `
      if (vW.y < -0.76) {
        vec2 p = vW.xz * 0.55; float t = uTime * 0.9;
        vec2 q = p + vec2(sin(p.y * 1.3 + t), cos(p.x * 1.1 - t)) * 0.8;
        float c = 1.0 - abs(sin(q.x * 1.7 + t * 0.6) + sin(q.y * 1.9 - t * 0.5) + sin((q.x + q.y) * 1.2 + t)) / 3.0;
        totalEmissiveRadiance += vec3(0.75, 0.95, 0.8) * pow(c, 6.0) * 1.1 * uCaustic * smoothstep(0.76, 1.1, -vW.y) * (1.0 - smoothstep(2.4, 3.6, -vW.y)); }`;
    }
    if (road) color = `
      { vec4 g1 = texture2D(uGrain, vW.xz * 0.21), g2 = texture2D(uGrain, vW.xz * 0.53);
        diffuseColor.rgb *= 1.0 + ((g1.r - 0.5) * 0.5 + (g2.b - 0.5) * 0.5) * uSand; }`;
    if (terrain || rock) normal = `
      { vec3 bl = pow(abs(vWN), vec3(4.0)); bl /= (bl.x + bl.y + bl.z);
        float k = ${terrain ? '(1.0 - 0.85 * smoothstep(0.82, 0.96, vWN.y))' : '1.0'} * uNormal;
        vec2 tx = texture2D(uRockN, vW.zy * 0.11).xy * 2.0 - 1.0, ty = texture2D(uRockN, vW.xz * 0.11).xy * 2.0 - 1.0, tz = texture2D(uRockN, vW.xy * 0.11).xy * 2.0 - 1.0;
        vec3 pert = vec3(0.0, tx.y, tx.x) * bl.x + vec3(ty.x, 0.0, ty.y) * bl.y + vec3(tz.x, tz.y, 0.0) * bl.z;
        normal = normalize(normal + (viewMatrix * vec4(pert * k * 1.5, 0.0)).xyz); }`;
    if (color) f = f.replace('#include <color_fragment>', '#include <color_fragment>' + color);
    if (ao) f = f.replace('#include <alphamap_fragment>', 'diffuseColor.rgb *= mix(1.0, vAo, uAO);\n#include <alphamap_fragment>');
    if (normal) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + normal);
    if (emis) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>' + emis);
    // ombre lunghe delle pareti: calcolate una volta, lette da una mappa vista dall'alto (in ogni punto: sotto quale quota c'è ombra)
    f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float sh = texture2D(uShade, (vW.xz - uShadeRect.xy) * uShadeRect.zw).r * 127.5 - 8.0;
        float lit = mix(1.0, smoothstep(sh - 0.4, sh + 1.3, vW.y), 0.94 * uWall * uShadowOn);
        reflectedLight.directDiffuse *= lit; reflectedLight.directSpecular *= lit; }`);
    f = f.replace('#include <opaque_fragment>', (rim ? `outgoingLight += uRim * vec3(1.0, 0.66, 0.36) * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.2) * ${rim.toFixed(2)};\n` : '') + 'outgoingLight = applyFog(outgoingLight, vW);\n#include <opaque_fragment>');
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => [terrain, road, rock, rim, ao, snow, world].join();
  return mat;
}
