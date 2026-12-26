// Piccoli attrezzi per le geometrie: unione di più pezzi e normali lisce.
import * as THREE from 'three';

// parts: [{ g, color, kind }] → un'unica geometria con colori per vertice e uv = tipo di materiale
export function merge(parts) {
  const pos = [], nor = [], col = [], uv = [], c = new THREE.Color();
  for (const p of parts) {
    const g = p.g.index ? p.g.toNonIndexed() : p.g; c.set(p.color);
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i));
      const k = p.ao ? 0.55 + 0.45 * Math.min(1, Math.max(0, (P.getY(i) - 0.3) / 0.6)) : 1;   // ombra in basso
      col.push(c.r * k, c.g * k, c.b * k); uv.push(((p.kind || 0) + 0.5) / 4, 0.5);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return out;
}

export function smoothNormals(g) {
  g.computeVertexNormals();
  const P = g.attributes.position, N = g.attributes.normal, sum = new Map(), key = i => P.getX(i).toFixed(3) + ',' + P.getY(i).toFixed(3) + ',' + P.getZ(i).toFixed(3);
  for (let i = 0; i < P.count; i++) { const k = key(i), s = sum.get(k) || sum.set(k, [0, 0, 0]).get(k); s[0] += N.getX(i); s[1] += N.getY(i); s[2] += N.getZ(i); }
  for (let i = 0; i < P.count; i++) { const s = sum.get(key(i)), l = Math.hypot(...s) || 1; N.setXYZ(i, s[0] / l, s[1] / l, s[2] / l); }
  return g;
}

// "loft": carrozzeria curva fatta collegando sezioni trasversali lungo l'auto
export function loft(stations, seg = 14) {
  const rings = stations.map(([z, w, y0, y1, e = 0.55, top = 1]) => {
    const r = [], cy = (y0 + y1) / 2, h = (y1 - y0) / 2;
    for (let i = 0; i < seg; i++) {
      const a = i / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const x = Math.sign(c) * Math.pow(Math.abs(c), e) * w / 2 * (s > 0 ? 1 - (1 - top) * s : 1);
      r.push([x, cy + Math.sign(s) * Math.pow(Math.abs(s), e) * h, z]);
    }
    return r;
  });
  const pos = [], idx = [];
  rings.forEach(r => r.forEach(p => pos.push(...p)));
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < seg; i++) { const a = k * seg + i, b = k * seg + (i + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c); }
  for (const [k, flip] of [[0, true], [rings.length - 1, false]]) {
    const r = rings[k], n = pos.length / 3, m = r.reduce((s, p) => [s[0] + p[0] / seg, s[1] + p[1] / seg, s[2] + p[2] / seg], [0, 0, 0]);
    r.forEach(p => pos.push(...p)); pos.push(...m);
    for (let i = 0; i < seg; i++) { const a = n + i, b = n + (i + 1) % seg; flip ? idx.push(n + seg, b, a) : idx.push(n + seg, a, b); }
  }
  const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return g;
}
