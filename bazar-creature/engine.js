(function (root) {
  'use strict';

  var MAX_BOARD = 7, MAX_HAND = 7, BUY_COST = 3, ROLL_COST = 1, SELL_GAIN = 1;
  var MAX_TIER = 4, MAX_GOLD = 10, START_HP = 20, MAX_LEVEL = 4, EVOLVE_COST = 4, GOLD_COST = 6, GOLD_LEVEL = 5;
  var SHOP_MONSTERS = 3, SHOP_SPELLS = 2;
  var UP_BASE = { 2: 4, 3: 6, 4: 8 };
  var DEFS = {}, MONSTERS = [], SPELLS = [];

  // mostri: [attacco, scudo, HP] per i livelli 1-4
  function hero(chr, name, fam, stats, power) {
    stats.forEach(function (s, i) {
      var lv = i + 1, id = chr + '_' + lv, p = power(lv);
      var d = { kind: 'mon', name: name, chr: chr, fam: fam, tier: lv, atk: s[0], armor: s[1], hp: s[2], art: id, power: { key: p.key, n: p.n } };
      d[p.when] = p.eff;
      DEFS[id] = d;
    });
    MONSTERS.push(chr + '_1');
  }
  hero('ciro', 'Ciro', 'fantasma', [[2,0,2],[3,0,3],[4,0,5],[6,1,7]], function (n) { return { when: 'inizio', eff: { t: 'damage', n: n }, key: 'ciro', n: n }; });
  hero('massimo', 'Massimo', 'fantasma', [[1,0,3],[1,1,6],[2,2,6],[3,3,10]], function (n) { var h = n < 3 ? 1 : 2; return { when: 'inizio', eff: { t: 'buffAll', atk: 0, hp: h }, key: 'massimo', n: h }; });
  hero('ugo', 'Ugo', 'fantasma', [[2,0,2],[3,0,2],[3,1,4],[4,1,10]], function (n) { return n < 4 ? { when: 'ultimo', eff: { t: 'buffOne', atk: n, hp: n }, key: 'ugo', n: n } : { when: 'ultimo', eff: { t: 'buffAll', atk: 3, hp: 3 }, key: 'ugo4', n: 3 }; });
  hero('franco', 'Franco', 'mostro', [[2,0,2],[2,1,3],[3,1,6],[4,2,9]], function (n) { return { when: 'grido', eff: { t: 'buffAll', atk: 0, hp: n }, key: 'franco', n: n }; });
  hero('pierpaolo', 'Pierpaolo', 'mostro', [[3,0,2],[3,0,3],[6,0,4],[7,1,6]], function (n) { return { when: 'grido', eff: { t: 'buffOne', atk: n, hp: 0 }, key: 'pierpaolo', n: n }; });
  hero('tony', 'Tony', 'mostro', [[2,0,2],[4,0,3],[4,1,3],[6,1,6]], function (n) { return { when: 'fine', eff: { t: 'buffSelf', atk: n, hp: 0 }, key: 'tony', n: n }; });

  // gli insetti avvelenano: danni in più che ignorano lo scudo, a ogni colpo dato o reso
  hero('maura', 'Maura', 'insetto', [[1,0,3],[2,0,3],[3,0,5],[6,1,6]], function (n) { return { when: 'veleno', eff: { t: 'poison', n: n }, key: 'maura', n: n }; });

  // Andreina: il nemico con più attacco salta i suoi primi N attacchi, e intanto non contrattacca
  hero('andreina', 'Andreina', 'insetto', [[2,0,2],[2,0,3],[2,0,4],[3,0,4]], function (n) { return { when: 'inizio', eff: { t: 'web', n: n }, key: 'andreina', n: n }; });
  // Rina: il primo attacco di ogni scontro è più forte
  hero('rina', 'Rina', 'insetto', [[1,0,3],[3,0,4],[4,1,4],[6,1,9]], function (n) { return { when: 'carica', eff: { t: 'charge', n: n + 1 }, key: 'rina', n: n + 1 }; });

  // carte oro: valori del livello 4 +2/+1/+2, stessa abilità più una
  var GOLD_STATS = { ciro: [7,2,9], massimo: [6,4,12], ugo: [7,2,12], franco: [7,3,11], pierpaolo: [9,2,8], tony: [12,2,8], maura: [6,2,6], andreina: [3,1,6], rina: [8,2,11] };
  MONSTERS.forEach(function (base) {
    var chr = DEFS[base].chr, four = DEFS[chr + '_4'], g = {}, k;
    for (k in four) g[k] = four[k];
    g.tier = GOLD_LEVEL; g.gold = true; g.atk = GOLD_STATS[chr][0]; g.armor = GOLD_STATS[chr][1]; g.hp = GOLD_STATS[chr][2];
    DEFS[chr + '_' + GOLD_LEVEL] = g;
  });

  // magie: effetto e costo per i livelli 1-4
  function spell(key, values, costs) {
    values.forEach(function (v, i) {
      DEFS[key + '_' + (i + 1)] = { kind: 'spell', chr: key, fam: 'magia', tier: i + 1, value: v, cost: costs[i], art: key };
    });
    SPELLS.push(key);
  }
  spell('potion', [3, 5, 7, 9], [1, 2, 3, 4]);
  spell('bolt', [2, 3, 5, 7], [1, 2, 3, 4]);
  spell('blade', [1, 2, 3, 4], [1, 1, 2, 3]);
  spell('stone', [1, 2, 3, 4], [1, 1, 2, 3]);

  // personaggi
  var CHARS = {
    guardiano: {},
    guaritrice: { cost: 1, heal: 2 },
    condottiero: { cost: 3 },
    addestratore: { evolve: 3 }
  };
  Object.keys(CHARS).forEach(function (k) { DEFS[k] = { kind: 'char', chr: k, fam: 'personaggio', art: k }; });
  // il mercante ha la sua carta ma non si sceglie
  DEFS.mercante = { kind: 'char', chr: 'mercante', fam: 'personaggio', art: 'mercante' };

  var uidCounter = 1;
  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function makeCard(id) {
    var d = DEFS[id];
    var u = { uid: uidCounter++, id: id };
    if (d.kind === 'mon') { u.atk = d.atk; u.hp = d.hp; u.max = d.hp; u.armor = d.armor; u.bAtk = 0; u.bArm = 0; }
    return u;
  }
  function copy(u) { var o = {}; for (var k in u) o[k] = u[k]; return o; }

  function newSide(name, chr) {
    return { name: name, chr: chr || 'guardiano', hp: START_HP, tier: 1, gold: 0, maxGold: 0, hand: [], board: [],
      shop: { m: [], s: [] }, frozen: false, upgradeCost: UP_BASE[2], usedPower: false };
  }
  function fillShop(side, rng) {
    while (side.shop.m.length < SHOP_MONSTERS) side.shop.m.push(pick(MONSTERS, rng));
    while (side.shop.s.length < SHOP_SPELLS) side.shop.s.push(pick(SPELLS, rng) + '_' + side.tier);
  }
  var COMP_PER_LOSS = 2, MAX_COMP = 5;
  function startTurn(side, turn, rng) {
    side.maxGold = Math.min(turn + 2, MAX_GOLD);
    // il computer di livello Leggenda ha 1 moneta in più un turno sì e uno no
    side.gold = side.maxGold + (side.extra && turn % 2 === 0 ? 1 : 0) + (side.comp || 0);
    side.usedPower = false;
    if (turn > 1 && side.tier < MAX_TIER) side.upgradeCost = Math.max(0, side.upgradeCost - 1);
    if (!side.frozen) side.shop = { m: [], s: [] };
    side.frozen = false;
    fillShop(side, rng);
  }

  function applyEffect(eff, ctx) {
    var rng = ctx.rng, c;
    if (eff.t === 'buffOne' || eff.t === 'buffAll') {
      c = ctx.own.filter(function (x) { return x !== ctx.self && x.hp > 0; });
      if (!c.length) return;
      if (eff.t === 'buffOne') c = [pick(c, rng)];
      c.forEach(function (t) { t.atk += eff.atk || 0; t.hp += eff.hp || 0; t.max += eff.hp || 0; });
    } else if (eff.t === 'buffSelf') {
      ctx.self.atk += eff.atk || 0; ctx.self.hp += eff.hp || 0; ctx.self.max += eff.hp || 0;
    }
  }

  function heal(side, n) { var before = side.hp; side.hp = Math.min(START_HP, side.hp + n); return side.hp - before; }
  // il Guardiano subisce 1 danno in meno ogni volta (minimo 1)
  function hurt(side, n) {
    if (n <= 0) return 0;
    if (side.chr === 'guardiano') n = Math.max(1, n - 1);
    side.hp -= n;
    return n;
  }

  // ---------- acquisto, mano, tavolo ----------
  function costOf(id) { var d = DEFS[id]; return d.kind === 'spell' ? d.cost : BUY_COST; }
  function buy(side, row, i, toBoard, pos, rng) {
    var id = side.shop[row][i];
    if (!id) return { ok: false, why: 'none' };
    if (side.gold < costOf(id)) return { ok: false, why: 'gold' };
    if (toBoard && DEFS[id].kind === 'mon') {
      if (side.board.length >= MAX_BOARD) return { ok: false, why: 'full' };
    } else if (side.hand.length >= MAX_HAND) return { ok: false, why: 'handFull' };
    side.gold -= costOf(id);
    side.shop[row].splice(i, 1);
    var u = makeCard(id);
    side.hand.push(u);
    if (toBoard && DEFS[id].kind === 'mon') place(side, side.hand.length - 1, pos, rng);
    return { ok: true, card: u };
  }
  function place(side, hi, pos, rng) {
    var u = side.hand[hi];
    if (!u || DEFS[u.id].kind !== 'mon') return { ok: false, why: 'none' };
    if (side.board.length >= MAX_BOARD) return { ok: false, why: 'full' };
    side.hand.splice(hi, 1);
    if (pos === undefined || pos > side.board.length) pos = side.board.length;
    side.board.splice(pos, 0, u);
    var d = DEFS[u.id];
    if (d.grido) applyEffect(d.grido, { own: side.board, self: u, rng: rng });
    return { ok: true, card: u };
  }
  function zoneOf(side, zone) { return zone === 'h' ? side.hand : side.board; }
  function sell(side, zone, i) {
    var z = zoneOf(side, zone);
    if (!z[i]) return { ok: false, why: 'none' };
    z.splice(i, 1);
    side.gold += SELL_GAIN;
    return { ok: true };
  }
  function moveTo(side, from, to) {
    if (from === to || !side.board[from] || to < 0 || to >= side.board.length) return false;
    var u = side.board.splice(from, 1)[0]; side.board.splice(to, 0, u); return true;
  }

  // ---------- evoluzione ----------
  function evolveCost(side, u) {
    if (u && DEFS[u.id].tier === MAX_LEVEL) return GOLD_COST;
    return CHARS[side.chr].evolve || EVOLVE_COST;
  }
  function allMons(side) { return side.board.concat(side.hand).filter(function (u) { return DEFS[u.id].kind === 'mon'; }); }
  // carte che servono per far salire u: 3 di livello 1 (u compresa se è di livello 1);
  // per l'oro, due carte di livello 4 dello stesso mostro
  function evolveParts(side, u) {
    var d = DEFS[u.id];
    if (d.kind !== 'mon' || d.tier >= GOLD_LEVEL) return null;
    var gold = d.tier === MAX_LEVEL, need = gold ? 1 : d.tier === 1 ? 2 : 3;
    var want = d.chr + '_' + (gold ? MAX_LEVEL : 1);
    var others = allMons(side).filter(function (x) { return x !== u && x.id === want; });
    if (others.length < need) return null;
    // prima quelle in mano, così il tavolo resta com'è
    others.sort(function (a, b) { return (side.hand.indexOf(b) >= 0) - (side.hand.indexOf(a) >= 0); });
    return [u].concat(others.slice(0, need));
  }
  function evolve(side, uid, rng) {
    var u = allMons(side).filter(function (x) { return x.uid === uid; })[0];
    var parts = u && evolveParts(side, u);
    if (!parts) return { ok: false, why: 'copies' };
    var cost = evolveCost(side, u);
    if (side.gold < cost) return { ok: false, why: 'gold' };
    side.gold -= cost;
    var d = DEFS[u.id], g = makeCard(d.chr + '_' + (d.tier + 1));
    // i bonus accumulati restano; la carta nuova ha tutta la vita
    parts.forEach(function (p) { var pd = DEFS[p.id]; g.atk += p.atk - pd.atk; g.max += p.max - pd.hp; });
    g.hp = g.max;
    // la carta nuova va al posto di una di quelle sul tavolo, altrimenti in mano
    var at = -1;
    for (var k = 0; k < parts.length && at < 0; k++) at = side.board.indexOf(parts[k]);
    var keep = at >= 0 ? side.board[at] : null;
    parts.forEach(function (p) {
      if (p === keep) return;
      var z = side.board.indexOf(p) >= 0 ? side.board : side.hand;
      z.splice(z.indexOf(p), 1);
    });
    if (keep) {
      side.board[side.board.indexOf(keep)] = g;
      var gd = DEFS[g.id];
      if (gd.grido) applyEffect(gd.grido, { own: side.board, self: g, rng: rng });
    } else side.hand.push(g);
    return { ok: true, card: g };
  }

  // ---------- personaggio, negozio, taverna ----------
  function usePower(side, uid) {
    var c = CHARS[side.chr];
    if (!c.cost) return { ok: false, why: 'none' };
    if (side.usedPower) return { ok: false, why: 'used' };
    if (side.gold < c.cost) return { ok: false, why: 'gold' };
    if (side.chr === 'guaritrice') {
      if (side.hp >= START_HP) return { ok: false, why: 'fullHp' };
      heal(side, c.heal);
    } else {
      var u = allMons(side).filter(function (x) { return x.uid === uid; })[0];
      if (!u) return { ok: false, why: 'target' };
      u.atk += 1; u.hp += 1; u.max += 1;
    }
    side.gold -= c.cost; side.usedPower = true;
    return { ok: true };
  }
  function roll(side, rng) {
    if (side.gold < ROLL_COST) return { ok: false, why: 'gold' };
    side.gold -= ROLL_COST;
    side.frozen = false;
    side.shop = { m: [], s: [] };
    fillShop(side, rng);
    return { ok: true };
  }
  function upgrade(side) {
    if (side.tier >= MAX_TIER) return { ok: false, why: 'max' };
    if (side.gold < side.upgradeCost) return { ok: false, why: 'gold' };
    side.gold -= side.upgradeCost;
    side.tier++;
    side.upgradeCost = side.tier < MAX_TIER ? UP_BASE[side.tier + 1] : 0;
    return { ok: true };
  }
  function toggleFreeze(side) { side.frozen = !side.frozen; return side.frozen; }
  function endTurn(side, rng) {
    side.board.forEach(function (u) {
      var d = DEFS[u.id];
      if (d.fine) applyEffect(d.fine, { own: side.board, self: u, rng: rng });
    });
  }

  // ---------- magie ----------
  // pozione: su di te o su un tuo mostro; lama e scudo: su un tuo mostro; fulmine: su un mostro avversario
  function spellTarget(id) { var k = DEFS[id].chr; return k === 'potion' ? 'heal' : k === 'bolt' ? 'enemy' : 'own'; }
  // targetUid null con la pozione = cura il giocatore
  function castSpell(side, hi, enemy, targetUid) {
    var card = side.hand[hi];
    if (!card || DEFS[card.id].kind !== 'spell') return { ok: false, why: 'none' };
    var d = DEFS[card.id], res = { ok: true, key: d.chr, n: d.value };
    if (d.chr === 'potion' && !targetUid) {
      if (side.hp >= START_HP) return { ok: false, why: 'fullHp' };
      res.n = heal(side, d.value);
    } else {
      var list = d.chr === 'bolt' ? (enemy ? enemy.board : []) : d.chr === 'potion' ? allMons(side) : side.board;
      var u = list.filter(function (x) { return x.uid === targetUid; })[0];
      if (!u) return { ok: false, why: 'target' };
      res.uid = u.uid;
      if (d.chr === 'potion') {
        if (u.hp >= u.max) return { ok: false, why: 'fullMon' };
        res.n = Math.min(d.value, u.max - u.hp); u.hp += res.n;
      } else if (d.chr === 'blade') u.bAtk += d.value;
      else if (d.chr === 'stone') u.bArm += d.value;
      else u.dmg = (u.dmg || 0) + d.value;   // il fulmine colpisce all'inizio dello scontro
    }
    side.hand.splice(hi, 1);
    return res;
  }
  // scudo dato dai Franco oro agli altri alleati
  function aura(board, u) {
    return board.filter(function (x) { return x !== u && x.id === 'franco_' + GOLD_LEVEL; }).length;
  }

  // ---------- combattimento ----------
  // si va avanti a giri finché una squadra resta senza mostri; in ogni giro
  // attacca tutta una squadra, poi l'altra
  function combat(A, B, rng, first) {
    var real = [A, B];
    var S = real.map(function (s) {
      return { chr: s.chr, hp: s.hp, board: s.board.map(function (u) {
        var c = copy(u); c.atk += u.bAtk; c.armor += u.bArm; c.bAtk = 0; c.bArm = 0; return c;
      }) };
    });
    var frames = [], over = false, changed = false;
    function snap(b) { return b.map(function (u) { var c = copy(u); c.armor += aura(b, u); return c; }); }
    function frame(note, atk, tgt, dmg, face) {
      frames.push({ a: snap(S[0].board), b: snap(S[1].board), hpA: S[0].hp, hpB: S[1].hp, note: note, atk: atk || null, tgt: tgt || null, dmg: dmg || null, face: face || null });
    }
    function face(si, n) {
      var got = hurt(S[si], n);
      if (S[si].hp <= 0) over = true;
      return got ? { side: si, n: got } : null;
    }
    // toglie HP; Ciro oro ignora il primo colpo di ogni scontro
    function damage(u, n) {
      if (n <= 0) return 0;
      if (u.id === 'ciro_' + GOLD_LEVEL && !u.dodged) { u.dodged = true; changed = true; return 0; }
      var got = Math.min(n, Math.max(0, u.hp));
      // Rina oro: con un colpo non perde più di 4 HP
      if (u.id === 'rina_' + GOLD_LEVEL) { n = Math.min(n, 4); got = Math.min(got, n); }
      u.hp -= n;
      changed = true;
      return got;
    }
    function deaths(firstSide) {
      var again = true, any = false, guard = 0;
      while (again && guard++ < 40) {
        again = false;
        [firstSide, 1 - firstSide].forEach(function (si) {
          var b = S[si].board;
          for (var i = 0; i < b.length; i++) {
            if (b[i].hp > 0) continue;
            // Ugo oro: la prima volta torna con 1 HP
            if (b[i].id === 'ugo_' + GOLD_LEVEL && !b[i].revived) { b[i].revived = true; b[i].hp = 1; any = true; continue; }
            var u = b.splice(i, 1)[0], d = DEFS[u.id];
            if (d.ultimo) applyEffect(d.ultimo, { own: b, self: u, rng: rng });
            again = any = true; i--;
          }
        });
      }
      if (any) frame('morti');
    }

    frame('start');
    // fulmini
    [first, 1 - first].forEach(function (si) {
      S[si].board.forEach(function (u) {
        if (!u.dmg) return;
        var m = {}; m[u.uid] = damage(u, u.dmg); u.dmg = 0;
        frame('fulmine', null, { side: si, uid: u.uid }, m);
      });
    });
    deaths(first);
    // abilità di inizio scontro
    [first, 1 - first].forEach(function (si) {
      S[si].board.slice().forEach(function (u) {
        var d = DEFS[u.id], foe = S[1 - si].board;
        if (u.hp <= 0 || S[si].board.indexOf(u) < 0) return;
        if (u.id === 'pierpaolo_' + GOLD_LEVEL && foe.length) {
          var top = foe.reduce(function (a, b) { return b.atk > a.atk ? b : a; });
          top.atk = Math.max(0, top.atk - 3);
          frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: top.uid });
        }
        if (!d.inizio) return;
        if (d.inizio.t === 'web') {
          // l'oro ne intrappola due
          for (var w = 0; w < (d.gold ? 2 : 1); w++) {
            var free = foe.filter(function (x) { return !x.web; });
            if (!free.length) break;
            var prey = free.reduce(function (a, b) { return b.atk > a.atk ? b : a; });
            prey.web = d.inizio.n;
            frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: prey.uid });
          }
        } else if (d.inizio.t === 'damage') {
          if (!foe.length) return;
          var t = pick(foe, rng), m = {};
          m[t.uid] = damage(t, d.inizio.n);
          frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: t.uid }, m);
          deaths(first);
        } else {
          applyEffect(d.inizio, { own: S[si].board, self: u, rng: rng });
          frame('inizio', { side: si, uid: u.uid });
        }
      });
    });

    function near(board, u) { var i = board.indexOf(u); return [board[i - 1], board[i + 1]].filter(Boolean); }
    // Maura avvelena chi colpisce; l'oro anche i due accanto
    function poison(from, to, beside, m) {
      var v = DEFS[from.id].veleno;
      if (!v) return;
      (DEFS[from.id].gold ? [to].concat(beside) : [to]).forEach(function (u) { m[u.uid] = (m[u.uid] || 0) + damage(u, v.n); });
    }
    function attack(si, uid) {
      var me = S[si], fi = 1 - si, foe = S[fi], ai = -1;
      me.board.forEach(function (u, i) { if (u.uid === uid) ai = i; });
      if (ai < 0) return false;
      var a = me.board[ai];
      // nella ragnatela: perde il turno
      if (a.web) { a.web--; changed = true; frame('ragnatela', { side: si, uid: a.uid }); return false; }
      if (a.atk <= 0) return false;
      // il mostro di fronte (le file sono centrate), o il più vicino
      var pos = ai - (me.board.length - 1) / 2, t = null, best = 1e9;
      foe.board.forEach(function (u, i) {
        var dist = Math.abs(i - (foe.board.length - 1) / 2 - pos);
        if (dist < best) { best = dist; t = u; }
      });
      if (!t) return false;
      var charge = DEFS[a.id].carica && !a.charged ? DEFS[a.id].carica.n : 0;
      a.charged = true;
      var d1 = Math.max(0, a.atk + charge - t.armor - aura(foe.board, t)), d2 = t.web ? 0 : Math.max(0, t.atk - a.armor - aura(me.board, a));
      var before = t.hp, m = {};
      // chi sta accanto, da segnare prima che qualcuno muoia
      var nearT = near(foe.board, t), nearA = near(me.board, a);
      var dodT = t.dodged, dodA = a.dodged;
      m[t.uid] = damage(t, d1); m[a.uid] = damage(a, d2);
      var extra = m[t.uid] ? d1 - before : 0;
      // il veleno non passa al giocatore; se il colpo è stato schivato non entra
      if (dodT || !t.dodged) poison(a, t, nearT, m);
      if (!t.web && (dodA || !a.dodged)) poison(t, a, nearA, m);
      var killed = t.hp <= 0;
      frame('attacco', { side: si, uid: a.uid }, { side: fi, uid: t.uid }, m, extra > 0 ? face(fi, extra) : null);
      deaths(si);
      // Ugo oro che torna non è un mostro ucciso
      return killed && foe.board.indexOf(t) < 0;
    }
    function fighting() { return !over && S[0].board.length && S[1].board.length; }
    for (var round = 0; round < 60 && fighting(); round++) {
      changed = false;
      var order = [first, 1 - first].map(function (si) { return { si: si, uids: S[si].board.map(function (u) { return u.uid; }) }; });
      order.forEach(function (o) {
        o.uids.forEach(function (uid) {
          if (!fighting() || !attack(o.si, uid)) return;
          var u = S[o.si].board.filter(function (x) { return x.uid === uid; })[0];
          // Tony oro: se uccide attacca subito di nuovo, una volta per scontro
          if (u && u.id === 'tony_' + GOLD_LEVEL && !u.doubled && fighting()) { u.doubled = true; attack(o.si, uid); }
        });
      });
      // nessuno riesce più a fare danni: lo scontro finisce così
      if (!changed) break;
    }
    // chi resta senza mostri riceve un colpo da ogni mostro rimasto in piedi
    [first, 1 - first].forEach(function (si) {
      if (S[1 - si].board.length) return;
      S[si].board.forEach(function (u) {
        if (!over && u.atk > 0) frame('faccia', { side: si, uid: u.uid }, null, null, face(1 - si, u.atk));
      });
    });
    // Massimo oro: se è vivo alla fine, recuperi 3
    [first, 1 - first].forEach(function (si) {
      S[si].board.forEach(function (u) {
        if (u.id === 'massimo_' + GOLD_LEVEL && !over && heal(S[si], 3)) frame('inizio', { side: si, uid: u.uid });
      });
    });
    frame('fine');

    // sul tavolo vero: i danni restano (i bonus di uno scontro li assorbono per primi);
    // chi muore si perde, tranne livello 4 e oro che tornano
    var lost = [[], []];
    real.forEach(function (s, si) {
      var alive = {};
      S[si].board.forEach(function (u) { alive[u.uid] = u; });
      s.board = s.board.filter(function (u) {
        var c = alive[u.uid];
        if (c) { u.hp = Math.min(u.hp, c.hp); return true; }
        // l'oro torna con tutta la vita, il livello 4 torna con 1 HP
        if (DEFS[u.id].gold) { u.hp = u.max; return true; }
        if (DEFS[u.id].tier === MAX_LEVEL) { u.hp = 1; return true; }
        lost[si].push(u.id); return false;
      });
      s.board.forEach(function (u) { u.bAtk = 0; u.bArm = 0; delete u.dmg; });
      // consolazione: 2 monete per ogni mostro perso (massimo 5), da usare al turno dopo
      s.comp = Math.min(MAX_COMP, lost[si].length * COMP_PER_LOSS);
    });
    var res = { frames: frames, dealt: [A.hp - S[0].hp, B.hp - S[1].hp], lost: lost };
    A.hp = S[0].hp; B.hp = S[1].hp;
    return res;
  }

  // ---------- computer ----------
  // quanto vale l'abilità speciale degli insetti, per le scelte del computer
  function venom(d) { return d.veleno ? d.veleno.n * 2 : d.carica ? d.carica.n : d.inizio && d.inizio.t === 'web' ? d.inizio.n * 2 : 0; }
  function power(u) { return u.atk * 2 + u.hp + u.armor * 2 + DEFS[u.id].tier * 3 + venom(DEFS[u.id]); }
  function weakest(list) {
    var w = -1, v = 1e9;
    list.forEach(function (u, i) { if (DEFS[u.id].kind === 'mon' && power(u) < v) { v = power(u); w = i; } });
    return w;
  }
  function strongest(list) { var b = null; list.forEach(function (u) { if (!b || power(u) > power(b)) b = u; }); return b; }

  function aiTurn(side, turn, rng, skill) {
    skill = skill === undefined ? 1 : skill;
    var guard = 0, rolls = 0;
    function evolveAll() {
      var again = true;
      while (again) {
        again = false;
        allMons(side).slice().sort(function (a, b) { return DEFS[b.id].tier - DEFS[a.id].tier; }).some(function (u) {
          if (side.gold >= evolveCost(side, u) && evolveParts(side, u)) { evolve(side, u.uid, rng); again = true; return true; }
          return false;
        });
      }
    }
    function placeAll() {
      var g = 0;
      while (g++ < 20) {
        var bi = -1, bv = -1;
        side.hand.forEach(function (u, i) { if (DEFS[u.id].kind === 'mon' && power(u) > bv) { bv = power(u); bi = i; } });
        if (bi < 0) return;
        if (side.board.length >= MAX_BOARD) {
          var w = weakest(side.board);
          if (power(side.board[w]) >= bv) return;
          sell(side, 'b', w);
        }
        place(side, bi, undefined, rng);
      }
    }
    placeAll();
    evolveAll();
    if (side.upgradeCost <= 1 && side.tier < MAX_TIER) upgrade(side);
    while (guard++ < 40) {
      placeAll(); evolveAll();
      var best = -1, bs = -1;
      side.shop.m.forEach(function (id, i) {
        if (side.gold < BUY_COST) return;
        var d = DEFS[id], same = allMons(side).filter(function (u) { return u.id === id; }).length;
        var higher = allMons(side).some(function (u) { return DEFS[u.id].chr === d.chr && u.id !== id; });
        var sc = d.atk + d.hp + d.armor + venom(d) + same * 6 + (higher ? 4 : 0) + rng() * 2 * (1.5 - skill);
        var full = side.board.length >= MAX_BOARD;
        if (full && !same && !higher) return;
        if (sc > bs) { bs = sc; best = i; }
      });
      if (best >= 0 && side.hand.length >= MAX_HAND) {
        var w2 = weakest(side.hand);
        if (w2 >= 0) sell(side, 'h', w2); else best = -1;
      }
      if (best >= 0 && rng() > (1 - skill) * 0.4) { buy(side, 'm', best); continue; }
      if (side.board.length >= 5 && side.gold >= 4 && rolls < 2) { roll(side, rng); rolls++; continue; }
      break;
    }
    placeAll(); evolveAll();
    var strong = strongest(side.board);
    if (strong && side.chr === 'condottiero') usePower(side, strong.uid);
    if (side.chr === 'guaritrice' && side.hp <= START_HP - 2) usePower(side);
    if (side.tier < MAX_TIER && side.gold >= side.upgradeCost && turn > 2) upgrade(side);
    var spells = side.shop.s.map(function (id, i) { return { id: id, i: i }; }).filter(function (x) { return side.gold >= costOf(x.id); });
    if (spells.length && side.hand.length < MAX_HAND && rng() < skill * 0.8) buy(side, 's', pick(spells, rng).i);
  }
  // ---------- computer esperto (Difficile e Leggenda) ----------
  function copiesOf(side, chr) { return allMons(side).filter(function (u) { return u.id === chr + '_1'; }).length; }
  function bestOf(side, chr) {
    var b = null;
    allMons(side).forEach(function (u) { if (DEFS[u.id].chr === chr && (!b || DEFS[u.id].tier > DEFS[b.id].tier)) b = u; });
    return b;
  }
  // quanto serve una carta del mercante
  function want(side, id) {
    var d = DEFS[id], top = bestOf(side, d.chr), v = d.atk + d.hp + d.armor * 2 + venom(d), room = side.board.length < MAX_BOARD;
    if (!top) return room ? v + 4 : -1;
    var t = DEFS[top.id].tier, n = copiesOf(side, d.chr);
    if (t === 1) return v + (n >= 2 ? 40 : 14);              // due uguali: si punta al livello 2
    if (t < MAX_LEVEL) return v + 16 + (n - (t === 1 ? 1 : 0)) * 8;
    return room ? v + 6 : -1;                               // già al 4: serve solo come mostro in più
  }
  // i mostri di troppo: non servono a nessuna evoluzione
  function spare(side, list) {
    var w = -1, v = 1e9;
    list.forEach(function (u, i) {
      var d = DEFS[u.id]; if (d.kind !== 'mon' || d.tier > 1) return;
      var top = bestOf(side, d.chr), copies = copiesOf(side, d.chr);
      var needed = (top !== u && DEFS[top.id].tier < MAX_LEVEL) || copies >= 2;
      if (!needed && power(u) < v) { v = power(u); w = i; }
    });
    return w;
  }
  function smartTurn(side, turn, rng) {
    var guard = 0;
    function evolveAll() {
      var again = true;
      while (again) {
        again = false;
        allMons(side).slice().sort(function (a, b) { return DEFS[b.id].tier - DEFS[a.id].tier || power(b) - power(a); }).some(function (u) {
          if (side.gold >= evolveCost(side, u) && evolveParts(side, u)) { evolve(side, u.uid, rng); again = true; return true; }
          return false;
        });
      }
    }
    function placeAll() {
      var g = 0;
      while (g++ < 20) {
        var bi = -1, bv = -1;
        side.hand.forEach(function (u, i) { if (DEFS[u.id].kind === 'mon' && power(u) > bv) { bv = power(u); bi = i; } });
        if (bi < 0) return;
        if (side.board.length >= MAX_BOARD) {
          var w = weakest(side.board);
          if (power(side.board[w]) >= bv) return;
          sell(side, 'b', w);
        }
        place(side, bi, undefined, rng);
      }
    }
    function usePow() {
      if (side.chr === 'condottiero' && side.board.length) usePower(side, strongest(side.board).uid);
      if (side.chr === 'guaritrice' && side.hp <= START_HP - 2) usePower(side);
    }
    placeAll(); evolveAll();
    if (turn > 1) usePow();
    while (guard++ < 60) {
      placeAll(); evolveAll();
      var best = -1, bs = 0;
      side.shop.m.forEach(function (id, i) { var w = want(side, id); if (w > bs) { bs = w; best = i; } });
      if (best >= 0) {
        // con 2 monete vende un mostro di troppo per arrivare a 3
        if (side.gold === BUY_COST - SELL_GAIN && bs >= 14) {
          var s = spare(side, side.board); if (s >= 0 && side.board.length > 3) sell(side, 'b', s);
        }
        if (side.gold >= BUY_COST) {
          if (side.hand.length >= MAX_HAND) { var h = weakest(side.hand); if (h >= 0) sell(side, 'h', h); }
          if (buy(side, 'm', best).ok) continue;
        }
      }
      // niente di utile: cerca ancora, se poi restano le monete per comprare
      if (side.gold >= ROLL_COST + BUY_COST && (best < 0 || bs < 14)) { roll(side, rng); continue; }
      if (best >= 0 && side.gold >= BUY_COST) continue;
      break;
    }
    placeAll(); evolveAll(); usePow();
    var sg = 0;
    while (sg++ < 4) {
      var spells = side.shop.s.map(function (id, i) { return { id: id, i: i }; }).filter(function (x) { return side.gold >= costOf(x.id); });
      if (!spells.length || side.hand.length >= MAX_HAND) break;
      spells.sort(function (a, b) { return DEFS[b.id].value - DEFS[a.id].value; });
      buy(side, 's', spells[0].i);
    }
    if (side.tier < MAX_TIER && side.gold >= side.upgradeCost && turn > 2) upgrade(side);
    // se nel mercante resta una carta che serve, lo blocca
    if (side.shop.m.some(function (id) { return want(side, id) >= 30; })) side.frozen = true;
    order(side);
  }
  function order(side) { side.board.sort(function (a, b) { return b.atk - a.atk; }); }
  // ---------- difficoltà ----------
  var LEVELS = ['facile', 'medio', 'difficile', 'leggenda'];
  function aiPlay(side, turn, rng, level) {
    if (level === 'facile') aiTurn(side, turn, rng, 0.3);
    else if (level === 'medio') aiTurn(side, turn, rng, 1);
    else smartTurn(side, turn, rng);
  }
  // il computer usa le magie quando vede le due squadre
  function aiSpells(side, enemy) {
    for (var i = side.hand.length - 1; i >= 0; i--) {
      var c = side.hand[i];
      if (DEFS[c.id].kind !== 'spell') continue;
      var k = spellTarget(c.id), t = null;
      if (k === 'heal') {
        var hurtMon = side.board.filter(function (u) { return u.max - u.hp >= 2; }).sort(function (a, b) { return (b.max - b.hp) - (a.max - a.hp); })[0];
        if (side.hp <= START_HP / 2) castSpell(side, i, enemy, null);
        else if (hurtMon) castSpell(side, i, enemy, hurtMon.uid);
        else if (side.hp <= START_HP - DEFS[c.id].value) castSpell(side, i, enemy, null);
        continue;
      }
      t = strongest(k === 'enemy' ? enemy.board : side.board);
      if (t) castSpell(side, i, enemy, t.uid);
    }
  }

  // ---------- partita completa (usata nelle prove) ----------
  function simulateGame(rng, opts) {
    opts = opts || {};
    var keys = Object.keys(CHARS);
    var P = newSide('A', opts.charA || pick(keys, rng)), Q = newSide('B', opts.charB || pick(keys, rng));
    var turn = 0, maxTier = 1, maxLevel = 1;
    while (P.hp > 0 && Q.hp > 0 && turn < 60) {
      turn++;
      startTurn(P, turn, rng); startTurn(Q, turn, rng);
      aiTurn(P, turn, rng, 1); aiTurn(Q, turn, rng, 1);
      endTurn(P, rng); endTurn(Q, rng);
      aiSpells(P, Q); aiSpells(Q, P);
      allMons(P).concat(allMons(Q)).forEach(function (u) { maxLevel = Math.max(maxLevel, DEFS[u.id].tier); });
      maxTier = Math.max(maxTier, P.tier, Q.tier);
      combat(P, Q, rng, turn % 2);
    }
    return { turns: turn, winner: P.hp <= 0 ? 1 : Q.hp <= 0 ? 0 : null, chars: [P.chr, Q.chr], maxTier: maxTier, maxLevel: maxLevel };
  }

  var api = {
    MAX_BOARD: MAX_BOARD, MAX_HAND: MAX_HAND, ROLL_COST: ROLL_COST, SELL_GAIN: SELL_GAIN, MAX_TIER: MAX_TIER, START_HP: START_HP, MAX_LEVEL: MAX_LEVEL, GOLD_LEVEL: GOLD_LEVEL, MONSTERS: MONSTERS, aura: aura,
    SHOP_MONSTERS: SHOP_MONSTERS, SHOP_SPELLS: SHOP_SPELLS, DEFS: DEFS, CHARS: CHARS,
    newSide: newSide, startTurn: startTurn, costOf: costOf, buy: buy, place: place, sell: sell, moveTo: moveTo,
    evolveParts: evolveParts, evolve: evolve, evolveCost: evolveCost, usePower: usePower, roll: roll, upgrade: upgrade,
    toggleFreeze: toggleFreeze, endTurn: endTurn, spellTarget: spellTarget, castSpell: castSpell, combat: combat,
    aiTurn: aiTurn, aiPlay: aiPlay, LEVELS: LEVELS, aiSpells: aiSpells, simulateGame: simulateGame, makeCard: makeCard
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
