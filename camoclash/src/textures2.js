import { col } from './textures.js';

/* extra procedural textures for the second set of maps (all drawn from scratch with the canvas 2D API) */
function mk(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function speckle(g, w, h, R, count, alpha = 0.06, size = 3) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = R() < 0.5 ? `rgba(0,0,0,${alpha})` : `rgba(255,255,255,${alpha})`;
    g.fillRect(R() * w, R() * h, 1 + R() * size, 1 + R() * size);
  }
}
const frame = (g, w, h, gold = 0xb98a3c, dark = 0x5a3d12) => {
  g.lineWidth = 12; g.strokeStyle = col(gold); g.strokeRect(0, 0, w, h);
  g.lineWidth = 3; g.strokeStyle = col(dark); g.strokeRect(10, 10, w - 20, h - 20);
};

export const TX2 = {
  /* ---------- walls and floors ---------- */
  damask(R, bg, fg) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(bg); g.fillRect(0, 0, w, h);
      g.fillStyle = col(fg, 1, 0.55);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const cx = x * 64 + 32 + (y % 2) * 0, cy = y * 64 + 32;
        g.beginPath(); g.moveTo(cx, cy - 22); g.quadraticCurveTo(cx + 18, cy - 4, cx, cy + 22); g.quadraticCurveTo(cx - 18, cy - 4, cx, cy - 22); g.fill();
        g.fillRect(cx - 2, cy - 30, 4, 60); g.fillRect(cx - 14, cy - 2, 28, 4);
      }
      speckle(g, w, h, R, 1200, 0.06, 3);
    });
  },
  cobble(R, base = 0x6a6a70) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(0x1a1a1e); g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        g.fillStyle = col(base, 0.7 + R() * 0.5);
        const ox = (y % 2) * 32 + R() * 4, oy = R() * 4;
        g.beginPath(); g.roundRect(x * 64 + ox + 3, y * 64 + oy + 3, 58, 58, 14); g.fill();
      }
      speckle(g, w, h, R, 900, 0.07, 3);
    });
  },
  raked(R) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(0xe6dcc4); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 24; i++) {
        g.strokeStyle = i % 2 ? 'rgba(120,100,70,0.35)' : 'rgba(255,255,255,0.55)'; g.lineWidth = 3;
        g.beginPath(); for (let x = 0; x <= w; x += 16) { const y = i * 21.3 + Math.sin(x / 70 + i * 0.4) * 6; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      }
      speckle(g, w, h, R, 1200, 0.06, 2);
    });
  },
  bamboo(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xd9d08a); g.fillRect(0, 0, w, h);
      for (let x = 0; x < 8; x++) {
        const c = 0x9ab04a;
        g.fillStyle = col(c, 0.85 + R() * 0.3); g.fillRect(x * 32 + 2, 0, 28, h);
        g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x * 32 + 6, 0, 5, h);
        g.fillStyle = col(0x5a6a22); for (let y = 30 + R() * 30; y < h; y += 70 + R() * 20) g.fillRect(x * 32, y, 32, 5);
      }
    });
  },
  shoji(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xfaf3df); g.fillRect(0, 0, w, h);
      speckle(g, w, h, R, 700, 0.04, 3);
      g.strokeStyle = col(0x6a4a2a); g.lineWidth = 6;
      for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
    });
  },
  road(R) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(0x35353a); g.fillRect(0, 0, w, h); speckle(g, w, h, R, 2500, 0.08, 3);
      g.fillStyle = col(0xe8c23a); for (let y = 0; y < h; y += 128) g.fillRect(w / 2 - 6, y + 20, 12, 70);
      g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(14, 0, 6, h); g.fillRect(w - 20, 0, 6, h);
      g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(R() * w, R() * h, 30 + R() * 40, 8 + R() * 14, R() * 3, 0, 7); g.fill(); }
    });
  },
  plate(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0x5a5f66); g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        g.save(); g.translate(x * 32 + 16, y * 32 + 16); g.rotate(((x + y) % 2 ? 1 : -1) * 0.75);
        g.fillStyle = col(0x8a9098); g.fillRect(-11, -3, 22, 6); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-11, 3, 22, 2); g.restore();
      }
      speckle(g, w, h, R, 500, 0.06, 3);
    });
  },
  facade(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0x7a4a3a); g.fillRect(0, 0, w, h);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) { g.fillStyle = col(0x8a5a46, 0.8 + R() * 0.4); g.fillRect(x * 44 + (y % 2) * 22 - 22, y * 16, 42, 14); }
      for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) {
        const lit = R() < 0.55;
        g.fillStyle = col(0x2a1a14); g.fillRect(x * 86 + 14, y * 120 + 22, 62, 86);
        g.fillStyle = lit ? col(0xffc860) : col(0x3a4a6a); g.fillRect(x * 86 + 20, y * 120 + 28, 50, 74);
        g.fillStyle = col(0x2a1a14); g.fillRect(x * 86 + 43, y * 120 + 28, 4, 74); g.fillRect(x * 86 + 20, y * 120 + 62, 50, 4);
      }
      speckle(g, w, h, R, 700, 0.06, 3);
    });
  },
  sunset() {
    return mk(256, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, col(0x4a2a6a)); gr.addColorStop(0.55, col(0xe8704a)); gr.addColorStop(1, col(0xffc070));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
  },
  skyday() {
    return mk(128, 128, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col(0x8ac8f0)); gr.addColorStop(1, col(0xe8f6ff));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.8)';
      for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(20 + i * 24, 60 + (i % 2) * 20, 26, 9, 0, 0, 7); g.fill(); }
    });
  },
  canopy(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0x14401e); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        g.fillStyle = col(R() < 0.5 ? 0x1f6a2c : 0x2f8a3a, 0.6 + R() * 0.6, 0.85);
        g.save(); g.translate(R() * w, R() * h); g.rotate(R() * 6.28); g.beginPath(); g.ellipse(0, 0, 8 + R() * 22, 4 + R() * 8, 0, 0, 7); g.fill(); g.restore();
      }
    });
  },
  meadow(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0x86c86a); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 400; i++) { g.fillStyle = col(0x86c86a, 0.75 + R() * 0.5, 0.7); g.beginPath(); g.arc(R() * w, R() * h, 2 + R() * 8, 0, 7); g.fill(); }
      const fl = [0xffffff, 0xffd93d, 0xff8fb8, 0xb59bff];
      for (let i = 0; i < 40; i++) { g.fillStyle = col(fl[Math.floor(R() * fl.length)]); const x = R() * w, y = R() * h; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); g.fillStyle = col(0xffd93d); g.beginPath(); g.arc(x, y, 1.4, 0, 7); g.fill(); }
    });
  },
  snow(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xeef4ff); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(150,180,230,${0.1 + R() * 0.15})`; g.beginPath(); g.ellipse(R() * w, R() * h, 6 + R() * 22, 3 + R() * 8, 0, 0, 7); g.fill(); }
      for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(R() * w, R() * h, 2, 2); }
    });
  },
  egg(R, base = 0xffb3d1) {
    const pal = [0xffd93d, 0x7be0ff, 0xffffff, 0xb59bff, 0x8be08a];
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(base); g.fillRect(0, 0, w, h);
      const m = Math.floor(R() * 3);
      for (let r = 0; r < 6; r++) {
        g.fillStyle = col(pal[Math.floor(R() * pal.length)]);
        const y = r * 44 + 10;
        if (m === 0) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + (x / 32 % 2 ? 26 : 0)); for (let x = w; x >= 0; x -= 32) g.lineTo(x, y + 14 + (x / 32 % 2 ? 26 : 0)); g.fill(); }
        else if (m === 1) { for (let x = 0; x < w; x += 36) { g.beginPath(); g.arc(x + (r % 2) * 18, y + 14, 9, 0, 7); g.fill(); } }
        else { g.fillRect(0, y, w, 12); }
      }
      speckle(g, w, h, R, 300, 0.04, 2);
    });
  },
  tartan(R, c1, c2) {
    return mk(128, 128, (g, w, h) => {
      g.fillStyle = col(c1); g.fillRect(0, 0, w, h);
      g.fillStyle = col(c2, 1, 0.7); for (let i = 0; i < 4; i++) { g.fillRect(i * 32 + 8, 0, 8, h); g.fillRect(0, i * 32 + 8, w, 8); }
      g.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 32 + 22, 0, 2, h); g.fillRect(0, i * 32 + 22, w, 2); }
    });
  },
  web() {
    return mk(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = 'rgba(235,235,245,0.9)'; g.lineWidth = 2;
      for (let i = 0; i < 8; i++) { const a = (i / 7) * Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 340, Math.sin(a) * 340); g.stroke(); }
      for (let r = 40; r < 260; r += 36) { g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 7) * Math.PI / 2, x = Math.cos(a) * r, y = Math.sin(a) * r; i ? g.quadraticCurveTo(Math.cos(a - 0.1) * r * 0.82, Math.sin(a - 0.1) * r * 0.82, x, y) : g.moveTo(x, y); } g.stroke(); }
    });
  },

  /* ---------- wall decorations ---------- */
  portrait(R) {
    return mk(192, 256, (g, w, h) => {
      g.fillStyle = col(0x1a1418); g.fillRect(0, 0, w, h);
      const gr = g.createRadialGradient(w / 2, h * 0.4, 10, w / 2, h * 0.4, 130); gr.addColorStop(0, col(0x5a4a3a)); gr.addColorStop(1, col(0x120e10));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = col([0x2a2a3a, 0x3a1a1a, 0x1a2a2a][Math.floor(R() * 3)]); g.beginPath(); g.moveTo(20, h); g.quadraticCurveTo(w / 2, h * 0.5, w - 20, h); g.fill();
      g.fillStyle = col(0xe6d3b8); g.beginPath(); g.ellipse(w / 2, h * 0.42, 34, 46, 0, 0, 7); g.fill();
      g.fillStyle = col(0x120e10); g.fillRect(w / 2 - 20, h * 0.4, 12, 3); g.fillRect(w / 2 + 8, h * 0.4, 12, 3); g.fillRect(w / 2 - 12, h * 0.55, 24, 3);
      g.fillStyle = col(0x2a2030); g.beginPath(); g.ellipse(w / 2, h * 0.3, 38, 22, 0, Math.PI, 0); g.fill();
      frame(g, w, h, 0x7a6a3a, 0x2a2010);
    });
  },
  wreath() {
    return mk(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { const a = i / 70 * 6.28; g.fillStyle = col(i % 2 ? 0x1f7a3a : 0x2f9a4a); g.beginPath(); g.ellipse(128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80, 22, 10, a + 1.57, 0, 7); g.fill(); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; g.fillStyle = col(0xd8142e); g.beginPath(); g.arc(128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80, 7, 0, 7); g.fill(); }
      g.fillStyle = col(0xd8142e); g.beginPath(); g.moveTo(128, 210); g.lineTo(90, 250); g.lineTo(128, 232); g.lineTo(166, 250); g.fill();
      g.beginPath(); g.arc(128, 214, 12, 0, 7); g.fill();
    });
  },
  stocking(R) {
    return mk(128, 192, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = col(0xd8142e); g.beginPath(); g.moveTo(34, 10); g.lineTo(84, 10); g.lineTo(84, 110); g.quadraticCurveTo(120, 130, 108, 168); g.quadraticCurveTo(70, 190, 40, 150); g.lineTo(34, 110); g.fill();
      g.fillStyle = col(0xffffff); g.fillRect(28, 6, 62, 24);
      g.fillStyle = col(0x2f9a4a); g.beginPath(); g.arc(50, 70, 8, 0, 7); g.fill(); g.beginPath(); g.arc(68, 90, 8, 0, 7); g.fill();
    });
  },
  eggPoster(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xfff5c8); g.fillRect(0, 0, w, h);
      const pal = [0xff8fb8, 0x7be0ff, 0xffd93d, 0xb59bff, 0x8be08a];
      for (let i = 0; i < 5; i++) { const x = 30 + i * 48, y = 60 + (i % 2) * 70; g.fillStyle = col(pal[i]); g.beginPath(); g.ellipse(x, y + 40, 26, 34, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x - 26, y + 34, 52, 8); }
      g.fillStyle = col(0x8be08a); g.fillRect(0, 200, w, 56);
      g.lineWidth = 8; g.strokeStyle = col(0xff8fb8); g.strokeRect(4, 4, w - 8, h - 8);
    });
  },
  kakemono(R) {
    return mk(160, 320, (g, w, h) => {
      g.fillStyle = col(0xe8dcc0); g.fillRect(0, 0, w, h);
      g.fillStyle = col(0x7a2a2a); g.fillRect(0, 0, w, 20); g.fillRect(0, h - 20, w, 20);
      g.strokeStyle = col(0x1a1a1a); g.lineWidth = 12; g.lineCap = 'round';
      g.beginPath(); g.arc(w / 2, 120, 42, 0.5, 5.8); g.stroke();
      g.fillStyle = 'rgba(30,30,30,0.5)'; g.beginPath(); g.moveTo(20, 270); g.lineTo(60, 220); g.lineTo(80, 240); g.lineTo(110, 200); g.lineTo(140, 270); g.fill();
      g.fillStyle = col(0xd8142e); g.fillRect(w - 38, 286, 16, 16);
    });
  },
  jungleMural(R) {
    return mk(256, 192, (g, w, h) => {
      g.fillStyle = col(0x2f6a30); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 30; i++) { g.fillStyle = col(0x4aa040, 0.6 + R() * 0.7); g.beginPath(); g.ellipse(R() * w, R() * h, 18, 7, R() * 6, 0, 7); g.fill(); }
      g.fillStyle = col(0xe8c23a); g.beginPath(); g.arc(w / 2, h / 2, 34, 0, 7); g.fill();
      g.fillStyle = col(0x2a1a0a); g.fillRect(w / 2 - 18, h / 2 - 10, 10, 8); g.fillRect(w / 2 + 8, h / 2 - 10, 10, 8); g.fillRect(w / 2 - 14, h / 2 + 12, 28, 6);
      frame(g, w, h, 0x6a4a22, 0x2a1a0a);
    });
  },
  actionPoster(R) {
    return mk(256, 320, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col(0x1a1a3a)); gr.addColorStop(0.6, col(0xff7a2a)); gr.addColorStop(1, col(0xffd060));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = col(0xffe08a); g.beginPath(); g.arc(w / 2, 210, 70, 0, 7); g.fill();
      g.fillStyle = col(0xff4a1a); g.beginPath(); g.arc(w / 2, 214, 46, 0, 7); g.fill();
      g.fillStyle = col(0x0a0a14); g.fillRect(40, 230, 36, 90); g.fillRect(180, 230, 36, 90); g.beginPath(); g.arc(58, 220, 15, 0, 7); g.fill(); g.beginPath(); g.arc(198, 220, 15, 0, 7); g.fill();
      g.fillRect(76, 250, 40, 6); g.fillRect(140, 250, 40, 6);
      g.fillStyle = col(0xffffff); for (let i = 0; i < 40; i++) g.fillRect(R() * w, R() * 120, 2, 2);
      g.lineWidth = 8; g.strokeStyle = col(0xffd060); g.strokeRect(4, 4, w - 8, h - 8);
    });
  },
  graffiti(R) {
    return mk(256, 192, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const pal = [0xff2f92, 0x2ff3ff, 0xfff02f, 0x8cff3a];
      for (let i = 0; i < 5; i++) { g.strokeStyle = col(pal[i % 4]); g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(20 + R() * 40, 30 + i * 30); g.bezierCurveTo(80, R() * h, 150, R() * h, 230, 30 + R() * 130); g.stroke(); }
    });
  },

  /* ---------- paintings: our own simplified versions of famous works, all far out of copyright ---------- */
  monaLisa() {
    return mk(192, 256, (g, w, h) => {
      let gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col(0xa8b890)); gr.addColorStop(0.5, col(0x7a8a5a)); gr.addColorStop(1, col(0x4a4a2a));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = col(0x8aa0a0, 1, 0.8); g.lineWidth = 5; g.beginPath(); g.moveTo(0, 110); g.bezierCurveTo(50, 90, 90, 130, 192, 100); g.stroke();
      g.fillStyle = col(0x3a2a1a); g.beginPath(); g.moveTo(40, 256); g.lineTo(46, 90); g.quadraticCurveTo(96, 20, 146, 90); g.lineTo(152, 256); g.fill();
      g.fillStyle = col(0x2a2418); g.beginPath(); g.moveTo(30, 256); g.quadraticCurveTo(96, 150, 162, 256); g.fill();
      g.fillStyle = col(0xe0b88a); g.beginPath(); g.ellipse(96, 98, 30, 40, 0, 0, 7); g.fill(); g.fillRect(86, 130, 20, 30);
      g.fillStyle = col(0x6a3a2a); g.fillRect(80, 92, 10, 3); g.fillRect(102, 92, 10, 3); g.fillRect(86, 114, 20, 3);
      g.fillStyle = col(0xe0b88a); g.beginPath(); g.ellipse(70, 232, 22, 12, 0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(120, 236, 22, 12, -0.2, 0, 7); g.fill();
      frame(g, w, h);
    });
  },
  greatWave() {
    return mk(256, 192, (g, w, h) => {
      g.fillStyle = col(0xf3e6bf); g.fillRect(0, 0, w, h);
      g.fillStyle = col(0xd8c28a); g.fillRect(0, 0, w, 40);
      g.fillStyle = col(0x3a5a8a); g.beginPath(); g.moveTo(0, h); g.lineTo(0, 140); g.quadraticCurveTo(60, 120, 90, 80); g.quadraticCurveTo(130, 20, 190, 36); g.quadraticCurveTo(160, 40, 160, 70); g.quadraticCurveTo(190, 70, 210, 110); g.lineTo(256, 130); g.lineTo(256, h); g.fill();
      g.fillStyle = col(0x1f3a6a); g.beginPath(); g.moveTo(0, h); g.lineTo(0, 165); g.quadraticCurveTo(80, 135, 130, 150); g.quadraticCurveTo(190, 160, 256, 150); g.lineTo(256, h); g.fill();
      g.fillStyle = col(0xffffff); for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(168 + i * 9, 34 + (i % 2) * 8 + i * 3, 5, 0, 7); g.fill(); }
      g.fillStyle = col(0x6a7a9a); g.beginPath(); g.moveTo(190, 118); g.lineTo(224, 96); g.lineTo(256, 118); g.fill();
      frame(g, w, h, 0x4a3a22, 0x1a1208);
    });
  },
  starryNight(R) {
    return mk(256, 192, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col(0x1a2a6a)); gr.addColorStop(1, col(0x3a6a9a));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.lineWidth = 3;
      for (let k = 0; k < 14; k++) { g.strokeStyle = col(k % 2 ? 0x8ab0e0 : 0x2a4a9a, 1, 0.8); g.beginPath(); for (let x = 0; x <= w; x += 6) { const y = 40 + k * 7 + Math.sin(x / 22 + k) * 12; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.fillStyle = col(0xffe36a); [[40, 30], [100, 22], [160, 40], [210, 24], [70, 60]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.strokeStyle = col(0xffe36a, 1, 0.5); g.beginPath(); g.arc(x, y, 13, 0, 7); g.stroke(); });
      g.fillStyle = col(0xfff0a0); g.beginPath(); g.arc(224, 30, 14, 0, 7); g.fill(); g.fillStyle = col(0x2a4a9a); g.beginPath(); g.arc(230, 26, 12, 0, 7); g.fill();
      g.fillStyle = col(0x1a1a14); g.beginPath(); g.moveTo(40, h); g.quadraticCurveTo(10, 100, 36, 50); g.quadraticCurveTo(60, 100, 56, h); g.fill();
      g.fillStyle = col(0x2a3a4a); g.fillRect(80, 150, 170, 42); g.fillStyle = col(0xffd060); for (let i = 0; i < 6; i++) g.fillRect(96 + i * 26, 160, 8, 10);
      frame(g, w, h);
    });
  },
  scream() {
    return mk(256, 192, (g, w, h) => {
      for (let i = 0; i < 6; i++) { g.fillStyle = col([0xe84a2a, 0xf0a030, 0xe8704a, 0x3a5a8a, 0x2a4a7a, 0x1a2a5a][i]); g.beginPath(); g.moveTo(0, i * 22); for (let x = 0; x <= w; x += 8) g.lineTo(x, i * 22 + 14 + Math.sin(x / 18 + i) * 10); g.lineTo(w, i * 22 + 50); g.lineTo(0, i * 22 + 50); g.fill(); }
      g.fillStyle = col(0x3a3a2a); g.beginPath(); g.moveTo(0, h); g.lineTo(0, 150); g.lineTo(w, 110); g.lineTo(w, h); g.fill();
      g.fillStyle = col(0x14141a); g.beginPath(); g.moveTo(150, 170); g.quadraticCurveTo(160, 100, 172, 80); g.quadraticCurveTo(186, 100, 194, 170); g.fill();
      g.fillStyle = col(0xe8d8a8); g.beginPath(); g.ellipse(172, 74, 11, 16, 0, 0, 7); g.fill();
      g.fillStyle = col(0x14141a); g.beginPath(); g.ellipse(172, 80, 4, 6, 0, 0, 7); g.fill(); g.fillRect(166, 68, 3, 4); g.fillRect(175, 68, 3, 4);
      frame(g, w, h, 0x3a2a1a, 0x120c06);
    });
  },
  pearlGirl() {
    return mk(192, 256, (g, w, h) => {
      g.fillStyle = col(0x120e10); g.fillRect(0, 0, w, h);
      g.fillStyle = col(0xe0b88a); g.beginPath(); g.ellipse(96, 118, 36, 46, 0, 0, 7); g.fill();
      g.fillStyle = col(0x2a5aa8); g.beginPath(); g.ellipse(96, 66, 42, 28, 0, Math.PI, 0); g.fill(); g.fillRect(54, 64, 84, 14);
      g.fillStyle = col(0xe8c23a); g.beginPath(); g.moveTo(138, 70); g.quadraticCurveTo(170, 90, 150, 160); g.lineTo(130, 130); g.fill();
      g.fillStyle = col(0x6a3a2a); g.fillRect(80, 112, 10, 3); g.fillRect(104, 112, 10, 3); g.fillRect(88, 140, 20, 4);
      g.fillStyle = col(0xf2f2ee); g.beginPath(); g.arc(62, 142, 6, 0, 7); g.fill();
      g.fillStyle = col(0x8a6a3a); g.beginPath(); g.moveTo(30, h); g.quadraticCurveTo(96, 170, 162, h); g.fill();
      frame(g, w, h, 0x7a6a3a, 0x2a2010);
    });
  },
  kiss() {
    return mk(192, 256, (g, w, h) => {
      g.fillStyle = col(0x8a6a22); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { g.fillStyle = col(0xe8c23a, 0.7 + (i % 5) * 0.08, 0.9); g.beginPath(); g.arc((i * 37) % w, (i * 53) % 110, 3 + (i % 4), 0, 7); g.fill(); }
      g.fillStyle = col(0xe8c23a); g.beginPath(); g.moveTo(30, h); g.quadraticCurveTo(40, 100, 96, 60); g.quadraticCurveTo(150, 100, 162, h); g.fill();
      g.fillStyle = col(0x1a1a1a); for (let i = 0; i < 9; i++) g.fillRect(60 + (i % 3) * 22, 150 + Math.floor(i / 3) * 24, 14, 14);
      g.fillStyle = col(0xc8421a); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(110 + (i % 3) * 14, 170 + Math.floor(i / 3) * 24, 6, 0, 7); g.fill(); }
      g.fillStyle = col(0xe0b88a); g.beginPath(); g.ellipse(86, 72, 18, 22, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(112, 78, 14, 18, 0.3, 0, 7); g.fill();
      g.fillStyle = col(0x3a2a1a); g.beginPath(); g.ellipse(84, 58, 22, 14, 0, Math.PI, 0); g.fill();
      frame(g, w, h, 0x7a5a22, 0x2a1a08);
    });
  },
  waterLilies(R) {
    return mk(256, 192, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, col(0x5a9ab8)); gr.addColorStop(1, col(0x2a6a5a));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 18; i++) { g.fillStyle = col([0x3a8a4a, 0x4aa060, 0x2a7a5a][i % 3], 1, 0.9); g.beginPath(); g.ellipse(R() * w, 30 + R() * (h - 40), 24 + R() * 24, 8 + R() * 8, 0, 0, 7); g.fill(); }
      for (let i = 0; i < 9; i++) { g.fillStyle = col(i % 2 ? 0xff9ac8 : 0xffffff); g.beginPath(); g.arc(R() * w, 30 + R() * (h - 50), 6 + R() * 4, 0, 7); g.fill(); }
      frame(g, w, h, 0x8a7a4a, 0x2a2210);
    });
  },
  sunflowers() {
    return mk(192, 256, (g, w, h) => {
      g.fillStyle = col(0xe8d070); g.fillRect(0, 0, w, h);
      g.fillStyle = col(0xc8a030); g.fillRect(0, 190, w, 66);
      g.fillStyle = col(0xd8a02a); g.beginPath(); g.moveTo(66, 256); g.lineTo(72, 170); g.lineTo(120, 170); g.lineTo(126, 256); g.fill();
      g.strokeStyle = col(0x5a7a22); g.lineWidth = 5;
      [[96, 60], [60, 90], [132, 96], [96, 120], [72, 130]].forEach(([x, y]) => {
        g.beginPath(); g.moveTo(96, 170); g.lineTo(x, y); g.stroke();
        g.fillStyle = col(0xf0b020); for (let a = 0; a < 12; a++) { g.beginPath(); g.ellipse(x + Math.cos(a / 12 * 6.28) * 18, y + Math.sin(a / 12 * 6.28) * 18, 10, 5, a / 12 * 6.28, 0, 7); g.fill(); }
        g.fillStyle = col(0x5a3a14); g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
      });
      frame(g, w, h, 0x8a6a22, 0x2a1a08);
    });
  },
};

/* open-air terrain: soft blotches of colour, optional flowers / stepping stones / leaves */
TX2.terrain = function (R, o) {
  return mk(512, 512, (g, w, h) => {
    g.fillStyle = col(o.base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = R() * w, y = R() * h, r = 30 + R() * 70, c = o.blobs[Math.floor(R() * o.blobs.length)];
      for (const [dx, dy] of [[0, 0], [-w, 0], [w, 0], [0, -h], [0, h]]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 2, x + dx, y + dy, r);
        gr.addColorStop(0, col(c, 1, 0.75)); gr.addColorStop(1, col(c, 1, 0));
        g.fillStyle = gr; g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
      }
    }
    speckle(g, w, h, R, 1800, 0.07, 3);
    if (o.dots) for (let i = 0; i < (o.dotN || 60); i++) { g.fillStyle = col(o.dots[Math.floor(R() * o.dots.length)]); g.beginPath(); g.arc(R() * w, R() * h, 2 + R() * 2.5, 0, 7); g.fill(); }
    if (o.stones) for (let i = 0; i < 9; i++) { const x = 30 + (i % 3) * 170 + R() * 40, y = 30 + Math.floor(i / 3) * 170 + R() * 40; g.fillStyle = col(0x9a9aa0, 0.8 + R() * 0.4); g.beginPath(); g.ellipse(x, y, 26 + R() * 10, 20 + R() * 8, R() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.stroke(); }
    if (o.leaves) for (let i = 0; i < 70; i++) { g.fillStyle = col(o.leaves[Math.floor(R() * o.leaves.length)], 1, 0.85); g.save(); g.translate(R() * w, R() * h); g.rotate(R() * 6.28); g.beginPath(); g.ellipse(0, 0, 10 + R() * 14, 4 + R() * 4, 0, 0, 7); g.fill(); g.restore(); }
  });
};
TX2.skyDome = function (R, top, bot, stars) {
  return mk(8, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col(top)); gr.addColorStop(0.5, col(bot)); gr.addColorStop(1, col(bot));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
};
