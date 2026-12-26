// Lago con riflesso planare: la scena viene ridisegnata specchiata, a bassa risoluzione.
import * as THREE from 'three';
import { U, FOG_GLSL } from './gfx.js';

export function makeWater(w, d, y, color) {
  const rt = new THREE.WebGLRenderTarget(512, 256, { type: THREE.HalfFloatType });
  const uni = { ...U, tR: { value: rt.texture }, mTex: { value: new THREE.Matrix4() }, uRef: { value: 1 }, uColor: { value: new THREE.Color(color) } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, uniforms: uni,
    vertexShader: 'uniform mat4 mTex; varying vec4 vR; varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; vR = mTex*wp; gl_Position = projectionMatrix*viewMatrix*wp; }',
    fragmentShader: `uniform sampler2D tR, uGrain; uniform float uTime, uRef, uFog; uniform vec3 uColor, uSun, uFogColor, uFogWarm; varying vec4 vR; varying vec3 vW;
    ${FOG_GLSL}
    void main(){
      vec2 a = texture2D(uGrain, vW.xz*0.035 + uTime*vec2(0.018,0.011)).rg, b = texture2D(uGrain, vW.xz*0.081 - uTime*vec2(0.012,0.022)).rg;
      vec3 n = normalize(vec3((a.r+b.r-1.0)*0.32, 1.0, (a.g*0.3+b.r-0.65)*0.22));
      vec3 v = normalize(cameraPosition - vW);
      float fr = 0.08 + 0.92*pow(1.0 - max(dot(v,n),0.0), 4.0);
      float far = smoothstep(16.0, 80.0, length(vW - cameraPosition));
      vec4 p = vR; p.xy += n.xz * 0.35 * p.w * 0.12;
      vec3 sky = mix(vec3(0.85,0.55,0.34), vec3(0.14,0.32,0.62), clamp(reflect(-v,n).y*2.5,0.0,1.0));
      vec3 refl = mix(sky*0.55, texture2DProj(tR, p).rgb, uRef);
      vec3 col = mix(uColor, refl, clamp(fr*0.75 + 0.1*uRef, 0.0, 0.72));
      col += vec3(1.0,0.82,0.5) * pow(max(dot(reflect(-v,n), uSun),0.0), 160.0) * 3.0;
      gl_FragColor = vec4(applyFog(col, vW), clamp(0.3 + fr*0.4 + far*0.45 + 0.05*uRef, 0.0, 0.95));
    }`,
  }));
  mesh.position.y = y; mesh.layers.set(1);

  const mc = new THREE.PerspectiveCamera(), dir = new THREE.Vector3(), target = new THREE.Vector3(), plane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4();
  // disegna il riflesso (solo quando serve)
  const reflect = (renderer, scene, camera) => {
    camera.updateMatrixWorld(); camera.getWorldDirection(dir);
    mc.position.set(camera.position.x, 2 * y - camera.position.y, camera.position.z);
    mc.up.set(0, 1, 0).applyQuaternion(camera.quaternion); mc.up.y *= -1;
    target.copy(camera.position).add(dir); target.y = 2 * y - target.y; mc.lookAt(target);
    mc.far = camera.far; mc.updateMatrixWorld(); mc.projectionMatrix.copy(camera.projectionMatrix);
    uni.mTex.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
    // piano vicino obliquo: non si riflette ciò che sta sott'acqua
    plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, y, 0)).applyMatrix4(mc.matrixWorldInverse);
    clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const e = mc.projectionMatrix.elements;
    q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1 - 0.003; e[14] = clip.w;
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, mc);
  };
  return { mesh, reflect, uni, dispose: () => rt.dispose() };
}

// la lava prende il posto dell'acqua sul vulcano: stessa interfaccia, niente riflesso
export function makeLava(w, d, y) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: 'varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }',
    fragmentShader: `uniform sampler2D uGrain; uniform float uTime, uFog; uniform vec3 uSun, uFogColor, uFogWarm; varying vec3 vW;
    ${FOG_GLSL}
    void main(){
      float a = texture2D(uGrain, vW.xz*0.012 + uTime*vec2(0.006,0.004)).r, b = texture2D(uGrain, vW.xz*0.041 - uTime*vec2(0.004,0.009)).r;
      float n = a*0.65 + b*0.35;
      float hot = 1.0 - smoothstep(0.0, 0.09, abs(n - 0.5));
      vec3 col = mix(vec3(0.20,0.015,0.0), vec3(1.5,0.22,0.01), smoothstep(0.38,0.62,b)) + vec3(2.6,1.1,0.1)*hot;
      gl_FragColor = vec4(applyFog(col, vW), 1.0);
    }`,
  }));
  mesh.position.y = y; mesh.layers.set(1);
  return { mesh, reflect() {}, uni: { uRef: { value: 0 } }, dispose() {} };
}
