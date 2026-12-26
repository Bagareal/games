// Disegno in HDR, poi un unico passaggio finale: antialias leggero, bloom, raggi di sole, ACES, colore da film.
import * as THREE from 'three';
import { SUN } from './gfx.js';

export function makePost(renderer) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const quad = new THREE.Mesh(tri), scene = new THREE.Scene(); quad.frustumCulled = false; scene.add(quad);
  const V = 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const mat = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: 'varying vec2 v;\n' + frag, uniforms, depthTest: false, depthWrite: false });
  const rt = depth => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: depth });
  const main = rt(true), a = rt(false), b = rt(false), r = rt(false);
  const bright = mat('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = (texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*0.25; float l = max(c.r,max(c.g,c.b)); gl_FragColor = vec4(c * max(l-1.15,0.0)/max(l,0.001), 1.0); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
  const blur = mat('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t,v).rgb*0.227; c += (texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*0.316; c += (texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*0.07; gl_FragColor = vec4(c,1.0); }', { t: { value: null }, d: { value: new THREE.Vector2() } });
  // raggi di sole: la parte luminosa trascinata verso l'esterno a partire dal sole
  const rays = mat('uniform sampler2D t; uniform vec2 sun; void main(){ vec2 st = (sun - v) / 20.0; vec2 p = v; vec3 c = vec3(0.0); float w = 1.0; for (int i = 0; i < 20; i++) { c += min(texture2D(t, p).rgb, vec3(3.0)) * w * smoothstep(sun.y - 0.22, sun.y - 0.1, p.y); w *= 0.9; p += st; } gl_FragColor = vec4(c * 0.12, 1.0); }', { t: { value: null }, sun: { value: new THREE.Vector2() } });
  const comp = mat(`uniform sampler2D t, bl, ry; uniform vec2 px; uniform float bloom, aces, cine, rayK, sharp;
    vec3 fit(vec3 c){ const mat3 I = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777); const mat3 O = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
      c = I * (c / 0.6); c = (c*(c+0.0245786)-0.000090537)/(c*(0.983729*c+0.4329510)+0.238081); return O * c; }
    float lum(vec3 c){ float l = dot(c, vec3(0.299,0.587,0.114)); return l / (1.0 + l); }
    vec3 aa(){
      vec3 m = texture2D(t,v).rgb;
      vec3 cnw = texture2D(t,v+vec2(-px.x,px.y)).rgb, cne = texture2D(t,v+px).rgb, csw = texture2D(t,v-px).rgb, cse = texture2D(t,v+vec2(px.x,-px.y)).rgb;
      float nw = lum(cnw), ne = lum(cne), sw = lum(csw), se = lum(cse), lm = lum(m);
      float lo = min(lm, min(min(nw,ne), min(sw,se))), hi = max(lm, max(max(nw,ne), max(sw,se)));
      if (hi - lo < max(0.08, hi * 0.18)) {   // niente bordo: si affila il dettaglio, senza uscire dai valori vicini
        vec3 mn = min(m, min(min(cnw,cne), min(csw,cse))), mx = max(m, max(max(cnw,cne), max(csw,cse)));
        return clamp(m + (m - (cnw+cne+csw+cse) * 0.25) * sharp, mn, mx);
      }
      vec2 d = vec2((sw + se) - (nw + ne), (nw + sw) - (ne + se));
      d = clamp(d / (min(abs(d.x), abs(d.y)) + max((nw+ne+sw+se) * 0.03, 0.008)), -6.0, 6.0) * px;
      vec3 s = 0.5 * (texture2D(t, v - d / 6.0).rgb + texture2D(t, v + d / 6.0).rgb);
      return mix(m, s, 0.6);
    }
    void main(){
      vec3 c = aa() + texture2D(bl,v).rgb * bloom + texture2D(ry,v).rgb * rayK * vec3(1.0,0.72,0.42);
      c = clamp(mix(c, fit(c), aces), 0.0, 1.0);
      c = mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4))-0.055, step(0.0031308, c));
      // colore da film: contrasto, ombre blu, luci arancio, vignettatura
      float l = dot(c, vec3(0.299,0.587,0.114));
      vec3 g = mix(c, c*c*(3.0-2.0*c), 0.24);
      g *= mix(vec3(0.86,0.97,1.14), vec3(1.07,1.0,0.90), smoothstep(0.12, 0.7, l));
      g = mix(vec3(dot(g, vec3(0.299,0.587,0.114))), g, 1.08);
      vec2 q = (v - 0.5) * vec2(1.25, 1.0);
      g *= 1.0 - 0.3 * smoothstep(0.28, 0.85, length(q));
      gl_FragColor = vec4(mix(c, g, cine), 1.0); }`, { t: { value: null }, bl: { value: null }, ry: { value: null }, px: { value: new THREE.Vector2() }, bloom: { value: 0.9 }, aces: { value: 1 }, cine: { value: 1 }, rayK: { value: 0 }, sharp: { value: 0.7 } });
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(scene, cam); };
  const sunP = new THREE.Vector3(), fwd = new THREE.Vector3();
  const P = {
    bloom: true, aces: true, cine: true,
    size(w, h) { main.setSize(w, h); a.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); b.setSize(a.width, a.height); r.setSize(a.width, a.height); bright.uniforms.px.value.set(1 / w, 1 / h); comp.uniforms.px.value.set(1 / w, 1 / h); },
    render(world, camera) {
      renderer.setRenderTarget(main); renderer.render(world, camera);
      // quanto il sole è davanti alla camera, e dove
      camera.getWorldDirection(fwd);
      const front = P.cine ? THREE.MathUtils.smoothstep(fwd.dot(SUN), 0.25, 0.75) : 0;
      if (P.bloom || front > 0) { bright.uniforms.t.value = main.texture; pass(bright, a); }
      if (front > 0) {
        sunP.copy(SUN).multiplyScalar(300).add(camera.position).project(camera);
        rays.uniforms.sun.value.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5); rays.uniforms.t.value = a.texture; pass(rays, r);
      }
      if (P.bloom) for (const k of [1, 2]) { blur.uniforms.t.value = a.texture; blur.uniforms.d.value.set(k / a.width, 0); pass(blur, b); blur.uniforms.t.value = b.texture; blur.uniforms.d.value.set(0, k / a.height); pass(blur, a); }
      const u = comp.uniforms;
      u.t.value = main.texture; u.bl.value = a.texture; u.ry.value = r.texture; u.bloom.value = P.bloom ? 0.7 : 0; u.aces.value = P.aces ? 1 : 0; u.cine.value = P.cine ? 1 : 0; u.rayK.value = front * 0.75;
      pass(comp, null);
    },
  };
  return P;
}
