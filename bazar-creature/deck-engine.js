/* Modalità Mazzo: regole e computer avversario. Niente DOM: gira anche con Node. */
(function (root) {
  'use strict';

  var LIFE = 30, HAND0 = 7, MAX_HAND = 8, END_HAND = 7, MAX_FIELD = 5, MANA = 24, MAX_SPELL = 3, GOLD = 5, GILD_EXTRA = 2;
  var COSTS = [1, 3, 5];
  // per categoria: le tre creature in ordine di costo
  var FAMS = {
    g: ['ugo', 'ciro', 'massimo'], m: ['tony', 'pierpaolo', 'franco'], i: ['andreina', 'maura', 'rina'],
    n: ['mauro', 'palmiro', 'daniele'], l: ['gennaro', 'adalberto', 'peppe'], r: ['nicoletta', 'tunzio', 'colore'],
    v: ['mariute', 'aspasio', 'spinosa'],
    b: ['burletta', 'zizabel', 'lahiri'],
    p: ['emiliano', 'santino', 'sandra']
  };
  // [attacco, HP, scudo] per i livelli 1-4 e oro
  var STATS = {
    ugo: [[3,3,0],[4,3,0],[4,5,1],[5,11,1],[8,13,2]],
    ciro: [[3,4,0],[4,5,0],[5,7,0],[7,9,1],[8,11,2]],
    massimo: [[4,7,0],[5,9,1],[6,11,2],[7,14,3],[8,16,4]],
    tony: [[1,2,0],[2,3,0],[3,3,1],[5,5,1],[8,8,2]],
    pierpaolo: [[4,3,0],[5,4,0],[7,5,0],[8,7,1],[10,9,2]],
    franco: [[5,5,0],[6,7,1],[7,9,1],[9,11,2],[10,13,3]],
    andreina: [[1,2,0],[1,3,0],[2,3,0],[3,3,0],[3,5,0]],
    maura: [[2,4,0],[3,5,0],[5,6,0],[7,7,1],[8,9,2]],
    rina: [[4,6,0],[6,7,0],[7,8,1],[9,11,1],[10,13,2]],
    mauro: [[1,4,0],[2,5,0],[3,6,0],[5,7,1],[6,9,2]],
    palmiro: [[3,4,0],[4,5,0],[5,7,0],[6,10,0],[8,11,0]],
    daniele: [[4,7,0],[5,9,0],[6,10,1],[8,12,1],[9,14,2]],
    gennaro: [[2,3,0],[2,5,0],[3,6,1],[4,8,1],[6,10,2]],
    adalberto: [[4,3,0],[5,5,0],[6,6,0],[7,8,1],[9,10,2]],
    peppe: [[3,6,1],[4,8,1],[5,10,2],[6,13,2],[7,15,3]],
    nicoletta: [[2,2,0],[3,2,0],[4,4,0],[5,5,1],[7,8,2]],
    tunzio: [[2,6,0],[3,7,0],[4,9,1],[5,12,1],[6,13,2]],
    colore: [[5,6,0],[6,7,0],[7,9,0],[9,11,1],[10,13,2]],
    mariute: [[2,7,0],[3,8,0],[3,10,1],[4,12,1],[5,14,2]],
    aspasio: [[3,6,0],[5,7,0],[6,8,1],[7,10,1],[9,12,2]],
    spinosa: [[5,8,0],[6,10,0],[7,11,1],[9,13,1],[11,15,2]],
    emiliano: [[3,3,0],[4,4,0],[5,5,0],[6,6,1],[8,8,2]],
    santino: [[3,7,0],[4,8,0],[5,9,1],[6,11,1],[8,13,2]],
    sandra: [[5,7,0],[6,9,0],[7,10,1],[9,12,1],[11,14,2]],
    burletta: [[3,3,0],[4,3,0],[5,4,0],[6,5,1],[8,7,1]],
    zizabel: [[4,5,0],[5,6,0],[6,7,1],[7,9,1],[9,10,2]],
    lahiri: [[3,7,0],[4,8,0],[5,9,1],[6,11,1],[7,13,2]]
  };
  var CHR = {};
  Object.keys(FAMS).forEach(function (f) { FAMS[f].forEach(function (c, i) { CHR[c] = { fam: f, cost: COSTS[i] }; }); });
  var SPELL = { potion: { cost: 2, v: [2,4,6] }, blade: { cost: 2, v: [2,3,5] }, stone: { cost: 2, v: [1,2,3] }, bolt: { cost: 3, v: [2,4,6] },
    meteor: { cost: 3, v: [1,2,3] }, frost: { cost: 2, v: [2,3,5] }, feather: { cost: 2, v: [1,3,5] } };
  // le magie che si tirano sull'avversario
  var FOE_SPELL = { bolt: true, meteor: true, frost: true };
  // ogni mazzo ha le stesse magie: 3 per tipo
  // ogni mazzo ha 4 delle 7 magie, scelte per le sue categorie
  var DECKS = {
    gn: { cats: ['g', 'n'], spells: { potion: 3, blade: 3, stone: 3, bolt: 3 } },
    mr: { cats: ['m', 'r'], spells: { potion: 3, blade: 3, bolt: 3, feather: 3 } },
    il: { cats: ['i', 'l'], spells: { potion: 3, stone: 3, bolt: 3, meteor: 3 } },
    vr: { cats: ['v', 'r'], spells: { blade: 3, stone: 3, frost: 3, feather: 3 } },
    bm: { cats: ['b', 'm'], spells: { potion: 3, blade: 3, frost: 3, meteor: 3 } },
    pi: { cats: ['p', 'i'], spells: { potion: 3, blade: 3, bolt: 3, frost: 3 } }
  };

  function buildDeck(key) {
    var d = DECKS[key], out = [], i;
    d.cats.forEach(function (f) {
      FAMS[f].forEach(function (c) { for (i = 0; i < 4; i++) out.push({ t: 'mon', chr: c }); });
      for (i = 0; i < MANA / 2; i++) out.push({ t: 'mana', c: f });
    });
    Object.keys(d.spells).forEach(function (s) { for (i = 0; i < d.spells[s]; i++) out.push({ t: 'spell', s: s, lv: 1 }); });
    return out;
  }
  function shuffle(a, rng) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // Mescolata bilanciata: il mazzo è fatto di gruppi di 5 carte (un mana per colore, due creature, una magia),
  // ognuno mescolato al suo interno, così non capitano lunghe serie di soli mana o senza mana
  function deal(cards, rng) {
    function pile(test) { return shuffle(cards.filter(test), rng); }
    var colors = [];
    cards.forEach(function (c) { if (c.t === 'mana' && colors.indexOf(c.c) < 0) colors.push(c.c); });
    var mana = colors.sort().map(function (f) { return pile(function (c) { return c.t === 'mana' && c.c === f; }); });
    var mons = pile(function (c) { return c.t === 'mon'; }), spells = pile(function (c) { return c.t === 'spell'; });
    var out = [];
    while (out.length < cards.length) {
      var block = [];
      mana.forEach(function (m) { if (m.length) block.push(m.pop()); });
      block = block.concat(mons.splice(0, 2), spells.splice(0, 1));
      out = out.concat(shuffle(block, rng));
    }
    return out;
  }
  function newGame(o) {
    var rng = o.rng || Math.random, uid = 0;
    var S = { turn: 0, active: o.first === undefined ? (rng() < 0.5 ? 0 : 1) : o.first, winner: null, pending: null, ev: [], uid: 0, p: [] };
    S.rng = rng;
    o.decks.forEach(function (key) {
      var deck = buildDeck(key);
      deck.forEach(function (c) { c.uid = ++uid; });
      deck = deal(deck, rng);
      S.p.push({ key: key, life: LIFE, deck: deck, hand: deck.splice(0, HAND0), field: [], mana: {}, used: {}, put: false, attacked: false, mulled: false });
    });
    S.uid = uid;
    return S;
  }
  function mulligan(S, p) {
    var me = S.p[p];
    if (me.mulled || S.turn > 0) return false;
    me.deck = deal(me.deck.concat(me.hand), S.rng);
    me.hand = me.deck.splice(0, HAND0);
    me.mulled = true;
    return true;
  }

  // ---------- valori di una creatura sul campo ----------
  function base(u) { return STATS[u.chr][u.lv - 1]; }
  function find(list, uid) { for (var i = 0; i < list.length; i++) if (list[i].uid === uid) return list[i]; return null; }
  function ownerOf(S, u) { return S.p[0].field.indexOf(u) >= 0 ? 0 : 1; }
  function some(side, chr, gold, but) { return side.field.filter(function (x) { return x.chr === chr && x !== but && (!gold || x.lv === GOLD); }); }
  function fam(u) { return CHR[u.chr].fam; }
  function step(u, a, b) { return u.lv < 3 ? a : b; }
  function atk(S, p, u) {
    var n = base(u)[0] + u.ba + u.pack + (u.ta || 0) + sync(S.p[p], u);
    if (fam(u) === 'n') some(S.p[p], 'mauro').forEach(function (m) { n += step(m, 1, 2); });
    // il fumo di Mariute toglie attacco fino a fine combattimento, mai sotto 1
    if (u.smoke) n = Math.max(Math.min(n, 1), n - u.smoke);
    return Math.max(0, n - (u.ti || 0));
  }
  function maxHp(u) { return base(u)[1] + u.bh + (u.th || 0); }
  function hp(u) { return maxHp(u) - u.dmg; }
  function shieldMax(S, p, u) { return base(u)[2] + u.bs + (u.ts || 0) + (some(S.p[p], 'franco', true, u).length ? 1 : 0) + company(S.p[p], u); }
  // la Compagnia: con almeno due Viandanti diversi in campo, ognuno ha +1 scudo
  function company(side, u) { return fam(u) === 'b' && side.field.some(function (x) { return fam(x) === 'b' && x.chr !== u.chr; }) ? 1 : 0; }
  // Robot: con almeno due Robot diversi in campo, ognuno ha +1 attacco
  function sync(side, u) { return fam(u) === 'p' && side.field.some(function (x) { return fam(x) === 'p' && x.chr !== u.chr; }) ? 1 : 0; }
  function raiseWall(S, side) { var by = some(side, 'santino')[0]; if (by) pow(S, 'santino', by.uid, side.field.map(function (x) { return { uid: x.uid }; })); }
  // 5antino, Firewall: quanto viene tolto al primo danno di ogni turno (l'oro lo annulla)
  function wall(side) { return some(side, 'santino').reduce(function (m, x) { return Math.max(m, x.lv === GOLD ? 99 : x.lv < 3 ? 1 : x.lv - 1); }, 0); }
  // Sandr4: il nemico agganciato subisce danni in più
  function marked(S, p, u) { return some(S.p[1 - p], 'sandra').reduce(function (m, x) { return x.aim === u.uid ? Math.max(m, x.lv < 3 ? 1 : Math.min(x.lv, 4) - 1) : m; }, 0); }
  function lock(S, p, u, not) {
    var list = S.p[1 - p].field.filter(function (x) { return hp(x) > 0 && x.uid !== not; });
    u.aim = list.length ? list.reduce(function (a, b) { return hp(b) > hp(a) ? b : a; }).uid : 0;
    if (u.aim) { log(S, { t: 'mark', uid: u.aim }); pow(S, 'sandra', u.uid, [{ uid: u.aim }]); }
  }
  // 3miliano: ogni seconda volta che attacca o para scarica un fulmine che salta lo scudo (l'oro su due nemici)
  function zap(S, p, u) {
    if (u.chr !== 'emiliano' || hp(u) <= 0) return;
    u.zaps = (u.zaps || 0) + 1;
    if (u.zaps % 2) return;
    var aims = S.p[1 - p].field.filter(function (x) { return hp(x) > 0 && !hidden(x); });
    for (var i = 0; i < (u.lv === GOLD ? 2 : 1) && aims.length; i++) strikeFx(S, 'emiliano', u, 1 - p, aims.splice(Math.floor(S.rng() * aims.length), 1)[0], u.lv < 3 ? 1 : 2, true);
  }
  // Burletta oro, Nell'ombra: non si può colpire finché non attacca o para
  function hidden(u) { return u.chr === 'burletta' && u.lv === GOLD && !u.out; }
  function shield(S, p, u) { return Math.max(0, shieldMax(S, p, u) - u.worn); }

  // pozione, lama e scudo su una creatura valgono fino alla fine del turno in cui si usano.
  // Gli HP in più assorbono per primi i danni presi nel frattempo, quindi alla scadenza non muore nessuno
  function expire(u) {
    if (u.th) u.dmg -= Math.min(u.th, Math.max(0, u.dmg - u.d0));
    u.ta = u.th = u.ts = u.ti = u.fr = 0;
  }
  function creature(uid, chr) {
    return { uid: uid, chr: chr, lv: 1, dmg: 0, ba: 0, bh: 0, bs: 0, ta: 0, th: 0, ts: 0, ti: 0, fr: 0, d0: 0, pack: 0, worn: 0, smoke: 0, petals: 0, sick: true, done: false, web: 0, webbed: 0, struck: false, out: false };
  }

  function log(S, e) { S.ev.push(e); }
  // abilità scattata: chi e su chi, solo per l'animazione. to = [{ uid, n }] oppure [{ face: giocatore }]
  function pow(S, k, uid, to, bit) { if (to.length || bit) log(S, { t: 'pow', k: k, from: uid, to: to, bit: bit }); }
  function strikeFx(S, k, from, p, u, n, pierce) {
    // chi è già caduto non riceve più abilità
    if (hp(u) <= 0 || hidden(u)) return;
    var was = u.worn, got = hit(S, p, u, n, 0, pierce), to = { uid: u.uid, n: got.dealt };
    if (u.worn > was) to.broke = u.worn - was;
    pow(S, k, from.uid, [to]);
  }
  function checkWin(S) {
    if (S.winner !== null) return;
    var a = S.p[0].life <= 0, b = S.p[1].life <= 0;
    if (a || b) S.winner = a && b ? S.active : a ? 1 : 0;
  }
  function gain(S, p, n, from, lit) {
    var me = S.p[p];
    // chi è già a zero ha perso: nessuna cura lo riporta in piedi
    if (me.life <= 0) return;
    var got = Math.max(0, Math.min(me.top || LIFE, me.life + n) - me.life);
    me.life += got;
    if (got) log(S, lit ? { t: 'heal', p: p, n: got, from: from, lit: 1 } : { t: 'heal', p: p, n: got, from: from });
  }
  function face(S, p, n) { if (n > 0) { S.p[p].life -= n; log(S, { t: 'face', p: p, n: n }); } }

  // un colpo: prima lo scudo, poi la vita. extra = veleno, ignora lo scudo
  function hit(S, p, u, n, extra, pierce) {
    var out = { dealt: 0, excess: 0 };
    extra = extra || 0;
    if (n + extra <= 0 || hidden(u)) return out;
    if (u.chr === 'ciro' && u.lv === GOLD && !u.blocked) { u.blocked = true; log(S, { t: 'block', uid: u.uid }); return out; }
    n += marked(S, p, u);
    var w = u.walled ? 0 : wall(S.p[p]);
    if (w) { u.walled = true; var cut = Math.min(w, n + extra), first = Math.min(cut, n); n -= first; extra -= cut - first; log(S, { t: 'wall', uid: u.uid }); if (n + extra <= 0) return out; }
    if (!pierce) { var soak = Math.min(shield(S, p, u), n); u.worn += soak; n -= soak; if (soak) log(S, { t: 'soak', uid: u.uid, n: soak }); }
    n += extra;
    if (u.chr === 'rina' && u.lv === GOLD) n = Math.min(n, 4);
    var before = hp(u);
    if (u.chr === 'daniele' && u.lv === GOLD && !u.saved && before > 0 && n >= before) { u.saved = true; n = before - 1; }
    if (n <= 0 || before <= 0) return out;
    u.dmg += n;
    out.dealt = Math.min(n, before);
    out.excess = n - out.dealt;
    log(S, { t: 'hit', uid: u.uid, n: n });
    // chi è ferito si infuria
    if (hp(u) > 0) {
      if (u.chr === 'daniele') {
        var mad = [u].concat(S.p[p].field.filter(function (x) { return x !== u && fam(x) === 'n' && hp(x) > 0; }));
        pow(S, 'sword', u.uid, mad.map(function (x) { var rage = x === u ? step(u, 1, 2) : 1; x.ba += rage; return { uid: x.uid, sword: rage }; }));
      }
    }
    return out;
  }
  function heal(S, u, n) { n = Math.min(n, u.dmg); if (n > 0 && hp(u) > 0) { u.dmg -= n; log(S, { t: 'mend', uid: u.uid, n: n }); } }

  // chi rinasce torna pulito: via fumo, gelo, ruggito, ragnatela e mirino (Sandr4 oro ne aggancia un altro)
  function cleanse(S, u) {
    u.smoke = 0; u.ti = 0; u.web = 0; u.webbed = 0;
    var o = 1 - ownerOf(S, u);
    some(S.p[o], 'sandra').forEach(function (x) { if (x.aim !== u.uid) return; x.aim = 0; if (x.lv === GOLD) lock(S, o, x, u.uid); });
  }
  // chi è a zero: rinasce, oppure muore e lascia i suoi effetti
  function cleanup(S) {
    var again = true, guard = 0;
    while (again && guard++ < 30) {
      again = false;
      for (var k = 0; k < 2; k++) {
        var p = k ? 1 - S.active : S.active, me = S.p[p];
        for (var i = 0; i < me.field.length; i++) {
          var u = me.field[i];
          if (hp(u) > 0) continue;
          again = true;
          if (u.chr === 'nicoletta' && !u.reborn) {
            u.reborn = true;
            u.dmg = maxHp(u) - [1, 2, 3, 5, 5][u.lv - 1];
            u.dmg = Math.max(0, u.dmg);
            cleanse(S, u);
            log(S, { t: 'reborn', uid: u.uid, why: 'ability' });
            if (u.lv === GOLD) S.p[1 - p].field.forEach(function (x) { strikeFx(S, 'nicoletta', u, 1 - p, x, 2, false); });
            continue;
          }
          // Piuma di fenice: finché dura, la creatura torna una volta
          if (u.fr) { u.dmg = Math.max(0, maxHp(u) - u.fr); u.fr = 0; cleanse(S, u); log(S, { t: 'reborn', uid: u.uid, why: 'feather' }); continue; }
          if (u.chr === 'ugo' && u.lv === GOLD && !u.revived) { u.revived = true; u.dmg = maxHp(u) - 1; cleanse(S, u); log(S, { t: 'reborn', uid: u.uid, why: 'ability' }); continue; }
          me.field.splice(i--, 1);
          log(S, { t: 'die', uid: u.uid, p: p });
          die(S, p, u);
        }
      }
    }
    checkWin(S);
    // Sandr4 oro: caduto il bersaglio, ne aggancia un altro
    S.p.forEach(function (side, p) { some(side, 'sandra', true).forEach(function (u) { if (u.aim && !find(S.p[1 - p].field, u.aim)) lock(S, p, u); }); });
  }
  function give(S, u, a, h) { u.ba += a; u.bh += h; log(S, { t: 'buff', uid: u.uid }); }
  function die(S, p, u) {
    var me = S.p[p];
    var alive = me.field.filter(function (x) { return hp(x) > 0; });
    if (u.chr === 'ugo') {
      if (u.lv >= 4) {
        alive.forEach(function (x) { var n = 3 + (fam(x) === 'g' ? 1 : 0); give(S, x, n, n); });
        pow(S, 'ugo', u.uid, alive.map(function (x) { var n = 3 + (fam(x) === 'g' ? 1 : 0); return { uid: x.uid, up: [n, n] }; }));
      }
      else if (alive.length) {
        var ghosts = alive.filter(function (x) { return fam(x) === 'g'; }), t = pick(ghosts.length ? ghosts : alive, S.rng);
        var m = u.lv + (fam(t) === 'g' ? 1 : 0);
        give(S, t, m, m);
        pow(S, 'ugo', u.uid, [{ uid: t.uid, up: [m, m] }]);
      }
    }
    if (u.chr === 'peppe') {
      var had = me.life;
      gain(S, p, Math.min(u.lv, 4), u.uid);
      if (me.life > had) pow(S, 'peppe', u.uid, [{ face: p }]);
      if (u.lv === GOLD) alive.forEach(function (x) { heal(S, x, x.dmg); });
    }
    if (u.chr === 'spinosa') for (var s = 0; s < Math.min(u.lv, 4); s++) {
      var aim = S.p[1 - p].field.filter(function (x) { return hp(x) > 0 && !hidden(x); });
      if (aim.length) strikeFx(S, 'spinosa', u, 1 - p, pick(aim, S.rng), u.lv === GOLD ? 2 : 1);
    }
    if (fam(u) === 'r') pow(S, 'pack', u.uid, alive.filter(function (x) { if (fam(x) !== 'r' || x.pack >= 2) return false; x.pack++; log(S, { t: 'buff', uid: x.uid }); return true; }).map(function (x) { return { uid: x.uid }; }));
  }
  function pick(a, rng) { return a[Math.floor(rng() * a.length)]; }

  // abilità di chi scende in campo, sale di livello o diventa oro
  function enter(S, p, u) {
    var me = S.p[p], foe = S.p[1 - p];
    var others = me.field.filter(function (x) { return x !== u && hp(x) > 0; });
    var strongest = foe.field.slice().sort(function (a, b) { return atk(S, 1 - p, b) - atk(S, 1 - p, a); });
    var n = Math.min(u.lv, 4);
    var aims = foe.field.filter(function (x) { return !hidden(x); });
    if (u.chr === 'ciro' && aims.length) {
      strikeFx(S, 'ciro', u, 1 - p, pick(aims, S.rng), n + (others.some(function (x) { return fam(x) === 'g'; }) ? 1 : 0), false);
    }
    if (u.chr === 'massimo' && others.length) { give(S, others[0], 0, 1); pow(S, 'massimo', u.uid, [{ uid: others[0].uid, gain: 1 }]); }
    if (u.chr === 'andreina' && strongest.length) {
      var free = strongest.filter(function (x) { return !x.web; });
      var prey = free[0] || strongest[0];
      // solo il resto di questo turno e il turno dell'avversario, a qualsiasi livello
      prey.web = 1;
      prey.webbed = u.lv === GOLD ? 2 : 1;
      log(S, { t: 'web', uid: prey.uid });
      pow(S, 'andreina', u.uid, [{ uid: prey.uid }]);
    }
    if (u.chr === 'pierpaolo') {
      if (others.length) {
        var same = others.filter(function (x) { return fam(x) === 'm'; }), t = pick(same.length ? same : others, S.rng);
        give(S, t, n, fam(t) === 'm' ? 1 : 0);
        pow(S, 'pierpaolo', u.uid, [{ uid: t.uid, sword: n, gain: fam(t) === 'm' ? 1 : 0 }]);
      }
      if (u.lv === GOLD && strongest.length) {
        var had = atk(S, 1 - p, strongest[0]);
        strongest[0].ti = (strongest[0].ti || 0) + Math.min(3, had);
        pow(S, 'pierpaolo_down', u.uid, [{ uid: strongest[0].uid, lost: had - atk(S, 1 - p, strongest[0]) }]);
      }
    }
    // la Notte prende attacco appena Mauro scende o sale di livello
    if (u.chr === 'mauro') pow(S, 'mauro', u.uid, me.field.filter(function (x) { return fam(x) === 'n' && hp(x) > 0; }).map(function (x) { return { uid: x.uid, sword: step(u, 1, 2) }; }));
    if (u.chr === 'franco') {
      var gain = function (x) { return n + (u.lv >= 3 && fam(x) === 'm' ? 1 : 0); };
      others.forEach(function (x) { give(S, x, 0, gain(x)); });
      pow(S, 'franco', u.uid, others.map(function (x) { return { uid: x.uid, gain: gain(x) }; }));
    }
    if (u.chr === 'sandra') lock(S, p, u);
    if (u.chr === 'gennaro' && u.lv === GOLD) foe.field.forEach(function (x) { strikeFx(S, 'gennaro', u, 1 - p, x, 2, false); });
    cleanup(S);
  }

  // ---------- mana ----------
  // temp = mana dati da un sacrificio: valgono solo nel turno e si spendono per primi
  function tempOf(side, c) { return (side.temp && side.temp[c]) || 0; }
  function tempAll(side) { return Object.keys(side.temp || {}).reduce(function (n, c) { return n + side.temp[c]; }, 0); }
  function free(side, c) { return (side.mana[c] || 0) - (side.used[c] || 0) + tempOf(side, c); }
  function freeAll(side) { return Object.keys(side.mana).reduce(function (n, c) { return n + (side.mana[c] || 0) - (side.used[c] || 0); }, tempAll(side)); }
  function costOf(card) { return card.t === 'mon' ? CHR[card.chr].cost : card.t === 'spell' ? SPELL[card.s].cost : 0; }
  function payColor(side, c, n) {
    var t = Math.min(n, tempOf(side, c));
    if (t) side.temp[c] -= t;
    if (n > t) side.used[c] = (side.used[c] || 0) + n - t;
  }
  // le magie usano mana di qualsiasi colore: prima quello che in mano serve meno
  function payAny(side, n) {
    var need = {};
    side.hand.forEach(function (c) { if (c.t === 'mon') { var f = CHR[c.chr].fam; need[f] = Math.max(need[f] || 0, CHR[c.chr].cost); } });
    while (n > 0 && tempAll(side) > 0) { payColor(side, Object.keys(side.temp).filter(function (c) { return side.temp[c] > 0; })[0], 1); n--; }
    while (n > 0) {
      var best = null, bs = -1e9;
      Object.keys(side.mana).forEach(function (c) { if (free(side, c) > 0) { var s = free(side, c) - (need[c] || 0); if (s > bs) { bs = s; best = c; } } });
      if (!best) return;
      payColor(side, best, 1); n--;
    }
  }

  // le creature chiedono poco più di metà dei mana del loro colore, il resto di qualsiasi colore
  function colorNeed(cost) { return (cost + 1) >> 1; }
  function canPay(side, f, cost) { return free(side, f) >= colorNeed(cost) && freeAll(side) >= cost; }
  function payMon(side, f, cost) { payColor(side, f, colorNeed(cost)); payAny(side, cost - colorNeed(cost)); }

  function yes() { return { ok: true }; }
  function no(why) { return { ok: false, why: why }; }
  function mine(S, p) { return S.winner === null && S.active === p && !S.pending && S.turn > 0; }
  function inHand(side, uid, t) { var c = find(side.hand, uid); return c && c.t === t ? c : null; }
  function drop(side, c) { side.hand.splice(side.hand.indexOf(c), 1); }

  function playMana(S, p, uid) {
    var me = S.p[p], c = inHand(me, uid, 'mana');
    if (!mine(S, p) || !c) return no('turn');
    if (me.put) return no('manaDone');
    me.put = true;
    me.mana[c.c] = (me.mana[c.c] || 0) + 1;
    drop(me, c);
    return yes();
  }
  // at: il posto in campo scelto trascinando (senza, va in fondo)
  function playCreature(S, p, uid, at) {
    var me = S.p[p], c = inHand(me, uid, 'mon');
    if (!mine(S, p) || !c) return no('turn');
    if (me.field.length >= MAX_FIELD) return no('full');
    var cost = CHR[c.chr].cost, f = CHR[c.chr].fam;
    if (!canPay(me, f, cost)) return no('mana');
    drop(me, c);
    payMon(me, f, cost);
    var u = creature(c.uid, c.chr);
    me.field.splice(at === undefined ? me.field.length : at, 0, u);
    log(S, { t: 'spawn', uid: u.uid, p: p });
    enter(S, p, u);
    if (u.chr === 'santino') raiseWall(S, me);
    return yes();
  }
  // ---------- sacrificio ----------
  // una creatura già in campo da prima si toglie in cambio di mana del suo colore, una volta per turno.
  // Non muore: nessun effetto "quando muore"
  function sacValue(u) { return CHR[u.chr].cost >= 5 ? 2 : 1; }
  function sacWhy(S, p, uid) {
    var me = S.p[p], u = find(me.field, uid);
    if (!mine(S, p) || !u) return 'turn';
    if (me.sacked) return 'sacked';
    return u.sick ? 'fresh' : '';
  }
  function canSacrifice(S, p, uid) { return !sacWhy(S, p, uid); }
  function sacrifice(S, p, uid) {
    var me = S.p[p], why = sacWhy(S, p, uid);
    if (why) return no(why);
    var u = find(me.field, uid), c = fam(u), n = sacValue(u);
    me.field.splice(me.field.indexOf(u), 1);
    me.sacked = true;
    me.temp = me.temp || {};
    me.temp[c] = tempOf(me, c) + n;
    log(S, { t: 'sacrifice', uid: uid, p: p, color: c, n: n });
    cleanup(S);
    return yes();
  }
  // sacrificio e nuova creatura in un colpo solo, nello stesso posto
  function swap(S, p, handUid, uid) {
    var me = S.p[p], c = inHand(me, handUid, 'mon'), u = find(me.field, uid);
    var why = sacWhy(S, p, uid);
    if (!c || why) return no(why || 'turn');
    var cost = CHR[c.chr].cost, f = CHR[c.chr].fam;
    var after = { mana: me.mana, used: me.used, temp: JSON.parse(JSON.stringify(me.temp || {})) };
    after.temp[fam(u)] = (after.temp[fam(u)] || 0) + sacValue(u);
    if (!canPay(after, f, cost)) return no('mana');
    var at = me.field.indexOf(u);
    sacrifice(S, p, uid);
    var ev = S.ev.filter(function (e) { return e.t === 'sacrifice' && e.uid === uid; }).pop();
    var used = JSON.parse(JSON.stringify(me.used)), temp = JSON.parse(JSON.stringify(me.temp));
    var r = playCreature(S, p, handUid, at);
    // per l'animazione: da dove è arrivato il mana speso
    ev.paid = [];
    Object.keys(temp).forEach(function (k) { for (var j = tempOf(me, k); j < temp[k]; j++) ev.paid.push({ c: k, temp: true }); });
    Object.keys(me.used).forEach(function (k) { for (var j = used[k] || 0; j < me.used[k]; j++) ev.paid.push({ c: k }); });
    return r;
  }

  function levelUp(S, p, u, from) {
    var was = u.lv;
    u.lv = Math.max(u.lv, from ? from.lv : 0) + 1;
    u.dmg = 0; u.worn = 0; u.struck = false;
    log(S, { t: 'level', uid: u.uid, p: p, was: was, from: from ? { uid: from.uid, lv: from.lv } : undefined });
    enter(S, p, u);
  }
  function evolve(S, p, handUid, uid) {
    var me = S.p[p], c = inHand(me, handUid, 'mon'), u = find(me.field, uid);
    if (!mine(S, p) || !c || !u || u.chr !== c.chr) return no('turn');
    if (u.lv >= 4) return no('maxLevel');
    var cost = CHR[c.chr].cost, f = CHR[c.chr].fam;
    if (!canPay(me, f, cost)) return no('mana');
    drop(me, c);
    payMon(me, f, cost);
    levelUp(S, p, u);
    return yes();
  }
  // due uguali già in campo: gemelle (1+1, 2+2, 3+3), oppure una di livello 1 su una più alta
  function canFuse(a, b) { return !!a && !!b && a !== b && a.chr === b.chr && a.lv < 4 && b.lv < 4 && (a.lv === b.lv || Math.min(a.lv, b.lv) === 1); }
  function fuse(S, p, uid, onto) {
    var me = S.p[p], a = find(me.field, uid), u = find(me.field, onto);
    if (!mine(S, p) || !canFuse(a, u)) return no('turn');
    var cost = CHR[u.chr].cost, f = fam(u);
    if (!canPay(me, f, cost)) return no('mana');
    payMon(me, f, cost);
    me.field.splice(me.field.indexOf(a), 1);
    // i potenziamenti di tutte e due restano
    ['ba', 'bh', 'bs', 'ta', 'th', 'ts', 'ti'].forEach(function (k) { u[k] = (u[k] || 0) + (a[k] || 0); });
    ['fr', 'web', 'webbed', 'petals', 'zaps'].forEach(function (k) { u[k] = Math.max(u[k] || 0, a[k] || 0); });
    u.pack = Math.min(2, u.pack + a.pack);
    // chi ha già agito o usato un'abilità non riparte da capo
    ['done', 'tapped', 'out', 'again', 'didAgain', 'reborn', 'revived', 'saved'].forEach(function (k) { if (a[k]) u[k] = a[k]; });
    u.sick = u.sick && a.sick;
    u.d0 = 0;
    levelUp(S, p, u, a);
    return yes();
  }
  function gildCost(u) { return CHR[u.chr].cost + GILD_EXTRA; }
  function gild(S, p, uid) {
    var me = S.p[p], u = find(me.field, uid);
    if (!mine(S, p) || !u || u.lv !== 4) return no('turn');
    if (!canPay(me, fam(u), gildCost(u))) return no('mana');
    payMon(me, fam(u), gildCost(u));
    levelUp(S, p, u);
    return yes();
  }
  function canMerge(a, b) { return !!a && !!b && a !== b && a.t === 'spell' && b.t === 'spell' && a.s === b.s && a.lv === b.lv && a.lv < MAX_SPELL; }
  function merge(S, p, uid, onto) {
    var me = S.p[p], a = find(me.hand, uid), b = find(me.hand, onto);
    if (!mine(S, p) || !canMerge(a, b)) return no('turn');
    if (freeAll(me) < costOf(a)) return no('mana');
    drop(me, a);
    payAny(me, costOf(b));
    b.lv++;
    return yes();
  }

  // ---------- magie ----------
  function spellValue(S, p, card, target) {
    var v = SPELL[card.s].v[card.lv - 1], f = S.p[p].field;
    if (card.s === 'potion' && f.some(function (x) { return fam(x) === 'g'; })) v += 2;
    if (card.s === 'blade' && target && fam(target) === 'm') v += 2;
    if (card.s === 'stone' && target && fam(target) === 'i') v += 1;
    if (card.s === 'bolt' && f.some(function (x) { return fam(x) === 'n'; })) v += 2;
    if (card.s === 'meteor' && f.some(function (x) { return fam(x) === 'l'; })) v += 1;
    if (card.s === 'frost' && f.some(function (x) { return fam(x) === 'v'; })) v += 2;
    if (card.s === 'feather' && target && fam(target) === 'r') v += 2;
    return v + arcOf(f);
  }
  // Lahiri rinforza tutte le magie (due copie non si sommano)
  function arcOf(f) { return f.reduce(function (m, x) { return x.chr === 'lahiri' && hp(x) > 0 ? Math.max(m, step(x, 1, 2)) : m; }, 0); }
  // bersagli possibili di una magia: uid di creature, oppure 'me' per la pozione
  function spellTargets(S, p, card) {
    var ids = function (side) { return side.field.map(function (u) { return u.uid; }); };
    if (FOE_SPELL[card.s]) return ids(S.p[1 - p]).filter(function (id) { return !hidden(find(S.p[1 - p].field, id)); });
    if (card.s === 'potion') return ids(S.p[p]).concat(S.p[p].life < (S.p[p].top || LIFE) ? ['me'] : []);
    return ids(S.p[p]);
  }
  function mayCast(S, p) {
    if (S.winner !== null || S.turn === 0) return false;
    // durante un attacco: dopo che sono stati scelti i difensori, quante magie permettono i mana
    return S.pending ? S.pending.stage === 'react' : S.active === p;
  }
  function cast(S, p, uid, target) {
    var me = S.p[p], c = inHand(me, uid, 'spell');
    if (!mayCast(S, p) || !c) return no('turn');
    if (freeAll(me) < costOf(c)) return no('mana');
    if (spellTargets(S, p, c).indexOf(target) < 0) return no('target');
    drop(me, c);
    payAny(me, costOf(c));
    var t = target === 'me' ? null : find(me.field, target) || find(S.p[1 - p].field, target);
    var v = spellValue(S, p, c, t);
    var said = { t: 'spell', s: c.s, p: p, uid: target };
    if (arcOf(me.field)) said.arc = 1;   // l'animazione diventa viola
    log(S, said);
    if (c.s === 'bolt') hit(S, 1 - p, t, v, 0, true);
    else if (c.s === 'meteor') S.p[1 - p].field.slice().forEach(function (x) { hit(S, 1 - p, x, v, 0, true); });
    // il gelo toglie solo l'attacco che la creatura ha adesso: quello guadagnato dopo si somma tutto
    else if (c.s === 'frost') { t.ti = (t.ti || 0) + Math.min(v, atk(S, 1 - p, t)); log(S, { t: 'buff', uid: t.uid }); }
    else if (!t) gain(S, p, v);
    else {
      if (c.s === 'potion') { if (!t.th) t.d0 = t.dmg; t.th = (t.th || 0) + v; }
      else if (c.s === 'blade') t.ta = (t.ta || 0) + v;
      else if (c.s === 'feather') t.fr = Math.max(t.fr || 0, v);
      else t.ts = (t.ts || 0) + v;
      log(S, { t: 'buff', uid: t.uid });
    }
    // Lahiri oro, Eco: la prima magia della partita usata con lei in campo torna in mano
    if (!me.echoed && me.field.some(function (x) { return x.chr === 'lahiri' && x.lv === GOLD && hp(x) > 0; })) { me.echoed = true; me.hand.push(c); log(S, { t: 'echo', p: p, uid: c.uid }); }
    cleanup(S);
    return yes();
  }

  // ---------- attacco e difesa ----------
  // si attacca tutti insieme; chi difende decide chi para chi (anche in più d'uno sulla stessa creatura)
  function ready(u) { return !u.sick && !u.done && !u.web; }
  function canAttack(S, p, uid) {
    var me = S.p[p], u = find(me.field, uid);
    // un solo attacco per turno; chi può attaccare di nuovo (Tony oro) fa eccezione
    return !!u && mine(S, p) && ready(u) && atk(S, p, u) > 0 && (!me.attacked || !!u.again);
  }
  function attackers(S, p) { return S.p[p].field.filter(function (u) { return canAttack(S, p, u.uid); }).map(function (u) { return u.uid; }); }
  // chi può parare quell'attaccante: non chi è intrappolato; Adalberto lo para solo la creatura con meno HP
  function canBlock(S, p, uid, att) {
    var d = find(S.p[p].field, uid), a = find(S.p[1 - p].field, att);
    if (!d || !a || d.web || d.tapped) return false;
    if (a.chr !== 'adalberto') return true;
    // conta solo chi può parare: altrimenti Adalberto diventa imparabile
    return hp(d) === Math.min.apply(null, S.p[p].field.filter(function (x) { return !x.web && !x.tapped; }).map(hp));
  }
  function canReact(S, p) {
    var me = S.p[p], mana = freeAll(me);
    return me.hand.some(function (c) { return c.t === 'spell' && costOf(c) <= mana && spellTargets(S, p, c).length > 0; });
  }
  function attack(S, p, uids) {
    if (!mine(S, p)) return no('turn');
    var list = [].concat(uids);
    if (!list.length) return no('target');
    for (var i = 0; i < list.length; i++) {
      if (!canAttack(S, p, list[i]) || list.indexOf(list[i]) !== i) { var u = find(S.p[p].field, list[i]); return no(u && u.sick ? 'sick' : 'target'); }
    }
    S.p[p].attacked = true;
    // chi attacca si gira e non può parare fino al suo prossimo turno; Peppe no, resta di guardia
    list.forEach(function (id) { var u = find(S.p[p].field, id); u.out = true; if (u.chr !== 'peppe') u.tapped = true; });
    S.pending = { p: p, list: list, i: 0, blocks: {}, stage: 'block' };
    var o = 1 - p;
    if (!S.p[o].field.some(function (d) { return list.some(function (a) { return canBlock(S, o, d.uid, a); }); })) S.pending.stage = 'react';
    return yes();
  }
  // Peppe deve parare, se c'è un attaccante che può fermare
  function freeGuards(S, p, blocks) {
    var used = [];
    Object.keys(blocks).forEach(function (a) { used = used.concat(blocks[a]); });
    return S.p[p].field.filter(function (d) {
      return d.chr === 'peppe' && used.indexOf(d.uid) < 0 && S.pending.list.some(function (a) { return canBlock(S, p, d.uid, a); });
    });
  }
  // blocks = { uidAttaccante: [uidDifensori in ordine] }
  function block(S, p, blocks) {
    var q = S.pending;
    if (!q || q.stage !== 'block' || q.p === p) return no('turn');
    var seen = {}, ok = true;
    Object.keys(blocks).forEach(function (a) {
      if (q.list.indexOf(+a) < 0) ok = false;
      blocks[a].forEach(function (d) { if (seen[d] || !canBlock(S, p, d, +a)) ok = false; seen[d] = 1; });
    });
    if (!ok) return no('cantBlock');
    if (freeGuards(S, p, blocks).length) return no('guard');
    var copy = {};
    Object.keys(blocks).forEach(function (a) { if (blocks[a].length) copy[a] = blocks[a].slice(); });
    q.blocks = copy;
    Object.keys(copy).forEach(function (a) { copy[a].forEach(function (d) { find(S.p[p].field, d).out = true; }); });
    // chi è parato da più creature sceglie in che ordine colpirle
    q.stage = Object.keys(copy).some(function (a) { return copy[a].length > 1; }) ? 'order' : 'react';
    return yes();
  }
  // orders = { uidAttaccante: [gli stessi difensori, nell'ordine dei colpi] }
  function order(S, p, orders) {
    var q = S.pending;
    if (!q || q.stage !== 'order' || q.p !== p) return no('turn');
    var same = function (a, b) { return a.slice().sort().join() === b.slice().sort().join(); };
    if (!Object.keys(orders).every(function (a) { return q.blocks[a] && same(q.blocks[a], orders[a]); })) return no('target');
    Object.keys(orders).forEach(function (a) { q.blocks[a] = orders[a].slice(); });
    q.stage = 'react';
    return yes();
  }
  function permutations(list) {
    if (list.length < 2) return [list];
    var out = [];
    list.forEach(function (x, i) {
      permutations(list.slice(0, i).concat(list.slice(i + 1))).forEach(function (rest) { out.push([x].concat(rest)); });
    });
    return out;
  }
  // l'ordine migliore per chi attacca, un attaccante alla volta
  function chooseOrder(S, level) {
    var sk = SKILL[level] || SKILL.medio, q = S.pending, p = q.p, out = {};
    Object.keys(q.blocks).forEach(function (a) {
      if (q.blocks[a].length < 2) return;
      var best = q.blocks[a], bv = -Infinity;
      permutations(q.blocks[a]).forEach(function (list) {
        var c = clone(S);
        c.pending.blocks = JSON.parse(JSON.stringify(c.pending.blocks));
        Object.keys(out).forEach(function (k) { c.pending.blocks[k] = out[k]; });
        c.pending.blocks[a] = list;
        c.pending.stage = 'react';
        resolve(c);
        var v = score(c, p, sk.hold);
        if (v > bv) { bv = v; best = list; }
      });
      out[a] = best;
    });
    return out;
  }
  // finito il combattimento le creature rimaste tornano piene, scudo compreso
  function restore(S) {
    var out = [];
    S.p.forEach(function (side, p) {
      side.field.forEach(function (u) {
        var h = u.dmg, sh = Math.min(u.worn, shieldMax(S, p, u));
        u.dmg = 0; u.d0 = 0; u.worn = 0; u.smoke = 0;
        if (h > 0 || sh > 0) out.push({ t: 'restore', uid: u.uid, hp: h, shield: sh });
      });
    });
    out.forEach(function (e) { log(S, e); });
  }
  function beside(list, i) { return [list[i - 1], list[i + 1]].filter(function (x) { return x && hp(x) > 0; }); }
  function poisonOf(S, p, u) {
    if (u.chr !== 'maura') return 0;
    var bugs = S.p[p].field.filter(function (x) { return x !== u && fam(x) === 'i'; }).length;
    return Math.min(u.lv, 4) + (bugs >= 2 ? 1 : 0);
  }
  function drain(S, p, u, prey) {
    var was = u.dmg, pal = u.chr === 'palmiro' ? u : some(S.p[p], 'palmiro')[0];
    if (u.chr === 'palmiro') heal(S, u, Math.min(u.lv, 4));
    else if (fam(u) === 'n' && some(S.p[p], 'palmiro').length) heal(S, u, 1);
    var to = u.dmg < was ? [{ uid: u.uid }] : [];
    if (to.length || u.chr === 'palmiro') pow(S, 'palmiro', pal.uid, to, prey.uid);
  }
  // Mariute: chi scambia colpi con lei perde attacco; l'oro anche i due accanto
  function smoke(S, from, to, beside) {
    if (from.chr !== 'mariute') return;
    var list = (from.lv === GOLD ? [to].concat(beside) : [to]).filter(function (u) { return hp(u) > 0; });
    var to = list.map(function (u) {
      var side = S.p[0].field.indexOf(u) >= 0 ? 0 : 1, was = atk(S, side, u);
      // si toglie solo quello che si può togliere ora (mai sotto 1): un bonus successivo si somma tutto
      u.smoke += Math.min(from.lv < 3 ? 1 : 2, Math.max(0, was - 1));
      return { uid: u.uid, lost: was - atk(S, side, u) };
    }).filter(function (x) { return x.lost > 0; });
    if (to.length) pow(S, 'mariute', from.uid, to);
  }
  // Radici: con almeno due Piante in campo, chi è stata ferita in questo scambio recupera 1
  function roots(S, p, list) {
    if (S.p[p].field.filter(function (u) { return fam(u) === 'v' && hp(u) > 0; }).length < 2) return;
    list.forEach(function (u) {
      if (fam(u) !== 'v') return;
      var was = u.dmg;
      heal(S, u, 1);
      if (u.dmg < was) pow(S, 'roots', u.uid, [{ uid: u.uid, heal: 1 }]);
    });
  }
  // il combattimento di un solo attaccante; blockers = le creature che lo parano, in ordine
  function strike(S, p, uid, blockers) {
    var o = 1 - p, me = S.p[p], foe = S.p[o];
    var a = find(me.field, uid);
    if (!a) return;
    var ds = (blockers || []).map(function (id) { return find(foe.field, id); }).filter(Boolean);
    // era parato ma i difensori non ci sono più: il colpo va a vuoto
    var blocked = !!(blockers && blockers.length);
    var n = atk(S, p, a), charge = 0;
    if (!a.struck) {
      if (a.chr === 'rina') charge = Math.min(a.lv, 4) + 1;
      else if (fam(a) === 'i' && some(me, 'rina').length) charge = 1;
      n += charge;
    }
    if (a.chr === 'adalberto') n += step(a, 1, 2);
    // le ragnatele di Andreina aiutano gli Insetti
    var web = fam(a) === 'i' ? foe.field.reduce(function (m, x) { return x.web ? Math.max(m, x.webbed) : m; }, 0) : 0;
    n += web;
    // Aspasio: un attacco fa più danni, il successivo ti cura; l'oro fa tutte e due
    var care = 0, more = 0;
    if (a.chr === 'aspasio') {
      a.petals++;
      if (a.lv === GOLD || a.petals % 2 === 1) { more = Math.min(a.lv, 4); n += more; }
      if (a.lv === GOLD || a.petals % 2 === 0) care = Math.min(a.lv, 4);
    }
    // Burletta: il primo attacco colpisce per primo, con danni in più
    var ambush = a.chr === 'burletta' && !a.struck;
    if (ambush) n += step(a, 1, 2);
    a.struck = true;
    a.out = true;
    a.done = true;
    a.again = false;
    log(S, { t: 'attack', uid: a.uid, target: ds.length ? ds[0].uid : 'face', p: p, blocked: blocked });
    // Adalberto: l'occhio sulla preda, poi la spada con i danni in più
    if (a.chr === 'adalberto' && (ds.length || !blocked)) pow(S, 'adalberto', a.uid, [ds.length ? { uid: ds[0].uid, eyed: true } : { face: o, eyed: true }, { uid: a.uid, charge: step(a, 1, 2) }]);
    // Burletta: il pugnale alle spalle, poi la spada con i danni in più
    if (ambush && (ds.length || !blocked)) pow(S, 'burletta', a.uid, [ds.length ? { uid: ds[0].uid, stab: true } : { face: o, stab: true }, { uid: a.uid, charge: step(a, 1, 2) }]);
    // Rina carica: il corno sul bersaglio; chi prende la carica da lei mostra solo la spada
    if (charge && (ds.length || !blocked)) {
      var mine = { uid: a.uid, charge: charge };
      if (a.chr === 'rina') pow(S, 'rina', a.uid, [ds.length ? { uid: ds[0].uid, gored: true } : { face: o, gored: true }, mine]);
      else pow(S, 'rina', some(me, 'rina')[0].uid, [mine]);
    }
    // i danni in più di questo colpo si vedono sulla carta di chi attacca: Aspasio e le ragnatele
    if (more && (ds.length || !blocked)) pow(S, 'aspasio', a.uid, [{ uid: a.uid, charge: more }]);
    if (web && (ds.length || !blocked)) pow(S, 'sword', (some(me, 'andreina')[0] || a).uid, [{ uid: a.uid, charge: web }]);
    if (care) { var life = me.life; gain(S, p, care, a.uid); if (me.life > life) pow(S, 'aspasio', a.uid, [{ face: p }]); }
    if (!blocked) { face(S, o, n); zap(S, p, a); cleanup(S); checkWin(S); return; }
    if (!ds.length) return;
    var piercA = fam(a) === 'n' && some(me, 'mauro', true).length > 0;
    var pa = poisonOf(S, p, a);
    // la luna di Mauro: la Notte passa lo scudo
    if (piercA && ds.some(function (d) { return shield(S, o, d) > 0; })) pow(S, 'mauro', some(me, 'mauro', true)[0].uid, [{ uid: a.uid }]);
    // i colpi sono contemporanei: la forza dei difensori si legge prima
    var back = ds.map(function (d) {
      return { n: atk(S, o, d), poison: poisonOf(S, o, d), pierce: fam(d) === 'n' && some(foe, 'mauro', true).length > 0, near: beside(foe.field, foe.field.indexOf(d)) };
    });
    var ai = me.field.indexOf(a), nearA = beside(me.field, ai), nearFirst = back[0].near;
    var left = n, over = 0, dealt = false, dead = 0, bit = [];
    ds.forEach(function (d, k) {
      var share = left, got = { dealt: 0, excess: 0 };
      if (share > 0) {
        // Zizabel: prima del colpo spacca lo scudo; l'oro se lo prende
        if (a.chr === 'zizabel') {
          var taken = Math.min(Math.min(a.lv, 4), shield(S, o, d));
          if (taken) { d.worn += taken; if (a.lv === GOLD) a.worn -= taken; log(S, { t: 'soak', uid: d.uid, n: taken, broke: true }); pow(S, 'zizabel', a.uid, [{ uid: d.uid, broke: taken }].concat(a.lv === GOLD ? [{ uid: a.uid, armor: taken }] : [])); }
        }
        var alive = hp(d);
        got = hit(S, o, d, share, pa, piercA);
        if (pa && got.dealt + got.excess - pa < alive) pow(S, 'maura', a.uid, [{ uid: d.uid, n: Math.min(pa, got.dealt) }]);
        if (pa && a.lv === GOLD) back[k].near.forEach(function (x) { if (ds.indexOf(x) < 0 && hp(x) > 0 && !hidden(x)) { var g = hit(S, o, x, 0, pa); pow(S, 'maura', a.uid, [{ uid: x.uid, n: g.dealt }]); } });
      }
      // chi cade al primo colpo di Burletta non contrattacca
      var quiet = ambush && share > 0 && hp(d) <= 0;
      var stood = hp(a);
      var b = back[k], ret = quiet ? { dealt: 0, excess: 0 } : hit(S, p, a, b.n, b.poison, b.pierce);
      if (!quiet && b.poison && ret.dealt + ret.excess - b.poison < stood) pow(S, 'maura', d.uid, [{ uid: a.uid, n: Math.min(b.poison, ret.dealt) }]);
      if (!quiet && b.poison && d.lv === GOLD) nearA.forEach(function (x) { if (hp(x) <= 0 || hidden(x)) return; var g = hit(S, p, x, 0, b.poison); pow(S, 'maura', d.uid, [{ uid: x.uid, n: g.dealt }]); });
      // le spine di Tunzio
      if (d.chr === 'tunzio' && share > 0) strikeFx(S, 'tunzio', d, p, a, d.lv < 3 ? 1 : Math.min(d.lv, 4) - 1, d.lv === GOLD);
      if (a.chr === 'tunzio' && b.n > 0) strikeFx(S, 'tunzio', a, o, d, a.lv < 3 ? 1 : Math.min(a.lv, 4) - 1, a.lv === GOLD);
      if (!quiet) smoke(S, d, a, nearA);
      smoke(S, a, d, back[k].near.filter(function (x) { return ds.indexOf(x) < 0; }));
      if (got.dealt) roots(S, o, [d]);
      if (ret.dealt) roots(S, p, [a]);
      if (got.dealt && !dealt) dealt = d;
      if (ret.dealt) { drain(S, o, d, a); bit.push(d); }
      over = hp(d) <= 0 ? got.excess : 0;
      left = hp(d) <= 0 ? Math.max(0, got.excess - pa) : 0;
      if (hp(d) <= 0) dead++;
    });
    // la zampata di Colore
    if (a.chr === 'colore') {
      var near = nearFirst.filter(function (x) { return ds.indexOf(x) < 0 && hp(x) > 0 && !hidden(x); });
      if (near.length) {
        var side = a.lv === GOLD ? near : [near.slice().sort(function (x, y) { return hp(x) - hp(y); })[0]];
        side.forEach(function (x) { strikeFx(S, 'colore', a, o, x, Math.min(a.lv, 4), false); });
      }
    }
    zap(S, p, a);
    ds.forEach(function (d) { zap(S, o, d); });
    if (dealt) drain(S, p, a, dealt);
    // Palmiro oro recupera tutta la vita anche quando uccide parando
    if (hp(a) <= 0) bit.forEach(function (d) { if (d.chr === 'palmiro' && d.lv === GOLD) heal(S, d, d.dmg); });
    // il danno avanzato passa al giocatore solo se muoiono tutti i difensori
    if (dead === ds.length && over) face(S, o, over * (a.chr === 'adalberto' && a.lv === GOLD ? 2 : 1));
    if (dead && hp(a) > 0 && a.lv === GOLD) {
      if (a.chr === 'palmiro') heal(S, a, a.dmg);
      if (a.chr === 'tony' && !a.didAgain) { a.didAgain = true; a.again = true; a.done = false; }
    }
    cleanup(S);
  }
  // risolve il prossimo attaccante; torna true se ne restano
  function next(S) {
    var q = S.pending;
    if (!q) return false;
    q.stage = 'hit';
    var uid = q.list[q.i++];
    strike(S, q.p, uid, q.blocks[uid]);
    if (q.i >= q.list.length || S.winner !== null) { S.pending = null; return false; }
    return true;
  }
  function resolve(S) {
    if (!S.pending) return;
    while (next(S));
    restore(S);
  }

  // ---------- turni ----------
  function startTurn(S) {
    var p = S.active, me = S.p[p];
    S.turn++;
    S.p.forEach(function (side) { side.field.forEach(function (u) { u.worn = 0; u.blocked = false; u.walled = false; }); });
    me.used = {};
    me.put = false;
    me.attacked = false;
    me.sacked = false;
    me.field.forEach(function (u) {
      u.sick = false; u.done = false; u.again = false; u.didAgain = false; u.tapped = false;
      if (u.chr === 'gennaro') { u.ba += step(u, 1, 2); log(S, { t: 'buff', uid: u.uid }); pow(S, 'sword', u.uid, [{ uid: u.uid, sword: step(u, 1, 2) }]); }
    });
    // chi comincia non pesca al primo turno
    // con la mano piena la carta pescata si scarta, altrimenti la partita potrebbe non finire mai
    if (S.turn > 1) {
      if (!me.deck.length) { S.winner = 1 - p; log(S, { t: 'deckOut', p: p }); return; }
      var c = me.deck.shift();
      if (me.hand.length < MAX_HAND) { me.hand.push(c); log(S, { t: 'draw', p: p, uid: c.uid }); }
      else log(S, { t: 'burn', p: p, uid: c.uid });
    }
  }
  function begin(S) { if (S.turn === 0) startTurn(S); }
  // non si finisce il turno con più di 7 carte: drop è quella scartata per passare
  function mustDiscard(S, p) { return S.p[p].hand.length > END_HAND; }
  function endTurn(S, p, drop) {
    if (!mine(S, p)) return no('turn');
    var me = S.p[p];
    if (mustDiscard(S, p)) {
      var out = find(me.hand, drop);
      if (!out) return no('discard');
      me.hand.splice(me.hand.indexOf(out), 1);
      log(S, { t: 'discard', p: p, uid: out.uid });
    }
    me.field.forEach(function (u) {
      if (u.chr === 'tony') {
        var mates = me.field.filter(function (x) { return x !== u && fam(x) === 'm'; }).length;
        give(S, u, step(u, 1, 2), mates >= 2 ? 1 : 0);
        pow(S, 'sword', u.uid, [{ uid: u.uid, sword: step(u, 1, 2), gain: mates >= 2 ? 1 : 0 }]);
      }
      if (u.chr === 'massimo' && u.lv === GOLD) gain(S, p, 1, u.uid);
      if (fam(u) === 'l') gain(S, p, 1, u.uid, true);
      if (u.web) u.web--;
    });
    // anche quelli usati da chi difendeva
    S.p.forEach(function (side) { side.field.forEach(expire); });
    // chi è sopravvissuto torna pieno: il danno di magie e abilità non resta da un turno all'altro
    restore(S);
    // il mana temporaneo non speso svanisce
    if (tempAll(me)) {
      var gone = [];
      Object.keys(me.temp).forEach(function (c) { for (var i = 0; i < me.temp[c]; i++) gone.push(c); });
      log(S, { t: 'fade', p: p, colors: gone });
    }
    me.temp = {};
    S.active = 1 - p;
    startTurn(S);
    return yes();
  }

  // ---------- computer ----------
  function clone(S) {
    var c = JSON.parse(JSON.stringify(S));
    c.ev = [];
    c.rng = function () { return 0.5; };
    return c;
  }
  // il computer: miss = quanto spesso smette di giocare prima; vita e carte in più ai livelli alti
  var SKILL = {
    facile: { react: false, lazy: 0.5, dumb: 0.6, miss: 0.3, hold: 0.5 },
    medio: { react: true, lazy: 0.15, dumb: 0.1, miss: 0.06, hold: 1.2, evo: 4, keep: 8 },
    difficile: { react: true, dumb: 0, hold: 2.2, life: 5, evo: 4, keep: 8 },
    leggenda: { react: true, dumb: 0, hold: 2.2, life: 12, cards: 1, evo: 4, keep: 8 }
  };
  function handicap(S, p, level) {
    var sk = SKILL[level] || SKILL.medio, me = S.p[p];
    me.life += sk.life || 0;
    me.top = me.life;
    for (var i = 0; i < (sk.cards || 0); i++) me.hand.push(me.deck.shift());
  }
  function worth(S, p, u) {
    if (u.ta || u.th || u.ts || u.ti || u.fr) { u = JSON.parse(JSON.stringify(u)); expire(u); }
    var a = atk(S, p, u);
    return 2.5 + a * (u.web ? 0.6 : 1.2) + Math.max(0, hp(u)) * 0.8 + shieldMax(S, p, u) * 1.2 + u.lv * 0.8;
  }
  function score(S, p, hold) {
    // anche quando è persa, restare con più vita vale di più: aiuta a scegliere le parate
    if (S.winner !== null) return S.winner === p ? 1e6 : -1e6 + S.p[p].life * 100;
    var v = 0;
    for (var k = 0; k < 2; k++) {
      var side = S.p[k], s = side.life * 0.7 - (side.life < 10 ? (10 - side.life) * 1.2 : 0);
      side.field.forEach(function (u) { s += worth(S, k, u); });
      side.hand.forEach(function (c) { s += c.t === 'spell' ? hold * c.lv : 0.6; });
      v += k === p ? s : -s;
    }
    return v;
  }
  function manaChoice(S, p) {
    var me = S.p[p], best = null, bs = -1e9;
    me.hand.forEach(function (c) {
      if (c.t !== 'mana') return;
      var have = me.mana[c.c] || 0, s = -have * 0.5;
      me.hand.forEach(function (m) { if (m.t === 'mon' && CHR[m.chr].fam === c.c) s += CHR[m.chr].cost > have ? 3 : 0.5; });
      me.field.forEach(function (u) { if (fam(u) === c.c && CHR[u.chr].cost > have) s += 1; });
      if (s > bs) { bs = s; best = c; }
    });
    return best;
  }
  // la carta che serve meno: per il computer, e per chi lascia scadere il tempo
  function discardChoice(S, p) {
    var me = S.p[p], seen = {}, worst = null, low = 1e9;
    me.hand.forEach(function (c) {
      var v;
      if (c.t === 'mana') { seen[c.c] = (seen[c.c] || 0) + 1; v = 6 - (me.mana[c.c] || 0) - seen[c.c]; }
      else if (c.t === 'spell') v = 2 + c.lv;
      else v = 5 - Math.max(0, CHR[c.chr].cost - (me.mana[CHR[c.chr].fam] || 0)) + (twin(me, c.uid) ? 2 : 0);
      if (v < low) { low = v; worst = c; }
    });
    return worst && worst.uid;
  }
  // tutte le giocate dalla mano (esclusi mana e attacchi)
  function plays(S, p) {
    var me = S.p[p], out = [];
    me.hand.forEach(function (c) {
      if (c.t === 'mon') {
        out.push({ k: 'play', a: c.uid });
        me.field.forEach(function (u) {
          if (u.chr === c.chr && u.lv < 4) out.push({ k: 'evolve', a: c.uid, b: u.uid });
          else if (!me.sacked && !u.sick) out.push({ k: 'swap', a: c.uid, b: u.uid });
        });
      } else if (c.t === 'spell') {
        spellTargets(S, p, c).forEach(function (t) { out.push({ k: 'cast', a: c.uid, b: t }); });
        me.hand.forEach(function (o) { if (canMerge(c, o)) out.push({ k: 'merge', a: c.uid, b: o.uid }); });
      }
    });
    me.field.forEach(function (u) {
      if (u.lv === 4) out.push({ k: 'gild', a: u.uid });
      me.field.forEach(function (o) { if (canFuse(u, o)) out.push({ k: 'fuse', a: u.uid, b: o.uid }); });
    });
    return out;
  }
  function apply(S, p, m) {
    if (m.k === 'mana') return playMana(S, p, m.a);
    if (m.k === 'play') return playCreature(S, p, m.a, m.at);
    if (m.k === 'evolve') return evolve(S, p, m.a, m.b);
    if (m.k === 'fuse') return fuse(S, p, m.a, m.b);
    if (m.k === 'gild') return gild(S, p, m.a);
    if (m.k === 'sacrifice') return sacrifice(S, p, m.a);
    if (m.k === 'swap') return swap(S, p, m.a, m.b);
    if (m.k === 'merge') return merge(S, p, m.a, m.b);
    if (m.k === 'cast') return cast(S, p, m.a, m.b);
    if (m.k === 'attack') return attack(S, p, m.a);
    return endTurn(S, p, m.a);
  }
  function twin(side, uid) {
    var c = find(side.hand, uid);
    return side.field.some(function (u) { return u.chr === c.chr && u.lv < 4; });
  }
  // la mossa è possibile? si prova su una copia
  function check(S, p, m) { return apply(clone(S), p, m); }
  // unire due magie tiene aperto il turno solo se quella magia si può poi usare (o è da tirare all'avversario)
  function useful(S, p, m) {
    var me = S.p[p];
    if (m.k === 'merge') { var c = find(me.hand, m.a); if (!FOE_SPELL[c.s] && !spellTargets(S, p, c).length) return false; }
    return check(S, p, m).ok;
  }
  // resta qualcosa da fare in questo turno?
  function hasMove(S, p) {
    var me = S.p[p];
    if (!mine(S, p)) return false;
    if (!me.put && me.hand.some(function (c) { return c.t === 'mana'; })) return true;
    if (attackers(S, p).length) return true;
    return plays(S, p).some(function (m) { return useful(S, p, m); });
  }
  // chi para chi: si aggiunge ogni volta la parata (una o due creature) che migliora di più la posizione
  function chooseBlocks(S, p, level) {
    var sk = SKILL[level] || SKILL.medio, q = S.pending, blocks = {}, used = {};
    function value(b) {
      var c = clone(S);
      c.pending.blocks = b;
      var multi = Object.keys(b).some(function (a) { return b[a].length > 1; });
      if (multi) {
        c.pending.stage = 'order';
        order(c, c.pending.p, chooseOrder(c, 'difficile'));
      }
      c.pending.stage = 'react';
      resolve(c);
      return score(c, p, sk.hold);
    }
    function plus(att, ids) {
      var b = {};
      Object.keys(blocks).forEach(function (a) { b[a] = blocks[a].slice(); });
      b[att] = (b[att] || []).concat(ids);
      return b;
    }
    function take(att, ids) { blocks = plus(att, ids); ids.forEach(function (d) { used[d] = 1; }); }
    freeGuards(S, p, blocks).forEach(function (d) {
      var best = null, bv = -Infinity;
      q.list.forEach(function (a) {
        if (!canBlock(S, p, d.uid, a)) return;
        var v = value(plus(a, [d.uid]));
        if (v > bv) { bv = v; best = a; }
      });
      if (best !== null) take(best, [d.uid]);
    });
    for (var turn = 0; turn < MAX_FIELD; turn++) {
      // ai livelli bassi a volte lascia passare
      if (sk.lazy && S.rng() < sk.lazy) break;
      var now = value(blocks), pick = null, gainBest = 0.05;
      var spare = S.p[p].field.filter(function (d) { return !used[d.uid]; }).map(function (d) { return d.uid; });
      var groups = [];
      spare.forEach(function (x) {
        groups.push([x]);
        spare.forEach(function (y) { if (x !== y) groups.push([x, y]); });
      });
      q.list.forEach(function (a) {
        groups.forEach(function (g) {
          if (!g.every(function (d) { return canBlock(S, p, d, a); })) return;
          var gain = value(plus(a, g)) - now;
          if (sk.dumb) gain += (S.rng() - 0.5) * sk.dumb * 8;
          if (gain > gainBest) { gainBest = gain; pick = [a, g]; }
        });
      });
      if (!pick) break;
      take(pick[0], pick[1]);
    }
    return blocks;
  }
  // quanto ci si scopre: il danno che passerebbe se al prossimo turno l'avversario attaccasse con tutte,
  // parando le più forti con le creature non girate
  function exposed(S, p) {
    if (S.winner !== null) return 0;
    var guards = S.p[p].field.filter(function (u) { return !u.tapped && !u.web; }).length;
    var hits = S.p[1 - p].field.map(function (u) { return atk(S, 1 - p, u); }).sort(function (a, b) { return b - a; });
    var leak = hits.slice(guards).reduce(function (m, n) { return m + n; }, 0);
    return leak * 0.5 + (leak >= S.p[p].life ? 500 : 0);
  }
  // quanto vale attaccare con quel gruppo, contro la difesa migliore
  function attackValue(S, p, list, sk) {
    var c = clone(S);
    if (!attack(c, p, list).ok) return -Infinity;
    if (c.pending.stage === 'block') block(c, 1 - p, chooseBlocks(c, 1 - p, 'difficile'));
    if (c.pending.stage === 'order') order(c, p, chooseOrder(c, 'difficile'));
    resolve(c);
    return score(c, p, sk.hold) - exposed(c, p);
  }
  // la prossima mossa del computer: non la esegue, la restituisce
  function think(S, p, level) {
    var m = bestMove(S, p, level);
    // per passare con una carta di troppo bisogna dire quale si scarta
    if (!m && mine(S, p) && mustDiscard(S, p)) return { k: 'end', a: discardChoice(S, p) };
    return m;
  }
  function bestMove(S, p, level) {
    var sk = SKILL[level] || SKILL.medio, me = S.p[p];
    if (!mine(S, p)) return null;
    if (!me.put) { var mana = manaChoice(S, p); if (mana) return { k: 'mana', a: mana.uid }; }
    if (sk.miss && S.rng() < sk.miss) return null;
    var now = score(S, p, sk.hold), best = null, gainBest = 0.3;
    plays(S, p).forEach(function (m) {
      var c = clone(S);
      if (!apply(c, p, m).ok) return;
      var g = score(c, p, sk.hold) - now;
      // il danno di fulmine e meteora a fine turno sparisce: conta solo chi muore
      if (m.k === 'cast' && FOE_SPELL[(find(me.hand, m.a) || {}).s]) {
        var idle = clone(S);
        restore(idle);
        restore(c);
        g = score(c, p, sk.hold) - score(idle, p, sk.hold);
      }
      // unire due magie conviene solo con mana che avanza
      if (m.k === 'merge') g = freeAll(me) >= 4 ? 0.4 : -1;
      if (m.k === 'evolve' || m.k === 'gild') g += sk.evo || 0;
      // si sacrifica solo se il campo è pieno o la carta non si paga altrimenti, e se ci si guadagna davvero
      if (m.k === 'swap') {
        var card = find(me.hand, m.a);
        if (me.field.length < MAX_FIELD && canPay(me, CHR[card.chr].fam, CHR[card.chr].cost)) return;
        g -= 2;
        if (sk.keep && twin(me, m.a)) g -= sk.keep;
      }
      // una copia di una creatura già in campo si tiene per farla evolvere
      if (m.k === 'play' && sk.keep && twin(me, m.a)) g -= sk.keep;
      if (sk.dumb) g += (S.rng() - 0.5) * sk.dumb * 12;
      if (g > gainBest) { gainBest = g; best = m; }
    });
    if (best) return best;
    var can = attackers(S, p), group = null;
    if (!can.length) return null;
    now = score(S, p, sk.hold) - exposed(S, p);
    gainBest = -0.6;
    for (var mask = 1; mask < (1 << can.length); mask++) {
      var list = can.filter(function (x, i) { return mask & (1 << i); });
      var g = attackValue(S, p, list, sk) - now;
      if (sk.dumb) g += (S.rng() - 0.5) * sk.dumb * 14;
      if (g > gainBest) { gainBest = g; group = list; best = { k: 'attack', a: list }; }
    }
    // prima il potenziamento e poi l'attacco, se insieme rendono di più
    me.hand.forEach(function (card) {
      if (card.t !== 'spell' || FOE_SPELL[card.s]) return;
      can.forEach(function (uid) {
        var boosted = clone(S);
        if (!cast(boosted, p, card.uid, uid).ok) return;
        var list = group && group.indexOf(uid) >= 0 ? group : (group || []).concat(uid);
        var g = attackValue(boosted, p, list, sk) - now;
        if (sk.dumb) g += (S.rng() - 0.5) * sk.dumb * 14;
        if (g > gainBest + 0.5) { gainBest = g; best = { k: 'cast', a: card.uid, b: uid }; }
      });
    });
    return best;
  }
  // una magia in risposta a un attacco, oppure null
  function react(S, p, level) {
    var sk = SKILL[level] || SKILL.medio;
    if (!sk.react || !S.pending || !mayCast(S, p)) return null;
    var c0 = clone(S);
    resolve(c0);
    var plain = score(c0, p, sk.hold), best = null, gainBest = 0.5;
    S.p[p].hand.forEach(function (card) {
      if (card.t !== 'spell') return;
      spellTargets(S, p, card).forEach(function (t) {
        var c = clone(S);
        if (!cast(c, p, card.uid, t).ok) return;
        resolve(c);
        var g = score(c, p, sk.hold) - plain;
        if (g > gainBest) { gainBest = g; best = { k: 'cast', a: card.uid, b: t }; }
      });
    });
    return best;
  }
  // mano senza abbastanza mana, o quasi solo mana: si rimescola
  function wantsMulligan(S, p) {
    var n = S.p[p].hand.filter(function (c) { return c.t === 'mana'; }).length;
    return n < 2 || n > 5;
  }

  var API = {
    LIFE: LIFE, MAX_HAND: MAX_HAND, MAX_FIELD: MAX_FIELD, GOLD: GOLD, FAMS: FAMS, CHR: CHR, STATS: STATS, SPELL: SPELL, DECKS: DECKS, SKILL: SKILL,
    buildDeck: buildDeck, newGame: newGame, mulligan: mulligan, wantsMulligan: wantsMulligan, begin: begin, endTurn: endTurn,
    playMana: playMana, playCreature: playCreature, sacrifice: sacrifice, swap: swap, canSacrifice: canSacrifice, sacWhy: sacWhy, sacValue: sacValue, tempAll: tempAll, check: check, evolve: evolve, gild: gild, gildCost: gildCost, fuse: fuse, canFuse: canFuse, merge: merge, canMerge: canMerge,
    cast: cast, spellTargets: spellTargets, spellValue: spellValue, costOf: costOf, colorNeed: colorNeed, canPay: canPay, hasMove: hasMove, mustDiscard: mustDiscard, discardChoice: discardChoice, free: free, freeAll: freeAll,
    canAttack: canAttack, attackers: attackers, canBlock: canBlock, freeGuards: freeGuards, attack: attack, block: block, chooseBlocks: chooseBlocks, order: order, chooseOrder: chooseOrder, restore: restore,
    next: next, resolve: resolve, canReact: canReact,
    atk: atk, marked: marked, hp: hp, maxHp: maxHp, shield: shield, shieldMax: shieldMax, find: find,
    think: think, react: react, apply: apply, handicap: handicap
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.DeckEngine = API;
})(typeof window !== 'undefined' ? window : this);
