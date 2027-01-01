(function (root) {
  'use strict';

  var MAX_BOARD = 5, MAX_HAND = 5, BUY_COST = 3, ROLL_COST = 1, SELL_GAIN = 1;
  var MAX_TIER = 4, MAX_GOLD = 10, START_HP = 30, MAX_LEVEL = 4, EVOLVE_COST = 2, GOLD_COST = 4, GOLD_LEVEL = 5;
  var SHOP_MONSTERS = 4, SHOP_SPELLS = 2;
  // prezzo di un mostro secondo il livello, e probabilità (%) di ogni livello nel mercante secondo la locanda
  var MON_COST = [3, 7, 9, 10];
  var TIER_ODDS = { 1: [100], 2: [90, 10], 3: [78, 17, 5], 4: [68, 21, 8, 3] };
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
  hero('massimo', 'Massimo', 'fantasma', [[2,0,4],[2,1,7],[3,2,8],[4,3,12]], function (n) { return { when: 'inizio', eff: { t: 'buffAll', atk: 0, hp: 1 }, key: 'massimo', n: 1 }; });
  hero('ugo', 'Ugo', 'fantasma', [[2,0,2],[3,0,2],[3,1,4],[4,1,10]], function (n) { return n < 4 ? { when: 'ultimo', eff: { t: 'buffOne', atk: n, hp: n }, key: 'ugo', n: n } : { when: 'ultimo', eff: { t: 'buffAll', atk: 3, hp: 3 }, key: 'ugo4', n: 3 }; });
  hero('franco', 'Franco', 'mostro', [[2,0,2],[2,1,3],[3,1,6],[4,2,9]], function (n) { return { when: 'grido', eff: { t: 'buffAll', atk: 0, hp: Math.ceil(n / 2) }, key: 'franco', n: Math.ceil(n / 2) }; });
  hero('pierpaolo', 'Pierpaolo', 'mostro', [[3,0,2],[3,0,3],[6,0,4],[7,1,6]], function (n) { return { when: 'grido', eff: { t: 'buffOne', atk: Math.ceil(n / 2), hp: 0 }, key: 'pierpaolo', n: Math.ceil(n / 2) }; });
  hero('tony', 'Tony', 'mostro', [[1,0,2],[2,0,3],[3,1,3],[5,1,5]], function (n) { return { when: 'fine', eff: { t: 'buffSelf', atk: 1, hp: 0 }, key: 'tony', n: 1 }; });

  // gli insetti avvelenano: danni in più che ignorano lo scudo, a ogni colpo dato o reso
  hero('maura', 'Maura', 'insetto', [[2,0,3],[2,0,4],[4,0,5],[6,1,6]], function (n) { return { when: 'veleno', eff: { t: 'poison', n: n }, key: 'maura', n: n }; });

  // Andreina: il nemico con più attacco salta i suoi primi N attacchi, e intanto non contrattacca
  hero('andreina', 'Andreina', 'insetto', [[1,0,2],[1,0,3],[2,0,3],[3,0,3]], function (n) { return { when: 'inizio', eff: { t: 'web', n: n }, key: 'andreina', n: n }; });
  // Rina: il primo attacco di ogni scontro è più forte
  hero('rina', 'Rina', 'insetto', [[1,0,4],[3,0,4],[4,1,4],[6,1,9]], function (n) { return { when: 'carica', eff: { t: 'charge', n: n + 1 }, key: 'rina', n: n + 1 }; });

  // la notte: il gufo guida, il pipistrello morde e si cura, il tasso si infuria quando è ferito
  hero('mauro', 'Mauro', 'notte', [[1,0,3],[2,0,4],[3,0,5],[5,1,6]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'inizio', eff: { t: 'night', n: v }, key: 'mauro', n: v }; });
  hero('palmiro', 'Palmiro', 'notte', [[2,0,3],[3,0,4],[4,0,6],[5,0,9]], function (n) { return { when: 'morso', eff: { t: 'drain', n: n }, key: 'palmiro', n: n }; });
  hero('daniele', 'Daniele', 'notte', [[1,0,4],[2,0,5],[3,1,6],[5,1,8]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'furia', eff: { t: 'rage', n: v }, key: 'daniele', n: v }; });

  // la luce: il sole cresce a ogni giro, l'angelo protegge gli altri, l'occhio cerca il più debole
  hero('gennaro', 'Gennaro', 'luce', [[2,0,3],[2,0,5],[3,1,6],[4,1,8]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'alba', eff: { t: 'dawn', n: v }, key: 'gennaro', n: v }; });
  hero('peppe', 'Peppe', 'luce', [[1,1,5],[2,1,7],[3,2,8],[4,2,12]], function (n) { return { when: 'addio', eff: { t: 'farewell', n: n }, key: 'peppe', n: n }; });
  hero('adalberto', 'Adalberto', 'luce', [[3,0,2],[4,0,4],[5,0,5],[6,1,7]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'sguardo', eff: { t: 'sight', n: v }, key: 'adalberto', n: v }; });

  // le bestie: la fenice rinasce, il cane colpisce anche il vicino, il gatto punge chi lo colpisce
  hero('nicoletta', 'Nicoletta', 'bestia', [[2,0,2],[3,0,2],[4,0,4],[5,1,5]], function (n) { var v = n < 4 ? n : 5; return { when: 'rinasce', eff: { t: 'reborn', n: v }, key: 'nicoletta', n: v }; });
  hero('colore', 'Colore', 'bestia', [[2,0,3],[2,0,4],[4,0,5],[6,1,6]], function (n) { return { when: 'zampata', eff: { t: 'swipe', n: n }, key: 'colore', n: n }; });
  hero('tunzio', 'Tunzio', 'bestia', [[1,0,4],[2,0,5],[3,1,7],[4,1,10]], function (n) { var v = n < 3 ? 1 : n - 1; return { when: 'spine', eff: { t: 'thorns', n: v }, key: 'tunzio', n: v }; });

  // le piante: la margherita alterna i colpi, la foglia stordisce col fumo, il cactus cadendo spara spine
  hero('aspasio', 'Aspasio', 'pianta', [[3,0,4],[4,0,5],[5,1,6],[7,1,7]], function (n) { return { when: 'petali', eff: { t: 'petals', n: n }, key: 'aspasio', n: n }; });
  hero('mariute', 'Mariute', 'pianta', [[1,0,5],[2,0,7],[3,1,9],[4,2,11]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'fumo', eff: { t: 'smoke', n: v }, key: 'mariute', n: v }; });
  hero('spinosa', 'Spinosa', 'pianta', [[3,0,3],[4,0,5],[5,1,6],[6,1,8]], function (n) { return { when: 'scoppio', eff: { t: 'burst', n: n }, key: 'spinosa', n: n }; });

  // i viandanti: il ladro colpisce per primo, il guerriero spacca gli scudi, la maga rinforza le magie
  hero('burletta', 'Burletta', 'viandante', [[3,0,3],[4,0,3],[5,0,4],[6,1,5]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'agguato', eff: { t: 'backstab', n: v }, key: 'burletta', n: v }; });
  hero('zizabel', 'Zizabel', 'viandante', [[3,1,4],[4,1,5],[5,1,7],[6,2,9]], function (n) { return { when: 'spacca', eff: { t: 'sunder', n: n }, key: 'zizabel', n: n }; });
  hero('lahiri', 'Lahiri', 'viandante', [[2,0,5],[3,0,6],[3,1,8],[4,1,10]], function (n) { var v = n < 3 ? 1 : 2; return { when: 'arcano', eff: { t: 'arcane', n: v }, key: 'lahiri', n: v }; });

  // Robot
  hero('emiliano', '3miliano', 'robot', [[2,0,3],[3,0,4],[4,0,5],[5,1,7]], function (n) { return { when: 'corto', eff: { t: 'short', n: n }, key: 'emiliano', n: n }; });
  hero('santino', '5antino', 'robot', [[1,0,4],[2,0,5],[3,1,6],[4,1,9]], function (n) { var v = n < 3 ? 1 : n - 1; return { when: 'muro', eff: { t: 'firewall', n: v }, key: 'santino', n: v }; });
  hero('sandra', 'Sandr4', 'robot', [[2,0,3],[2,1,4],[3,1,6],[5,2,7]], function (n) { var v = n < 3 ? 1 : n - 1; return { when: 'mira', eff: { t: 'lock', n: v }, key: 'sandra', n: v }; });

  // carte oro: valori del livello 4 +2/+1/+2, stessa abilità più una
  var GOLD_STATS = { ciro: [7,2,9], massimo: [7,4,13], ugo: [7,2,12], franco: [7,3,11], pierpaolo: [9,2,8], tony: [12,2,8], maura: [6,2,6], andreina: [2,0,5], rina: [8,2,11], mauro: [6,2,8], palmiro: [9,2,11], daniele: [6,2,10], gennaro: [6,2,10], peppe: [6,3,14], adalberto: [9,2,9], nicoletta: [7,2,8], colore: [8,2,9], tunzio: [6,2,11], aspasio: [8,2,9], mariute: [5,3,13], spinosa: [8,2,10], burletta: [8,1,8], zizabel: [9,3,11], lahiri: [6,2,12], emiliano: [7,2,9], santino: [6,2,11], sandra: [7,3,9] };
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
  spell('stone', [2, 3, 5, 7], [1, 1, 2, 3]);
  spell('meteor', [1, 2, 3, 4], [2, 3, 4, 5]);
  spell('frost', [2, 3, 5, 7], [1, 1, 2, 3]);
  spell('feather', [1, 3, 5, 7], [1, 2, 3, 4]);

  // personaggi
  var CHARS = {
    guardiano: {},
    guaritrice: { cost: 1, heal: 6 },
    condottiero: { cost: 4, from: 7 },
    addestratore: { evolve: 1 }
  };
  Object.keys(CHARS).forEach(function (k) { DEFS[k] = { kind: 'char', chr: k, fam: 'personaggio', art: k }; });
  // il mercante ha la sua carta ma non si sceglie
  DEFS.mercante = { kind: 'char', chr: 'mercante', fam: 'personaggio', art: 'mercante' };

  var uidCounter = 1;
  // partita ripresa da un salvataggio: le carte nuove non devono riusare i numeri di quelle salvate
  function reserveUid(n) { uidCounter = Math.max(uidCounter, n + 1); }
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
  // fam: le categorie vendute dalla locanda (una nel Destino, un elenco in Classica)
  function offer(tavern, rng, fam) {
    var pool = fam ? MONSTERS.filter(function (m) { return [].concat(fam).indexOf(DEFS[m].fam) >= 0; }) : MONSTERS;
    var id = pick(pool, rng), odds = TIER_ODDS[tavern], tier = 1;
    if (odds.length > 1) {
      var r = rng() * 100;
      while (tier < odds.length && r >= odds[tier - 1]) { r -= odds[tier - 1]; tier++; }
    }
    return DEFS[id].chr + '_' + tier;
  }
  function fillShop(side, rng) {
    var fresh = !side.shop.m.length;
    while (side.shop.m.length < SHOP_MONSTERS) side.shop.m.push(offer(side.tier, rng, side.fam));
    // chi ha già un mostro evoluto ne trova sempre una copia in una delle offerte
    var mine = allMons(side).filter(function (u) { var t = DEFS[u.id].tier; return t > 1 && t < GOLD_LEVEL; });
    if (fresh && mine.length) side.shop.m[0] = DEFS[pick(mine, rng).id].chr + '_1';
    while (side.shop.s.length < SHOP_SPELLS) side.shop.s.push(pick(SPELLS, rng) + '_' + side.tier);
  }
  function startTurn(side, turn, rng) {
    side.maxGold = Math.min(turn + 2, MAX_GOLD);
    // il computer dei livelli alti ha monete in più a ogni turno
    side.gold = side.maxGold + (side.extra || 0);
    side.usedPower = false;
    side.cried = {};
    if (turn > 1 && side.tier < MAX_TIER) side.upgradeCost = Math.max(0, side.upgradeCost - 1);
    if (!side.frozen) side.shop = { m: [], s: [] };
    side.frozen = false;
    fillShop(side, rng);
  }

  // ---------- famiglie ----------
  function famOf(u) { return DEFS[u.id].fam; }
  function kin(board, self) { return board.filter(function (x) { return x !== self && x.hp > 0 && famOf(x) === famOf(self); }); }
  function has(board, fam) { return board.some(function (x) { return famOf(x) === fam; }); }
  function give(t, atk, hp) { t.atk += atk; t.hp += hp; t.max += hp; }

  // Fantasmi e Mostri: chi è della stessa famiglia riceve di più
  function applyEffect(eff, ctx) {
    var rng = ctx.rng, c, fam = famOf(ctx.self);
    if (eff.t === 'buffOne' || eff.t === 'buffAll') {
      c = ctx.own.filter(function (x) { return x !== ctx.self && x.hp > 0; });
      if (!c.length) return;
      // Massimo aiuta un solo alleato, il primo a sinistra, senza extra ai Fantasmi
      if (DEFS[ctx.self.id].chr === 'massimo') { give(c[0], 0, eff.hp); if (ctx.hit) ctx.hit.push(c[0]); return; }
      if (eff.t === 'buffOne') { var same = kin(ctx.own, ctx.self); c = [pick(same.length ? same : c, rng)]; }
      c.forEach(function (t) {
        if (ctx.hit) ctx.hit.push(t);
        var more = famOf(t) === fam ? 1 : 0, atk = eff.atk || 0, hp = eff.hp || 0;
        // i Fantasmi ricevono 1 in più; Franco e Pierpaolo non danno extra ai Mostri
        var chr = DEFS[ctx.self.id].chr;
        if (chr === 'pierpaolo' || chr === 'franco') give(t, atk, hp);
        else give(t, atk && atk + more, hp && hp + more);
      });
    } else if (eff.t === 'buffSelf') {
      // Tony cresce al massimo 3 volte: salendo di livello la carta nuova riparte
      if ((ctx.self.grown || 0) >= 3) return;
      ctx.self.grown = (ctx.self.grown || 0) + 1;
      give(ctx.self, eff.atk || 0, eff.hp || 0);
    }
  }

  function heal(side, n) { var before = side.hp; side.hp = Math.min(side.top || START_HP, side.hp + n); return side.hp - before; }
  // il Guardiano subisce 1 danno in meno ogni volta (minimo 1)
  function hurt(side, n) {
    if (n <= 0) return 0;
    if (side.chr === 'guardiano') n = Math.max(1, n - 1);
    side.hp -= n;
    return n;
  }

  // ---------- acquisto, mano, tavolo ----------
  function costOf(id) { var d = DEFS[id]; return d.kind === 'spell' ? d.cost : MON_COST[d.tier - 1]; }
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
    cry(side, u, rng);
    return { ok: true, card: u };
  }
  // l'abilità di chi entra in campo (o sale di livello): una volta per turno per ogni creatura
  function cry(side, u, rng) {
    var d = DEFS[u.id];
    side.cried = side.cried || {};
    if (!d.grido || side.cried[d.chr]) return;
    side.cried[d.chr] = true;
    var got = [];
    applyEffect(d.grido, { own: side.board, self: u, rng: rng, hit: got });
    // per l'animazione in fase di acquisto
    if (got.length) side.pow = { k: d.chr, from: u.uid, to: got.map(function (x) { return x.uid; }), gain: d.grido.hp, sword: d.grido.atk };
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
  // carte che servono per far salire u: u più due copie di livello 1 dello stesso mostro
  // (quindi 3 carte per il livello 2, poi 2 copie a salto; l'oro: carta di livello 4 più 1 sola copia)
  function evolveParts(side, u) {
    var d = DEFS[u.id];
    if (d.kind !== 'mon' || d.tier >= GOLD_LEVEL) return null;
    var need = d.tier === MAX_LEVEL ? 1 : 2, want = d.chr + '_1';
    var others = allMons(side).filter(function (x) { return x !== u && x.id === want; });
    if (others.length < need) {
      // due uguali dello stesso livello (2+2 o 3+3) salgono di uno
      if (d.tier !== 2 && d.tier !== 3) return null;
      var twins = allMons(side).filter(function (x) { return x !== u && x.id === u.id; });
      twins.sort(function (a, b) { return (side.hand.indexOf(b) >= 0) - (side.hand.indexOf(a) >= 0); });
      return twins.length ? [u, twins[0]] : null;
    }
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
      cry(side, g, rng);
    } else side.hand.push(g);
    return { ok: true, card: g };
  }

  // ---------- personaggio, negozio, taverna ----------
  function usePower(side, uid) {
    var c = CHARS[side.chr];
    if (!c.cost) return { ok: false, why: 'none' };
    if (side.usedPower) return { ok: false, why: 'used' };
    // maxGold è turno + 2: così vale anche online
    if (c.from && side.maxGold < c.from + 2) return { ok: false, why: 'early' };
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
      var before = u.atk;
      if (d.fine) applyEffect(d.fine, { own: side.board, self: u, rng: rng });
      u.fed = u.atk - before;
    });
  }

  // ---------- magie ----------
  // la famiglia che ogni magia aiuta di più, e di quanto
  var SPELL_FAM = { potion: ['fantasma', 2], blade: ['mostro', 1], stone: ['insetto', 1], bolt: ['notte', 2], meteor: ['luce', 1], frost: ['pianta', 2], feather: ['bestia', 2] };
  // le magie che si tirano sull'avversario, solo prima dello scontro
  var FOE_SPELL = { bolt: true, meteor: true, frost: true };
  // pozione: solo su di te; lama e scudo: su un tuo mostro; fulmine: su un mostro avversario
  function spellTarget(id) { var k = DEFS[id].chr; return k === 'potion' ? 'heal' : FOE_SPELL[k] ? 'enemy' : 'own'; }
  // quanto Lahiri rinforza le magie di chi la schiera (due copie non si sommano)
  function arcOf(board) { return board.reduce(function (m, x) { var a = DEFS[x.id].arcano; return a && x.hp > 0 ? Math.max(m, a.n) : m; }, 0); }
  // quanto vale davvero una magia di chi la schiera, con i bonus delle sue carte (unit = il mostro che la riceve)
  function spellValue(side, id, unit) {
    var d = DEFS[id], f = SPELL_FAM[d.chr], own = d.chr === 'blade' || d.chr === 'stone' || d.chr === 'feather';
    // Lama, Scudo e Piuma: conta la famiglia del mostro che li riceve; le altre, la famiglia sul tavolo
    var more = own ? (unit && famOf(unit) === f[0] ? f[1] : 0) : has(side.board, f[0]) ? f[1] : 0;
    // Lahiri rinforza tutte le magie
    return d.value + more + arcOf(side.board);
  }
  // targetUid null con la pozione = cura il giocatore
  function castSpell(side, hi, enemy, targetUid) {
    var card = side.hand[hi];
    if (!card || DEFS[card.id].kind !== 'spell') return { ok: false, why: 'none' };
    var d = DEFS[card.id], res = { ok: true, key: d.chr, n: d.value };
    var arc = arcOf(side.board);
    if (arc) res.arc = arc;
    if (d.chr === 'potion') {
      if (side.hp >= START_HP) return { ok: false, why: 'fullHp' };
      res.n = heal(side, spellValue(side, card.id));
    } else {
      var list = FOE_SPELL[d.chr] ? (enemy ? enemy.board : []) : side.board;
      // una creatura gia' abbattuta non si puo' colpire: la magia resta in mano
      var u = list.filter(function (x) { return x.uid === targetUid && x.hp > 0 && !(FOE_SPELL[d.chr] && x.id === 'burletta_' + GOLD_LEVEL); })[0];
      if (!u) return { ok: false, why: 'target' };
      res.uid = u.uid;
      var v = spellValue(side, card.id, u);
      if (d.chr === 'blade') u.bAtk += res.n = v;
      else if (d.chr === 'stone') u.bArm += res.n = v;
      else if (d.chr === 'feather') u.bRise = Math.max(u.bRise || 0, res.n = v);
      else if (d.chr === 'frost') frostHit(u, res.n = v);
      else if (d.chr === 'meteor') {
        res.n = v;
        res.hits = list.filter(function (x) { return x.hp > 0 && x.id !== 'burletta_' + GOLD_LEVEL; }).map(function (x) { return { u: x, uid: x.uid, before: x.hp }; });
        res.hits.forEach(function (h) { boltHit(h.u, res.n, list); });
      } else res.lost = boltHit(u, res.n = v, list);   // il fulmine colpisce subito
    }
    // Lahiri oro, Eco: la prima magia della partita usata con lei in campo resta in mano
    if (!side.echoed && side.hand.length <= MAX_HAND && side.board.some(function (x) { return x.id === 'lahiri_' + GOLD_LEVEL && x.hp > 0; })) { side.echoed = true; res.echo = true; }
    else side.hand.splice(hi, 1);
    if (side.casts) side.casts.push([card.uid, targetUid]);
    return res;
  }
  // il gelo toglie attacco per il prossimo scontro
  function frostHit(u, n) { u.bIce = (u.bIce || 0) + n; }
  // chi rinasce torna pulito: via fumo, gelo, ruggito, ragnatela e mirino
  function cleanse(u) { u.atk += u.sapped || 0; delete u.sapped; delete u.web; delete u.webbed; delete u.mark; u.bIce = 0; }
  // di quanto 5antino riduce il primo danno di ogni alleato (l'oro lo annulla)
  function wallOf(board) { return board.reduce(function (m, x) { var d = DEFS[x.id]; return d.muro && x.hp > 0 ? Math.max(m, d.gold ? 99 : d.muro.n) : m; }, 0); }
  // il fulmine: salta lo scudo e toglie vita prima dello scontro. Ritorna la vita tolta
  function boltHit(u, n, board) {
    if (n <= 0 || u.hp <= 0 || u.id === 'burletta_' + GOLD_LEVEL) return 0;
    if (u.id === 'ciro_' + GOLD_LEVEL && !u.dodged) { u.dodged = true; return 0; }
    // anche le magie sono il «primo danno»: il Firewall di 5antino le riduce
    var w = u.walled ? 0 : wallOf(board || []);
    if (w) { u.walled = true; u.wallFx = true; n -= Math.min(n, w); if (!n) return 0; }
    if (u.id === 'daniele_' + GOLD_LEVEL && !u.tough && n >= u.hp && u.hp > 1) { u.tough = true; n = u.hp - 1; }
    if (u.id === 'rina_' + GOLD_LEVEL) n = Math.min(n, 4);
    var before = u.hp;
    u.hp -= n;
    if (u.hp <= 0 && u.id === 'ugo_' + GOLD_LEVEL && !u.revived) { u.revived = true; u.hp = 1; u.risen = 'ability'; cleanse(u); }
    // Nicoletta rinasce anche se la abbatte un fulmine (senza la fiammata della carta oro)
    if (u.hp <= 0 && DEFS[u.id].rinasce && !u.reborn) { u.reborn = true; u.hp = DEFS[u.id].rinasce.n; u.risen = 'ability'; cleanse(u); }
    // Piuma di fenice: torna anche se la abbatte una magia
    if (u.hp <= 0 && u.bRise && !u.rose) { u.rose = true; u.hp = u.bRise; u.risen = 'feather'; cleanse(u); }
    var r = DEFS[u.id].furia;
    if (r && u.hp > 0 && u.hp < before) {
      u.bAtk = (u.bAtk || 0) + r.n;
      u.bRage = (u.bRage || 0) + r.n; // non è una Lama: niente effetto grafico
      kin(board || [], u).forEach(function (x) { x.bAtk = (x.bAtk || 0) + 1; x.bRage = (x.bRage || 0) + 1; });
    }
    return before - Math.max(u.hp, 0);
  }
  // magia comprata dal mercante e usata subito, senza passare dalla mano (anche a mano piena)
  function buyUse(side, i, targetUid) {
    var id = side.shop.s[i];
    if (!id) return { ok: false, why: 'none' };
    if (FOE_SPELL[DEFS[id].chr]) return { ok: false, why: 'target' };
    if (side.gold < costOf(id)) return { ok: false, why: 'gold' };
    side.hand.push(makeCard(id));
    var res = castSpell(side, side.hand.length - 1, null, targetUid);
    if (!res.ok) { side.hand.pop(); return res; }
    side.gold -= costOf(id);
    side.shop.s.splice(i, 1);
    return res;
  }
  // scudo dato dai Franco oro agli altri alleati
  function aura(board, u) {
    var n = board.filter(function (x) { return x !== u && x.id === 'franco_' + GOLD_LEVEL; }).length;
    return n + company(board, u);
  }
  // la Compagnia: con almeno due Viandanti diversi in campo, ognuno ha +1 scudo
  function company(board, u) {
    if (famOf(u) !== 'viandante') return 0;
    return board.some(function (x) { return famOf(x) === 'viandante' && DEFS[x.id].chr !== DEFS[u.id].chr; }) ? 1 : 0;
  }

  // Robot: con almeno due Robot diversi in campo, ognuno ha +1 attacco
  function sync(board, u) {
    if (famOf(u) !== 'robot') return 0;
    return board.some(function (x) { return famOf(x) === 'robot' && DEFS[x.id].chr !== DEFS[u.id].chr; }) ? 1 : 0;
  }

  // ---------- combattimento ----------
  // si va avanti a giri finché una squadra resta senza mostri; in ogni giro
  // attacca tutta una squadra, poi l'altra
  function mend(u) { u.hp = u.max; delete u.dodged; delete u.tough; delete u.revived; delete u.reborn; delete u.pack; delete u.gone; delete u.petals; delete u.bRage; delete u.rose; delete u.risen; delete u.wall; delete u.walled; delete u.wallFx; delete u.mark; delete u.zaps; delete u.sapped; }
  function whole(u) { var c = copy(u); mend(c); return c; }
  function combat(A, B, rng, first) {
    var real = [A, B];
    // ognuno si ricorda la squadra che ha appena affrontato
    if (B.board.length) A.seen = { chr: B.chr, board: B.board.map(whole) };
    if (A.board.length) B.seen = { chr: A.chr, board: A.board.map(whole) };
    var S = real.map(function (s) {
      return { chr: s.chr, hp: s.hp, top: s.top, board: s.board.map(function (u) {
        var c = copy(u); c.atk += u.bAtk; c.armor += u.bArm; c.sapped = Math.min(c.atk, u.bIce || 0); c.atk -= c.sapped; c.bIce = 0; c.bAtk = 0; c.bArm = 0; return c;
      }) };
    });
    var frames = [], over = false, changed = false, hits = [0, 0];
    function snap(b) { return b.map(copy); }
    var gifts = [];   // punti vita ridati da una creatura, mostrati nel prossimo quadro
    var rises = [];   // creature rinate, con il motivo, per l'animazione
    var pows = [];    // abilità scattate: chi e su chi, per l'animazione
    var walled = [];   // chi ha appena usato il suo Firewall
    // per la grafica: x.n è la vita persa, x.broke lo scudo che ha assorbito (n arriva da damage)
    var soaked = {};
    function at(u, n) { var x = { side: S[0].board.indexOf(u) >= 0 ? 0 : 1, uid: u.uid }; if (n) { x.n = n - (u.soaked || 0); if (u.soaked) x.broke = u.soaked; } return x; }
    // bersaglio a cui sale l'attacco: si vede la spada col valore
    function blade(u, n) { var x = at(u); x.sword = n; return x; }
    // k = creatura che agisce; to = bersagli già pronti (at(...) oppure { face: lato })
    // bit = il nemico morso (Palmiro): il morso si vede anche quando non c'è vita da recuperare
    function pow(k, from, to, bit) { if (from && (to.length || bit)) { var w = { k: k, from: from, to: to }; if (bit) w.bit = bit; pows.push(w); } }
    function frame(note, atk, tgt, dmg, face) {
      var sk = soaked; soaked = {};
      frames.push({ soak: sk, pow: pows.splice(0), wall: walled.splice(0), rise: rises.splice(0), gift: gifts.splice(0), a: snap(S[0].board), b: snap(S[1].board), hpA: S[0].hp, hpB: S[1].hp, note: note, atk: atk || null, tgt: tgt || null, dmg: dmg || null, face: face || null });
    }
    // Burletta oro, Nell'ombra: non si può colpire finché non attacca
    function hidden(u) { return u.id === 'burletta_' + GOLD_LEVEL && !u.charged; }
    function open(u) { return u.hp > 0 && !hidden(u); }
    function face(si, n) {
      var got = hurt(S[si], n);
      hits[si] += got;
      if (S[si].hp <= 0) over = true;
      return got ? { side: si, n: got } : null;
    }
    // i Franco oro danno il loro scudo agli alleati all'inizio dello scontro
    S.forEach(function (s) { var plus = s.board.map(function (u) { return aura(s.board, u); }); s.board.forEach(function (u, i) { u.armor += plus[i]; }); });
    S.forEach(function (s) { var plus = s.board.map(function (u) { return sync(s.board, u); }); s.board.forEach(function (u, i) { u.atk += plus[i]; }); });
    // Firewall di 5antino: il primo danno di ogni alleato in questo scontro è ridotto (l'oro lo annulla)
    S.forEach(function (s) {
      var w = wallOf(s.board);
      // chi l'ha già usato contro una magia non lo ha più
      if (w) s.board.forEach(function (u) { if (!u.walled) u.wall = w; });
    });
    // Sandr4 aggancia il nemico con più vita; l'oro ne sceglie un altro quando cade
    function lock(si, u, not) {
      var free = S[1 - si].board.filter(function (x) { return x.hp > 0 && !x.mark && x !== not; });
      if (!free.length) return;
      var t = free.reduce(function (a, b) { return b.hp > a.hp ? b : a; });
      // quello che è già successo si mostra prima, così i numeri non cambiano in anticipo sul loro effetto
      if (pows.length || rises.length || gifts.length) frame('morti');
      t.mark = DEFS[u.id].mira.n;
      pow('sandra', { side: si, uid: u.uid }, [{ side: 1 - si, uid: t.uid }]);
      frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: t.uid });
    }
    // toglie prima lo scudo, che si consuma, poi gli HP; pierce (fulmine, veleno, Mauro oro) lo salta.
    // Ciro oro ignora il primo colpo di ogni scontro. Ritorna il danno totale subito.
    function damage(u, n, pierce) {
      u.soaked = 0;
      if (n <= 0 || hidden(u)) return 0;
      if (u.id === 'ciro_' + GOLD_LEVEL && !u.dodged) { u.dodged = true; changed = true; return 0; }
      // il bersaglio agganciato da Sandr4 subisce di più
      n += u.mark || 0;
      // il Firewall vale solo per il primo danno
      if (u.wall) { var cut = Math.min(n, u.wall); n -= cut; u.wall = 0; walled.push(u.uid); changed = true; if (!n) return 0; }
      var soak = pierce ? 0 : Math.min(n, Math.max(0, u.armor));
      u.armor -= soak; n -= soak;
      if (soak) { changed = true; u.soaked = soak; soaked[u.uid] = (soaked[u.uid] || 0) + soak; }
      if (!n) return soak;
      // Daniele oro: il primo colpo mortale lo lascia a 1 HP
      if (u.id === 'daniele_' + GOLD_LEVEL && !u.tough && n >= u.hp && u.hp > 1) { u.tough = true; n = u.hp - 1; }
      var got = Math.min(n, Math.max(0, u.hp));
      // Rina oro: con un colpo non perde più di 4 HP
      if (u.id === 'rina_' + GOLD_LEVEL) { n = Math.min(n, 4); got = Math.min(got, n); }
      u.hp -= n;
      changed = true;
      rage(S[0].board.indexOf(u) >= 0 ? 0 : 1, u);
      return soak + got;
    }
    // rinasce: perde i malus; se era il bersaglio, Sandr4 oro ne aggancia un altro
    function revive(si, u) {
      var marked = u.mark;
      cleanse(u);
      if (marked) S[1 - si].board.forEach(function (x) { var d = DEFS[x.id]; if (d.mira && d.gold && x.hp > 0) lock(1 - si, x, u); });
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
            if (b[i].id === 'ugo_' + GOLD_LEVEL && !b[i].revived) { b[i].revived = true; b[i].hp = 1; rises.push({ uid: b[i].uid, why: 'ability' }); revive(si, b[i]); any = true; continue; }
            // Nicoletta: la prima volta rinasce; l'oro brucia tutti i nemici
            var born = DEFS[b[i].id].rinasce;
            if (born && !b[i].reborn) {
              b[i].reborn = true; b[i].hp = born.n; rises.push({ uid: b[i].uid, why: 'ability' }); revive(si, b[i]);
              // senza oro basta la fenice; l'oro manda il fuoco sui nemici
              if (DEFS[b[i].id].gold) pow('nicoletta', at(b[i]), S[1 - si].board.filter(open).map(function (x) { return at(x, damage(x, 2)); }));
              again = any = true; continue;
            }
            // Piuma di fenice: la prima volta torna in piedi
            if (b[i].bRise && !b[i].rose) { b[i].rose = true; b[i].hp = b[i].bRise; rises.push({ uid: b[i].uid, why: 'feather' }); revive(si, b[i]); again = any = true; continue; }
            var u = b.splice(i, 1)[0], d = DEFS[u.id], me = { side: si, uid: u.uid };
            // il Branco: quando una Bestia cade, le altre prendono 1 attacco (al massimo 2 a scontro)
            if (d.fam === 'bestia') pow('pack', me, kin(b, u).filter(function (x) { if ((x.pack || 0) >= 2) return false; x.pack = (x.pack || 0) + 1; give(x, 1, 0); return true; }).map(function (x) { return at(x); }));
            // Peppe cadendo cura il giocatore; l'oro ridà tutta la vita agli alleati
            if (d.addio && S[si].hp > 0) {
              var got = heal(S[si], d.addio.n);
              if (got) { gifts.push({ side: si, uid: u.uid, n: got }); pow('peppe', me, [{ face: si }]); }
              if (d.gold) pow('mend', me, b.filter(function (x) { return x.hp > 0 && x.hp < x.max; }).map(function (x) { var y = at(x); y.heal = x.max - x.hp; x.hp = x.max; return y; }));
            }
            // Spinosa: cadendo spara le spine su nemici a caso
            if (d.scoppio) for (var s = 0; s < d.scoppio.n; s++) {
              var aim = S[1 - si].board.filter(open);
              if (aim.length) { var sx = pick(aim, rng); pow('spinosa', me, [at(sx, damage(sx, d.gold ? 2 : 1))]); }
            }
            if (u.mark) S[1 - si].board.forEach(function (x) { var dx = DEFS[x.id]; if (dx.mira && dx.gold && x.hp > 0) lock(1 - si, x); });
            if (d.ultimo) {
              var soul = [], was = b.map(function (x) { return { u: x, atk: x.atk, max: x.max }; });
              applyEffect(d.ultimo, { own: b, self: u, rng: rng, hit: soul });
              pow('ugo', me, soul.map(function (x) {
                var e = at(x), old = was.filter(function (w) { return w.u === x; })[0];
                if (old) e.up = [x.atk - old.atk, x.max - old.max];
                return e;
              }));
            }
            again = any = true; i--;
          }
        });
      }
      if (any) frame('morti');
    }

    frame('start');
    // chi e' stato abbattuto da un fulmine non entra in campo
    function alive(u) { return u.hp > 0; }
    frames[0].a = frames[0].a.filter(alive); frames[0].b = frames[0].b.filter(alive);
    deaths(first);
    // il Firewall si alza davanti agli alleati
    [first, 1 - first].forEach(function (si) {
      var by = S[si].board.filter(function (u) { return DEFS[u.id].muro && u.hp > 0; })[0];
      if (by) { pow('santino', at(by), S[si].board.filter(function (x) { return alive(x) && !x.walled; }).map(function (x) { return at(x); })); frame('inizio', { side: si, uid: by.uid }); }
    });
    // Tony è cresciuto alla fine del turno, fuori dallo scontro: la sua spada si vede qui
    [first, 1 - first].forEach(function (si) {
      S[si].board.forEach(function (u) { if (u.fed && u.hp > 0) { pow('sword', at(u), [blade(u, u.fed)]); frame('inizio', { side: si, uid: u.uid }); } });
    });
    // abilità di inizio scontro
    [first, 1 - first].forEach(function (si) {
      S[si].board.slice().forEach(function (u) {
        var d = DEFS[u.id], foe = S[1 - si].board;
        if (u.hp <= 0 || S[si].board.indexOf(u) < 0) return;
        if (u.id === 'pierpaolo_' + GOLD_LEVEL && foe.length) {
          var top = foe.reduce(function (a, b) { return b.atk > a.atk ? b : a; });
          var had = top.atk;
          top.atk = Math.max(0, top.atk - 3);
          top.sapped = (top.sapped || 0) + had - top.atk;
          var down = at(top); down.lost = had - top.atk;
          pow('pierpaolo_down', at(u), [down]);
          frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: top.uid });
        }
        // Gennaro oro: supernova su tutta la squadra nemica
        if (u.id === 'gennaro_' + GOLD_LEVEL && foe.some(open)) {
          var all = {}, lit = foe.filter(open);
          lit.forEach(function (x) { all[x.uid] = damage(x, 2); });
          pow('gennaro', at(u), lit.map(function (x) { return at(x, all[x.uid]); }));
          frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: lit[0].uid }, all);
          deaths(first);
        }
        if (d.mira) lock(si, u);
        if (!d.inizio) return;
        if (d.inizio.t === 'web') {
          // ne blocca uno; l'oro fa solo più male (webbed 2)
          var free = foe.filter(function (x) { return !x.web; });
          if (free.length) {
            var prey = free.reduce(function (a, b) { return b.atk > a.atk ? b : a; });
            prey.web = d.inizio.n;
            prey.webbed = d.gold ? 2 : 1;
            pow('andreina', at(u), [at(prey)]);
            frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: prey.uid });
          }
        } else if (d.inizio.t === 'night') {
          give(u, d.inizio.n, 0);
          kin(S[si].board, u).forEach(function (x) { give(x, d.inizio.n, 0); });
          pow('mauro', at(u), [u].concat(kin(S[si].board, u)).map(function (x) { return blade(x, d.inizio.n); }));
          frame('inizio', { side: si, uid: u.uid });
        } else if (d.inizio.t === 'damage') {
          if (!foe.some(open)) return;
          var t = pick(foe.filter(open), rng), m = {};
          m[t.uid] = damage(t, d.inizio.n + (kin(S[si].board, u).length ? 1 : 0));
          pow('ciro', at(u), [at(t, m[t.uid])]);
          frame('inizio', { side: si, uid: u.uid }, { side: 1 - si, uid: t.uid }, m);
          deaths(first);
        } else {
          var helped = [];
          applyEffect(d.inizio, { own: S[si].board, self: u, rng: rng, hit: helped });
          pow(DEFS[u.id].chr, at(u), helped.map(function (x) { var to = at(x); if (d.inizio.hp) to.gain = d.inizio.hp; return to; }));
          frame('inizio', { side: si, uid: u.uid });
        }
      });
    });

    // Rina carica: anche gli altri Insetti fanno +1 al primo colpo
    S.forEach(function (s) {
      var rina = s.board.filter(function (x) { return DEFS[x.id].carica; })[0];
      s.board.forEach(function (x) {
        var d = DEFS[x.id];
        x.rush = d.carica ? d.carica.n : rina && d.fam === 'insetto' ? 1 : 0;
      });
    });

    function near(board, u) { var i = board.indexOf(u); return [board[i - 1], board[i + 1]].filter(Boolean); }
    // Maura avvelena chi colpisce; l'oro anche i due accanto
    function poison(from, to, beside, m) {
      var v = DEFS[from.id].veleno;
      if (!v) return;
      var n = v.n + (from.swarm ? 1 : 0);
      var src = at(from), hitList = [];
      (DEFS[from.id].gold ? [to].concat(beside) : [to]).filter(open).forEach(function (u) { var g = damage(u, n, true); m[u.uid] = (m[u.uid] || 0) + g; hitList.push(at(u, g)); });
      pow('maura', src, hitList);
    }
    // Daniele: ferito e ancora vivo, si infuria; anche gli altri della Notte prendono 1 attacco
    function rage(si, u) {
      var r = DEFS[u.id].furia;
      if (!r || u.hp <= 0) return;
      give(u, r.n, 0);
      kin(S[si].board, u).forEach(function (x) { give(x, 1, 0); });
      var to = [blade(u, r.n)].concat(kin(S[si].board, u).map(function (x) { return blade(x, 1); }));
      // ferito più volte nello stesso momento: una spada sola col totale
      var had = pows.filter(function (w) { return w.k === 'sword' && w.from.uid === u.uid; })[0];
      if (!had) return pow('sword', at(u), to);
      to.forEach(function (t) {
        var same = had.to.filter(function (y) { return y.uid === t.uid; })[0];
        if (same) same.sword += t.sword; else had.to.push(t);
      });
    }
    // Palmiro morde e recupera vita; gli altri della Notte recuperano 1
    function drain(si, u, prey) {
      var d = DEFS[u.id];
      if (d.fam !== 'notte' || u.hp <= 0) return;
      var pal = S[si].board.some(function (x) { return DEFS[x.id].morso; });
      var n = d.morso ? d.morso.n : pal ? 1 : 0;
      var was = u.hp;
      u.hp = Math.max(u.hp, Math.min(u.max, u.hp + n));
      var healed = u.hp - was, to = [];
      if (healed) { to.push(at(u)); to[0].heal = healed; }
      if (healed || d.morso) pow('palmiro', at(d.morso ? u : S[si].board.filter(function (x) { return DEFS[x.id].morso; })[0]), to, at(prey));
    }
    // Mariute: chi scambia colpi con lei perde attacco (mai sotto 1); l'oro anche i due accanto
    function smoke(from, to, beside) {
      var f = DEFS[from.id].fumo;
      if (!f) return;
      var smoked = [];
      (DEFS[from.id].gold ? [to].concat(beside) : [to]).forEach(function (u) { if (u.hp > 0 && u.atk > 1) { var was = u.atk; u.atk = Math.max(1, u.atk - f.n); u.sapped = (u.sapped || 0) + was - u.atk; var hit = at(u); hit.lost = was - u.atk; smoked.push(hit); } });
      pow('mariute', at(from), smoked);
    }
    // Radici: con almeno due Piante in piedi, a fine giro ognuna ferita recupera 1 vita
    function roots(si) {
      var green = S[si].board.filter(function (u) { return famOf(u) === 'pianta' && u.hp > 0; });
      if (green.length < 2) return;
      var hurtOnes = green.filter(function (u) { return u.hp < u.max; });
      hurtOnes.forEach(function (u) { u.hp++; });
      if (hurtOnes.length) pow('roots', at(hurtOnes[0]), hurtOnes.map(function (u) { var x = at(u); x.heal = 1; return x; }));
      if (hurtOnes.length) frame('inizio', { side: si, uid: hurtOnes[0].uid });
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
      // Peppe va colpito per primo; altrimenti Adalberto cerca chi ha meno vita
      var guards = foe.board.filter(function (u) { return DEFS[u.id].addio; }), sight = DEFS[a.id].sguardo;
      // chi è nell'ombra si cerca solo se non c'è nessun altro
      var seen = foe.board.filter(function (u) { return !hidden(u); });
      foe.board.forEach(function (u, i) {
        if (guards.length && guards.indexOf(u) < 0) return;
        if (seen.length && seen.indexOf(u) < 0) return;
        var dist = Math.abs(i - (foe.board.length - 1) / 2 - pos) + (sight && !guards.length ? u.hp * 100 : 0);
        if (dist < best) { best = dist; t = u; }
      });
      if (!t) return false;
      var charge = a.charged ? 0 : a.rush;
      // Burletta: il primo attacco colpisce per primo, con danni in più
      var ambush = !a.charged && DEFS[a.id].agguato;
      if (hidden(a)) changed = true;
      a.charged = true;
      // gli Insetti fanno più male a chi è nella ragnatela (e ha appena perso il turno)
      var web = famOf(a) === 'insetto' && t.webbed ? t.webbed : 0;
      // Mauro oro: la Notte ignora lo scudo
      function sees(si, u) { return famOf(u) === 'notte' && S[si].board.some(function (x) { return x.id === 'mauro_' + GOLD_LEVEL; }); }
      // lo Sciame: con altri due Insetti il veleno è più forte
      a.swarm = kin(me.board, a).length >= 2; t.swarm = kin(foe.board, t).length >= 2;
      // Aspasio: un attacco m'ama (cura una Pianta), uno non m'ama (danni in più); l'oro fa tutte e due
      var petal = DEFS[a.id].petali, more = 0, care = 0;
      if (petal) {
        a.petals = (a.petals || 0) + 1;
        if (DEFS[a.id].gold || a.petals % 2 === 1) more = petal.n;
        if (DEFS[a.id].gold || a.petals % 2 === 0) care = petal.n;
      }
      var d1 = Math.max(0, a.atk + charge + web + more + (sight ? sight.n : 0) + (ambush ? ambush.n : 0)), d2 = t.web ? 0 : Math.max(0, t.atk);
      var before = t.hp, beforeA = a.hp, m = {};
      // chi sta accanto, da segnare prima che qualcuno muoia
      var nearT = near(foe.board, t), nearA = near(me.board, a);
      var dodT = t.dodged, dodA = a.dodged;
      // Zizabel: prima del colpo spacca lo scudo del bersaglio; l'oro se lo prende
      var cut = DEFS[a.id].spacca;
      if (cut && !hidden(t)) {
        var taken = Math.min(cut.n, Math.max(0, t.armor));
        t.armor -= taken;
        if (DEFS[a.id].gold) a.armor += taken;
        if (taken) {
          changed = true;
          var broken = [at(t)];
          broken[0].broke = taken;
          if (DEFS[a.id].gold) { var mine = at(a); mine.armor = taken; broken.push(mine); }
          pow('zizabel', at(a), broken);
        }
      }
      // Adalberto: l'occhio sulla preda, poi la spada con i danni in più
      if (sight) { var eyed = at(t); eyed.eyed = true; var seer = at(a); seer.charge = sight.n; pow('adalberto', at(a), [eyed, seer]); }
      // Burletta: il pugnale alle spalle, poi la spada con i danni in più
      if (ambush) { var stabbed = at(t); stabbed.stab = true; var rogue = at(a); rogue.charge = ambush.n; pow('burletta', at(a), [stabbed, rogue]); }
      // Rina carica: il corno sul bersaglio; chi prende la carica da lei mostra solo la spada
      if (charge) {
        var mineC = at(a); mineC.charge = charge;
        if (DEFS[a.id].carica) { var gored = at(t); gored.gored = true; pow('rina', at(a), [gored, mineC]); }
        else pow('rina', at(me.board.filter(function (u) { return DEFS[u.id].carica && u.hp > 0; })[0] || a), [mineC]);
      }
      // i danni in più di questo colpo si vedono sulla carta di chi attacca: Aspasio e la ragnatela di Andreina
      if (more) { var petals = at(a); petals.charge = more; pow('aspasio', at(a), [petals]); }
      if (web) { var bug = at(a); bug.charge = web; pow('sword', at(me.board.filter(function (u) { return DEFS[u.id].inizio && DEFS[u.id].inizio.t === 'web' && u.hp > 0; })[0] || a), [bug]); }
      m[t.uid] = damage(t, d1, sees(si, a));
      // chi cade al primo colpo di Burletta non contrattacca
      var quiet = ambush && t.hp <= 0;
      if (quiet) d2 = 0;
      m[a.uid] = damage(a, d2, sees(fi, t));
      // al giocatore passa solo quello che avanza dopo scudo e vita
      var extra = Math.max(0, -t.hp);
      // Adalberto oro: il danno avanzato passa doppio
      if (a.id === 'adalberto_' + GOLD_LEVEL && extra > 0) extra *= 2;
      // il veleno non passa al giocatore; se il colpo è stato schivato non entra
      if (dodT || !t.dodged) poison(a, t, nearT, m);
      if (!t.web && !quiet && (dodA || !a.dodged)) poison(t, a, nearA, m);
      // Colore: la zampata raggiunge anche chi sta accanto (il più debole; l'oro tutti e due)
      var paw = DEFS[a.id].zampata;
      var clawed = nearT.filter(open);
      if (paw && d1 > 0 && clawed.length) {
        var side2 = DEFS[a.id].gold ? clawed : [clawed.reduce(function (x, y) { return y.hp < x.hp ? y : x; })];
        pow('colore', at(a), side2.map(function (u) { var g = damage(u, paw.n, sees(si, a)); m[u.uid] = (m[u.uid] || 0) + g; return at(u, g); }));
      }
      // Tunzio: chi lo colpisce si punge; le spine dell'oro saltano lo scudo
      function thorns(from, to) {
        var sp = DEFS[from.id].spine;
        if (!sp || to.hp <= 0) return;
        var g = damage(to, sp.n, !!DEFS[from.id].gold);
        m[to.uid] = (m[to.uid] || 0) + g;
        pow('tunzio', at(from), [at(to, g)]);
      }
      if (d1 > 0) thorns(t, a);
      if (d2 > 0) thorns(a, t);
      // 3miliano: un attacco sì e uno no scarica un fulmine che salta lo scudo (l'oro su due nemici)
      var zap = DEFS[a.id].corto;
      if (zap) {
        a.zaps = (a.zaps || 0) + 1;
        if (a.zaps % 2 === 1) {
          var aims = foe.board.filter(function (u) { return u.hp > 0 && !hidden(u); });
          for (var z = 0; z < (DEFS[a.id].gold ? 2 : 1) && aims.length; z++) {
            var zt = aims.splice(Math.floor(rng() * aims.length), 1)[0];
            var zg = damage(zt, zap.n, true);
            m[zt.uid] = (m[zt.uid] || 0) + zg;
            pow('emiliano', at(a), [at(zt, zg)]);
          }
        }
      }
      // bloccata nella ragnatela o abbattuta prima di reagire, Mariute non affumica chi la colpisce
      if (!t.web && !quiet) smoke(t, a, nearA);
      smoke(a, t, nearT);
      if (care) {
        var sick = me.board.filter(function (u) { return famOf(u) === 'pianta' && u.hp > 0 && u.hp < u.max; }).sort(function (x, y) { return (y.max - y.hp) - (x.max - x.hp); })[0];
        if (sick) { var had = sick.hp; sick.hp = Math.min(sick.max, sick.hp + care); var well = at(sick); well.gain = sick.hp - had; pow('aspasio', at(a), [well]); }
      }
      var killed = t.hp <= 0;
      // il Morso scatta solo se si toglie vita (la Furia sta in damage, vale per qualunque danno)
      if (t.hp < before) drain(si, a, t);
      if (a.hp < beforeA) drain(fi, t, a);
      // Palmiro oro: quando uccide recupera tutta la vita
      // anche quando uccide rispondendo a un attacco
      function feast(u) { if (u.id === 'palmiro_' + GOLD_LEVEL && u.hp > 0 && u.hp < u.max) { var full = at(u); full.heal = u.max - u.hp; u.hp = u.max; pow('mend', at(u), [full]); } }
      if (killed) feast(a);
      if (d2 > 0 && a.hp <= 0) feast(t);
      frame('attacco', { side: si, uid: a.uid }, { side: fi, uid: t.uid }, m, extra > 0 ? face(fi, extra) : null);
      deaths(si);
      // Ugo oro che torna non è un mostro ucciso
      return killed && foe.board.indexOf(t) < 0;
    }
    function fighting() { return !over && S[0].board.length && S[1].board.length; }
    for (var round = 0; round < 60 && fighting(); round++) {
      changed = false;
      // l'alba di Gennaro: a ogni giro più attacco
      [first, 1 - first].forEach(function (si) {
        S[si].board.forEach(function (u) {
          var dawn = DEFS[u.id].alba;
          if (!dawn) return;
          u.atk += dawn.n; changed = true;
          pow('sword', at(u), [blade(u, dawn.n)]);
          frame('inizio', { side: si, uid: u.uid });
        });
      });
      var order = [first, 1 - first].map(function (si) { return { si: si, uids: S[si].board.map(function (u) { return u.uid; }) }; });
      order.forEach(function (o) {
        o.uids.forEach(function (uid) {
          if (!fighting() || !attack(o.si, uid)) return;
          var u = S[o.si].board.filter(function (x) { return x.uid === uid; })[0];
          // Tony oro: se uccide attacca subito di nuovo, una volta per scontro
          if (u && u.id === 'tony_' + GOLD_LEVEL && !u.doubled && fighting()) { u.doubled = true; attack(o.si, uid); }
        });
      });
      [first, 1 - first].forEach(function (si) { if (fighting()) roots(si); });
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
        var got = u.id === 'massimo_' + GOLD_LEVEL && !over ? heal(S[si], 3) : 0;
        if (got) { gifts.push({ side: si, uid: u.uid, n: got }); frame('inizio', { side: si, uid: u.uid }); }
      });
    });
    // la Luce: 1 punto vita per ogni sua creatura rimasta in piedi
    [first, 1 - first].forEach(function (si) {
      var lit = S[si].board.filter(function (u) { return famOf(u) === 'luce'; });
      var got = lit.length && !over ? heal(S[si], lit.length) : 0;
      if (!got) return;
      lit.slice(0, got).forEach(function (u) { gifts.push({ side: si, uid: u.uid, n: 1, lit: 1 }); });
      frame('inizio', { side: si, uid: lit[0].uid });
    });
    frame('fine');

    // sul tavolo vero non si perde niente: la squadra torna intera, con tutta la vita
    real.forEach(function (s) {
      s.board.forEach(function (u) { mend(u); u.bAtk = 0; u.bArm = 0; u.bIce = 0; u.bRise = 0; });
    });
    var res = { frames: frames, dealt: [A.hp - S[0].hp, B.hp - S[1].hp], hits: hits };
    A.hp = S[0].hp; B.hp = S[1].hp;
    return res;
  }

  // ---------- computer ----------
  // quanto vale l'abilità speciale degli insetti, per le scelte del computer
  function venom(d) { return d.veleno ? d.veleno.n * 2 : d.carica ? d.carica.n : d.inizio && d.inizio.t === 'web' ? d.inizio.n * 2 : d.morso ? d.morso.n : d.furia ? d.furia.n * 2 : d.inizio && d.inizio.t === 'night' ? d.inizio.n * 2 : d.alba ? d.alba.n * 3 : d.addio ? d.addio.n : d.sguardo ? d.sguardo.n * 2 : d.rinasce ? d.rinasce.n * 2 : d.zampata ? d.zampata.n * 2 : d.spine ? d.spine.n * 2 : d.petali ? d.petali.n * 2 : d.fumo ? d.fumo.n * 3 : d.agguato ? d.agguato.n * 2 : d.spacca ? d.spacca.n * 2 : d.arcano ? d.arcano.n * 3 : d.scoppio ? d.scoppio.n * 2 : d.corto ? d.corto.n * 3 : d.muro ? d.muro.n * 3 : d.mira ? d.mira.n * 3 : 0; }
  // una carta vale di più se ha già compagni della sua famiglia
  function mates(side, d) { return Math.min(3, side.board.filter(function (u) { return famOf(u) === d.fam && DEFS[u.id].chr !== d.chr; }).length); }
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
        if (side.gold < costOf(id)) return;
        var d = DEFS[id], same = allMons(side).filter(function (u) { return u.id === id; }).length;
        var higher = allMons(side).some(function (u) { return DEFS[u.id].chr === d.chr && u.id !== id; });
        var sc = d.atk + d.hp + d.armor + venom(d) + mates(side, d) * 1.5 + (d.tier - 1) * 8 + same * 6 + (higher ? 4 : 0) + rng() * 2 * (1.5 - skill);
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
    var d = DEFS[id], top = bestOf(side, d.chr), v = d.atk + d.hp + d.armor * 2 + venom(d) + mates(side, d) * 1.5, room = side.board.length < MAX_BOARD;
    if (top && d.tier > 1 && d.tier < MAX_LEVEL && DEFS[top.id].tier === d.tier) return v + 30 + 6 * d.tier; // il doppione lo fa salire
    // un mostro già di livello alto: vale se supera quello che ha
    if (d.tier > 1) return !top || d.tier > DEFS[top.id].tier ? (room || top ? v + 12 * d.tier : -1) : (room ? v : -1);
    if (!top) return room ? v + 4 : -1;
    var t = DEFS[top.id].tier, n = copiesOf(side, d.chr);
    if (t === 1) return v + (n >= 2 ? 30 : n * 4);              // due uguali: si punta al livello 2
    if (t < MAX_LEVEL) return v + 8 + n * 8;
    return room ? v + 6 : -1;               // già al 4: si punta all'oro
  }
  // i mostri di troppo: non servono a nessuna evoluzione
  function spare(side, list) {
    var w = -1, v = 1e9;
    list.forEach(function (u, i) {
      var d = DEFS[u.id]; if (d.kind !== 'mon' || d.tier > 1) return;
      var top = bestOf(side, d.chr), copies = copiesOf(side, d.chr);
      var needed = (top !== u && DEFS[top.id].tier < GOLD_LEVEL) || copies >= 2;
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
      side.shop.m.forEach(function (id, i) { var w = want(side, id); if (costOf(id) > side.maxGold + (side.extra || 0)) return; if (w > bs) { bs = w; best = i; } });
      if (best >= 0) {
        // con 2 monete vende un mostro di troppo per arrivare a 3
        if (side.gold === BUY_COST - SELL_GAIN && bs >= 14) {
          var s = spare(side, side.board); if (s >= 0 && side.board.length > 3) sell(side, 'b', s);
        }
        if (side.gold >= costOf(side.shop.m[best])) {
          if (side.hand.length >= MAX_HAND) { var h = weakest(side.hand); if (h >= 0) sell(side, 'h', h); }
          if (buy(side, 'm', best).ok) continue;
        }
      }
      // niente di utile: cerca ancora, se poi restano le monete per comprare
      if (side.gold >= ROLL_COST + BUY_COST && (best < 0 || bs < 14)) { roll(side, rng); continue; }
      if (best >= 0 && side.gold >= costOf(side.shop.m[best])) continue;
      // la carta utile costa troppo per questo turno: resta nel mercante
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
  // ---------- computer stratega (Leggenda) ----------
  // Sa solo quello che saprebbe un giocatore: la tua squadra dell'ultimo scontro.
  var PLAN = { fam: 4, sim: 8, thr: 8, rolls: 6, up: 6, cry: 1, spell: 1, tries: 6, passes: 2, copy: 1, seek: 0, sgain: 0.3, sfirst: 6 };
  function cloneSide(x, board) { return { chr: x.chr, hp: 200, top: 200, board: board.map(copy) }; }
  // quanto va bene una squadra contro un'altra: media di qualche scontro di prova
  function rate(chr, board, foe, turn) {
    if (!foe || !foe.board.length) return 0;
    var seed = 1234567, total = 0, i;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < PLAN.tries; i++) {
      var A = cloneSide({ chr: chr }, board), B = cloneSide(foe, foe.board);
      var r = combat(A, B, rnd, turn % 2 === 0 ? 0 : 1), last = r.frames[r.frames.length - 1];
      total += r.dealt[1] - r.dealt[0] + (last.a.length - last.b.length) * 2;
    }
    return total / PLAN.tries;
  }
  // la famiglia su cui puntare: quella con più carte buone, senza cambiare idea per poco
  function choosePlan(side) {
    var score = {};
    allMons(side).forEach(function (u) { var d = DEFS[u.id]; score[d.fam] = (score[d.fam] || 0) + 1 + d.tier * d.tier; });
    side.shop.m.forEach(function (id) { var d = DEFS[id]; score[d.fam] = (score[d.fam] || 0) + 0.5; });
    var best = side.plan, top = best ? (score[best] || 0) * 1.4 : -1;
    Object.keys(score).forEach(function (f) { if (score[f] > top) { top = score[f]; best = f; } });
    side.plan = best;
  }
  // il mostro da cedere per fare posto: debole, fuori piano e che non serve a salire
  function loser(side) {
    var w = -1, v = 1e9;
    side.board.forEach(function (u, i) {
      var d = DEFS[u.id], keep = power(u) + (d.fam === side.plan ? PLAN.fam * 2 : 0) + (copiesOf(side, d.chr) >= 2 ? 6 : 0);
      if (keep < v) { v = keep; w = i; }
    });
    return w;
  }
  // il valore di una carta del mercante: copie, famiglia e come va negli scontri di prova
  function worth(side, id, turn, now) {
    var d = DEFS[id], top = bestOf(side, d.chr), copies = copiesOf(side, d.chr);
    var board = side.board.map(copy), out = null;
    var trial = { board: board, hand: [], chr: side.chr };
    if (board.length >= MAX_BOARD) { var w = loser(side); out = side.board[w]; board.splice(w, 1); }
    trial.hand.push(makeCard(id));
    place(trial, 0, undefined, function () { return 0.37; });
    var v = (d.atk + d.hp + d.armor * 2 + venom(d)) * 0.5;
    if (d.tier > 1) v += !top || d.tier > DEFS[top.id].tier ? 10 * d.tier : d.tier < MAX_LEVEL && DEFS[top.id].tier === d.tier ? 30 * PLAN.copy : 0;
    else if (top && DEFS[top.id].tier < GOLD_LEVEL) v += (copies >= (DEFS[top.id].tier === 1 ? 2 : 1) ? 30 : 12 + copies * 4) * PLAN.copy;
    else if (top) v += 2;
    v += d.fam === side.plan ? PLAN.fam + mates(side, d) * 2 : 0;
    if (side.seen) v += (rate(side.chr, trial.board, side.seen, turn) - now) * PLAN.sim;
    else v += 6;
    if (out) v -= power(out) * 0.6;
    return v;
  }
  // prova a scambiare di posto i mostri finché lo scontro va meglio
  function arrange(side, turn) {
    order(side);
    if (!side.seen || side.board.length < 2) return;
    var best = rate(side.chr, side.board, side.seen, turn);
    for (var p = 0; p < PLAN.passes; p++) {
      var better = false;
      for (var i = 0; i < side.board.length; i++) for (var j = i + 1; j < side.board.length; j++) {
        var b = side.board.slice(), t = b[i]; b[i] = b[j]; b[j] = t;
        var r = rate(side.chr, b, side.seen, turn);
        if (r > best + 0.01) { best = r; side.board = b; better = true; }
      }
      if (!better) break;
    }
  }
  // quanto migliora lo scontro una magia data a un bersaglio
  function spellGain(side, enemy, id, turn) {
    var d = DEFS[id], best = { gain: 0, uid: null }, base = rate(side.chr, side.board, enemy, turn);
    if (d.chr === 'potion') {
      var miss = Math.min(d.value + (has(side.board, 'fantasma') ? 2 : 0), START_HP - side.hp);
      return { gain: miss * (side.hp <= START_HP / 2 ? 1.5 : 0.7), uid: null };
    }
    var list = FOE_SPELL[d.chr] ? enemy.board : side.board;
    list.forEach(function (u) {
      var mine = side.board.map(copy), foe = { chr: enemy.chr, board: enemy.board.map(copy) };
      var trial = { chr: side.chr, hp: side.hp, board: mine, hand: [makeCard(id)] };
      castSpell(trial, 0, foe, u.uid);
      var g = rate(side.chr, mine, foe, turn) - base;
      if (g > best.gain) best = { gain: g, uid: u.uid };
    });
    return best;
  }
  function legendTurn(side, turn, rng) {
    var guard = 0, rolls = 0;
    side.brain = true; side.turn = turn;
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
          var w = loser(side);
          if (power(side.board[w]) >= bv) return;
          sell(side, 'b', w);
        }
        place(side, bi, undefined, rng);
      }
    }
    function usePow() {
      if (side.chr === 'condottiero' && side.board.length) {
        var mine = side.board.filter(function (u) { return DEFS[u.id].fam === side.plan; });
        usePower(side, strongest(mine.length ? mine : side.board).uid);
      }
      if (side.chr === 'guaritrice' && side.hp <= START_HP - 2) usePower(side);
    }
    function buySpells() {
      // magie: compra quelle che contro la tua ultima squadra cambiano di più
      var sg = 0;
      while (PLAN.spell && sg++ < 3 && side.hand.length < MAX_HAND) {
        var pickAt = -1, pv = PLAN.sgain;
        side.shop.s.forEach(function (id, i) {
          if (side.gold < costOf(id)) return;
          var g = side.seen ? spellGain(side, side.seen, id, turn).gain : DEFS[id].value;
          if (g / costOf(id) > pv) { pv = g / costOf(id); pickAt = i; }
        });
        if (pickAt < 0) break;
        buy(side, 's', pickAt);
      }
    }
    choosePlan(side); placeAll(); evolveAll();
    if (turn > 1) usePow();
    // le magie decisive si prendono prima dei mostri
    if (PLAN.sfirst && side.seen && side.board.length >= PLAN.sfirst) buySpells();
    while (guard++ < 60) {
      placeAll(); evolveAll(); choosePlan(side);
      var now = side.seen ? rate(side.chr, side.board, side.seen, turn) : 0;
      var best = -1, bs = -1e9;
      side.shop.m.forEach(function (id, i) { if (costOf(id) > side.gold + SELL_GAIN) return; var w = worth(side, id, turn, now); if (w > bs) { bs = w; best = i; } });
      // con 2 monete cede il mostro peggiore per arrivare a 3
      if (side.gold === BUY_COST - SELL_GAIN && bs >= 24 && side.board.length > 3) sell(side, 'b', loser(side));
      // nessuna carta davvero buona: cerca ancora, se restano le monete per comprare
      if (bs < PLAN.seek && side.gold >= ROLL_COST + BUY_COST && rolls < PLAN.rolls) { roll(side, rng); rolls++; continue; }
      if (best >= 0 && side.gold >= costOf(side.shop.m[best]) && bs >= PLAN.thr) {
        var d = DEFS[side.shop.m[best]];
        if (side.hand.length >= MAX_HAND) { var h = weakest(side.hand); if (h >= 0) sell(side, 'h', h); }
        // tavolo pieno e la carta non serve a salire: prima fa posto
        var top = bestOf(side, d.chr), grows = top && DEFS[top.id].tier < MAX_LEVEL;
        if (side.board.length >= MAX_BOARD && !grows) sell(side, 'b', loser(side));
        if (buy(side, 'm', best).ok) continue;
      }
      if (side.gold >= ROLL_COST + BUY_COST && rolls < PLAN.rolls) { roll(side, rng); rolls++; continue; }
      // combo: Franco e Pierpaolo potenziano quando entrano, poi si rivendono
      var cry = -1;
      side.shop.m.forEach(function (id, i) { if (DEFS[id].grido && !bestOf(side, DEFS[id].chr) && !(side.cried && side.cried[DEFS[id].chr])) cry = i; });
      if (PLAN.cry && cry >= 0 && side.gold >= BUY_COST && side.board.length >= 3 && side.board.length < MAX_BOARD && side.hand.length < MAX_HAND) {
        var got = buy(side, 'm', cry);
        if (got.ok) { place(side, side.hand.length - 1, undefined, rng); sell(side, 'b', side.board.indexOf(got.card)); continue; }
      }
      break;
    }
    placeAll(); evolveAll(); usePow();
    buySpells();
    if (side.tier < MAX_TIER && side.gold >= side.upgradeCost && turn >= PLAN.up) upgrade(side);
    if (side.shop.m.some(function (id) { var d = DEFS[id], t = bestOf(side, d.chr); return t && DEFS[t.id].tier < GOLD_LEVEL && copiesOf(side, d.chr) >= (DEFS[t.id].tier === 1 ? 2 : 1); })) side.frozen = true;
    arrange(side, turn);
  }
  // prima dello scontro vede le due squadre, come te: sceglie bersaglio e magia provandoli
  function legendSpells(side, enemy) {
    var again = true;
    while (again) {
      again = false;
      var best = null;
      side.hand.forEach(function (c, i) {
        if (DEFS[c.id].kind !== 'spell') return;
        var r = spellGain(side, enemy, c.id, side.turn || 1);
        if (r.gain > 0.2 && (!best || r.gain > best.gain)) best = { gain: r.gain, uid: r.uid, i: i };
      });
      if (best && castSpell(side, best.i, enemy, best.uid).ok) again = true;
    }
  }
  // ---------- difficoltà ----------
  var LEVELS = ['facile', 'medio', 'difficile', 'leggenda'];
  var EXTRA = { facile: 0, medio: 1, difficile: 1, leggenda: 2 };
  function aiPlay(side, turn, rng, level) {
    if (level === 'facile') aiTurn(side, turn, rng, 1);
    else if (level === 'medio') smartTurn(side, turn, rng);
    else legendTurn(side, turn, rng);
  }
  // il computer usa le magie quando vede le due squadre
  function aiSpells(side, enemy) {
    if (side.brain) return legendSpells(side, enemy);
    for (var i = side.hand.length - 1; i >= 0; i--) {
      var c = side.hand[i];
      if (DEFS[c.id].kind !== 'spell') continue;
      var k = spellTarget(c.id), t = null;
      if (k === 'heal') {
        if (side.hp <= START_HP / 2 || side.hp <= START_HP - DEFS[c.id].value) castSpell(side, i, enemy, null);
        continue;
      }
      var fam = SPELL_FAM[DEFS[c.id].chr][0], mine = side.board.filter(function (u) { return famOf(u) === fam; });
      t = strongest(k === 'enemy' ? enemy.board.filter(function (u) { return u.hp > 0 && u.id !== 'burletta_' + GOLD_LEVEL; }) : mine.length ? mine : side.board);
      if (t) castSpell(side, i, enemy, t.uid);
    }
  }

  // le magie si scelgono su una copia delle due squadre, presa prima che il giocatore usi le sue
  function planSpells(side, enemy) {
    var mine = JSON.parse(JSON.stringify(side)), foe = JSON.parse(JSON.stringify(enemy));
    mine.casts = [];
    aiSpells(mine, foe);
    return mine.casts;
  }
  // e si applicano dopo; se il bersaglio nel frattempo è caduto, la carta resta in mano
  function applySpells(side, enemy, casts) {
    casts.forEach(function (c) {
      for (var i = 0; i < side.hand.length; i++) if (side.hand[i].uid === c[0]) { castSpell(side, i, enemy, c[1]); return; }
    });
  }

  // ---------- partita completa (usata nelle prove) ----------
  function simulateGame(rng, opts) {
    opts = opts || {};
    var keys = Object.keys(CHARS);
    var P = newSide('A', opts.charA || pick(keys, rng)), Q = newSide('B', opts.charB || pick(keys, rng));
    P.fam = opts.famA; Q.fam = opts.famB;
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
    MAX_BOARD: MAX_BOARD, MAX_HAND: MAX_HAND, ROLL_COST: ROLL_COST, SELL_GAIN: SELL_GAIN, MAX_TIER: MAX_TIER, START_HP: START_HP, MAX_LEVEL: MAX_LEVEL, GOLD_LEVEL: GOLD_LEVEL, MONSTERS: MONSTERS, aura: aura, sync: sync, PLAN: PLAN, SPELL_FAM: SPELL_FAM, frostHit: frostHit, spellValue: spellValue, arcOf: arcOf,
    reserveUid: reserveUid, buyUse: buyUse, SHOP_MONSTERS: SHOP_MONSTERS, MON_COST: MON_COST, TIER_ODDS: TIER_ODDS, SHOP_SPELLS: SHOP_SPELLS, DEFS: DEFS, CHARS: CHARS,
    newSide: newSide, startTurn: startTurn, costOf: costOf, buy: buy, place: place, sell: sell, moveTo: moveTo,
    evolveParts: evolveParts, evolve: evolve, evolveCost: evolveCost, usePower: usePower, roll: roll, upgrade: upgrade,
    toggleFreeze: toggleFreeze, boltHit: boltHit, mend: mend, endTurn: endTurn, spellTarget: spellTarget, castSpell: castSpell, combat: combat,
    aiTurn: aiTurn, aiPlay: aiPlay, LEVELS: LEVELS, EXTRA: EXTRA, aiSpells: aiSpells, planSpells: planSpells, applySpells: applySpells, simulateGame: simulateGame, makeCard: makeCard
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
