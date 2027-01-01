/* Modalità Mazzo: scelta del mazzo e campo di gioco. Le regole stanno in deck-engine.js.
   Tutto è disegnato su un palco di 800x390 che si adatta allo schermo. */
(function () {
  'use strict';

  var E = window.DeckEngine;
  var DECK_KEY = 'bazar-creature-deck';
  var REACT_SECONDS = 10, BLOCK_SECONDS = 20, ORDER_SECONDS = 15, TURN_SECONDS = 60, START_SECONDS = 30, IDLE_SECONDS = 120, BASE = 800, H = 390;
  // il palco è largo almeno 800 e si allarga quanto lo schermo; DX sposta al centro ciò che era pensato per 800
  var W = BASE, DX = 0;
  var KEYS = ['gn', 'mr', 'il', 'vr', 'bm', 'pi'];
  var CAT = { g: 'ghosts', m: 'monsters', i: 'insects', n: 'night', l: 'light', r: 'beasts', v: 'plants', b: 'wanderers', p: 'robots' };
  var SPELLS = ['potion', 'blade', 'stone', 'bolt', 'meteor', 'frost', 'feather'];

  var TXT = {
    it: {
      you: 'Tu', deck: 'Mazzo', deckSub: 'Il tuo mazzo da 60 carte, con i mana', quitOnline: 'Se esci vince il tuo avversario.', waitFoe: 'Aspetto {name}\u2026', yours: 'Il tuo mazzo', pickTitle: 'Scegli il mazzo', play: 'Gioca', playLast: '\u2713 Gioca', auto: 'Nessuna mossa: fine turno', back: 'Indietro', rules: 'Regole', inUse: '\u2713 In uso', use: 'Usa questo', soon: '+ Crea il tuo mazzo \u00b7 in arrivo',
      cats: { g: 'Fantasmi', m: 'Mostri', i: 'Insetti', n: 'Notte', l: 'Luce', r: 'Bestie', v: 'Piante', b: 'Viandanti', p: 'Robot' },
      echo: 'Eco: la magia ti torna in mano',
      start: 'La tua mano', youFirst: 'Cominci tu', foeFirst: 'Comincia l\u2019avversario', keep: 'Tieni', redraw: 'Rimescola', end: 'Fine turno', quit: 'Esci', quitAsk: 'Vuoi uscire? La partita non viene salvata.', stay: 'Continua', leave: 'Esci',
      mine: 'Tocca a te', theirs: 'Gioca l\u2019avversario', attacked: 'Usa le tue magie, poi passa', pass: 'Passa', attack: 'Attacca', block: 'Para', letPass: 'Lascia passare', blockHint: 'Tocca chi para, poi l\u2019attaccante', confirm: 'Conferma', orderHint: 'Tocca i difensori nell\u2019ordine in cui colpirli', hand: 'Mano {n}', burn: 'Mano piena: la carta è scartata', deckOut: 'Carte finite', discard: 'Troppe carte: tocca quella da scartare', cancel: 'Annulla',
      win: 'Hai vinto!', lose: 'Hai perso', again: 'Rivincita', menu: 'Menu principale', gild: 'Rendi oro ({n} mana)', close: 'Chiudi', magic: 'Magia', gold: 'Carta oro', level: 'Livello', deckName: 'Mazzo', blocked: 'Parato',
      evolveOk: 'Evolvi\u2002Liv. {n}', sacOk: 'Sacrifica +{n}', temp: 'TEMPORANEO', tempGain: '+{n} MANA TEMPORANEO', tempGainSub: 'Vale solo in questo turno', tempFade: 'IL MANA TEMPORANEO SVANISCE', tempFadeSub: 'Il mana delle carte resta',
      why: { sacked: 'Un solo sacrificio per turno', fresh: 'È appena scesa: non puoi ancora sacrificarla', turn: 'Non puoi farlo adesso', manaDone: 'Un solo mana per turno', full: 'Il campo è pieno', mana: 'Non hai abbastanza mana', maxLevel: 'È già al livello più alto', sick: 'Attacca dal prossimo turno', target: 'Non puoi scegliere quel bersaglio', done: 'Ha già attaccato', web: 'È intrappolata', guard: 'Peppe deve parare', cantBlock: 'Non può parare quell\u2019attaccante', tapped: 'È girata: ha appena attaccato e non può parare' }
    },
    en: {
      you: 'You', deck: 'Deck', deckSub: 'Your 60 card deck, with mana', quitOnline: 'If you leave, your opponent wins.', waitFoe: 'Waiting for {name}\u2026', yours: 'Your deck', pickTitle: 'Choose your deck', play: 'Play', playLast: '\u2713 Play', auto: 'No moves left: turn over', back: 'Back', rules: 'Rules', inUse: '\u2713 In use', use: 'Use this', soon: '+ Build your own deck \u00b7 coming soon',
      cats: { g: 'Ghosts', m: 'Monsters', i: 'Insects', n: 'Night', l: 'Light', r: 'Beasts', v: 'Plants', b: 'Wanderers', p: 'Robots' },
      echo: 'Echo: the spell returns to your hand',
      start: 'Your hand', youFirst: 'You go first', foeFirst: 'Your opponent goes first', keep: 'Keep', redraw: 'Redraw', end: 'End turn', quit: 'Leave', quitAsk: 'Leave the game? It will not be saved.', stay: 'Keep playing', leave: 'Leave',
      mine: 'Your turn', theirs: 'Opponent\u2019s turn', attacked: 'Use your spells, then pass', pass: 'Pass', attack: 'Attack', block: 'Block', letPass: 'Let through', blockHint: 'Tap your blockers, then the attacker', confirm: 'Confirm', orderHint: 'Tap the blockers in the order to hit them', hand: 'Hand {n}', burn: 'Hand full: the card is discarded', deckOut: 'No cards left', discard: 'Too many cards: tap the one to discard', cancel: 'Cancel',
      win: 'You win!', lose: 'You lose', again: 'Rematch', menu: 'Main menu', gild: 'Make it gold ({n} mana)', close: 'Close', magic: 'Spell', gold: 'Gold card', level: 'Level', deckName: 'Deck', blocked: 'Blocked',
      evolveOk: 'Evolve\u2002Lv. {n}', sacOk: 'Sacrifice +{n}', temp: 'TEMPORARY', tempGain: '+{n} TEMPORARY MANA', tempGainSub: 'This turn only', tempFade: 'THE TEMPORARY MANA FADES', tempFadeSub: 'Your card mana stays',
      why: { sacked: 'Only one sacrifice per turn', fresh: 'It just arrived: you cannot sacrifice it yet', turn: 'You cannot do that now', manaDone: 'Only one mana per turn', full: 'The field is full', mana: 'Not enough mana', maxLevel: 'Already at the top level', sick: 'It can attack next turn', target: 'You cannot choose that target', done: 'It already attacked', web: 'It is trapped', guard: 'Peppe must block', cantBlock: 'It cannot block that attacker', tapped: 'It is turned: it just attacked and cannot block' }
    },
    fr: {
      you: 'Toi', deck: 'Deck', deckSub: 'Ton deck de 60 cartes, avec le mana', quitOnline: 'Si tu quittes, ton adversaire gagne.', waitFoe: 'En attente de {name}\u2026', yours: 'Ton deck', pickTitle: 'Choisis ton deck', play: 'Jouer', playLast: '\u2713 Jouer', auto: 'Plus rien à jouer : fin du tour', back: 'Retour', rules: 'Règles', inUse: '\u2713 Choisi', use: 'Choisir', soon: '+ Crée ton deck \u00b7 bientôt',
      cats: { g: 'Fantômes', m: 'Monstres', i: 'Insectes', n: 'Nuit', l: 'Lumière', r: 'Bêtes', v: 'Plantes', b: 'Voyageurs', p: 'Robots' },
      echo: 'Écho : le sort revient en main',
      start: 'Ta main', youFirst: 'Tu commences', foeFirst: 'L\u2019adversaire commence', keep: 'Garder', redraw: 'Repiocher', end: 'Fin du tour', quit: 'Quitter', quitAsk: 'Quitter la partie ? Elle ne sera pas sauvegardée.', stay: 'Continuer', leave: 'Quitter',
      mine: 'À toi de jouer', theirs: 'Tour de l\u2019adversaire', attacked: 'Lance tes sorts, puis passe', pass: 'Passer', attack: 'Attaquer', block: 'Bloquer', letPass: 'Laisser passer', blockHint: 'Touche tes bloqueurs, puis l\u2019attaquant', confirm: 'Valider', orderHint: 'Touche les bloqueurs dans l\u2019ordre de frappe', hand: 'Main {n}', burn: 'Main pleine : la carte est défaussée', deckOut: 'Plus de cartes', discard: 'Trop de cartes : touche celle à défausser', cancel: 'Annuler',
      win: 'Gagné !', lose: 'Perdu', again: 'Revanche', menu: 'Menu principal', gild: 'Passer en or ({n} mana)', close: 'Fermer', magic: 'Sort', gold: 'Carte or', level: 'Niveau', deckName: 'Deck', blocked: 'Paré',
      evolveOk: 'Évoluer\u2002Niv. {n}', sacOk: 'Sacrifier +{n}', temp: 'TEMPORAIRE', tempGain: '+{n} MANA TEMPORAIRE', tempGainSub: 'Seulement pendant ce tour', tempFade: 'LE MANA TEMPORAIRE DISPARAÎT', tempFadeSub: 'Le mana des cartes reste',
      why: { sacked: 'Un seul sacrifice par tour', fresh: 'Elle vient d\u2019arriver : tu ne peux pas encore la sacrifier', turn: 'Impossible maintenant', manaDone: 'Un seul mana par tour', full: 'Le terrain est plein', mana: 'Pas assez de mana', maxLevel: 'Déjà au niveau maximum', sick: 'Elle attaque au prochain tour', target: 'Cible impossible', done: 'Elle a déjà attaqué', web: 'Elle est piégée', guard: 'Peppe doit bloquer', cantBlock: 'Elle ne peut pas bloquer cet attaquant', tapped: 'Elle est tournée : elle vient d\u2019attaquer et ne peut pas bloquer' },
    }
  };
  // nome e micro-racconto delle carte mana
  var MANA = {
    it: { p: ['La presa', 'Qualcuno l’ha lasciata accesa. Di notte, da lì, si sente fischiettare.'], v: ['Vaso dimenticato', 'Nessuno lo innaffiava. Ha imparato a fare da solo, e se l’è legata al dito.'], g: ['Lenzuolo smarrito', 'Uscì per spaventare qualcuno. Da allora cerca la strada di casa.'], m: ['Tana del ringhio', 'Sotto il letto qualcosa russa. Meglio non chiedergli di spostarsi.'], i: ['Il formicaio', 'Mille zampe, una sola briciola. Nessuna vuole lasciarla.'], n: ['Luna storta', 'Chi la guarda troppo a lungo dimentica che deve dormire.'], l: ['Ultima lanterna', 'Il buio bussò tre volte. Lei rimase accesa.'], b: ['Il bivio', 'Tre strade e una sola mappa. La tiene chi non sa leggerla.'], r: ['Il richiamo', 'Un fischio nel bosco: risposero in tre, tutti affamati.'] },
    en: { p: ['The Socket', 'Someone left it on. At night, something whistles from in there.'], v: ['Forgotten Pot', 'No one watered it. It learned to manage alone, and it holds a grudge.'], g: ['Lost Sheet', 'It went out to scare someone. It is still looking for the way home.'], m: ['Growling Den', 'Something snores under the bed. Better not ask it to move.'], i: ['The Anthill', 'A thousand legs, one crumb. None of them will let go.'], n: ['Crooked Moon', 'Stare at it too long and you forget you have to sleep.'], l: ['Last Lantern', 'The dark knocked three times. She stayed lit.'], b: ['The Crossroads', 'Three roads and one map. It is held by the one who cannot read it.'], r: ['The Call', 'A whistle in the woods: three answered, all hungry.'] },
    fr: { p: ['La prise', 'Quelqu’un l’a laissée allumée. La nuit, on y entend siffler.'], v: ['Le pot oublié', 'Personne ne l’arrosait. Il s’est débrouillé seul, et il n’a rien oublié.'], g: ['Drap égaré', 'Il est sorti faire peur à quelqu\u2019un. Depuis, il cherche sa maison.'], m: ['La tanière qui gronde', 'Sous le lit, quelque chose ronfle. Mieux vaut ne pas le déranger.'], i: ['La fourmilière', 'Mille pattes, une seule miette. Aucune ne veut la lâcher.'], n: ['Lune de travers', 'Qui la fixe trop longtemps oublie qu\u2019il doit dormir.'], l: ['La dernière lanterne', 'La nuit frappa trois fois. Elle resta allumée.'], b: ['La croisée', 'Trois chemins, une seule carte. C’est celui qui ne sait pas la lire qui la garde.'], r: ['L\u2019appel', 'Un sifflement dans les bois : trois répondirent, tous affamés.'] }
  };
  function v12(lv) { return lv < 3 ? 1 : 2; }
  function upTo4(lv) { return Math.min(lv, 4); }
  // abilità: [testo secondo il livello, aggiunta della carta oro] per lingua
  var PW = {
    it: {
      burletta: [function (l) { return 'Il primo attacco colpisce per primo, con +' + v12(l) + '. Se uccide il bersaglio, non subisce il contrattacco.'; }, 'Non si può colpire finché non attacca o para.'],
      zizabel: [function (l) { return 'Quando attacca, prima di colpire toglie ' + upTo4(l) + ' scudo al bersaglio.'; }, 'Lo scudo che toglie passa a lui.'],
      lahiri: [function (l) { return 'Le tue magie valgono +' + v12(l) + '.'; }, 'La prima magia della partita usata con lei in campo ti torna in mano.'],
      aspasio: [function (l) { return 'Un attacco fa +' + upTo4(l) + ' danni, il successivo ti cura ' + upTo4(l) + ' HP.'; }, 'Ogni attacco fa tutte e due le cose.'],
      emiliano: [function (l) { return 'Ogni seconda volta che attacca o para: fulmine da ' + (l < 3 ? 1 : 2) + ' a un nemico a caso, ignora lo scudo.'; }, 'Il fulmine colpisce due nemici.'],
      santino: [function (l) { return 'Firewall: il primo danno che ogni tua creatura subisce in un turno è ridotto di ' + (l < 3 ? 1 : l - 1) + '.'; }, 'Quel primo danno è annullato del tutto.'],
      sandra: [function (l) { return 'Quando entra in campo o sale di livello marca il nemico con più vita: subisce +' + (l < 3 ? 1 : Math.min(l, 4) - 1) + ' danni da ogni colpo.'; }, 'Quando il bersaglio cade ne aggancia un altro.'],
      mariute: [function (l) { return 'Chi scambia colpi con lui perde ' + v12(l) + ' attacco fino a fine combattimento (mai sotto 1).'; }, 'Il fumo prende anche i due vicini.'],
      spinosa: [function (l) { return 'Quando muore: ' + upTo4(l) + (l === 1 ? ' spina' : ' spine') + ' da 1 danno su nemici a caso.'; }, 'Ogni spina fa 2 danni.'],
      ugo: [function (l) { return l < 4 ? 'Quando muore, un\u2019altra tua creatura riceve +' + l + ' attacco e +' + l + ' HP (1 in più se è un Fantasma).' : 'Quando muore, tutte le tue creature ricevono +3 attacco e +3 HP (i Fantasmi 4).'; }, 'La prima volta che muore torna con 1 HP.'],
      ciro: [function (l) { return 'Quando entra in campo o sale di livello: ' + upTo4(l) + ' danni a un nemico a caso (1 in più con un altro Fantasma).'; }, 'Il primo colpo di ogni turno non gli fa niente.'],
      massimo: [function () { return 'Quando entra in campo o sale di livello: +1 HP a un\u2019altra tua creatura, la prima a sinistra.'; }, 'A fine di ogni tuo turno recuperi 1 HP.'],
      tony: [function (l) { return 'A fine del tuo turno: +' + v12(l) + ' attacco. Con altri 2 Mostri anche +1 HP.'; }, 'Se uccide, attacca di nuovo.'],
      pierpaolo: [function (l) { return 'Quando entra in campo o sale di livello: +' + upTo4(l) + ' attacco a un\u2019altra tua creatura (+1 HP se è un Mostro).'; }, 'Il nemico più forte perde 3 attacco fino a fine turno.'],
      franco: [function (l) { return 'Quando entra in campo o sale di livello: le altre tue creature +' + upTo4(l) + ' HP' + (l >= 3 ? ' (i Mostri 1 in più).' : '.'); }, 'Le altre tue creature hanno +1 scudo.'],
      andreina: [function () { return 'Intrappola il nemico più forte: non attacca e non para fino alla fine del turno avversario. Intanto i tuoi Insetti attaccano con +1.'; }, 'Gli Insetti fanno +2.'],
      maura: [function (l) { return 'Veleno: ogni colpo fa ' + upTo4(l) + ' danni in più che ignorano lo scudo (1 in più con altri 2 Insetti).'; }, 'Colpisce anche i due nemici accanto.'],
      rina: [function (l) { return 'Il suo primo attacco fa +' + (upTo4(l) + 1) + '. Il primo attacco degli altri Insetti +1.'; }, 'Un colpo solo non le toglie più di 4 HP.'],
      mauro: [function (l) { return 'Lui e le altre creature della Notte hanno +' + v12(l) + ' attacco.'; }, 'La Notte ignora lo scudo nemico.'],
      palmiro: [function (l) { return 'Quando ferisce recupera ' + upTo4(l) + ' HP; le altre creature della Notte 1.'; }, 'Se uccide recupera tutta la vita.'],
      daniele: [function (l) { return 'Ogni volta che è ferito: +' + v12(l) + ' attacco a lui e +1 attacco alle altre creature della Notte.'; }, 'Il primo colpo mortale lo lascia con 1 HP.'],
      gennaro: [function (l) { return 'A ogni tuo turno: +' + v12(l) + ' attacco.'; }, 'Quando diventa oro: 2 danni a tutti i nemici.'],
      adalberto: [function (l) { return 'Lo può parare solo il nemico con meno HP tra quelli che possono parare. Attacca con +' + v12(l) + ' danni.'; }, 'Il danno in eccesso che passa al giocatore è doppio.'],
      peppe: [function (l) { return 'Se può, deve parare un attaccante. Può parare anche dopo aver attaccato. Quando muore recuperi ' + upTo4(l) + ' HP.'; }, 'Quando muore, le tue creature recuperano tutta la vita.'],
      nicoletta: [function (l) { return 'La prima volta che muore torna con ' + [1, 2, 3, 5, 5][l - 1] + ' HP.'; }, 'Rinascendo fa 2 danni a tutti i nemici.'],
      tunzio: [function (l) { var n = l < 3 ? 1 : upTo4(l) - 1; return 'Spine: chi lo colpisce subisce ' + n + (n === 1 ? ' danno.' : ' danni.'); }, 'Le spine ignorano lo scudo.'],
      colore: [function (l) { return 'Quando attacca: ' + upTo4(l) + ' danni anche a un nemico accanto.'; }, 'Colpisce entrambi i nemici accanto.'],
      potion: function (v) { return '+' + v + ' HP a una tua creatura fino alla fine di questo turno, oppure cura te (massimo 30). Con un tuo Fantasma in campo, 2 in più.'; },
      blade: function (v) { return '+' + v + ' attacco a una tua creatura fino alla fine di questo turno. Su un Mostro, 2 in più.'; },
      stone: function (v) { return '+' + v + ' scudo a una tua creatura fino alla fine di questo turno. Su un Insetto, 1 in più.'; },
      bolt: function (v) { return v + ' danni a una creatura nemica. Con una tua creatura della Notte, 2 in più.'; },
      meteor: function (v) { return v + ' danni a tutte le creature nemiche. Con una tua creatura della Luce, 1 in più.'; },
      frost: function (v) { return '−' + v + ' attacco a una creatura nemica fino alla fine di questo turno. Con una tua Pianta in campo, 2 in più.'; },
      feather: function (v) { return 'Fino alla fine di questo turno, se la tua creatura cade torna con ' + v + ' HP. Su una Bestia, 2 in più.'; }
    },
    en: {
      burletta: [function (l) { return 'His first attack strikes first, with +' + v12(l) + '. If he kills the target, he takes no hit back.'; }, 'He cannot be hit until he attacks or blocks.'],
      zizabel: [function (l) { return 'When he attacks, before striking he removes ' + upTo4(l) + ' shield from the target.'; }, 'The shield he removes becomes his.'],
      lahiri: [function (l) { return 'Your spells are worth +' + v12(l) + '.'; }, 'The first spell of the game used with her on the field returns to your hand.'],
      aspasio: [function (l) { return 'One attack deals +' + upTo4(l) + ' damage, the next heals you ' + upTo4(l) + ' HP.'; }, 'Every attack does both.'],
      emiliano: [function (l) { return 'Every second time it attacks or blocks: a ' + (l < 3 ? 1 : 2) + ' damage bolt at a random enemy, ignoring shield.'; }, 'The bolt hits two enemies.'],
      santino: [function (l) { return 'Firewall: the first damage each of your creatures takes in a turn is reduced by ' + (l < 3 ? 1 : l - 1) + '.'; }, 'That first damage is cancelled completely.'],
      sandra: [function (l) { return 'When played or leveled up it marks the enemy with the most health: it takes +' + (l < 3 ? 1 : Math.min(l, 4) - 1) + ' damage from every hit.'; }, 'When the target falls, it locks onto another.'],
      mariute: [function (l) { return 'Whoever trades blows with him loses ' + v12(l) + ' attack until the combat ends (never below 1).'; }, 'The smoke also hits the two beside.'],
      spinosa: [function (l) { return 'When it dies: ' + upTo4(l) + (l === 1 ? ' thorn' : ' thorns') + ' of 1 damage at random enemies.'; }, 'Each thorn deals 2 damage.'],
      ugo: [function (l) { return l < 4 ? 'When it dies, another creature of yours gets +' + l + ' attack and +' + l + ' HP (1 more if it is a Ghost).' : 'When it dies, all your creatures get +3 attack and +3 HP (Ghosts 4).'; }, 'The first time it dies it returns with 1 HP.'],
      ciro: [function (l) { return 'When played or leveled up: ' + upTo4(l) + ' damage to a random enemy (1 more with another Ghost).'; }, 'The first hit of each turn does nothing.'],
      massimo: [function () { return 'When played or leveled up: +1 HP to another creature of yours, the leftmost.'; }, 'At the end of your turn you recover 1 HP.'],
      tony: [function (l) { return 'At the end of your turn: +' + v12(l) + ' attack. With 2 other Monsters also +1 HP.'; }, 'On a kill it attacks again.'],
      pierpaolo: [function (l) { return 'When played or leveled up: +' + upTo4(l) + ' attack to another creature of yours (+1 HP if Monster).'; }, 'The strongest enemy loses 3 attack until the end of the turn.'],
      franco: [function (l) { return 'When played or leveled up: your other creatures get +' + upTo4(l) + ' HP' + (l >= 3 ? ' (Monsters 1 more).' : '.'); }, 'Your other creatures get +1 shield.'],
      andreina: [function () { return 'Traps the strongest enemy: it cannot attack or block until the end of the opponent\u2019s turn. Meanwhile your Insects attack with +1.'; }, 'Insects deal +2.'],
      maura: [function (l) { return 'Poison: each hit deals ' + upTo4(l) + ' extra damage that ignores shields (1 more with 2 other Insects).'; }, 'Also hits the two enemies beside.'],
      rina: [function (l) { return 'Its first attack gets +' + (upTo4(l) + 1) + '. The first attack of other Insects gets +1.'; }, 'One hit cannot take more than 4 HP.'],
      mauro: [function (l) { return 'It and your other Night creatures get +' + v12(l) + ' attack.'; }, 'Night creatures ignore enemy shields.'],
      palmiro: [function (l) { return 'When it wounds it recovers ' + upTo4(l) + ' HP; other Night creatures 1.'; }, 'On a kill it fully heals.'],
      daniele: [function (l) { return 'Each time it is wounded: +' + v12(l) + ' attack to it and +1 attack to your other Night creatures.'; }, 'The first deadly hit leaves it at 1 HP.'],
      gennaro: [function (l) { return 'Each of your turns: +' + v12(l) + ' attack.'; }, 'On turning gold: 2 damage to all enemies.'],
      adalberto: [function (l) { return 'Only the enemy with the least HP among those able to block can block it. Attacks with +' + v12(l) + ' damage.'; }, 'Excess damage that reaches the player is doubled.'],
      peppe: [function (l) { return 'It must block an attacker if it can. It can block even after attacking. When it dies you recover ' + upTo4(l) + ' HP.'; }, 'When it dies, your creatures recover all their HP.'],
      nicoletta: [function (l) { return 'The first time it dies it returns with ' + [1, 2, 3, 5, 5][l - 1] + ' HP.'; }, 'On rebirth, 2 damage to all enemies.'],
      tunzio: [function (l) { return 'Spikes: whoever hits it takes ' + (l < 3 ? 1 : upTo4(l) - 1) + ' damage.'; }, 'Its spikes ignore shields.'],
      colore: [function (l) { return 'When attacking: ' + upTo4(l) + ' damage also to an adjacent enemy.'; }, 'Hits both adjacent enemies.'],
      potion: function (v) { return '+' + v + ' HP to your creature until the end of this turn, or heals you (up to 30). With your Ghost on the field, 2 more.'; },
      blade: function (v) { return '+' + v + ' attack to your creature until the end of this turn. On a Monster, 2 more.'; },
      stone: function (v) { return '+' + v + ' shield to your creature until the end of this turn. On an Insect, 1 more.'; },
      bolt: function (v) { return v + ' damage to an enemy creature. With your Night creature, 2 more.'; },
      meteor: function (v) { return v + ' damage to every enemy creature. With your Light creature, 1 more.'; },
      frost: function (v) { return '−' + v + ' attack to an enemy creature until the end of this turn. With your Plant on the field, 2 more.'; },
      feather: function (v) { return 'Until the end of this turn, if your creature falls it returns with ' + v + ' HP. On a Beast, 2 more.'; }
    },
    fr: {
      burletta: [function (l) { return 'Sa première attaque frappe en premier, avec +' + v12(l) + '. Si la cible est abattue, il ne subit pas de riposte.'; }, 'On ne peut pas le toucher avant qu’il attaque ou pare.'],
      zizabel: [function (l) { return 'Quand il attaque, il retire ' + upTo4(l) + ' de bouclier à sa cible avant de frapper.'; }, 'Le bouclier qu’il retire devient le sien.'],
      lahiri: [function (l) { return 'Tes sorts valent +' + v12(l) + '.'; }, 'Le premier sort de la partie joué avec elle en jeu revient en main.'],
      aspasio: [function (l) { return 'Une attaque fait +' + upTo4(l) + ' dégâts, la suivante te soigne de ' + upTo4(l) + ' PV.'; }, 'Chaque attaque fait les deux.'],
      emiliano: [function (l) { return 'Une fois sur deux qu’il attaque ou bloque : éclair de ' + (l < 3 ? 1 : 2) + ' sur un ennemi au hasard, sans tenir compte du bouclier.'; }, 'L’éclair touche deux ennemis.'],
      santino: [function (l) { return 'Firewall : le premier dégât que chacune de tes créatures subit dans un tour est réduit de ' + (l < 3 ? 1 : l - 1) + '.'; }, 'Ce premier dégât est entièrement annulé.'],
      sandra: [function (l) { return 'En arrivant ou en montant, elle marque l’ennemi qui a le plus de PV : il subit +' + (l < 3 ? 1 : Math.min(l, 4) - 1) + ' dégâts à chaque coup.'; }, 'Quand la cible tombe, elle en verrouille une autre.'],
      mariute: [function (l) { return 'Qui échange des coups avec lui perd ' + v12(l) + ' en attaque jusqu’à la fin du combat (jamais sous 1).'; }, 'La fumée touche aussi les deux voisins.'],
      spinosa: [function (l) { return 'À sa mort : ' + upTo4(l) + (l === 1 ? ' épine' : ' épines') + ' de 1 dégât sur des ennemis au hasard.'; }, 'Chaque épine fait 2 dégâts.'],
      ugo: [function (l) { return l < 4 ? 'À sa mort, une autre de tes créatures gagne +' + l + ' attaque et +' + l + ' PV (1 de plus si Fantôme).' : 'À sa mort, toutes tes créatures gagnent +3 attaque et +3 PV (Fantômes 4).'; }, 'La première mort, il revient avec 1 PV.'],
      ciro: [function (l) { return 'En arrivant ou en montant : ' + upTo4(l) + ' dégâts à un ennemi au hasard (1 de plus avec un autre Fantôme).'; }, 'Le premier coup de chaque tour ne fait rien.'],
      massimo: [function () { return 'En arrivant ou en montant : +1 PV à une autre de tes créatures, la plus à gauche.'; }, 'À la fin de ton tour tu récupères 1 PV.'],
      tony: [function (l) { return 'À la fin de ton tour : +' + v12(l) + ' attaque. Avec 2 autres Monstres, +1 PV aussi.'; }, 'S\u2019il tue, il attaque encore.'],
      pierpaolo: [function (l) { return 'En arrivant ou en montant : +' + upTo4(l) + ' attaque à une autre de tes créatures (+1 PV si Monstre).'; }, 'L\u2019ennemi le plus fort perd 3 attaque jusqu\u2019à la fin du tour.'],
      franco: [function (l) { return 'En arrivant ou en montant : tes autres créatures gagnent +' + upTo4(l) + ' PV' + (l >= 3 ? ' (Monstres 1 de plus).' : '.'); }, 'Tes autres créatures ont +1 bouclier.'],
      andreina: [function () { return 'Piège l\u2019ennemi le plus fort : il n\u2019attaque pas et ne bloque pas jusqu\u2019à la fin du tour adverse. Tes Insectes attaquent avec +1.'; }, 'Les Insectes font +2.'],
      maura: [function (l) { return 'Poison : chaque coup fait ' + upTo4(l) + ' dégâts en plus qui ignorent le bouclier (1 de plus avec 2 autres Insectes).'; }, 'Touche aussi les deux ennemis voisins.'],
      rina: [function (l) { return 'Sa première attaque gagne +' + (upTo4(l) + 1) + '. Celle des autres Insectes +1.'; }, 'Un coup ne lui retire jamais plus de 4 PV.'],
      mauro: [function (l) { return 'Lui et tes autres créatures de la Nuit ont +' + v12(l) + ' attaque.'; }, 'La Nuit ignore le bouclier ennemi.'],
      palmiro: [function (l) { return 'Quand il blesse, il récupère ' + upTo4(l) + ' PV ; les autres de la Nuit 1.'; }, 'S\u2019il tue, il récupère tout.'],
      daniele: [function (l) { return 'Chaque fois qu\u2019il est blessé : +' + v12(l) + ' attaque pour lui et +1 attaque pour tes autres créatures de la Nuit.'; }, 'Le premier coup mortel le laisse à 1 PV.'],
      gennaro: [function (l) { return 'À chacun de tes tours : +' + v12(l) + ' attaque.'; }, 'En devenant or : 2 dégâts à tous les ennemis.'],
      adalberto: [function (l) { return 'Seul l\u2019ennemi qui a le moins de PV parmi ceux qui peuvent bloquer peut le bloquer. Il attaque avec +' + v12(l) + ' dégâts.'; }, 'Les dégâts en trop qui passent au joueur sont doublés.'],
      peppe: [function (l) { return 'Il doit bloquer un attaquant s\u2019il le peut. Il peut bloquer même après avoir attaqué. À sa mort tu récupères ' + upTo4(l) + ' PV.'; }, 'À sa mort, tes créatures récupèrent tous leurs PV.'],
      nicoletta: [function (l) { return 'La première mort, elle revient avec ' + [1, 2, 3, 5, 5][l - 1] + ' PV.'; }, 'En renaissant, 2 dégâts à tous les ennemis.'],
      tunzio: [function (l) { return 'Épines : qui le frappe subit ' + (l < 3 ? 1 : upTo4(l) - 1) + ' dégât(s).'; }, 'Ses épines ignorent le bouclier.'],
      colore: [function (l) { return 'En attaquant : ' + upTo4(l) + ' dégâts aussi à un ennemi voisin.'; }, 'Touche les deux ennemis voisins.'],
      potion: function (v) { return '+' + v + ' PV à ta créature jusqu\u2019à la fin de ce tour, ou te soigne (30 maximum). Avec un de tes Fantômes, 2 de plus.'; },
      blade: function (v) { return '+' + v + ' attaque à ta créature jusqu\u2019à la fin de ce tour. Sur un Monstre, 2 de plus.'; },
      stone: function (v) { return '+' + v + ' bouclier à ta créature jusqu\u2019à la fin de ce tour. Sur un Insecte, 1 de plus.'; },
      bolt: function (v) { return v + ' dégâts à une créature adverse. Avec une de tes créatures de la Nuit, 2 de plus.'; },
      meteor: function (v) { return v + ' dégâts à toutes les créatures adverses. Avec une de tes créatures de la Lumière, 1 de plus.'; },
      frost: function (v) { return '−' + v + ' attaque à une créature adverse jusqu\u2019à la fin de ce tour. Avec une de tes Plantes, 2 de plus.'; },
      feather: function (v) { return 'Jusqu\u2019à la fin de ce tour, si ta créature tombe elle revient avec ' + v + ' PV. Sur une Bête, 2 de plus.'; }
    }
  };

  function U() { return window.BazarUI; }
  function lang() { return U() ? U().lang() : 'it'; }
  function t(k, v) {
    var s = TXT[lang()][k];
    return v ? s.replace(/\{(\w+)\}/g, function (m, x) { return v[x]; }) : s;
  }
  function chosen() {
    var k = null;
    try { k = localStorage.getItem(DECK_KEY); } catch (e) {}
    return KEYS.indexOf(k) >= 0 ? k : KEYS[0];
  }
  function choose_(k) { try { localStorage.setItem(DECK_KEY, k); } catch (e) {} }
  function deckName(k) { return E.DECKS[k].cats.map(function (c) { return t('cats')[c]; }).join(' + '); }
  // due cornicette a ventaglio, una per categoria, ognuna con il suo emblema: il disegno di un mazzo
  function fanPic(k, w) {
    var c = E.DECKS[k].cats, cw = w * 0.86;
    return '<span class="dk-fan" style="width:' + w * 1.6 + 'px;height:' + w * 1.3 + 'px">' + c.map(function (cat, i) {
      var side = i ? 1 : -1;
      return '<span class="dk-half" style="width:' + cw + 'px;margin-left:' + (-cw / 2) + 'px;transform:translateX(' + side * w * 0.38 + 'px) rotate(' + side * 8 + 'deg)">' +
        '<img src="img/small_' + cat + '.webp" alt=""><img class="dk-em" src="img/cat_' + CAT[cat] + '.webp" alt=""></span>';
    }).join('') + '</span>';
  }

  // ---------- il palco ----------
  var box = null, S3 = null, scale = 1;
  var G = null;      // partita in corso
  var page = null;   // 'choose' | 'play'
  var session = 0;   // cambia a ogni uscita: le attese vecchie si fermano
  // il mio posto nella partita: contro la CPU sono sempre 0, online chi ospita è 0 e l'altro 1
  var ME = 0, FOE = 1;
  // riga del campo: 0 la mia (in basso), 1 quella dell'avversario
  function side(p) { return p === ME ? 0 : 1; }
  function seat(n) { ME = n; FOE = 1 - n; }
  function el(id) { return document.getElementById(id); }
  function mount() {
    if (box) return;
    box = document.createElement('div'); box.id = 'dk';
    box.innerHTML = '<div id="dkS"></div>';
    document.body.appendChild(box);
    S3 = box.firstChild;
    box.addEventListener('pointerdown', down);
    box.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('click', click);
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('resize', fit);
  }
  function fit() {
    if (!box || !page) return;
    var cs = getComputedStyle(box), l = parseFloat(cs.paddingLeft) || 0, r = parseFloat(cs.paddingRight) || 0;
    var w = box.clientWidth - l - r, h = box.clientHeight, old = W;
    W = Math.max(BASE, Math.floor(H * w / h)); DX = (W - BASE) / 2;
    scale = Math.min(w / W, h / H);
    DECK_AT[0].x = DECK_AT[1].x = W - 148;
    S3.style.width = W + 'px';
    // se avanza spazio in altezza resta in alto: la mano tocca sempre il bordo sotto
    S3.style.left = (l + w / 2) + 'px';
    S3.style.top = (h - H * scale / 2) + 'px';
    S3.style.transform = 'translate(-50%,-50%) scale(' + scale + ')';
    if (W === old || !S3.firstChild) return;
    if (page === 'choose') renderChoose();
    else if (G && !G.busy) render();
  }
  // coordinate sul palco
  function pt(x, y) { var r = S3.getBoundingClientRect(); return { x: (x - r.left) / scale, y: (y - r.top) / scale }; }
  function center(node) { var r = node.getBoundingClientRect(); return pt(r.left + r.width / 2, r.top + r.height / 2); }
  function open(p) { mount(); U().fx.on(p === 'play'); page = p; box.className = 'on ' + p; fit(); }
  function close() {
    session++;
    clearTimeout(reactTimer); clearTimeout(blockTimer); clearTimeout(orderTimer); clearTimeout(press && press.timer);
    clearInterval(ticker); ticker = 0;
    if (picking) { clearInterval(picking.timer); picking = null; }
    G = null; page = null; press = null; drag = null; reactTimer = 0; blockTimer = 0; blockDone = null; reactDone = null; orderDone = null;
    if (U()) { U().evolveEnd(); U().fx.on(false); }
    if (box) { box.className = ''; S3.innerHTML = ''; }
    if (U()) U().rerender();
  }

  // ---------- scelta del mazzo ----------
  function renderChoose() {
    var mine = chosen();
    var cards = KEYS.map(function (k) {
      var d = E.DECKS[k], on = k === mine;
      return '<button class="dk-deck' + (on ? ' on' : '') + '" data-deck="' + k + '">' + fanPic(k, 60) +
        '<b>' + deckName(k) + '</b><small>' + SPELLS.filter(function (s) { return d.spells[s]; }).map(function (s) { return U().nameOf(s + '_1'); }).join(', ') + '</small>' +
        '<em>' + (picking ? (on ? t('playLast') : t('play')) : on ? t('inUse') : t('use')) + '</em></button>';
    }).join('');
    S3.innerHTML = '<div class="dk-head"><button data-k="back">' + t('back') + '</button><h2>' + (picking ? t('pickTitle') + (picking.until ? ' <span id="dkleft">' + pickLeft() + '</span>' : '') : t('yours')) + '</h2><button data-k="help">' + t('rules') + '</button></div>' +
      '<div class="dk-decks">' + cards + '</div><div class="dk-soon">' + t('soon') + '</div>';
  }

  // prima di una partita: toccando un mazzo si comincia; online c'è anche un tempo
  var picking = null;
  function pickLeft() { return Math.max(0, Math.ceil((picking.until - Date.now()) / 1000)); }
  function pick(then, back, secs) {
    close();
    open('choose');
    picking = { then: then, back: back, until: secs ? Date.now() + secs * 1000 : 0 };
    if (secs) picking.timer = setInterval(function () {
      var left = pickLeft(), n = el('dkleft');
      if (n) n.textContent = left;
      if (!left) picked_(chosen());
    }, 250);
    renderChoose();
  }
  function picked_(k) {
    var then = picking.then;
    choose_(k); close(); then(k);
  }

  // ---------- carte ----------
  function monId(u) { return u.chr + '_' + u.lv; }
  function desc(chr, lv) {
    var p = PW[lang()][chr];
    return p[0](lv) + (lv === E.GOLD ? ' ' + p[1] : '');
  }
  // i valori che servono alla carta del gioco; ref sono quelli di partenza, per colorare i cambiamenti
  function monParts(c, p, onField) {
    var s = E.STATS[c.chr][(c.lv || 1) - 1], u = { id: c.chr + '_' + (c.lv || 1), uid: c.uid };
    if (onField) {
      u.atk = E.atk(G.S, p, c); u.hp = E.hp(c); u.max = E.maxHp(c); u.armor = E.shield(G.S, p, c); u.web = c.web || 0; u.mark = E.marked(G.S, p, c) ? 1 : 0;
    } else { u.atk = s[0]; u.hp = s[1]; u.max = s[1]; u.armor = s[2]; }
    var cost = E.CHR[c.chr].cost;
    return { u: u, o: { ref: { atk: s[0], hp: s[1], armor: s[2] }, desc: desc(c.chr, c.lv || 1), pips: cost, need: E.colorNeed(cost) } };
  }
  function spellText(c, n) { var v = n || E.SPELL[c.s].v[c.lv - 1]; return { potion: '+' + v + ' HP', blade: '+' + v + ' ATK', stone: '+' + v + ' DEF', bolt: '\u2212' + v + ' HP', meteor: '\u2212' + v + ' HP', frost: '\u2212' + v + ' ATK', feather: v + ' HP' }[c.s]; }
  function merged(a, b) { for (var k in b) a[k] = b[k]; return a; }
  function manaCard(color, w, big) {
    var m = MANA[lang()][color];
    if (big) {
      return '<div class="card spell mana" style="--cw:' + w + 'px"><img class="tpl" src="img/frame_' + color + '.webp" alt=""><div class="art"><img src="img/cat_' + CAT[color] + '.webp" alt=""></div>' +
        '<div class="nm"><span>' + U().esc(m[0]) + '</span></div><div class="lv">' + t('cats')[color] + '</div><div class="ds"><p>' + U().esc(m[1]) + '</p></div><span class="foot">MANA</span></div>';
    }
    return '<div class="card spell mana sm" style="--cw:' + w + 'px"><img class="tpl" src="img/small_' + color + '.webp" alt=""><div class="art"><img src="img/cat_' + CAT[color] + '.webp" alt=""></div><span class="foot">MANA</span></div>';
  }
  // una carta della mano (o ingrandita)
  function cardFace(c, w, big, cost) {
    if (c.t === 'mana') return manaCard(c.c, w, big);
    if (c.t === 'spell') {
      var v = E.SPELL[c.s].v[c.lv - 1];
      // le mie magie in mano, e quella che l'avversario sta giocando, mostrano il valore vero
      var real = c.real || (G && G.S && E.find(G.S.p[ME].hand, c.uid) ? E.spellValue(G.S, ME, c, null) : v);
      return U().cardHTML({ id: c.s + '_' + c.lv, uid: c.uid }, { small: !big, cw: w, pips: E.costOf(c), need: 0, foot: spellText(c, real), up: real > v, desc: PW[lang()][c.s](v) });
    }
    var m = monParts(c, ME, false);
    return U().cardHTML(m.u, merged(m.o, { small: !big, cw: w }));
  }
  // in mano, al posto del livello c'è il costo: verde se la carta si può giocare adesso, grigio se no
  function handFace(c, w) {
    if (c.t === 'mana') return cardFace(c, w, false);
    var S = G.S, me = S.p[ME], cost = E.costOf(c);
    // verde solo se il mana già in campo basta: quello che darebbe un sacrificio non conta
    var ok = c.t === 'spell' ? cost <= E.freeAll(me) : S.active === ME && E.canPay(me, E.CHR[c.chr].fam, cost) && canPlace(c);
    return cardFace(c, w, false, true).replace(/<div class="plv">[^<]*<\/div>/, '<div class="dk-cost' + (ok ? ' ok' : '') + '">' + cost + '</div>');
  }
  function fieldCard(c, p, w, big) {
    var m = monParts(c, p, true);
    if (!big) { delete m.o.pips; delete m.o.need; }
    else m.o.team = G.S.p[p].field.filter(function (x) { return E.hp(x) > 0; }).map(function (x) { return x.chr; }).join(',');
    return U().cardHTML(m.u, merged(m.o, { small: !big, cw: w }));
  }

  // ---------- disegno del campo ----------
  function geo(n, p) {
    var gap = 8, wide = p ? 520 : 580, max = p ? 100 : 116, w = Math.min(max, (wide - gap * (Math.max(n, 1) - 1)) / Math.max(n, 1));
    return { w: w, gap: gap, x0: DX + (p ? 375 : 405) - (n * (w + gap) - gap) / 2, y: p ? 6 : 158 };
  }
  function fanPos(j, n) {
    var d = j - (n - 1) / 2, o = G.open, w = o ? 96 : 76, stepX = o ? Math.min(88, 560 / n) : Math.min(44, 320 / n);
    return { w: w, x: DX + 405 + d * stepX - w / 2, y: (o ? 262 : 338) + d * d * (o ? 1.8 : 2.2), r: d * (o ? 3 : 5) };
  }
  function at(x, y, inner, attrs, cls, style) {
    return '<div class="dk-c' + (cls ? ' ' + cls : '') + '"' + (attrs || '') + ' style="left:' + x + 'px;top:' + y + 'px;' + (style || '') + '">' + inner + '</div>';
  }
  var DECK_AT = [{ x: 656, y: 304 }, { x: 656, y: 12 }];
  function backCard(x, y, cls) { return '<div class="dk-back' + (cls ? ' ' + cls : '') + '" style="left:' + x + 'px;top:' + y + 'px"></div>'; }
  function canAct() { return G && !G.busy && G.S.winner === null && G.S.active === ME && !G.S.pending && G.started; }
  // le creature scelte per attaccare, ancora valide
  function picked() { return canAct() ? G.sel.filter(function (u) { return E.canAttack(G.S, ME, u); }) : []; }
  // numero dell'attacco sulla carta: 1 sull'attaccante, 1 (o 1a, 1b) su chi lo para
  function marks() {
    var q = G.S.pending, out = {};
    if (!q) return out;
    var b = blocksNow();
    q.list.forEach(function (a, i) {
      if (i < q.i) return;
      out[a] = { n: i + 1, color: LINES[i % LINES.length] };
      (b[a] || []).forEach(function (d) { out[d] = out[a]; });
    });
    return out;
  }
  var LINES = ['#ffd23c', '#4fd0ff', '#ff6ad5', '#8dff6a', '#ff8a3c'];
  // le parate come si vedono ora: mentre le scelgo, o mentre scelgo l'ordine dei colpi
  function blocksNow() {
    var q = G.S.pending;
    if (G.defend) return G.defend.blocks;
    if (!G.ordering) return q.blocks;
    var out = {};
    Object.keys(q.blocks).forEach(function (a) { out[a] = orderOf(a); });
    return out;
  }
  // i difensori di un attaccante: prima quelli già toccati, poi gli altri
  function orderOf(a) {
    var tapped_ = G.ordering.picked[a] || [];
    return tapped_.concat(G.S.pending.blocks[a].filter(function (d) { return tapped_.indexOf(d) < 0; }));
  }
  // una linea colorata da ogni attaccante a chi lo para; con più difensori il numero è l'ordine dei colpi
  function linesHTML() {
    var S = G.S, q = S.pending;
    if (!q) return '';
    var b = blocksNow(), tag = marks(), svg = '', nums = '';
    function spot(p, uid) {
      var list = S.p[p].field, g = geo(list.length, side(p));
      for (var j = 0; j < list.length; j++) if (list[j].uid === uid) return { x: g.x0 + j * (g.w + g.gap) + g.w / 2, y: side(p) ? g.y + g.w * 1.11 + 1 : g.y - 2 };
      return null;
    }
    q.list.forEach(function (a, i) {
      if (i < q.i || !b[a]) return;
      var from = spot(q.p, a); if (!from) return;
      b[a].forEach(function (d, k) {
        var to = spot(1 - q.p, d); if (!to) return;
        var path = 'x1="' + from.x + '" y1="' + from.y + '" x2="' + to.x + '" y2="' + to.y + '"';
        svg += '<line ' + path + ' stroke="#000b" stroke-width="7" stroke-linecap="round"/><line ' + path + ' stroke="' + tag[a].color + '" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="' + from.x + '" cy="' + from.y + '" r="4" fill="' + tag[a].color + '"/><circle cx="' + to.x + '" cy="' + to.y + '" r="4" fill="' + tag[a].color + '"/>';
        if (b[a].length > 1) nums += '<b class="dk-ord" style="left:' + (from.x + (to.x - from.x) * 0.7) + 'px;top:' + (from.y + (to.y - from.y) * 0.7) + 'px;border-color:' + tag[a].color + '">' + (k + 1) + '</b>';
      });
    });
    return '<svg class="dk-links" width="' + W + '" height="390" viewBox="0 0 ' + W + ' 390">' + svg + '</svg>' + nums;
  }
  function reacting() { return G && G.S.pending && G.S.pending.stage === 'react' && G.waitReact; }
  function render() {
    if (page !== 'play') return;
    var S = G.S, h = '<div class="dk-line"></div>';
    var sel = picked(), tag = marks(), q = S.pending, df = G.defend;
    [FOE, ME].forEach(function (p) {
      var list = S.p[p].field, g = geo(list.length, side(p));
      list.forEach(function (c, j) {
        var cls = [];
        if (p === ME) {
          if (E.canAttack(S, ME, c.uid) && canAct()) cls.push('ready');
          if (S.active === ME && (c.sick || c.done) && !q && !c.tapped) cls.push('rest');
          if (sel.indexOf(c.uid) >= 0 || (df && df.picked.indexOf(c.uid) >= 0)) cls.push('sel');
          if (df && !c.web && !c.tapped) cls.push('ready');
        }
        if (c.tapped) cls.push('tapped');
        if (q && q.p === p && q.list.indexOf(c.uid) >= q.i) cls.push('hitter');
        if (q && q.p !== p && tag[c.uid]) cls.push('prey');
        if (G.ordering && p === FOE && tag[c.uid]) cls.push('ready');
        h += at(g.x0 + j * (g.w + g.gap), g.y, fieldCard(c, p, g.w) + (tag[c.uid] ? '<b class="dk-mark" style="background:' + tag[c.uid].color + '">' + tag[c.uid].n + '</b>' : ''), ' data-z="field" data-p="' + p + '" data-t="' + c.uid + '"', cls.join(' '));
      });
    });
    h += linesHTML();
    // i mana: i miei grandi col numero di quelli liberi, i suoi piccoli
    [FOE, ME].forEach(function (p) {
      var me_ = S.p[p], far = side(p);
      E.DECKS[me_.key].cats.forEach(function (color, j) {
        if (!me_.mana[color]) return;
        var n = E.free(me_, color) - ((me_.temp && me_.temp[color]) || 0), w = far ? 44 : 84;
        // la pila: sotto restano i mana già messi, sfalsati in alto a destra
        var under = Math.min(me_.mana[color], 8) - 1;
        var dx = Math.min(far ? 3 : 6, (far ? 6 : 22) / (under || 1)), dy = Math.min(far ? 2 : 4, (far ? 5 : 12) / (under || 1));
        for (var k = under; k > 0; k--) h += at((far ? 8 + j * 52 : 10) + k * dx, (far ? 14 : 158 + j * 104) - k * dy, manaCard(color, w), '', 'pile under', 'filter:brightness(' + (1 - k * 0.06) + ')');
        h += at(far ? 8 + j * 52 : 10, far ? 14 : 158 + j * 104, manaCard(color, w) + '<b class="dk-num dk-' + color + '">' + n + '</b>', ' data-z="pile" data-p="' + p + '" data-k="' + color + '"', n ? 'pile' : 'pile empty');
      });
    });
    [FOE, ME].forEach(function (p) { h += trayHTML(p); });
    [FOE, ME].forEach(function (p) {
      var d = DECK_AT[side(p)], n = S.p[p].deck.length;
      h += (n ? backCard(d.x, d.y, 'stack') : '') + '<b class="dk-cnt" style="left:' + d.x + 'px;top:' + (d.y + 62) + 'px">' + n + '</b>';
    });
    var turn = G.started && S.winner === null ? S.active : -1;
    h += '<div class="dk-box foe' + (turn === FOE ? ' turn' : '') + '" data-t="face"><span' + (G.net ? ' class="nm"' : '') + '>' + (G.net ? U().esc(G.net.name) : 'CPU') + '</span><b>' + Math.max(0, S.p[FOE].life) + '</b><small>' + t('hand', { n: S.p[FOE].hand.length }) + '</small></div>';
    h += '<div class="dk-box me' + (turn === ME ? ' turn' : '') + '" data-t="me"><span>' + t('you') + '</span><b>' + Math.max(0, S.p[ME].life) + '</b></div>';
    function timer(secs, from) { return G.tut ? '' : '<div class="dk-time" style="top:200px"><i style="animation-duration:' + secs + 's;animation-delay:-' + ((Date.now() - from) / 1000).toFixed(2) + 's"></i></div>'; }
    if (df) {
      var none = !Object.keys(df.blocks).length;
      h += '<button class="dk-btn go" data-k="block" style="top:150px">' + (none ? t('letPass') : t('block')) + '</button>' + timer(BLOCK_SECONDS, df.from);
    } else if (G.ordering) {
      h += '<button class="dk-btn go dk-small" data-k="order" style="top:150px">' + t('confirm') + '</button>' + timer(ORDER_SECONDS, G.ordering.from);
    } else if (reacting()) {
      h += '<button class="dk-btn go" data-k="pass" style="top:150px">' + t('pass') + '</button>' + timer(REACT_SECONDS, G.reactFrom);
    } else {
      // il bottone c'è sempre nel mio turno: il primo tocco le sceglie tutte, il secondo attacca
      if (G.started && S.winner === null && S.active === ME) h += '<button class="dk-btn dk-atk" data-k="attack" style="top:96px"' + (canAct() && E.attackers(S, ME).length ? '' : ' disabled') + '>' + t('attack') + (sel.length ? ' (' + sel.length + ')' : '') + '</button>';
      h += G.discard ? '<button class="dk-btn" data-k="nodiscard" style="top:150px">' + t('cancel') + '</button>'
        : '<button class="dk-btn go" data-k="end" style="top:150px"' + (canAct() ? '' : ' disabled') + '>' + t('end') + '</button>';
    }
    h += '<button class="dk-btn" data-k="quit" style="top:206px">' + t('quit') + '</button>';
    h += '<div id="dkmsg">' + (df ? df.warn || t('blockHint') : G.ordering ? t('orderHint') : reacting() ? t('attacked') : G.discard ? t('discard') : G.note) + '</div>';
    if (G.net) h += '<div id="dkclock">' + clockText() + '</div>';
    var hand = S.p[ME].hand;
    if (G.started) hand.forEach(function (c, j) {
      var p = fanPos(j, hand.length);
      h += at(p.x, p.y, handFace(c, p.w), ' data-z="hand" data-uid="' + c.uid + '"', 'hc' + (G.open && !G.discard && !playable(c) ? ' no' : '') + (G.hide === c.uid ? ' gone' : ''), 'transform:rotate(' + p.r + 'deg);z-index:' + (10 + j));
    });
    h += '<div id="dktop"></div><div id="dkov"></div>';
    S3.innerHTML = h;
    confirmDraw();
    overlayHTML();
    U().fitText();
    finish();
  }
  // ---------- mana temporaneo ----------
  var TRAY_W = 108;
  function tempList(p) {
    var t_ = G.S.p[p].temp || {}, out = [];
    Object.keys(t_).forEach(function (c) { for (var i = 0; i < t_[c]; i++) out.push(c); });
    return out;
  }
  // il posto del pallino i di n nella vaschetta
  function orbAt(p, i, n) { var y = side(p) ? 74 : 88; return { x: 5 + TRAY_W / 2 + (i - (n - 1) / 2) * 36, y: y + 40 }; }
  function trayHTML(p) {
    var list = tempList(p); if (!list.length) return '';
    var y = side(p) ? 74 : 88;
    return '<div class="dk-temp" data-p="' + p + '" style="top:' + y + 'px;width:' + TRAY_W + 'px"><b><u></u>' + t('temp') + '</b>' + list.map(function (c, i) {
      return '<i style="left:' + (orbAt(p, i, list.length).x - 5) + 'px;--c:' + BazarSacrifice.COLOR[c] + '"></i>';
    }).join('') + '</div>';
  }
  // ---------- conferma di evoluzione e sacrificio ----------
  // la creatura su cui stai lasciando la carta: conta il suo posto di partenza. A campo non pieno
  // per sacrificare bisogna puntare il centro, altrimenti le si passa accanto
  function targetAt(d, p) {
    var c = d.info.card;
    if (p.y > 300 || p.y < 120 || !canAct()) return null;
    if (d.z === 'field') { var twin = fuseAt(d, p); return twin ? { u: twin, move: { k: 'fuse', a: c.uid, b: twin.uid } } : null; }
    if (c.t !== 'mon') return null;
    var field = G.S.p[ME].field, g = geo(field.length, 0), full = field.length >= E.MAX_FIELD;
    for (var j = 0; j < field.length; j++) {
      var u = field[j], same = u.chr === c.chr && u.lv < 4;
      if (Math.abs(p.x - (g.x0 + j * (g.w + g.gap) + g.w / 2)) >= g.w * (same ? 0.35 : full ? 0.5 : 0.2)) continue;
      var m = { k: same ? 'evolve' : 'swap', a: c.uid, b: u.uid };
      if (!same && (G.tut || (!full && !E.check(G.S, ME, m).ok))) continue;
      return { u: u, move: m };
    }
    return null;
  }
  function ask(hit) {
    var r = E.check(G.S, ME, hit.move);
    if (!r.ok) { say(t('why')[r.why] || ''); render(); return; }
    clearTimeout(G.endT);
    G.confirm = hit.move; G.open = false; G.sel = []; render();
  }
  function confirmDraw() {
    var m = G.confirm; if (!m) return;
    var fuse = m.k === 'fuse', field = G.S.p[ME].field;
    var u = E.find(field, m.b), from = fuse ? E.find(field, m.a) : handCard(m.a);
    var node = u && S3.querySelector('.dk-c[data-z="field"][data-t="' + m.b + '"]');
    var source = from && S3.querySelector(fuse ? '.dk-c[data-z="field"][data-t="' + m.a + '"]' : '.dk-c[data-z="hand"][data-uid="' + m.a + '"]');
    if (!canAct() || !node || !source) { G.confirm = null; return; }
    var x = node.offsetLeft, y = node.offsetTop, w = node.firstChild.offsetWidth, h = node.firstChild.offsetHeight;
    var sac = m.k === 'swap', card = source.firstChild.cloneNode(true);
    card.style.setProperty('--cw', w + 'px');
    source.style.visibility = 'hidden';
    var label = sac ? t('sacOk', { n: E.sacValue(u) }) : t('evolveOk', { n: Math.max(u.lv, fuse ? from.lv : 0) + 1 });
    var lx = Math.max(4, Math.min(W - 138, x + w / 2 - 67));
    S3.querySelector('#dktop').insertAdjacentHTML('beforebegin',
      '<div class="dk-frame' + (sac ? ' sac' : '') + '" style="left:' + (x - 3) + 'px;top:' + (y - 3) + 'px;width:' + (w + 6) + 'px;height:' + (h + 6) + 'px"></div>' +
      '<div class="dk-c dk-pre" style="left:' + x + 'px;top:' + (y - 14) + 'px"></div>' +
      '<button class="dk-conf' + (sac ? ' sac' : '') + '" data-k="yes" style="left:' + lx + 'px;top:' + (y + h + 6) + 'px">' + label + '</button>' +
      '<button class="dk-nope" data-k="no" aria-label="' + t('cancel') + '" style="left:' + (x + w - 18) + 'px;top:' + (y - 28) + 'px">\u2715</button>');
    S3.querySelector('.dk-pre').appendChild(card);
  }
  function confirmYes() {
    var m = G.confirm, pre = S3.querySelector('.dk-pre .card');
    if (!m) return;
    G.dropAt = pre ? pre.getBoundingClientRect() : null;
    G.confirm = null; render();
    act(m);
  }
  // a partita finita, dopo un momento, la finestra degli altri modi
  function finish() {
    var S = G.S, n = session;
    if (S.winner === null || G.busy || G.ended) return;
    G.ended = true;
    var net = G.net;
    if (net) net.over(S.winner === ME);
    setTimeout(function () {
      if (!alive(n)) return;
      U().deckEnd(S.winner === ME, Math.ceil(S.turn / 2), G.deckOut ? function () { return t('deckOut'); } : null,
        net ? null : function () { pick(start); }, net ? function () { net.leave(); close(); } : close, net && net.name);
    }, 900);
  }
  function playable(c) {
    var S = G.S, me = S.p[ME];
    if (reacting()) return c.t === 'spell' && E.costOf(c) <= E.freeAll(me);
    if (!canAct()) return false;
    if (c.t === 'mana') return !me.put;
    if (c.t === 'spell') return E.costOf(c) <= E.freeAll(me);
    return canPlace(c);
  }
  // in campo, sopra una copia o al posto di una creatura sacrificata
  function canPlace(c) {
    var S = G.S, field = S.p[ME].field;
    if (field.length < E.MAX_FIELD && E.canPay(S.p[ME], E.CHR[c.chr].fam, E.costOf(c))) return true;
    return field.some(function (u) { return E.check(S, ME, { k: u.chr === c.chr && u.lv < 4 ? 'evolve' : 'swap', a: c.uid, b: u.uid }).ok; });
  }
  function say(text, keep) {
    if (!G) return;
    G.note = text;
    var m = el('dkmsg'); if (m && !reacting() && !G.defend && !G.ordering) m.textContent = text;
    clearTimeout(G.sayT);
    var mineG = G;
    if (!keep) G.sayT = setTimeout(function () { if (G === mineG) { G.note = ''; var n = el('dkmsg'); if (n && !reacting() && !G.defend && !G.ordering) n.textContent = ''; } }, 2200);
  }

  // ---------- finestre ----------
  function overlayHTML() {
    var o = el('dkov'); if (!o) return;
    var S = G.S, h = '';
    if (G.zoom && G.zoom.back) {
      h = '<div class="dk-shade" data-k="unzoom"><img class="dk-bigback" src="img/deck_back.webp" alt=""></div>';
    } else if (G.zoom) {
      var z = G.zoom, c = z.card;
      // sul telefono: carta a tutta altezza a sinistra, scheda con il testo a destra
      var sheet = U().sheetOn(), cw = sheet ? 252 : 230;
      h = '<div class="dk-shade' + (sheet ? ' sheetview' : '') + '" data-k="unzoom">' + (z.field ? fieldCard(c, z.p, cw, true) : cardFace(c, cw, true, c.t !== 'mana'));
      var gild = z.field && z.p === ME && c.lv === 4 && canAct() ? '<button class="dk-gild" data-k="gild" data-uid="' + c.uid + '">' + t('gild', { n: E.gildCost(c) }) + '</button>' : '';
      h += sheet ? '<div class="dk-side"><div class="dk-sheet"></div>' + gild + '</div></div>' : gild + '</div>';
    } else if (G.asking) {
      h = '<div class="dk-shade"><p>' + t(G.net ? 'quitOnline' : 'quitAsk') + '</p><div class="dk-row"><button data-k="stay">' + t('stay') + '</button><button data-k="leave">' + t('leave') + '</button></div></div>';
    } else if (!G.started) {
      h = '<div class="dk-shade solid"><h3>' + t('start') + '</h3><p>' + (S.active === ME ? t('youFirst') : t('foeFirst')) + '</p><div class="dk-row">' +
        S.p[ME].hand.map(function (c) { return '<span data-look="' + c.uid + '">' + cardFace(c, 94, false, c.t !== 'mana') + '</span>'; }).join('') + '</div><div class="dk-row">' +
        (G.kept ? '<p>' + t('waitFoe', { name: U().esc(G.net.name) }) + '</p>' :
          (S.p[ME].mulled ? '' : '<button data-k="redraw">' + t('redraw') + '</button>') + '<button class="go" data-k="keep">' + t('keep') + '</button>') + '</div></div>';
    }
    o.innerHTML = h;
    U().fitText();
    var box_ = o.querySelector('.dk-sheet');
    var shown_ = !box_ && G.zoom && !G.zoom.back && o.querySelector('.dk-shade > .card');
    if (shown_) shown_.insertAdjacentHTML('afterend', U().famHTML(shown_));
    if (box_) { box_.innerHTML = U().sheetHTML(o.querySelector('.dk-shade > .card')); U().fitSheet(box_.parentNode); }
  }

  // ---------- animazioni ----------
  function alive(n) { return G && n === session; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function calm() { return window.matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function anim(node, frames, opts) {
    if (!node || !node.animate || calm()) return Promise.resolve();
    var a = node.animate(frames, opts);
    return a.finished.catch(function () {});
  }
  function nodeOf(target, p) {
    if (target === 'face') return S3.querySelector(p === ME ? '.dk-box.foe' : '.dk-box.me');
    if (target === 'me') return S3.querySelector(p === ME ? '.dk-box.me' : '.dk-box.foe');
    return S3.querySelector('.dk-c[data-t="' + target + '"]');
  }
  function flyBack(p, face) {
    var top = el('dktop'); if (!top || calm()) return Promise.resolve();
    var d = DECK_AT[side(p)];
    top.insertAdjacentHTML('beforeend', backCard(d.x, d.y));
    var b = top.lastElementChild;
    var mid = 'translate(' + (W / 2 - d.x - 26) + 'px,' + (180 - d.y - 40) + 'px)';
    if (!face) {
      return anim(b, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-40px,20px) scale(1.3)', opacity: 1, offset: 0.4 }, { transform: 'translate(20px,-30px) scale(.4)', opacity: 0 }], { duration: 500, easing: 'ease-in-out', fill: 'forwards' }).then(function () { b.remove(); });
    }
    return anim(b, [{ transform: 'none' }, { transform: mid + ' scale(1.7) rotateY(0deg)', offset: 0.7 }, { transform: mid + ' scale(1.7) rotateY(90deg)' }], { duration: 420, easing: 'ease-out', fill: 'forwards' }).then(function () {
      b.remove();
      top.insertAdjacentHTML('beforeend', '<div class="dk-c" style="left:' + (DX + 345) + 'px;top:114px">' + cardFace(face, 110, false, face.t !== 'mana') + '</div>');
      var f = top.lastElementChild;
      return anim(f, [{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 180 }).then(function () { return wait(420); })
        .then(function () { return anim(f, [{ transform: 'none' }, { transform: 'translate(0,230px) scale(.7)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' }); })
        .then(function () { f.remove(); });
    });
  }
  // la magia o la carta che il computer sta giocando, mostrata un momento
  function show(card) {
    var top = el('dktop'); if (!top) return Promise.resolve();
    top.insertAdjacentHTML('beforeend', '<div class="dk-c dk-shown" style="left:' + (DX + 330) + 'px;top:70px">' + cardFace(card, 140, true, card.t !== 'mana') + '</div>');
    var n = top.lastElementChild;
    U().fitText();
    return wait(1100).then(function () { n.remove(); });
  }
  function evolution(n) {
    return new Promise(function (done) {
      (function look() { if (!alive(n) || !el('evo').className) done(); else setTimeout(look, 120); })();
    });
  }
  // gli effetti sono quelli dello scontro normale
  function fx() { return U().fx; }
  function boxOf(p) { return S3.querySelector(p === ME ? '.dk-box.me' : '.dk-box.foe'); }
  // porta sulla carta i numeri nuovi senza ridisegnare il campo, così le animazioni continuano
  function showNums(node, uid) {
    var S = G.S, u = null, p = 0;
    [0, 1].forEach(function (k) { var x = E.find(S.p[k].field, uid); if (x) { u = x; p = k; } });
    var old = node.querySelectorAll('.st');
    if (!u) { var h = node.querySelector('.st.h'); if (h) h.textContent = '0'; return; }
    var tmp = document.createElement('div'); tmp.innerHTML = fieldCard(u, p, 80);
    tmp.querySelectorAll('.st').forEach(function (s, i) { if (old[i]) { old[i].className = s.className; old[i].textContent = s.textContent; } });
    if (G.charge && G.charge[uid]) charged(node, G.charge[uid]);
  }
  // i danni in più di un solo colpo (Rina, Adalberto, Burletta): l'attacco sale sulla carta durante il colpo,
  // il ridisegno lo riporta com'era
  function charged(node, n) {
    var num = node && node.querySelector('.st.a'); if (!num) return;
    num.textContent = +num.textContent + n; num.className = 'st a buf';
  }
  // chi nello stesso colpo è ferita e curata (Palmiro, le Piante): prima si vede il danno, poi la cura
  var HEAL_AFTER = 850;
  function healsAfter(ev) {
    return ev.some(function (e) { return e.t === 'mend' && ev.some(function (h) { return h.t === 'hit' && h.uid === e.uid; }); });
  }
  // roots: la cura delle Radici arriva dopo l'animazione, e il cuore lo mette lei
  function showHeal(card, uid, n, later, spell, roots) {
    var f = fx(), num = card.querySelector('.st.h');
    var say_ = function () { if (roots) return; var c = f.ctr(card); if (spell) f.text(later ? { x: c.x, y: c.y + c.w * 0.45 } : c, '+' + n, '#8dff6a', Math.round(c.w * 0.46)); else f.mark(c, 'heart', n); };
    showNums(card, uid);
    var alive_ = E.find(G.S.p[0].field, uid) || E.find(G.S.p[1].field, uid);
    if (!later || !num || !alive_) { say_(); return; }
    var after = num.textContent, cls = num.className;
    num.textContent = Math.max(0, after - n); num.className = 'st h hurt';
    setTimeout(function () {
      if (!card.isConnected) return;
      num.textContent = after; num.className = cls;
      card.classList.add('buffed'); say_();
    }, roots || HEAL_AFTER);
  }
  // danni, scudo, cure e colpi al giocatore, sulle carte come sono in questo momento
  // le abilità scattate: l'effetto parte dalla carta che agisce
  function powBase(ev) { if (ev.some(function (e) { return e.t === 'pow' && e.k === 'roots'; })) return BazarBeasts.ROOTS_MARK_MS + 2200; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'pierpaolo_down'; })) return BazarBeasts.ROAR_MARK_MS + 1300; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'mauro'; })) return BazarBeasts.MOON_MS + 1300; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'gennaro'; })) return BazarBeasts.NOVA_MS + 900; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'sandra'; })) return BazarBeasts.LOCK_END_MS; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'santino'; })) return 2100; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'mariute'; })) return BazarBeasts.SMOKE_MS; var blades = []; ev.forEach(function (e) { if (e.t === 'pow') e.to.forEach(function (x) { if (x.sword) blades.push(x); }); }); if (blades.length) return blades.some(function (x) { return x.gain; }) ? 3100 : 1600; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'ugo'; })) return BazarBeasts.SOUL_MS + 800; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'pack'; })) return BazarBeasts.PACK_MS + 1100; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'spinosa'; })) return BazarPowers.HIT + 1400; if (ev.some(function (e) { return e.t === 'pow' && e.k === 'maura'; })) return BazarPowers.HIT + 1200; return ev.some(function (e) { return e.t === 'pow'; }) ? BazarPowers.HIT + (ev.some(function (e) { return e.bit !== undefined; }) ? 1300 : 700) : 0; }
  // e in più il tempo perché si vedano cuore e spada
  function powMs(ev) { return Math.max(powBase(ev), ev.some(function (e) { return e.k === 'mariute'; }) ? BazarBeasts.SMOKE_MS : 0, U().fx.powMs(ev.filter(function (e) { return e.t === 'pow'; }))); }
  function powers(ev, cardOf) {
    var f = fx(), srcs = {}, shots = [];
    function spot(card) { var c = f.ctr(card); return { x: c.x, y: c.y, w: c.w, h: c.h }; }
    ev.forEach(function (e) {
      var card = e.t === 'pow' && cardOf(e.from);
      if (!card) return;
      var to = [];
      e.to.forEach(function (x) {
        var t_ = x.face !== undefined ? boxOf(x.face) : cardOf(x.uid);
        if (t_) { var p = spot(t_); p.up = x.up; p.heal = x.heal; p.gain = x.gain; p.sword = x.sword; p.lost = x.lost; p.n = x.n; p.broke = x.broke; p.armor = x.armor; p.gored = x.gored; p.charge = x.charge; p.eyed = x.eyed; p.stab = x.stab; to.push(p); }
      });
      // la ragnatela sul nemico compare quando quella lanciata è arrivata
      if (e.k === 'zizabel') e.to.forEach(function (x) { var c = x.broke && cardOf(x.uid); if (c) setTimeout(function () { f.shake(c, 320, 6); }, BazarBeasts.AXE_MS); });
      if (e.k === 'adalberto') e.to.forEach(function (x) { var c = x.eyed && (x.face !== undefined ? boxOf(x.face) : cardOf(x.uid)); if (c) setTimeout(function () { f.shake(c, 320, 7); }, BazarBeasts.EYE_MS); });
      if (e.k === 'burletta') e.to.forEach(function (x) { var c = x.stab && (x.face !== undefined ? boxOf(x.face) : cardOf(x.uid)); if (c) setTimeout(function () { f.shake(c, 320, 7); }, BazarBeasts.DAG_MS); });
      if (e.k === 'pierpaolo_down') e.to.forEach(function (x) { BazarBeasts.roarCards(card, cardOf(x.uid), 1); });
      if (e.k === 'rina') e.to.forEach(function (x) { var c = x.gored && (x.face !== undefined ? boxOf(x.face) : cardOf(x.uid)); if (c) setTimeout(function () { f.shake(c, 320, 7); }, BazarBeasts.HORN_MS); });
      if (e.k === 'sandra') e.to.forEach(function (x) {
        var c = cardOf(x.uid); if (!c) return;
        c.classList.add('locking');
        setTimeout(function () { f.shake(c, 320, 6); }, BazarBeasts.LOCK_MS);
        setTimeout(function () { c.classList.remove('locking'); }, BazarBeasts.LOCK_END_MS - 150);
      });
      if (e.k === 'andreina') e.to.forEach(function (x) {
        var c = cardOf(x.uid); if (!c) return;
        c.classList.add('weaving');
        setTimeout(function () { f.shake(c, 320, 5); }, BazarPowers.HIT);
        setTimeout(function () { c.classList.remove('weaving'); }, BazarPowers.HIT + BazarBeasts.WEB_END_MS);
      });
      var bit = e.bit !== undefined && cardOf(e.bit);
      shots.push({ k: e.k, from: srcs[e.from] || (srcs[e.from] = spot(card)), to: to, bit: bit ? spot(bit) : null, own: !e.to.length || e.to[0].uid === e.from });
    });
    f.powers(shots);
  }
  // wait_: quanto aspettare prima delle abilità (durante un affondo la carta deve prima tornare)
  function impacts(ev, cardOf, wait_) {
    var S = G.S, f = fx(), total = {}, mended = {}, byPow = {}, powSoak = {};
    // Mariute: l'attacco scende solo quando sul fumo compare il segno
    ev.forEach(function (e) {
      if (e.t !== 'pow' || e.k !== 'mariute') return;
      e.to.forEach(function (x) {
        var veil = U().veil;
        veil[x.uid] = (veil[x.uid] || 0) + x.lost;
        setTimeout(function () {
          delete veil[x.uid];
          var card = cardOf(x.uid); if (card && G.S) showNums(card, x.uid);
        }, (wait_ || 0) + BazarBeasts.SMOKE_MARK_MS);
        var card = cardOf(x.uid); if (card) showNums(card, x.uid);
      });
    });
    // lo scudo tolto da un'abilità compare con il suo effetto, non subito
    ev.forEach(function (e) { if (e.t === 'pow' && e.k !== 'zizabel') e.to.forEach(function (x) { if (x.broke) powSoak[x.uid] = (powSoak[x.uid] || 0) + x.broke; }); });
    ev.forEach(function (e) { if (e.t === 'pow') e.to.forEach(function (x) { if (x.n) byPow[x.uid] = (byPow[x.uid] || 0) + x.n; }); });
    // le Radici partono dopo il colpo, quando chi ha attaccato è tornato al suo posto
    var isRoot = function (e) { return e.t === 'pow' && e.k === 'roots'; };
    var rootsIn = (wait_ || 0) + 500, rooted = {};
    ev.forEach(function (e) { if (isRoot(e)) rooted[e.from] = rootsIn + BazarBeasts.ROOTS_MARK_MS; });
    var now = session, fire = function () { if (alive(now)) powers(ev.filter(function (e) { return !isRoot(e); }), cardOf); };
    if (wait_) setTimeout(fire, wait_); else fire();
    if (ev.some(isRoot)) setTimeout(function () { if (alive(now)) powers(ev.filter(isRoot), cardOf); }, rootsIn);
    ev.forEach(function (e) {
      var card = e.uid !== undefined && cardOf(e.uid);
      if (e.t === 'heal' && e.from !== undefined && cardOf(e.from)) return;
      if (e.t === 'face' || e.t === 'heal') {
        var bx = boxOf(e.p); if (!bx) return;
        var c = f.ctr(bx), w = c.w;
        bx.querySelector('b').textContent = Math.max(0, S.p[e.p].life);
        if (e.t === 'face') { f.impact(c, '#ff5a4a', w); f.shake(bx, 400, 6); f.screenShake(Math.min(10, 3 + e.n / 2), box); }
        f.text({ x: c.x - (e.t === 'face' ? w * 0.6 : 0), y: c.y }, (e.t === 'face' ? '-' : '+') + e.n, e.t === 'face' ? '#ff5a4a' : '#8dff6a', Math.round(w * 0.45));
        return;
      }
      if (!card) return;
      var at = f.ctr(card), cw = at.w;
      if (e.t === 'hit') { total[e.uid] = (total[e.uid] || 0) + e.n; if (card.classList.contains('marked') && !ev.some(function (d) { return d.t === 'die' && d.uid === e.uid; })) f.lockhit(at); }
      else if (e.t === 'soak') { var mine = Math.min(e.n, powSoak[e.uid] || 0); if (mine) powSoak[e.uid] -= mine; if (!e.broke && e.n > mine) f.text({ x: at.x - cw * 0.25, y: at.y - cw * 0.3 }, '-' + (e.n - mine), '#cfd6e4', Math.round(cw * 0.34)); }
      else if (e.t === 'mend') { mended[e.uid] = (mended[e.uid] || 0) + e.n; return; }
      else if (e.t === 'block') f.text(at, t('blocked'), '#cfd6e4', Math.round(cw * 0.22));
      else if (e.t === 'wall') {
        // chi attacca è ancora in avanti: lo scudo lo aspetta al suo posto
        if (wait_ && ev.some(function (a) { return a.t === 'attack' && a.uid === e.uid; })) setTimeout(function () { var back = alive(now) && cardOf(e.uid); if (back) f.wall(f.ctr(back), 200); }, wait_);
        else f.wall(at, 200);
      }
      else return;
      showNums(card, e.uid);
    });
    // il danno di un'abilità compare a parte, quando arriva il suo effetto
    Object.keys(byPow).forEach(function (uid) {
      if (!total[uid]) return;
      setTimeout(function () {
        var card = alive(now) && cardOf(+uid); if (!card) return;
        var c = f.ctr(card);
        f.shake(card, 320, Math.max(4, c.w * 0.1));
      }, (wait_ || 0) + (ev.some(function (e) { return e.k === 'gennaro'; }) ? BazarBeasts.NOVA_MS : BazarPowers.HIT));
    });
    Object.keys(total).forEach(function (uid) {
      var card = cardOf(+uid), n = total[uid] - (byPow[uid] || 0), c = card && f.ctr(card);
      if (!card || n <= 0) return;
      f.shake(card, 320, Math.max(4, c.w * 0.1));
      f.text(c, '-' + n, '#ff5a4a', Math.round(c.w * (n >= 6 ? 0.62 : 0.46)));
      if (n >= 6) f.screenShake(Math.min(10, 3 + n / 2), box);
    });
    var spell = ev.some(function (e) { return e.t === 'spell'; });
    Object.keys(mended).forEach(function (uid) { showHeal(cardOf(+uid), +uid, mended[uid], total[uid] > 0 || !!rooted[uid], spell, rooted[uid]); });
    // chi ha appena attaccato prima torna al suo posto
    flyLife(ev, cardOf, ev.some(function (e) { return e.t === 'attack'; }) ? 450 : 0);
  }
  // l'affondo dello scontro: indietro, avanti sul bersaglio, ritorno
  function lunge(node, a, b) {
    var dx = (b.x - a.x) * 0.8, dy = (b.y - a.y) * 0.8;
    return anim(node, [
      { transform: 'translate(0,0) scale(1)', offset: 0 },
      { transform: 'translate(' + (-dx * 0.125) + 'px,' + (-dy * 0.125) + 'px) scale(1.06) rotate(' + (dx > 0 ? -4 : 4) + 'deg)', offset: 0.22 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.14)', offset: 0.46 },
      { transform: 'translate(' + dx * 0.92 + 'px,' + dy * 0.92 + 'px) scale(1.1)', offset: 0.56 },
      { transform: 'translate(0,0) scale(1)', offset: 1 }
    ], { duration: LUNGE, easing: 'ease-in-out' });
  }
  var LUNGE = 780;
  // come in Classica: le carte di prima si fondono ed esce quella nuova
  function showLevel(level, snaps, n) {
    var S = G.S, u = E.find(S.p[level.p].field, level.uid), node = u && nodeOf(u.uid);
    if (!node) return;
    var m = monParts(u, level.p, true), gold = u.lv === E.GOLD;
    var plain = function (lv) { return Object.assign({}, u, { lv: lv, dmg: 0, ba: 0, bh: 0, bs: 0, ta: 0, th: 0, ts: 0, worn: 0, smoke: 0, web: 0, sick: false, done: false }); };
    var parts = [{ html: fieldCard(plain(level.was), level.p, 100), box: node.firstChild.getBoundingClientRect() }];
    if (level.from) {
      // l'unione di due creature in campo: la seconda parte da dove l'hai lasciata
      var other = snaps[level.from.uid];
      parts.push({ html: fieldCard(plain(level.from.lv), level.p, 100), box: (level.p === ME && G.dropAt) || (other && other.getBoundingClientRect()) });
      if (other) other.style.visibility = 'hidden';
    } else if (!gold) {
      // la copia parte da dove l'hai lasciata, o dalla mano, o dal riquadro di chi gioca
      var used = Object.keys(snaps).filter(function (id) { return !E.find(S.p[0].hand, +id) && !E.find(S.p[0].field, +id) && !E.find(S.p[1].field, +id); })[0];
      var src = level.p === ME && used ? snaps[used] : boxOf(level.p);
      parts.push({ html: fieldCard(plain(1), level.p, 100), box: (level.p === ME && G.dropAt) || (src && src.getBoundingClientRect()) });
    }
    G.dropAt = null;
    U().evolveShow(parts, m.u, U().nameOf(monId(u)) + ' \u00b7 ' + (gold ? t('gold') : t('level') + ' ' + u.lv), m.o);
    return evolution(n);
  }
  // punti vita che arrivano da una creatura: si vedono partire da lei
  function gifts(ev) { return ev.filter(function (e) { return e.t === 'heal' && e.from !== undefined; }); }
  function lifeMs(ev) { var g = gifts(ev).length; return g ? 1100 + 200 * (g - 1) + (gifts(ev).some(function (e) { return e.lit; }) ? BazarBeasts.LIGHT_MS : 0) : 0; }
  function flyLife(ev, cardOf, wait_) {
    [0, 1].forEach(function (p) {
      var list = [], bx = boxOf(p);
      gifts(ev).forEach(function (e) { var card = e.p === p && cardOf(e.from); if (card) list.push({ el: card, rect: card.getBoundingClientRect(), n: e.n, lit: e.lit }); });
      if (bx && list.length) fx().life(list, bx.querySelector('b'), Math.max(0, G.S.p[p].life), wait_);
    });
  }
  // dopo ogni mossa: attacchi e magie sul campo com'era, poi il campo nuovo
  function play(n) {
    if (!alive(n)) return Promise.resolve();
    var S = G.S, ev = S.ev.splice(0), snaps = {};
    // si legge prima di togliere chi cade: anche lui colpisce con il bonus
    var charge = {};
    ev.forEach(function (e) { if (e.t === 'pow') e.to.forEach(function (x) { if (x.charge) charge[x.uid] = (charge[x.uid] || 0) + x.charge; }); });
    // chi cade in questa azione non riceve più animazioni di abilità (né scudo o mirino)
    var dead = {};
    ev.forEach(function (e) { if (e.t === 'die') dead[e.uid] = true; });
    ev = BazarPowers.living(ev, function (uid) { return dead[uid]; }).filter(function (e) { return !(e.t === 'wall' && dead[e.uid]); });
    [].forEach.call(S3.querySelectorAll('.dk-c[data-t]'), function (x) { snaps[x.getAttribute('data-t')] = x; });
    var cardOf = function (uid) { var x = nodeOf(uid) || snaps[uid]; return x && x.firstChild; };
    var hit = ev.filter(function (e) { return e.t === 'attack'; })[0];
    var spells = ev.filter(function (e) { return e.t === 'spell'; });
    var before = Promise.resolve();
    if (hit) {
      var from = nodeOf(hit.uid), to = hit.target === 'face' ? boxOf(1 - hit.p) : nodeOf(hit.target);
      if (from && to) {
        from.style.zIndex = 60;
        G.charge = charge;
        Object.keys(charge).forEach(function (uid) { charged(cardOf(+uid), charge[uid]); });
        var bump = wait(calm() ? 0 : LUNGE * 0.46).then(function () {
          if (!alive(n)) return;
          var c = fx().ctr(to), w = fx().ctr(from.firstChild).w;
          var big = ev.some(function (e) { return (e.t === 'hit' && e.uid === hit.target && e.n >= 6) || (e.t === 'face' && e.n >= 6); });
          fx().impact(c, big ? '#ff7a3a' : '#ffd25a', w * (big ? 1.7 : 1.3));
          impacts(ev, cardOf, LUNGE * 0.54);
        });
        before = Promise.all([lunge(from, center(from), center(to)), bump]).then(function () { return wait(Math.max(healsAfter(ev) ? HEAL_AFTER + 450 : 250, lifeMs(ev), powMs(ev))); });
      }
    } else if (spells.length) {
      spells.forEach(function (e) {
        // la meteora cade su tutte le creature che ha colpito
        var all = e.s === 'meteor' ? ev.filter(function (h) { return h.t === 'hit' || h.t === 'block'; }).map(function (h) { return h.uid; }) : [e.uid];
        all.forEach(function (uid, i) {
          var target = uid === 'me' ? boxOf(e.p) : cardOf(uid);
          if (target) fx().spell(e.s, target, i * 130, e.arc);
        });
      });
      // la meteora: i danni compaiono quando è arrivata anche l'ultima
      var rocks = ev.filter(function (h) { return h.t === 'hit' || h.t === 'block'; }).length;
      before = wait(spells[0].s === 'meteor' ? 430 + 130 * Math.max(0, rocks - 1) : spells[0].s === 'bolt' ? 190 : 320).then(function () { if (alive(n)) impacts(ev, cardOf); })
        .then(function () { return wait(Math.max(healsAfter(ev) ? HEAL_AFTER + 650 : 650, lifeMs(ev), powMs(ev))); });
    }
    var faded = ev.filter(function (e) { return e.t === 'fade'; })[0];
    if (faded && !calm()) before = before.then(function () {
      if (!alive(n)) return;
      var tray = S3.querySelector('.dk-temp[data-p="' + faded.p + '"]'); if (tray) tray.style.visibility = 'hidden';
      var orbs = faded.colors.map(function (c, i) { var q = orbAt(faded.p, i, faded.colors.length); q.color = c; return q; });
      return BazarSacrifice.fade({ stage: S3, W: W, tray: { x: 5, y: side(faded.p) ? 74 : 88, w: TRAY_W, label: t('temp') }, orbs: orbs, title: t('tempFade'), sub: t('tempFadeSub') });
    });
    var sac = ev.filter(function (e) { return e.t === 'sacrifice'; })[0], burning = null;
    if (sac && !calm()) before = before.then(function () { if (alive(n)) { burning = sacrificed(sac, ev, snaps); if (burning) return burning.done; } });
    var level = ev.filter(function (e) { return e.t === 'level'; })[0];
    // l'evoluzione si vede sul campo di prima: quello nuovo compare quando l'animazione è finita
    if (level) before = before.then(function () { if (alive(n)) return showLevel(level, snaps, n); });
    return before.then(function () {
      if (!alive(n)) return;
      if (level && level.p === ME) { var made = E.find(S.p[ME].field, level.uid); if (made && made.lv === E.GOLD) U().unlock(made.chr); }
      var draw = ev.filter(function (e) { return e.t === 'draw' || e.t === 'burn'; })[0];
      // la carta appena pescata compare in mano solo quando ci arriva
      if (draw && draw.p === ME && draw.t === 'draw') G.hide = draw.uid;
      G.charge = null;
      render();
      if (burning) burning.after();
      var top = el('dktop'), ghosts = [];
      ev.forEach(function (e) {
        var node = e.uid !== undefined && e.uid !== 'me' && nodeOf(e.uid);
        if (e.t === 'spawn' && node) { if (!burning) node.firstChild.classList.add('spawn'); }
        else if (e.t === 'reborn' && node) fx().rise(node.firstChild, e.why);
        else if (e.t === 'buff' && node) node.firstChild.classList.add('buffed');
        else if (e.t === 'die' && snaps[e.uid]) {
          var ghost = snaps[e.uid]; ghost.removeAttribute('data-t'); ghost.removeAttribute('data-z');
          ghost.classList.remove('ready', 'sel', 'hitter', 'prey');
          var mk = ghost.querySelector('.dk-mark'); if (mk) mk.remove();
          top.appendChild(ghost); ghost.getAnimations().forEach(function (a) { a.cancel(); });
          ghosts.push({ uid: e.uid, node: ghost });
          snaps[e.uid] = ghost;
        } else if (e.t === 'burn' && e.p === ME) say(t('burn'));
        else if (e.t === 'echo' && e.p === ME) say(t('echo'));
        else if (e.t === 'deckOut') G.deckOut = true;
      });
      // il segno piccolo del mirino aspetta che arrivi quello grande
      var aimed = [];
      ev.forEach(function (e) { if (e.t === 'pow' && e.k === 'sandra') e.to.forEach(function (x) { aimed.push(x.uid); }); });
      aimed.forEach(function (uid) { var c = cardOf(uid); if (c) c.classList.add('locking'); });
      // abilità di chi scende in campo: parte un colpo verso i bersagli
      var reborn = ev.some(function (e) { return e.t === 'reborn'; });
      var after = settle().then(function () { return wait(reborn ? 2200 : ev.length ? 250 : 60); });
      if (!hit && !spells.length) {
        // abilità di chi scende in campo: l'effetto parte da lei verso i bersagli
        var src = ev.filter(function (e) { return e.t === 'spawn' || e.t === 'level'; })[0];
        var origin = src && nodeOf(src.uid);
        if (origin && powMs(ev)) origin.firstChild.classList.add('cast');
        // prima la carta si posa, poi agisce
        after = after.then(function () {
          if (!alive(n)) return;
          impacts(ev, cardOf);
          return wait(Math.max(powMs(ev), lifeMs(ev), healsAfter(ev) ? HEAL_AFTER + 500 : 0));
        });
      }
      after = after.then(function () {
        ghosts.forEach(function (g) { g.node.firstChild.classList.add('dead'); setTimeout(function () { g.node.remove(); }, 950); });
      });
      return after.then(function () {
        if (!alive(n) || !draw || draw.t !== 'draw') return;
        var c = draw.p === ME && E.find(S.p[ME].hand, draw.uid);
        return flyBack(draw.p, c || null).then(function () { if (alive(n)) { G.hide = null; render(); } });
      });
    });
  }

  // la creatura sacrificata brucia sul campo di prima e quella nuova prende il suo posto
  function sacrificed(sac, ev, snaps) {
    var old = snaps[sac.uid], made = ev.filter(function (e) { return e.t === 'spawn'; })[0];
    var u = made && E.find(G.S.p[sac.p].field, made.uid);
    if (!old || !u) return null;
    var V = { x: old.offsetLeft, y: old.offsetTop, w: old.firstChild.offsetWidth, h: old.firstChild.offsetHeight, card: old.firstChild };
    var holder = document.createElement('div'); holder.innerHTML = fieldCard(u, sac.p, V.w);
    var targets = [], i;
    for (i = 0; i < sac.n; i++) targets.push(orbAt(sac.p, i, sac.n));
    var used = 0, paid = (sac.paid || []).map(function (m) {
      if (m.temp) { var k = used++, q = targets[k] || targets[0]; return { x: q.x, y: q.y, color: m.c, temp: k }; }
      var pile = S3.querySelector('.dk-c[data-z="pile"][data-p="' + sac.p + '"][data-k="' + m.c + '"] .dk-num');
      var at_ = pile ? center(pile) : targets[0];
      return { x: at_.x, y: at_.y, color: m.c, go: function () { if (pile) pile.textContent = Math.max(0, +pile.textContent - 1); } };
    });
    var mine = S3.querySelector('.dk-c[data-z="hand"][data-uid="' + made.uid + '"]'); if (mine) mine.style.visibility = 'hidden';
    old.style.visibility = 'hidden';
    var fx_ = BazarSacrifice.play({ stage: S3, W: W, color: sac.color, victim: V, fresh: holder.firstChild,
      hover: { y: side(sac.p) ? 150 : 38 }, tray: { x: 5, y: side(sac.p) ? 74 : 88, w: TRAY_W, label: t('temp') }, targets: targets, paid: paid, title: t('tempGain', { n: sac.n }), sub: t('tempGainSub') });
    U().fitText();
    return fx_;
  }

  // la carta lasciata dal dito plana al suo posto: la creatura si posa in campo, il mana va nella sua pila
  function settle() {
    var l = G.land; G.land = null;
    var top = el('dktop');
    if (!l || !top || calm()) return Promise.resolve();
    var dest = l.color ? S3.querySelector('.dk-c[data-z="pile"][data-p="' + ME + '"][data-k="' + l.color + '"]') : l.hand ? S3.querySelector('.dk-c[data-z="hand"][data-uid="' + l.uid + '"]') : nodeOf(l.uid);
    if (!dest) return Promise.resolve();
    var card = dest.querySelector('.card'), to = center(card), from = pt(l.box.left + l.box.width / 2, l.box.top + l.box.height / 2);
    var k = l.box.width / scale / card.offsetWidth, dx = from.x - to.x, dy = from.y - to.y;
    var fly = dest.cloneNode(true);
    fly.removeAttribute('data-t'); fly.removeAttribute('data-z'); fly.classList.remove('rest', 'ready', 'tapped');
    var num = fly.querySelector('.dk-num'); if (num) num.remove();
    fly.querySelectorAll('.spawn').forEach(function (x) { x.classList.remove('spawn'); });
    fly.style.transition = 'none'; fly.style.zIndex = 60; fly.style.pointerEvents = 'none';
    top.appendChild(fly);
    dest.style.visibility = 'hidden';
    function tf(x, y, sc, rot) { return 'translate(' + x + 'px,' + y + 'px) scale(' + sc + ') rotate(' + rot + 'deg)'; }
    var shadow = 'drop-shadow(0 18px 14px #000c)', flat = 'drop-shadow(0 2px 3px #000a)', move;
    if (l.color) {
      move = anim(fly, [
        { transform: tf(dx, dy, k, -3), filter: flat },
        { transform: tf(dx * 0.55, dy * 0.55 - 34, k * 0.95, -12), filter: shadow, offset: 0.4 },
        { transform: tf(0, -10, 1.08, 3), filter: shadow, offset: 0.84 },
        { transform: tf(0, 0, 1, 0), filter: flat }
      ], { duration: 460, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });
    } else {
      move = anim(fly, [
        { transform: tf(dx, dy, k, -3), filter: flat },
        { transform: tf(dx * 0.3, dy * 0.3 - 26, 1.3, 2), filter: shadow, offset: 0.5, easing: 'cubic-bezier(.6,0,1,.6)' },
        { transform: tf(0, 0, 0.93, 0), filter: flat, offset: 0.82 },
        { transform: tf(0, 0, 1, 0), filter: flat }
      ], { duration: 460, easing: 'ease-out', fill: 'forwards' });
      setTimeout(function () { if (dest.isConnected) fx().impact(fx().ctr(card), '#f3e2b0', card.offsetWidth * scale * 1.5); }, 375);
    }
    return move.then(function () {
      fly.remove(); dest.style.visibility = '';
      if (!l.color) return;
      var glow = { g: '#3a9be8', m: '#2fd6c8', i: '#e8832f', n: '#9a45e8', l: '#f0d63a', r: '#e8393f', v: '#86d63a' }[l.color];
      return anim(dest, [{ transform: 'scale(1)', filter: 'none' }, { transform: 'scale(1.14)', filter: 'brightness(1.5) drop-shadow(0 0 14px ' + glow + ')', offset: 0.35 }, { transform: 'scale(1)', filter: 'none' }], { duration: 300, easing: 'ease-out' });
    });
  }

  // finite le azioni il turno passa da solo
  function autoEnd() {
    if (!G || G.tut || !canAct() || E.hasMove(G.S, ME)) return;
    var n = session;
    say(t('auto'), true);
    clearTimeout(G.endT);
    G.endT = setTimeout(function () {
      if (!alive(n)) return;
      if (G.zoom || G.asking) autoEnd();
      else if (canAct() && !E.hasMove(G.S, ME)) endMine();
    }, 1300);
  }

  // ---------- svolgimento ----------
  function start() {
    open('play');
    session++;
    seat(0);
    var mine = chosen(), others = KEYS.filter(function (k) { return k !== mine; }), level = U().level();
    var S = E.newGame({ decks: [mine, others[Math.floor(Math.random() * others.length)]] });
    E.handicap(S, 1, level);
    if (E.wantsMulligan(S, 1)) E.mulligan(S, 1);
    G = { S: S, level: level, open: false, sel: [], defend: null, ordering: null, note: '', busy: false, started: false };
    render();
  }
  // generatore con seme: i due telefoni mescolano e pescano allo stesso modo
  function seeded(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // net: { me, seed, decks, name, send, started, over, quit, leave, left, broken }
  function startOnline(net) {
    close();
    open('play');
    session++;
    seat(net.me);
    var S = E.newGame({ decks: net.decks, rng: seeded(net.seed) });
    G = { S: S, net: net, open: false, sel: [], defend: null, ordering: null, note: '', busy: false, started: false, inbox: [], waiting: null, kept: false, left: START_SECONDS * 1000, last: Date.now() };
    ticker = setInterval(tick, 250);
    render();
  }
  // il rimescolo ha un generatore suo: così non conta chi dei due sceglie per primo
  function mull(p) {
    var S = G.S, keep = S.rng;
    if (G.net) S.rng = seeded((G.net.seed ^ Math.imul(p + 1, 2654435761)) | 0);
    E.mulligan(S, p);
    S.rng = keep;
  }
  function keepHand() {
    if (!G.net) return begin();
    if (G.kept) return;
    var n = session;
    G.kept = true; G.zoom = null;
    G.net.send({ t: 'mull', v: G.S.p[ME].mulled });
    render();
    recv('mull').then(function (m) {
      if (!alive(n)) return;
      if (m.v) mull(FOE);
      begin();
    });
  }
  function begin() {
    G.started = true;
    if (G.net) G.net.started();
    E.begin(G.S);
    G.S.ev.length = 0;
    render();
    if (G.S.active === FOE) foeTurn(); else myTurn();
  }
  function myTurn() { G.left = TURN_SECONDS * 1000; say(t('mine')); autoEnd(); }
  // il tasto Fine turno: con una carta di troppo prima si sceglie quale scartare
  function endMine() {
    if (!canAct()) return;
    if (!E.mustDiscard(G.S, ME)) { act({ k: 'end' }); return; }
    clearTimeout(G.endT);
    G.discard = true; G.open = true; G.sel = []; render();
  }
  // una mossa mia
  function act(move) {
    if (!canAct()) return;
    G.confirm = null;
    var S = G.S, n = session;
    var r = E.apply(S, ME, move);
    if (!r.ok) { G.dropAt = G.land = null; say(t('why')[r.why] || ''); render(); return; }
    if (G.net) G.net.send({ t: 'move', v: move });
    G.busy = true; G.sel = []; G.discard = false;
    clearTimeout(G.endT); G.note = '';
    if (move.k !== 'attack') G.open = false;
    (S.pending ? fight() : play(n)).then(function () {
      if (!alive(n)) return;
      G.busy = false;
      render();
      if (S.winner !== null) return;
      if (move.k === 'end') foeTurn(); else autoEnd();
    });
  }
  // partita del tutorial: mani, pescate e mosse dell'avversario sono quelle del copione, senza tempi
  function tutorial(hooks) {
    open('play');
    session++;
    seat(0);
    var S = E.newGame({ decks: ['gn', 'mr'], first: 0, rng: seeded(7) });
    hooks.deal(S);
    G = { S: S, tut: hooks, level: 'facile', open: false, sel: [], defend: null, ordering: null, note: '', busy: false, started: false };
    begin();
  }
  // ---------- messaggi dell'avversario ----------
  // arrivano in ordine; chi li aspetta dice che tipo si aspetta
  function recv(type) {
    return new Promise(function (done) {
      G.waiting = { type: type, done: done, from: Date.now() };
      deliver();
    });
  }
  function deliver() {
    var w = G && G.waiting;
    if (!w || !G.inbox.length) return;
    var m = G.inbox.shift();
    G.waiting = null;
    if (!m || m.t !== w.type) { G.net.broken(); return; }
    w.done(m);
  }
  function receive(m) { if (G && G.net) { G.inbox.push(m); deliver(); } }
  // se i due telefoni non sono più d'accordo la partita si chiude senza risultato
  function must(r) { if (!r || !r.ok) { G.net.broken(); return false; } return true; }
  // una mossa dell'avversario: dal computer o dall'altro telefono
  function foeMove() {
    if (G.tut) return Promise.resolve(G.tut.move());
    if (!G.net) return Promise.resolve(E.think(G.S, FOE, G.level) || { k: 'end' });
    return recv('move').then(function (m) { return m.v; });
  }
  function foeCast(m) {
    var S = G.S, card = m.k === 'cast' || m.k === 'merge' ? merged({}, E.find(S.p[FOE].hand, m.a)) : null;
    // il valore vero della sua magia, letto prima che cambi il campo
    if (card && m.k === 'cast' && card.t === 'spell') card.real = E.spellValue(S, FOE, card, E.find(S.p[0].field, m.b) || E.find(S.p[1].field, m.b) || null);
    var r = E.apply(S, FOE, m);
    return { r: r, card: card };
  }
  // un attacco dichiarato: parate, magie, poi i colpi uno alla volta
  function fight() {
    var n = session, S = G.S, q = S.pending, a = q.p, d = 1 - a;
    render();
    var step = Promise.resolve();
    if (q.stage === 'block') {
      if (d === ME) step = askBlock();
      else if (G.net) step = recv('block').then(function (m) {
        if (!alive(n) || !must(E.block(S, FOE, m.v))) return;
        render();
        return wait(900);
      });
      else step = wait(450).then(function () {
        if (!alive(n)) return;
        E.block(S, FOE, G.tut ? {} : E.chooseBlocks(S, FOE, G.level));
        render();
        return wait(900);
      });
    } else step = wait(450);
    step = step.then(function () {
      if (!alive(n) || !S.pending || S.pending.stage !== 'order') return;
      if (a === ME) return askOrder();
      var got = G.net ? recv('order').then(function (m) { return m.v; }) : Promise.resolve(E.chooseOrder(S, G.level));
      return got.then(function (orders) {
        if (!alive(n)) return;
        E.order(S, FOE, orders);
        render();
        return wait(1100);
      });
    });
    // prima chi difende, poi chi attacca: ognuno gioca magie finché passa o non può più
    var spells = function (p) {
      if (!alive(n) || !S.pending || !E.canReact(S, p)) return;
      if (p === ME) return askReact().then(function (cast) { if (cast) return spells(p); });
      var got = G.net ? recv('react').then(function (m) { return m.v; }) : Promise.resolve(G.tut ? null : E.react(S, FOE, G.level));
      return got.then(function (m) {
        if (!alive(n) || !m) return;
        var x = foeCast(m);
        if (G.net ? !must(x.r) : !x.r.ok) return;
        return show(x.card).then(function () { return play(n); }).then(function () { return spells(p); });
      });
    };
    [d, a].forEach(function (p) { step = step.then(function () { return spells(p); }); });
    var blow = function () {
      if (!alive(n) || !S.pending) return;
      var more = E.next(S);
      return play(n).then(more ? blow : mend);
    };
    // prima si vedono i danni, poi vita e scudo tornano pieni
    var mend = function () {
      if (!alive(n) || S.winner !== null) return;
      return wait(500).then(function () {
        if (!alive(n)) return;
        E.restore(S);
        // nessuna animazione: recuperare quello che si era perso non è una cura
        if (!S.ev.splice(0).length) return;
        render();
        return wait(300);
      });
    };
    return step.then(blow);
  }
  // il turno dell'avversario, una mossa alla volta
  function foeTurn() {
    var n = session, S = G.S;
    G.busy = true; G.open = false; G.sel = [];
    say(t('theirs'), true);
    render();
    var next = function () {
      if (!alive(n)) return;
      if (S.winner !== null) { G.busy = false; render(); return; }
      if (S.active === ME) { G.busy = false; render(); myTurn(); return; }
      // con la finestra d'uscita aperta il computer aspetta
      if (!G.net && (G.asking || G.zoom)) { setTimeout(next, 300); return; }
      foeMove().then(function (m) {
        if (!alive(n)) return;
        var x = foeCast(m);
        if (!x.r.ok) { if (G.net) { G.net.broken(); return; } E.endTurn(S, FOE, E.discardChoice(S, FOE)); }
        var step = x.card ? show(x.card) : Promise.resolve();
        step.then(function () {
          if (!alive(n)) return;
          return S.pending ? fight() : play(n);
        }).then(function () { return wait(380); }).then(next);
      });
    };
    wait(G.net ? 0 : 600).then(next);
  }
  // ---------- tempi e collegamento, solo online ----------
  var ticker = 0;
  function clockText() {
    if (!G.net) return '';
    if (G.awayText) return G.awayText;
    if (G.S.winner !== null) return '';
    var mine = G.started ? canAct() : !G.kept;
    return mine ? String(Math.max(0, Math.ceil(G.left / 1000))) : '';
  }
  function tick() {
    if (!G || !G.net) return;
    var now = Date.now(), dt = now - G.last;
    G.last = now;
    // il mio tempo scorre solo quando tocca a me scegliere
    if (!G.started ? !G.kept : canAct()) {
      G.left -= dt;
      if (G.left <= 0) { if (!G.started) keepHand(); else timeUp(); return; }
    }
    var c = el('dkclock'); if (c) c.textContent = clockText();
    if (G.S.winner !== null) return;
    // se l'altro è uscito si finisce quando non resta più niente di suo da mostrare
    if (G.gone && (!G.busy || (G.waiting && !G.inbox.length))) { G.net.left(); return; }
    if (G.waiting && now - G.waiting.from > IDLE_SECONDS * 1000) G.net.left();
  }
  function timeUp() {
    if (drag) { drag.ghost.remove(); drag = null; }
    if (press) { clearTimeout(press.timer); press = null; }
    G.zoom = null; G.asking = false; G.confirm = null;
    act({ k: 'end', a: E.mustDiscard(G.S, ME) ? E.discardChoice(G.S, ME) : undefined });
  }
  // vengo attaccato: scelgo chi para, 20 secondi
  var blockTimer = 0, blockDone = null;
  function askBlock() {
    var n = session, S = G.S;
    return new Promise(function (done) {
      G.defend = { blocks: {}, picked: [], from: Date.now(), warn: '' };
      G.open = false;
      blockDone = function (late) {
        if (!alive(n) || !G.defend) return;
        var blocks = G.defend.blocks;
        // a tempo scaduto Peppe para da solo
        if (late) E.freeGuards(S, ME, blocks).forEach(function (g) {
          var att = S.pending.list.filter(function (x) { return E.canBlock(S, ME, g.uid, x); })[0];
          if (att !== undefined) blocks[att] = (blocks[att] || []).concat(g.uid);
        });
        var r = E.block(S, ME, blocks);
        if (!r.ok) { G.defend.warn = t('why')[r.why] || ''; render(); return; }
        if (G.net) G.net.send({ t: 'block', v: blocks });
        clearTimeout(blockTimer); blockDone = null;
        G.defend = null;
        render();
        wait(350).then(done);
      };
      if (!G.tut) blockTimer = setTimeout(function () { if (blockDone) blockDone(true); }, BLOCK_SECONDS * 1000);
      render();
    });
  }
  // tocco durante la difesa: prima le mie creature, poi l'attaccante
  function defendTap(p, c) {
    var df = G.defend, S = G.S;
    df.warn = '';
    var list = df.picked;
    if (p === ME) {
      // una creatura già assegnata torna libera
      var was = Object.keys(df.blocks).filter(function (a) { return df.blocks[a].indexOf(c.uid) >= 0; })[0];
      if (was) {
        df.blocks[was] = df.blocks[was].filter(function (x) { return x !== c.uid; });
        if (!df.blocks[was].length) delete df.blocks[was];
      } else if (list.indexOf(c.uid) >= 0) list.splice(list.indexOf(c.uid), 1);
      else if (c.web) df.warn = t('why').web;
      else if (c.tapped) df.warn = t('why').tapped;
      else list.push(c.uid);
    } else if (S.pending.list.indexOf(c.uid) >= 0 && list.length) {
      var ok = list.filter(function (x) { return E.canBlock(S, ME, x, c.uid); });
      if (ok.length < list.length) df.warn = t('why').cantBlock;
      if (ok.length) df.blocks[c.uid] = (df.blocks[c.uid] || []).concat(ok);
      df.picked = [];
    }
    render();
  }
  // il mio attaccante è parato da più creature: scelgo l'ordine dei colpi
  var orderTimer = 0, orderDone = null;
  function askOrder() {
    var n = session, S = G.S;
    return new Promise(function (done) {
      G.ordering = { picked: {}, from: Date.now() };
      orderDone = function () {
        clearTimeout(orderTimer); orderDone = null;
        if (!alive(n) || !G.ordering) return done();
        var orders = {};
        Object.keys(S.pending.blocks).forEach(function (a) { orders[a] = orderOf(a); });
        G.ordering = null;
        E.order(S, ME, orders);
        if (G.net) G.net.send({ t: 'order', v: orders });
        render();
        wait(350).then(done);
      };
      orderTimer = setTimeout(function () { if (orderDone) orderDone(); }, ORDER_SECONDS * 1000);
      render();
    });
  }
  function orderTap(p, c) {
    var q = G.S.pending;
    if (p === q.p) return;
    var a = Object.keys(q.blocks).filter(function (k) { return q.blocks[k].indexOf(c.uid) >= 0; })[0];
    if (!a || q.blocks[a].length < 2) return;
    var list = G.ordering.picked[a] || (G.ordering.picked[a] = []), i = list.indexOf(c.uid);
    if (i >= 0) list.splice(i, 1); else list.push(c.uid);
    render();
  }
  // posso usare una magia durante il combattimento: 10 secondi, che ripartono dopo ognuna.
  // Risponde true se ho lanciato, niente se ho passato
  var reactTimer = 0, reactDone = null;
  function askReact() {
    var n = session;
    return new Promise(function (done) {
      G.waitReact = true; G.open = true; G.reactFrom = Date.now(); G.reacted = false;
      reactDone = function () {
        clearTimeout(reactTimer); reactDone = null;
        if (!alive(n)) return done();
        var cast = G.reacted;
        if (G.net && !cast) G.net.send({ t: 'react', v: null });
        G.waitReact = false; G.open = false;
        render();
        done(cast);
      };
      if (!G.tut) reactTimer = setTimeout(function () { if (reactDone) reactDone(); }, REACT_SECONDS * 1000);
      render();
    });
  }
  function reactWith(move) {
    var S = G.S, n = session, r = E.apply(S, ME, move);
    if (!r.ok) { say(t('why')[r.why] || ''); render(); return; }
    G.reacted = true;
    if (G.net) G.net.send({ t: 'react', v: move });
    clearTimeout(reactTimer);
    G.waitReact = false;
    var done = reactDone;
    play(n).then(function () { if (done) done(); });
  }

  // ---------- tocco e trascinamento ----------
  var press = null, drag = null;
  function handCard(uid) { return G && E.find(G.S.p[ME].hand, uid); }
  function cardAt(node) {
    var z = node.getAttribute('data-z');
    if (z === 'hand') return { card: handCard(+node.getAttribute('data-uid')) };
    if (z === 'field') { var p = +node.getAttribute('data-p'), c = E.find(G.S.p[p].field, +node.getAttribute('data-t')); return { card: c, field: true, p: p }; }
    return { card: { t: 'mana', c: node.getAttribute('data-k') } };
  }
  function down(e) {
    if (page !== 'play' || !G || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('button') || G.zoom || G.asking) return;
    if (G.confirm) { G.confirm = null; render(); G.noClick = Date.now(); autoEnd(); return; }
    var look = e.target.closest('[data-look]'), node = e.target.closest('[data-z]');
    if (!node && !look) return;
    var info = look ? { card: handCard(+look.getAttribute('data-look')) } : cardAt(node);
    if (!info.card) return;
    press = { info: info, node: node, x: e.clientX, y: e.clientY, long: false, moved: false };
    press.timer = setTimeout(function () { if (press && !press.moved) { press.long = true; G.zoom = press.info; overlayHTML(); } }, 420);
  }
  function move(e) {
    if (!press || press.long) return;
    if (!drag) {
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < 9) return;
      press.moved = true;
      clearTimeout(press.timer);
      var z = press.node && press.node.getAttribute('data-z');
      var mine = (z === 'hand' && (canAct() || reacting())) || (z === 'field' && press.info.p === ME && canAct());
      if (!mine) return;
      drag = { info: press.info, z: z };
      var ghost = press.node.cloneNode(true);
      ghost.removeAttribute('data-z'); ghost.removeAttribute('data-t'); ghost.removeAttribute('data-uid');
      ghost.classList.remove('hc', 'no');
      ghost.classList.add('dk-ghost');
      ghost.style.transform = 'none'; ghost.style.zIndex = 150;
      el('dktop').appendChild(ghost);
      drag.ghost = ghost;
      drag.node = press.node;
      press.node.style.opacity = '.3';
      if (press.info.card.t === 'spell') showGets(press.info.card);
    }
    var p = pt(e.clientX, e.clientY);
    drag.ghost.style.left = (p.x - drag.ghost.offsetWidth / 2) + 'px';
    drag.ghost.style.top = (p.y - drag.ghost.offsetHeight / 2) + 'px';
    var room = makeRoom(drag, e.clientX, e.clientY);
    drag.node.style.visibility = room ? 'hidden' : '';
    e.preventDefault();
  }
  // mentre trascini una magia, sopra chi la riceve più forte c'è il valore che avrebbe
  function showGets(c) {
    var S = G.S, plain = E.spellValue(S, ME, c, null);
    E.spellTargets(S, ME, c).forEach(function (id) {
      var u = E.find(S.p[ME].field, id), node = u && S3.querySelector('.dk-c[data-z="field"][data-t="' + id + '"]');
      if (!node) return;
      var v = E.spellValue(S, ME, c, u);
      if (v > plain) node.insertAdjacentHTML('beforeend', '<b class="gets">' + spellText(c, v) + '</b>');
    });
  }
  // mentre trascini le carte si scostano: il posto libero segue il dito
  function slotAt(n, x, where) {
    var k = 0, bd = 1e9;
    for (var j = 0; j <= n; j++) { var q = where(j), d = Math.abs(x - (q.x + q.w / 2)); if (d < bd) { bd = d; k = j; } }
    return k;
  }
  // la gemella sotto il dito, con cui unire la creatura che stai trascinando: conta il suo posto
  // di partenza, perché le altre carte si scostano mentre trascini. Ai bordi si riordina soltanto
  function fuseAt(d, p) {
    if (d.z !== 'field' || p.y > 300 || p.y < 120 || !canAct()) return null;
    var field = G.S.p[ME].field, g = geo(field.length, 0);
    return field.filter(function (u, j) {
      return E.canFuse(d.info.card, u) && Math.abs(p.x - (g.x0 + j * (g.w + g.gap) + g.w / 2)) < g.w * 0.35;
    })[0] || null;
  }
  // dove andrebbe la carta se la lasciassi adesso (null: non si mette in fila)
  function place(d, x, y) {
    var p = pt(x, y), c = d.info.card, under = document.elementFromPoint(x, y);
    var field = G.S.p[ME].field, hand = G.S.p[ME].hand;
    if (d.z === 'field') {
      if (p.y > 300 || p.y < 120 || !canAct() || fuseAt(d, p)) return null;
      var g = geo(field.length, 0);
      return { row: 'field', k: slotAt(field.length - 1, p.x, function (j) { return { x: g.x0 + j * (g.w + g.gap), w: g.w }; }) };
    }
    if (p.y > 300) {
      // sopra una magia uguale si uniscono: li' non ci si scosta
      var onHand = under && under.closest('#dk .dk-c[data-z="hand"]'), other = onHand && handCard(+onHand.getAttribute('data-uid'));
      if (other && other !== c && c.t === 'spell' && E.canMerge(c, other)) return null;
      return { row: 'hand', k: slotAt(hand.length - 1, p.x, function (j) { return fanPos(j, hand.length); }) };
    }
    if (p.y < 120 || c.t !== 'mon' || !canAct() || field.length >= E.MAX_FIELD) return null;
    // sopra una creatura si evolve o si sacrifica, a meno di puntare il bordo per passarle accanto
    if (targetAt(d, p)) return null;
    var f = geo(field.length + 1, 0);
    return { row: 'field', k: slotAt(field.length, p.x, function (j) { return { x: f.x0 + j * (f.w + f.gap), w: f.w }; }) };
  }
  function makeRoom(d, x, y) {
    var at_ = place(d, x, y), uid = d.info.card.uid;
    var over = at_ ? null : targetAt(d, pt(x, y));
    [].forEach.call(S3.querySelectorAll('.dk-c[data-z="field"][data-p="' + ME + '"]'), function (n_) {
      var mine = !!over && +n_.getAttribute('data-t') === over.u.uid;
      n_.classList.toggle('over-sac', mine && over.move.k === 'swap');
      n_.classList.toggle('over-evo', mine && over.move.k !== 'swap');
    });
    var field = G.S.p[ME].field, hand = G.S.p[ME].hand;
    var inField = at_ && at_.row === 'field', inHand_ = at_ && at_.row === 'hand';
    var others = field.filter(function (u) { return u.uid !== uid; });
    var n = inField ? others.length + 1 : field.length, g = geo(n, 0);
    others.forEach(function (u, i) {
      var node = S3.querySelector('.dk-c[data-z="field"][data-p="' + ME + '"][data-t="' + u.uid + '"]'); if (!node) return;
      var j = inField ? (i < at_.k ? i : i + 1) : field.indexOf(u);
      node.style.transition = 'left .18s cubic-bezier(.2,.8,.3,1)';
      node.style.left = (g.x0 + j * (g.w + g.gap)) + 'px';
    });
    hand.filter(function (c) { return c.uid !== uid; }).forEach(function (c, i) {
      var node = S3.querySelector('.dk-c[data-z="hand"][data-uid="' + c.uid + '"]'); if (!node) return;
      var j = inHand_ ? (i < at_.k ? i : i + 1) : hand.indexOf(c), q = fanPos(j, hand.length);
      node.style.left = q.x + 'px'; node.style.top = q.y + 'px'; node.style.transform = 'rotate(' + q.r + 'deg)'; node.style.zIndex = 10 + j;
    });
    return at_;
  }
  // cambia solo l'ordine: la carta lasciata si posa nel posto nuovo
  function reorder(list, uid, k, land) {
    var c = E.find(list, uid);
    list.splice(k, 0, list.splice(list.indexOf(c), 1)[0]);
    G.land = land; render(); settle();
  }
  function up(e) {
    if (!press || !G) { press = null; return; }
    var pr = press, d = drag;
    press = null; drag = null;
    clearTimeout(pr.timer);
    if (pr.long) { G.noClick = Date.now(); return; }
    if (d) {
      var ghostBox = d.ghost.getBoundingClientRect();
      d.ghost.remove();
      pr.node.style.opacity = ''; pr.node.style.visibility = '';
      if (e.type === 'pointerup') dropped(d, e.clientX, e.clientY, ghostBox); else render();
      G.noClick = Date.now();
      return;
    }
    // mentre si para non si trascina niente: un dito che scivola ma resta sulla stessa carta è un tocco
    if (pr.moved && !((G.defend || G.ordering) && e.type === 'pointerup' && sameCard(pr.node, e.clientX, e.clientY))) return;
    tapped(pr);
    G.noClick = Date.now();
  }
  function sameCard(node, x, y) {
    var under = document.elementFromPoint(x, y), card = under && under.closest('[data-z]');
    return !!card && !!node && card.getAttribute('data-z') === node.getAttribute('data-z') && card.getAttribute('data-t') === node.getAttribute('data-t');
  }
  function dropped(d, x, y, ghostBox) {
    var slot = place(d, x, y), uid = d.info.card.uid;
    if (slot && slot.row === 'hand') { reorder(G.S.p[ME].hand, uid, slot.k, { box: ghostBox, uid: uid, hand: true }); return; }
    var onto = !slot && targetAt(d, pt(x, y));
    if (onto) { ask(onto); return; }
    if (d.z === 'field') { if (slot) reorder(G.S.p[ME].field, uid, slot.k, { box: ghostBox, uid: uid }); else render(); return; }
    var under = document.elementFromPoint(x, y), p = pt(x, y), c = d.info.card;
    var aimed = under && under.closest('#dk [data-t]');
    var target = aimed ? aimed.getAttribute('data-t') : null;
    if (target && target !== 'me' && target !== 'face') target = +target;
    if (reacting()) {
      if (c.t === 'spell' && target !== null) reactWith({ k: 'cast', a: c.uid, b: target });
      else render();
      return;
    }
    if (c.t === 'spell') {
      // unire: lasciata sopra una magia uguale della mano
      var onHand = under && under.closest('#dk .dk-c[data-z="hand"]');
      var other = onHand && handCard(+onHand.getAttribute('data-uid'));
      if (other && E.canMerge(c, other)) { act({ k: 'merge', a: c.uid, b: other.uid }); return; }
      if (target !== null) { act({ k: 'cast', a: c.uid, b: target }); return; }
      // la pozione lasciata sul campo senza un bersaglio preciso non va sprecata
      render();
      return;
    }
    if (p.y > 300) { render(); return; }
    if (c.t === 'mana') { G.land = { box: ghostBox, color: c.c }; act({ k: 'mana', a: c.uid }); return; }
    G.land = { box: ghostBox, uid: c.uid };
    act({ k: 'play', a: c.uid, at: slot ? slot.k : undefined });
  }
  function tapped(pr) {
    var z = pr.node && pr.node.getAttribute('data-z'), c = pr.info.card;
    if (z === 'hand') {
      if (G.defend || G.ordering) return;
      if (G.discard) { act({ k: 'end', a: c.uid }); return; }
      G.open = !G.open; G.sel = []; render(); return;
    }
    if (z !== 'field') return;
    if (G.defend) { defendTap(pr.info.p, c); return; }
    if (G.ordering) { orderTap(pr.info.p, c); return; }
    if (pr.info.p === ME && canAct()) {
      var i = G.sel.indexOf(c.uid);
      if (i >= 0) G.sel.splice(i, 1);
      else if (E.canAttack(G.S, ME, c.uid)) G.sel.push(c.uid);
      else say(t('why')[c.sick ? 'sick' : c.web ? 'web' : c.done || G.S.p[ME].attacked ? 'done' : 'target']);
      G.open = false; render();
    }
  }
  function click(e) {
    var b = e.target.closest('button'), k = b && b.getAttribute('data-k');
    if (page === 'choose') {
      var deck = b && b.getAttribute('data-deck');
      if (deck && picking) { picked_(deck); return; }
      if (deck) { choose_(deck); renderChoose(); return; }
      if (k === 'help') window.BazarLearn.rules('deck');
      else if (k === 'back') { var back = picking && picking.back; close(); if (back) back(); }
      return;
    }
    if (!G) return;
    if (k === 'keep') keepHand();
    else if (k === 'yes') confirmYes();
    else if (k === 'no') { G.confirm = null; render(); autoEnd(); }
    else if (k === 'redraw') { if (!G.kept) { mull(ME); render(); } }
    else if (k === 'end') endMine();
    else if (k === 'nodiscard') { G.discard = false; G.open = false; render(); }
    else if (k === 'pass') { if (reactDone) reactDone(); }
    else if (k === 'block') { if (blockDone) blockDone(false); }
    else if (k === 'order') { if (orderDone) orderDone(); }
    else if (k === 'attack') {
      var who = picked();
      if (who.length) act({ k: 'attack', a: who });
      else if (canAct()) { G.sel = E.attackers(G.S, ME); G.open = false; render(); }
    }
    else if (k === 'quit') { G.asking = true; overlayHTML(); }
    else if (k === 'stay') { G.asking = false; overlayHTML(); }
    else if (k === 'leave') { if (G.net) G.net.quit(); close(); }
    else if (k === 'gild') { var uid = +b.getAttribute('data-uid'); G.zoom = null; overlayHTML(); act({ k: 'gild', a: uid }); }
    else {
      // il tocco che chiude una carta ingrandita arriva dopo quello che l'ha aperta
      if (G.zoom) { if (!G.noClick || Date.now() - G.noClick > 80) { G.zoom = null; overlayHTML(); } return; }
      if (G.noClick && Date.now() - G.noClick < 80) return;
      if (e.target.closest('[data-z]')) return;
      // toccando un mazzo si vede il dorso intero
      if (e.target.closest('.dk-back')) { G.zoom = { back: true }; overlayHTML(); return; }
      if (G.open || G.sel.length) { if (!reacting()) G.open = false; G.sel = []; G.discard = false; render(); }
    }
  }

  window.BazarDeck = {
    active: function () { return !!page; },
    name: function () { return deckName(chosen()); },
    label: function () { return t('deck'); },
    sub: function () { return t('deckSub'); },
    pic: function (w) { return '<img class="dk-menupic" src="img/deck_back.webp" alt="" style="width:' + Math.round(w * 0.85) + 'px">'; },
    choose: function () { open('choose'); renderChoose(); },
    start: start,
    tutorial: tutorial,
    pick: pick,
    online: startOnline,
    receive: receive,
    gone: function () { if (G && G.net) G.gone = true; },
    away: function (text) { if (G && G.net) { G.awayText = text; var c = el('dkclock'); if (c) c.textContent = clockText(); } },
    over: function () { return !!G && G.S.winner !== null; },
    close: close
  };
  window.__deck = function () { return G; };
})();
