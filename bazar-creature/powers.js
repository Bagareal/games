/* Effetti delle abilità: fanno vedere quale creatura sta agendo e su chi.
   Ogni creatura ha il suo, legato a quello che fa. Usati da Classica (script.js) e Mazzo (deck.js). */
(function () {
  'use strict';

  var HIT = 620;   // dopo quanti millisecondi (a velocità 1) l'effetto arriva sul bersaglio

  function svg(box, body) { return '<svg viewBox="' + box + '" width="100%" height="100%" style="display:block;overflow:visible">' + body + '</svg>'; }
  function path(d, fill, stroke, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function dot(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }

  var HEART = 'M20 35C6 25 2 18 4 11C7 3 17 3 20 11C23 3 33 3 36 11C38 18 34 25 20 35Z';
  var PAW = dot(20, 27, 9, '#C') + dot(7, 17, 4.6, '#C') + dot(15, 8, 4.6, '#C') + dot(26, 8, 4.6, '#C') + dot(34, 17, 4.6, '#C');
  function paw(c) { return svg('0 0 40 40', PAW.replace(/#C/g, c)); }

  // forma, misura (in larghezze di carta), traiettoria (arc), quante, giro su se stessa (spin) o punta in avanti (aim)
  var SHOTS = {
    spinosa: { c: '#8fe04a', draw: 'spines' },
    tunzio: { c: '#ff6a5a', draw: 'claw' },
    maura: { c: '#b040ff', draw: 'venom' },
    ciro: { c: '#5ab8ff', draw: 'fire' },
    franco: { c: '#d9707a', draw: 'heart' },
    massimo: { c: '#d9707a', draw: 'heart' },
    ugo: { c: '#9fd8ff', draw: 'soul' },
    nicoletta: { c: '#ff8a2a', emb: 'beasts', w: 0.55, h: 0.55, n: 3, arc: 0.45, spin: 320, html: '<img src="img/fx_feather.webp" alt="" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 8px #ff5a10) sepia(.6) saturate(3) hue-rotate(-18deg)">' },
    colore: { c: '#ff8a5a', draw: 'paw' },
    // il dono di Pierpaolo è la spada (chiave sword); il suo oro toglie attacco al nemico e tiene gli archi
    pierpaolo_down: { c: '#2fd6c8', emb: 'monsters', w: 0.55, h: 0.7, n: 3, arc: 0, aim: true, grow: true, html: svg('0 0 30 40', path('M8 4Q28 20 8 36', null, '#8ff5ea', 4.5)) },
    pierpaolo: { c: '#c3cad4', draw: 'sword' },
    sword: { c: '#c3cad4', draw: 'sword' },
    mariute: { c: '#b7c9a0', draw: 'smoke' },
    // solo cura, senza un effetto proprio (Radici, Peppe oro): compare il cuore
    mend: { c: '#e07a84', draw: 'mend' },
    zizabel: { c: '#c9d1da', draw: 'axe' },
    rina: { c: '#c98a3a', draw: 'horn' },
    burletta: { c: '#3fbf90', draw: 'dagger' },
    adalberto: { c: '#ffcf5a', draw: 'eye' },
    aspasio: { c: '#d9707a', draw: 'heart' },
    palmiro: { c: '#ff4a6a', draw: 'fangs' },
    peppe: { c: '#d9707a', draw: 'heart' },
    pack: { c: '#ff3a20', draw: 'pack' },
    // questi non lanciano un oggetto: tracciano una linea
    emiliano: { c: '#8fd8ff', draw: 'zap' },
    gennaro: { c: '#ffd65c', emb: 'light', line: 'beam' },
    andreina: { c: '#e8ecf2', draw: 'web' },
    sandra: { c: '#ff4fd8', emb: 'robots', line: 'aim' },
    // il Firewall di 5antino davanti agli alleati (quando si rompe lo fa chi mostra il colpo)
    santino: { c: '#4fc8ff', draw: 'wall' },
    mauro: { c: '#b98bff', emb: 'night', line: 'moon' }
  };

  function add(layer, css, html) {
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;pointer-events:none;opacity:0;' + css;
    if (html) d.innerHTML = html;
    layer.appendChild(d);
    return d;
  }
  function run(node, keys, delay, ms, sp, easing) {
    node.animate(keys, { delay: delay / sp, duration: ms / sp, easing: easing || 'linear', fill: 'both' });
    setTimeout(function () { node.remove(); }, (delay + ms) / sp + 60);
  }
  function at(x, y, w, h) { return 'left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;'; }

  // chi agisce: la sua carta si illumina (se è già caduta, per un momento ricompare)
  function source(layer, s, c, sp) {
    if (s.html) {
      var g = add(layer, at(s.x, s.y, s.w, s.h) + '--cw:' + s.w + 'px', s.html);
      run(g, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 0, 1100, sp);
    }
    var ring = add(layer, at(s.x, s.y, s.w, s.h) + 'border-radius:10px;box-shadow:0 0 0 3px ' + c + ',0 0 22px 8px ' + c + ',inset 0 0 18px ' + c);
    run(ring, [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'scale(1.14)', offset: 0.3 }, { opacity: .8, transform: 'scale(1.06)', offset: 0.6 }, { opacity: 0, transform: 'scale(1)' }], 0, 900, sp);
  }
  // all'arrivo: lampo del colore della categoria e il suo simbolo
  function arrive(layer, t, fx, sp) {
    var r = t.w * 1.1;
    var flash = add(layer, at(t.x, t.y, r, r) + 'border-radius:50%;background:radial-gradient(circle,#fff,' + fx.c + ' 35%,transparent 70%)');
    run(flash, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: .9, transform: 'scale(1)', offset: 0.3 }, { opacity: 0, transform: 'scale(1.3)' }], HIT, 420, sp);
    var z = Math.max(18, t.w * 0.36);
    var emb = add(layer, at(t.x - t.w * 0.34, t.y - t.h * 0.2, z, z), '<img src="img/cat_' + fx.emb + '.webp" alt="" style="width:100%;height:100%;filter:drop-shadow(0 0 4px ' + fx.c + ') drop-shadow(0 0 2px #000)">');
    run(emb, [{ opacity: 0, transform: 'scale(1.8)' }, { opacity: 1, transform: 'scale(1)', offset: 0.2 }, { opacity: 1, transform: 'translateY(-6px)', offset: 0.75 }, { opacity: 0, transform: 'translateY(-16px)' }], HIT, 1000, sp);
  }
  function shot(layer, s, t, fx, sp) {
    var w = s.w * fx.w, h = s.w * fx.h, dx = t.x - s.x, dy = t.y - s.y, lift = Math.max(60, Math.sqrt(dx * dx + dy * dy) * 0.6) * fx.arc;
    // se chi agisce è anche il bersaglio, l'effetto sale dall'alto
    var self = Math.abs(dx) < 4 && Math.abs(dy) < 4;
    for (var i = 0; i < fx.n; i++) {
      var side = fx.n > 1 ? (i - (fx.n - 1) / 2) : 0, keys = [];
      for (var k = 0; k <= 12; k++) {
        var u = k / 12, bow = Math.sin(Math.PI * u);
        var x = dx * u + side * s.w * 0.22 * bow, y = dy * u - (self ? s.h * 0.8 : lift) * bow + (self ? side * 6 * bow : 0);
        var vx = dx + side * s.w * 0.22 * Math.PI * Math.cos(Math.PI * u), vy = dy - lift * Math.PI * Math.cos(Math.PI * u);
        var rot = fx.aim ? Math.atan2(vy, vx) * 180 / Math.PI : (fx.spin || 0) * u + side * 20;
        var size = fx.grow ? 0.45 + 0.75 * u : 1;
        keys.push({ transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + rot + 'deg) scale(' + size + ')', opacity: u === 0 || u === 1 ? 0 : 1 });
      }
      var delay = 140 + i * (fx.n > 3 ? 45 : 70);
      var p = add(layer, at(s.x, s.y, w, h) + 'filter:drop-shadow(0 0 6px ' + fx.c + ')', fx.html);
      run(p, keys, delay, HIT - delay + 40, sp, 'cubic-bezier(.4,.1,.6,1)');
      if (fx.trail || fx.drip) for (var m = 1; m <= 5; m++) {
        var tu = m / 6, tb = Math.sin(Math.PI * tu), z = s.w * 0.1 * (1 - tu * 0.3);
        var bit = add(layer, at(s.x + dx * tu + side * s.w * 0.22 * tb, s.y + dy * tu - lift * tb, z, z) + 'border-radius:50%;background:' + fx.c + ';box-shadow:0 0 8px ' + fx.c);
        run(bit, [{ opacity: .9, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(' + (fx.drip ? 18 : -8) + 'px) scale(.3)' }], delay + (HIT - delay) * tu, 340, sp);
      }
    }
  }
  function line(layer, s, t, fx, sp) {
    var W = window.innerWidth, H = window.innerHeight, dx = t.x - s.x, dy = t.y - s.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    function draw(body, keys, delay, ms) { run(add(layer, 'left:0;top:0;width:' + W + 'px;height:' + H + 'px;filter:drop-shadow(0 0 7px ' + fx.c + ')', svg('0 0 ' + W + ' ' + H, body)), keys, delay, ms, sp); }
    function grow(d, width, color, dash, delay, ms) {
      var holder = add(layer, 'left:0;top:0;width:' + W + 'px;height:' + H + 'px;opacity:1;filter:drop-shadow(0 0 7px ' + fx.c + ')',
        svg('0 0 ' + W + ' ' + H, '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="' + (dash || '100 100') + '" style="opacity:0"/>'));
      holder.querySelector('path').animate([{ strokeDashoffset: 100, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: 0.5 }, { strokeDashoffset: 0, opacity: 1, offset: 0.8 }, { strokeDashoffset: 0, opacity: 0 }], { delay: delay / sp, duration: ms / sp, fill: 'both' });
      setTimeout(function () { holder.remove(); }, (delay + ms) / sp + 60);
    }
    var straight = 'M' + s.x + ' ' + s.y + 'L' + t.x + ' ' + t.y;
    if (fx.line === 'bolt') {
      var d = 'M' + s.x + ' ' + s.y;
      for (var i = 1; i < 9; i++) { var off = (i % 2 ? 1 : -1) * (8 + (i * 7) % 11); d += 'L' + (s.x + dx * i / 9 + nx * off) + ' ' + (s.y + dy * i / 9 + ny * off); }
      d += 'L' + t.x + ' ' + t.y;
      var flick = [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: .2, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: .3, offset: 0.65 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }];
      draw(path(d, null, '#3aa8ff', 7) + path(d, null, '#fff', 2.5), flick, 300, 500);
    } else if (fx.line === 'beam') {
      var half = t.w * 0.3;
      var d2 = 'M' + (s.x + nx * 4) + ' ' + (s.y + ny * 4) + 'L' + (t.x + nx * half) + ' ' + (t.y + ny * half) + 'L' + (t.x - nx * half) + ' ' + (t.y - ny * half) + 'L' + (s.x - nx * 4) + ' ' + (s.y - ny * 4) + 'Z';
      draw(path(d2, 'rgba(255,214,92,.55)') + path(straight, null, '#fff6c8', 5), [{ opacity: 0 }, { opacity: 0, offset: 0.2 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], 80, 900);
    } else if (fx.line === 'aim') {
      grow(straight, 2.5, fx.c, '3 3', 60, 1100);
      var z = t.w * 0.9;
      var mark = add(layer, at(t.x, t.y, z, z) + 'filter:drop-shadow(0 0 6px ' + fx.c + ')', svg('0 0 40 40', dot(20, 20, 13, 'none', ' stroke="#ff4fd8" stroke-width="2.4"') + dot(20, 20, 2.6, '#ff4fd8') + path('M20 1V12M20 28V39M1 20H12M28 20H39', null, '#ff4fd8', 2.4)));
      run(mark, [{ opacity: 0, transform: 'scale(2.6) rotate(-180deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)', offset: 0.55 }, { opacity: 1, transform: 'scale(1.1) rotate(0)', offset: 0.75 }, { opacity: 0, transform: 'scale(1) rotate(0)' }], 200, 1000, sp);
    } else {
      // la luna di Mauro si alza sopra di lui e la sua luce tocca le creature della Notte
      var m = s.w * 0.6, my = Math.max(m / 2 + 2, s.y - s.h * 0.75);
      var moon = add(layer, at(s.x, my, m, m) + 'filter:drop-shadow(0 0 10px ' + fx.c + ')', svg('0 0 40 40', path('M27 3A18 18 0 1 0 37 30A15 15 0 0 1 27 3Z', '#e6d6ff')));
      run(moon, [{ opacity: 0, transform: 'translateY(20px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)', offset: 0.25 }, { opacity: 1, transform: 'translateY(0) scale(1)', offset: 0.75 }, { opacity: 0 }], 0, 1100, sp);
      grow('M' + s.x + ' ' + my + 'L' + t.x + ' ' + t.y, 5, 'rgba(200,170,255,.85)', null, 260, 900);
    }
  }

  // Palmiro: se morde lui, le fauci si chiudono sul nemico (bit); poi la vita va a chi si cura (to)
  function fangs(layer, e, sp) {
    if (!e.bit) return;
    if (e.own) BazarBeasts.play(layer, 'bite', e.bit, HIT, sp);
    e.to.forEach(function (t) {
      var b = e.bit;
      BazarBeasts.play(layer, 'life', { x: b.x, y: b.y, w: b.w, h: b.h, to: t }, HIT + 400, sp);
    });
  }

  // Cortocircuito di 3miliano: la stessa saetta della magia, che scende sulla carta colpita
  function zaps(layer, e, sp) {
    e.to.forEach(function (t) {
      var hb = t.y + t.h * 0.3, wb = Math.max(hb * 0.424, t.w * 1.1);
      var z = add(layer, 'left:' + (t.x - wb / 2) + 'px;top:0;width:' + wb + 'px;height:' + hb + 'px', '<img src="img/fx_bolt.webp" alt="" style="width:100%;height:100%;object-fit:fill">');
      run(z, [{ clipPath: 'inset(0 0 100% 0)', opacity: 1 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.25 }, { clipPath: 'inset(0 0 0 0)', opacity: .25, offset: 0.4 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.55 }, { clipPath: 'inset(0 0 0 0)', opacity: 0 }], HIT - 180, 750, sp);
      var f = add(layer, at(t.x, t.y, t.w * 1.7, t.w * 1.7) + 'border-radius:50%;background:radial-gradient(circle,#fff 0,#5ab8ff 30%,transparent 70%)');
      run(f, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)', offset: 0.3 }, { opacity: 0, transform: 'scale(1.3)' }], HIT, 380, sp);
    });
  }

  // quando il colpo è arrivato, per ogni effetto: dopo quello compare il segno di vita o attacco
  var LAND = { claw: 500, paw: 450, fire: 600, spines: 700, venom: 800, fangs: 500, soul: BazarBeasts.SOUL_MS, axe: 1500, horn: 1200, eye: 1880, dagger: 1830, pack: BazarBeasts.PACK_MS, mend: 0 };
  function mark(layer, t, what, v, delay, sp) { BazarBeasts.play(layer, 'mark', { x: t.x, y: t.y, w: t.w, h: t.h, what: what, v: v }, delay, sp); }
  // somma quello che cambia a ogni carta, così tre spine sono un cuore solo col totale: i segni di una carta
  // escono uno dopo l'altro. Vale per le carte sul tavolo (x, y) e per quelle del motore (uid)
  function tally(list) {
    var seen = [];
    function card(t) {
      var key = t.uid !== undefined ? 'u' + t.uid : Math.round(t.x) + ':' + Math.round(t.y);
      var c = seen.filter(function (s) { return s.key === key; })[0];
      if (!c) seen.push(c = { key: key, x: t.x, y: t.y, w: t.w, h: t.h, hurt: 0, heal: 0, atk: 0, down: 0, sh: 0, broke: 0, at: 0 });
      return c;
    }
    (list || []).forEach(function (e) {
      var fx = SHOTS[e.k]; if (!fx) return;
      var land = fx.draw in LAND ? LAND[fx.draw] : 350, at = HIT + land;
      if (fx.draw === 'soul') at = land + 250;
      if (fx.draw === 'pack') at = land + 800;
      // la carica degli altri Insetti non ha il corno: la spada arriva subito
      if (fx.draw === 'horn' && !e.to.some(function (t) { return t.gored; })) at = HIT;
      (e.to || []).forEach(function (t) {
        var v = { hurt: t.n || 0, heal: t.heal || 0, atk: t.charge || 0, down: fx.draw === 'smoke' ? 0 : t.lost || 0, sh: t.armor || 0, broke: t.broke || 0 };
        if (fx.draw === 'soul' && t.up) { v.atk = t.up[0]; v.heal = t.up[1]; }
        if (fx.draw === 'pack') v.atk = 1;
        if (!v.hurt && !v.heal && !v.atk && !v.down && !v.sh && !v.broke) return;
        var c = card(t);
        Object.keys(v).forEach(function (k) { c[k] += v[k]; });
        c.at = Math.max(c.at, at);
      });
    });
    seen.forEach(function (c) {
      c.marks = [['heart', -c.hurt], ['heart', c.heal], ['sword', c.atk], ['sword', -c.down], ['shield', -c.broke], ['shield', c.sh]].filter(function (m) { return m[1]; });
    });
    return seen;
  }
  function marks(layer, list, sp) {
    tally(list).forEach(function (c) {
      c.marks.forEach(function (m, i) { mark(layer, c, m[0], m[1], c.at + i * 1200, sp); });
    });
  }

  // Ugo: la sua anima vola nel compagno, che prende attacco e vita (up)
  function souls(layer, e, sp) {
    e.to.forEach(function (t) {
      var a = e.from, ms = BazarBeasts.SOUL_MS;
      BazarBeasts.play(layer, 'soul', { x: a.x, y: a.y, w: a.w, h: a.h, to: t }, ms, sp);
    });
  }

  // Mariute: il fumo va sul nemico, la sua carta si spegne e perde attacco
  function smokes(layer, e, sp) {
    e.to.forEach(function (t) {
      var veil = add(layer, at(t.x, t.y, t.w, t.h) + 'border-radius:8px;background:rgba(27,34,22,.25);-webkit-backdrop-filter:grayscale(.9);backdrop-filter:grayscale(.9)');
      run(veil, [{ opacity: 0 }, { opacity: 1, offset: 0.27 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1550, 2900, sp);
      BazarBeasts.play(layer, 'smoke', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from, lost: t.lost }, 0, sp);
    });
  }

  // il Branco (categoria Bestie): il logo si timbra sulle altre Bestie, che prendono 1 attacco
  function packs(layer, e, sp) {
    e.to.forEach(function (t) {
      var ms = BazarBeasts.PACK_MS;
      BazarBeasts.play(layer, 'pack', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from }, ms, sp);
    });
  }

  // list: [{ k, from: {x,y,w,h,html?}, to: [{x,y,w,h,heal?}], bit?: {x,y,w,h}, own? }]
  function play(layer, list, speed) {
    var sp = speed || 1;
    if (!layer || !layer.animate) return;
    var lit = [], thorns = [];
    marks(layer, list, sp);
    list.forEach(function (e) {
      var fx = SHOTS[e.k];
      if (!fx || !e.from || !(e.to.length || e.bit)) return;
      // una sola luce per creatura, anche se agisce più volte
      if (lit.indexOf(e.from) < 0) { lit.push(e.from); source(layer, e.from, fx.c, sp); }
      if (fx.draw === 'fangs') { fangs(layer, e, sp); return; }
      if (fx.draw === 'soul') { souls(layer, e, sp); return; }
      if (fx.draw === 'pack') { packs(layer, e, sp); return; }
      if (fx.draw === 'smoke') { smokes(layer, e, sp); return; }
      if (fx.draw === 'zap') { zaps(layer, e, sp); return; }
      if (fx.draw === 'mend') return;
      if (fx.draw === 'wall') {
        e.to.forEach(function (t, i) { BazarBeasts.play(layer, 'wallup', { x: t.x, y: t.y, w: t.w, h: t.h, i: i }, 0, sp); });
        return;
      }
      // l'ascia va solo a chi perde lo scudo (l'oro ha tra i bersagli anche se stessa)
      if (fx.draw === 'axe') {
        e.to.forEach(function (t) { if (t.broke) BazarBeasts.play(layer, 'axe', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from }, BazarBeasts.AXE_MS, sp); });
        return;
      }
      // il corno va sul bersaglio; su chi carica resta solo la spada
      if (fx.draw === 'horn') {
        e.to.forEach(function (t) { if (t.gored) BazarBeasts.play(layer, 'horn', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from }, BazarBeasts.HORN_MS, sp); });
        return;
      }
      // l'occhio si apre sulla preda; su Adalberto resta solo la spada
      if (fx.draw === 'eye') {
        e.to.forEach(function (t) { if (t.eyed) BazarBeasts.play(layer, 'eye', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from }, BazarBeasts.EYE_MS, sp); });
        return;
      }
      // il pugnale va sul bersaglio; su Burletta resta solo la spada
      if (fx.draw === 'dagger') {
        e.to.forEach(function (t) { if (t.stab) BazarBeasts.play(layer, 'dagger', { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from }, BazarBeasts.DAG_MS, sp); });
        return;
      }
      // vita e attacco dati: prima il cuore, poi la spada
      if (fx.draw === 'heart' || fx.draw === 'sword') {
        e.to.forEach(function (t) {
          // la vita data al giocatore vola già col suo cuore insieme ai punti vita (lifeFly in script.js)
          var c = { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from, gain: t.gain, sword: t.sword };
          if (t.gain) BazarBeasts.play(layer, 'heart', c, HIT, sp);
          if (t.sword) BazarBeasts.play(layer, 'sword', c, t.gain ? HIT + 1650 : HIT, sp);
        });
        return;
      }
      // ragnatela: parte da Andreina; spine: ognuna col suo numero, partono in fila
      if (fx.draw === 'web' || fx.draw === 'spines' || fx.draw === 'fire') {
        e.to.forEach(function (t) {
          var c = { x: t.x, y: t.y, w: t.w, h: t.h, from: e.from };
          if (fx.draw === 'spines') { c.i = thorns.filter(function (f) { return f === e.from; }).length; thorns.push(e.from); }
          BazarBeasts.play(layer, fx.draw === 'spines' ? 'spine' : fx.draw, c, HIT, sp);
        });
        return;
      }
      e.to.forEach(function (t) {
        // graffio e zampata si disegnano sulla carta colpita: chi agisce si illumina soltanto
        if (fx.draw) { BazarBeasts.play(layer, fx.draw, t, HIT, sp); return; }
        (fx.line ? line : shot)(layer, e.from, t, fx, sp);
        arrive(layer, t, fx, sp);
      });
    });
  }

  // quanto serve (a velocità 1) perché si vedano anche i segni
  function ms(list) {
    return tally(list).reduce(function (max, c) { return Math.max(max, c.at + c.marks.length * 1200); }, 0);
  }
  window.BazarPowers = { HIT: HIT, play: play, ms: ms, mark: mark };
})();
