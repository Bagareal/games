(function () {
  'use strict';
  var DK = window.BazarDeck;
  var E = window.Engine, D = E.DEFS, rng = Math.random;
  var CHARS = Object.keys(E.CHARS);
  var LEVEL_KEY = 'bazar-creature-level', LEVEL = 'medio';
  try { var lv = localStorage.getItem(LEVEL_KEY); if (E.LEVELS.indexOf(lv) >= 0) LEVEL = lv; } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  var G = { turn: 0, me: null, ai: null, phase: 'mode', sel: null, aim: null, frames: null, res: null, fi: 0, speed: 1, timer: null, done: false, animate: false, later: [] };
  var cwNow = 64;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(msg, ms) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, ms || 1900);
  }
  function later(fn, ms) { G.later.push(setTimeout(fn, ms)); }
  function clearLater() { G.later.forEach(clearTimeout); G.later = []; $('fx').innerHTML = ''; Object.keys(veil).forEach(function (k) { delete veil[k]; }); }

  // ---------- lingue ----------
  var LANGS = ['it', 'en', 'fr'], LANG = 'it';
  // la lingua e' la stessa di tutto il sito
  var LANG_KEY = 'ffr-language', fromUrl = new URLSearchParams(location.search).get('lang');
  try { var saved = fromUrl || localStorage.getItem(LANG_KEY); if (LANGS.indexOf(saved) >= 0) LANG = saved; } catch (e) {}
  var TX = {
    it: { level: 'Livello', you: 'Tu', foe: 'Computer', turn: 'Turno', coins: 'Monete', shop: 'Locanda', frozen: ' (bloccata)', table: 'Campo di battaglia', hand: 'Mano', vs: 'contro', tavern: 'Locanda',
      pick: 'Scegli il personaggio', choose: 'Scegli', character: 'Personaggio', perTurn: '{n} a turno', always: 'Sempre attiva', coin1: '1 moneta', coinN: '{n} monete', magic: 'Magia', ghost: 'Fantasma', monster: 'Mostro', insect: 'Insetto', night: 'Notte',
      help: 'Trascina una creatura dalla locanda in campo o nella tua mano.', prepTitle: 'Prima dello scontro', prepHelp: 'Usa le magie che vuoi, poi inizia.', aimEnemy: 'Tocca una creatura avversaria.', aimOwn: 'Tocca una tua creatura.',
      fighting: 'Scontro', youStart: 'Attacchi per primo.', foeStart: 'Attacca per primo il computer.',
      inShop: 'Alla locanda', inHand: 'In mano', onTable: 'In campo', armor: 'Scudo {n}: toglie {n} al danno di ogni colpo che riceve.',
      roll: 'Aggiorna (1)', freeze: 'Blocca', isFrozen: 'Bloccata', fight: 'Combatti!', start: 'Inizia lo scontro', next: 'Prossimo turno', speed: 'Velocità', skip: 'Salta', heal: 'Cura (1)', boost: 'Rinforza (4)', boostSoon: 'Dal turno 7', early: 'Il potere si usa dal turno 7.', used: 'Già usata', cancel: 'Annulla',
      buy: 'Compra ({n})', sell: 'Vendi (+1)', sellAsk: 'Vuoi vendere questa carta?', sellYes: 'Sì, vendi (+1)', keepIt: 'Annulla', place: 'Schiera', use: 'Usa', evolve: 'Evolvi ({n})', close: 'Chiudi', boltLater: 'Si usa subito prima dello scontro.',
      report: 'Hai fatto {d} danni e ne hai subiti {r}', teamBack: 'La tua squadra torna intera.', none0: 'nessuno', won: 'Hai vinto!', defeat: 'Hai perso', wonT: 'Hai battuto il computer al turno {n}.', lostT: 'Il computer ti ha battuto al turno {n}.', again: 'Rigioca',
      evolved: '{name} sale al livello {n}!', evolvedHand: '{name} livello {n}: è in mano.', freezeOn: 'Locanda bloccata per il prossimo turno.', freezeOff: 'Locanda sbloccata.', tavernUp: 'Locanda al livello {n}.', foeUses: 'Il computer usa: {l}',
      none: 'Non c\'è niente.', gold: 'Monete insufficienti.', full: 'Il campo è pieno (5).', handFull: 'La mano è piena (5).', max: 'Livello massimo.', copies: 'Ti servono altre copie di questa creatura.', target: 'Bersaglio non valido.', fullHp: 'Hai già tutta la vita.', fullMon: 'Quella creatura ha già tutta la vita.', buyHand: 'Compra in mano', buyTable: 'Compra e schiera', aimHeal: 'Tocca una tua creatura ferita, o te stesso.', self: 'Su di me', hpNow: 'Vita {a}/{b}.',
      rise: 'Rinasce!', phoenix: 'Fenice!', goldBtn: 'Carta oro ({n})', goldCard: 'Carta oro', goldMade: 'Hai creato la carta oro di {name}!', coll: 'Collezione oro', title: 'Bazar delle Creature', cards: 'Carte', allCards: 'Tutte le creature', unlocked: '{n} di {m} sbloccate', lights: 'Luce', beasts: 'Bestie', plants: 'Piante', wanderers: 'Viandanti', robots: 'Robot', echo: 'Eco: la magia resta in mano.', ghosts: 'Fantasmi', monsters: 'Mostri', insects: 'Insetti', nights: 'Notte', spells: 'Magie', nCreatures: '{n} creature', nSpells: '{n} magie', bookBack: 'Indietro', badges: 'Badge', earned: '{n} di {m} vinti', newBadge: 'Nuovo badge!', bCpu: 'Contro la CPU', bOnline: 'Online', bStreak: 'Di fila online', bWins: 'Vittorie: {n}', bBest: 'Record: {n}', win1: '1 vittoria', winN: '{n} vittorie', inRow: '{n} di fila', useNow: 'Usa subito ({n})', mainMenu: 'Menu principale', leaveCpu: 'La partita è in corso.', leaveOnline: 'Se abbandoni vince il tuo avversario.', saveExit: 'Salva ed esci', drop: 'Abbandona', saveFail: 'Non riesco a salvare su questo dispositivo.', savedTitle: 'Partita salvata', savedText: 'Sei al turno {n}.', resume: 'Riprendi', newOne: 'Nuova partita', collHelp: 'Le carte oro che crei restano qui per sempre.', back: 'Tornano: {l}', yourChar: 'Il tuo personaggio' },
    en: { level: 'Level', you: 'You', foe: 'Computer', turn: 'Turn', coins: 'Coins', shop: 'Tavern', frozen: ' (frozen)', table: 'Battlefield', hand: 'Hand', vs: 'vs', tavern: 'Tavern',
      pick: 'Choose your character', choose: 'Choose', character: 'Character', perTurn: '{n} per turn', always: 'Always on', coin1: '1 coin', coinN: '{n} coins', magic: 'Spell', ghost: 'Ghost', monster: 'Monster', insect: 'Insect', night: 'Night',
      help: 'Drag creatures from the tavern to the battlefield or to your hand.', prepTitle: 'Before the fight', prepHelp: 'Use any spells you like, then start.', aimEnemy: 'Tap an enemy creature.', aimOwn: 'Tap one of your creatures.',
      fighting: 'Fight', youStart: 'You attack first.', foeStart: 'The computer attacks first.',
      inShop: 'At the tavern', inHand: 'In your hand', onTable: 'On the battlefield', armor: 'Shield {n}: every attack received deals {n} less damage.',
      roll: 'Refresh (1)', freeze: 'Freeze', isFrozen: 'Frozen', fight: 'Fight!', start: 'Start the fight', next: 'Next turn', speed: 'Speed', skip: 'Skip', heal: 'Heal (1)', boost: 'Boost (4)', boostSoon: 'From turn 7', early: 'The power works from turn 7.', used: 'Used', cancel: 'Cancel',
      buy: 'Buy ({n})', sell: 'Sell (+1)', sellAsk: 'Sell this card?', sellYes: 'Yes, sell (+1)', keepIt: 'Cancel', place: 'Deploy', use: 'Use', evolve: 'Evolve ({n})', close: 'Close', boltLater: 'Used right before the fight.',
      report: 'Damage dealt: {d} · taken: {r}', teamBack: 'Your team comes back whole.', none0: 'none', won: 'You win!', defeat: 'You lose', wonT: 'The computer was defeated on turn {n}.', lostT: 'The computer beat you on turn {n}.', again: 'Play again',
      evolved: '{name} reaches level {n}!', evolvedHand: '{name} level {n}: it is in your hand.', freezeOn: 'Tavern frozen for the next turn.', freezeOff: 'Tavern unfrozen.', tavernUp: 'Tavern is now level {n}.', foeUses: 'The computer uses: {l}',
      none: 'Nothing there.', gold: 'Not enough coins.', full: 'The battlefield is full (5).', handFull: 'Your hand is full (5).', max: 'Maximum level.', copies: 'You need more copies of this creature.', target: 'Invalid target.', fullHp: 'Your health is already full.', fullMon: 'That creature already has full health.', buyHand: 'Buy to hand', buyTable: 'Buy and deploy', aimHeal: 'Tap one of your wounded creatures, or yourself.', self: 'On me', hpNow: 'Health {a}/{b}.',
      rise: 'Reborn!', phoenix: 'Phoenix!', goldBtn: 'Gold card ({n})', goldCard: 'Gold card', goldMade: 'You created the gold card of {name}!', coll: 'Gold collection', title: 'Bazaar of Creatures', cards: 'Cards', allCards: 'All creatures', unlocked: '{n} of {m} unlocked', lights: 'Light', beasts: 'Beasts', plants: 'Plants', wanderers: 'Wanderers', robots: 'Robots', echo: 'Echo: the spell stays in your hand.', ghosts: 'Ghosts', monsters: 'Monsters', insects: 'Insects', nights: 'Night', spells: 'Spells', nCreatures: '{n} creatures', nSpells: '{n} spells', bookBack: 'Back', badges: 'Badges', earned: '{n} of {m} earned', newBadge: 'New badge!', bCpu: 'Against the CPU', bOnline: 'Online', bStreak: 'Online streak', bWins: 'Wins: {n}', bBest: 'Best: {n}', win1: '1 win', winN: '{n} wins', inRow: '{n} in a row', useNow: 'Use now ({n})', mainMenu: 'Main menu', leaveCpu: 'A game is in progress.', leaveOnline: 'If you leave, your opponent wins.', saveExit: 'Save and exit', drop: 'Give up', saveFail: 'This device cannot save the game.', savedTitle: 'Saved game', savedText: 'You are on turn {n}.', resume: 'Resume', newOne: 'New game', collHelp: 'The gold cards you create stay here for good.', back: 'Coming back: {l}', yourChar: 'Your character' },
    fr: { level: 'Niveau', you: 'Toi', foe: 'Ordi', turn: 'Tour', coins: 'Pièces', shop: 'Auberge', frozen: ' (bloquée)', table: 'Champ de bataille', hand: 'Main', vs: 'contre', tavern: 'Auberge',
      pick: 'Choisis ton personnage', choose: 'Choisir', character: 'Personnage', perTurn: '{n} par tour', always: 'Toujours actif', coin1: '1 pièce', coinN: '{n} pièces', magic: 'Sort', ghost: 'Fantôme', monster: 'Monstre', insect: 'Insecte', night: 'Nuit',
      help: 'Fais glisser les créatures de l\'auberge sur le champ de bataille ou dans ta main.', prepTitle: 'Avant le combat', prepHelp: 'Utilise tes sorts, puis lance le combat.', aimEnemy: 'Touche une créature adverse.', aimOwn: 'Touche une de tes créatures.',
      fighting: 'Combat', youStart: 'Tu attaques en premier.', foeStart: 'L\'ordi attaque en premier.',
      inShop: 'À l\'auberge', inHand: 'En main', onTable: 'Sur le champ de bataille', armor: 'Bouclier {n} : chaque attaque reçue fait {n} dégâts de moins.',
      roll: 'Actualiser (1)', freeze: 'Bloquer', isFrozen: 'Bloqué', fight: 'Au combat !', start: 'Lancer le combat', next: 'Tour suivant', speed: 'Vitesse', skip: 'Passer', heal: 'Soigner (1)', boost: 'Renforcer (4)', boostSoon: 'Dès le tour 7', early: 'Le pouvoir s’utilise dès le tour 7.', used: 'Déjà utilisé', cancel: 'Annuler',
      buy: 'Acheter ({n})', sell: 'Vendre (+1)', sellAsk: 'Vendre cette carte ?', sellYes: 'Oui, vendre (+1)', keepIt: 'Annuler', place: 'Poser', use: 'Utiliser', evolve: 'Évoluer ({n})', close: 'Fermer', boltLater: 'Se joue juste avant le combat.',
      report: 'Dégâts infligés : {d} · subis : {r}', teamBack: 'Ton équipe revient au complet.', none0: 'aucun', won: 'Victoire !', defeat: 'Défaite', wonT: 'L\'ordi est vaincu au tour {n}.', lostT: 'L\'ordi t\'a battu au tour {n}.', again: 'Rejouer',
      evolved: '{name} passe au niveau {n} !', evolvedHand: '{name} niveau {n} : la carte est en main.', freezeOn: 'Auberge bloquée pour le prochain tour.', freezeOff: 'Auberge débloquée.', tavernUp: 'Auberge au niveau {n}.', foeUses: 'L\'ordi utilise : {l}',
      none: 'Il n\'y a rien.', gold: 'Pas assez de pièces.', full: 'Le champ de bataille est plein (5).', handFull: 'Ta main est pleine (5).', max: 'Niveau maximum.', copies: 'Il faut d\'autres copies de cette créature.', target: 'Cible non valide.', fullHp: 'Tu as déjà toute ta vie.', fullMon: 'Cette créature a déjà toute sa vie.', buyHand: 'Acheter en main', buyTable: 'Acheter et poser', aimHeal: 'Touche une de tes créatures blessées, ou toi.', self: 'Sur moi', hpNow: 'PV {a}/{b}.',
      rise: 'Renaît !', phoenix: 'Phénix !', goldBtn: 'Carte or ({n})', goldCard: 'Carte or', goldMade: 'Tu as créé la carte or de {name} !', coll: 'Collection or', title: 'Bazar des Créatures', cards: 'Cartes', allCards: 'Toutes les créatures', unlocked: '{n} sur {m} débloquées', lights: 'Lumière', beasts: 'Bêtes', plants: 'Plantes', wanderers: 'Voyageurs', robots: 'Robots', echo: 'Écho : le sort reste en main.', ghosts: 'Fantômes', monsters: 'Monstres', insects: 'Insectes', nights: 'Nuit', spells: 'Sorts', nCreatures: '{n} créatures', nSpells: '{n} sorts', bookBack: 'Retour', badges: 'Badges', earned: '{n} sur {m} gagnés', newBadge: 'Nouveau badge !', bCpu: 'Contre la CPU', bOnline: 'En ligne', bStreak: 'Série en ligne', bWins: 'Victoires : {n}', bBest: 'Record : {n}', win1: '1 victoire', winN: '{n} victoires', inRow: '{n} d’affilée', useNow: 'Utiliser ({n})', mainMenu: 'Menu principal', leaveCpu: 'Une partie est en cours.', leaveOnline: 'Si tu abandonnes, ton adversaire gagne.', saveExit: 'Sauvegarder et quitter', drop: 'Abandonner', saveFail: 'Impossible de sauvegarder sur cet appareil.', savedTitle: 'Partie sauvegardée', savedText: 'Tu es au tour {n}.', resume: 'Reprendre', newOne: 'Nouvelle partie', collHelp: 'Les cartes or que tu crées restent ici pour toujours.', back: 'Reviennent : {l}', yourChar: 'Ton personnage' }
  };
  var NM = {
    it: { mercante: 'Mercante', guardiano: 'Il Guardiano', guaritrice: 'La Guaritrice', condottiero: 'Il Condottiero', addestratore: 'L\'Addestratore', potion: 'Pozione', bolt: 'Fulmine', blade: 'Lama affilata', stone: 'Scudo di pietra', meteor: 'Meteora', frost: 'Gelo', feather: 'Piuma di fenice' },
    en: { mercante: 'Merchant', guardiano: 'The Guardian', guaritrice: 'The Healer', condottiero: 'The Warlord', addestratore: 'The Trainer', potion: 'Potion', bolt: 'Lightning', blade: 'Sharp Blade', stone: 'Stone Shield', meteor: 'Meteor', frost: 'Frost', feather: 'Phoenix Feather' },
    fr: { mercante: 'Marchand', guardiano: 'Le Gardien', guaritrice: 'La Guérisseuse', condottiero: 'Le Chef de guerre', addestratore: 'Le Dresseur', potion: 'Potion', bolt: 'Foudre', blade: 'Lame affûtée', stone: 'Bouclier de pierre', meteor: 'Météore', frost: 'Gel', feather: 'Plume de phénix' }
  };
  var PW = {
    it: { ciro: function (n) { return 'Quando inizia lo scontro, fa ' + n + (n === 1 ? ' danno' : ' danni') + ' a un nemico a caso. Se hai un altro Fantasma, 1 danno in più.'; },
      massimo: 'Quando inizia lo scontro, dà +{n} vita a un’altra tua creatura, la prima a sinistra.',
      ugo: 'Quando muore, un’altra tua creatura riceve +{n} attacco e +{n} vita. Se c’è un Fantasma va a lui, con 1 in più di entrambi.',
      ugo4: 'Quando muore, tutte le tue creature ricevono +3 attacco e +3 vita. I Fantasmi ne ricevono 4.',
      franco: function (n) { return 'Quando scende in campo o sale di livello, le tue altre creature ricevono +' + n + ' vita. Una volta per turno.'; },
      pierpaolo: 'Quando scende in campo o sale di livello, dà +{n} attacco a un’altra tua creatura. Sceglie prima una della categoria Mostri. Una volta per turno.',
      tony: 'Alla fine del turno guadagna +{n} attacco per sempre, fino a 3 volte per livello.',
      maura: function (n) { return 'Veleno: ogni suo colpo fa ' + n + (n === 1 ? ' danno' : ' danni') + ' in più, anche attraverso lo scudo. Se hai altri 2 Insetti, 1 danno in più.'; },
      andreina: function (n) { return 'Quando inizia lo scontro, blocca il nemico più forte, che salta ' + (n === 1 ? 'il suo primo attacco' : 'i suoi primi ' + n + ' attacchi') + ' e intanto non contrattacca. I tuoi Insetti gli fanno 1 danno in più.'; },
      rina: 'Carica: il suo primo attacco fa +{n} danni. Il primo attacco degli altri Insetti fa +1.',
      mauro: 'Quando inizia lo scontro, lui e le altre creature della Notte guadagnano +{n} attacco.',
      palmiro: 'Morso: quando ferisce un nemico recupera {n} vita. Le altre creature della Notte ne recuperano 1.',
      daniele: 'Furia: ogni volta che viene ferito guadagna +{n} attacco, e le altre creature della Notte +1.',
      gennaro: 'Alba: a ogni giro dello scontro guadagna +{n} attacco.',
      peppe: 'Protettore: i nemici devono colpire prima lui. Quando muore recuperi {n} vita.',
      adalberto: 'Sguardo: colpisce il nemico con meno vita, con +{n} danni.',
      nicoletta: 'Rinascita: la prima volta che cade in uno scontro, torna con {n} vita.',
      colore: function (n) { return 'Zampata: quando attacca, fa ' + n + (n === 1 ? ' danno' : ' danni') + ' anche a un nemico accanto al bersaglio.'; },
      tunzio: function (n) { return 'Spine: chi lo colpisce subisce ' + n + (n === 1 ? ' danno.' : ' danni.'); },
      aspasio: 'M’ama, non m’ama: un attacco fa +{n} danni, il successivo cura {n} vita alla Pianta più ferita.',
      emiliano: 'Cortocircuito: un colpo sì e uno no scarica un fulmine da {n} su un nemico a caso, ignorando lo scudo.',
      santino: 'Firewall: il primo danno che ogni tua creatura subisce nello scontro è ridotto di {n}.',
      sandra: 'Bersaglio agganciato: quando inizia lo scontro marca il nemico con più vita, che subisce +{n} danni da ogni colpo.',
      mariute: 'Fumo passivo: chi scambia colpi con lui perde {n} attacco per lo scontro (mai sotto 1).',
      spinosa: function (n) { return 'Scoppio di spine: quando cade spara ' + n + (n === 1 ? ' spina' : ' spine') + ' da 1 danno su nemici a caso.'; },
      burletta: 'Colpo alle spalle: il suo primo attacco colpisce per primo, con +{n} di danno. Chi cade così non contrattacca.',
      zizabel: 'Spaccascudi: quando attacca, prima toglie {n} scudo al bersaglio.',
      lahiri: 'Arcanista: finché è in campo, le tue magie valgono +{n}.',
      mercante: 'Ti vende creature e magie.',
      guardiano: 'Ogni volta che vieni colpito perdi 1 punto vita in meno (ma almeno 1).',
      guaritrice: 'Una volta per turno puoi pagare 1 moneta per recuperare 6 punti vita.',
      condottiero: 'Dal turno 7, una volta per turno puoi pagare 4 monete per dare a una tua creatura +1 attacco e +1 vita, per sempre.',
      addestratore: 'Per te far salire di livello una creatura costa 1 moneta invece di 2.',
      potion: 'Recuperi {n} punti vita. Se hai un Fantasma in campo, ne recuperi 2 in più.',
      bolt: 'Fa {n} danni a una creatura avversaria. Se hai una creatura della Notte, 2 danni in più.',
      blade: 'Una tua creatura ha +{n} attacco per questo scontro. Se è della categoria Mostri, +1 in più.',
      stone: 'Una tua creatura ha +{n} scudo per questo scontro. Se è un Insetto, +1 in più.',
      meteor: 'Fa {n} danni a tutte le creature avversarie. Se hai una creatura della Luce, 1 danno in più.',
      frost: 'Una creatura avversaria ha −{n} attacco per questo scontro. Se hai una Pianta, 2 in meno ancora.',
      feather: 'Se la tua creatura cade in questo scontro, torna con {n} punti vita. Se è una Bestia, 2 in più.' },
    en: { ciro: function (n) { return 'Start of combat: ' + n + ' damage to a random enemy. With another Ghost: 1 more.'; }, massimo: 'Start of combat: +{n} health to one ally, the leftmost.', ugo: 'When it dies: +{n} attack and +{n} health to a Ghost (1 more) or an ally.', ugo4: 'When it dies: +3 attack and +3 health to allies, 4 to Ghosts.', franco: function (n) { return 'When played or leveled up: other allies get +' + n + ' health. Once per turn.'; }, pierpaolo: 'When played or leveled up: +{n} attack to a Monster or an ally. Once per turn.', tony: 'End of turn: +{n} attack for good, up to 3 times per level.', maura: 'Poison: {n} extra damage per hit, ignores shield. With 2 other Insects: 1 more.', andreina: function (n) { return 'Traps the strongest enemy (' + (n === 1 ? '1 attack lost' : n + ' attacks lost') + ', no counterattack meanwhile). Insects deal it +1.'; }, rina: 'Charge: first attack +{n} damage. Other Insects: +1.', mauro: 'Start of combat: it and all Night creatures get +{n} attack.', palmiro: 'Bite: recovers {n} health when it wounds. Other Night creatures 1.', daniele: 'Rage: when wounded, gets +{n} attack and other Night creatures +1.',
gennaro: 'Dawn: every round of the fight it gets +{n} attack.', peppe: 'Protector: enemies must hit it first. When it dies you recover {n} health.', adalberto: 'Gaze: hits the enemy with the least health, with +{n} damage.',
      nicoletta: 'Rebirth: the first time it dies in a fight, it returns with {n} health.', colore: 'Swipe: when it attacks, {n} damage also to an enemy beside the target.', tunzio: 'Spikes: whoever hits it takes {n} damage.',
      aspasio: 'Loves me, loves me not: one attack deals +{n} damage, the next heals the most wounded Plant by {n}.',
      emiliano: 'Short circuit: every other hit it fires a {n} damage bolt at a random enemy, ignoring shield.',
      santino: 'Firewall: the first damage each of your creatures takes in the fight is reduced by {n}.',
      sandra: 'Target locked: when the fight starts it marks the enemy with the most health, which takes +{n} damage from every hit.',
      mariute: 'Passive smoke: whoever trades blows with him loses {n} attack for the fight (never below 1).',
      spinosa: function (n) { return 'Thorn burst: when it falls it shoots ' + n + (n === 1 ? ' thorn' : ' thorns') + ' of 1 damage at random enemies.'; },
      burletta: 'Backstab: its first attack strikes first, with +{n} damage. A target it kills does not hit back.',
      zizabel: 'Shield breaker: when it attacks, first removes {n} shield from the target.',
      lahiri: 'Arcanist: while on the battlefield, your spells are worth +{n}.',
      mercante: 'Sells you creatures and spells.', guardiano: 'You take 1 less damage every time damage gets through (minimum 1).', guaritrice: 'Once per turn, pay 1 coin to recover 6 health.', condottiero: 'From turn 7, once per turn, pay 4 coins: a creature gets +1 attack and +1 health for good.', addestratore: 'Evolving a creature costs 1 coin instead of 2.',
      potion: 'Recover {n} health. With a Ghost on the battlefield: 2 more.', bolt: '{n} damage to an enemy creature. With a Night creature: 2 more.', blade: '+{n} attack for one fight. On a Monster: 1 more.', stone: '+{n} shield for one fight. On an Insect: 1 more.',
      meteor: '{n} damage to every enemy creature. With a Light creature: 1 more.',
      frost: 'An enemy creature gets −{n} attack for one fight. With a Plant: 2 more.',
      feather: 'If your creature falls in this fight, it returns with {n} health. On a Beast: 2 more.' },
    fr: { ciro: function (n) { return 'Début du combat : ' + n + (n === 1 ? ' dégât' : ' dégâts') + ' à un ennemi au hasard. Avec un autre Fantôme : 1 de plus.'; }, massimo: 'Début du combat : +{n} PV à un allié, le plus à gauche.', ugo: 'À sa mort : +{n} attaque et +{n} PV à un Fantôme (1 de plus) ou à un allié.', ugo4: 'À sa mort : +3 attaque et +3 PV aux alliés, 4 aux Fantômes.', franco: function (n) { return 'Posé ou en montant : +' + n + ' PV aux autres alliés. Une fois par tour.'; }, pierpaolo: 'Posé ou en montant : +{n} attaque à un Monstre ou à un allié. Une fois par tour.', tony: 'Fin du tour : +{n} attaque pour toujours, 3 fois par niveau au plus.', maura: 'Poison : {n} dégâts de plus par coup, ignore le bouclier. Avec 2 autres Insectes : 1 de plus.', andreina: function (n) { return 'Piège l\'ennemi le plus fort (' + (n === 1 ? '1 attaque perdue' : n + ' attaques perdues') + ', sans riposte pendant ce temps). Les Insectes lui font +1.'; }, rina: 'Charge : première attaque +{n} dégâts. Autres Insectes : +1.', mauro: 'Début du combat : lui et les créatures de la Nuit gagnent +{n} attaque.', palmiro: 'Morsure : récupère {n} PV quand il blesse. Les autres créatures de la Nuit 1.', daniele: 'Rage : blessé, gagne +{n} attaque et les autres créatures de la Nuit +1.',
gennaro: 'Aube : à chaque tour du combat, +{n} attaque.', peppe: 'Protecteur : les ennemis doivent d’abord le frapper. À sa mort, tu récupères {n} PV.', adalberto: 'Regard : frappe l’ennemi qui a le moins de PV, avec +{n} dégâts.',
      nicoletta: 'Renaissance : la première fois qu’elle tombe dans un combat, elle revient avec {n} PV.', colore: 'Coup de patte : quand il attaque, {n} dégâts aussi à un ennemi à côté de la cible.', tunzio: function (n) { return 'Épines : qui le frappe subit ' + n + (n === 1 ? ' dégât.' : ' dégâts.'); },
      aspasio: 'Il m’aime, un peu : une attaque fait +{n} dégâts, la suivante soigne de {n} PV la Plante la plus blessée.',
      emiliano: 'Court-circuit : un coup sur deux, il lance un éclair de {n} sur un ennemi au hasard, sans tenir compte du bouclier.',
      santino: 'Firewall : le premier dégât que chacune de tes créatures subit dans le combat est réduit de {n}.',
      sandra: 'Cible verrouillée : au début du combat elle marque l’ennemi qui a le plus de PV, qui subit +{n} dégâts à chaque coup.',
      mariute: 'Fumée passive : qui échange des coups avec lui perd {n} en attaque pour le combat (jamais sous 1).',
      spinosa: function (n) { return 'Gerbe d’épines : en tombant elle lance ' + n + (n === 1 ? ' épine' : ' épines') + ' de 1 dégât sur des ennemis au hasard.'; },
      burletta: 'Coup dans le dos : sa première attaque frappe en premier, avec +{n} dégâts. Une cible abattue ne riposte pas.',
      zizabel: 'Brise-bouclier : quand il attaque, il retire d’abord {n} de bouclier à la cible.',
      lahiri: 'Arcaniste : tant qu’elle est en jeu, tes sorts valent +{n}.',
      mercante: 'Il te vend des créatures et des sorts.', guardiano: 'Tu subis 1 dégât de moins chaque fois que des dégâts passent (minimum 1).', guaritrice: 'Une fois par tour, paie 1 pièce et récupère 6 PV.', condottiero: 'Dès le tour 7, une fois par tour, paie 4 pièces : une créature gagne +1 en attaque et +1 PV pour toujours.', addestratore: 'Faire évoluer une créature coûte 1 pièce au lieu de 2.',
      potion: 'Récupère {n} PV. Avec un Fantôme sur le champ de bataille : 2 de plus.', bolt: '{n} dégâts à une créature adverse. Avec une créature de la Nuit : 2 de plus.', blade: '+{n} attaque pour un combat. Sur un Monstre : 1 de plus.', stone: '+{n} bouclier pour un combat. Sur un Insecte : 1 de plus.',
      meteor: '{n} dégâts à toutes les créatures adverses. Avec une créature de la Lumière : 1 de plus.',
      frost: 'Une créature adverse a −{n} attaque pour un combat. Avec une Plante : 2 de plus.',
      feather: 'Si ta créature tombe pendant ce combat, elle revient avec {n} PV. Sur une Bête : 2 de plus.' }
  };
  var GP = {
    it: { burletta: 'In più, non si può colpire finché non attacca.', zizabel: 'In più, lo scudo che toglie passa a lui.', lahiri: 'In più, la prima magia della partita usata con lei in campo resta in mano.', nicoletta: 'In più, quando rinasce fa 2 danni a tutti i nemici.', colore: 'In più, colpisce entrambi i nemici accanto.', tunzio: 'In più, le sue spine ignorano lo scudo.', gennaro: 'In più, quando inizia lo scontro fa 2 danni a tutti i nemici.', peppe: 'In più, quando muore le altre tue creature recuperano tutta la vita.', adalberto: 'In più, il danno avanzato passa doppio al giocatore.', mauro: 'In più, le tue creature della Notte colpiscono senza contare lo scudo nemico.', palmiro: 'In più, quando uccide un nemico recupera tutta la vita.', daniele: 'In più, il primo colpo che lo ucciderebbe lo lascia con 1 vita.', andreina: 'In più, i tuoi Insetti fanno al nemico bloccato 2 danni in più invece di 1.', rina: 'In più, un singolo colpo non può toglierle più di 4 vita.', maura: 'In più, il veleno colpisce anche i due nemici vicini.', ciro: 'In più, il primo colpo che riceve in ogni scontro non gli fa niente.', massimo: 'In più, se è ancora vivo a fine scontro recuperi 3 punti vita.', ugo: 'In più, la prima volta che muore in uno scontro torna con 1 vita.', franco: 'In più, a ogni scontro le altre tue creature hanno +1 scudo.', pierpaolo: 'In più, quando inizia lo scontro il nemico più forte perde 3 attacco.', tony: 'In più, quando uccide un nemico attacca subito di nuovo (una volta per scontro).', aspasio: 'In più, ogni attacco fa sia danni in più sia cura.', mariute: 'In più, il fumo prende anche i due nemici vicini.', spinosa: 'In più, ogni spina fa 2 danni.', emiliano: 'In più, il fulmine colpisce due nemici.', santino: 'In più, quel primo danno è annullato del tutto.', sandra: 'In più, quando il bersaglio cade ne aggancia un altro.' },
    en: { burletta: 'It cannot be hit until it attacks.', zizabel: 'The shield it removes becomes its own.', lahiri: 'The first spell you use in a game with her on the field stays in your hand.', nicoletta: 'On rebirth, 2 damage to all enemies.', colore: 'It hits both enemies beside the target.', tunzio: 'Its spikes ignore shield.', gennaro: 'Start of combat: 2 damage to all enemies.', peppe: 'When it dies, your other creatures recover all their health.', adalberto: 'Leftover damage to the player is doubled.', mauro: 'Night creatures ignore enemy shield.', palmiro: 'On a kill it recovers all its health.', daniele: 'The first deadly hit leaves it with 1 health.', andreina: 'Insects deal the trapped enemy +2 instead of +1.', rina: 'Armour: one hit never takes more than 4 health.', maura: 'The poison also hits the two creatures beside it.', ciro: 'The first hit of every fight does no damage.', massimo: 'If alive when the fight ends, you recover 3 health.', ugo: 'The first time it dies in a fight, it returns with 1 health.', franco: 'Each fight, other allies have +1 shield.', pierpaolo: 'Start of combat: the enemy with the most attack loses 3.', tony: 'On a kill it attacks again (once per fight).', aspasio: 'Every attack both deals extra damage and heals.', mariute: 'The smoke also hits the two enemies beside.', spinosa: 'Each thorn deals 2 damage.', emiliano: 'The bolt hits two enemies.', santino: 'That first damage is cancelled completely.', sandra: 'When the target falls, it locks onto another.' },
    fr: { burletta: 'On ne peut pas le toucher avant qu’il attaque.', zizabel: 'Le bouclier qu’il retire devient le sien.', lahiri: 'Le premier sort de la partie joué avec elle en jeu reste en main.', nicoletta: 'En renaissant, 2 dégâts à tous les ennemis.', colore: 'Il frappe les deux ennemis à côté.', tunzio: 'Ses épines ignorent le bouclier.', gennaro: 'Début du combat : 2 dégâts à tous les ennemis.', peppe: 'À sa mort, tes autres créatures récupèrent tous leurs PV.', adalberto: 'Les dégâts en trop sur le joueur sont doublés.', mauro: 'Les créatures de la Nuit ignorent le bouclier ennemi.', palmiro: 'S\'il tue, il récupère tous ses PV.', daniele: 'Le premier coup mortel le laisse avec 1 PV.', andreina: 'Les Insectes font +2 à l’ennemi piégé au lieu de +1.', rina: 'Carapace : un coup ne lui enlève jamais plus de 4 PV.', maura: 'Le poison touche aussi les deux créatures à côté.', ciro: 'Le premier coup de chaque combat ne lui fait rien.', massimo: 'S\'il survit au combat, tu récupères 3 PV.', ugo: 'La première fois qu\'il meurt dans un combat, il revient avec 1 PV.', franco: 'À chaque combat, les autres alliés ont +1 en bouclier.', pierpaolo: 'Début du combat : l\'ennemi avec le plus d\'attaque en perd 3.', tony: 'S\'il tue, il attaque encore (une fois par combat).', aspasio: 'Chaque attaque fait des dégâts en plus et soigne.', mariute: 'La fumée touche aussi les deux ennemis à côté.', spinosa: 'Chaque épine fait 2 dégâts.', emiliano: 'L’éclair touche deux ennemis.', santino: 'Ce premier dégât est entièrement annulé.', sandra: 'Quand la cible tombe, elle en verrouille une autre.' }
  };
  var MENU = {"it": {"title": "Impostazioni", "full": "Schermo intero", "unfull": "Esci da schermo intero", "addHome": "Per giocare senza barre: Condividi, poi Aggiungi a Home.", "again": "Ricomincia la partita", "restart": "Cambia personaggio", "quit": "Esci dal gioco", "how": "Le regole"}, "en": {"title": "Settings", "full": "Full screen", "unfull": "Exit full screen", "addHome": "To play without bars: Share, then Add to Home Screen.", "again": "Restart game", "restart": "Change character", "quit": "Quit game", "how": "The rules"}, "fr": {"title": "Réglages", "full": "Plein écran", "unfull": "Quitter le plein écran", "addHome": "Pour jouer sans barres : Partager, puis Sur l'écran d'accueil.", "again": "Recommencer la partie", "restart": "Changer de personnage", "quit": "Quitter le jeu", "how": "Les règles"}};
  var LV = {
    it: { title: 'Difficoltà', facile: 'Facile', medio: 'Medio', difficile: 'Difficile', leggenda: 'Leggenda', bonus: { medio: 'Il computer ha 1 moneta in più a ogni turno.', difficile: 'Il computer ha 1 moneta in più a ogni turno.', leggenda: 'Il computer ha 2 monete in più a ogni turno.' }, next: 'La nuova difficoltà vale dalla prossima partita.' },
    en: { title: 'Difficulty', facile: 'Easy', medio: 'Medium', difficile: 'Hard', leggenda: 'Legend', bonus: { medio: 'The computer gets 1 extra coin every turn.', difficile: 'The computer gets 1 extra coin every turn.', leggenda: 'The computer gets 2 extra coins every turn.' }, next: 'The new difficulty applies from the next game.' },
    fr: { title: 'Difficulté', facile: 'Facile', medio: 'Moyen', difficile: 'Difficile', leggenda: 'Légende', bonus: { medio: 'L\'ordi a 1 pièce de plus à chaque tour.', difficile: 'L\'ordi a 1 pièce de plus à chaque tour.', leggenda: 'L\'ordi a 2 pièces de plus à chaque tour.' }, next: 'La nouvelle difficulté vaut à partir de la prochaine partie.' }
  };
  function levelButtons() {
    return '<div class="lvs">' + E.LEVELS.map(function (l) { return '<button data-level="' + l + '"' + (l === LEVEL ? ' class="on"' : '') + '>' + LV[LANG][l] + '</button>'; }).join('') + '</div>' +
      (E.EXTRA[LEVEL] ? '<small>' + LV[LANG].bonus[LEVEL] + '</small>' : '');
  }
  function setLevel(l) {
    LEVEL = l;
    try { localStorage.setItem(LEVEL_KEY, l); } catch (e) {}
  }
  function fill(s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k]; }); }
  function T(k, v) { return fill(TX[LANG][k], v || {}); }
  function nameOf(id) { var d = D[id]; return d.kind === 'mon' ? d.name : NM[LANG][d.chr]; }
  function power(d) {
    var key = d.kind === 'mon' ? d.power.key : d.chr, n = d.kind === 'mon' ? d.power.n : d.value;
    var p = PW[LANG][key], txt = typeof p === 'function' ? p(n) : fill(p, { n: n });
    return d.gold ? txt + ' ' + GP[LANG][d.chr] : txt;
  }
  function coins(n) { return n === 1 ? T('coin1') : T('coinN', { n: n }); }

  // ---------- carta ----------
  // Mariute: l'attacco resta com'era finché sul fumo non compare il segno con quello perso
  var veil = {};
  function cardHTML(u, o) {
    o = o || {};
    var d = D[u.id], k = d.kind !== 'mon' ? 'w' : d.fam === 'fantasma' ? 'g' : d.fam === 'insetto' ? 'i' : d.fam === 'notte' ? 'n' : d.fam === 'luce' ? 'l' : d.fam === 'bestia' ? 'r' : d.fam === 'pianta' ? 'v' : d.fam === 'viandante' ? 'b' : d.fam === 'robot' ? 'p' : 'm', cls = ['card', d.kind, d.fam];
    if (o.sel) cls.push('sel');
    if (o.aim) cls.push('dt');
    if (o.dim) cls.push('dim');
    if (d.kind === 'mon' && u.hp <= 0) cls.push(u.gone ? 'gone' : 'dead');
    if (d.gold) cls.push('gold');
    if (u.web) cls.push('webbed');
    if (u.mark) cls.push('marked');
    if (o.locked) cls.push('locked');
    if (o.bare) cls.push('bare');
    var attrs = o.z ? ' data-z="' + o.z + '" data-i="' + o.i + '"' : '';
    if (u.uid) attrs += ' data-uid="' + u.uid + '"';
    if (o.cw) attrs += ' style="--cw:' + o.cw + 'px"';
    if (o.team) attrs += ' data-team="' + o.team + '"';
    var foot = '', ref = o.ref || d;
    if (d.kind === 'mon') {
      var atk = Math.max(0, u.atk + (u.bAtk || 0) + (o.sync || 0) - (u.bIce || 0)) + (veil[u.uid] || 0), arm = (u.armor || 0) + (u.bArm || 0) + (o.aura || 0);
      foot = '<span class="st a' + (atk > ref.atk ? ' buf' : atk < ref.atk || u.bIce ? ' hurt' : '') + '">' + atk + '</span>' +
        '<span class="st r' + (arm > ref.armor ? ' buf' : arm < ref.armor ? ' hurt' : '') + '">' + arm + '</span>' +
        '<span class="st h' + (u.hp < u.max ? ' hurt' : u.hp > ref.hp ? ' buf' : '') + '">' + Math.max(u.hp, 0) + '</span>';
    } else if (d.kind === 'spell') {
      var big = { potion: '+' + d.value + ' HP', bolt: '\u2212' + d.value + ' HP', blade: '+' + d.value + ' ATK', stone: '+' + d.value + ' DEF', meteor: '\u2212' + d.value + ' HP', frost: '\u2212' + d.value + ' ATK', feather: d.value + ' HP' }[d.chr];
      // con un bonus in campo la carta mostra il valore vero, in verde
      var up = o.val > d.value;
      if (up) big = big.replace(d.value, o.val);
      foot = '<span class="foot' + (up || o.up ? ' up' : '') + '">' + (o.foot || (o.small || up ? big : T('magic') + ' \u00b7 ' + coins(d.cost))) + '</span>';
    } else {
      var ch = E.CHARS[d.chr], c = ch && ch.cost;
      foot = ch && !o.bare ? '<span class="foot">' + (c ? T('perTurn', { n: coins(c) }) : T('always')) + '</span>' : '';
    }
    // mentre scegli il bersaglio: quanto riceve chi ha il bonus
    if (o.gets) foot += '<b class="gets">' + o.gets + '</b>';
    var cost = o.cost ? '<span class="cost' + (o.costCls ? ' ' + o.costCls : '') + '">' + o.cost + '</span>' : '';
    var evo = o.evo ? '<span class="evo' + (d.tier === E.MAX_LEVEL ? ' gd' : '') + '">\u25B2</span>' : '';
    var art = '<div class="art"><img src="img/' + d.art + '.webp" alt="' + esc(nameOf(u.id)) + '" draggable="false"></div>';
    // modalità Mazzo: template proprio, con il costo in mana nei cerchi
    var frame = (o.small ? 'small_' : 'frame_') + (o.small && o.bare ? 'c' : d.gold ? 'y' : k), pips = '';
    if (o.pips) {
      cls.push('tp');
      frame = 'deck_' + (d.gold ? 'y' : k) + (o.small ? '_sm' : '');
      for (var i = 0; i < o.pips; i++) pips += '<i><b' + (i < o.need ? '' : ' class="any"') + '>M</b></i>';
      pips = '<div class="pips">' + pips + '</div>';
    }
    var plate = d.kind === 'char' ? '' : '<div class="plv">' + (d.gold ? '\u2605' : d.tier) + '</div>';
    if (o.small) {
      return '<div class="' + cls.join(' ') + ' sm"' + attrs + '><img class="tpl" src="img/' + frame + '.webp" alt="" draggable="false">' +
        art + pips + plate + cost + evo + foot + '</div>';
    }
    return '<div class="' + cls.join(' ') + '"' + attrs + '><img class="tpl" src="img/' + frame + '.webp" alt="" draggable="false">' +
      art + pips + cost + evo + '<div class="nm"><span>' + esc(nameOf(u.id)) + '</span></div>' +
      '<div class="lv">' + (d.kind === 'char' ? T('character') : d.gold ? T('goldCard') : T('level') + ' ' + d.tier) + '</div>' +
      '<div class="ds"><p>' + esc(o.desc || power(d)) + '</p></div>' + foot + '</div>';
  }
  function fresh(id) { var d = D[id], u = { id: id }; if (d.kind === 'mon') { u.atk = d.atk; u.hp = d.hp; u.max = d.hp; u.armor = d.armor; } return u; }

  // ---------- collezione (resta salvata su questo dispositivo) ----------
  var COLL = [];
  try { COLL = JSON.parse(localStorage.getItem('bazar-creature-gold') || '[]') || []; } catch (e) {}
  function unlock(chr) {
    if (COLL.indexOf(chr) >= 0) return;
    COLL.push(chr);
    try { localStorage.setItem('bazar-creature-gold', JSON.stringify(COLL)); } catch (e) {}
  }
  function goldId(i) { return D[E.MONSTERS[i]].chr + '_' + E.GOLD_LEVEL; }
  var colFam = 'fantasma'; // la categoria aperta nella collezione oro
  function renderCollection() {
    var box = $('col');
    box.classList.toggle('show', !!G.col);
    if (!G.col) { box.innerHTML = ''; return; }
    // tre carte grandi: quanto lo permettono l'altezza e la larghezza dello schermo
    var cw = Math.floor(Math.max(70, Math.min((innerHeight - 170) / 1.12, (innerWidth - 90) / 3.3, 240)));
    var tabs = CATS.filter(function (c) { return c[0] !== 'spell'; }).map(function (c) {
      return '<button class="ctab" data-fam="' + c[0] + '" aria-pressed="' + (c[0] === colFam) + '" aria-label="' + T(c[1]) + '" style="--g:' + CAT_GLOW[c[0]] + '">' + catLogo(c[0]) + '</button>';
    }).join('');
    var cards = family(colFam).map(function (m) {
      var i = E.MONSTERS.indexOf(m), id = goldId(i), has = COLL.indexOf(D[id].chr) >= 0;
      return '<figure>' + cardHTML(fresh(id), { small: true, z: 'col', i: i, cw: cw, locked: !has }) + '<figcaption>' + esc(D[id].name) + '</figcaption></figure>';
    }).join('');
    box.innerHTML = '<div class="bhead"><button id="colBack">' + T('bookBack') + '</button><h2>' + T('coll') + '</h2><span>' + COLL.length + ' / ' + E.MONSTERS.length + '</span></div>' +
      '<div class="ctabs">' + tabs + '</div><div class="trio">' + cards + '</div>';
  }

  // ---------- carte: una per categoria, poi tutte ----------
  var CATS = [['fantasma', 'ghosts'], ['mostro', 'monsters'], ['insetto', 'insects'], ['notte', 'nights'], ['luce', 'lights'], ['bestia', 'beasts'], ['pianta', 'plants'], ['viandante', 'wanderers'], ['robot', 'robots'], ['spell', 'spells']];
  function family(f) { return f === 'spell' ? ['potion_1', 'bolt_1', 'blade_1', 'stone_1', 'meteor_1', 'frost_1', 'feather_1'] : E.MONSTERS.filter(function (m) { return D[m].fam === f; }); }
  // tutte le carte di una categoria: una riga per creatura, dal livello 1 in su
  function bookCards(f) {
    var out = [];
    family(f).forEach(function (m) { for (var n = 1; n <= E.MAX_LEVEL; n++) out.push(D[m].chr + '_' + n); });
    return out;
  }
  function renderBook() {
    var box = $('book'), f = G.book;
    box.classList.toggle('show', !!f);
    if (!f) { box.innerHTML = ''; box.removeAttribute('data-page'); return; }
    var top = box.getAttribute('data-page') === f ? box.scrollTop : 0, name = 'cards', body;
    if (f === 'badges') { box.innerHTML = badgesHTML(); box.setAttribute('data-page', f); box.scrollTop = top; return; }
    if (f === 'home') {
      var cw = Math.floor(Math.max(70, Math.min((innerWidth - 100) / 8.4, (innerHeight - 150) / 1.5, 230)));
      // due righe: cinque categorie sopra, le altre sotto
      body = '<div class="cats">' + CATS.map(function (c, i) {
        var list = family(c[0]);
        return '<figure data-cat="' + c[0] + '">' + catLogo(c[0], cw) + '<figcaption>' + T(c[1]) + '<small>' + T(c[0] === 'spell' ? 'nSpells' : 'nCreatures', { n: list.length }) + '</small></figcaption></figure>' + (i === 4 ? '<i class="brk"></i>' : '');
      }).join('') + '</div>';
    } else {
      name = CATS.filter(function (c) { return c[0] === f; })[0][1];
      var w = Math.floor(Math.max(70, Math.min((Math.min(innerWidth, 1000) - 70) / 4.3, 220)));
      body = '<div class="grid" style="grid-template-columns:repeat(4,' + w + 'px)">' + bookCards(f).map(function (id, i) { return '<figure>' + cardHTML(fresh(id), { small: true, cw: w, z: 'book', i: i }) + '<figcaption>' + esc(nameOf(id)) + '</figcaption></figure>'; }).join('') + '</div>';
    }
    box.innerHTML = '<div class="bhead"><button id="bookBack">' + T('bookBack') + '</button><h2>' + T(name) + '</h2>' + (f === 'home' ? '<button id="goldBtn">' + T('coll') + '</button>' : '') + '</div>' + body;
    box.setAttribute('data-page', f);
    box.scrollTop = top;
  }

  // ---------- partita contro la CPU lasciata a meta' (su questo dispositivo) ----------
  var SAVE_KEY = 'bazar-creature-save';
  function savedGame() {
    try {
      var s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      return s && s.me && s.ai && s.turn > 0 ? s : null;
    } catch (e) { return null; }
  }
  function dropSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  // uno scontro gia' iniziato si riprende dal suo risultato, cosi' non si rifa'
  function saveGame() {
    var fought = G.phase === 'battle' || G.phase === 'result';
    var s = { me: G.me, ai: G.ai, turn: G.turn, level: G.level, phase: fought ? 'result' : G.phase };
    if (fought) s.res = G.res;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }
  function resumeGame() {
    var s = savedGame(); if (!s) return;
    dropSave();
    var top = 0;
    JSON.stringify(s, function (k, v) { if (k === 'uid' && v > top) top = v; return v; });
    E.reserveUid(top);
    newGame();
    [s.me, s.ai].forEach(function (x) {
      var over = x.board.splice(E.MAX_BOARD).concat(x.hand.splice(E.MAX_HAND));
      over.forEach(function (u) { if (x.hand.length < E.MAX_HAND) x.hand.push(u); else x.gold += E.SELL_GAIN; });
    });
    G.me = s.me; G.ai = s.ai; G.turn = s.turn; G.level = s.level; G.phase = s.phase;
    if (s.phase === 'result') { G.res = s.res; G.frames = s.res.frames; G.fi = G.frames.length - 1; }
    var over = s.phase === 'result' && (G.me.hp <= 0 || G.ai.hp <= 0);
    if (over) G.done = true;
    render();
    if (over) later(showEnd, 600);
  }
  function startCpu() {
    function fresh_() { chooseMode(function (mode) { dropSave(); cpuGame(mode); }, true); }
    if (!savedGame()) { fresh_(); return; }
    overlay(function () {
      return { title: T('savedTitle'), text: T('savedText', { n: savedGame() ? savedGame().turn : 0 }), buttons: [
        [T('resume'), function () { overlay(null); resumeGame(); }], [T('newOne'), fresh_], [O('cancel'), function () { overlay(null); }]] };
    });
  }
  function toMain() { menuOpen = false; renderMenu(); newGame(); }

  // ---------- badge (restano salvati su questo dispositivo) ----------
  var BADGE_KEY = 'bazar-creature-badges', LEVELS = [1, 10, 50], ROWS = [1, 2, 3];
  var BADGES = [{ k: 'cpu', name: 'bCpu', need: LEVELS, stat: 'cpu' }, { k: 'online', name: 'bOnline', need: LEVELS, stat: 'online' }, { k: 'streak', name: 'bStreak', need: [3, 5, 10], stat: 'best' }];
  var STATS = { cpu: 0, online: 0, streak: 0, best: 0, open: false };
  try { var kept = JSON.parse(localStorage.getItem(BADGE_KEY) || '{}'); Object.keys(STATS).forEach(function (k) { if (typeof kept[k] === typeof STATS[k]) STATS[k] = kept[k]; }); } catch (e) {}
  function saveStats() { try { localStorage.setItem(BADGE_KEY, JSON.stringify(STATS)); } catch (e) {} }
  function has(b, i) { return STATS[b.stat] >= b.need[i]; }
  function earnedCount() { var n = 0; BADGES.forEach(function (b) { ROWS.forEach(function (t, i) { if (has(b, i)) n++; }); }); return n; }
  function needText(b, i) { var n = b.need[i]; return b.k === 'streak' ? T('inRow', { n: n }) : n === 1 ? T('win1') : T('winN', { n: n }); }
  // una sfida a caso e' cominciata: se non finisce (app chiusa, abbandono) la serie si azzera
  function streakStart() { if (STATS.open) STATS.streak = 0; STATS.open = true; saveStats(); }
  function countResult(kind, won) {
    var before = [];
    BADGES.forEach(function (b) { ROWS.forEach(function (t, i) { before.push(has(b, i)); }); });
    if (kind === 'cpu') { if (won) STATS.cpu++; }
    else {
      STATS.open = false;
      STATS.streak = won ? STATS.streak + 1 : 0;
      if (won) { STATS.online++; STATS.best = Math.max(STATS.best, STATS.streak); }
    }
    saveStats();
    var j = 0;
    BADGES.forEach(function (b) { ROWS.forEach(function (t, i) { if (!before[j++] && has(b, i)) medals.push({ b: b, i: i }); }); });
    if (medals.length && !medal) setTimeout(nextMedal, 1200);
  }
  // moneta bianca che gira su se stessa, poi il badge
  var medals = [], medal = null;
  function nextMedal() {
    if (medal) return;
    var m = medals.shift(), box = $('medal');
    if (!m) { box.className = ''; box.innerHTML = ''; return; }
    box.innerHTML = '<div class="coin"></div>';
    box.className = 'show';
    medal = { m: m, shown: false, timer: setTimeout(medalReveal, matchMedia('(prefers-reduced-motion:reduce)').matches ? 100 : 1700) };
  }
  function medalReveal() {
    if (!medal) return;
    clearTimeout(medal.timer); medal.shown = true;
    var m = medal.m;
    $('medal').innerHTML = '<div class="got"><img src="img/badge_' + m.b.k + '_' + (m.i + 1) + '.webp" alt=""><b>' + T('newBadge') + '</b><span>' + T(m.b.name) + ' \u00b7 ' + needText(m.b, m.i) + '</span></div>';
    medal.timer = setTimeout(medalEnd, 4000);
  }
  function medalEnd() { if (!medal) return; clearTimeout(medal.timer); medal = null; nextMedal(); }
  $('medal').addEventListener('click', function () { if (!medal) return; if (!medal.shown) medalReveal(); else medalEnd(); });
  function badgesHTML() {
    return '<div class="bhead"><button id="bookBack">' + T('bookBack') + '</button><h2>' + T('badges') + '</h2><span>' + T('earned', { n: earnedCount(), m: 9 }) + '</span></div><div class="brows">' +
      BADGES.map(function (b) {
        return '<div class="brow"><h3>' + T(b.name) + '<small>' + T(b.k === 'streak' ? 'bBest' : 'bWins', { n: STATS[b.stat] }) + '</small></h3>' + ROWS.map(function (t, i) {
          return '<figure class="' + (has(b, i) ? 'on' : 'off') + '"><img src="img/badge_' + b.k + '_' + t + '.webp" alt=""><figcaption>' + needText(b, i) + '</figcaption></figure>';
        }).join('') + '</div>';
      }).join('') + '</div>';
  }

  // ---------- online ----------
  // tempi in secondi: scelta del personaggio, acquisti, magie, passaggio al turno dopo
  var SEC = { pick: 30, recruit: 60, prep: 20, result: 8 }, AWAY = 30, SEARCH_OFFER = 20, DECK_PICK = 30;
  var ROOM_KEY = 'bazar-creature-room';
  var ON = {
    it: { vsTitle: 'Gioca contro', cpu: 'CPU', online: 'Online', invite: 'Invita amico', cpuSub: 'Sfida il computer', onlineSub: 'Cerca un avversario', one: '1 giocatore online', many: '{n} giocatori online', inviteSub: 'Sfida un amico a duello', searching: 'Cerco un avversario…', nobody: 'Non c’è nessuno online in questo momento.', playCpu: 'Gioca contro la CPU', keep: 'Continua a cercare', cancel: 'Annulla', ready: 'Stanza pronta', sendHelp: 'Manda il link a un amico e aspetta qui.', send: 'Invia il link', copied: 'Link copiato.', joining: 'Entro nella stanza…', noRoom: 'Questa stanza non c’è più o è già piena.', netFail: 'Non riesco a collegarmi. Controlla la rete e riprova.', back: 'Indietro', waitFor: 'Aspetto {name}…', against: 'Contro {name}', opp: 'Avversario', left: '{name} ha lasciato la partita.', meLeft: 'Sei rimasto scollegato troppo a lungo.', goneIn: '{name} si è scollegato: {n}', meGone: 'Connessione persa: {n}', youStart: 'Attacchi per primo.', foeStart: 'Attacca per primo {name}.', uses: '{name} usa: {l}', wonT: 'Hai battuto {name} al turno {n}.', lostT: '{name} ti ha battuto al turno {n}.', draw: 'Pareggio', drawT: 'Siete caduti insieme al turno {n}.', menu: 'Torna al menu', leave: 'Abbandona la partita', change: 'Cambia avversario', invText: 'Sfidami al Bazar delle Creature' },
    en: { vsTitle: 'Play against', cpu: 'CPU', online: 'Online', invite: 'Invite a friend', cpuSub: 'Challenge the computer', onlineSub: 'Find an opponent', one: '1 player online', many: '{n} players online', inviteSub: 'Challenge a friend to a duel', searching: 'Looking for an opponent…', nobody: 'Nobody is online right now.', playCpu: 'Play against the CPU', keep: 'Keep looking', cancel: 'Cancel', ready: 'Room ready', sendHelp: 'Send the link to a friend and wait here.', send: 'Send the link', copied: 'Link copied.', joining: 'Joining the room…', noRoom: 'This room is gone or already full.', netFail: 'Cannot connect. Check your network and try again.', back: 'Back', waitFor: 'Waiting for {name}…', against: 'Against {name}', opp: 'Opponent', left: '{name} left the game.', meLeft: 'You were disconnected for too long.', goneIn: '{name} disconnected: {n}', meGone: 'Connection lost: {n}', youStart: 'You attack first.', foeStart: '{name} attacks first.', uses: '{name} uses: {l}', wonT: 'You beat {name} on turn {n}.', lostT: '{name} beat you on turn {n}.', draw: 'Draw', drawT: 'You both fell on turn {n}.', menu: 'Back to menu', leave: 'Leave the game', change: 'Change opponent', invText: 'Challenge me at the Bazaar of Creatures' },
    fr: { vsTitle: 'Jouer contre', cpu: 'CPU', online: 'En ligne', invite: 'Inviter un ami', cpuSub: 'Défie l’ordinateur', onlineSub: 'Trouve un adversaire', one: '1 joueur en ligne', many: '{n} joueurs en ligne', inviteSub: 'Défie un ami en duel', searching: 'Recherche d’un adversaire…', nobody: 'Personne n’est en ligne pour le moment.', playCpu: 'Jouer contre la CPU', keep: 'Continuer à chercher', cancel: 'Annuler', ready: 'Salle prête', sendHelp: 'Envoie le lien à un ami et attends ici.', send: 'Envoyer le lien', copied: 'Lien copié.', joining: 'Entrée dans la salle…', noRoom: 'Cette salle n’existe plus ou est déjà pleine.', netFail: 'Connexion impossible. Vérifie le réseau et réessaie.', back: 'Retour', waitFor: 'En attente de {name}…', against: 'Contre {name}', opp: 'Adversaire', left: '{name} a quitté la partie.', meLeft: 'Tu es resté déconnecté trop longtemps.', goneIn: '{name} est déconnecté : {n}', meGone: 'Connexion perdue : {n}', youStart: 'Tu attaques en premier.', foeStart: '{name} attaque en premier.', uses: '{name} utilise : {l}', wonT: 'Tu as battu {name} au tour {n}.', lostT: '{name} t’a battu au tour {n}.', draw: 'Égalité', drawT: 'Vous êtes tombés ensemble au tour {n}.', menu: 'Retour au menu', leave: 'Abandonner la partie', change: 'Changer d’adversaire', invText: 'Défie-moi au Bazar des Créatures' }
  };
  function O(k, v) { return fill(ON[LANG][k], v || {}); }
  var N = null; // la sfida in corso, null quando si gioca contro la CPU
  function foeName() { return N ? N.name : T('foe'); }
  var ONLINE_NOW = 0, S = window.BazarSocial;
  // sfide online: Classica (quattro categorie estratte) o Destino (una categoria estratta per tutti e due)
  var MODES = ['classic', 'destiny', 'deck'], FAMS = ['fantasma', 'mostro', 'insetto', 'notte', 'luce', 'bestia', 'pianta', 'viandante', 'robot'], ASK_SEC = 15;
  var MD = {
    it: { deck: 'Mazzo', deckSub: 'Con il mazzo che hai scelto', field: 'In questa partita', shuffle: 'Si estraggono le categorie', how: 'Come vuoi giocare?', classic: 'Classica', classicSub: '4 categorie a caso per partita', destiny: 'Destino', destinySub: 'Il gioco estrae la categoria per tutti e due', drawing: 'Il destino sceglie', ask: 'Ti sfidano!', yes: 'Accetta', no: 'Rifiuta', gone: 'L’avversario non c’è più.' },
    en: { deck: 'Deck', deckSub: 'With the deck you picked', field: 'In this match', shuffle: 'Drawing the categories', how: 'How do you want to play?', classic: 'Classic', classicSub: '4 random categories per match', destiny: 'Destiny', destinySub: 'The game draws one category for both', drawing: 'Destiny is choosing', ask: 'You are challenged!', yes: 'Accept', no: 'Decline', gone: 'Your opponent is gone.' },
    fr: { deck: 'Deck', deckSub: 'Avec le deck choisi', field: 'Dans cette partie', shuffle: 'Tirage des catégories', how: 'Comment veux-tu jouer ?', classic: 'Classique', classicSub: '4 catégories au hasard par partie', destiny: 'Destin', destinySub: 'Le jeu tire une catégorie pour les deux', drawing: 'Le destin choisit', ask: 'On te défie !', yes: 'Accepter', no: 'Refuser', gone: 'Ton adversaire n’est plus là.' }
  };
  function M(k, v) { return fill(MD[LANG][k], v || {}); }
  var MODE_PIC = { classic: 'mode_classic', destiny: 'destiny', deck: 'mode_deck' };
  function famName(f) { return T(CATS.filter(function (c) { return c[0] === f; })[0][1]); }
  // emblema di una categoria, con l'alone del colore della sua cornice (le magie: chiaro)
  var CAT_GLOW = { fantasma: '#3a9be8', mostro: '#2fd6c8', insetto: '#e8832f', notte: '#9a45e8', luce: '#f0d63a', bestia: '#e8393f', pianta: '#86d63a', viandante: '#d9336a', robot: '#ff4fd8', spell: '#dfe6ff' };
  var CAT_FILE = { fantasma: 'ghosts', mostro: 'monsters', insetto: 'insects', notte: 'night', luce: 'light', bestia: 'beasts', pianta: 'plants', viandante: 'wanderers', robot: 'robots', spell: 'spells' };
  function catSrc(f) { return 'img/cat_' + CAT_FILE[f] + '.webp'; }
  function catLogo(f, w) { return '<img class="logo" src="' + catSrc(f) + '" style="--g:' + CAT_GLOW[f] + (w ? ';width:' + w + 'px' : '') + '" alt="" draggable="false">'; }
  function pickTile(img, name, sub) { return '<img src="img/' + img + '.webp" alt=""><b>' + name + '</b>' + (sub ? '<small>' + sub + '</small>' : ''); }
  function onlineText() { return !ONLINE_NOW ? O('onlineSub') : ONLINE_NOW === 1 ? O('one') : O('many', { n: ONLINE_NOW }); }
  function inviteLink(code) { return location.origin + location.pathname + '?room=' + code; }
  function forgetRoom() { try { sessionStorage.removeItem(ROOM_KEY); } catch (e) {} }

  // finestra sopra il gioco; si ridisegna se cambia la lingua
  function overlay(fn) {
    G.ovFn = fn;
    if (fn) destinyStop();
    if (!fn) { $('ov').classList.remove('show'); $('ovbox').innerHTML = ''; return; }
    var v = fn();
    $('ovbox').innerHTML = '<h2>' + v.title + '</h2>' + (v.text ? '<div class="ovtext">' + v.text + '</div>' : '') + '<div class="ovbtns">' +
      (v.buttons || []).map(function (b, i) { return '<button' + (v.tiles ? (i < v.tiles ? ' class="pick"' : '') : i === 0 && v.buttons.length > 1 ? ' class="pri"' : '') + '>' + b[0] + '</button>'; }).join('') + '</div>';
    $('ovbox').className = v.cls || '';
    [].forEach.call($('ovbox').querySelectorAll('button'), function (el, i) { el.onclick = v.buttons[i][1]; });
    $('ov').classList.add('show');
  }
  function stopOnline(bye) {
    if (!N) return;
    clearInterval(N.tick); clearTimeout(N.offer); clearTimeout(N.giveUp);
    if (N.began || N.picking) DK.close();
    if (N.search) N.search.stop();
    if (N.room) N.room.leave(bye);
    N = null; forgetRoom();
  }
  function netError(key) { stopOnline(); newGame(); overlay(function () { return { title: key === 'gone' ? M('gone') : O(key), buttons: [[O('back'), function () { overlay(null); }]] }; }); }

  // nelle sfide tra amici la modalita' la decide chi crea la stanza: resta sul suo dispositivo
  var ROOM_MODES = 'bazar-creature-room-modes';
  function roomModes() { try { return JSON.parse(localStorage.getItem(ROOM_MODES) || '{}') || {}; } catch (e) { return {}; } }
  function asMode(m) { return MODES.indexOf(m) >= 0 ? m : 'classic'; }
  function roomMode(code) { return asMode(roomModes()[code]); }
  function setRoomMode(code, mode) {
    var all = roomModes(); all[code] = mode;
    Object.keys(all).slice(0, -20).forEach(function (k) { delete all[k]; });
    try { localStorage.setItem(ROOM_MODES, JSON.stringify(all)); } catch (e) {}
  }
  function chooseMode(then, deck) {
    overlay(function () {
      // contro la CPU il Mazzo ha il suo riquadro, che apre la sua partita
      var tiles = MODES.filter(function (k) { return !deck || k !== 'deck'; }).map(function (k) {
        return [pickTile(MODE_PIC[k], M(k), M(k + 'Sub')), function () { then(k); }];
      });
      if (deck) tiles.push(['<img src="img/' + MODE_PIC.deck + '.webp" alt=""><b>' + DK.label() + '</b><small>' + DK.sub() + '</small>', function () { overlay(null); if (PHONE) goFull(); DK.pick(DK.start); }]);
      return { title: M('how'), cls: 'wide modes', tiles: tiles.length, buttons: tiles.concat([[O('cancel'), function () { overlay(null); }]]) };
    });
  }
  function searchScreen(late) {
    var me = N;
    overlay(function () {
      return late ? { title: O('searching'), text: O('nobody'), buttons: [[O('playCpu'), function () { var mode = me.mode; newGame(); cpuGame(mode); }], [O('keep'), function () { searchScreen(false); arm(me); }], [O('cancel'), function () { newGame(); }]] }
        : { title: O('searching'), text: M(me.mode), buttons: [[O('cancel'), function () { newGame(); }]] };
    });
  }
  // dopo un po' senza risposte si propone la CPU (non mentre qualcuno sta decidendo)
  function arm(me) {
    clearTimeout(me.offer);
    me.offer = setTimeout(function () {
      if (N !== me || me.room) return;
      if (me.asking || (me.search && me.search.pending)) arm(me); else searchScreen(true);
    }, SEARCH_OFFER * 1000);
  }
  function seekNow(me) {
    me.search = window.BazarOnline.search({ mode: me.mode, name: S.name(), lvl: S.level() }, function (code, isHost) {
      me.search = null; clearTimeout(me.offer); me.asking = false;
      searchScreen(false);
      enterRoom(code, isHost);
      // se l'altro non entra, si torna a cercare
      me.giveUp = setTimeout(function () {
        if (N !== me || me.matched) return;
        me.room.leave(); me.room = null; searchScreen(false); arm(me); seekNow(me);
      }, 8000);
    }, function () { if (N === me) netError('netFail'); });
  }
  function findOpponent(mode, deck) {
    // nel Mazzo si sceglie il mazzo prima di cercare
    if (mode === 'deck' && !deck) {
      overlay(null); if (PHONE) goFull();
      DK.pick(function (k) { findOpponent(mode, k); });
      return;
    }
    stopOnline(); N = { name: '', ranked: true, mode: mode, deck: deck };
    searchScreen(false); arm(N); seekNow(N);
  }
  // qualcuno mi sfida: si chiede solo a chi non sta giocando
  var asking = null;
  function busy() {
    var searching = !!N && !!N.search && !N.room;
    return document.hidden || G.phase !== 'mode' || DK.active() || menuOpen || (N ? !searching : !!G.ovFn);
  }
  function askMe(q) {
    if (busy() || MODES.indexOf(q.mode) < 0) return false;
    var name = /^[A-Za-z0-9_]{3,20}$/.test(q.name || '') ? q.name : O('opp'), lvl = num(q.lvl), until = Date.now() + ASK_SEC * 1000;
    asking = q; if (N) N.asking = true;
    overlay(function () {
      var left = Math.max(0, until - Date.now()) / 1000;
      return { title: M('ask'), cls: 'ask', text: '<img src="img/' + MODE_PIC[q.mode] + '.webp" alt=""><p>' + esc(name) + (lvl > 0 ? ' \u00b7 ' + S.text('level').replace('{n}', lvl) : '') + '</p><p><b>' + M(q.mode) + '</b> \u00b7 ' + M(q.mode + 'Sub') + '</p><div class="bar"><i style="animation-duration:' + ASK_SEC + 's;animation-delay:-' + (ASK_SEC - left).toFixed(2) + 's"></i></div>',
        buttons: [[M('yes'), takeIt], [M('no'), refuse]] };
    });
    clearTimeout(askMe.t); askMe.t = setTimeout(refuse, ASK_SEC * 1000);
    return true;
  }
  // toglie la richiesta dallo schermo e torna a quello che c'era
  function unask() {
    clearTimeout(askMe.t); asking = null;
    if (N && N.search) { N.asking = false; searchScreen(false); } else if (!N) overlay(null);
  }
  function refuse() { var q = asking; if (!q) return; q.no(); unask(); }
  function takeIt() {
    var q = asking; if (!q) return;
    var code = q.yes(); clearTimeout(askMe.t); asking = null;
    if (!code) { unask(); return; }
    stopOnline(); N = { name: '', ranked: true, mode: q.mode };
    var me = N;
    if (PHONE) goFull();
    overlay(function () { return { title: O('joining'), buttons: [[O('cancel'), function () { newGame(); }]] }; });
    enterRoom(code, true);
    me.giveUp = setTimeout(function () { if (N === me && !me.matched) netError('gone'); }, 10000);
  }
  // ---------- l'animazione che estrae la categoria (Destino) o le quattro categorie (Classica) ----------
  // Si disegna su un canvas di 1830x824 punti, adattato allo schermo. I sei emblemi
  // entrano da fuori, stringono a spirale sempre piu' in fretta, poi esce la categoria.
  var DS_W = 1830, DS_H = 824, DS_BOOM = 3.7, DS_END = 6.2, DS_END4 = DS_BOOM + 3.6, destinyNow = null;
  function destinyStop() {
    if (!destinyNow) return;
    cancelAnimationFrame(destinyNow.raf); destinyNow.el.remove(); destinyNow = null;
  }
  function showDestiny(fam, then) {
    destinyStop();
    var el = document.createElement('canvas'), x = el.getContext('2d'), me = destinyNow = { el: el, raf: 0 };
    var X = DS_W / 2, Y = DS_H / 2 + 40, start = 0, sprites = {}, many = Array.isArray(fam);
    el.id = 'destinyfx';
    document.body.appendChild(el);
    var imgs = FAMS.map(function (f) { var im = new Image(); im.src = catSrc(f); return im; });
    function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function back(t) { var k = 1.9; t -= 1; return 1 + t * t * ((k + 1) * t + k); }
    // l'alone si disegna una volta sola per emblema e grandezza: sui telefoni costa molto
    function sprite(i, size, glow, k) {
      var key = i + ':' + size + ':' + k;
      if (sprites[key]) return sprites[key];
      var im = imgs[i];
      if (!im.complete || !im.naturalWidth) return null;
      var c = document.createElement('canvas'), pad = glow * 2, r = size / Math.max(im.width, im.height), g = c.getContext('2d');
      c.width = c.height = Math.ceil((size + pad * 2) * k);
      g.shadowColor = CAT_GLOW[FAMS[i]]; g.shadowBlur = glow * k;
      for (var n = 0; n < 2; n++) g.drawImage(im, (c.width - im.width * r * k) / 2, (c.height - im.height * r * k) / 2, im.width * r * k, im.height * r * k);
      sprites[key] = { c: c, w: size + pad * 2, size: size };
      return sprites[key];
    }
    function logo(sp, px, py, size, alpha) {
      if (!sp) return;
      var w = sp.w * size / sp.size;
      x.globalAlpha = alpha; x.drawImage(sp.c, px - w / 2, py - w / 2, w, w); x.globalAlpha = 1;
    }
    function text(str, py, size, alpha, col) {
      x.save(); x.globalAlpha = alpha; x.fillStyle = '#fff'; x.textAlign = 'center';
      x.font = '900 ' + size + 'px Cin, Georgia, serif'; x.shadowColor = col; x.shadowBlur = 24;
      x.fillText(str, X, py); x.restore();
    }
    function everywhere(style) { x.fillStyle = style; x.fillRect(-3000, -3000, 8000, 8000); }
    function draw(t, k) {
      var pick = FAMS.indexOf(fam), i, g;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = '#08080b'; x.fillRect(0, 0, el.width, el.height);
      x.setTransform(k, 0, 0, k, (el.width - DS_W * k) / 2, (el.height - DS_H * k) / 2);
      if (t < DS_BOOM) {
        var col = cl((t - 3.25) / (DS_BOOM - 3.25));
        var orb = function (i, t) {
          var u = cl((t - 0.1) / (DS_BOOM - 0.1)), R = 520 * Math.pow(1 - u, 0.75) + 40 * (1 - u), a = t * 1.1 + u * u * u * 13 + i * Math.PI * 2 / FAMS.length - Math.PI / 2;
          return [X + Math.cos(a) * R * 1.6, Y + Math.sin(a) * R, u];
        };
        for (i = 0; i < FAMS.length; i++) {
          var ap = cl((t - i * 0.05) / 0.45), sp = sprite(i, 175, 40, k);
          if (!ap) continue;
          for (g = 3; g >= 0; g--) {
            var q = orb(i, t - g * 0.02);
            if (g && q[2] < 0.35) continue;
            logo(sp, q[0], q[1], 175 * (1 - col * 0.5), g ? 0.09 * q[2] / g : ap);
          }
        }
        text(M(many ? 'shuffle' : 'drawing').toUpperCase(), 80, 46, cl(t / 0.4), '#000');
        if (col > 0) {
          var w = x.createRadialGradient(X, Y, 0, X, Y, 60 + col * 260);
          w.addColorStop(0, 'rgba(255,255,255,' + col + ')'); w.addColorStop(1, 'rgba(255,255,255,0)');
          everywhere(w);
        }
        return;
      }
      if (many) { row(t - DS_BOOM, k); return; }
      var d = t - DS_BOOM, c = CAT_GLOW[fam], shake = d < 0.35 ? (1 - d / 0.35) * 18 : 0, r, n;
      x.translate(Math.sin(d * 90) * shake, Math.cos(d * 70) * shake);
      var bg = x.createRadialGradient(X, Y - 60, 0, X, Y - 60, 700);
      bg.addColorStop(0, c + '66'); bg.addColorStop(1, c + '00');
      x.globalAlpha = cl(1 - d * 0.25); everywhere(bg);
      x.save(); x.translate(X, Y - 70); x.rotate(d * 0.25); x.fillStyle = c; x.globalAlpha = 0.13 * cl(d / 0.3);
      for (r = 0; r < 16; r++) { x.rotate(Math.PI / 8); x.beginPath(); x.moveTo(0, 0); x.lineTo(1500, -75); x.lineTo(1500, 75); x.fill(); }
      x.restore();
      for (n = 0; n < 2; n++) {
        var q2 = cl((d - n * 0.14) / 0.7);
        if (q2 > 0 && q2 < 1) { x.globalAlpha = 1 - q2; x.strokeStyle = n ? c : '#fff'; x.lineWidth = 26 * (1 - q2); x.beginPath(); x.arc(X, Y - 70, 80 + q2 * 900, 0, 7); x.stroke(); }
      }
      var f = cl(d / 1.3);
      for (n = 0; n < 70; n++) {
        var an = n * 2.399, rr = 80 + (300 + (n * 137 % 600)) * (1 - Math.pow(1 - f, 3));
        x.globalAlpha = 1 - f; x.fillStyle = n % 3 ? c : '#fff';
        x.beginPath(); x.arc(X + Math.cos(an) * rr, Y - 70 + Math.sin(an) * rr + f * f * 120, 3 + n % 5 * 1.6, 0, 7); x.fill();
      }
      x.globalAlpha = 1;
      logo(sprite(pick, 430, 70, k), X, Y - 85, 430 * Math.max(0.05, back(cl(d / 0.45))), 1);
      var na = cl((d - 0.3) / 0.35);
      if (na > 0) text(famName(fam).toUpperCase(), DS_H - 85 + (1 - back(na)) * 60, 120, na, c);
      if (d < 0.4) { x.globalAlpha = 1 - d / 0.4; everywhere('#fff'); x.globalAlpha = 1; }
    }
    // le quattro escono dal lampo una dopo l'altra e si mettono in fila
    function row(d, k) {
      var shake = d < 0.35 ? (1 - d / 0.35) * 14 : 0, n, i;
      x.translate(Math.sin(d * 90) * shake, Math.cos(d * 70) * shake);
      for (n = 0; n < 2; n++) {
        var q = cl((d - n * 0.14) / 0.7);
        if (q > 0 && q < 1) { x.globalAlpha = 1 - q; x.strokeStyle = '#fff'; x.lineWidth = 24 * (1 - q); x.beginPath(); x.arc(X, Y - 60, 80 + q * 900, 0, 7); x.stroke(); }
      }
      x.globalAlpha = 1;
      text(M('field').toUpperCase(), 90, 54, cl((d - 0.2) / 0.4), '#000');
      for (i = 0; i < fam.length; i++) {
        var t0 = d - 0.12 - i * 0.28, p = cl(t0 / 0.55), e = 1 - Math.pow(1 - p, 3), f = fam[i], c = CAT_GLOW[f];
        if (t0 <= 0) continue;
        var tx = X + (i - (fam.length - 1) / 2) * 420, px = X + (tx - X) * e, py = (Y - 60) + Math.sin(e * Math.PI) * -90;
        var bg = x.createRadialGradient(px, py, 0, px, py, 250);
        bg.addColorStop(0, c + '55'); bg.addColorStop(1, c + '00');
        x.fillStyle = bg; x.fillRect(px - 250, py - 250, 500, 500);
        var land = cl((t0 - 0.55) / 0.5);
        if (land > 0 && land < 1) {
          x.globalAlpha = 1 - land; x.strokeStyle = c; x.lineWidth = 16 * (1 - land); x.beginPath(); x.arc(tx, Y - 60, 130 + land * 190, 0, 7); x.stroke();
          for (n = 0; n < 18; n++) { var an = n * 2.399, rr = 120 + land * (90 + n * 37 % 110); x.fillStyle = n % 3 ? c : '#fff'; x.beginPath(); x.arc(tx + Math.cos(an) * rr, Y - 60 + Math.sin(an) * rr, 3 + n % 4 * 1.6, 0, 7); x.fill(); }
          x.globalAlpha = 1;
        }
        logo(sprite(FAMS.indexOf(f), 270, 56, k), px, py, 270 * (0.35 + 0.65 * back(p)), 1);
        var na = cl((t0 - 0.45) / 0.3);
        if (na > 0) { x.save(); x.globalAlpha = na; x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 52px Cin, Georgia, serif'; x.shadowColor = c; x.shadowBlur = 24; x.fillText(famName(f).toUpperCase(), tx, Y + 200 + (1 - back(na)) * 40); x.restore(); }
      }
      if (d < 0.4) { x.globalAlpha = 1 - d / 0.4; everywhere('#fff'); x.globalAlpha = 1; }
    }
    function finish() { if (destinyNow !== me) return; destinyStop(); if (then) then(); }
    function frame(now) {
      if (destinyNow !== me) return;
      if (!start) start = now;
      var t = (now - start) / 1000, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr);
      if (el.width !== w || el.height !== h) { el.width = w; el.height = h; sprites = {}; }
      draw(t, Math.min(w / DS_W, h / DS_H));
      if (t >= (many ? DS_END4 : DS_END)) finish(); else me.raf = requestAnimationFrame(frame);
    }
    // un tocco dopo il boom chiude subito
    el.onclick = function () { if (start && (performance.now() - start) / 1000 > DS_BOOM + (many ? 1.8 : 0.8)) finish(); };
    me.raf = requestAnimationFrame(frame);
  }
  // una categoria sola (testo) e' una partita Destino, un elenco e' una Classica
  function cpuMode() { return typeof (G.me ? G.me.fam : G.cpuFam) === 'string' ? 'destiny' : 'classic'; }
  // contro la CPU non esce due volte di fila la stessa categoria, neanche riaprendo il gioco
  var LAST_FAM = 'bazar-creature-last-destiny';
  function drawFam() {
    var last = null;
    try { last = localStorage.getItem(LAST_FAM); } catch (e) {}
    var pool = FAMS.filter(function (f) { return f !== last; }), fam = pool[Math.floor(rng() * pool.length)];
    try { localStorage.setItem(LAST_FAM, fam); } catch (e) {}
    return fam;
  }
  // le quattro categorie di una Classica, dal seme: online i due giocatori trovano le stesse
  var IN_PLAY = 4, LAST_FOUR = 'bazar-creature-last-four';
  function fourOf(seed) {
    var r = seeded(seed), pool = FAMS.slice(), out = [];
    while (out.length < IN_PLAY) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    return out;
  }
  // un seme che non ripete il gruppo di categorie della partita prima
  function freshSeed() {
    var last = null, seed, i = 0;
    try { last = localStorage.getItem(LAST_FOUR); } catch (e) {}
    do { seed = Math.floor(rng() * 4294967296) >>> 0; } while (fourOf(seed).sort().join() === last && ++i < 50);
    return seed;
  }
  function keepFour(four) { try { localStorage.setItem(LAST_FOUR, four.slice().sort().join()); } catch (e) {} return four; }
  // contro la CPU: Classica o Destino, poi la scelta del personaggio
  function cpuGame(mode, then) {
    if (mode === 'deck') { overlay(null); if (PHONE) goFull(); DK.pick(DK.start); return; }
    var fam = mode === 'destiny' ? drawFam() : keepFour(fourOf(freshSeed()));
    var go = then || function () { G.phase = 'pick'; render(); };
    overlay(null); G.cpuFam = fam;
    // con un'azione da fare dopo (rivincita con lo stesso personaggio) si aspetta la fine dell'estrazione
    if (then) { showDestiny(fam, go); return; }
    go();
    showDestiny(fam);
  }
  function inviteFriend(code) {
    stopOnline(); N = { name: '' };
    code = code || window.BazarOnline.randomCode();
    try { sessionStorage.setItem(ROOM_KEY, code); } catch (e) {}
    var link = inviteLink(code);
    function send() {
      if (navigator.share) navigator.share({ text: O('invText'), url: link }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { toast(O('copied')); });
    }
    overlay(function () { return { title: O('ready'), text: O('sendHelp') + '<br><span class="link">' + esc(link) + '</span>', buttons: [[O('send'), send], [O('cancel'), function () { newGame(); }]] }; });
    enterRoom(code, true);
  }
  function joinFriend(code) {
    stopOnline(); N = { name: '' };
    var me = N;
    overlay(function () { return { title: O('joining'), buttons: [[O('cancel'), function () { newGame(); }]] }; });
    enterRoom(code, false);
    me.giveUp = setTimeout(function () { if (N === me && !me.matched) netError('noRoom'); }, 20000);
  }
  // sfida da una stanza salvata: si aspetta che anche l'altro prema Gioca
  function duel(code, isHost, other) {
    stopOnline(); N = { name: '', duel: code };
    overlay(function () { return { title: O('waitFor', { name: esc(other || O('opp')) }), buttons: [[O('cancel'), function () { newGame(); }]] }; });
    if (PHONE) goFull();
    enterRoom(code, isHost);
  }
  function enterRoom(code, isHost) {
    var me = N;
    me.isHost = isHost;
    me.room = window.BazarOnline.room(code, isHost, {
      data: function () { if (N === me) { progress(); deckPump(); } },
      presence: function (up, there) {
        if (N !== me || !me.matched) return;
        me.meGone = up ? 0 : me.meGone || Date.now();
        me.gone = up && !there ? me.gone || Date.now() : 0;
      },
      bye: function () { if (N === me && me.matched && !G.done) { if (me.began) DK.gone(); else endByLeave(true); } else if (N === me && !me.matched) netError('noRoom'); },
      full: function () { if (N === me) netError('noRoom'); },
      fail: function () { if (N === me) netError('netFail'); }
    });
    var hi = { name: S.name(), lvl: S.level() };
    if (isHost) {
      hi.seed = Math.floor(rng() * 4294967296);
      me.mode = me.mode || roomMode(code);
      hi.mode = me.mode;
    }
    me.room.put('hi', hi);
  }
  // ---------- Mazzo online ----------
  // chi ospita è il giocatore 0; i due telefoni fanno la stessa partita e si mandano solo le mosse
  function deckStart() {
    var me = N;
    me.since = Date.now();
    me.tick = setInterval(onlineTick, 250);
    if (PHONE) goFull();
    overlay(null);
    toast(O('against', { name: me.name }) + (me.lvl > 0 ? ' · ' + S.text('level').replace('{n}', me.lvl) : ''), 2600);
    // chi ha cercato un avversario ha già scelto; gli altri scelgono adesso
    if (me.deck) deckSend(me.deck);
    else {
      me.picking = true;
      DK.pick(function (k) { if (N === me) { me.picking = false; deckSend(k); } },
        function () { if (N === me) { me.picking = false; stopOnline(true); newGame(); } }, DECK_PICK);
    }
  }
  function deckSend(k) {
    N.myDeck = k; N.since = Date.now();
    N.room.put('deck', k);
    overlay(function () { return { title: O('waitFor', { name: N.name }), buttons: [[O('leave'), function () { newGame(); }]] }; });
    deckReady();
  }
  // si comincia quando ci sono tutti e due i mazzi
  function deckReady() {
    var me = N;
    if (!me || me.began || !me.myDeck || me.room.theirs.deck === undefined) return;
    var host = me.isHost, other = me.room.theirs.deck;
    var decks = host ? [me.myDeck, other] : [other, me.myDeck];
    if (!decks.every(function (k) { return Object.prototype.hasOwnProperty.call(window.DeckEngine.DECKS, k); })) { netError('netFail'); return; }
    overlay(null);
    me.began = true; me.sent = 0; me.got = 0; me.since = Date.now();
    render();
    var letter = host ? 'h' : 'g';
    DK.online({
      me: host ? 0 : 1, seed: me.seed, decks: decks, name: me.name,
      send: function (msg) { if (N === me) me.room.put(letter + (++me.sent), msg); },
      started: function () { if (N !== me) return; me.played = true; if (me.ranked) streakStart(); },
      over: function (won) {
        if (N !== me) return;
        G.done = true;
        if (me.ranked) { if (won) S.recordWin(); countResult('online', won); }
      },
      // si esce solo dopo: l'ultima mossa potrebbe essere ancora in viaggio
      leave: function () { if (N === me) { me.began = false; stopOnline(true); newGame(); } },
      quit: function () {
        if (N !== me) return;
        if (me.ranked && me.played && !G.done) countResult('online', false);
        me.began = false; stopOnline(true); newGame();
      },
      left: function () { if (N === me) endByLeave(true); },
      broken: function () { if (N === me) netError('netFail'); }
    });
    deckPump();
  }
  // consegna al gioco le mosse dell'altro, in ordine, e conferma di averle avute
  function deckPump() {
    if (!N || !N.began) return;
    var letter = N.isHost ? 'g' : 'h', key;
    while (N && N.began && (key = letter + (N.got + 1)) in N.room.theirs) {
      N.got++;
      N.room.put(key, 1);
      DK.receive(N.room.theirs[key]);
    }
  }
  function setClock(sec) { N.deadline = sec ? Date.now() + sec * 1000 : 0; }
  // controlla quello che e' arrivato dall'altro e passa alla fase dopo
  function progress() {
    if (!N || !N.room) return;
    var th = N.room.theirs, mine = N.room.mine, k;
    if (!N.matched) {
      if (!th.hi) return;
      N.matched = true; clearTimeout(N.offer); clearTimeout(N.giveUp); forgetRoom();
      var nm = String(th.hi.name || '');
      N.name = /^[A-Za-z0-9_]{3,20}$/.test(nm) ? nm : O('opp');
      N.lvl = num(th.hi.lvl);
      if (N.duel) S.used(N.duel);
      N.seed = (N.isHost ? mine.hi.seed : th.hi.seed) >>> 0;
      overlay(null);
      // comanda la modalita' di chi ospita
      if (!N.isHost) N.mode = asMode(th.hi.mode);
      if (N.mode === 'deck') { deckStart(); return; }
      G.phase = 'pick'; G.sel = null; setClock(SEC.pick + Math.ceil(N.mode === 'destiny' ? DS_END : DS_END4)); N.since = Date.now();
      N.tick = setInterval(onlineTick, 250);
      toast(O('against', { name: N.name }) + (N.lvl > 0 ? ' · ' + S.text('level').replace('{n}', N.lvl) : ''), 2600);
      render();
      N.fam = N.mode === 'destiny' ? FAMS[N.seed % FAMS.length] : keepFour(fourOf(N.seed));
      showDestiny(N.fam);
    }
    if (G.done) return;
    if (N.mode === 'deck') { deckReady(); return; }
    if (N.waiting === 'pick' && th.pick) {
      if (CHARS.indexOf(th.pick.chr) < 0) return;
      N.waiting = null; overlay(null);
      G.me = E.newSide('me', mine.pick.chr); G.ai = E.newSide('foe', th.pick.chr);
      G.me.fam = G.ai.fam = N.fam;
      G.turn = 0; if (N.ranked) streakStart(); nextTurn();
    } else if (N.waiting === 'ready' && th[k = 'ready' + G.turn]) {
      N.waiting = null;
      G.ai.board = cleanBoard(th[k].board); G.ai.hp = num(th[k].hp);
      if (G.me.hand.some(function (u) { return D[u.id].kind === 'spell'; })) { G.phase = 'prep'; G.sel = null; N.bolts = []; N.spells = mySpells(); setClock(SEC.prep); render(); }
      else sendGo();
    } else if (N.waiting === 'go' && th['go' + G.turn]) {
      N.waiting = null; onlineBattle();
    } else if (N.waiting === 'next' && th['next' + G.turn]) {
      N.waiting = null; nextTurn();
    }
  }
  function wait(what) { N.waiting = what; N.since = Date.now(); setClock(0); progress(); }
  function num(v) { v = +v; return isFinite(v) ? Math.max(-999, Math.min(9999, Math.floor(v))) : 0; }
  // dell'avversario si prendono solo carte che esistono e numeri
  function cleanBoard(list) {
    return (Array.isArray(list) ? list : []).slice(0, E.MAX_BOARD).filter(function (u) { return u && Object.prototype.hasOwnProperty.call(D, u.id) && D[u.id].kind === 'mon'; }).map(function (u) {
      var o = { id: u.id };
      ['uid', 'atk', 'hp', 'max', 'armor', 'bAtk', 'bArm', 'bIce', 'bRise'].forEach(function (f) { o[f] = num(u[f]); });
      return o;
    });
  }
  function snapshot(board) { return board.map(function (u) { return { id: u.id, uid: u.uid, atk: u.atk, hp: u.hp, max: u.max, armor: u.armor, bAtk: u.bAtk || 0, bArm: u.bArm || 0, bIce: u.bIce || 0, bRise: u.bRise || 0 }; }); }
  // chiude quello che e' aperto quando il tempo decide al posto del giocatore
  function dropAll() {
    drag = null; if (ghost) { ghost.remove(); ghost = null; }
    clearDT(); evolveEnd(); G.sel = null; G.aim = null; G.col = false;
  }
  function onlineReady() {
    dropAll();
    E.endTurn(G.me, rng);
    G.phase = 'wait';
    N.room.put('ready' + G.turn, { board: snapshot(G.me.board), hp: G.me.hp });
    render(); wait('ready');
  }
  function mySpells() { return G.me.hand.filter(function (u) { return D[u.id].kind === 'spell'; }); }
  function sendGo() {
    dropAll();
    var had = N.spells || [], left = mySpells();
    var used = had.filter(function (u) { return left.indexOf(u) < 0; }).map(function (u) { return u.id; });
    var bolts = N.bolts || [];
    N.bolts = [];
    G.phase = 'wait';
    N.room.put('go' + G.turn, { board: snapshot(G.me.board), hp: G.me.hp, bolts: bolts, used: used });
    render(); wait('go');
  }
  // generatore con seme: i due telefoni calcolano la stessa identica battaglia
  function seeded(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var FOE_HITS = 40;
  function onlineBattle() {
    var key = 'go' + G.turn, mine = N.room.mine[key], th = N.room.theirs[key], FAR = 1000000;
    var seed = (N.seed + Math.imul(G.turn, 2654435761)) | 0;
    var data = N.isHost ? [mine, th] : [th, mine], chr = N.isHost ? [G.me.chr, G.ai.chr] : [G.ai.chr, G.me.chr];
    var sides = data.map(function (d, si) {
      var board = cleanBoard(d.board);
      board.forEach(function (u) { if (si) u.uid += FAR; });
      return { chr: chr[si], hp: num(d.hp), board: board };
    });
    var arcs = sides.map(function (s) { return E.arcOf(s.board); });
    data.forEach(function (d, si) {
      (Array.isArray(d.bolts) ? d.bolts : []).slice(0, FOE_HITS).forEach(function (b) {
        sides[1 - si].board.forEach(function (u) { if (u.uid !== num(b.uid) + (si ? 0 : FAR)) return; if (b.ice) E.frostHit(u, num(b.ice)); else E.boltHit(u, num(b.dmg), sides[1 - si].board); });
      });
    });
    var theirBolts = (Array.isArray(th.bolts) ? th.bolts : []).slice(0, FOE_HITS), hits = [];
    theirBolts.forEach(function (b) {
      G.me.board.forEach(function (u) {
        if (u.uid !== num(b.uid) || u.hp <= 0) return;
        if (b.ice) { E.frostHit(u, num(b.ice)); return; }
        var before = u.hp;
        E.boltHit(u, num(b.dmg), G.me.board);
        hits.push({ u: u, before: before, key: b.k === 'meteor' ? 'meteor' : 'bolt', arc: arcs[N.isHost ? 1 : 0] });
      });
    });
    var room = N;
    incoming(hits, function () {
      if (N !== room || G.done) return;
      onlineFight(sides, th, seed);
    });
  }
  function onlineFight(sides, th, seed) {
    G.openFx = foeFx(sides[N.isHost ? 1 : 0].board, sides[N.isHost ? 0 : 1].board);
    var res = E.combat(sides[0], sides[1], seeded(seed), (G.turn + 1) % 2);
    if (!N.isHost) {
      // ognuno vede la propria squadra sotto
      var flip = function (x) { if (!x) return x; var o = {}, k; for (k in x) o[k] = x[k]; o.side = 1 - o.side; return o; };
      res.frames = res.frames.map(function (f) { return { a: f.b, b: f.a, hpA: f.hpB, hpB: f.hpA, note: f.note, atk: flip(f.atk), tgt: flip(f.tgt), dmg: f.dmg, soak: f.soak, wall: f.wall, face: flip(f.face), rise: f.rise, gift: (f.gift || []).map(flip), pow: (f.pow || []).map(function (w) { return { k: w.k, from: flip(w.from), to: w.to.map(function (x) { return x.face !== undefined ? { face: 1 - x.face } : flip(x); }), bit: w.bit && flip(w.bit) }; }) }; });
      res.dealt.reverse(); res.hits.reverse();
    }
    G.me.hp = sides[N.isHost ? 0 : 1].hp; G.ai.hp = sides[N.isHost ? 1 : 0].hp;
    G.me.board.forEach(function (u) { E.mend(u); u.bAtk = 0; u.bArm = 0; u.bIce = 0; u.bRise = 0; });
    var used = (Array.isArray(th.used) ? th.used : []).filter(function (id) { return Object.prototype.hasOwnProperty.call(D, id) && D[id].kind === 'spell'; });
    G.res = res; G.frames = res.frames; G.fi = 0; G.phase = 'battle'; G.sel = null; G.aim = null; G.animate = true; setClock(0);
    render(); schedule();
    if (used.length) toast(O('uses', { name: N.name, l: used.map(nameOf).join(', ') }), 2600);
  }
  function onlineNext() {
    if (N.waiting === 'next') return;
    N.room.put('next' + G.turn, 1);
    wait('next');
    if (G.phase === 'result') render();
  }
  function endByLeave(won) {
    // nel Mazzo, se la partita è già decisa, l'uscita dell'altro non cambia il risultato
    if (N.began && DK.over()) return;
    G.done = true; dropAll(); clearTimeout(G.timer); clearLater(); setClock(0);
    var name = N.name, played = N.mode === 'deck' ? N.played : G.turn;
    if (N.began || N.picking) { N.began = N.picking = false; DK.close(); }
    if (won && N.ranked && played) S.recordWin();
    if (N.ranked && played) countResult('online', won);
    stopOnline(won === false); // chi resta lo deve sapere
    overlay(function () { return { title: T(won ? 'won' : 'defeat'), text: won ? O('left', { name: name }) : O('meLeft'), buttons: [[O('menu'), function () { newGame(); }]] }; });
  }
  function clockText(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function onlineTick() {
    if (!N || !N.matched || G.done) return;
    var now = Date.now(), left = N.deadline ? Math.max(0, Math.ceil((N.deadline - now) / 1000)) : 0;
    var away = N.meGone || N.gone, rest = away ? AWAY - Math.floor((now - away) / 1000) : 0;
    if (away && rest <= 0) { endByLeave(!N.meGone); return; }
    var el = $('clock');
    if (N.began) DK.away(away ? O(N.meGone ? 'meGone' : 'goneIn', { name: N.name, n: rest }) : '');
    if (el) el.textContent = away ? O(N.meGone ? 'meGone' : 'goneIn', { name: N.name, n: rest }) : N.deadline ? clockText(left) : '';
    // l'altro e' collegato ma fermo da troppo tempo
    var max = { pick: 60, ready: 100, go: 60, next: 180 }[N.waiting];
    if (max && now - N.since > max * 1000) { endByLeave(true); return; }
    if (N.mode === 'deck' && !N.began && now - N.since > DECK_PICK * 2000) { endByLeave(true); return; }
    if (!N.deadline || left > 0) return;
    setClock(0);
    if (G.phase === 'pick') onlineChoose(CHARS[Math.floor(rng() * CHARS.length)]);
    else if (G.phase === 'recruit') onlineReady();
    else if (G.phase === 'prep') sendGo();
    else if (G.phase === 'result') onlineNext();
  }
  function onlineChoose(chr) {
    if (N.waiting) return;
    G.sel = null; N.room.put('pick', { chr: chr }); setClock(0);
    render();
    overlay(function () { return { title: O('waitFor', { name: N.name }), buttons: [[O('leave'), function () { newGame(); }]] }; });
    wait('pick');
  }
  // chi mette via il telefono troppo a lungo ha abbandonato
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (N && N.matched && !G.done && hiddenAt && Date.now() - hiddenAt > AWAY * 1000) endByLeave(false);
    hiddenAt = 0;
  });

  // ---------- fasi ----------
  function newGame() {
    levelNote();
    clearTimeout(G.timer); clearLater();
    stopOnline(true); evolveEnd();
    G.tut = null; G.me = null; G.ai = null; G.cpuFam = null; destinyStop(); G.turn = 0; G.done = false; G.col = false; G.book = null; G.sel = null; G.aim = null; G.incoming = false; G.phase = 'mode';
    overlay(null);
    render();
  }
  var CHAR_KEY = 'bazar-creature-char';
  function choose(chr) {
    try { localStorage.setItem(CHAR_KEY, chr); } catch (e) {}
    G.me = E.newSide('me', chr);
    G.ai = E.newSide('foe', CHARS[Math.floor(rng() * CHARS.length)]);
    G.level = LEVEL;
    if (G.cpuFam) G.me.fam = G.ai.fam = G.cpuFam;
    G.ai.extra = E.EXTRA[LEVEL];
    G.turn = 0; nextTurn();
    if (E.EXTRA[LEVEL]) levelNote(LV[LANG].bonus[LEVEL]); else levelNote();
  }
  // avviso a inizio partita: resta qualche secondo (o fino al tocco) e intanto non si gioca
  function levelNote(text) {
    var box = $('lvnote');
    clearTimeout(levelNote.t);
    box.classList.toggle('show', !!text);
    box.firstElementChild.textContent = text || '';
    if (text) levelNote.t = setTimeout(levelNote, 3000);
  }
  function nextTurn() {
    clearLater();
    G.turn++;
    E.startTurn(G.me, G.turn, rng);
    if (G.tut) G.tut.turn();
    else if (!N) {
      E.startTurn(G.ai, G.turn, rng);
      E.aiPlay(G.ai, G.turn, rng, G.level);
    } else setClock(SEC.recruit);
    G.phase = 'recruit'; G.sel = null; G.aim = null; G.frames = null; G.animate = false;
    render();
  }
  function fightPressed() {
    if (N) { onlineReady(); return; }
    E.endTurn(G.me, rng); E.endTurn(G.ai, rng);
    G.cpuSpells = E.planSpells(G.ai, G.me);
    G.sel = null; G.aim = null;
    if (G.me.hand.some(function (u) { return D[u.id].kind === 'spell'; })) { G.phase = 'prep'; render(); }
    else startBattle();
  }
  // mine: la squadra su cui l'avversario ha tirato il Gelo
  function foeFx(board, mine) {
    var out = [], arc = E.arcOf(board);
    (mine || []).forEach(function (u) { if (u.bIce) out.push(['frost', u.uid, arc]); });
    board.forEach(function (u) { if (u.bArm) out.push(['stone', u.uid, arc]); if (u.bRise) out.push(['feather', u.uid, arc]); if (u.bAtk - (u.bRage || 0) > 0) out.push(['blade', u.uid, arc]); });
    return out;
  }
  function firstSide() { var f = (G.turn + 1) % 2; return N && !N.isHost ? 1 - f : f; }
  function startBattle() {
    if (N) { sendGo(); return; }
    var before = G.ai.hand.filter(function (u) { return D[u.id].kind === 'spell'; });
    var had = G.me.board.map(function (u) { return u.hp; });
    E.applySpells(G.ai, G.me, G.cpuSpells || E.planSpells(G.ai, G.me)); // il ripiego serve alle partite salvate
    G.cpuSpells = null;
    var used = before.filter(function (u) { return G.ai.hand.indexOf(u) < 0; });
    var key = used.some(function (u) { return D[u.id].chr === 'meteor'; }) ? 'meteor' : 'bolt';
    var hits = [];
    G.me.board.forEach(function (u, i) { if (u.hp < had[i] || u.risen || u.wallFx) hits.push({ u: u, before: had[i], key: key, arc: E.arcOf(G.ai.board) }); });
    incoming(hits, function () { cpuFight(used); });
  }
  function cpuFight(used) {
    G.openFx = foeFx(G.ai.board, G.me.board);
    G.res = E.combat(G.me, G.ai, rng, firstSide());
    G.frames = G.res.frames; G.fi = 0; G.phase = 'battle'; G.sel = null; G.aim = null; G.animate = true;
    render(); schedule();
    if (used.length) toast(T('foeUses', { l: used.map(function (u) { return nameOf(u.id); }).join(', ') }), 2600);
  }
  // carta grande durante lo scontro; contro il computer lo scontro intanto si ferma
  function viewCard(uid) {
    var f = G.phase !== 'wait' && G.frames[G.fi];
    var u = (f ? f.a.concat(f.b) : G.me.board.concat(G.me.hand)).filter(function (x) { return x.uid === uid; })[0];
    if (!u) return;
    var copy = {}; Object.keys(u).forEach(function (k) { copy[k] = u[k]; });
    G.sel = { z: 'x', u: copy };
    if (G.phase === 'battle' && !N) { clearTimeout(G.timer); G.paused = true; }
    renderPreview();
  }
  function closeCard() {
    G.sel = null;
    // durante lo scontro non si ridisegna il tavolo, così le animazioni non ripartono
    if (G.phase !== 'battle') { render(); return; }
    renderPreview();
    if (G.paused) schedule();
  }
  // chi cade in questo quadro non riceve più animazioni di abilità
  // i danni in più di un solo colpo (Rina, Adalberto, Burletta): uid -> quanto, per il numero sulla carta
  function chargeOf(list) {
    var out = {};
    (list || []).forEach(function (w) { (w.to || []).forEach(function (x) { if (x.charge) out[x.uid] = (out[x.uid] || 0) + x.charge; }); });
    return out;
  }
  // l'attacco sale per la durata del colpo; il disegno successivo lo riporta com'era
  function charged(el, n) {
    var num = el && el.querySelector('.st.a'); if (!num) return;
    num.textContent = +num.textContent + n; num.className = 'st a buf';
  }
  function prune(f) {
    // si legge prima di togliere chi cade: anche lui colpisce con il bonus
    if (f && !f.charge) f.charge = chargeOf(f.pow);
    if (f && f.pow) f.pow = BazarPowers.living(f.pow, function (uid) { return fallen(f, uid); });
    return f;
  }
  function fallen(f, uid) { var u = byUid(f)[uid]; return !!u && u.hp <= 0; }
  function schedule() {
    G.paused = false;
    var f = prune(G.frames[G.fi]);
    var d = (f.note === 'attacco' || f.note === 'inizio' || f.note === 'faccia' || f.note === 'fulmine') ? 1000 : f.note === 'ragnatela' ? 650 : f.note === 'morti' ? 650 : f.note === 'start' ? 900 : 600;
    if (f.gift && f.gift.length) d += 500 + f.gift.length * 200;
    if (f.gift && f.gift.some(function (x) { return x.lit; })) d = Math.max(d, BazarBeasts.LIGHT_MS + 1100 + f.gift.length * 200);
    if (f.rise && f.rise.length) d += RISE - 450;
    if (f.pow && f.pow.length && f.note !== 'morti') d += f.note === 'attacco' ? 1000 : 600;
    // la goccia di veleno deve finire di colare prima che le carte si muovano
    if (f.note === 'attacco' && f.pow && f.pow.some(function (w) { return w.k === 'maura'; })) d += 450;
    // il fumo di Mariute va piano, e il segno di vita o attacco va visto
    if (f.pow && f.pow.some(function (w) { return w.k === 'sandra'; })) d = Math.max(d, BazarBeasts.LOCK_END_MS);
    if (f.pow && f.pow.some(function (w) { return w.k === 'santino'; })) d = Math.max(d, 2100);
    if (f.pow && f.pow.some(function (w) { return w.k === 'pierpaolo_down'; })) d = Math.max(d, BazarBeasts.ROAR_MARK_MS + 1300);
    if (f.pow && f.pow.some(function (w) { return w.k === 'roots'; })) d = Math.max(d, BazarBeasts.ROOTS_MARK_MS + 1300);
    if (f.pow && f.pow.some(function (w) { return w.k === 'mauro'; })) d = Math.max(d, BazarBeasts.MOON_MS + 1300);
    if (f.pow && f.pow.some(function (w) { return w.k === 'gennaro'; })) d = Math.max(d, BazarBeasts.NOVA_MS + 900);
    if (f.pow && f.pow.some(function (w) { return w.k === 'mariute'; })) d = Math.max(d, BazarBeasts.SMOKE_MS);
    if (f.pow && f.note !== 'morti') d = Math.max(d, BazarPowers.ms(f.pow) + (f.note === 'attacco' ? 700 : 0));
    G.timer = setTimeout(tick, d / G.speed);
  }
  function tick() {
    var next = G.frames[G.fi + 1];
    var go = function () { G.fi++; render(); schedule(); };
    if (!next) finishBattle();
    else if (G.animate && hasDeathPow(next)) { playDeathPow(next); var has = function (k) { return next.pow.some(function (w) { return w.k === k; }); }; G.timer = setTimeout(go, Math.max(has('ugo') ? BazarBeasts.SOUL_MS + 700 : has('pack') ? BazarBeasts.PACK_MS + 1100 : has('spinosa') ? BazarPowers.HIT + 1400 : BazarPowers.HIT + 750, BazarPowers.ms(next.pow)) / G.speed); }
    else go();
  }
  function finishBattle() {
    clearTimeout(G.timer); clearLater();
    G.animate = false;
    G.fi = G.frames.length - 1;
    G.phase = 'result';
    // a partita finita si segna prima di ridisegnare: così non compare «Turno successivo», che annullerebbe la fine
    var over = G.me.hp <= 0 || G.ai.hp <= 0;
    if (over) G.done = true;
    render();
    if (over) {
      if (N && N.ranked && G.ai.hp <= 0 && G.me.hp > 0) S.recordWin();
      if (!N) countResult('cpu', G.ai.hp <= 0);
      else if (N.ranked) countResult('online', G.ai.hp <= 0 && G.me.hp > 0);
      later(showEnd, 900);
    } else if (N) { setClock(SEC.result); }
  }
  function showEnd() {
    var won = G.ai.hp <= 0, draw = !!N && won && G.me.hp <= 0, turn = G.turn, online = !!N, name = foeName();
    overlay(function () {
      var title = draw ? O('draw') : T(won ? 'won' : 'defeat');
      var text = draw ? O('drawT', { n: turn }) : online ? O(won ? 'wonT' : 'lostT', { name: name, n: turn }) : T(won ? 'wonT' : 'lostT', { n: turn });
      return { title: title, text: text, buttons: [[online ? O('menu') : T('again'), function () { var mode = cpuMode(); newGame(); if (!online) cpuGame(mode); }]].concat(online ? [] : [[T('mainMenu'), toMain]]) };
    });
  }

  // ---------- effetti ----------
  function elOf(uid) { return $('stage').querySelector('[data-uid="' + uid + '"]'); }
  function ctr(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; }
  function fxAdd(cls, c, vars, ms) {
    var d = document.createElement('div');
    d.className = cls; d.style.left = c.x + 'px'; d.style.top = c.y + 'px';
    Object.keys(vars || {}).forEach(function (k) { d.style.setProperty(k, vars[k]); });
    d.style.animationDuration = (ms / 1000 / G.speed) + 's';
    $('fx').appendChild(d);
    setTimeout(function () { d.remove(); }, ms / G.speed + 80);
    return d;
  }
  function impact(c, color, size) {
    fxAdd('fxf', c, { '--c': color, '--s': size + 'px' }, 300);
    fxAdd('fxr', c, { '--c': color, '--s': size * 1.1 + 'px' }, 500);
    [-35, 25, 80].forEach(function (a) { fxAdd('fxs', c, { '--s': size + 'px', '--a': a + 'deg' }, 280); });
    for (var i = 0; i < 9; i++) fxAdd('fxp', c, { '--c': color, '--a': (i * 40 + Math.random() * 20) + 'deg', '--d': (size * 0.5 + Math.random() * size * 0.3) + 'px' }, 500);
  }
  function floatText(c, txt, color, fz) {
    var d = fxAdd('fxt', c, { '--c': color, '--fz': fz + 'px' }, 900); d.textContent = txt;
  }
  // punti vita che partono dalla creatura che li dà e arrivano al numero del giocatore
  // list = [{ el | rect, n }]; final = il numero da mostrare quando sono arrivati tutti
  function lifeFly(list, label, final, wait) {
    var left = list.reduce(function (a, s) { return a + s.n; }, 0), sp = G.speed || 1;
    label.textContent = Math.max(0, final - left);
    // le creature della Luce si illuminano prima, poi partono i cuori
    var lit = list.filter(function (s) { return s.lit; });
    lit.forEach(function (s, i) {
      var r = (s.el && s.el.isConnected) || !s.rect ? s.el.getBoundingClientRect() : s.rect;
      BazarBeasts.play($('fx'), 'light', { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, i: i }, 0, sp);
    });
    if (lit.length) wait = (wait || 0) + BazarBeasts.LIGHT_MS;
    list.forEach(function (s, i) {
      setTimeout(function () {
        var on = s.el && s.el.isConnected, r = on || !s.rect ? s.el.getBoundingClientRect() : s.rect;
        var a = { x: r.left + r.width / 2, y: r.top + r.height / 2 }, b = ctr(label), d = fxAdd('fxl', a, {}, 900), done = false;
        d.style.cssText += ';background:none;border:0;box-shadow:none;padding:0';
        d.appendChild(BazarBeasts.heartIcon(s.n, Math.max(34, r.width * 0.56)));
        if (on) { s.el.classList.remove('buffed'); void s.el.offsetWidth; s.el.classList.add('buffed'); }
        function land() {
          if (done) return; done = true; d.remove(); left -= s.n;
          if (!label.isConnected) return;
          label.textContent = Math.max(0, final - left);
          if (label.animate) label.animate([{ transform: 'scale(1.8)', color: '#8dff6a' }, { transform: 'scale(1)' }], { duration: 350 });
        }
        if (!d.animate) { land(); return; }
        d.animate([
          { transform: 'translate(-50%,-50%) scale(.6)', offset: 0 },
          { transform: 'translate(-50%,-50%) scale(1.15)', offset: 0.3 },
          { transform: 'translate(calc(-50% + ' + (b.x - a.x) + 'px),calc(-50% + ' + (b.y - a.y) + 'px)) scale(.7)', offset: 1 }
        ], { duration: 800 / sp, easing: 'ease-in', fill: 'forwards' }).onfinish = land;
      }, ((wait || 0) + i * 200) / sp);
    });
  }
  function shake(el, ms, px) {
    if (!el || !el.animate) return;
    var frames = [
      { transform: 'translate(0,0)', filter: 'brightness(2.2) saturate(1.5)' },
      { transform: 'translate(' + -px + 'px,' + px / 3 + 'px)', filter: 'brightness(1.5)' },
      { transform: 'translate(' + px + 'px,' + -px / 3 + 'px)', filter: 'brightness(1.2)' },
      { transform: 'translate(0,0)', filter: 'none' }
    ];
    // in modo leggero la carta trema soltanto
    if (document.documentElement.classList.contains('lite')) frames.forEach(function (f) { delete f.filter; });
    el.animate(frames, { duration: ms / G.speed });
  }
  function screenShake(px, root) {
    var st = root || $('stage'); if (!st.animate) return;
    st.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + px + 'px,' + -px / 2 + 'px)' }, { transform: 'translate(' + -px + 'px,' + px / 2 + 'px)' }, { transform: 'translate(0,0)' }], { duration: 260 / G.speed });
  }
  // effetto sulla carta che riceve una magia: saetta, scudo o spada
  var FALL = 430, NEXT = 130;   // meteora: durata della caduta e distanza tra una e l'altra
  // l'influsso di Lahiri sulla magia: la magia diventa viola
  var ARC = 'grayscale(1) sepia(1) hue-rotate(222deg) saturate(4.2) brightness(1.12) drop-shadow(0 0 7px #a63dff) drop-shadow(0 0 16px #7a1fd6)';
  // alone viola e rune che salgono attorno al bersaglio
  function arcane(c, wait) {
    var sp = G.speed, w = c.w;
    function add(css, txt, keys, delay, ms) {
      var d = document.createElement('div'); d.className = 'spx'; d.style.cssText = 'position:absolute;opacity:0;' + css; if (txt) d.textContent = txt;
      $('fx').appendChild(d); d.animate(keys, { delay: (wait + delay) / sp, duration: ms / sp, easing: 'ease-out', fill: 'both' });
      setTimeout(function () { d.remove(); }, (wait + delay + ms) / sp + 60);
    }
    var gs = w * 1.9;
    add('left:' + (c.x - gs / 2) + 'px;top:' + (c.y - gs / 2) + 'px;width:' + gs + 'px;height:' + gs + 'px;border-radius:50%;background:radial-gradient(circle,rgba(190,110,255,.75) 0,rgba(130,40,220,.45) 35%,transparent 70%);mix-blend-mode:screen', '',
      [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)', offset: .25 }, { opacity: .8, offset: .65 }, { opacity: 0, transform: 'scale(1.2)' }], 0, 950);
    var R = 'ᚠᚱᛉᛟᚦᛇ';
    for (var i = 0; i < 10; i++) {
      var an = i / 10 * 6.283, x = c.x + Math.cos(an) * w * .62, y = c.y + Math.sin(an) * w * .55, fz = Math.round(w * (.17 + (i % 3) * .04));
      add('left:' + (x - fz / 2) + 'px;top:' + (y - fz / 2) + 'px;font:700 ' + fz + 'px/1 serif;color:#ecd4ff;text-shadow:0 0 6px #a63dff,0 0 12px #7a1fd6', R[i % 6],
        [{ opacity: 0, transform: 'translate(0,8px) scale(.5)' }, { opacity: 1, transform: 'translate(0,0) scale(1)', offset: .25 }, { opacity: 1, offset: .65 }, { opacity: 0, transform: 'translate(' + Math.cos(an) * w * .2 + 'px,-' + w * .35 + 'px) scale(.8)' }], (i % 5) * 35, 850);
    }
  }
  // wait: ritardo di questa meteora rispetto alla prima; arc: magia rinforzata da Lahiri
  function spellFx(key, uid, node, wait, arc) {
    var el = node || elOf(uid); if (!el || !el.animate) return;
    var c = ctr(el), sp = G.speed, w = c.w, h = c.h;
    function box(cls, x, y, bw, bh, html) {
      var d = document.createElement('div');
      d.className = cls; d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + bw + 'px;height:' + bh + 'px';
      d.innerHTML = html; $('fx').appendChild(d);
      if (arc) d.style.filter = ARC;
      setTimeout(function () { d.remove(); }, (1100 + (wait || 0)) / sp);
      return d;
    }
    if (arc && (key !== 'potion' || node)) arcane(c, key === 'meteor' ? (wait || 0) + FALL - 60 : key === 'bolt' ? 120 : 200);
    function pic(name, x, y, bw, bh) { return box('spx', x, y, bw, bh, '<img src="img/fx_' + name + '.webp" alt="">'); }
    if (key === 'meteor') {
      // cade dritta dall'alto e scoppia sulla carta
      var t0 = (wait || 0) / sp, hit = t0 + FALL / sp, cy = c.y + h * 0.05, mw = w * 0.95, mh = mw * 2.054;
      var mt = pic(key, c.x - mw / 2, cy - mh, mw, mh);
      mt.animate([{ transform: 'translateY(' + -cy + 'px)' }, { transform: 'translateY(0)' }], { delay: t0, duration: FALL / sp, easing: 'cubic-bezier(.45,0,.9,.55)', fill: 'both' });
      mt.animate([{ opacity: 0 }, { opacity: 0, offset: t0 / (hit + 110 / sp) }, { opacity: 1, offset: t0 / (hit + 110 / sp) }, { opacity: 1, offset: hit / (hit + 110 / sp) }, { opacity: 0 }], { duration: hit + 110 / sp, fill: 'both' });
      var gs = w * 1.9, glow = box('spx', c.x - gs / 2, cy - gs / 2, gs, gs, '');
      glow.style.cssText += ';border-radius:50%;opacity:0;background:radial-gradient(circle,#fff7c2 0,#ffb020 22%,#ff4a10 45%,transparent 70%)';
      glow.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1)', opacity: .9, offset: 0.35 }, { transform: 'scale(1.35)', opacity: 0 }], { delay: hit, duration: 480 / sp });
      for (var k = 0; k < 14; k++) {
        var an = Math.PI * (1.05 + 0.9 * ((k * 7) % 14) / 13), far = w * (0.6 + ((k * 5) % 9) / 12), z = 4 + (k % 3) * 2;
        var bit = box('spx', c.x, cy, z, z, '');
        bit.style.cssText += ';opacity:0;border-radius:2px;box-shadow:0 0 6px #ff6a1a;background:' + (k % 2 ? '#ffd24a' : '#ff6a1a');
        bit.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(an) * far * 0.7 + 'px,' + Math.sin(an) * far * 0.8 + 'px)', opacity: 1, offset: 0.45 },
          { transform: 'translate(' + Math.cos(an) * far + 'px,' + (Math.sin(an) * far * 0.4 + h * 0.4) + 'px)', opacity: 0 }], { delay: hit, duration: 620 / sp, easing: 'ease-out' });
      }
      later(function () { impact(c, arc ? '#b45cff' : '#ff7a1a', w * 1.6); shake(el, 360, Math.max(4, w * 0.1)); }, hit);
    } else if (key === 'bolt') {
      // la saetta scende dall'alto e finisce con la punta sulla carta
      // tutta intera tra il bordo in alto e la carta, anche per le carte in cima allo schermo
      var hb = c.y + h * 0.3, wb = Math.max(hb * 0.424, w * 1.1);
      var z = pic(key, c.x - wb / 2, 0, wb, hb);
      z.firstChild.style.objectFit = 'fill';
      z.animate([{ clipPath: 'inset(0 0 100% 0)', opacity: 1 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.25 }, { clipPath: 'inset(0 0 0 0)', opacity: .25, offset: 0.4 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.55 }, { clipPath: 'inset(0 0 0 0)', opacity: 0 }], { duration: 750 / sp, fill: 'forwards' });
      later(function () { impact(c, arc ? '#b45cff' : '#5ab8ff', w * 1.6); shake(el, 320, Math.max(4, w * 0.1)); }, 180 / sp);
    } else if (key === 'potion' && node) {
      // solo nella modalità Mazzo: la pozione si versa sul bersaglio
      var pw = Math.max(w * 0.95, 54), pv = box('spx', c.x - pw / 2, c.y - pw * 0.65, pw, pw * 1.3, '<img src="img/fx_potion.webp" alt="">');
      pv.animate([{ transform: 'translateY(-30px) scale(1.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: 0.25 }, { transform: 'rotate(-35deg)', opacity: 1, offset: 0.5 }, { transform: 'rotate(-35deg)', opacity: 1, offset: 0.75 }, { transform: 'translateY(14px) scale(.7)', opacity: 0 }], { duration: 1000 / sp, fill: 'forwards' });
      later(function () { impact(c, arc ? '#b45cff' : '#6dff6a', pw * 1.3); }, 320 / sp);
    } else if (key === 'stone' || key === 'blade' || key === 'frost' || key === 'feather') {
      // scudo e spada compaiono un momento sulla carta
      var sw = w * (key === 'stone' ? 0.95 : 1.05), sh = sw * (key === 'stone' ? 1.45 : 1.42);
      var sv = pic(key, c.x - sw / 2, c.y - sh / 2, sw, sh);
      sv.animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(.92)', opacity: 1, offset: 0.22 }, { transform: 'scale(1)', opacity: 1, offset: 0.34 }, { transform: 'scale(1)', opacity: 1, offset: 0.75 }, { transform: 'scale(1.12)', opacity: 0 }], { duration: 1000 / sp, fill: 'forwards' });
    }
  }
  // una creatura che rinasce: si spegne, si apre un cerchio di fuoco e torna dal basso.
  // gone: era già bruciata, quindi si parte dalla carta sparita
  var RISE = 2200;
  function riseFx(el, why, gone) {
    if (!el || !el.animate) return;
    var c = ctr(el), sp = G.speed, w = c.w, h = c.h, top = c.y - h / 2, bottom = c.y + h / 2, feather = why === 'feather';
    var lead = gone ? 450 : 0;
    function at(ms) { return Math.max(0, ms - lead) / sp; }
    function box(css, html, keys, delay, ms, easing) {
      var d = document.createElement('div');
      d.className = 'spx'; d.style.cssText = 'position:absolute;opacity:0;' + css; if (html) d.innerHTML = html;
      $('fx').appendChild(d);
      d.animate(keys, { delay: at(delay), duration: ms / sp, easing: easing || 'linear' });
      setTimeout(function () { d.remove(); }, at(delay) + ms / sp + 50);
    }
    el.classList.remove('dead', 'now', 'gone');
    var back = at(1150);
    if (gone) el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: back });
    else el.animate([{ filter: 'none', transform: 'none', opacity: 1 }, { filter: 'grayscale(1) brightness(.5)', transform: 'translateY(6px) scale(.95)', opacity: 1, offset: 0.5 }, { filter: 'grayscale(1) brightness(.2)', transform: 'translateY(14px) scale(.85)', opacity: 0 }], { duration: 650 / sp, fill: 'forwards' });
    later(function () {
      el.getAnimations().forEach(function (a) { if (!a.animationName) a.cancel(); });
      el.animate([{ clipPath: 'inset(100% 0 0 0)', filter: 'brightness(3) sepia(1) saturate(4)', transform: 'none' }, { clipPath: 'inset(0 0 0 0)', filter: 'brightness(2) sepia(.6) saturate(2.5)', transform: 'scale(1.12)', offset: 0.6 }, { clipPath: 'inset(0 0 0 0)', filter: 'none', transform: 'none' }], { duration: 850 / sp });
    }, back);
    box('left:' + (c.x - w * 0.85) + 'px;top:' + (bottom - w * 0.3) + 'px;width:' + w * 1.7 + 'px;height:' + w * 0.5 + 'px;box-sizing:border-box;border-radius:50%;border:3px solid #ffd24a;box-shadow:0 0 18px 6px #ff7a1a,inset 0 0 18px 4px #ffb020', '',
      [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: 0.25 }, { transform: 'scale(1)', opacity: 1, offset: 0.75 }, { transform: 'scale(1.3)', opacity: 0 }], 450, 1600);
    box('left:' + (c.x - w * 0.6) + 'px;top:' + (top - h * 0.25) + 'px;width:' + w * 1.2 + 'px;height:' + h * 1.3 + 'px;transform-origin:50% 100%;border-radius:45% 45% 20% 20%;filter:blur(5px);mix-blend-mode:screen;background:linear-gradient(to top,#fff3b0,#ffb020 25%,#ff5a10 60%,transparent)', '',
      [{ transform: 'scaleY(0)', opacity: 0 }, { transform: 'scaleY(1.05)', opacity: 0.95, offset: 0.4 }, { transform: 'scaleY(.9) scaleX(.8)', opacity: 0.8, offset: 0.65 }, { transform: 'scaleY(1.2) scaleX(.3)', opacity: 0 }], 600, 1100);
    for (var k = 0; k < 22; k++) {
      var z = 3 + (k % 3) * 2;
      box('left:' + (c.x + ((k * 37) % 22 - 11) / 22 * w * 1.1) + 'px;top:' + (bottom - 8) + 'px;width:' + z + 'px;height:' + z + 'px;border-radius:50%;box-shadow:0 0 6px #ff6a1a;background:' + (k % 2 ? '#ffe27a' : '#ff7a1a'), '',
        [{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: 'translate(' + ((k * 13) % 9 - 4) * 5 + 'px,' + (-h * (0.6 + ((k * 7) % 10) / 12)) + 'px)', opacity: 0 }], 450 + k * 48, 800, 'ease-out');
    }
    if (feather) box('left:' + (c.x - w * 0.45) + 'px;top:' + (c.y - h * 0.55) + 'px;width:' + w * 0.9 + 'px;height:' + h * 1.1 + 'px', '<img src="img/fx_feather.webp" alt="">',
      [{ transform: 'translateY(-50px) rotate(-30deg) scale(1.4)', opacity: 0 }, { transform: 'translateY(0) rotate(8deg) scale(1.15)', opacity: 1, offset: 0.3 }, { transform: 'translateY(6px) rotate(-6deg) scale(1.05)', opacity: 1, offset: 0.6 }, { transform: 'translateY(-14px) rotate(0) scale(.5)', opacity: 0 }], 250, 1150);
    box('left:' + (c.x - 90) + 'px;top:' + (top + h * 0.3) + 'px;width:180px;text-align:center;font:900 ' + Math.round(w * 0.2) + 'px Cin,Georgia,serif;letter-spacing:.04em;text-transform:uppercase;color:#ffe27a;text-shadow:0 0 8px #ff5a10,0 2px 4px #000,0 0 3px #000', T(feather ? 'phoenix' : 'rise'),
      [{ transform: 'scale(1.8)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: 0.15 }, { transform: 'translateY(-6px)', opacity: 1, offset: 0.8 }, { transform: 'translateY(-18px)', opacity: 0 }], 1400, 1400);
  }
  // fulmine su una carta gia' ridisegnata: si parte dalla vita di prima e cala quando arriva
  function strike(u, before, key, wait, arc) {
    var at = key === 'meteor' ? FALL + (wait || 0) : 190;
    var el = elOf(u.uid); if (!el) return;
    var num = el.querySelector('.st.h'), cls = num.className;
    el.classList.remove('dead');
    num.textContent = before; num.className = 'st h';
    spellFx(key || 'bolt', u.uid, null, wait, arc);
    // il Firewall di 5antino compare e va in schegge quando la magia arriva
    if (u.wallFx) { delete u.wallFx; var spot = cardSpot(u.uid); if (spot) BazarBeasts.play($('fx'), 'wallbreak', spot, at, G.speed); }
    var why = u.risen; delete u.risen;
    later(function () {
      num.textContent = Math.max(u.hp, 0); num.className = cls;
      if (why) { floatText(ctr(el), '-' + before, '#ff5a4a', Math.round(cwNow * 0.5)); riseFx(el, why); return; }
      var lost = before - Math.max(u.hp, 0);
      if (lost) floatText(ctr(el), '-' + lost, '#ff5a4a', Math.round(cwNow * 0.5));
      if (u.hp <= 0) el.classList.add('dead');
    }, at / G.speed);
    if (u.hp <= 0) later(function () { u.gone = true; var now = elOf(u.uid); if (now) { now.classList.remove('dead'); now.classList.add('gone'); } }, 1300 + (wait || 0));
  }
  // i fulmini dell'avversario prima dello scontro: intanto non si tocca niente
  function incoming(hits, then) {
    if (!hits.length) { then(); return; }
    G.phase = 'prep'; G.sel = null; G.aim = null; G.incoming = true;
    render();
    later(function () { hits.forEach(function (h, i) { strike(h.u, h.before, h.key, h.key === 'meteor' ? i * NEXT : 0, h.arc); }); }, 80);
    var extra = hits.some(function (h) { return h.u.risen; }) ? RISE : 0;
    function go() {
      if (menuOpen) { later(go, 300); return; }
      G.incoming = false; then();
    }
    later(go, 1700 + extra);
  }
  // dopo che la carta è stata ridisegnata
  function fxLater(r) { if (r.ok && r.uid !== undefined && r.key !== 'bolt' && r.key !== 'meteor') later(function () { spellFx(r.key, r.uid, null, 0, r.arc); }, 30); return r; }
  // powWait: dopo quanto arriva l'effetto di un'abilità, il suo danno compare allora
  function hitEffects(f, prevMap, powWait) {
    var cw = cwNow;
    var dmg = f.dmg || {}, soak = f.soak || {}, byPow = {}, powSoak = {}, shaken = {};
    // il danno di un'abilità compare a parte, quando arriva il suo effetto
    (f.pow || []).forEach(function (w) { w.to.forEach(function (x) {
      if (x.n) byPow[x.uid] = (byPow[x.uid] || 0) + x.n;
      if (x.broke && w.k !== 'zizabel') powSoak[x.uid] = (powSoak[x.uid] || 0) + x.broke;
      if (x.n || (x.broke && w.k !== 'zizabel')) shaken[x.uid] = 1;
    }); });
    Object.keys(shaken).forEach(function (uid) {
      later(function () {
        var el = elOf(uid); if (!el) return;
        shake(el, 320, Math.max(4, cw * 0.1));
      }, powWait || 0);
    });
    Object.keys(dmg).forEach(function (uid) {
      var n = dmg[uid] - (byPow[uid] || 0) - (soak[uid] || 0), sh = (soak[uid] || 0) - (powSoak[uid] || 0);
      var el = elOf(uid); if (!el || (n <= 0 && sh <= 0)) return;
      var c = ctr(el);
      // lo scudo in grigio, la vita in rosso
      if (sh > 0) floatText({ x: c.x - cw * 0.25, y: c.y - cw * 0.3 }, '-' + sh, '#cfd6e4', Math.round(cw * 0.34));
      if (n <= 0) { shake(el, 320, Math.max(4, cw * 0.1)); return; }
      shake(el, 320, Math.max(4, cw * 0.1));
      if (el.classList.contains('marked') && !fallen(f, +uid)) BazarBeasts.play($('fx'), 'lockhit', cardSpot(+uid), 0, G.speed);
      floatText(c, '-' + n, '#ff5a4a', Math.round(cw * (n >= 6 ? 0.62 : 0.46)));
      if (n >= 6) screenShake(Math.min(10, 3 + n / 2));
    });
  }
  // ---------- abilità: l'effetto parte dalla carta che agisce ----------
  // dove sta una creatura adesso, con la sua faccia per ridisegnarla se nel frattempo è caduta
  function cardSpot(uid) {
    var el = elOf(uid); if (!el) return null;
    var spot = ctr(el), copy = el.cloneNode(true);
    spot.w = el.offsetWidth || spot.w; spot.h = el.offsetHeight || spot.h;
    copy.removeAttribute('data-uid'); copy.removeAttribute('data-z'); copy.removeAttribute('data-i');
    copy.classList.remove('dead', 'now', 'spawn', 'cast', 'buffed', 'sel');
    spot.look = copy.outerHTML;
    return spot;
  }
  function powSpots(list) {
    var at = {};
    (list || []).forEach(function (w) {
      [w.from].concat(w.to, w.bit || []).forEach(function (x) { if (x.uid !== undefined && !at[x.uid]) at[x.uid] = cardSpot(x.uid); });
    });
    return at;
  }
  // at = posti presi prima di ridisegnare; faces = true per le cure che vanno al giocatore
  function playPowers(list, at, faces) {
    var shots = [], srcs = {};
    (list || []).forEach(function (w) {
      var uid = w.from.uid, from = srcs[uid];
      if (!from) {
        var now = elOf(uid), spot = now ? cardSpot(uid) || at && at[uid] : at && at[uid];
        if (!spot) return;
        from = srcs[uid] = { x: spot.x, y: spot.y, w: spot.w, h: spot.h, html: now ? '' : spot.look };
      }
      var to = [], bit = null;
      if (w.bit && !faces) bit = elOf(w.bit.uid) ? cardSpot(w.bit.uid) : at && at[w.bit.uid];
      w.to.forEach(function (x) {
        if ((x.face !== undefined) !== faces) return;
        if (faces) { to.push(ctr($(x.face === 0 ? 'hpMe' : 'hpFoe'))); return; }
        var s = elOf(x.uid) ? cardSpot(x.uid) : at && at[x.uid];
        if (s) to.push(x.heal || x.up || x.gain || x.sword || x.lost || x.n || x.broke || x.armor || x.gored || x.charge || x.eyed || x.stab ? { x: s.x, y: s.y, w: s.w, h: s.h, heal: x.heal, up: x.up, gain: x.gain, sword: x.sword, lost: x.lost, n: x.n, broke: x.broke, armor: x.armor, gored: x.gored, charge: x.charge, eyed: x.eyed, stab: x.stab } : s);
      });
      // la ragnatela sul nemico compare quando quella lanciata è arrivata
      if (w.k === 'andreina') w.to.forEach(function (x) { weave(elOf(x.uid)); });
      // la carta sobbalza quando l'ascia si pianta
      // finché il mirino grande sta arrivando, quello piccolo sulla carta non si vede
      if (w.k === 'sandra') w.to.forEach(function (x) {
        var el = elOf(x.uid); if (!el) return;
        el.classList.add('locking');
        later(function () { shake(elOf(x.uid), 320, Math.max(4, cwNow * 0.1)); }, BazarBeasts.LOCK_MS / G.speed);
        later(function () { var now = elOf(x.uid); if (now) now.classList.remove('locking'); }, (BazarBeasts.LOCK_END_MS - 150) / G.speed);
      });
      if (w.k === 'zizabel') w.to.forEach(function (x) { if (x.broke) later(function () { shake(elOf(x.uid), 320, Math.max(4, cwNow * 0.1)); }, BazarBeasts.AXE_MS / G.speed); });
      if (w.k === 'pierpaolo_down') w.to.forEach(function (x) { BazarBeasts.roarCards(elOf(uid), elOf(x.uid), G.speed); });
      // e quando si pianta il corno di Rina
      if (w.k === 'rina') w.to.forEach(function (x) { if (x.gored) later(function () { shake(elOf(x.uid), 320, Math.max(4, cwNow * 0.12)); }, BazarBeasts.HORN_MS / G.speed); });
      // e quando arriva il lampo di Adalberto
      if (w.k === 'adalberto') w.to.forEach(function (x) { if (x.eyed) later(function () { shake(elOf(x.uid), 320, Math.max(4, cwNow * 0.12)); }, BazarBeasts.EYE_MS / G.speed); });
      // e quando trafigge il pugnale di Burletta
      if (w.k === 'burletta') w.to.forEach(function (x) { if (x.stab) later(function () { shake(elOf(x.uid), 320, Math.max(4, cwNow * 0.12)); }, BazarBeasts.DAG_MS / G.speed); });
      if (to.length || bit) shots.push({ k: w.k, from: from, to: to, bit: bit, own: !w.to.length || w.to[0].uid === uid });
    });
    BazarPowers.play($('fx'), shots, G.speed);
  }
  function weave(el) {
    if (!el) return;
    el.classList.add('weaving');
    later(function () { shake(el, 320, Math.max(4, cwNow * 0.08)); }, BazarPowers.HIT / G.speed);
    later(function () { el.classList.remove('weaving'); }, (BazarPowers.HIT + BazarBeasts.WEB_END_MS) / G.speed);
  }
  // una creatura caduta colpisce o aiuta: lo si vede prima di toglierla dal tavolo
  function hasDeathPow(f) { return !!f && f.note === 'morti' && (f.pow || []).some(function (w) { return w.to.some(function (x) { return x.face === undefined; }); }); }
  function playDeathPow(f) {
    var at = powSpots(f.pow), units = byUid(f);
    // chi agisce si riaccende, anche se è appena caduto
    // Ugo resta spento (parte la sua anima) e anche Spinosa (partono le spine)
    f.pow.forEach(function (w) { var el = elOf(w.from.uid); if (el && w.k !== 'ugo' && w.k !== 'spinosa' && w.k !== 'pack') el.classList.remove('dead', 'now'); });
    playPowers(f.pow, at, false);
    // chi aspetta l'anima di Ugo o il segno del Branco cambia numeri solo quando arriva
    var soul = {}, mark = {};
    f.pow.forEach(function (w) { if (w.k === 'ugo') w.to.forEach(function (x) { soul[x.uid] = 1; }); });
    f.pow.forEach(function (w) { if (w.k === 'pack') w.to.forEach(function (x) { if (!soul[x.uid]) mark[x.uid] = 1; }); });
    var show = function (when) {
      var sum = {};
      f.pow.forEach(function (w) { w.to.forEach(function (x) { if (x.uid !== undefined && (soul[x.uid] ? 2 : mark[x.uid] ? 1 : 0) === when) sum[x.uid] = (sum[x.uid] || 0) + (x.n || 0) + (x.broke && w.k !== 'zizabel' ? x.broke : 0); }); });
      Object.keys(sum).forEach(function (uid) {
        var el = elOf(uid); if (!el) return;
        if (units[uid]) showStats(units[uid]);
        if (!sum[uid]) { el.classList.add('buffed'); return; }
        shake(el, 320, Math.max(4, cwNow * 0.1));
      });
    };
    later(function () { show(0); }, BazarPowers.HIT / G.speed);
    later(function () { show(1); }, BazarBeasts.PACK_MS / G.speed);
    later(function () { show(2); }, BazarBeasts.SOUL_MS / G.speed);
  }
  // fase di acquisto: chi entra in campo aiuta i compagni
  function flushPow() {
    var w = G.me && G.me.pow; if (!w) return;
    delete G.me.pow;
    later(function () { playPowers([{ k: w.k, from: { uid: w.from }, to: w.to.map(function (uid) { return { uid: uid, gain: w.gain, sword: w.sword }; }) }], null, false); }, 120);
  }
  // frame con un colpo in volo: la carta tiene i numeri di prima finché il colpo non arriva
  function hasImpact(f) { return f.note === 'attacco' || f.note === 'fulmine' || (f.note === 'inizio' && !!f.tgt); }
  function byUid(f) {
    var m = {};
    if (f) f.a.concat(f.b).forEach(function (u) { m[u.uid] = u; });
    return m;
  }
  // porta sulla carta i numeri nuovi senza ridisegnarla, così l'animazione in corso continua
  function showStats(u) {
    var el = elOf(u.uid); if (!el) return;
    var tmp = document.createElement('div'); tmp.innerHTML = cardHTML(u, { small: true });
    var now = tmp.firstChild, old = el.querySelectorAll('.st');
    now.querySelectorAll('.st').forEach(function (s, i) { if (old[i]) { old[i].className = s.className; old[i].textContent = s.textContent; } });
    el.classList.toggle('webbed', now.classList.contains('webbed'));
    el.classList.toggle('marked', now.classList.contains('marked'));
    if (now.classList.contains('dead')) el.classList.add('dead', 'now');
  }
  function animateFrame(f, prev, spots) {
    document.documentElement.style.setProperty('--sp', G.speed);
    var prevMap = byUid(prev), late = !!prev && hasImpact(f);
    var charge = f.note === 'attacco' ? f.charge || {} : {};
    // il fumo parte quando chi attacca è tornato al suo posto, e il segno arriva 3,7 secondi dopo
    (f.pow || []).forEach(function (w) {
      if (w.k !== 'mariute') return;
      w.to.forEach(function (x) {
        veil[x.uid] = (veil[x.uid] || 0) + x.lost;
        later(function () {
          delete veil[x.uid];
          var u = byUid(G.frames[G.fi])[x.uid]; if (u) showStats(u);
        }, (780 + BazarBeasts.SMOKE_MARK_MS) / G.speed);
      });
    });
    Object.keys(charge).forEach(function (uid) { charged(elOf(+uid), charge[uid]); });
    function changes() {
      if (prev) f.a.concat(f.b).forEach(function (u) {
        var el = elOf(u.uid), p = prevMap[u.uid]; if (!el) return;
        if (late) { showStats(u); if (charge[u.uid]) charged(el, charge[u.uid]); }
        if (!p) el.classList.add('spawn');
        else if (u.atk > p.atk || u.hp > p.hp) el.classList.add('buffed');
      });
    }
    if (!late) changes();
    (f.rise || []).forEach(function (r) {
      var was = prevMap[r.uid];
      riseFx(elOf(r.uid), r.why, !!was && was.hp <= 0);
    });
    var sp = G.speed, cw = cwNow;
    function hitFace(face) {
      if (!face) return;
      $('hpMe').textContent = Math.max(f.hpA, 0); $('hpFoe').textContent = Math.max(f.hpB, 0);
      var el = $(face.side === 0 ? 'hpMe' : 'hpFoe').parentNode, c = ctr(el);
      impact(c, '#ff5a4a', cw); shake(el, 400, 6); screenShake(Math.min(10, 3 + face.n / 2));
      floatText({ x: c.x, y: c.y + (face.side === 0 ? -20 : 34) }, '-' + face.n, '#ff5a4a', Math.round(cw * 0.45));
    }
    function lunge(a, ca, ct, dur) {
      var dx = ct.x - ca.x, dy = ct.y - ca.y, k = 0.8;
      a.style.zIndex = 20;
      if (a.animate) a.animate([
        { transform: 'translate(0,0) scale(1)', offset: 0 },
        { transform: 'translate(' + (-dx * 0.1) + 'px,' + (-dy * 0.1) + 'px) scale(1.06) rotate(' + (dx > 0 ? -4 : 4) + 'deg)', offset: 0.22 },
        { transform: 'translate(' + dx * k + 'px,' + dy * k + 'px) scale(1.14)', offset: 0.46 },
        { transform: 'translate(' + dx * k * 0.92 + 'px,' + dy * k * 0.92 + 'px) scale(1.1)', offset: 0.56 },
        { transform: 'translate(0,0) scale(1)', offset: 1 }
      ], { duration: dur, easing: 'ease-in-out' });
    }
    var dur = 780 / sp;
    // Firewall: si rompe quando arriva il colpo (chi attacca lo mostra quando è tornato al suo posto)
    (f.wall || []).forEach(function (uid) {
      var spot = cardSpot(uid); if (!spot || fallen(f, uid)) return;
      var ms = f.note !== 'attacco' ? BazarPowers.HIT : f.atk && f.atk.uid === uid ? 780 : 780 * 0.46;
      BazarBeasts.play($('fx'), 'wallbreak', spot, ms, sp);
    });
    if (f.note === 'attacco' && f.atk && f.tgt) {
      var a = elOf(f.atk.uid), t = elOf(f.tgt.uid);
      if (!a || !t) { changes(); return; }
      var ct = ctr(t);
      lunge(a, ctr(a), ct, dur);
      later(function () {
        var big = (f.dmg && f.dmg[f.tgt.uid] >= 6);
        impact(ct, big ? '#ff7a3a' : '#ffd25a', cw * (big ? 1.7 : 1.3));
        changes(); hitEffects(f, prevMap, dur * 0.54 + BazarPowers.HIT / sp); hitFace(f.face);
      }, dur * 0.46);
      // prima il colpo; quando la carta è tornata al suo posto parte l'abilità
      later(function () { playPowers(f.pow, null, false); }, dur);
    } else if (f.note === 'faccia' && f.atk) {
      var at = elOf(f.atk.uid); if (!at) return;
      var pill = ctr($(f.atk.side === 0 ? 'hpFoe' : 'hpMe').parentNode);
      lunge(at, ctr(at), pill, dur);
      later(function () { hitFace(f.face); }, dur * 0.46);
    } else if (f.note === 'fulmine' && f.tgt) {
      var ft = elOf(f.tgt.uid);
      if (ft) { spellFx('bolt', f.tgt.uid); later(function () { changes(); hitEffects(f, prevMap); }, 170 / sp); }
      else changes();
    } else if (f.note === 'inizio' && f.atk) {
      var cs = elOf(f.atk.uid);
      if (cs) cs.classList.add('cast');
      if (f.pow && f.pow.length) {
        playPowers(f.pow, spots, false);
        var lands = f.pow.some(function (w) { return w.k === 'gennaro'; }) ? BazarBeasts.NOVA_MS : f.pow.some(function (w) { return w.k === 'pierpaolo_down'; }) ? BazarBeasts.ROAR_MARK_MS : f.pow.some(function (w) { return w.k === 'roots'; }) ? BazarBeasts.ROOTS_MARK_MS : BazarPowers.HIT;
        later(function () { changes(); hitEffects(f, prevMap); }, lands / sp);
      } else if (late) changes();
    }
  }

  // ---------- disegno ----------
  var IC = {
    roll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 2v5h-5M6 22v-5h5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 8h-5v10H9V11H4z"/></svg>'
  };
  function monAt(z, i) { return z === 'b' ? G.me.board[i] : z === 'h' ? G.me.hand[i] : null; }
  function selCard() {
    var s = G.sel; if (!s) return null;
    if (s.z === 'x') return { u: s.u, where: '' };
    if (s.z === 'col') return { u: fresh(goldId(s.i)), where: T('coll') };
    if (s.z === 'book') return { u: fresh(bookCards(G.book)[s.i]), where: T('cards') };
    if (s.z === 'c') return { u: fresh(G.me.chr), where: T('character') };
    if (s.z === 'cf') return { u: fresh(G.ai.chr), where: foeName() };
    if (s.z === 's') { var a = G.me.shop.m[s.i]; return a ? { u: fresh(a), where: T('inShop') } : null; }
    if (s.z === 'p') { var b = G.me.shop.s[s.i]; return b ? { u: fresh(b), where: T('inShop') } : null; }
    if (s.z === 'f') { var f = G.ai.board[s.i]; return f ? { u: f, where: T('foe') } : null; }
    var u = monAt(s.z, s.i);
    return u ? { u: u, where: T(s.z === 'h' ? 'inHand' : 'onTable') } : null;
  }
  // il prezzo (o il guadagno) scritto tra parentesi diventa una moneta a destra
  function btn(a, label, cls, off) {
    label = label.replace(/^(.*?)\s*\((\+?\d+)[^)]*\)$/, '<span>$1</span><i class="pvc">$2</i>');
    return '<button data-a="' + a + '"' + (cls ? ' class="' + cls + '"' : '') + (off ? ' disabled' : '') + '>' + label + '</button>';
  }
  // ---------- scheda: sul telefono coricato, carta grande a sinistra e testo in grande a destra ----------
  var SHEET_ST = { it: ['Attacco', 'Scudo', 'Vita'], en: ['Attack', 'Shield', 'Health'], fr: ['Attaque', 'Bouclier', 'Vie'] };
  function sheetOn() { return innerWidth > innerHeight && innerHeight <= 520; }
  function sheetCw() { return Math.floor(Math.min((innerHeight - 8) / 1.5, innerWidth * 0.42)); }
  // i dati si leggono dalla carta gia' disegnata, cosi' vale anche per quelle del Mazzo
  // ---------- categoria: il riquadro con l'abilità, sotto quella della creatura ----------
  var FAM_TXT = {
    it: { on: 'Attivo: ', atk: '+1 attacco', def: '+1 scudo', heal: 'le ferite recuperano 1 vita',
      fantasma: 'Con un Fantasma in campo la Pozione cura 2 PV in più.',
      mostro: ['Su un Mostro la Lama affilata dà +1 in più.', 'Su un Mostro la Lama affilata dà +2 in più.'],
      insetto: 'Su un Insetto lo Scudo di pietra dà +1 in più.',
      notte: 'Con una creatura Notte in campo il Fulmine fa 2 danni in più.',
      luce: ['Con una creatura Luce in campo la Meteora fa 1 danno in più. A fine scontro ogni Luce ancora viva ti ridà 1 PV.', 'Con una creatura Luce in campo la Meteora fa 1 danno in più. A fine del tuo turno ogni Luce ti ridà 1 PV.'],
      bestia: 'Quando una Bestia cade, le altre hanno +1 attacco (massimo 2). Su una Bestia la Piuma di fenice dà 2 vita in più.',
      pianta: ['Con 2 Piante in campo, a fine giro quelle ferite recuperano 1 vita. Con una Pianta il Gelo toglie 2 attacco in più.', 'Con 2 Piante in campo, quella ferita che sopravvive a uno scambio recupera 1 vita. Con una Pianta il Gelo toglie 2 attacco in più.'],
      viandante: 'Con 2 Viandanti diversi in campo, ognuno ha +1 scudo.',
      robot: 'Con 2 Robot diversi in campo, ognuno ha +1 attacco.' },
    en: { on: 'Active: ', atk: '+1 attack', def: '+1 shield', heal: 'wounds recover 1 health',
      fantasma: 'With a Ghost on the field the Potion heals 2 more.',
      mostro: ['On a Monster the Sharp Blade gives +1 more.', 'On a Monster the Sharp Blade gives +2 more.'],
      insetto: 'On an Insect the Stone Shield gives +1 more.',
      notte: 'With a Night creature on the field Lightning deals 2 more damage.',
      luce: ['With a Light creature on the field Meteor deals 1 more damage. After the fight each Light survivor gives you back 1 health.', 'With a Light creature on the field Meteor deals 1 more damage. At the end of your turn each Light gives you back 1 health.'],
      bestia: 'When a Beast falls, the others get +1 attack (up to 2). On a Beast the Phoenix Feather gives 2 more health.',
      pianta: ['With 2 Plants on the field, wounded ones recover 1 health at the end of a round. With a Plant, Frost removes 2 more attack.', 'With 2 Plants on the field, a wounded one that survives an exchange recovers 1 health. With a Plant, Frost removes 2 more attack.'],
      viandante: 'With 2 different Wanderers on the field, each has +1 shield.',
      robot: 'With 2 different Robots on the field, each has +1 attack.' },
    fr: { on: 'Actif : ', atk: '+1 en attaque', def: '+1 de bouclier', heal: 'les blessures récupèrent 1 PV',
      fantasma: 'Avec un Fantôme en jeu, la Potion soigne 2 PV de plus.',
      mostro: ['Sur un Monstre, la Lame affûtée donne +1 de plus.', 'Sur un Monstre, la Lame affûtée donne +2 de plus.'],
      insetto: 'Sur un Insecte, le Bouclier de pierre donne +1 de plus.',
      notte: 'Avec une créature Nuit en jeu, la Foudre fait 2 dégâts de plus.',
      luce: ['Avec une créature Lumière en jeu, le Météore fait 1 dégât de plus. Après le combat, chaque Lumière en vie te rend 1 PV.', 'Avec une créature Lumière en jeu, le Météore fait 1 dégât de plus. À la fin de ton tour, chaque Lumière te rend 1 PV.'],
      bestia: 'Quand une Bête tombe, les autres gagnent +1 en attaque (2 au plus). Sur une Bête, la Plume de phénix donne 2 PV de plus.',
      pianta: ['Avec 2 Plantes en jeu, les blessées récupèrent 1 PV en fin de tour. Avec une Plante, le Gel retire 2 en attaque de plus.', 'Avec 2 Plantes en jeu, la blessée qui survit à un échange récupère 1 PV. Avec une Plante, le Gel retire 2 en attaque de plus.'],
      viandante: 'Avec 2 Voyageurs différents en jeu, chacun a +1 de bouclier.',
      robot: 'Avec 2 Robots différents en jeu, chacun a +1 en attaque.' }
  };
  // i dati si leggono dalla carta disegnata; data-team sono le creature in campo dalla sua parte
  function famHTML(card) {
    var f = card && card.classList.contains('mon') && CATS.filter(function (c) { return c[0] !== 'spell' && card.classList.contains(c[0]); })[0];
    if (!f) return '';
    var fam = f[0], x = FAM_TXT[LANG], txt = x[fam];
    if (typeof txt !== 'string') txt = txt[card.closest('.dk-shade') ? 1 : 0];
    var mates = (card.getAttribute('data-team') || '').split(',').filter(function (c) { return D[c + '_1'] && D[c + '_1'].fam === fam; });
    var kinds = mates.filter(function (c, i) { return mates.indexOf(c) === i; }).length;
    var on = fam === 'robot' && kinds > 1 ? x.atk : fam === 'viandante' && kinds > 1 ? x.def : fam === 'pianta' && mates.length > 1 ? x.heal : '';
    return '<div class="fam" style="--fc:' + CAT_GLOW[fam] + '"><b><img src="img/cat_' + CAT_FILE[fam] + '.webp" alt="">' + esc(T(f[1])) + '</b><p>' + esc(txt) + '</p>' +
      (on ? '<em>\u25CF ' + esc(x.on + on) + '</em>' : '') + '</div>';
  }
  // la squadra in campo di questa carta (vuota se è in mano o dal mercante)
  function boardOf(uid) {
    var fr = G.phase !== 'wait' && G.frames && G.frames[G.fi];
    var boards = fr ? [fr.a, fr.b] : G.me ? [G.me.board] : [];
    return boards.filter(function (l) { return l.some(function (c) { return c.uid === uid; }); })[0] || [];
  }
  function teamOf(uid) { return boardOf(uid).filter(function (c) { return c.hp > 0; }).map(function (c) { return D[c.id].chr; }).join(','); }
  // la carta aperta mostra gli stessi bonus di quella sul tavolo
  function bonusOf(u) {
    if (D[u.id].kind === 'spell') return mySpell(u.id);
    // nello scontro i numeri li hanno già dentro: sommarli di nuovo li conterebbe due volte
    if (G.phase === 'battle' || G.phase === 'result' || !G.me) return {};
    // la carta può essere mia o dell'avversario; quella aperta in attesa è una copia e si cerca per numero
    var b = [G.me.board, G.ai && G.ai.board].filter(function (l) { return l && l.indexOf(u) >= 0; })[0] ||
      (G.me.board.some(function (x) { return x.uid === u.uid; }) ? G.me.board : null);
    return b ? { sync: E.sync(b, u), aura: E.aura(b, u) } : {};
  }
  function mySpell(id) { return G.me ? { val: E.spellValue(G.me, id) } : {}; }
  // la magia che stai mirando e il mostro che la riceve: l'etichetta solo se con lui vale di più
  function gets(u) {
    if (!G.aim || G.aim.side !== 'own' || G.aim.power) return '';
    var id = G.aim.shop !== undefined ? G.me.shop.s[G.aim.shop] : G.me.hand[G.aim.hi] && G.me.hand[G.aim.hi].id;
    if (!id) return '';
    var v = E.spellValue(G.me, id, u);
    if (v <= E.spellValue(G.me, id)) return '';
    var chr = D[id].chr;
    return chr === 'blade' ? '+' + v + ' ATK' : chr === 'stone' ? '+' + v + ' DEF' : v + ' HP';
  }
  function merge(a, b) { for (var k in b) a[k] = b[k]; return a; }
  // senza la scheda di fianco (tablet, computer) il riquadro sta sotto la carta
  function placeFam(card) {
    var old = $('pvfam');
    if (old) old.parentNode.removeChild(old);
    var html = famHTML(card);
    if (!html) return;
    var box = document.createElement('div');
    box.id = 'pvfam'; box.innerHTML = html;
    $('pv').insertBefore(box, $('pvside'));
  }

  function sheetHTML(card) {
    var q = function (s) { var e = card.querySelector(s); return e ? e.textContent : ''; };
    var st = ['.st.a', '.st.r', '.st.h'].map(function (s, i) {
      var e = card.querySelector(s);
      return e ? '<span class="' + e.className.replace('st ', '') + '"><b>' + esc(e.textContent) + '</b><small>' + SHEET_ST[LANG][i] + '</small></span>' : '';
    }).join('');
    var mana = card.classList.contains('mana'), sub = card.classList.contains('mon') || mana ? q('.lv') : q('.foot') || q('.lv');
    return '<h3>' + esc(q('.nm')) + '</h3><h4>' + esc(sub) + '</h4><p class="sx">' + esc(q('.ds')) + '</p>' + famHTML(card) + (st ? '<div class="sst">' + st + '</div>' : '');
  }
  // il testo dell'abilita' parte grande e si stringe solo se la colonna non ci sta
  function fitSheet(column) {
    var p = column && column.querySelector('.sx'); if (!p) return;
    var fs = 21; p.style.fontSize = fs + 'px';
    while (fs > 13 && column.scrollHeight > column.clientHeight) { fs -= 0.5; p.style.fontSize = fs + 'px'; }
  }
  // giostra: carta scelta grande al centro, le vicine in ombra, frecce ai lati
  function carousel(i, n, card) {
    var side = function (d) { return '<div class="nb" data-side="' + d + '">' + card((i + d + n) % n, false) + '</div>'; };
    return '<button class="ico ar" data-side="-1" aria-label="\u25C0">\u25C0</button>' + side(-1) + '<div class="main">' + card(i, true) + '</div>' + side(1) + '<button class="ico ar" data-side="1" aria-label="\u25B6">\u25B6</button>';
  }
  // rotazione della giostra: ogni carta parte dal posto che aveva e gira fino al nuovo
  function turnCarousel(id, dir, redraw) {
    var els = function () { return [].slice.call($(id).querySelectorAll('.nb,.main')); };
    var rect = function (e) { return e.firstElementChild.getBoundingClientRect(); };
    if (!document.body.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) { redraw(); return; }
    var old = els(), was = old.map(rect), out = old[dir > 0 ? 0 : 2], gone = was[dir > 0 ? 0 : 2], ghost = out.cloneNode(true);
    redraw();
    var now = els(), ease = 'cubic-bezier(.3,.7,.25,1)', time = 450;
    var spin = function (x, y, k, deg) { return 'perspective(900px) translate(' + x + 'px,' + y + 'px) rotateY(' + deg + 'deg) scale(' + k + ')'; };
    var alpha = function (i) { return i === 1 ? 1 : 0.4; };
    now.forEach(function (e, i) {
      var to = rect(e), from = was[i + dir], x, y = 0, k = 0.7, a = 0;
      if (!to.width) return;
      if (from && from.width) {
        x = from.left + from.width / 2 - to.left - to.width / 2; y = from.top + from.height / 2 - to.top - to.height / 2;
        k = from.width / to.width; a = alpha(i + dir);
      } else x = dir * to.width * 0.7;
      e.style.position = 'relative'; e.style.zIndex = i === 1 ? 2 : 1;
      e.animate([{ transform: spin(x, y, k, 0), opacity: a }, { transform: spin(x / 2, y / 2, (k + 1) / 2, -dir * 38), opacity: (a + alpha(i)) / 2, offset: 0.45 }, { transform: spin(0, 0, 1, 0), opacity: alpha(i) }], { duration: time, easing: ease });
    });
    if (!gone.width) return;
    // la carta che esce gira via dal bordo
    ghost.firstElementChild.style.setProperty('--cw', gone.width + 'px');
    ghost.style.cssText = 'position:fixed;z-index:71;pointer-events:none;left:' + gone.left + 'px;top:' + gone.top + 'px';
    document.body.appendChild(ghost);
    ghost.animate([{ transform: spin(0, 0, 1, 0), opacity: 0.4 }, { transform: spin(-dir * gone.width * 0.6, 0, 0.7, -dir * 60), opacity: 0 }], { duration: time * 0.7, easing: ease, fill: 'forwards' });
    setTimeout(function () { ghost.remove(); }, time * 0.7);
  }
  function renderPreview() {
    var pv = $('pv'), sc = selCard();
    if (!sc) { pv.classList.remove('show', 'browse'); $('pvcard').innerHTML = ''; return; }
    var u = sc.u, d = D[u.id], s = G.sel, m = G.me;
    // carta aperta durante lo scontro: non si ridisegna a ogni mossa
    if (s.z === 'x' && s.shown && pv.classList.contains('show')) return;
    s.shown = true;
    // carta grande con i tasti sotto; solo sul telefono coricato i tasti vanno di fianco
    var side = sheetOn();
    var cw = side ? sheetCw() : Math.floor(Math.max(120, Math.min(innerWidth * 0.88, (innerHeight - 160) / 1.5, 560)));
    pv.classList.toggle('sheetview', side);
    var browsing = s.z === 'col' || s.z === 'book';
    pv.classList.toggle('browse', browsing);
    $('pvhead').textContent = $('pvn').textContent = '';
    if (browsing) {
      var col = s.z === 'col', ids = col ? null : bookCards(G.book), n = col ? E.MONSTERS.length : ids.length;
      if (!side) cw = Math.floor(Math.max(110, Math.min((innerHeight - 56) / 1.5, innerWidth < 600 ? innerWidth - 150 : (innerWidth - 200) / 2.7, 440)));
      pv.style.setProperty('--ccw', cw + 'px');
      $('pvcard').innerHTML = carousel(s.i, n, function (k) { var id = col ? goldId(k) : ids[k]; return cardHTML(fresh(id), { locked: col && COLL.indexOf(D[id].chr) < 0 }); });
      $('pvn').textContent = (s.i + 1) + ' / ' + n;
    } else $('pvcard').innerHTML = cardHTML(u, merge(bonusOf(u), { cw: cw, team: teamOf(u.uid) }));
    var info = [];
    if (d.kind === 'mon' && u.hp < u.max) info.push(T('hpNow', { a: u.hp, b: u.max }));
    var b = '';
    if (browsing) b += '';
    else if (s.z === 's') {
      var poor = m.gold < E.costOf(u.id);
      var price = ' (' + E.costOf(u.id) + ')';
      b += btn('buy', T('buyHand') + price, 'pri', poor || m.hand.length >= E.MAX_HAND) + btn('buyt', T('buyTable') + price, 'pri', poor || m.board.length >= E.MAX_BOARD);
    } else if (s.z === 'p') {
      var cost = E.costOf(u.id), full = m.hand.length >= E.MAX_HAND, short = m.gold < cost;
      if (E.spellTarget(u.id) === 'enemy') { b += btn('buy', T('buy', { n: coins(cost) }), 'pri', short || full); info.push(T('boltLater')); }
      else b += btn('usenow', T('useNow', { n: coins(cost) }), 'pri', short || (d.chr === 'potion' ? m.hp >= E.START_HP : !m.board.length)) + btn('buy', T('buyHand') + ' (' + cost + ')', '', short || full);
    }
    else if (s.z === 'h' || s.z === 'b') {
      if (d.kind === 'mon') {
        if (G.phase === 'recruit') {
          if (s.z === 'h') b += btn('place', T('place'), 'pri', m.board.length >= E.MAX_BOARD);
          if (E.evolveParts(m, u)) b += btn('evolve', T(d.tier === E.MAX_LEVEL ? 'goldBtn' : 'evolve', { n: E.evolveCost(m, u) }), 'pri', m.gold < E.evolveCost(m, u));
          if (m.chr === 'condottiero') {
            var soon = m.maxGold < E.CHARS[m.chr].from + 2;
            b += btn('boost', T(soon ? 'boostSoon' : m.usedPower ? 'used' : 'boost'), 'act', soon || m.usedPower || m.gold < E.CHARS[m.chr].cost);
          }
        }
      } else if (E.spellTarget(u.id) === 'enemy' && G.phase === 'recruit') info.push(T('boltLater'));
      else b += btn('use', T('use'), 'pri');
      if (G.phase === 'recruit') b += btn('sell', T('sell'), 'sell');
      // la vendita si conferma: al posto dei tasti restano solo sì e annulla
      if (G.phase === 'recruit' && s.ask) { b = btn('sell', T('sellYes'), 'sell') + btn('keepit', T('keepIt'), 'pri'); info = [T('sellAsk')]; }
    }
    $('pvtxt').innerHTML = info.join(' ');
    $('pvtxt').hidden = !info.length;
    $('pvbtns').innerHTML = b;
    pv.classList.add('show');
    fitNames(); fitDesc();
    var sheet = $('pvsheet');
    // si crea qui: cosi' vale anche per le pagine nelle altre lingue rimaste in memoria
    if (!sheet) { sheet = document.createElement('div'); sheet.id = 'pvsheet'; $('pvside').insertBefore(sheet, $('pvside').firstChild); }
    var shown = side && $('pvcard').querySelector(browsing ? '.main .card' : '.card');
    sheet.innerHTML = !shown ? '' : sheetHTML(shown) + (browsing ? '<div class="snav"><button class="ico" data-side="-1" aria-label="\u25C0">\u25C0</button><span>' + $('pvn').textContent + '</span><button class="ico" data-side="1" aria-label="\u25B6">\u25B6</button></div>' : '');
    placeFam(side ? null : $('pvcard').querySelector(browsing ? '.main .card' : '.card'));
    fitSheet($('pvside'));
  }
  function startText() { return !N ? T(firstSide() === 0 ? 'youStart' : 'foeStart') : O(firstSide() === 0 ? 'youStart' : 'foeStart', { name: N.name }); }
  function detailHTML() {
    if (G.phase === 'pick' || G.phase === 'mode') return '';
    if (G.aim) return '<b>' + T({ enemy: 'aimEnemy', own: 'aimOwn', heal: 'aimHeal' }[G.aim.side]) + '</b>';
    if (G.phase === 'prep') return '<b>' + T('prepTitle') + '</b><br><span class="k">' + T('prepHelp') + ' ' + startText() + '</span>';
    if (G.phase === 'wait') return '<b>' + O('waitFor', { name: esc(N.name) }) + '</b>';
    if (G.phase === 'battle') return '<b>' + T('fighting') + '</b><br><span class="k">' + startText() + '</span>';
    if (G.phase === 'result') {
      var r = G.res;
      var rep = T('report', { d: r.hits[1], r: r.hits[0] });
      if (LANG === 'it') rep = rep.replace(/\b1 danni\b/, '1 danno').replace(/subiti 1$/, 'subito 1');
      return '<b>' + rep + '</b><br><span class="k">' + T('teamBack') + '</span>';
    }
    return '';
  }
  // monetine: quelle appena spese cadono una dopo l'altra
  var coinsWas = null, coinsKey = '';
  function renderCoins() {
    var box = $('coins'), m = G.me;
    if (!m || G.phase !== 'recruit') { box.innerHTML = ''; coinsKey = ''; coinsWas = null; return; }
    var key = G.turn + ':' + m.gold + '/' + m.maxGold + LANG;
    if (key === coinsKey) return;
    var was = coinsWas && coinsWas.turn === G.turn ? coinsWas.gold : m.gold, spent = was - m.gold, all = Math.max(m.maxGold, m.gold, was), h = '';
    for (var i = 0; i < all; i++) {
      var out = i >= m.gold && i < was, got = i >= was && i < m.gold;
      h += '<i class="coin' + (i < m.gold ? '' : ' off') + (out ? ' out' : '') + (got ? ' got' : '') + '"' + (out ? ' style="animation-delay:' + (was - 1 - i) * 90 + 'ms"' : '') + '></i>';
    }
    box.innerHTML = '<div class="num' + (spent ? ' pop' : '') + '"><b>' + m.gold + '</b><span>' + T('coins') + '</span>' + (spent > 0 ? '<em>\u2212' + spent + '</em>' : '') + '</div><div class="purse">' + h + '</div>';
    coinsKey = key; coinsWas = { turn: G.turn, gold: m.gold };
  }
  function buttonsHTML() {
    var h = '', m = G.me;
    if (G.phase === 'pick' || G.phase === 'mode' || G.phase === 'wait' || G.incoming) return '';
    if (G.aim) return (G.aim.side === 'heal' ? btn('self', T('self'), 'pri', m.hp >= E.START_HP) : '') + btn('cancel', T('cancel'));
    if (G.phase === 'prep') return btn('start', T('start'), 'go');
    if (G.phase === 'battle') return btn('speed', T('speed') + ' x' + G.speed) + btn('skip', T('skip'));
    if (G.phase === 'result') return G.done ? '' : btn('next', T('next'), 'go', !!N && N.waiting === 'next');
    h += btn('roll', IC.roll + T('roll'), '', m.gold < E.ROLL_COST);
    h += btn('freeze', IC.lock + T(m.frozen ? 'isFrozen' : 'freeze'), m.frozen ? 'on' : '');
    h += m.tier < E.MAX_TIER ? btn('up', IC.up + T('tavern') + ' ' + m.tier + ' \u2192 ' + (m.tier + 1) + ' (' + m.upgradeCost + ')', '', m.gold < m.upgradeCost) : btn('up', T('tavern') + ' ' + m.tier, '', true);
    if (m.chr === 'guaritrice') h += btn('heal', T(m.usedPower ? 'used' : 'heal'), '', m.usedPower || m.gold < 1 || m.hp >= E.START_HP);
    h += btn('fight', T('fight'), 'go');
    return h;
  }
  function lab(t) { return '<p class="lab">' + t + '</p>'; }
  function isAim(side) { return !!G.aim && G.aim.side === side; }
  function sel(z, i) { return !!(G.sel && G.sel.z === z && G.sel.i === i); }
  function myRow(z) {
    var m = G.me, list = z === 'b' ? m.board : m.hand;
    return list.map(function (u, i) {
      var d = D[u.id];
      return cardHTML(u, { small: true, z: z, i: i, val: d.kind === 'spell' ? E.spellValue(m, u.id) : undefined, gets: z === 'b' ? gets(u) : '', sel: sel(z, i) || (G.aim && G.aim.hi === i && z === 'h'),
        aim: d.kind === 'mon' && (isAim('own') || (isAim('heal') && z === 'b' && u.hp < u.max)), aura: z === 'b' ? E.aura(m.board, u) : 0, sync: z === 'b' ? E.sync(m.board, u) : 0, dim: G.phase === 'prep' && z === 'h' && d.kind === 'mon',
        evo: G.phase === 'recruit' && !!E.evolveParts(m, u) && m.gold >= E.evolveCost(m, u) });
    }).join('');
  }
  function render() {
    var m = G.me, a = G.ai, st = $('stage'), h = '', f = null;
    document.documentElement.lang = LANG;
    var shopping = !!m && G.phase === 'recruit';
    var duel = !!m && (G.phase === 'prep' || G.phase === 'wait' || G.phase === 'battle' || G.phase === 'result');
    document.body.classList.toggle('duel', duel);
    document.body.classList.toggle('home', G.phase === 'mode');
    document.body.classList.toggle('tavern', G.phase === 'recruit');
    $('nmFoe').textContent = duel ? NM[LANG][a.chr] : '';
    $('lvFoe').textContent = !duel ? '' : foeName() + (N ? '' : ' \u00b7 ' + LV[LANG][G.level]);
    $('gear').setAttribute('aria-label', MENU[LANG].title);
    document.body.classList.toggle('picking', G.phase === 'pick' || G.phase === 'mode');
    document.body.classList.toggle('sheetpick', G.phase === 'pick' && sheetOn());
    if (m) {
      $('porMe').src = 'img/face_' + m.chr + '.webp'; $('porMe').alt = NM[LANG][m.chr];
      $('nmMe').textContent = NM[LANG][m.chr];
      if (duel) { $('porFoe').src = 'img/face_' + a.chr + '.webp'; $('porFoe').alt = NM[LANG][a.chr]; }
    }
    var info = function (one, two) { $('info').innerHTML = '<span>' + one + '</span>' + (two ? '<span>' + two + '</span>' : '') + (N && N.matched ? '<span id="clock">' + (N.deadline ? clockText(Math.max(0, Math.ceil((N.deadline - Date.now()) / 1000))) : '') + '</span>' : ''); };
    if (G.phase === 'mode') {
      info(T('title'));
      var tile = function (mode, pic, name) { return '<button class="tile" data-mode="' + mode + '">' + pic + '<span' + (mode === 'deck' ? ' style="flex-direction:column"' : '') + '>' + name + '</span></button>'; };
      var mini = function (id) { return '<i>' + cardHTML(fresh(id), { small: true, cw: 112 }) + '</i>'; };
      h = '<div id="mm"><div class="mmrow"><div id="modes">' + lab(O('vsTitle')) + ['cpu', 'online', 'invite'].map(function (k) {
        var sub = k === 'cpu' ? O('cpuSub') : k === 'online' ? '<span id="onlineCount">' + onlineText() + '</span>' : S.summary() || O('inviteSub');
        var n = k === 'invite' ? S.pending() : 0;
        return '<button class="go" data-mode="' + k + '">' + O(k) + '<small>' + sub + '</small>' + (n ? '<i class="dot">' + n + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="side">' +
        tile('deck', '<i>' + DK.pic(70) + '</i>', DK.label() + '<small class="dk-name">' + DK.name() + '</small>') +
        tile('book', mini('ciro_1'), T('cards')) +
        tile('badges', '<img src="img/badge_online_3.webp" alt="">', T('badges')) +
        '</div></div><div class="acc"><span>' + S.account() + '</span><button data-mode="board">' + S.text('board') + '</button></div></div>';
    } else if (G.phase === 'pick') {
      // contro la CPU la difficolta' sta in alto al posto del titolo; con la scheda va di fianco alla carta
      var levels = '<div id="toplv">' + E.LEVELS.map(function (l) { return '<button data-level="' + l + '"' + (l === LEVEL ? ' class="on"' : '') + '>' + LV[LANG][l] + '</button>'; }).join('') + '</div>';
      var car = '<div class="car" id="pickcar">' + carousel(G.pickI || 0, CHARS.length, function (k) { return cardHTML(fresh(CHARS[k])); }) + '</div>';
      var head = N ? esc(O('against', { name: N.name })) : levels;
      if (!sheetOn()) { info(head); h = car + btn('choose', T('choose'), 'go pri'); }
      else {
        // il titolo online (con il tempo) sta nella scheda: in alto restano solo i tasti
        $('info').innerHTML = '';
        h = car + '<div id="pickside">' + (N ? '<div class="vsline">' + head + (N.matched ? ' <span id="clock">' + (N.deadline ? clockText(Math.max(0, Math.ceil((N.deadline - Date.now()) / 1000))) : '') + '</span>' : '') + '</div>' : '') +
          '<div id="picksheet"></div>' + (N ? '' : levels) + '<div class="snav"><button class="ico" data-side="-1" aria-label="\u25C0">\u25C0</button>' + btn('choose', T('choose'), 'go pri') +
          '<button class="ico" data-side="1" aria-label="\u25B6">\u25B6</button></div></div>';
      }
    } else {
      $('hpMe').textContent = Math.max(m.hp, 0);
      $('hpFoe').textContent = Math.max(a.hp, 0);
    }
    if (G.phase === 'wait') {
      info(T('turn') + ' ' + G.turn);
      var still = function (list, board) { return list.map(function (u) { return cardHTML(u, { small: true, aura: board ? E.aura(board, u) : 0, sync: board ? E.sync(board, u) : 0 }); }).join('') || '<div class="slot"></div>'; };
      h += lab(T('table')) + '<div class="row boardrow">' + still(m.board, m.board) + '</div>' + lab(T('hand')) + '<div class="row handrow">' + still(m.hand) + '</div>';
    } else if (G.phase === 'recruit') {
      info(T('turn') + ' ' + G.turn);
      h += lab(T('shop') + (typeof m.fam === 'string' ? ' \u00b7 ' + famName(m.fam) : '') + (m.frozen ? T('frozen') : '')) + '<div class="row shoprow">';
      m.shop.m.forEach(function (id, i) { h += cardHTML(fresh(id), { small: true, z: 's', i: i, cost: E.costOf(id), sel: sel('s', i) }); });
      m.shop.s.forEach(function (id, i) { h += cardHTML(fresh(id), { small: true, val: E.spellValue(m, id), z: 'p', i: i, cost: E.costOf(id), sel: sel('p', i) }); });
      h += '</div>' + lab(T('table') + ' (' + m.board.length + '/' + E.MAX_BOARD + ')') + '<div class="row boardrow">' + myRow('b');
      for (var i = m.board.length; i < E.MAX_BOARD; i++) h += '<div class="slot"></div>';
      h += '</div>' + lab(T('hand') + ' (' + m.hand.length + '/' + E.MAX_HAND + ')') + '<div class="row handrow">' + (myRow('h') || '<div class="slot"></div>') + '</div>';
    } else if (G.phase === 'prep') {
      info(T('turn') + ' ' + G.turn);
      h += lab(foeName() + ' \u00b7 ' + NM[LANG][a.chr]) + '<div class="row foerow">' +
        a.board.map(function (u, i) { return cardHTML(u, { small: true, z: 'f', i: i, aim: isAim('enemy') && u.hp > 0, aura: E.aura(a.board, u), sync: E.sync(a.board, u) }); }).join('') + '</div>' + lineHTML();
      h += '<div class="row boardrow">' + myRow('b') + '</div>' + lab(T('hand')) + '<div class="row handrow">' + (myRow('h') || '<div class="slot"></div>') + '</div>';
    } else if (G.phase === 'battle' || G.phase === 'result') {
      info(T('turn') + ' ' + G.turn);
      f = prune(G.frames[G.fi]);
      var hit = G.animate && f.face && G.fi > 0 ? G.frames[G.fi - 1] : f;
      $('hpMe').textContent = Math.max(hit.hpA, 0); $('hpFoe').textContent = Math.max(hit.hpB, 0);
      var was = G.animate && G.fi > 0 && hasImpact(f) ? byUid(G.frames[G.fi - 1]) : {};
      var rowHTML = function (units) {
        return '<div class="row boardrow">' + units.map(function (u) { return cardHTML(was[u.uid] || u, { small: true }); }).join('') + '</div>';
      };
      h += lab(foeName() + ' \u00b7 ' + NM[LANG][a.chr]) + rowHTML(f.b) + lineHTML() + rowHTML(f.a) + lab(T('you') + ' \u00b7 ' + NM[LANG][m.chr]);
    }
    if (N && !G.done && (G.phase === 'wait' || (G.phase === 'result' && N.waiting === 'next'))) h += '<div id="waiting"><b><i></i>' + O('waitFor', { name: esc(N.name) }) + '</b></div>';
    // dove stanno le creature che danno punti vita, anche quelle che stanno per sparire
    var gift = f && G.phase === 'battle' && G.animate && f.gift && f.gift.length ? f.gift : null;
    var giftAt = gift && gift.map(function (x) { var e = elOf(x.uid); return e && e.getBoundingClientRect(); });
    // chi agisce può sparire con il nuovo disegno: si segna dov'era
    var spots = f && G.phase === 'battle' && G.animate ? powSpots(f.pow) : null;
    st.innerHTML = h;
    renderCollection();
    renderBook();
    renderPreview();
    $('detail').innerHTML = detailHTML();
    renderCoins();
    $('btns').innerHTML = buttonsHTML();
    fit();
    if (f && G.phase === 'battle' && G.animate && G.fi === 0 && G.openFx) {
      var open = G.openFx; G.openFx = null;
      later(function () { open.forEach(function (x) { spellFx(x[0], x[1], null, 0, x[2]); }); }, 60);
    }
    if (f && G.phase === 'battle' && G.animate) animateFrame(f, G.fi > 0 ? G.frames[G.fi - 1] : null, spots);
    // le cure al giocatore volano insieme ai punti vita
    if (spots && f.pow) playPowers(f.pow, spots, true);
    if (G.phase === 'recruit' || G.phase === 'prep') flushPow();
    if (gift) [0, 1].forEach(function (side) {
      var list = [];
      gift.forEach(function (x, i) { var e = elOf(x.uid); if (x.side === side && (e || giftAt[i])) list.push({ el: e, rect: giftAt[i], n: x.n, lit: x.lit }); });
      if (list.length) lifeFly(list, $(side === 0 ? 'hpMe' : 'hpFoe'), Math.max(0, side === 0 ? f.hpA : f.hpB));
    });
  }
  function fitNames() {
    var els = document.querySelectorAll('.nm span');
    for (var i = 0; i < els.length; i++) {
      var s = els[i], box = s.parentNode; s.style.transform = '';
      var w = s.scrollWidth, bw = box.clientWidth;
      if (w > bw * 0.94 && bw > 0) s.style.transform = 'scale(' + (bw * 0.94 / w).toFixed(3) + ')';
    }
  }
  function fitDesc() {
    var els = document.querySelectorAll('.ds');
    for (var i = 0; i < els.length; i++) {
      var e = els[i], cwc = e.closest('.card').offsetWidth, fs = cwc * 0.056, min = cwc * (e.closest('.card').classList.contains('gold') ? 0.022 : 0.032);
      e.style.fontSize = fs + 'px';
      while (fs > min && (e.firstChild.offsetHeight > e.clientHeight || e.scrollWidth > e.clientWidth + 0.5)) { fs -= 0.4; e.style.fontSize = fs + 'px'; }
    }
  }
  function fit() {
    var st = $('stage'), root = document.documentElement.style;
    root.setProperty('--H', innerHeight + 'px');
    var land = innerWidth / innerHeight >= 1.5 || (innerWidth > innerHeight && innerWidth >= 700);
    document.body.classList.toggle('narrow', innerWidth < 520);
    // telefono coricato: la barra in alto passa nella colonna di destra
    document.body.classList.toggle('side', innerWidth > innerHeight && innerHeight <= 520 && G.phase !== 'pick' && G.phase !== 'mode');
    if (G.phase === 'mode') {
      var mm = $('mm');
      if (mm) { mm.style.zoom = 1; var md = $('modes'), first = md.querySelector('button'); mm.querySelector('.side').style.paddingTop = (first.offsetTop - md.offsetTop) + 'px';
        // la larghezza vera e' quella di #app tolti i margini: #stage si allarga insieme a un menu troppo grande
        var cs = getComputedStyle($('app')), wide = $('app').clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        mm.style.zoom = Math.min(1.4, (Math.min(st.clientWidth, wide) - 16) / mm.offsetWidth, (st.clientHeight - 12) / mm.offsetHeight).toFixed(3); }
      setTimeout(function () { fitNames(); fitDesc(); }, 0); return;
    }
    var u = Math.max(1, Math.min(1.6, Math.min(innerWidth / 1000, innerHeight / 760)));
    root.setProperty('--u', u.toFixed(2));
    var sw = st.clientWidth - 12, best = null, opts = [], cw;
    if (G.phase === 'pick' && sheetOn()) {
      root.setProperty('--ccw', sheetCw() + 'px');
      var ps = $('picksheet'), shown = st.querySelector('#pickcar .main .card');
      if (ps && shown) { ps.innerHTML = sheetHTML(shown); fitSheet($('pickside')); }
      setTimeout(function () { fitNames(); fitDesc(); }, 0); return;
    }
    if (G.phase === 'pick') {
      var room = st.clientHeight - 96;
      cw = Math.floor(Math.max(110, Math.min(room / 1.5, innerWidth < 600 ? sw - 140 : (sw - 200) / 2.7, 360)));
      root.setProperty('--ccw', cw + 'px');
      setTimeout(function () { fitNames(); fitDesc(); }, 0); return;
    } else {
      var recruit = G.phase === 'recruit', prep = G.phase === 'prep';
      var used = 0, labs = st.querySelectorAll('.lab,.midline');
      for (var q = 0; q < labs.length; q++) used += labs[q].getBoundingClientRect().height;
      var sh = st.clientHeight - used - 8;
      var cap = Math.min(land ? 220 : 190, innerHeight * 0.3 + 60);
      var hn = Math.max(1, G.me.hand.length), bn = recruit ? E.MAX_BOARD : Math.max(1, G.me.board.length, G.ai.board.length);
      if (G.phase === 'battle' || G.phase === 'result') bn = Math.max(1, G.frames[0].a.length, G.frames[0].b.length);
      // in orizzontale ogni fila resta su una riga sola
      (land ? [7] : [7, 5, 4]).forEach(function (bc) {
        (recruit ? (land ? [6] : [6, 3]) : [0]).forEach(function (sc) {
          var rows = recruit ? Math.ceil(6 / sc) + Math.ceil(bn / bc) + Math.ceil(hn / bc) : 2 * Math.ceil(bn / bc) + (prep ? Math.ceil(hn / bc) : 0);
          var maxc = Math.max(recruit ? sc : 1, Math.min(bc, Math.max(bn, prep || recruit ? hn : 1)));
          opts.push({ cw: Math.min(sw / (maxc * 1.09 + (recruit ? 0.2 : 0)), sh / (rows * 1.17), cap), bc: bc, sc: sc, rows: rows });
        });
      });
      opts.forEach(function (o) { if (!best || o.cw > best.cw) best = o; });
      opts.forEach(function (o) { if (o.cw >= best.cw * 0.85 && o.rows < best.rows) best = o; });
      cw = Math.max(40, Math.floor(best.cw));
      root.setProperty('--cw', cw + 'px');
      var gap = cw * 0.07, w = function (n) { return Math.ceil(n * (cw + gap) + 4) + 'px'; };
      var rows2 = st.querySelectorAll('.boardrow,.handrow,.foerow');
      for (var i = 0; i < rows2.length; i++) rows2[i].style.maxWidth = w(best.bc);
      var sr = st.querySelector('.shoprow');
      if (sr) sr.style.maxWidth = Math.ceil(best.sc * (cw + gap) + cw * 0.16 + 4) + 'px';
    }
    alignDock();
    cwNow = cw;
    setTimeout(function () { fitNames(); fitDesc(); }, 0);
  }

  // nel negozio la colonna di destra finisce all'altezza delle carte in mano
  function alignDock() {
    var dock = $('dock'), hand = $('stage').querySelector('.handrow > *');
    dock.style.justifyContent = dock.style.paddingBottom = '';
    if (G.phase !== 'recruit' || !hand || getComputedStyle($('mid')).flexDirection !== 'row') return;
    var z = parseFloat(getComputedStyle(dock).zoom) || 1;
    dock.style.justifyContent = 'flex-end';
    dock.style.paddingBottom = Math.max(4, (dock.getBoundingClientRect().bottom - hand.getBoundingClientRect().bottom) / z) + 'px';
  }

  // ---------- azioni ----------
  function fail(r) { if (!r.ok) toast(T(r.why)); return !r.ok; }
  function doEvolve(uid) {
    var u = G.me.board.concat(G.me.hand).filter(function (x) { return x.uid === uid; })[0];
    var parts = u && E.evolveParts(G.me, u);
    // dove stanno ora le carte che si fondono, prima che spariscano
    var from = (parts || []).map(function (p) {
      var el = $('stage').querySelector('.card[data-uid="' + p.uid + '"]');
      return { html: cardHTML(p, { small: true }), box: el && el.getBoundingClientRect() };
    });
    var r = E.evolve(G.me, uid, rng);
    if (fail(r)) return;
    var d = D[r.card.id];
    if (d.gold) unlock(d.chr);
    evolveShow(from, r.card, d.gold ? T('goldMade', { name: d.name }) : T(G.me.board.indexOf(r.card) >= 0 ? 'evolved' : 'evolvedHand', { name: d.name, n: d.tier }));
  }
  function lineHTML() { return '<div class="midline"></div>'; }
  // ---------- animazione dell'evoluzione ----------
  // le carte si staccano, diventano bianche, girano, si uniscono ed esce quella nuova
  var evo = null;
  function preloadArt(box, html) {
    var t = document.createElement('div');
    t.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
    t.innerHTML = html; box.appendChild(t);
    var urls = [];
    [].forEach.call(t.querySelectorAll('*'), function (e) {
      if (e.tagName === 'IMG') urls.push(e.src);
      [null, '::before', '::after'].forEach(function (p) {
        var cs = getComputedStyle(e, p);
        (cs.backgroundImage + ' ' + cs.borderImageSource).replace(/url\("?([^")]+)"?\)/g, function (m, u) { urls.push(u); });
      });
    });
    var all = Promise.all(urls.map(function (u) {
      return new Promise(function (done) {
        var im = new Image();
        im.onload = function () { if (im.decode) im.decode().then(done, done); else done(); };
        im.onerror = done; im.src = u;
      });
    }));
    return Promise.race([all, new Promise(function (done) { setTimeout(done, 3000); })]);
  }
  function newCardHTML(card, opts) {
    var cw = Math.floor(Math.min(innerWidth * 0.8, (innerHeight - 76) / 1.5, 360));
    return cardHTML(card, Object.assign({}, opts, { cw: cw }));
  }
  function evolveShow(from, card, text, opts) {
    evolveEnd();
    var box = $('evo'), W = innerWidth, H = innerHeight;
    var cw = Math.round(Math.max(60, Math.min(120, Math.min(W, H) * 0.2))), R = Math.min(W, H) * 0.27;
    box.className = 'on' + (D[card.id].gold ? ' gold' : '');
    box.innerHTML = '';
    var cards = from.map(function (f) {
      var el = document.createElement('div');
      el.className = 'ec';
      el.innerHTML = f.html + '<i></i>';
      el.style.setProperty('--cw', cw + 'px');
      box.appendChild(el);
      var b = f.box;
      return { el: el, x: b ? b.left + b.width / 2 : W / 2, y: b ? b.top + b.height / 2 : H, s: b ? b.width / cw : 1 };
    });
    evo = { raf: 0, timer: 0, shown: false, card: card, text: text, opts: opts, ready: preloadArt(box, newCardHTML(card, opts)) };
    var me = evo, t0 = null, GATHER = 500, SPIN = 1400;
    function step(now) {
      if (evo !== me) return;
      if (t0 === null) t0 = now;
      var t = now - t0, g = Math.min(1, t / GATHER), k = Math.max(0, Math.min(1, (t - GATHER) / SPIN));
      var ease = g * g * (3 - 2 * g), turn = k * k * 4 * Math.PI * 2;
      cards.forEach(function (c, i) {
        var a = i / cards.length * Math.PI * 2 - Math.PI / 2 + turn, r = R * (1 - k * k * k);
        var x = c.x + (W / 2 + Math.cos(a) * r - c.x) * ease, y = c.y + (H / 2 + Math.sin(a) * r - c.y) * ease;
        var s = (c.s + (1 - c.s) * ease) * (1 - k * k * 0.35);
        c.el.style.transform = 'translate(' + (x - cw / 2) + 'px,' + (y - cw * 0.5535) + 'px) scale(' + s + ')';
        c.el.lastChild.style.opacity = g;
      });
      if (k < 1) me.raf = requestAnimationFrame(step); else evolveReveal();
    }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) evolveReveal();
    else { step(performance.now()); }
  }
  function evolveReveal() {
    if (!evo || evo.shown) return;
    evo.shown = true;
    cancelAnimationFrame(evo.raf);
    var me = evo;
    me.ready.then(function () {
      if (evo !== me) return;
      $('evo').innerHTML = '<span class="flash"></span><div class="new">' + newCardHTML(me.card, me.opts) + '<p>' + esc(me.text) + '</p></div>';
      fitNames(); fitDesc();
      // si chiude da sola, o prima con un tocco
      me.timer = setTimeout(evolveEnd, 3500);
    });
  }
  function evolveEnd() {
    if (evo) { cancelAnimationFrame(evo.raf); clearTimeout(evo.timer); evo = null; }
    $('evo').className = ''; $('evo').innerHTML = '';
  }
  // primo tocco: salta alla carta nuova; secondo: chiude
  $('evo').addEventListener('click', function () {
    if (!evo) return;
    if (!evo.shown) evolveReveal();
    else evolveEnd();
  });
  function cast(hi, uid) {
    var t = G.ai && G.ai.board.filter(function (u) { return u.uid === uid; })[0], before = t && t.hp;
    var r = E.castSpell(G.me, hi, G.ai, uid);
    if (r.ok && r.key === 'bolt') {
      if (N) N.bolts.push({ uid: uid, dmg: r.n });
      // subito dopo il ridisegno
      later(function () { strike(t, before, 'bolt', 0, r.arc); }, 30);
    }
    if (r.ok && r.key === 'meteor') {
      r.hits.forEach(function (h, i) {
        if (N) N.bolts.push({ uid: h.uid, dmg: r.n, k: 'meteor' });
        later(function () { strike(h.u, h.before, 'meteor', i * NEXT, r.arc); }, 30);
      });
    }
    if (r.ok && r.key === 'frost' && N) N.bolts.push({ uid: uid, ice: r.n });
    if (r.echo) toast(T('echo'));
    fail(fxLater(r));
  }
  function useSpell(hi) {
    var u = G.me.hand[hi]; if (!u) return;
    var k = E.spellTarget(u.id);
    if (k === 'heal') { cast(hi, null); return; }
    if (k === 'enemy' && G.phase !== 'prep') { toast(T('boltLater')); return; }
    if (!(k === 'enemy' ? G.ai.board.filter(function (u) { return u.hp > 0; }) : G.me.board).length) { toast(T('none')); return; }
    G.aim = { side: k, hi: hi };
  }
  // magia ancora dal mercante: si paga solo quando si sa su chi usarla
  function useShopSpell(i) {
    var id = G.me.shop.s[i]; if (!id) return;
    if (E.spellTarget(id) === 'heal') fail(E.buyUse(G.me, i, null));
    else G.aim = { side: 'own', shop: i };
  }
  function aimAt(uid) {
    if (G.aim.power) heroPower(uid);
    else if (G.aim.shop !== undefined) fail(fxLater(E.buyUse(G.me, G.aim.shop, uid)));
    else cast(G.aim.hi, uid);
    G.aim = null;
  }
  // scorre la giostra: swipe, frecce, tocco sulla carta vicina o tastiera
  function picking() { return G.phase === 'pick' && !G.sel && !menuOpen; }
  function browsing() { return !!G.sel && (G.sel.z === 'col' || G.sel.z === 'book'); }
  function browse(dir) {
    if (browsing()) {
      var z = G.sel.z, n = z === 'col' ? E.MONSTERS.length : bookCards(G.book).length;
      G.sel = { z: z, i: (G.sel.i + dir + n) % n };
      turnCarousel('pvcard', dir, render);
    } else if (picking()) {
      G.pickI = ((G.pickI || 0) + dir + CHARS.length) % CHARS.length;
      turnCarousel('pickcar', dir, function () { render(); fitNames(); fitDesc(); });
    }
  }
  var swipe = null, swiped = 0;
  function swipeOn(box, can) {
    box.addEventListener('pointerdown', function (e) { swipe = can() ? { x: e.clientX, y: e.clientY } : null; });
    box.addEventListener('pointerup', function (e) {
      if (!swipe || !can()) return;
      var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y; swipe = null;
      // dito verso sinistra: avanti
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = Date.now(); browse(dx < 0 ? 1 : -1); }
    });
    box.addEventListener('pointercancel', function () { swipe = null; });
    // il click che segue uno swipe non deve chiudere ne' premere niente
    box.addEventListener('click', function (e) { if (Date.now() - swiped < 350) { swiped = 0; e.stopPropagation(); } }, true);
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }
  swipeOn($('pv'), browsing);
  swipeOn($('stage'), picking);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') browse(-1); else if (e.key === 'ArrowRight') browse(1);
    else if (e.key === 'Escape' && browsing()) closeCard();
  });
  function act(a) {
    var m = G.me, s = G.sel;
    if (a === 'speed') { G.speed = G.speed === 1 ? 2 : G.speed === 2 ? 4 : 1; $('btns').innerHTML = buttonsHTML(); return; }
    if (a === 'skip') { finishBattle(); return; }
    if (a === 'next') { if (N) onlineNext(); else nextTurn(); return; }
    if (a === 'choose') { var c = CHARS[G.pickI || 0]; G.sel = null; if (PHONE) goFull(); if (N) onlineChoose(c); else choose(c); return; }
    if (a === 'fight') { fightPressed(); return; }
    if (a === 'start') { startBattle(); return; }
    if (!m) return;
    if (a === 'sell' && !s.ask) { s.ask = true; renderPreview(); return; }
    // se la domanda arriva da un trascinamento, annullando si torna al tavolo
    if (a === 'keepit') { if (s.dropped) { G.sel = null; render(); } else { s.ask = false; renderPreview(); } return; }
    G.sel = null;
    if (a === 'cancel') G.aim = null;
    else if (a === 'buy') fail(E.buy(m, s.z === 'p' ? 's' : 'm', s.i));
    else if (a === 'buyt') fail(E.buy(m, 'm', s.i, true, undefined, rng));
    else if (a === 'self') { cast(G.aim.hi, null); G.aim = null; }
    else if (a === 'place') fail(E.place(m, s.i, undefined, rng));
    else if (a === 'evolve') doEvolve(monAt(s.z, s.i).uid);
    else if (a === 'boost') aimBoost(monAt(s.z, s.i).uid);
    else if (a === 'use') useSpell(s.i);
    else if (a === 'usenow') useShopSpell(s.i);
    else if (a === 'sell') E.sell(m, s.z, s.i);
    else if (a === 'roll') { if (!fail(E.roll(m, rng)) && G.tut) G.tut.rolled(); }
    else if (a === 'freeze') toast(T(E.toggleFreeze(m) ? 'freezeOn' : 'freezeOff'));
    else if (a === 'up') { if (!fail(E.upgrade(m))) toast(T('tavernUp', { n: m.tier })); }
    else if (a === 'heal') heroPower();
    render();
  }
  function aimBoost(uid) { heroPower(uid); }
  // il potere del personaggio: si vede quello che cambia, sulla creatura (spada e cuore) o sul giocatore (cuore)
  function heroPower(uid) {
    var before = G.me.hp;
    if (fail(E.usePower(G.me, uid))) return;
    var got = G.me.hp - before;
    // dopo il ridisegno
    later(function () {
      var el = uid ? elOf(uid) : $('hpMe'); if (!el) return;
      var c = ctr(el), at = { x: c.x, y: c.y, w: uid ? c.w : cwNow, h: uid ? c.h : cwNow * 1.4 };
      if (uid) { BazarPowers.mark($('fx'), at, 'sword', 1, 0, G.speed); BazarPowers.mark($('fx'), at, 'heart', 1, 1200, G.speed); }
      else if (got) BazarPowers.mark($('fx'), at, 'heart', got, 0, G.speed);
    }, 30);
  }

  // ---------- trascinamento (mouse e dito) ----------
  var drag = null, ghost = null;
  function inside(el, x, y, pad) { if (!el) return false; var r = el.getBoundingClientRect(); return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad; }
  function nearest(row, x, y) {
    var best = -1, bd = 1e9;
    for (var i = 0; i < row.children.length; i++) {
      var k = row.children[i].getBoundingClientRect(), d = Math.hypot(x - (k.left + k.width / 2), y - (k.top + k.height / 2));
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function dropTarget(x, y, z, i) {
    var st = $('stage'), br = st.querySelector('.boardrow'), sr = st.querySelector('.shoprow'), hr = st.querySelector('.handrow'), fr = st.querySelector('.foerow'), pad = cwNow * 0.15;
    if (z === 's' || z === 'p') {
      var onBoard = inside(br, x, y, 0) || (inside(br, x, y, pad) && !inside(hr, x, y, 0));
      // magia trascinata: lama e scudo su una creatura, pozione sul tavolo o su di te; in mano se la lasci li'
      if (z === 'p') {
        var sid = G.me.shop.s[i], on = sid && E.spellTarget(sid);
        if (on === 'heal' && inside($('band'), x, y, 0)) return { t: 'buyuse', el: $('band'), uid: null };
        if (on === 'heal' && onBoard) return { t: 'no' };
        if (on === 'own' && onBoard) { var k2 = nearest(br, x, y); return G.me.board[k2] ? { t: 'buyuse', el: br.children[k2], uid: G.me.board[k2].uid } : null; }
      }
      if (z === 's' && onBoard) { var n = nearest(br, x, y); return n < 0 ? null : { t: 'buyt', i: n, el: br.children[n] }; }
      return onBoard || inside(hr, x, y, pad) ? { t: 'buy', el: hr } : null;
    }
    var u = monAt(z, i); if (!u) return null;
    var k;
    if (D[u.id].kind === 'spell') {
      var side = E.spellTarget(u.id);
      if (side === 'enemy' && inside(fr, x, y, pad)) { k = nearest(fr, x, y); return k >= 0 && G.ai.board[k].hp > 0 ? { t: 'cast', el: fr.children[k], uid: G.ai.board[k].uid } : null; }
      if (side === 'own' && inside(br, x, y, pad)) { k = nearest(br, x, y); return G.me.board[k] ? { t: 'cast', el: br.children[k], uid: G.me.board[k].uid } : null; }
      if (side === 'heal') {
        if (inside($('band'), x, y, 0)) return { t: 'cast', el: $('band'), uid: null };
        if (inside(br, x, y, 0) || (inside(br, x, y, pad) && !inside(hr, x, y, 0))) return { t: 'no' };
      }
    } else if (G.phase === 'recruit' && inside(br, x, y, pad)) {
      k = nearest(br, x, y);
      return k < 0 ? null : { t: z === 'h' ? 'place' : 'move', i: k, el: br.children[k] };
    }
    return G.phase === 'recruit' && inside(sr, x, y, pad) ? { t: 'sell', el: sr } : null;
  }
  // mentre trascini le carte si scostano: il posto libero segue il dito
  var plan = null;
  function rowPlan(row) {
    if (plan && plan.row === row) return plan;
    var kids = [].slice.call(row.children), pos = kids.map(function (el) {
      el.style.transform = ''; var r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width };
    });
    var cards = kids.filter(function (el) { return el.classList.contains('card') && el !== drag.el; });
    return { row: row, cards: cards, pos: pos, k: -1 };
  }
  function calm() {
    if (!plan) return;
    plan.cards.forEach(function (el) { el.style.transform = ''; });
    plan = null;
  }
  function makeRoom(x, y, tg) {
    var st = $('stage'), br = st.querySelector('.boardrow'), hr = st.querySelector('.handrow'), row = null;
    if (tg && (tg.t === 'move' || tg.t === 'place' || tg.t === 'buyt')) row = br;
    else if (drag.z === 'h' && G.phase === 'recruit' && inside(hr, x, y, cwNow * 0.15)) row = hr;
    if (plan && plan.row !== row) calm();
    if (!row) return false;
    var p = rowPlan(row), n = p.cards.length;
    if (p.pos.length <= n) return false; // campo pieno
    plan = p;
    var k = 0, bd = 1e9;
    for (var j = 0; j <= n; j++) { var d = Math.abs(x - (p.pos[j].x + p.pos[j].w / 2)); if (d < bd) { bd = d; k = j; } }
    p.k = k;
    p.cards.forEach(function (el, i) {
      if (!el.__home) el.__home = el.getBoundingClientRect();
      var to = p.pos[i < k ? i : i + 1];
      el.style.transition = 'transform .18s cubic-bezier(.2,.8,.3,1)'; el.style.zIndex = 1;
      el.style.transform = 'translate(' + (to.x - el.__home.left) + 'px,' + (to.y - el.__home.top) + 'px)';
    });
    return true;
  }
  // la carta lasciata scivola nel suo posto e ci si posa
  function settle(g, el) {
    if (!el) { g.remove(); return; }
    var r = el.getBoundingClientRect(), from = g.style.transform;
    el.style.visibility = 'hidden';
    var to = 'translate(' + (r.left + r.width / 2 - g.__w / 2) + 'px,' + (r.top + r.height / 2 - g.__h / 2) + 'px) ';
    g.animate([{ transform: from }, { transform: to + 'scale(1.09) rotate(0deg)', offset: 0.65 }, { transform: to + 'scale(0.96) rotate(0deg)', offset: 0.85 }, { transform: to + 'scale(1) rotate(0deg)' }],
      { duration: 280, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { el.style.visibility = ''; g.remove(); };
  }
  function clearDT() { var o = document.querySelectorAll('.drop'); for (var i = 0; i < o.length; i++) o[i].classList.remove('drop'); }
  function endDrag(e, cancel) {
    if (!drag) return;
    var d = drag; drag = null;
    if (!d.on) return;
    var tg = cancel ? null : dropTarget(e.clientX, e.clientY, d.z, d.i);
    var slot = !cancel && plan && plan.k >= 0 ? { k: plan.k, board: plan.row.classList.contains('boardrow') } : null;
    var g = ghost; ghost = null; plan = null;
    clearDT(); d.el.style.opacity = ''; d.el.style.visibility = '';
    G.noClick = true; setTimeout(function () { G.noClick = false; }, 60);
    var m = G.me;
    G.sel = null; G.aim = null;
    if (slot && !slot.board) {
      // riordino della mano
      m.hand.splice(slot.k, 0, m.hand.splice(d.i, 1)[0]); tg = null;
    } else if (slot && tg) tg.i = slot.k;
    if (tg) {
      if (tg.t === 'buy') fail(E.buy(m, d.z === 'p' ? 's' : 'm', d.i));
      else if (tg.t === 'buyt') fail(E.buy(m, 'm', d.i, true, Math.min(tg.i, m.board.length), rng));
      else if (tg.t === 'place') fail(E.place(m, d.i, Math.min(tg.i, m.board.length), rng));
      else if (tg.t === 'move') E.moveTo(m, d.i, Math.min(tg.i, m.board.length - 1));
      // anche trascinando la vendita si conferma: si apre la carta con la domanda
      else if (tg.t === 'sell') G.sel = { z: d.z, i: d.i, ask: true, dropped: true };
      else if (tg.t === 'cast') cast(d.i, tg.uid);
      else if (tg.t === 'buyuse') fail(fxLater(E.buyUse(m, d.i, tg.uid)));
    }
    render();
    if (g && slot) settle(g, $('stage').querySelector((slot.board ? '.boardrow' : '.handrow') + ' > :nth-child(' + (slot.k + 1) + ')'));
    else if (g) g.remove();
  }
  $('stage').addEventListener('pointerdown', function (e) {
    if ((G.phase !== 'recruit' && G.phase !== 'prep') || G.aim || G.incoming || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var c = e.target.closest('.card'); if (!c) return;
    var z = c.getAttribute('data-z'), i = +c.getAttribute('data-i');
    if (z === 'f' || (G.phase === 'prep' && !(z === 'h' && D[G.me.hand[i].id].kind === 'spell'))) return;
    drag = { z: z, i: i, el: c, x: e.clientX, y: e.clientY, on: false };
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (!drag.on) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      drag.on = true;
      var rc = drag.el.getBoundingClientRect();
      ghost = drag.el.cloneNode(true);
      ghost.className = ghost.className.replace(' sel', '');
      ghost.style.cssText = 'position:fixed;left:0;top:0;width:' + rc.width + 'px;height:' + rc.height + 'px;margin:0;z-index:100;pointer-events:none;opacity:.92;--cw:' + rc.width + 'px';
      ghost.__w = rc.width; ghost.__h = rc.height;
      document.body.appendChild(ghost);
      drag.el.style.opacity = '.3';
    }
    ghost.style.transform = 'translate(' + (e.clientX - ghost.__w / 2) + 'px,' + (e.clientY - ghost.__h / 2) + 'px) scale(1.12) rotate(-3deg)';
    clearDT();
    var tg = dropTarget(e.clientX, e.clientY, drag.z, drag.i);
    var room = makeRoom(e.clientX, e.clientY, tg);
    drag.el.style.visibility = room ? 'hidden' : '';
    if (!room && tg && tg.el) tg.el.classList.add('drop');
    ghost.classList.toggle('no', !!tg && tg.t === 'no');
    e.preventDefault();
  }, { passive: false });
  window.addEventListener('pointerup', function (e) { endDrag(e, false); });
  window.addEventListener('pointercancel', function (e) { endDrag(e, true); });

  // ---------- input ----------
  $('stage').addEventListener('click', function (e) {
    var mb = e.target.closest('button[data-mode]');
    if (mb) {
      var mode = mb.getAttribute('data-mode');
      if (PHONE && (mode === 'cpu' || mode === 'online')) goFull();
      if (mode === 'cpu') startCpu(); else if (mode === 'online') chooseMode(findOpponent); else if (mode === 'board') S.leaderboard(); else if (mode === 'book') { G.book = 'home'; render(); } else if (mode === 'deck') { if (PHONE) goFull(); DK.choose(); } else if (mode === 'badges') { G.book = 'badges'; render(); } else S.show();
      return;
    }
    if (G.noClick || G.incoming) return;
    if (G.phase === 'battle' || G.phase === 'result' || G.phase === 'wait') {
      var seen = e.target.closest('.card');
      if (seen) viewCard(+seen.getAttribute('data-uid'));
      return;
    }
    if (G.phase === 'pick') {
      var sd = e.target.closest('[data-side]');
      var lvb = e.target.closest('button[data-level]');
      if (lvb) { setLevel(lvb.getAttribute('data-level')); [].forEach.call($('toplv').children, function (x) { x.classList.toggle('on', x === lvb); }); return; }
      if (sd) browse(+sd.getAttribute('data-side')); else if (e.target.closest('button[data-a="choose"]')) act('choose');
      return;
    }
    var c = e.target.closest('.card');
    if (!c) { if (G.sel) { G.sel = null; render(); } return; }
    var z = c.getAttribute('data-z'), i = +c.getAttribute('data-i');
    if (G.aim) {
      var list = G.aim.side === 'enemy' ? (z === 'f' ? G.ai.board : null) : (z === 'b' ? G.me.board : null);
      if (list && D[list[i].id].kind === 'mon') aimAt(list[i].uid); else G.aim = null;
      render(); return;
    }
    G.sel = { z: z, i: i };
    render();
  });
  $('band').addEventListener('click', function () {
    if (G.aim && G.aim.side === 'heal') { cast(G.aim.hi, null); G.aim = null; render(); }
    else if (G.me && G.phase !== 'battle' && !G.aim) { G.sel = { z: 'c', i: 0 }; render(); }
  });
  $('foePill').addEventListener('click', function () {
    if (G.phase === 'prep' || G.phase === 'result') { G.sel = { z: 'cf', i: 0 }; render(); }
  });
  $('top').addEventListener('click', function (e) {
    var lb = e.target.closest('button[data-level]');
    // solo il tasto acceso: ridisegnare tutto farebbe un lampo
    if (lb) { setLevel(lb.getAttribute('data-level')); [].forEach.call($('toplv').children, function (x) { x.classList.toggle('on', x === lb); }); return; }
  });
  $('book').addEventListener('click', function (e) {
    if (e.target.closest('#bookBack')) { G.book = G.book === 'home' || G.book === 'badges' ? null : 'home'; render(); return; }
    if (e.target.closest('#goldBtn')) { G.col = true; render(); return; }
    var f = e.target.closest('figure[data-cat]');
    if (f) { G.book = f.getAttribute('data-cat'); render(); return; }
    var c = e.target.closest('.card[data-z="book"]');
    if (c) { G.sel = { z: 'book', i: +c.getAttribute('data-i') }; render(); }
  });
  $('col').addEventListener('click', function (e) {
    if (e.target.closest('#colBack')) { G.col = false; render(); return; }
    var tab = e.target.closest('.ctab');
    if (tab) { colFam = tab.getAttribute('data-fam'); render(); return; }
    var c = e.target.closest('.card[data-z="col"]');
    if (c) { G.sel = { z: 'col', i: +c.getAttribute('data-i') }; render(); }
  });
  $('btns').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) act(b.getAttribute('data-a')); });
  $('pvbtns').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) act(b.getAttribute('data-a')); });
  $('lvnote').addEventListener('click', function () { levelNote(); });
  // nella giostra si chiude toccando ovunque fuori dalle carte e dalle frecce
  $('pv').addEventListener('click', function (e) {
    if (!browsing()) { if (!e.target.closest('.card, button, #pvsheet')) closeCard(); return; }
    var sd = e.target.closest('[data-side]');
    if (sd) browse(+sd.getAttribute('data-side')); else if (!e.target.closest('.card, #pvsheet')) closeCard();
  });
  // ---------- schermo intero ----------
  var PHONE = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 600;
  var FULL = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  // sul telefono: tutto schermo e coricato, così spariscono le barre del browser
  function goFull() {
    if (!FULL || isFull()) return;
    function turn() { try { screen.orientation.lock('landscape').catch(function () {}); } catch (e) {} }
    try {
      var p = FULL.call(document.documentElement, { navigationUI: 'hide' });
      if (p && p.then) p.then(turn, function () {});
    } catch (e) {}
  }
  function leaveFull() {
    var out = document.exitFullscreen || document.webkitExitFullscreen;
    if (out && isFull()) out.call(document);
  }
  var TURN = { it: ['Gira il telefono', 'Si gioca in orizzontale.', 'Gioca a schermo intero'], en: ['Turn your phone', 'The game is played in landscape.', 'Play full screen'], fr: ['Tourne ton téléphone', 'On joue en mode paysage.', 'Jouer en plein écran'] };
  function turnText() {
    var t = TURN[LANG];
    $('turnme').innerHTML = '<b>' + t[0] + '</b><p>' + t[1] + '</p>' + (FULL ? '<button class="pri">' + t[2] + '</button>' : '');
  }
  document.body.classList.toggle('phone', PHONE);
  turnText();
  $('turnme').addEventListener('click', goFull);
  // ---------- menu ----------
  var menuOpen = false, menuAsk = false;
  // una partita cominciata chiede prima cosa farne
  function running() { return !G.done && (N ? !!N.matched : !!G.me && G.turn > 0); }
  function mainButtons(t) {
    var again = !N && G.phase !== 'mode' && G.phase !== 'pick' ? '<button data-m="again" class="pri">' + t.again + '</button><button data-m="restart">' + t.restart + '</button>' : '';
    return again + (N || G.phase !== 'mode' || G.book || G.col ? '<button data-m="home">' + T('mainMenu') + '</button>' : '');
  }
  function renderMenu() {
    $('menu').classList.toggle('show', menuOpen);
    if (!menuOpen) { $('menubox').innerHTML = ''; return; }
    var t = MENU[LANG], names = { it: 'Italiano', en: 'English', fr: 'Français' };
    if (menuAsk) {
      $('menubox').innerHTML = '<h2>' + T('mainMenu') + '</h2><p>' + (N ? T('leaveOnline') : T('leaveCpu')) + '</p>' +
        (N ? '<button data-m="drop" class="pri">' + O('leave') + '</button>' : '<button data-m="save" class="pri">' + T('saveExit') + '</button><button data-m="drop">' + T('drop') + '</button>') +
        '<button data-m="back">' + O('cancel') + '</button>';
      return;
    }
    $('menubox').innerHTML = '<h2>' + t.title + '</h2><div class="langs">' + LANGS.map(function (l) {
      return '<button data-lang="' + l + '"' + (l === LANG ? ' class="on"' : '') + '><span class="ffr-ico" data-ico="flag-' + l + '"></span>' + names[l] + '</button>';
    }).join('') + '</div>' + mainButtons(t) +
      (N ? '' : '<button data-m="board">' + S.text('board') + '</button>') + (FULL ? '<button data-m="full">' + t[isFull() ? 'unfull' : 'full'] + '</button>' : '') +
      '<button data-m="quit">' + t.quit + '</button>' + (FULL || !PHONE || navigator.standalone ? '' : '<small>' + t.addHome + '</small>') + (N ? '' : '<h2>' + LV[LANG].title + '</h2>' + levelButtons() +
      (G.me && LEVEL !== G.level ? '<small>' + LV[LANG].next + '</small>' : '')) + '<button data-m="rules">' + t.how + '</button><button data-m="close">' + T('close') + '</button>';
    if (window.FFR && window.FFR.icons) window.FFR.icons($('menubox'));
  }
  // il menu mette in pausa lo scontro
  function setMenu(open) {
    menuOpen = open; menuAsk = false;
    if (G.phase === 'battle') { clearTimeout(G.timer); clearLater(); if (!open) schedule(); }
    renderMenu();
    if (open) $('menubox').scrollTop = 0;
  }
  $('gear').addEventListener('click', function () { setMenu(true); });
  $('menu').addEventListener('click', function (e) {
    if (e.target === $('menu')) { setMenu(false); return; }
    var b = e.target.closest('button'); if (!b) return;
    var l = b.getAttribute('data-lang'), a = b.getAttribute('data-m'), lv = b.getAttribute('data-level');
    if (lv) { setLevel(lv); if (G.phase === 'pick') render(); renderMenu(); return; }
    if (l) {
      LANG = l; turnText();
      try { localStorage.setItem(LANG_KEY, l); } catch (err) {}
      if (G.ovFn) overlay(G.ovFn);
      var anim = G.animate; G.animate = false; render(); G.animate = anim; renderMenu(); window.BazarLearn.relabel();
    } else if (a === 'home') { if (running()) { menuAsk = true; renderMenu(); } else toMain(); }
    else if (a === 'save') { if (saveGame()) toMain(); else toast(T('saveFail')); }
    else if (a === 'drop') toMain();
    else if (a === 'back') setMenu(false);
    else if (a === 'restart') { var m1 = cpuMode(); menuOpen = false; renderMenu(); newGame(); cpuGame(m1); }
    else if (a === 'again') { var chr = G.me.chr, m2 = cpuMode(); menuOpen = false; renderMenu(); newGame(); cpuGame(m2, function () { choose(chr); }); }
    else if (a === 'board') { setMenu(false); S.leaderboard(); }
    else if (a === 'full') { if (isFull()) leaveFull(); else goFull(); setMenu(false); }
    else if (a === 'quit') { stopOnline(true); location.href = '../'; }
    else if (a === 'close') setMenu(false);
    // le regole si leggono con il gioco fermo: lo scontro riparte quando si chiudono
    else if (a === 'rules') { menuOpen = false; renderMenu(); window.BazarLearn.rules('classic', function () { if (G.phase === 'battle') schedule(); }); }
  });
  window.addEventListener('resize', function () { fit(); });
  window.addEventListener('orientationchange', function () { setTimeout(fit, 200); });
  window.__G = G; window.__newGame = newGame; window.__render = render;
  // quello che serve ai tutorial (learn.js)
  window.BazarGame = {
    state: function () { return G; },
    full: function () { if (PHONE) goFull(); },
    // partita di prova: carte e avversario li decide il copione, non conta per badge né salvataggi
    tutorial: function (hooks) {
      if (PHONE) goFull();
      newGame();
      G.tut = hooks; G.level = 'facile';
      G.me = E.newSide('me', 'guardiano'); G.ai = E.newSide('foe', 'guaritrice');
      G.turn = 0; nextTurn();
    },
    leave: function () { toMain(); },
    ask: function (title, text, yes, then, no) {
      overlay(function () { return { title: title, text: text, buttons: [[yes, function () { overlay(null); then(); }], [no, function () { overlay(null); }]] }; });
    }
  };
  // quello che serve alla modalità Mazzo (deck.js)
  window.BazarUI = {
    fx: {
      // nel Mazzo gli effetti vanno sopra il suo palco e a velocità normale
      on: function (yes) { G.speed = 1; document.documentElement.style.setProperty('--sp', 1); $('fx').classList.toggle('over', yes); if (!yes) $('fx').innerHTML = ''; },
      ctr: ctr, impact: impact, text: floatText, shake: shake, screenShake: screenShake, add: fxAdd,
      spell: function (key, node, wait, arc) { spellFx(key, 0, node, wait, arc); }, rise: riseFx, life: lifeFly,
      powers: function (list) { BazarPowers.play($('fx'), list, 1); }, powMs: BazarPowers.ms,
      wall: function (c, ms) { BazarBeasts.play($('fx'), 'wallbreak', { x: c.x, y: c.y, w: c.w, h: c.h }, ms, 1); },
      lockhit: function (c) { BazarBeasts.play($('fx'), 'lockhit', { x: c.x, y: c.y, w: c.w, h: c.h }, 0, 1); },
      mark: function (c, what, v) { var w = c.w; BazarPowers.mark($('fx'), { x: c.x, y: c.y, w: w, h: c.h || w * 1.4 }, what, v, 0, 1); }
    },
    veil: veil, cardHTML: cardHTML, sheetOn: sheetOn, sheetHTML: sheetHTML, famHTML: famHTML, fitSheet: fitSheet, deckEnd: deckEnd, nameOf: nameOf, esc: esc, unlock: unlock, evolveShow: evolveShow, evolveEnd: evolveEnd,
    lang: function () { return LANG; }, level: function () { return LEVEL; },
    fitText: function () { fitNames(); fitDesc(); },
    character: function () { try { var c = localStorage.getItem(CHAR_KEY); if (CHARS.indexOf(c) >= 0) return c; } catch (e) {} return CHARS[0]; },
    rerender: function () { if (G.phase === 'mode') render(); }
  };
  // ---------- caricamento immagini ----------
  // prima quello che serve subito; le carte dei livelli 2-4 arrivano mentre si gioca
  function imagesFor(levels) {
    var out = [];
    E.MONSTERS.forEach(function (m) { levels.forEach(function (n) { out.push('img/' + D[m].chr + '_' + n + '.webp'); }); });
    return out;
  }
  function preload(list, step, done) {
    var left = list.length;
    list.forEach(function (src) {
      var im = new Image();
      im.onload = im.onerror = function () { left--; if (step) step(1 - left / list.length); if (!left && done) done(); };
      im.src = src;
      preload.keep.push(im);
    });
  }
  preload.keep = [];
  var started = false, born = Date.now();
  var TAP = { it: 'Tocca per giocare', en: 'Tap to play', fr: 'Touche pour jouer' };
  function start() {
    if (started) return;
    started = true;
    fit();
    preload(imagesFor([2, 3, 4]));
    // sul computer il logo resta un attimo e sparisce; sul telefono serve un tocco,
    // perché il browser va a tutto schermo solo se lo chiede chi gioca
    if (!PHONE) { setTimeout(enter, Math.max(0, 1500 - (Date.now() - born))); return; }
    var box = $('loading'), tap = document.createElement('div');
    tap.className = 'tap'; tap.textContent = TAP[LANG];
    box.appendChild(tap); box.classList.add('ready');
    box.addEventListener('click', function () { goFull(); enter(); }, { once: true });
  }
  function enter() {
    $('loading').classList.add('gone');
    fit();
    // chi apre il link di un amico entra subito nella sua stanza
    var code = new URLSearchParams(location.search).get('room'), own = null;
    try { own = sessionStorage.getItem(ROOM_KEY); } catch (e) {}
    if (/^[A-Z0-9]{8}$/.test(code || '')) {
      history.replaceState(null, '', location.pathname);
      S.fromLink(code);
    } else if (/^[A-Z0-9]{8}$/.test(own || '')) inviteFriend(own);
    else window.BazarLearn.offer();
  }
  // fine partita della modalità Mazzo: la stessa finestra degli altri modi
  function deckEnd(won, turn, extra, again, menu, name) {
    overlay(function () {
      return { title: T(won ? 'won' : 'defeat'), text: (name ? O(won ? 'wonT' : 'lostT', { name: name, n: turn }) : T(won ? 'wonT' : 'lostT', { n: turn })) + (extra ? '<br>' + extra() : ''),
        buttons: (again ? [[T('again'), function () { overlay(null); again(); }]] : []).concat([[T('mainMenu'), function () { overlay(null); menu(); }]]) };
    });
  }
  S.init({
    lang: function () { return LANG; }, toast: toast, overlay: overlay,
    redraw: function (fn) { if (G.ovFn === fn) overlay(fn); },
    idle: function () { return G.phase === 'mode' && !DK.active(); },
    changed: function () { if (G.phase === 'mode') render(); },
    free: function () { return G.phase === 'mode' && !N && !DK.active(); }, canAsk: function () { return !busy(); },
    duel: duel, joinLink: joinFriend,
    linkOnly: function () { chooseMode(function (k) { var code = window.BazarOnline.randomCode(); setRoomMode(code, k); inviteFriend(code); }); },
    modes: function () { return MODES.map(function (k) { return { key: k, name: M(k), pic: 'img/' + MODE_PIC[k] + '.webp' }; }); },
    roomMode: roomMode, setRoomMode: setRoomMode
  });
  window.BazarOnline.enter({
    count: function (n) {
      ONLINE_NOW = n;
      var el = $('onlineCount'); if (el) el.textContent = onlineText();
    },
    ask: askMe, cancel: function () { if (asking) unask(); }
  });
  var first = imagesFor([1]);
  ['b', 'g', 'i', 'l', 'm', 'n', 'p', 'r', 'v', 'w', 'y'].forEach(function (k) { first.push('img/frame_' + k + '.webp', 'img/small_' + k + '.webp'); });
  CHARS.concat('mercante').forEach(function (c) { first.push('img/face_' + c + '.webp'); });
  CHARS.forEach(function (c) { first.push('img/' + c + '.webp'); });
  CATS.forEach(function (c) { first.push(catSrc(c[0])); });
  first.push('img/small_c.webp', 'img/vs.webp', 'img/battlefield.webp', 'img/tavern.webp', 'img/coin.webp');
  ['potion', 'bolt', 'blade', 'stone', 'meteor', 'frost', 'feather'].forEach(function (c) { first.push('img/' + c + '.webp'); });
  first.push('img/fx_potion.webp');
  ['bolt', 'blade', 'stone', 'meteor', 'frost', 'feather', 'paw_closed', 'paw_open', 'bite_up', 'bite_low', 'soul', 'web', 'web_card', 'spine', 'venom', 'ghost_fire'].forEach(function (c) { first.push('img/fx_' + c + '.webp'); });
  $('loading').querySelector('b').textContent = T('title');
  newGame();
  preload(first, function (p) { $('loadbar').style.width = Math.round(p * 100) + '%'; }, start);
  // con una rete molto lenta non si resta fermi sulla barra
  setTimeout(start, 15000);
})();
