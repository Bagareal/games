/* La morte di una creatura, uguale in tutte le modalità: la carta si arroventa da dentro,
   si buca al centro fino a sparire e le faville volano via.
   Parte da sola quando una carta sul campo prende la classe "dead" (animazione "die" in style.css).
   Lavora su una copia in un livello suo, così il tavolo può ridisegnarsi senza interromperla. */
(function () {
  'use strict';
  var PAD = 8, R = 1.5, SKY_X = 90, SKY_TOP = 210, TIME = 1150;
  var layer = null, spark = null, fields = {}, burning = {};

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  // rumore a più ottave: il buco si allarga dal centro con un bordo irregolare
  function field(W, H) {
    var key = W + 'x' + H;
    if (fields[key]) return fields[key];
    var grid = new Float32Array(4096), i, j, k;
    for (k = 0; k < 4096; k++) grid[k] = Math.random();
    function at(a, b) { return grid[((b & 63) << 6) | (a & 63)]; }
    function noise(x, y) {
      var xi = x | 0, yi = y | 0, u = x - xi, v = y - yi;
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v;
    }
    var F = new Float32Array(W * H), lo = 9, hi = -9, cell = W / 6;
    for (j = 0; j < H; j++) for (i = 0; i < W; i++) {
      var dx = (i - W / 2) / (W / 2), dy = (j - H * 0.47) / (H / 2);
      var n = noise(i / cell, j / cell) * 0.6 + noise(i / cell * 2.6, j / cell * 2.6) * 0.28 + noise(i / cell * 6.5, j / cell * 6.5) * 0.12;
      var val = Math.sqrt(dx * dx + dy * dy) * 0.62 + (n - 0.5) * 0.95;
      F[j * W + i] = val; if (val < lo) lo = val; if (val > hi) hi = val;
    }
    for (k = 0; k < F.length; k++) F[k] = (F[k] - lo) / (hi - lo);
    fields = {}; fields[key] = F;
    return F;
  }

  function sparkImage() {
    if (spark) return spark;
    spark = canvas(32, 32);
    var g = spark.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, '#fff'); gr.addColorStop(0.18, '#ffe9a0'); gr.addColorStop(0.4, 'rgba(255,140,30,.75)'); gr.addColorStop(1, 'rgba(255,70,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    return spark;
  }

  function place(node, x, y, w, h) {
    node.style.cssText = 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px';
    return node;
  }

  function burn(card) {
    var box = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    if (!w || !box.width || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var id = card.getAttribute('data-uid');
    if (id) {
      if (burning[id]) return;
      burning[id] = setTimeout(function () { delete burning[id]; }, 4000);
    }
    var speed = parseFloat(document.documentElement.style.getPropertyValue('--sp')) || 1;
    var W = Math.round((w + PAD * 2) * R), H = Math.round((h + PAD * 2) * R);
    var F = field(W, H);

    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'burn';
      document.body.appendChild(layer);
    }
    var wrap = document.createElement('div');
    place(wrap, box.left, box.top, w, h);
    wrap.style.transformOrigin = '0 0';
    wrap.style.transform = 'scale(' + box.width / w + ')';

    var copy = card.cloneNode(true);
    copy.classList.remove('dead', 'now', 'ready', 'sel', 'spawn', 'buffed', 'cast');
    copy.removeAttribute('data-uid');
    copy.style.setProperty('--cw', w + 'px');
    copy.style.margin = '0';
    copy.style.visibility = 'visible';

    var fire = place(canvas(W, H), -PAD, -PAD, w + PAD * 2, h + PAD * 2), fg = fire.getContext('2d');
    var sky = place(canvas(Math.round((w + SKY_X * 2) * R), Math.round((h + SKY_TOP + 20) * R)), -SKY_X, -SKY_TOP, w + SKY_X * 2, h + SKY_TOP + 20), sg = sky.getContext('2d');
    var mask = canvas(W, H), mg = mask.getContext('2d'), raw = canvas(W, H), rg = raw.getContext('2d');
    var fimg = rg.createImageData(W, H), mimg = mg.createImageData(W, H);
    wrap.appendChild(copy); wrap.appendChild(fire); wrap.appendChild(sky);
    layer.appendChild(wrap);

    var embers = [], img = sparkImage(), t0 = null, prev = 0, due = 0;

    function paint(heat, fire0, front) {
      var d = fimg.data, m = mimg.data, fade = 1 - clamp(fire0 * 2.2);
      for (var k = 0, o = 0; k < F.length; k++, o += 4) {
        var e = F[k] - front, r = 0, g = 0, b = 0, a = 0, q;
        m[o + 3] = e > 0 ? 255 : 0;
        if (e > 0) {
          if (e < 0.035) { q = e / 0.035; r = 255; g = 235 - 150 * q; b = 150 * (1 - q); a = 255; }
          else if (e < 0.1) { q = (e - 0.035) / 0.065; r = 190 * (1 - q) + 20 * q; g = 50 * (1 - q) + 8 * q; b = 5; a = 235; }
          else if (e < 0.24) { a = 215 * (1 - (e - 0.1) / 0.14); r = 14; g = 6; b = 3; }
          // prima di bucarsi la carta si arroventa da dentro
          var glow = heat * clamp(1 - e / 0.55) * fade;
          if (glow * 230 > a) { r = 255; g = 110 + 100 * glow * glow; b = 20; a = glow * 230; }
        }
        d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = a;
      }
      mg.putImageData(mimg, 0, 0);
      rg.putImageData(fimg, 0, 0);
      // il fuoco sta solo dove c'è la carta, con gli angoli tondi
      fg.clearRect(0, 0, W, H);
      fg.save(); fg.beginPath();
      if (fg.roundRect) fg.roundRect(PAD * R, PAD * R, w * R, h * R, 7 * R); else fg.rect(PAD * R, PAD * R, w * R, h * R);
      fg.clip(); fg.drawImage(raw, 0, 0); fg.restore();
      var s = copy.style, url = 'url(' + mask.toDataURL() + ')', size = (w + PAD * 2) + 'px ' + (h + PAD * 2) + 'px', at = -PAD + 'px ' + -PAD + 'px';
      s.webkitMaskImage = s.maskImage = url;
      s.webkitMaskSize = s.maskSize = size;
      s.webkitMaskPosition = s.maskPosition = at;
      s.webkitMaskRepeat = s.maskRepeat = 'no-repeat';
      s.webkitMaskClip = s.maskClip = 'no-clip';
      s.filter = 'brightness(' + (1 - 0.35 * fire0) + ') saturate(' + (1 - 0.6 * fire0) + ')';
    }

    // le faville si staccano dalla brace, salgono ondeggiando e volano via
    function spawn(front) {
      for (var n = 0; n < 4; n++) for (var tries = 0; tries < 40; tries++) {
        var i = PAD * R + (Math.random() * w * R | 0), j = PAD * R + (Math.random() * h * R | 0), e = F[j * W + i] - front;
        if (e > 0 && e < 0.06) {
          var big = Math.random() < 0.18;
          embers.push({ x: i / R - PAD + SKY_X, y: j / R - PAD + SKY_TOP, vx: (Math.random() - 0.5) * 1.1, vy: -(0.7 + Math.random() * 1.6), l: 1,
            f: big ? 0.011 : 0.016 + Math.random() * 0.014, s: big ? 8.5 + Math.random() * 4.5 : 3.5 + Math.random() * 4, ph: Math.random() * 7 });
          break;
        }
      }
    }
    function fly(dt) {
      var alive = 0;
      sg.setTransform(R, 0, 0, R, 0, 0);
      sg.clearRect(0, 0, sky.width, sky.height);
      sg.globalCompositeOperation = 'lighter';
      embers.forEach(function (q) {
        if (q.l <= 0) return;
        q.ph += 0.12 * dt; q.vy -= 0.03 * dt;
        q.x += (q.vx + 0.35 + Math.sin(q.ph) * 0.65) * dt; q.y += q.vy * dt; q.l -= q.f * dt;
        if (q.l <= 0) return;
        alive++;
        var sz = q.s * (0.45 + 0.55 * q.l);
        sg.globalAlpha = Math.min(1, q.l * 1.6) * (0.8 + 0.2 * Math.sin(q.ph * 4));
        sg.drawImage(img, q.x - sz / 2, q.y - sz / 2, sz, sz);
      });
      return alive;
    }

    function step(now) {
      if (t0 === null) t0 = prev = now;
      var p = clamp((now - t0) * speed / TIME), heat = clamp(p / 0.28), eat = clamp((p - 0.16) / 0.84);
      var front = -0.04 + Math.pow(eat, 1.25) * 1.12;
      var dt = Math.min(3, (now - prev) / 16.7) * speed; prev = now;
      if (p < 1) paint(heat, eat, front);
      else if (copy.parentNode) { wrap.removeChild(copy); wrap.removeChild(fire); }
      // sempre lo stesso numero di faville, anche su uno schermo a 120 Hz
      due += dt;
      while (due >= 1) { due -= 1; if (eat > 0.04 && eat < 0.92) spawn(front); }
      if (fly(dt) || p < 1) requestAnimationFrame(step); else wrap.remove();
    }
    requestAnimationFrame(step);
  }

  document.addEventListener('animationstart', function (e) {
    var card = e.target;
    if (e.animationName === 'die' && card.closest('#stage, #dk')) burn(card);
  });
})();
