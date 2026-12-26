// Pista: campiona la spline, curvature, ricerca del punto più vicino. Nessuna dipendenza da three.
export const DS = 2;
export const BRIDGE = 4.2, RAMP = 16, RAMP_H = 2.2;   // mezza larghezza sui ponti, lunghezza e altezza delle rampe
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); };
export const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function buildTrack(level) {
  const P = level.points, fine = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < 80; k++) fine.push([cr(a[0], b[0], c[0], d[0], k / 80), cr(a[1], b[1], c[1], d[1], k / 80)]);
  }
  fine.push(P[P.length - 1]);
  const S = [[fine[0][0], fine[0][1]]]; let acc = 0;
  for (let i = 1; i < fine.length; i++) {
    let [x0, z0] = fine[i - 1]; const [x1, z1] = fine[i];
    let len = Math.hypot(x1 - x0, z1 - z0);
    while (acc + len >= DS) { const t = (DS - acc) / len; x0 += (x1 - x0) * t; z0 += (z1 - z0) * t; S.push([x0, z0]); len = Math.hypot(x1 - x0, z1 - z0); acc = 0; }
    acc += len;
  }
  const n = S.length, x = new Float32Array(n), z = new Float32Array(n), h = new Float32Array(n), k = new Float32Array(n);
  S.forEach((p, i) => { x[i] = p[0]; z[i] = p[1]; });
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); h[i] = Math.atan2(x[b] - x[a], z[b] - z[a]); }
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  for (let i = 1; i < n - 1; i++) k[i] = -wrap(h[i + 1] - h[i - 1]) / (2 * DS);     // positivo = curva a destra
  // quote: level.hills = [[frazione di pista, metri], ...]; level.ice = [[da, a], ...] in frazioni
  const y = new Float32Array(n), slope = new Float32Array(n), ice = new Uint8Array(n);
  if (level.hills) {
    const H = [[0, 0], ...level.hills, [1, level.hills.at(-1)[1]]];
    for (let i = 0, j = 0; i < n; i++) { const f = i / (n - 1); while (j < H.length - 2 && f > H[j + 1][0]) j++; y[i] = H[j][1] + (H[j + 1][1] - H[j][1]) * smooth(H[j][0], H[j + 1][0], f); }
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); slope[i] = (y[b] - y[a]) / ((b - a) * DS); }
  }
  for (const [a, b] of level.ice || []) ice.fill(1, Math.round(a * (n - 1)), Math.round(b * (n - 1)));
  // ponti: la strada si stringe in 24 m, e torna larga allo stesso modo. level.jumps = frazioni dove finisce la rampa
  const bw = new Float32Array(n);
  for (const [a, b] of level.bridges || []) for (let i = 0; i < n; i++) { const s = i * DS, L = (n - 1) * DS; bw[i] = Math.max(bw[i], smooth(a * L - 24, a * L, s) * (1 - smooth(b * L, b * L + 24, s))); }
  const lips = (level.jumps || []).map(f => f * (n - 1) * DS);
  const at = (arr, s) => { const f = Math.max(0, Math.min(n - 1.001, s / DS)), i = f | 0; return arr[i] + (arr[i + 1] - arr[i]) * (f - i); };
  const half = level.width / 2;
  // linea ideale: verso l'interno della curva
  const line = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = -14; j <= 22; j++) { const q = i + j; if (q >= 0 && q < n) { s += k[q]; c++; } } line[i] = Math.max(-1, Math.min(1, (s / c) * 70)) * (half - 1.8); }
  const lake = level.lake;
  const T = {
    n, x, z, h, k, y, slope, ice, line, half, yAt: s => at(y, s), slopeAt: s => at(slope, s), length: (n - 1) * DS,
    finishS: (n - 1) * DS - level.finishFromEnd,
    lakeW: s => lake ? smooth(lake.from - 0.03, lake.from + 0.02, s / ((n - 1) * DS)) * (1 - smooth(lake.to - 0.02, lake.to + 0.03, s / ((n - 1) * DS))) : 0,
    lakeSide: lake ? lake.side : 0,
    // limite laterale oltre il quale c'è roccia (o la riva del lago)
    limit(i, side) { const wide = half + (lake && side === lake.side && this.lakeW(i * DS) > 0.5 ? 2.2 : 5); return wide + (BRIDGE - 0.6 - wide) * bw[i]; },
    bw, lips,
    halfAt: i => half + (BRIDGE - half) * bw[i],
    rampAt(s) { for (const l of lips) if (s > l - RAMP && s <= l) return RAMP_H * (s - l + RAMP) / RAMP; return 0; },
    locate(px, pz, hint) {
      let best = hint, bd = Infinity;
      for (let i = Math.max(0, hint - 12); i <= Math.min(n - 1, hint + 12); i++) { const d = (px - x[i]) ** 2 + (pz - z[i]) ** 2; if (d < bd) { bd = d; best = i; } }
      const fx = Math.sin(h[best]), fz = Math.cos(h[best]), dx = px - x[best], dz = pz - z[best];
      return { i: best, s: best * DS + dx * fx + dz * fz, d: dx * -fz + dz * fx };
    },
    point(s, d) {
      const f = Math.max(0, Math.min(n - 1.001, s / DS)), i = f | 0, t = f - i;
      const px = x[i] + (x[i + 1] - x[i]) * t, pz = z[i] + (z[i + 1] - z[i]) * t, a = h[i];
      return { x: px - Math.cos(a) * d, y: at(y, s), z: pz + Math.sin(a) * d, h: a };
    },
  };
  return T;
}
