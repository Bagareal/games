/* Modalità Mazzo: il sacrificio. La creatura brucia dal basso, la sua anima va nella vaschetta del
   mana temporaneo, il mana paga la carta nuova e lei si posa al suo posto. A fine turno quello non speso
   si sbriciola. Tutto è disegnato sul palco (coordinate di deck.js). */
(function () {
  'use strict';
  var GOLD = '#ffd65c', PAD = 8, SEEN = 'bazar-creature-sacrifice';
  var COLOR = { g: '#3a9be8', m: '#19a79c', i: '#e8832f', n: '#9a45e8', l: '#f0d63a', r: '#e0453a', v: '#66c23a', b: '#c2386a', p: '#ff4fd8' };

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(v) { return v * v * (3 - 2 * v); }
  function span(t, a, b) { return clamp((t - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  // i cartelli grandi si vedono solo le prime tre volte
  function seen(k) { try { return +localStorage.getItem(SEEN + '-' + k) || 0; } catch (e) { return 0; } }
  function count(k) { try { localStorage.setItem(SEEN + '-' + k, seen(k) + 1); } catch (e) {} }

  var sprites = {};
  function sprite(col) {
    if (sprites[col]) return sprites[col];
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, col); r.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = r; x.fillRect(0, 0, 64, 64);
    return (sprites[col] = c);
  }
  function orb(g, x, y, r, col) {
    g.globalCompositeOperation = 'lighter';
    g.drawImage(sprite(col), x - r * 2.5, y - r * 2.5, r * 5, r * 5);
    g.globalCompositeOperation = 'source-over';
    var gr = g.createRadialGradient(x - r * 0.3, y - r * 0.35, 1, x, y, r);
    gr.addColorStop(0, '#fff'); gr.addColorStop(0.45, col); gr.addColorStop(1, '#10070a');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.strokeStyle = '#e9e4d8'; g.lineWidth = 1.3; g.stroke();
  }
  function arc(a, b, k, lift) {
    var e = ease(k), u = 1 - e, cx = (a.x + b.x) / 2, cy = Math.min(a.y, b.y) - lift;
    return { x: u * u * a.x + 2 * u * e * cx + e * e * b.x, y: u * u * a.y + 2 * u * e * cy + e * e * b.y };
  }
  function fly(g, a, b, k, r, col, lift) {
    if (k <= 0 || k >= 1) return;
    g.globalCompositeOperation = 'lighter';
    for (var i = 10; i > 0; i--) {
      var q = arc(a, b, clamp(k - i * 0.022), lift);
      g.globalAlpha = (1 - i / 11) * 0.5;
      g.drawImage(sprite(col), q.x - r * 1.5, q.y - r * 1.5, r * 3, r * 3);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    var p = arc(a, b, k, lift); orb(g, p.x, p.y, r, col);
  }
  function banner(g, W, a, title, sub) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = a;
    var x = W / 2 + 4, y = 136, size = 18;
    g.fillStyle = 'rgba(8,8,12,.93)'; g.strokeStyle = GOLD; g.lineWidth = 2;
    g.beginPath(); g.rect(x - 190, y - 30, 380, 60); g.fill(); g.stroke();
    g.textAlign = 'center'; g.fillStyle = GOLD;
    g.font = '900 ' + size + 'px Cin,serif';
    while (g.measureText(title).width > 362 && size > 11) g.font = '900 ' + (--size) + 'px Cin,serif';
    g.fillText(title, x, y - 3);
    g.fillStyle = '#f3f1ea'; g.font = '700 13px Cin,serif'; g.fillText(sub, x, y + 19);
    g.restore();
  }

  function hourglass(g, x, y, k) {
    g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = GOLD; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(-5, -7); g.lineTo(5, -7); g.lineTo(-5, 7); g.lineTo(5, 7); g.closePath(); g.stroke();
    g.beginPath(); g.moveTo(-3 * (1 - k), -4 * (1 - k)); g.lineTo(3 * (1 - k), -4 * (1 - k)); g.lineTo(0, 0); g.fill();
    g.beginPath(); g.moveTo(-4 * k, 6); g.lineTo(4 * k, 6); g.lineTo(0, 6 - 4 * k); g.fill();
    g.restore();
  }
  // la vaschetta del mana temporaneo, uguale a quella che resta poi sul campo
  function tray(g, r, a, label, k) {
    if (a <= 0) return;
    g.save(); g.globalAlpha = a;
    g.fillStyle = 'rgba(10,8,4,.82)'; g.strokeStyle = GOLD; g.lineWidth = 1.5; g.setLineDash([6, 4]);
    g.beginPath(); g.rect(r.x, r.y, r.w, 64); g.fill(); g.stroke(); g.setLineDash([]);
    g.font = '900 9.5px Cin,serif'; g.textAlign = 'left'; g.fillStyle = GOLD;
    var w = g.measureText(label).width + 14, x = r.x + (r.w - w) / 2;
    hourglass(g, x + 5, r.y + 12, k);
    g.fillStyle = GOLD; g.fillText(label, x + 14, r.y + 15);
    g.restore();
  }
  // l'anello d'oro che gira intorno a ogni mana temporaneo
  function spin(g, x, y, t) {
    g.save(); g.strokeStyle = GOLD; g.lineWidth = 2.5; g.setLineDash([5, 4]); g.lineDashOffset = -t * 18; g.shadowColor = GOLD; g.shadowBlur = 10;
    g.beginPath(); g.arc(x, y, 17, 0, 7); g.stroke(); g.restore();
  }

  function particles() {
    var list = [];
    return {
      add: function (col, x, y, vx, vy, s, life, grow, light) { list.push({ img: sprite(col), x: x, y: y, vx: vx, vy: vy, s: s, l: life, m: life, grow: grow, light: light }); },
      draw: function (g, dt) {
        list = list.filter(function (a) { return a.l > 0; });
        list.forEach(function (a) {
          a.x += a.vx * dt; a.y += a.vy * dt; a.l -= dt;
          var k = clamp(a.l / a.m), s = a.s + a.grow * (1 - k);
          g.globalAlpha = Math.min(1, k * 1.5); g.globalCompositeOperation = a.light ? 'lighter' : 'source-over';
          g.drawImage(a.img, a.x - s / 2, a.y - s / 2, s, s);
        });
        g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        return list.length;
      }
    };
  }

  // un livello sopra il campo, con la sua tela
  function layer(stage, W) {
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:118';
    var c = document.createElement('canvas'); c.width = W * 2; c.height = 780;
    c.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:390px;z-index:2';
    d.appendChild(c); stage.appendChild(d);
    var g = c.getContext('2d'); g.scale(2, 2);
    return { node: d, g: g };
  }
  // fn(t, dt) disegna; torna false quando ha finito
  function loop(fn) {
    var t0 = null, prev = 0;
    function step(now) {
      if (t0 === null) t0 = prev = now;
      var t = (now - t0) / 1000, dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (fn(t, dt) !== false) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // il fuoco sale dal basso: un campo di rumore dice in che ordine bruciano i punti
  function burnField(w, h) {
    var N = [], i, j;
    for (i = 0; i < 4096; i++) N.push(Math.random());
    function at(a, b) { return N[((b & 63) << 6) | (a & 63)]; }
    function noise(x, y) {
      var a = x | 0, b = y | 0, u = ease(x - a), v = ease(y - b);
      return lerp(lerp(at(a, b), at(a + 1, b), u), lerp(at(a, b + 1), at(a + 1, b + 1), u), v);
    }
    var F = new Float32Array(w * h), lo = 9, hi = -9;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) {
      var v = (1 - j / h) * 0.8 + noise(i / 17, j / 17) * 0.55 + noise(i / 6, j / 6) * 0.22 + noise(i / 2.5, j / 2.5) * 0.08;
      F[j * w + i] = v; if (v < lo) lo = v; if (v > hi) hi = v;
    }
    for (i = 0; i < F.length; i++) F[i] = (F[i] - lo) / (hi - lo);
    return F;
  }

  /* o: stage, W, color, victim {x,y,w,h,card}, fresh (la carta nuova), hover {x,y},
     tray {x,y,w,label}, targets (i posti nella vaschetta), paid [{x,y,color,go()}], title, sub.
     Torna {done: promessa quando la carta nuova è arrivata, after(): dopo aver ridisegnato il campo} */
  function play(o) {
    var L = layer(o.stage, o.W), g = L.g, V = o.victim, col = COLOR[o.color], P = particles();
    var C = { x: V.x + V.w / 2, y: V.y + V.h / 2 };
    var big = seen('gain') < 3; if (big) count('gain');
    var pay = big ? 3.6 : 2.3, slam = pay + 0.55 + 0.14 * Math.max(0, o.paid.length - 1);
    var END = slam + 0.5;

    var copy = V.card.cloneNode(true);
    copy.style.setProperty('--cw', V.w + 'px'); copy.style.margin = '0'; copy.style.visibility = 'visible';
    var dead = document.createElement('div');
    dead.style.cssText = 'position:absolute;left:' + V.x + 'px;top:' + V.y + 'px';
    dead.appendChild(copy); L.node.insertBefore(dead, L.node.firstChild);

    var fresh = document.createElement('div');
    fresh.style.cssText = 'position:absolute;z-index:1;left:' + V.x + 'px;top:' + V.y + 'px;filter:drop-shadow(0 8px 10px #000c)';
    fresh.appendChild(o.fresh); L.node.appendChild(fresh);

    var mw = Math.round(V.w) + PAD * 2, mh = Math.round(V.h) + PAD * 2;
    var mask = document.createElement('canvas'); mask.width = mw; mask.height = mh;
    var fire = document.createElement('canvas'); fire.width = mw; fire.height = mh;
    var mg = mask.getContext('2d'), fg = fire.getContext('2d'), F = burnField(mw, mh);
    var mimg = mg.createImageData(mw, mh), fimg = fg.createImageData(mw, mh);

    function burn(p) {
      var front = -0.05 + p * 1.12, d = mimg.data, f = fimg.data, n = 0;
      for (var k = 0, q = 0; k < F.length; k++, q += 4) {
        var e = F[k] - front, i = k % mw, j = k / mw | 0, inside = i >= PAD && i < mw - PAD && j >= PAD && j < mh - PAD;
        d[q + 3] = e > 0 ? 255 : 0; f[q + 3] = 0;
        if (e <= 0 || !inside || p <= 0) continue;
        if (e < 0.025) { f[q] = 255; f[q + 1] = 232; f[q + 2] = 200; f[q + 3] = 255; }
        else if (e < 0.07) { f[q] = parseInt(col.slice(1, 3), 16); f[q + 1] = parseInt(col.slice(3, 5), 16); f[q + 2] = parseInt(col.slice(5, 7), 16); f[q + 3] = 235; }
        else if (e < 0.17) { f[q] = 24; f[q + 1] = 6; f[q + 2] = 4; f[q + 3] = 200 * (1 - (e - 0.07) / 0.1); }
        if (e < 0.03 && n < 6 && Math.random() < 0.012) { n++; P.add(col, V.x + i - PAD, V.y + j - PAD, (Math.random() - 0.4) * 26, -30 - Math.random() * 60, 5 + Math.random() * 6, 0.5 + Math.random() * 0.7, 0, true); }
      }
      mg.putImageData(mimg, 0, 0); fg.putImageData(fimg, 0, 0);
      var s = copy.style, url = 'url(' + mask.toDataURL() + ')';
      s.webkitMaskImage = s.maskImage = url;
      s.webkitMaskSize = s.maskSize = mw + 'px ' + mh + 'px';
      s.webkitMaskPosition = s.maskPosition = -PAD + 'px ' + -PAD + 'px';
      s.webkitMaskRepeat = s.maskRepeat = 'no-repeat';
      s.webkitMaskClip = s.maskClip = 'no-clip';
      s.filter = 'brightness(' + (1 - 0.3 * p) + ') saturate(' + (1 - 0.5 * p) + ')';
      g.drawImage(fire, V.x - PAD, V.y - PAD, mw, mh);
    }

    var gone = [], resolve, landed = false, done = new Promise(function (r) { resolve = r; });
    var dusted = false;
    loop(function (t, dt) {
      if (!L.node.isConnected && !landed) { resolve(); return false; }
      g.clearRect(0, 0, o.W, 390);
      if (!landed) tray(g, o.tray, span(t, 0.8, 1.15), o.tray.label, span(t, 1.2, END));
      var p = span(t, 0.05, 1.7);
      if (p < 1) burn(p); else dead.style.display = 'none';
      // la carta nuova sale sopra, aspetta il pagamento e piomba al suo posto
      if (!landed) {
        var up = ease(span(t, 0, 0.45)), y = lerp(V.y - 14, o.hover.y, up);
        if (t > 0.45 && t < slam - 0.4) y += Math.sin((t - 0.45) * 3) * 3;
        var k = span(t, slam - 0.4, slam);
        if (k > 0) y = lerp(o.hover.y, V.y, k * k * k);
        fresh.style.top = y + 'px';
        fresh.style.filter = t > pay && t < slam ? 'drop-shadow(0 0 14px ' + col + ')' : 'drop-shadow(0 8px 10px #000c)';
        // l'anima della creatura raccolta nella vaschetta
        o.targets.forEach(function (to, i) {
          var a = 1.15 + i * 0.3;
          fly(g, { x: C.x, y: C.y }, to, span(t, a, a + 0.95), 12, col, 90 - i * 25);
          var ring = span(t, a + 0.95, a + 1.4);
          if (ring > 0 && ring < 1) { g.globalAlpha = 1 - ring; g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.arc(to.x, to.y, 14 + ring * 34, 0, 7); g.stroke(); g.globalAlpha = 1; }
          // resta lì finché non parte per pagare
          var used = o.paid.some(function (m, j) { return m.temp === i && t >= pay + j * 0.14; });
          if (t >= a + 0.95 && !used) { orb(g, to.x, to.y, 12, col); spin(g, to.x, to.y, t); }
        });
        o.paid.forEach(function (from, i) {
          var a = pay + i * 0.14;
          if (t >= a && !gone[i]) { gone[i] = true; if (from.go) from.go(); }
          fly(g, from, { x: V.x + V.w / 2, y: o.hover.y + V.h / 2 }, span(t, a, a + 0.5), 9, COLOR[from.color], 45);
        });
        if (t >= slam) {
          landed = true; fresh.remove(); resolve();
        }
      }
      if (big) banner(g, o.W, span(t, 1.95, 2.2) * (1 - span(t, 3.35, 3.6)), o.title, o.sub);
      if (landed && !dusted) {
        dusted = true;
        for (var i = 0; i < 50; i++) { var s = Math.random() < 0.5 ? -1 : 1; P.add('rgba(200,185,160,.55)', C.x + s * Math.random() * V.w / 2, V.y + V.h - 4 - Math.random() * 8, s * (30 + Math.random() * 120), -8 - Math.random() * 25, 10 + Math.random() * 14, 0.35 + Math.random() * 0.45, 26, false); }
      }
      if (landed) {
        var r = span(t, slam, slam + 0.4);
        if (r < 1) { g.globalAlpha = 1 - r; g.strokeStyle = GOLD; g.lineWidth = 3 * (1 - r) + 0.5; g.beginPath(); g.ellipse(C.x, V.y + V.h - 6, 30 + r * 110, 8 + r * 26, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
      }
      var left = P.draw(g, dt);
      if (t > END && !left) { L.node.remove(); return false; }
    });
    return { done: done, after: function () { dead.remove(); o.stage.appendChild(L.node); } };
  }

  // fine turno: il mana temporaneo non speso si sbriciola. o: stage, W, tray, orbs [{x,y,color}], title, sub
  function fade(o) {
    var L = layer(o.stage, o.W), g = L.g, P = particles(), broken = false;
    var big = seen('fade') < 3; if (big) count('fade');
    var END = big ? 2 : 1;
    return new Promise(function (resolve) {
      loop(function (t, dt) {
        if (!L.node.isConnected) { resolve(); return false; }
        g.clearRect(0, 0, o.W, 390);
        tray(g, o.tray, 1 - span(t, END - 0.45, END), o.tray.label, 1);
        if (t < 0.45) o.orbs.forEach(function (q, i) { orb(g, q.x + Math.sin(t * 70 + i) * 1.8, q.y, 12, COLOR[q.color]); });
        else if (!broken) {
          broken = true;
          o.orbs.forEach(function (q) {
            for (var i = 0; i < 45; i++) {
              var a = Math.random() * 6.28, v = 15 + Math.random() * 75;
              P.add(i % 2 ? COLOR[q.color] : 'rgba(120,110,100,.5)', q.x + Math.cos(a) * 8, q.y + Math.sin(a) * 8, Math.cos(a) * v, Math.sin(a) * v - 35, i % 2 ? 6 + Math.random() * 6 : 14, 0.5 + Math.random() * 0.7, i % 2 ? 0 : 24, !!(i % 2));
            }
          });
        }
        if (big) banner(g, o.W, span(t, 0.45, 0.65) * (1 - span(t, END - 0.25, END)), o.title, o.sub);
        P.draw(g, dt);
        if (t >= END) { L.node.remove(); resolve(); return false; }
      });
    });
  }

  window.BazarSacrifice = { COLOR: COLOR, play: play, fade: fade };
})();
