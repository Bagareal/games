import * as THREE from 'three';

export function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// colour helpers (raw sRGB, no colour management anywhere in the game)
export function col(hex, f = 1, a = 1) {
  const r = Math.min(255, Math.max(0, Math.round(((hex >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((hex >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((hex & 255) * f)));
  return a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a})`;
}

function mk(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  return c;
}

export function toTex(canvas, repeat = true) {
  const t = new THREE.CanvasTexture(canvas);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function speckle(g, w, h, R, count, alpha = 0.06, size = 3) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = R() < 0.5 ? `rgba(0,0,0,${alpha})` : `rgba(255,255,255,${alpha})`;
    g.fillRect(R() * w, R() * h, 1 + R() * size, 1 + R() * size);
  }
}

export const TX = {
  planks(R, base = 0x8a5a2b, plankH = 64) {
    return mk(512, 512, (g, w, h) => {
      const rows = h / plankH;
      for (let r = 0; r < rows; r++) {
        let x = -R() * 220;
        while (x < w) {
          const len = 190 + R() * 230;
          g.fillStyle = col(base, 0.78 + R() * 0.4);
          g.fillRect(x, r * plankH, len, plankH);
          g.strokeStyle = 'rgba(0,0,0,0.13)';
          g.lineWidth = 1.5;
          for (let k = 0; k < 5; k++) {
            const y = r * plankH + 6 + R() * (plankH - 12);
            g.beginPath(); g.moveTo(x, y);
            g.bezierCurveTo(x + len * 0.3, y + R() * 8 - 4, x + len * 0.6, y + R() * 8 - 4, x + len, y + R() * 6 - 3);
            g.stroke();
          }
          g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(x, r * plankH, 3, plankH);
          x += len;
        }
        g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, r * plankH, w, 3);
      }
      speckle(g, w, h, R, 500, 0.05);
    });
  },

  stripes(R, c1, c2, accent = 0xd9b36c, n = 8) {
    return mk(512, 512, (g, w, h) => {
      const sw = w / n;
      for (let i = 0; i < n; i++) {
        g.fillStyle = col(i % 2 ? c1 : c2); g.fillRect(i * sw, 0, sw, h);
      }
      g.fillStyle = col(accent);
      for (let i = 0; i < n; i++) g.fillRect(i * sw - 2, 0, 4, h);
      for (let i = 0; i < n; i += 2) {
        for (let y = 32; y < h; y += 64) {
          g.save(); g.translate(i * sw + sw / 2 + sw, y); g.rotate(Math.PI / 4);
          g.fillStyle = col(accent, 1, 0.55); g.fillRect(-7, -7, 14, 14); g.restore();
        }
      }
      speckle(g, w, h, R, 700, 0.045);
    });
  },

  dots(R, bg, dot, step = 64) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(bg); g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          g.fillStyle = col(dot);
          g.beginPath(); g.arc(x + ((y / step) % 2 ? step / 2 : 0), y + step / 2, step * 0.2, 0, 7); g.fill();
        }
      }
      speckle(g, w, h, R, 500, 0.04);
    });
  },

  bricks(R, base = 0x8a8f8a, mortar = 0x3c3f3c, moss = 0.0, rows = 8) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(mortar); g.fillRect(0, 0, w, h);
      const bh = h / rows;
      for (let r = 0; r < rows; r++) {
        const per = 3 + (r % 2);
        const bw = w / per;
        for (let i = 0; i < per; i++) {
          const x = i * bw + (r % 2 ? -bw * 0.25 : 0);
          g.fillStyle = col(base, 0.78 + R() * 0.42);
          g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6);
          g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(x + 3, r * bh + 3, bw - 6, 4);
          g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x + 3, r * bh + bh - 7, bw - 6, 4);
        }
      }
      if (moss > 0) {
        for (let i = 0; i < 160 * moss; i++) {
          g.fillStyle = col(0x4f8a3a, 0.7 + R() * 0.6, 0.35 + R() * 0.3);
          g.beginPath(); g.arc(R() * w, R() * h, 4 + R() * 16, 0, 7); g.fill();
        }
      }
      speckle(g, w, h, R, 800, 0.06);
    });
  },

  checker(R, c1, c2, n = 8) {
    return mk(512, 512, (g, w, h) => {
      const s = w / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        g.fillStyle = col((x + y) % 2 ? c1 : c2, 0.95 + R() * 0.1); g.fillRect(x * s, y * s, s, s);
      }
      g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 2;
      for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
      speckle(g, w, h, R, 400, 0.04);
    });
  },

  plaster(R, base) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(base); g.fillRect(0, 0, w, h);
      speckle(g, w, h, R, 1500, 0.05, 4);
    });
  },

  carpet(R, c1, c2, c3) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(c1); g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) {
        g.save(); g.translate(x + 32, y + 32); g.rotate(Math.PI / 4);
        g.fillStyle = col(c2); g.fillRect(-18, -18, 36, 36);
        g.fillStyle = col(c3); g.fillRect(-8, -8, 16, 16);
        g.restore();
      }
      g.strokeStyle = col(c3); g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
      speckle(g, w, h, R, 3000, 0.07, 2);
    });
  },

  neonGrid(R, bg, l1, l2) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(bg); g.fillRect(0, 0, w, h);
      g.shadowBlur = 14;
      g.shadowColor = col(l1); g.strokeStyle = col(l1); g.lineWidth = 3;
      for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
      g.shadowColor = col(l2); g.strokeStyle = col(l2); g.lineWidth = 6;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, h); g.moveTo(0, 0); g.lineTo(w, 0); g.stroke();
      g.shadowBlur = 0;
      speckle(g, w, h, R, 500, 0.05);
    });
  },

  neonWall(R, bg, c1, c2) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(bg); g.fillRect(0, 0, w, h);
      g.fillStyle = col(bg, 1.35);
      for (let x = 0; x < w; x += 128) g.fillRect(x + 4, 4, 120, h - 8);
      g.shadowBlur = 16;
      g.shadowColor = col(c1); g.fillStyle = col(c1); g.fillRect(0, 96, w, 8);
      g.shadowColor = col(c2); g.fillStyle = col(c2); g.fillRect(0, 352, w, 8);
      g.shadowBlur = 0;
      for (let x = 0; x < w; x += 128) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x, 0, 4, h); }
      speckle(g, w, h, R, 700, 0.05);
    });
  },

  arcadeScreen(R) {
    return mk(128, 128, (g, w, h) => {
      const bgs = [0x1b0a4a, 0x04223a, 0x2a0a2a, 0x0a2a14];
      g.fillStyle = col(bgs[Math.floor(R() * bgs.length)]); g.fillRect(0, 0, w, h);
      const pal = [0xff3b8d, 0x39f2ff, 0xffe53b, 0x7dff4f, 0xff7a2f, 0xb06bff];
      for (let i = 0; i < 28; i++) {
        g.fillStyle = col(pal[Math.floor(R() * pal.length)]);
        g.fillRect(Math.floor(R() * 14) * 8 + 8, Math.floor(R() * 14) * 8 + 8, 8 + Math.floor(R() * 3) * 8, 8);
      }
      g.fillStyle = 'rgba(0,0,0,0.25)';
      for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2);
    });
  },

  diag(R, c1, c2, n = 8) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(c1); g.fillRect(0, 0, w, h);
      g.fillStyle = col(c2);
      const s = w / n;
      for (let i = -n; i < n * 2; i += 2) {
        g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s + s, 0); g.lineTo(i * s + s - h, h); g.lineTo(i * s - h, h); g.closePath(); g.fill();
      }
      speckle(g, w, h, R, 300, 0.04);
    });
  },

  swirl(c1, c2) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(c1); g.fillRect(0, 0, w, h);
      g.translate(w / 2, h / 2);
      g.strokeStyle = col(c2); g.lineWidth = 16; g.lineCap = 'round';
      g.beginPath();
      for (let a = 0; a < 6 * Math.PI; a += 0.1) { const r = 4 + a * 6.2; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (a === 0) g.moveTo(x, y); else g.lineTo(x, y); }
      g.stroke();
    });
  },

  sprinkles(R, base) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(base); g.fillRect(0, 0, w, h);
      const pal = [0xff3b8d, 0x39b6ff, 0xffe53b, 0x7dff4f, 0xffffff, 0xb06bff];
      g.lineCap = 'round'; g.lineWidth = 4;
      for (let i = 0; i < 160; i++) {
        g.strokeStyle = col(pal[Math.floor(R() * pal.length)]);
        const x = R() * w, y = R() * h, a = R() * 6.28;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke();
      }
    });
  },

  cookie(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xd8a45a); g.fillRect(0, 0, w, h);
      speckle(g, w, h, R, 1200, 0.1, 5);
      for (let i = 0; i < 40; i++) {
        g.fillStyle = col(0x4a2a1a, 0.8 + R() * 0.5);
        g.beginPath(); g.ellipse(R() * w, R() * h, 7 + R() * 8, 5 + R() * 6, R() * 3, 0, 7); g.fill();
      }
    });
  },

  waffle(R, base = 0x9a5a28) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(base, 0.7); g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        g.fillStyle = col(base, 1.05 + R() * 0.15); g.fillRect(x * 32 + 4, y * 32 + 4, 24, 24);
        g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x * 32 + 4, y * 32 + 4, 24, 4);
      }
    });
  },

  books(R) {
    return mk(512, 512, (g, w, h) => {
      g.fillStyle = col(0x4a2e18); g.fillRect(0, 0, w, h);
      const rows = 5, rh = h / rows;
      const pal = [0xb3342f, 0x2f6fb3, 0x3a9a5a, 0xd9a02f, 0x7b3fb0, 0xe8e0c8, 0x1f4a50, 0xc9602a, 0x8a1f4e, 0x4a4a8a];
      for (let r = 0; r < rows; r++) {
        g.fillStyle = col(0x2a170a); g.fillRect(8, r * rh + 8, w - 16, rh - 8);
        let x = 12;
        while (x < w - 24) {
          const bw = 12 + R() * 16, bh = rh * (0.62 + R() * 0.3);
          const c = pal[Math.floor(R() * pal.length)];
          g.fillStyle = col(c, 0.85 + R() * 0.3);
          if (R() < 0.08) { g.save(); g.translate(x + bh / 2, r * rh + rh - 8); g.rotate(-0.25); g.fillRect(0, -bh, bw, bh); g.restore(); x += bh * 0.6; continue; }
          g.fillRect(x, r * rh + rh - 8 - bh, bw, bh);
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 2, r * rh + rh - 8 - bh + 8, bw - 4, 3);
          g.fillRect(x + 2, r * rh + rh - 8 - 14, bw - 4, 3);
          x += bw + 1;
        }
        g.fillStyle = col(0x6a4426); g.fillRect(0, r * rh + rh - 8, w, 8);
      }
    });
  },

  painting(R) {
    return mk(256, 192, (g, w, h) => {
      const pal = [0xe85a4f, 0xf2c14e, 0x4fb3bf, 0x3d5a80, 0x98c1d9, 0xee6c4d, 0x6a994e, 0xf4f1de, 0x8e5572];
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, col(pal[Math.floor(R() * pal.length)])); gr.addColorStop(1, col(pal[Math.floor(R() * pal.length)]));
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const n = 5 + Math.floor(R() * 6);
      for (let i = 0; i < n; i++) {
        g.fillStyle = col(pal[Math.floor(R() * pal.length)], 1, 0.9);
        const t = R();
        if (t < 0.4) { g.beginPath(); g.arc(R() * w, R() * h, 15 + R() * 55, 0, 7); g.fill(); }
        else if (t < 0.75) g.fillRect(R() * w, R() * h, 20 + R() * 90, 14 + R() * 60);
        else { g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.fill(); }
      }
      g.lineWidth = 12; g.strokeStyle = col(0xb98a3c); g.strokeRect(0, 0, w, h);
      g.lineWidth = 3; g.strokeStyle = col(0x5a3d12); g.strokeRect(10, 10, w - 20, h - 20);
    });
  },

  poster(R, neon = false) {
    return mk(256, 256, (g, w, h) => {
      const pal = neon ? [0xff2f92, 0x2ff3ff, 0xfff02f, 0x8cff3a, 0xb35cff] : [0xff6b6b, 0xffd93d, 0x6bcb77, 0x4d96ff];
      g.fillStyle = col(neon ? 0x0a0a1a : 0xfff5e0); g.fillRect(0, 0, w, h);
      if (neon) g.shadowBlur = 14;
      for (let i = 0; i < 6; i++) {
        const c = pal[Math.floor(R() * pal.length)];
        g.shadowColor = col(c); g.fillStyle = col(c); g.strokeStyle = col(c); g.lineWidth = 8;
        const t = R();
        if (t < 0.34) { g.beginPath(); g.arc(R() * w, R() * h, 18 + R() * 40, 0, 7); neon ? g.stroke() : g.fill(); }
        else if (t < 0.67) { neon ? g.strokeRect(R() * w * 0.7, R() * h * 0.7, 40 + R() * 80, 30 + R() * 60) : g.fillRect(R() * w * 0.7, R() * h * 0.7, 40 + R() * 80, 30 + R() * 60); }
        else { g.beginPath(); g.moveTo(R() * w, R() * h); g.lineTo(R() * w, R() * h); g.stroke(); }
      }
      g.shadowBlur = 0;
    });
  },

  leaves(R) {
    return mk(256, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      for (let v = 0; v < 6; v++) {
        let x = 20 + R() * (w - 40);
        g.strokeStyle = col(0x2d5a1e); g.lineWidth = 3;
        g.beginPath(); g.moveTo(x, 0);
        let y = 0;
        const pts = [];
        while (y < h * (0.45 + R() * 0.55)) { x += R() * 16 - 8; y += 20; g.lineTo(x, y); pts.push([x, y]); }
        g.stroke();
        for (const [px, py] of pts) {
          for (const s of [-1, 1]) {
            g.fillStyle = col(0x3c8a2a, 0.7 + R() * 0.7);
            g.beginPath(); g.ellipse(px + s * 14, py, 16, 7, s * (0.5 + R() * 0.5), 0, 7); g.fill();
          }
        }
      }
    });
  },

  grass(R, base = 0x4a8a3a) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(base); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) {
        g.fillStyle = col(base, 0.7 + R() * 0.6, 0.6);
        g.beginPath(); g.arc(R() * w, R() * h, 2 + R() * 9, 0, 7); g.fill();
      }
    });
  },

  mushroom(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0xd0402f); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { g.fillStyle = col(0xfff3dd); g.beginPath(); g.arc(R() * w, R() * h, 8 + R() * 14, 0, 7); g.fill(); }
    });
  },

  conveyor(R) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(0x30303a); g.fillRect(0, 0, w, h);
      g.fillStyle = col(0xf5c518);
      for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 4, 0, 10, h);
      speckle(g, w, h, R, 300, 0.1);
    });
  },

  circles(c1, c2) {
    return mk(256, 256, (g, w, h) => {
      g.fillStyle = col(c1); g.fillRect(0, 0, w, h);
      g.fillStyle = col(c2); g.beginPath(); g.arc(128, 128, 90, 0, 7); g.fill();
      g.fillStyle = col(c1); g.beginPath(); g.arc(128, 128, 60, 0, 7); g.fill();
      g.fillStyle = col(c2); g.beginPath(); g.arc(128, 128, 22, 0, 7); g.fill();
    });
  },
};
