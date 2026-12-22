// Skappo: attrezzi comuni ai quadri 11-50. Ogni quadro è una scheda di dati (worlds-*.js):
// qui si trasforma in scenografia, cielo, pavimenti, costume, ostacoli, inseguitore e musica.
export default function install(E, packs) {
  const { THREE, P, lat, rng, duo, rising, swinging, grid9, eyes, both, every, checker, edges, floorTex, canvas2d, renderer, dome, hills, puffs, disc, stars, Batch } = E;
  const { PI, sin, cos, abs, min, max, floor, sqrt, round } = Math, PI2 = PI * 2, HW = 2.9;

  /* ---- un pezzo disegnato attorno allo zero si può mettere ovunque, girato e in scala ---- */
  const QY = new THREE.Quaternion(), QE = new THREE.Quaternion(), EU = new THREE.Euler(), UP = new THREE.Vector3(0, 1, 0);
  Batch.prototype.halo = () => {};
  class At {
    constructor(b) { this.b = b; } set(x, y, z, k = 1, a = 0) { this.x = x; this.y = y; this.z = z; this.k = round(k * 10) / 10; this.a = a; this.c = cos(a); this.s = sin(a); return this; }
    add(g, c, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, sh) {
      const k = this.k; if (this.a) { if (rx || rz) { QE.setFromEuler(EU.set(rx, ry, rz)); EU.setFromQuaternion(QE.premultiply(QY.setFromAxisAngle(UP, this.a))); rx = EU.x; ry = EU.y; rz = EU.z; } else ry += this.a; }
      this.b.add(g, c, this.x + k * (this.c * x + this.s * z), this.y + k * y, this.z + k * (this.c * z - this.s * x), sx * k, sy * k, sz * k, rx, ry, rz, sh); return this;
    }
    halo(x, y, z) { const k = this.k; E.halos().push(this.x + k * (this.c * x + this.s * z), this.y + k * y, this.z + k * (this.c * z - this.s * x)); }
  }
  const putter = (b, e, r) => { const B = new At(b), G = new At(e); return (fn, x, y, z, k, a) => fn && fn(B.set(x, y, z, k, a), G.set(x, y, z, k, a), r); };

  /* ---- pezzi usati da più quadri ---- */
  const K = {
    ...E, PI2, face: (b, y, z, k = 1, o = {}) => { eyes(b, 0, y, z, k * 1.3, o.c); b.add('smile', o.m || 0x3a1f38, 0, y - .3 * k, z + .02, .34 * k, (o.sad ? -.24 : .24) * k, .3); if (o.brow) for (const s of [-1, 1]) b.add('box', o.brow, s * .26 * k, y + .27 * k, z + .06, .36 * k, .09 * k, .1, 0, 0, s * .4); if (o.cheek) for (const s of [-1, 1]) b.add('ball', o.cheek, s * .5 * k, y - .2 * k, z - .04, .2 * k, .13 * k, .1); },
    tree: (c, c2, t = 0x8a5a3a, h = 2.4, w = 2.6) => b => { b.add('tap', t, 0, h / 2, 0, .7, h, .7); b.add('puff', c, 0, h + w * .3, 0, w, w * .85, w, 0, 0, 0, c2); b.add('puff2', c, w * .28, h + w * .1, w * .2, w * .6, w * .5, w * .6, 0, 0, 0, c2); },
    pine: (c, c2, t = 0x6a4434, snow) => b => { b.add('cyl6', t, 0, .5, 0, .4, 1.2, .4); for (let i = 0; i < 3; i++) { b.add('cone', c, 0, 1.6 + i * .95, 0, 2.6 - i * .6, 1.7, 2.6 - i * .6, 0, i, 0, c2); if (snow) b.add('cone', snow, 0, 1.95 + i * .95, 0, 1.5 - i * .35, .95, 1.5 - i * .35); } },
    palm: (t, c, c2) => b => { for (let i = 0; i < 6; i++) b.add('cyl6', t, i * i * .03, (i + .5) * .72, 0, .42 - i * .03, .8, .42 - i * .03, 0, 0, -.06 * i); for (let i = 0; i < 7; i++) { const a = i / 7 * PI2; b.add('leaf', c, .95 + cos(a) * 1.1, 4.15, sin(a) * 1.1, 2.6, .16, .7, 0, -a, -.35, c2); } },
    rock: (c, c2) => (b, e, r) => { b.add('rock', c, 0, .2, 0, 2.4, 2, 2.2, 0, r() * 6, 0, c2); b.add('rock', c, 1.2, -.1, .6, 1.3, 1.1, 1.2, 0, r() * 6, 0, c2); },
    bush: (c, c2, d) => (b, e, r) => { b.add('puff', c, 0, .3, 0, 1.9, 1.4, 1.7, 0, r() * 6, 0, c2); if (d) for (let i = 0; i < 6; i++) b.add('dot', d, cos(i * 2.4) * .8, .6 + (i % 3) * .22, sin(i * 2.4) * .7, .28, .28, .28); },
    house: (w, roof, win = 0xffe9a0, h = 3, door = 0x6a4434) => (b, e) => { b.add('box', w, 0, h / 2, 0, 3, h, 2.8); b.add('box', roof, -.85, h + .75, 0, 2.3, .22, 3.3, 0, 0, .75); b.add('box', roof, .85, h + .75, 0, 2.3, .22, 3.3, 0, 0, -.75); b.add('box', w, 0, h + .35, 0, 1.6, .9, 2.7); b.add('box', door, 0, .75, 1.42, .8, 1.5, .1); for (const s of [-1, 1]) { e.add('box', win, s * .98, h * .6, 1.42, .6, .7, .08); b.add('box', roof, s * .98, h * .6 - .42, 1.48, .8, .12, .2); } },
    lamp: (c, g, h = 3.4) => (b, e) => { b.add('cyl6', c, 0, h / 2, 0, .16, h, .16); b.add('cyl', c, 0, .15, 0, .5, .3, .5); b.add('cone', c, 0, h + .55, 0, .7, .35, .7); e.add('ball', g, 0, h + .2, 0, .46, .52, .46); b.halo(0, h + .2, 0); },
    pillar: (c, c2, h = 5, top) => b => { b.add('box', c2, 0, .15, 0, 1.2, .4, 1.2); b.add('cyl', c, 0, h / 2, 0, .8, h, .8, 0, 0, 0, c2); b.add('box', c2, 0, h, 0, 1.2, .4, 1.2); if (top) b.add('ball', top, 0, h + .5, 0, .8, .8, .8); },
    barrel: (c, c2) => b => { b.add(BAR, c, 0, .75, 0, 1.35, 1.5, 1.35, 0, 0, 0, .8); for (const y of [.3, .75, 1.2]) b.add('torus', c2, 0, y, 0, y === .75 ? 1.33 : 1.22, y === .75 ? 1.33 : 1.22, .6, PI / 2); },
    crate: (c, c2) => b => { b.add('box', c, 0, .72, 0, 1.4, 1.4, 1.3); for (const y of [.12, 1.32]) b.add('box', c2, 0, y, 0, 1.52, .2, 1.42); for (const s of [-1, 1]) b.add('box', c2, s * .66, .72, .6, .2, 1.3, .24); b.add('box', c2, 0, .72, .64, 1.5, .18, .1, 0, 0, .75); },
    flag: (c, c2 = 0xf4e8d8, h = 3.6) => b => { b.add('cyl6', c2, 0, h / 2, 0, .13, h, .13); b.add('ball', 0xffc53d, 0, h, 0, .26, .26, .26); b.add('box', c, .55, h - .5, 0, 1.1, .7, .06); },
    arch: (c, c2, w = 8, h = 6.4, t = .6) => b => { for (const s of [-1, 1]) { b.add('box', c, s * w / 2, h / 2 - .4, 0, t, h + .8, t); b.add('box', c2, s * w / 2, .3, 0, t + .24, .6, t + .24); } b.add('box', c, 0, h, 0, w + t + .4, t, t); b.add('box', c2, 0, h + t / 2 + .1, 0, w + t + .9, .22, t + .3); },
    ring: (c, w = 9, g) => (b, e) => (g ? e : b).add(HOOP, c, 0, -.4, 0, w + .6, w * 1.5, g ? 6 : 16, 0, 0, 0, g ? 1 : .8),
    string: (cs, w = 8.6, h = 6.2) => (b, e) => { for (const s of [-1, 1]) b.add('cyl6', 0x5a4a58, s * w / 2, h / 2, 0, .16, h, .16); for (let i = 0; i < 9; i++) { const t = i / 8 * 2 - 1; e.add('ball', cs[i % cs.length], t * w / 2, h - .2 - (1 - t * t) * .8, 0, .3, .36, .3); } },
    tower: (c, c2, roof, h = 7, w = 2.6, win = 0xffe9a0) => (b, e) => { b.add('cyl', c, 0, h / 2, 0, w, h, w, 0, 0, 0, c2); b.add('cone', roof, 0, h + w * .6, 0, w * 1.4, w * 1.4, w * 1.4); for (let i = 1; i < 3; i++) e.add('ball', win, 0, h * i / 3, w * .48, .5, .9, .3); },
    block: (c, c2, win, h = 8, w = 3.4) => (b, e, r) => { b.add('box', c, 0, h / 2, 0, w, h, w, 0, 0, 0, c2); b.add('box', c2, 0, h + .12, 0, w + .3, .3, w + .3); for (let y = 1.2; y < h - .6; y += 1.5) for (const x of [-.3, .3]) if (r() < .7) e.add('box', win, x * w, y, w / 2 + .02, .6, .8, .06); },
    peak: (c, c2, cap) => (b, e, r) => { b.add('cone', c, 0, 3.4, 0, 7, 8, 7, 0, r() * 6, 0, c2); if (cap) b.add('cone', cap, 0, 6.1, 0, 2.6, 3, 2.6); b.add('cone', c, 3, 1.6, 1, 4.4, 4.6, 4.4, 0, r() * 6, 0, c2); },
    mush: (c, d = 0xfff3e0, s = 0xfff3e0) => b => { b.add('tap', s, 0, .8, 0, .9, 1.8, .9, 0, 0, 0, .85); b.add('half', c, 0, 1.4, 0, 2.6, 2.2, 2.6, 0, 0, 0, .8); for (let i = 0; i < 6; i++) { const a = i * 1.05; b.add('ball', d, cos(a) * .92, 1.9, sin(a) * .92, .42, .3, .42); } b.add('ball', d, 0, 2.48, 0, .6, .2, .6); },
    shard: (c, c2, g) => (b, e, r) => { const q = g ? e : b; q.add('gem', c, 0, 1.4, 0, 1.6, 3.8, 1.6, 0, r() * 6, .1, c2); q.add('gem', c, .8, .7, .3, 1, 2.2, 1, 0, r() * 6, -.35, c2); q.add('gem', c, -.7, .6, .2, .9, 1.9, .9, 0, r() * 6, .4, c2); if (g) b.halo(0, 1.4, 0); },
    gear: (c, c2, R = 1.6) => b => { b.add('cyl', c, 0, R, 0, R * 1.6, .4, R * 1.6, PI / 2); for (let i = 0; i < 10; i++) { const a = i / 10 * PI2; b.add('box', c, cos(a) * R * .88, R + sin(a) * R * .88, 0, .42 * R * .7, .42 * R * .7, .4, 0, 0, a); } b.add('cyl', c2, 0, R, .1, R * .7, .5, R * .7, PI / 2); },
    pipe: (c, c2, h = 4) => b => { b.add('cyl', c, 0, h / 2, 0, 1, h, 1); b.add('torus', c2, 0, h * .3, 0, 1.15, 1.15, 1.4, PI / 2); b.add('torus', c2, 0, h, 0, 1.25, 1.25, 1.8, PI / 2); },
    shelf: (w, cs, h = 4.6) => (b, e, r) => { b.add('box', w, 0, h / 2, -.3, 3.4, h, .3); for (const s of [-1, 1]) b.add('box', w, s * 1.7, h / 2, 0, .2, h, .9); for (let y = .2; y < h; y += 1.1) { b.add('box', w, 0, y, 0, 3.4, .14, .9); if (y < h - 1) for (let x = -1.45; x < 1.4; x += .29) b.add('brick', cs[floor(r() * cs.length)], x, y + .45, .1, .24, .6 + floor(r() * 3) * .1, .5); } },
    cloud: (c, c2) => (b, e, r) => { b.add('puff', c, 0, 0, 0, 4, 2.2, 3.4, 0, r() * 6, 0, c2); b.add('puff2', c, 1.4, -.2, .6, 2.6, 1.6, 2.4, 0, r() * 6, 0, c2); },
    isle: (top, rock, on) => (b, e, r) => { b.add('cone', rock, 0, -2.2, 0, 4.4, 4.4, 4.4, PI); b.add('cyl', top, 0, -.1, 0, 4.4, .5, 4.4); on?.(b, e, r); },
    statue: (c, c2, h = 1) => b => { b.add('box', c2, 0, .4, 0, 1.6, .8, 1.6); b.add('tap', c, 0, 1.7 * h, 0, 1.3, 2 * h, 1, 0, 0, 0, c2); b.add('head', c, 0, 3.1 * h, 0, .85, .95, .85, 0, 0, 0, c2); for (const s of [-1, 1]) b.add('tap', c, s * .62, 2 * h, .1, .36, 1.4 * h, .36, 0, 0, s * .25, c2); },
    tent: (c, c2) => b => { for (let i = 0; i < 10; i++) { const a = i / 10 * PI2; b.add('box', i % 2 ? c : c2, cos(a) * 1.5, .9, sin(a) * 1.5, .98, 1.8, .14, 0, PI / 2 - a); } b.add('cone', c, 0, 2.7, 0, 4, 2.3, 4); b.add('ball', c2, 0, 3.9, 0, .5, .5, .5); b.add('box', 0x3a2438, 0, .7, 1.5, .8, 1.4, .1); },
    cactus: (c, c2) => b => { b.add('cyl', c, 0, 1.4, 0, .8, 3, .8, 0, 0, 0, c2); b.add('ball', c, 0, 2.9, 0, .8, .7, .8); for (const s of [-1, 1]) { b.add('cyl', c, s * .7, 1.3 + s * .25, 0, .4, .9, .4, 0, 0, PI / 2); b.add('cyl', c, s * 1.1, 1.75 + s * .25, 0, .44, 1.1, .44, 0, 0, 0, c2); b.add('ball', c, s * 1.1, 2.3 + s * .25, 0, .44, .4, .44); } b.add('ball', 0xff7fb0, 0, 3.25, 0, .4, .3, .4); },
    fire: (b, e) => { for (let i = 0; i < 4; i++) b.add('cyl6', 0x7a4a34, 0, .12, 0, .2, 1.3, .2, PI / 2, i * .8, 0); e.add('leaf', 0xfff0a8, 0, .75, 0, .8, 1.5, .8, 0, 0, 0, 0xff6a2a); b.halo(0, .8, 0); },
    rnd: (...f) => (b, e, r) => f[floor(r() * f.length)](b, e, r), mix: (...f) => (b, e, r) => f.forEach(q => q(b, e, r)), up: (f, y, k = 1, x = 0, z = 0) => (b, e, r) => { const B = new At(b).set(x, y, z, k), G = new At(e).set(x, y, z, k); B.halo = (p, q, t) => b.halo?.(x + p * k, y + q * k, z + t * k); f(B, G, r); },
  };
  const HOOP = new THREE.TorusGeometry(.5, .026, 8, 34, PI), BAR = lat([[0, .5], [.38, .5], [.42, .46], [.5, .1], [.5, -.1], [.42, -.46], [.38, -.5], [0, -.5]], 20, 18);

  /* ---- pavimenti: una lista di passate su 512 px ---- */
  const R = (g, x, y, a, b, q, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); }, O = (g, x, y, a, b, c, t = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fill(); }, W = 1024;
  const OPS = {
    slabs(g, r, seam, cs, cols = 4, rows = 5, q = 22) { R(g, 0, 0, W, W, 0, seam); const a = W / cols, b = W / rows; for (let k = 0; k < rows; k++) for (let i = -1; i <= cols; i++) { const x = i * a + (k % 2) * a / 2; R(g, x + 6, k * b + 6, a - 12, b - 12, q, cs[floor(r() * cs.length)]); R(g, x + 22, k * b + 16, a - 60, 9, 5, '#ffffff33'); } },
    specks(g, r, base, cs, n = 450) { R(g, 0, 0, W, W, 0, base); for (let i = 0; i < n; i++) O(g, r() * W, r() * W, 3 + r() * 8, 3 + r() * 5, cs[i % cs.length]); },
    blobs(g, r, cs, n = 14, s = 60) { for (let i = 0; i < n; i++) O(g, 80 + r() * (W - 160), 80 + r() * (W - 160), s * (.5 + r()), s * (.4 + r() * .6), cs[i % cs.length], r() * 3); },
    planks(g, r, seam, cs, n = 8, cross) { R(g, 0, 0, W, W, 0, seam); const a = W / n; for (let i = 0; i < n; i++) { const c = cross ? W : W * (.25 + r() * .5); for (const [p, q] of cross ? [[0, W]] : [[0, c], [c, W]]) { const k = cs[floor(r() * cs.length)]; cross ? R(g, p + 8, i * a + 5, q - p - 16, a - 10, 12, k) : R(g, i * a + 4, p + 4, a - 8, q - p - 8, 12, k); cross ? R(g, p + 30, i * a + 14, q - 60, 8, 4, '#ffffff2c') : R(g, i * a + 14, p + 16, 7, q - p - 32, 4, '#ffffff2c'); } } },
    check(g, r, seam, a, b, n = 6, q = 12) { R(g, 0, 0, W, W, 0, seam); const s = W / n; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) R(g, i * s + 4, k * s + 4, s - 8, s - 8, q, (i + k) % 2 ? a : b); },
    carpet(g, r, c, c2, w = .5, dots) { R(g, W * (.5 - w / 2), 0, W * w, W, 0, c2); R(g, W * (.52 - w / 2), 0, W * (w - .04), W, 0, c); if (dots) for (let k = 0; k < 4; k++) { g.save(); g.translate(W / 2, (k + .5) * W / 4); g.rotate(PI / 4); R(g, -36, -36, 72, 72, 10, dots); g.restore(); } },
    lanes(g, r, c, dash = 4, w = 14) { for (const x of [W / 3, W * 2 / 3]) for (let k = 0; k < dash; k++) R(g, x - w / 2, k * W / dash + 34, w, W / dash - 74, w / 2, c); },
    rails(g, r, tie, c, c2) { for (let k = 0; k < 8; k++) R(g, 50, k * W / 8 + 34, W - 100, 56, 10, tie); for (const x of [.08, .25, .41, .58, .75, .91]) { R(g, W * x - 11, 0, 22, W, 0, c); R(g, W * x - 4, 0, 7, W, 0, c2); } },
    waves(g, r, c, c2, n = 14) { g.lineWidth = 9; for (let i = 0; i < n; i++) { g.strokeStyle = i % 2 ? c : c2; g.beginPath(); for (let x = 0; x <= W; x += 32) g.lineTo(x, (i + .5) * W / n + sin(x / W * PI2 * 2 + i * 2) * 14); g.stroke(); } },
    hex(g, r, base, cs, line, n = 7) { R(g, 0, 0, W, W, 0, base); const a = W / n; for (let i = -1; i <= n; i++) for (let k = 0; k <= n; k++) { const x = (i + (k % 2 ? .5 : 0) + .5) * a, y = k * W / n; g.beginPath(); for (let u = 0; u < 6; u++) g.lineTo(x + sin(u * PI / 3) * a * .54, y + cos(u * PI / 3) * a * .6); g.closePath(); g.fillStyle = cs[((i + 9) * 5 + (k % n) * 3) % cs.length]; g.fill(); g.strokeStyle = line; g.lineWidth = 6; g.stroke(); } },
    edge(g, r, c, w = 16) { R(g, 14, 0, w, W, 0, c); R(g, W - 14 - w, 0, w, W, 0, c); },
    grid(g, r, c, n = 6, w = 6) { for (let i = 0; i <= n; i++) { R(g, i * W / n - w / 2, 0, w, W, 0, c); R(g, 0, i * W / n - w / 2, W, w, 0, c); } },
    cracks(g, r, c, n = 26) { g.lineCap = 'round'; for (let i = 0; i < n; i++) { g.strokeStyle = c; g.lineWidth = 3 + r() * 5; let x = r() * W, y = 60 + r() * (W - 120); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) g.lineTo(x += (r() - .5) * 150, y += (r() - .5) * 60); g.stroke(); } },
    dials(g, r, c, c2) { for (let k = 0; k < 2; k++) { const y = (k + .5) * W / 2; O(g, W / 2, y, 200, 200, c2); O(g, W / 2, y, 176, 176, c); for (let i = 0; i < 12; i++) { const a = i / 12 * PI2; O(g, W / 2 + cos(a) * 146, y + sin(a) * 146, 11, 11, c2); } g.strokeStyle = c2; g.lineWidth = 14; g.beginPath(); g.moveTo(W / 2 + 70, y - 60); g.lineTo(W / 2, y); g.lineTo(W / 2 - 20, y - 120); g.stroke(); } },
  };
  const floorOf = (ops, seed) => () => { const t = canvas2d(512, 512, g => { g.scale(.5, .5); const r = rng(seed); for (const [k, ...a] of ops) OPS[k](g, r, ...a); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy()); return t; };

  /* ---- cieli: sfumatura più una lista di passate ---- */
  const SK = {
    hills: (g, w, h, hz, r, fade, a, c, f = 6, p = 1) => hills(g, w, h, hz, a, c, f, p, fade), clouds: (g, w, h, hz, r, fade, cs, n = 22, y = 150, k = 1) => { for (let i = 0; i < n; i++) puffs(g, r, 200 + r() * (w - 400), hz - y - r() * 420, (.6 + r() * .8) * k, cs); },
    sun: (g, w, h, hz, r, fade, c, R0 = 90, y = 300, x = .75) => disc(g, w * x, hz - y, R0, c), stars: (g, w, h, hz, r, fade, n = 700) => stars(g, r, w, hz - 120, n),
    peaks: (g, w, h, hz, r, fade, c, c2, a = 200, n = 14, cap) => { for (let i = 0; i < n; i++) { const x = (i + .5) * w / n + (r() - .5) * 90, H = a * (.6 + r() * .6), q = H * .9; g.fillStyle = c; g.beginPath(); g.moveTo(x - q, hz + 20); g.lineTo(x, hz - H); g.lineTo(x + q, hz + 20); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(x, hz - H); g.lineTo(x + q, hz + 20); g.lineTo(x + q * .2, hz + 20); g.fill(); if (cap) { g.fillStyle = cap; g.beginPath(); g.moveTo(x - q * .3, hz - H * .7); g.lineTo(x, hz - H); g.lineTo(x + q * .3, hz - H * .7); g.lineTo(x + q * .1, hz - H * .78); g.lineTo(x - q * .1, hz - H * .66); g.fill(); } } },
    city: (g, w, h, hz, r, fade, c, a = 200, n = 70, win, roof) => { for (let i = 0; i < n; i++) { const x = i * w / n + r() * 20, H = 40 + r() * a, q = 40 + r() * 60; g.fillStyle = c; g.fillRect(x, hz - H, q, H + 60); if (roof) { g.beginPath(); g.moveTo(x - 6, hz - H); g.lineTo(x + q / 2, hz - H - q * roof); g.lineTo(x + q + 6, hz - H); g.fill(); } if (win) for (let y = hz - H + 12; y < hz; y += 24) for (let u = 8; u < q - 10; u += 18) if (r() < .3) { g.fillStyle = win; g.fillRect(x + u, y, 8, 11); } } },
    trees: (g, w, h, hz, r, fade, c, a = 120, n = 90, sharp) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const x = i * w / n + r() * 30, H = a * (.5 + r() * .6); if (sharp) { g.beginPath(); g.moveTo(x - H * .3, hz + 20); g.lineTo(x, hz - H); g.lineTo(x + H * .3, hz + 20); g.fill(); } else { g.beginPath(); g.arc(x, hz - H * .6, H * .45, 0, 7); g.fill(); g.fillRect(x - H * .4, hz - H * .6, H * .8, H); } } },
    mesas: (g, w, h, hz, r, fade, c, c2, a = 200, n = 10) => { for (let i = 0; i < n; i++) { const x = (i + .3) * w / n + r() * 90, H = a * (.5 + r() * .6), q = 70 + r() * 130; g.fillStyle = c; g.beginPath(); g.moveTo(x - q * 1.25, hz + 20); g.lineTo(x - q, hz - H); g.lineTo(x + q, hz - H); g.lineTo(x + q * 1.25, hz + 20); g.fill(); g.fillStyle = c2; for (const f of [.25, .5]) g.fillRect(x - q * 1.04, hz - H * (1 - f), q * 2.08, 12); } },
    aurora: (g, w, h, hz, r, fade, cs) => cs.forEach((c, j) => { for (let x = 0; x < w; x += 6) { const t = x / w * PI2, y = hz - 380 - j * 90 + sin(t * (3 + j)) * 90, q = g.createLinearGradient(0, y - 190, 0, y + 40); q.addColorStop(0, c + '00'); q.addColorStop(.8, c + '55'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x, y - 190, 7, 230); } }),
    rays: (g, w, h, hz, r, fade, c, n = 26) => { for (let i = 0; i < n; i++) { const x = r() * w, a = 40 + r() * 110, d = (r() - .5) * 260, q = g.createLinearGradient(0, 0, 0, hz + 60); q.addColorStop(0, c + '66'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a, 0); g.lineTo(x + a * 1.6 + d, hz + 60); g.lineTo(x + d, hz + 60); g.fill(); } },
    grid: (g, w, h, hz, r, fade, c, n = 40) => { g.strokeStyle = c; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); } for (let y = 0; y < h; y += w / n) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } },
    wall: (g, w, h, hz, r, fade, c, c2, n = 24, H = 560, win) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c : c2; g.fillRect(i * w / n, hz - H, w / n + 1, H + 60); if (win) { const x = (i + .5) * w / n, q = w / n * .26; g.fillStyle = win; g.beginPath(); g.moveTo(x - q, hz - 90); g.lineTo(x - q, hz - H * .6); g.quadraticCurveTo(x, hz - H * .95, x + q, hz - H * .6); g.lineTo(x + q, hz - 90); g.fill(); } } },
    bubbles: (g, w, h, hz, r, fade, cs, n = 60, s = 40) => { for (let i = 0; i < n; i++) { g.fillStyle = cs[i % cs.length]; g.beginPath(); g.arc(r() * w, r() * hz, s * (.3 + r()), 0, 7); g.fill(); } },
    gears: (g, w, h, hz, r, fade, cs, n = 26) => { for (let i = 0; i < n; i++) { const x = 200 + r() * (w - 400), y = hz - r() * 560, q = 50 + r() * 120; g.fillStyle = cs[i % cs.length]; g.beginPath(); for (let k = 0; k < 48; k++) { const a = k / 48 * PI2, d = k % 4 < 2 ? q : q * .84; g.lineTo(x + cos(a) * d, y + sin(a) * d); } g.fill(); g.fillStyle = fade; g.beginPath(); g.arc(x, y, q * .3, 0, 7); g.fill(); } },
    hole: (g, w, h, hz, r, fade, c, c2) => { const x = w * .75, y = hz - 330; for (let i = 60; i--;) { g.strokeStyle = i % 3 ? c + '55' : c2 + '88'; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, 170 + i * 9, (170 + i * 9) * .42, -.2, 0, 7); g.stroke(); } disc(g, x, y, 150, c); O(g, x, y, 138, 138, '#07040f'); },
  };
  const hexs = c => '#' + c.toString(16).padStart(6, '0');

  /* ---- costumi ---- */
  const HATS = {
    cowboy: ([a, c, d]) => [b => { b.add('half', a, 0, .02, 0, .92, 1.1, .92, 0, 0, 0, c); b.add('dish', a, 0, .02, 0, 1.75, .8, 1.5); b.add('torus', d, 0, .1, 0, .94, .94, .7, PI / 2); }, .68, .06, .08],
    straw: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1, .8, .98, 0, 0, 0, c); b.add('cyl', a, 0, .02, 0, 1.62, .07, 1.58); b.add('torus', d, 0, .1, 0, 1.01, 1, .8, PI / 2); }, .67, .06, .08],
    cap: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1.02, .86, 1, 0, 0, 0, c); b.add('ball', c, 0, .03, -.5, .72, .1, .6); b.add('ball', d, 0, .43, 0, .14, .1, .14); b.add('ball', d, 0, .22, -.45, .26, .22, .1); }, .66, .06, .02],
    helmet: ([a, c, d]) => [b => { b.add('half', a, 0, -.06, 0, 1.1, 1.06, 1.08, 0, 0, 0, c); b.add('torus', d, 0, -.04, 0, 1.08, 1.06, .8, PI / 2); b.add('box', d, 0, .4, .02, .16, .14, .8); }, .64, .06, .06],
    miner: ([a, c, d]) => [(b, e) => { b.add('half', a, 0, 0, 0, 1.06, .9, 1.04, 0, 0, 0, c); b.add('cyl', a, 0, 0, 0, 1.22, .06, 1.22); b.add('cyl', 0x55536e, 0, .22, -.48, .32, .16, .32, PI / 2 - .2); b.add('ball', d, 0, .23, -.56, .24, .24, .1); }, .66, .06, .04],
    top: ([a, c, d]) => [b => { b.add('cyl', a, 0, .34, 0, .8, .74, .78, 0, 0, 0, c); b.add('cyl', a, 0, 0, 0, 1.26, .07, 1.2); b.add('torus', d, 0, .08, 0, .82, .8, 1, PI / 2); }, .74, .06, .06, 1],
    tricorn: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1, .8, 1); for (let i = 0; i < 3; i++) { const t = i * 2.094 + PI / 2; b.add('ball', a, cos(t) * .42, .12, sin(t) * .42, 1.1, .5, .16, 0, PI / 2 - t, 0, c); b.add('ball', d, cos(t) * .47, .3, sin(t) * .47, 1, .1, .12, 0, PI / 2 - t, 0); } b.add('ball', 0xffffff, 0, .24, -.55, .24, .22, .08); }, .68, .06, .04],
    crown: ([a, c, d]) => [b => { b.add('cyl', a, 0, .1, 0, .94, .26, .92, 0, 0, 0, c); for (let i = 0; i < 7; i++) { const t = i / 7 * PI2 - PI / 2; b.add('cone', a, cos(t) * .42, .34, sin(t) * .41, .22, .34, .22); b.add('ball', d, cos(t) * .42, .52, sin(t) * .41, .11, .11, .11); } b.add('ball', d, 0, .1, -.47, .16, .16, .08); }, .74, .06, .04],
    hood: ([a, c, d]) => [b => { b.add('head', a, 0, 0, .1, 1.14, 1, 1, 0, 0, 0, c); b.add('torus', d, 0, -.02, -.28, .98, .92, .9); b.add('cone', a, 0, .5, .3, .4, .5, .4, .7); }, .36, .06, 0],
    wizard: ([a, c, d]) => [b => { b.add('cone', a, 0, .5, .04, 1, 1.2, 1, .12, 0, 0, c); b.add('cyl', a, 0, 0, 0, 1.46, .07, 1.42); b.add('torus', d, 0, .09, 0, .98, .96, .9, PI / 2); b.add('gem', d, 0, .42, -.36, .22, .28, .1); b.add('ball', d, 0, 1.08, .12, .2, .2, .2); }, .72, .06, .06, 1],
    beanie: ([a, c, d]) => [b => { b.add('half', a, 0, -.02, 0, 1.06, .94, 1.04, 0, 0, 0, c); b.add('torus', d, 0, 0, 0, 1.03, 1.01, 1.5, PI / 2); b.add('puff', d, 0, .5, 0, .34, .34, .34); }, .64, .06, .04],
    bandana: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1.05, .8, 1.02, 0, 0, 0, c); for (let i = 0; i < 6; i++) b.add('dot', d, cos(i) * .4, .22, sin(i) * .38, .1, .1, .1); for (const s of [-1, 1]) b.add('ball', a, s * .12, -.06, .56, .16, .42, .08, .2, 0, s * .4); }, .62, .06, .08],
    horns: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1.06, .92, 1.04, 0, 0, 0, c); b.add('torus', d, 0, .02, 0, 1.04, 1.02, .9, PI / 2); for (const s of [-1, 1]) b.add('cone', d, s * .62, .36, 0, .26, .7, .26, 0, 0, s * -.55); }, .64, .06, .04],
    plume: ([a, c, d]) => [b => { b.add('half', a, 0, -.04, 0, 1.06, 1, 1.04, 0, 0, 0, c); b.add('torus', c, 0, .02, 0, 1.05, 1.03, .7, PI / 2); for (let i = 0; i < 7; i++) b.add('ball', d, 0, .52 + sin(i * .5) * .1, i * .16 - .42, .16, .46, .24); for (const s of [-1, 1]) b.add('box', a, s * .5, -.24, -.12, .08, .4, .4); }, .64, .06, .04],
    leaf: ([a, c, d]) => [b => { for (let i = 0; i < 12; i++) { const t = i / 12 * PI2; b.add('leaf', i % 2 ? a : c, cos(t) * .48, .06, sin(t) * .46, .2, .44, .14, 0, -t, .5); } b.add('torus', d, 0, 0, 0, .96, .94, .5, PI / 2); }, .68, .06, .06],
    feather: ([a, c, d]) => [b => { b.add('torus', a, 0, 0, 0, 1.03, 1, 1.1, PI / 2); for (let i = -3; i <= 3; i++) b.add('leaf', [a, c, d][abs(i) % 3], i * .15, .42 - abs(i) * .06, .06, .22, .9 - abs(i) * .1, .1, 0, 0, i * -.22); }, .7, .1, -.02, 1],
    cone: ([a, c, d]) => [b => { b.add('cone', a, 0, .44, 0, .74, 1, .74, 0, 0, 0, c); for (const y of [.2, .5]) b.add('torus', d, 0, y, 0, .66 - y * .55, .66 - y * .55, .7, PI / 2); b.add('puff', d, 0, .94, 0, .26, .26, .26); }, .78, .04, .06, 1],
    ears: ([a, c, d]) => [b => { b.add('half', a, 0, -.02, 0, 1.06, .9, 1.04, 0, 0, 0, c); for (const s of [-1, 1]) { b.add('cone', a, s * .34, .46, 0, .34, .5, .2, 0, 0, s * -.25); b.add('cone', d, s * .34, .43, -.06, .2, .34, .16, 0, 0, s * -.25); } }, .64, .06, .04],
    phones: ([a, c, d]) => [b => { b.add('torus', a, 0, -.1, 0, 1.12, 1.16, .9); for (const s of [-1, 1]) { b.add('cyl', a, s * .54, -.3, 0, .38, .2, .38, 0, 0, PI / 2); b.add('cyl', d, s * .65, -.3, 0, .24, .06, .24, 0, 0, PI / 2); } b.add('puff', c, 0, .06, .02, .9, .5, .86); }, .7, .06, .04],
    goggles: ([a, c, d]) => [b => { b.add('half', a, 0, 0, 0, 1.06, .9, 1.04, 0, 0, 0, c); b.add('torus', c, 0, .06, 0, 1.06, 1.04, .8, PI / 2); for (const s of [-1, 1]) { b.add('cyl', c, s * .2, .16, -.5, .34, .12, .3, PI / 2 - .2); b.add('ball', d, s * .2, .17, -.56, .24, .22, .08); } }, .64, .06, .04],
    glass: ([a, c, d]) => [b => { b.add('torus', a, 0, -.42, .02, .98, .94, 1.3, PI / 2); b.add('half', a, 0, .02, .1, 1.1, .8, 1, 0, 0, 0, c); for (const s of [-1, 1]) { b.add('cyl6', a, s * .4, .42, 0, .05, .5, .05, 0, 0, s * -.3); b.add('ball', d, s * .48, .68, 0, .16, .16, .16); } }, .62, .06, .04, 1],
  };
  const CHEST = {
    buttons: (b, c) => { for (const y of [.62, .44, .26]) b.add('ball', c, 0, y, -.34 - (.62 - y) * .06, .09, .09, .05); }, vest: (b, c) => { for (const s of [-1, 1]) b.add('ball', c, s * .2, .42, -.24, .24, .72, .2, -.12, 0, s * -.06); b.add('ball', c, 0, .42, .2, .66, .8, .3); },
    straps: (b, c) => { for (const s of [-1, 1]) b.add('box', c, s * .16, .45, -.3, .09, .62, .07, -.12, 0, s * -.08); }, pack: (b, c, c2 = c) => { b.add('box', c, 0, .46, .46, .56, .64, .3); b.add('box', c2, 0, .34, .64, .4, .26, .1); b.add('ball', c2, 0, .8, .46, .5, .14, .28); },
    tie: (b, c) => { b.add('ball', c, 0, .72, -.3, .14, .12, .1); b.add('ball', c, 0, .48, -.35, .14, .42, .06, -.12); }, bow: (b, c) => { for (const s of [-1, 1]) b.add('ball', c, s * .12, .76, -.31, .2, .15, .08, 0, 0, s * .3); b.add('ball', c, 0, .76, -.34, .1, .1, .08); },
    plate: (b, c, c2) => { b.add('ball', c, 0, .44, -.26, .56, .66, .2, -.12); b.add('gem', c2, 0, .48, -.38, .2, .26, .1); for (const s of [-1, 1]) b.add('ball', c, s * .36, .72, 0, .3, .26, .38); }, stripe: (b, c) => { for (const y of [.62, .42, .22]) b.add('torus', c, 0, y, 0, .7 + (.62 - y) * .08, .6 + (.62 - y) * .07, .6, PI / 2); },
    badge: (b, c) => { b.add('gem', c, .14, .56, -.31, .2, .2, .08); }, apron: (b, c) => b.add('ball', c, 0, .3, -.27, .52, .72, .2, -.1), sash: (b, c) => { b.add('torus', c, 0, .44, 0, .86, .66, .8, PI / 2, .55); }, wings: (b, c, c2) => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.add('leaf', i % 2 ? c2 : c, s * (.4 + i * .17), .76 - i * .1, .4, .24, .8 - i * .1, .1, .1, 0, s * (-.7 - i * .2)); },
    tank: (b, c, c2) => { for (const s of [-1, 1]) { b.add('cyl', c, s * .17, .46, .42, .3, .8, .3); b.add('half', c2, s * .17, .84, .42, .3, .26, .3); } }, board: (b, c, c2) => { b.add('box', c, 0, .4, .42, .4, 1.1, .09, .08, 0, .45); for (const s of [-1, 1]) b.add('cyl', c2, s * -.19, .4 + s * .45, .5, .18, .12, .18, 0, 0, PI / 2); }, shield: (b, c, c2) => { b.add('cyl', c, 0, .44, .42, .84, .1, .84, PI / 2); b.add('torus', c2, 0, .44, .46, .84, .84, .6); b.add('ball', c2, 0, .44, .5, .24, .24, .16); },
    key: (b, c) => { b.add('cyl', c, 0, .46, .5, .1, .5, .1, PI / 2); for (const s of [-1, 1]) b.add('torus', c, s * .17, .46, .76, .32, .32, .9); }, tail: (b, c) => { for (let i = 0; i < 6; i++) b.add('ball', c, 0, .08 + i * i * .02, .36 + i * .15, .28 - i * .03, .28 - i * .03, .26); }, belly: (b, c) => b.add('ball', c, 0, .38, -.24, .5, .74, .26, -.08),
  };
  const outfit = o => {
    const [coat, coat2, trim, belt, legs, shoes, hair = 0x4a2f45, skin = 0xffcba4] = o.c, H = HATS[o.hat](o.hc), out = { coat, coat2, trim, belt, legs, shoes, hair, skin, slim: !o.robe, scarf: o.scarf || null, tall: H[4] || 0, hatFn: H[0], hat: [0, H[1], H[2], H[3]], chest: b => { for (const [k, ...a] of o.on || []) CHEST[k](b, ...a); }, face: o.beard ? b => { b.add('puff', o.beard, 0, .06, -.3, .7, .42, .36); for (const s of [-1, 1]) b.add('ball', o.beard, s * .12, .2, -.45, .26, .1, .1, 0, 0, s * .3); } : o.mask ? b => { b.add('ball', o.mask, 0, .33, -.36, .84, .3, .24); eyes(b, 0, .33, -.4, -.9); } : null };
    if (o.cape) out.rib = { w: [.28, .5], len: .09, c: i => i % 12 === 0 || i > 11 ? trim : o.cape }; else if (o.scarf) out.rib = { w: [.075, .105], len: .11, c: i => i > 10 ? trim : o.scarf }; return out;
  };

  /* ---- ostacoli comuni, vestiti con i colori del quadro ---- */
  const FENCE = {
    wood: (c, c2, t) => duo(b => { for (const x of [-.7, 0, .7]) { b.add('box', c, x, .46, 0, .3, .94, .16); b.add('cone', c, x, .98, 0, .34, .24, .2); } for (const y of [.3, .7]) b.add('box', c2, 0, y, .1, 1.74, .18, .12); for (const x of [-.7, 0, .7]) b.add('dot', t, x, .7, .18, .1, .1, .06); }),
    bar: (c, c2, t) => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', c2, s * .72, .45, 0, .2, .9, .2); b.add('box', c2, s * .72, .06, 0, .3, .12, .7); e.add('ball', t, s * .72, 1.02, 0, .26, .26, .26); } for (let i = 0; i < 6; i++) b.add('box', i % 2 ? c : 0xffffff, -.65 + i * .26, .68, 0, .27, .34, .16, 0, 0, 0, .95); b.add('box', c2, 0, .3, 0, 1.4, .12, .12); }),
    stone: (c, c2, t) => duo(b => { b.add('box', c, 0, .3, 0, 1.74, .6, .6); for (const x of [-.6, 0, .6]) b.add('box', c, x, .74, 0, .42, .34, .6); b.add('box', c2, 0, .56, 0, 1.8, .12, .68); b.add('ball', t, 0, .32, .3, .26, .26, .1); }),
    hedge: (c, c2, t) => duo(b => { for (const x of [-.6, 0, .6]) b.add('puff', c, x, .42, 0, .85, .85, .7, 0, x * 5, 0, c2); for (let i = 0; i < 7; i++) b.add('dot', t, -.75 + i * .25, .5 + (i % 3) * .14, .3, .2, .2, .2); }),
    glow: (c, c2, t) => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', c2, s * .74, .46, 0, .26, .96, .26); b.add('ball', t, s * .74, .98, 0, .32, .26, .32); } for (const y of [.28, .54, .8]) e.add('cyl', c, 0, y, 0, .13, 1.42, .13, 0, 0, PI / 2); }),
    pipe: (c, c2, t) => duo(b => { b.add('cyl', c, 0, .5, 0, .52, 1.6, .52, 0, 0, PI / 2); for (const s of [-1, 1]) { b.add('cyl', c2, s * .68, .5, 0, .72, .2, .72, 0, 0, PI / 2); b.add('box', c2, s * .4, .14, 0, .2, .3, .5); } b.add('torus', t, 0, .84, 0, .5, .5, .8, PI / 2); }),
  };
  const ROPE = {
    rope: (c, c2, t, p) => b => { b.add('rope', c, 0, 1.94, 0, 1, 1, 1, 0, 0, 0, c2); for (const x of [-1.75, -.6, .6, 1.75]) b.add('leaf', t, x, 1.5, .1, .3, .7, .1); },
    beam: (c, c2) => b => { for (let i = 0; i < 9; i++) b.add('box', i % 2 ? c : c2, -2.4 + i * .6, 2, 0, .61, .62, .5, 0, 0, 0, .92); },
    glow: (c, c2, t) => (b, e) => { e.add('cyl', c, 0, 1.92, 0, .56, 5, .56, 0, 0, PI / 2); for (let i = -2; i <= 2; i++) e.add('torus', t, i * .95, 1.92, 0, .9, .9, .6, 0, PI / 2); },
    log: (c, c2, t) => b => { b.add('cyl', c, 0, 1.98, 0, .66, 5.2, .66, 0, 0, PI / 2, c2); for (const x of [-1.6, 0, 1.6]) b.add('torus', t, x, 1.98, 0, .72, .72, 1.2, 0, PI / 2); },
    flags: (c, c2, t) => b => { b.add('cyl6', t, 0, 2.3, 0, .1, 5.3, .1, 0, 0, PI / 2); for (let i = 0; i < 9; i++) b.add('cone', i % 2 ? c : c2, -2.3 + i * .575, 1.92, 0, .62, .85, .12, PI); b.add('box', c, 0, 2.2, 0, 5.2, .24, .16); },
  };
  const skin = (w, o) => {
    const [c, c2, t] = o.c, posts = b => { for (const s of [-1, 1]) { b.add('cyl', c, s * 2.72, 1.5, 0, .5, 3.1, .5, 0, 0, 0, c2); b.add('ball', t, s * 2.72, 3.15, 0, .66, .6, .66); } };
    return {
      fence: () => FENCE[o.fence || 'wood'](...(o.fc || o.c)), rope: () => duo((b, e) => { posts(b); ROPE[o.rope || 'rope'](...(o.rc || o.c))(b, e); }),
      spikes: rising(b => { b.add('box', c2, 0, .05, 0, 1.62, .14, 1.55); for (const z of [-.78, .78]) b.add('box', t, 0, .08, z, 1.68, .16, .15); }, (b, e) => grid9((x, z, i) => (o.sg ? e : b).add(o.sg ? 'gem' : 'cone', (o.sc || [0xffffff, c2])[0], x, .44, z, .32, .88, .32, 0, i, 0, (o.sc || [0xffffff, c2])[1]))),
      log: swinging((b, e) => { both(k => { b.add('cyl', c, k * 3.1, 2.8, 0, .46, 6, .46, 0, 0, 0, c2); b.add('ball', t, k * 3.1, 5.95, 0, .7, .7, .7); }); b.add('box', c, 0, 5.85, 0, 6.6, .46, .56); }, (b, e) => { b.add('cyl6', c2, 0, -1.9, 0, .14, 3.8, .14); b.add('ball', t, 0, -3.8, 0, .4, .3, .4); K.up(w.pend, -5.6, w.pk || 1)(b, e, rng(3)); }),
    };
  };

  /* ---- musica: quattro battute costruite da un seme, sempre uguali ---- */
  const SCL = { major: [0, 2, 4, 7, 9], minor: [0, 3, 5, 7, 10], east: [0, 1, 4, 7, 8], dark: [0, 2, 3, 7, 8], dream: [0, 2, 4, 7, 11], blues: [0, 3, 5, 6, 10], fight: [0, 1, 5, 7, 10] };
  const tune = seed => { const r = rng(seed), RH = [[0, 2, 3, 5, 6, 8, 10, 11, 12, 14], [0, 3, 4, 6, 8, 11, 12, 14], [0, 2, 4, 6, 7, 8, 10, 12], [0, 1, 2, 4, 6, 8, 9, 10, 12, 14]], rh = RH[floor(r() * 4)], bar = c => { const q = []; let n = c; for (const i of rh) { q[i] = n; n = max(3, min(13, n + [-2, -1, -1, 1, 1, 2][floor(r() * 6)])); if (i % 8 === 6) n = c + [0, 2, 3][floor(r() * 3)]; } q.length = 16; return q; }, A = bar(5), B = bar(10), C = bar(8); C[12] = 5; for (let i = 13; i < 16; i++) delete C[i]; return [A, A.map((n, i) => i > 9 ? n + 2 : n), B, C]; };

  /* ---- montaggio ---- */
  const LANGS = ['it', 'en', 'fr'], WORD = ['Quadro ', 'Stage ', 'Tableau '], SEP = [': ', ': ', ' : '];
  const worlds = packs.flatMap(p => p(K));
  worlds.forEach((w, j) => {
    const id = w.id, i = E.LEVELS.length, c = w.c, blk = j / 10 | 0, q = (j % 10) / 9, th = id, kinds = Object.keys(w.k), n = 14 + (j % 10 > 3) + (j % 10 > 7), seed = 1201 + j * 113, r = rng(seed + 5);
    LANGS.forEach((l, k) => { E.STR[l][id] = WORD[k] + (i + 1) + SEP[k] + w.n[k]; });
    const v0 = [15, 15.4, 15.8, 16.2][blk] + q * [1.2, 1.4, 1.2, 1.8][blk], v1 = [19.8, 20.4, 20.8, 21.6][blk] + q * [1.8, 2.2, 2.2, 2.9][blk];
    E.LEVELS.push({ id, theme: th, seed, speed: [v0, v1], gap: [21.5 + q, 17.4 + q * .6], hard: .9, pad: true, outfit: id, blocks: [0, 1, 2].map(k => id + k), mech: blk + 1, fx: w.fx || {},
      segs: Array.from({ length: n }, (_, k) => [id + kinds[k % kinds.length], k === n - 1 ? 106 : 82 + (k * 5 + j * 3) % 15, k === n - 1 ? 0 : E.TURNS[j]?.[k] === 'L' ? -1 : 1, k % 5 === 3 ? 0 : (k % 2 ? -1 : 1) * [.5, .7, .8, .6, .75][(k + j) % 5], k % 5 === 3 ? .5 : 0]) });
    kinds.forEach((k, m) => { floorTex[id + k] = floorOf(w.k[k].f, seed + m); });
    const wall = c.wall || [c.edge, c.dark, c.dark, c.mark, 0xffd84a];
    E.THEME[th] = { fog: c.fog, near: c.near || 42, far: c.far || 140, bg: c.bg || c.fog, hemi: [c.up || 0xfff8ee, c.low || c.fog, c.amb || 2.1], sun: [c.sun || 0xfff0d8, c.sunk || 2], dust: c.dust || 0xffffff, edge: c.edge, dark: c.dark, wall, wet: c.wet || [0xffffff, c.fog], step: c.step || 0xffffff, mark: c.mark, dv: c.dv ?? -.5, ui: w.ui, ...(c.sea ? { water: c.sea } : {}) };
    E.SKY[th] = () => dome(w.sky[0].map((s, k, a) => k === a.length - 1 ? [.5, s] : [[0, .3, .43][k], s]).concat([[1, w.under || w.sky[0].at(-1)]]), (g, W2, h, hz) => { const r = rng(seed + 9), fade = w.sky[0].at(-1); for (const [k, ...a] of w.sky.slice(1)) SK[k](g, W2, h, hz, r, fade, ...a); });
    E.OUTFITS[id] = outfit(w.hero); w.obs.forEach((f, k) => { E.OB[id + k] = { kind: 'block', d: .6, make: () => duo((b, e) => f(b, e, rng(k + 2))) }; }); E.SKIN[th] = skin(w, w.bar);
    E.PADC[th] = w.pad || [c.mark, c.edge, 0xffffff, w.bar.c[1]]; E.padPost[th] = (b, k) => { b.add('cyl', w.bar.c[0], k * 2.85, .55, 0, .4, 1.2, .4); b.add('ball', w.bar.c[2], k * 2.85, 1.3, 0, .55, .55, .55); };
    E.lazyChaser[th] = () => duo((b, e) => w.chase(new At(b).set(0, 0, 0, 1, PI), new At(e).set(0, 0, 0, 1, PI), rng(4))); const m = w.mus; E.ROOT[th] = m[0]; E.BPM[th] = m[1]; E.SCALES[th] = SCL[m[2]]; E.TUNES[th] = tune(m[3] || seed); if (m[4]) E.saw.add(th);
    E.SCN[th] = [(S, b, e, r, kind) => {
      const q = w.k[kind.slice(id.length)], put = putter(b, e, r), y0 = w.y ?? -2.2; edges(S, b, c.edge2 || c.mark);
      const list = f => Array.isArray(f) ? f : [f];
      if (S.i === 0) both(k => { put(list(q.mid)[0], k * 7, y0, 9, 1.4, 0); put(list(q.near)[0], k * (q.x || 4.4), q.y ?? -.3, 6, 1, 0); });
      if (q.near) every(S, HW + 2, q.step || 5, (s, i) => both(k => { const f = list(q.near), u = f[(i + (k > 0 ? 0 : q.sym ? 0 : 1)) % f.length]; put(u, k * (q.x || 4.4), q.y ?? -.3, -s, q.kk || 1, q.turn ? k * -PI / 2 : 0); }), q.end || 6);
      if (q.over) every(S, HW + (q.o0 || 7), q.ostep || 14, (s, i) => { const f = list(q.over); put(f[i % f.length], 0, 0, -s, 1, 0); }, 14);
      if (q.mid) every(S, 11, q.mstep || 9, s => both(k => { const f = list(q.mid); put(f[floor(r() * f.length)], k * ((q.mx || 9) + r() * 5), y0, -s - r() * 2, (q.mk || 1.2) + r() * .5, q.mturn ? k * -PI / 2 : (r() - .5) * .8); }), 11);
      if (q.far || w.far) every(S, 26, 25, s => both(k => put(q.far || w.far, k * (21 + r() * 7), y0, -s - r() * 6, 1.7 + r() * .9, (r() - .5) * .6)), 26);
    }, (b, e, r, L) => {
      const put = putter(b, e, r), z = -(L + 15); checker(b, L, 0xffffff, c.mark); put(K.arch(w.bar.c[0], w.bar.c[2], 7.6, 6, .8), 0, 0, -(L - 8), 1, 0); both(k => put(K.flag(w.bar.c[2]), k * 3.8, 5.8, -(L - 8), .7, 0));
      b.add('cyl', c.edge, 0, -.75, z + 2, 22, 1.2, 18, 0, 0, 0, c.dark); put(w.end, 0, -.1, z - 1, w.ek || 1.8, 0); const f = w.k[kinds[0]]; both(k => { put([].concat(f.mid)[0], k * 9, -.2, z + 3, 1.5, 0); put([].concat(f.near)[0], k * 5.4, -.1, z + 7, 1.2, 0); });
    }];
  });
  return worlds;
}
