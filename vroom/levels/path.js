// Disegna una pista a tratti: [lunghezza in metri, gradi di curva]. Si parte dritti verso +z.
export function path(segments) {
  const out = [[0, 0]]; let x = 0, z = 0, h = 0;
  for (const [len, turn = 0] of segments) {
    const n = Math.max(1, Math.round(len / 40));
    for (let i = 0; i < n; i++) { h += turn / n * Math.PI / 360; x += Math.sin(h) * len / n; z += Math.cos(h) * len / n; h += turn / n * Math.PI / 360; out.push([Math.round(x), Math.round(z)]); }
  }
  return out;
}

// la banda del canyon, resa più o meno forte: k moltiplica velocità, ripresa e (poco) curva
const GANG = [
  { name: 'Lina',     style: 'clean',  color: 0x1f6fd0, body: 'coupe', corner: 0.874, brake: 20, top: 0.907, accel: 1.00, regen: 0.015 },
  { name: 'Rocco',    style: 'late',   color: 0xe8a80f, body: 'muscle', corner: 0.837, brake: 27, top: 0.911, accel: 0.98, regen: 0.015 },
  { name: 'Bruto',    style: 'bully',  color: 0x2e333b, body: 'buggy', corner: 0.809, brake: 21, top: 0.897, accel: 1.06, regen: 0.015 },
  { name: 'Volta',    style: 'nitro',  color: 0x7a3fc8, body: 'coupe', corner: 0.800, brake: 21, top: 0.883, accel: 0.96, regen: 0.028 },
  { name: 'Scheggia', style: 'wild',   color: 0x1f9d5a, body: 'muscle', corner: 0.893, brake: 23, top: 0.930, accel: 0.99, regen: 0.015 },
];
export const tune = (r, k) => ({ ...r, top: +(r.top * k).toFixed(3), accel: +(r.accel * k).toFixed(3), corner: +Math.min(0.98, r.corner * Math.min(k, 1.08)).toFixed(3) });
export const gang = (k, bodies) => GANG.map((r, i) => tune(bodies ? { ...r, body: bodies[i] } : r, k));
