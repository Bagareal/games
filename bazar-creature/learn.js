/* Impara a giocare: le regole scritte e i due tutorial guidati (Classica e Mazzi).
   I tutorial usano il gioco vero con carte e avversario fissi: qui c'è solo il copione. */
(function () {
  'use strict';

  var UI = window.BazarUI, GAME = window.BazarGame, DECK = window.BazarDeck;
  var KEY = 'bazar-creature-tutorial';

  function $(id) { return document.getElementById(id); }
  function lang() { return UI.lang(); }
  function saved() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function remember(k) { var s = saved(); s[k] = 1; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  var T = {
    it: {
      learn: 'Impara a giocare', tc: 'Tutorial Classica', tcSub: '5 turni nella locanda', td: 'Tutorial Mazzi', tdSub: '4 turni con mana e attacchi',
      done: 'Completato', todo: 'Non ancora fatto', start: 'Inizia', again: 'Rigioca', rules: 'Le regole', rulesSub: 'Tutto spiegato per iscritto.', rc: 'Regole Classica', rd: 'Regole Mazzi',
      classic: 'Classica', deck: 'Mazzi', back: 'Indietro', skip: 'Salta tutorial', ok: 'Avanti', end: 'Fine',
      askTitle: 'Prima volta nel bazar?', askText: 'Il mercante ti insegna a giocare. Puoi rifarlo quando vuoi da “Impara a giocare”.', askYes: 'Insegnami', askNo: 'No, grazie'
    },
    en: {
      learn: 'Learn to play', tc: 'Classic tutorial', tcSub: '5 turns in the tavern', td: 'Deck tutorial', tdSub: '4 turns with mana and attacks',
      done: 'Completed', todo: 'Not done yet', start: 'Start', again: 'Replay', rules: 'The rules', rulesSub: 'Everything explained in writing.', rc: 'Classic rules', rd: 'Deck rules',
      classic: 'Classic', deck: 'Deck', back: 'Back', skip: 'Skip tutorial', ok: 'Next', end: 'Finish',
      askTitle: 'First time at the bazaar?', askText: 'The merchant will teach you to play. You can replay it any time from “Learn to play”.', askYes: 'Teach me', askNo: 'No, thanks'
    },
    fr: {
      learn: 'Apprendre à jouer', tc: 'Tutoriel Classique', tcSub: '5 tours à l’auberge', td: 'Tutoriel Deck', tdSub: '4 tours avec mana et attaques',
      done: 'Terminé', todo: 'Pas encore fait', start: 'Commencer', again: 'Rejouer', rules: 'Les règles', rulesSub: 'Tout est expliqué par écrit.', rc: 'Règles Classique', rd: 'Règles Deck',
      classic: 'Classique', deck: 'Deck', back: 'Retour', skip: 'Passer le tutoriel', ok: 'Suivant', end: 'Terminer',
      askTitle: 'Première fois au bazar ?', askText: 'Le marchand t’apprend à jouer. Tu pourras recommencer quand tu veux depuis « Apprendre à jouer ».', askYes: 'Apprends-moi', askNo: 'Non, merci'
    }
  };
  function t(k) { return T[lang()][k]; }

  // ---------- testi delle regole ----------
  // ogni sezione: [titolo, html]. La prima è il riassunto, senza numero
  var C = '<img class="coin" src="img/coin.webp" alt="">';
  function row(img, html) { return '<div class="lr-row"><img src="img/' + img + '.webp" alt=""><div>' + html + '</div></div>'; }
  function table(head, rows) {
    return '<table><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  function list(items) { return '<ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function note(x) { return '<div class="lr-note">' + x + '</div>'; }
  var CIRO = '<div class="lr-cards">' + [1, 2, 3, 4].map(function (n) { return '<img src="img/ciro_' + n + '.webp" alt="">'; }).join('') + '</div>';
  var CATS = ['ghosts', 'monsters', 'insects', 'night', 'light', 'beasts', 'plants', 'wanderers', 'robots'];
  function cats(texts) { return texts.map(function (x, i) { return row('cat_' + CATS[i], x); }).join(''); }
  function special(texts) { return texts.map(function (x, i) { return row('cat_' + CATS[i + 4], x); }).join(''); }
  var CHARS = ['guardiano', 'guaritrice', 'condottiero', 'addestratore'];
  function chars(texts) { return texts.map(function (x, i) { return row('face_' + CHARS[i], x); }).join(''); }
  function spells(texts) { return ['potion', 'blade', 'stone', 'bolt', 'meteor', 'frost', 'feather'].map(function (k, i) { return row(k, texts[i]); }).join(''); }

  var RULES = {
    it: {
      classic: [
        ['In breve', 'Compri creature nella locanda e le schieri. Gli scontri vanno da soli. Parti con <b>30 PV</b>: vince chi porta l’altro a zero.' + note('Contro la CPU e online scegli Classica o Destino. In Classica escono 4 categorie su 9, uguali per tutti e due; nel Destino una sola.')],
        ['Il turno', list(['Il primo turno hai 3 ' + C + ', poi una in più a turno, fino a 10.', '<b>Aggiorna</b> (1 ' + C + '): nuove offerte.', '<b>Blocca</b>: tieni le offerte per il turno dopo.', '<b>Vendi</b>: ricevi 1 ' + C + '.', 'Campo e mano: 5 carte ciascuno.'])],
        ['La locanda', 'Offre 4 creature e 2 magie. Migliorandola trovi ogni tanto creature già cresciute: più sono forti, più sono rare.' + table(['Livello creatura', '1', '2', '3', '4'], [['Prezzo ' + C, '3', '7', '9', '10']]) + note('Migliorare la locanda costa 4, 6 e 8 ' + C + ', con 1 in meno per ogni turno che passa.')],
        ['Far crescere le creature', CIRO + table(['Per arrivare a', 'Servono', 'Monete'], [['Livello 2', '3 copie di livello 1', '2'], ['Livello 3 e 4', 'la carta + 2 copie di livello 1', '2'], ['Oro', 'livello 4 + 1 copia', '4']]) + note('Due carte uguali di livello 2 o 3 si fondono anche tra loro. Se hai una creatura di livello 2 o più, la locanda ne offre sempre una copia.')],
        ['Lo scontro', list(['Le squadre attaccano a turno, da sinistra a destra, finché una resta senza creature.', 'Il colpo toglie prima lo scudo, poi la vita. Fulmine e veleno colpiscono direttamente la vita.', 'Il danno in più su una creatura abbattuta passa al giocatore, anche se lei rinasce.', 'Alla fine le creature rimaste colpiscono il giocatore.', 'Poi la squadra torna intera: non perdi nessuna creatura.'])],
        ['Le magie', spells(['<b>Pozione</b>: ti ridà PV. Più forte con i Fantasmi.', '<b>Lama</b>: +attacco per uno scontro. Più forte sui Mostri.', '<b>Scudo</b>: protegge per uno scontro. Più forte sugli Insetti.', '<b>Fulmine</b>: colpisce un nemico prima dello scontro. Più forte con la Notte.', '<b>Meteora</b>: colpisce tutti i nemici. Più forte con la Luce.', '<b>Gelo</b>: toglie attacco a un nemico. Più forte con le Piante.', '<b>Piuma di fenice</b>: rialza chi cade. Più forte sulle Bestie.']) + note('Le magie si usano subito o si tengono in mano. Fulmine, Meteora e Gelo vanno sempre in mano.')],
        ['Le categorie', cats(['<b>Fantasmi</b>: rendono più forte la Pozione.', '<b>Mostri</b>: rendono più forte la Lama.', '<b>Insetti</b>: rendono più forte lo Scudo.', '<b>Notte</b>: con Palmiro si curano ferendo. Rinforzano il Fulmine.', '<b>Luce</b>: dopo lo scontro ogni superstite ti ridà 1 PV.', '<b>Bestie</b>: quando una cade, le altre +1 attacco (massimo 2).', '<b>Piante</b>: con almeno due, a fine giro le ferite recuperano 1.', '<b>Viandanti</b>: con almeno due diversi in campo, ognuno ha +1 scudo.', '<b>Robot</b>: con almeno due diversi in campo, ognuno ha +1 attacco.'])],
        ['I personaggi', chars(['<b>Guardiano</b>: subisce 1 danno in meno, minimo 1.', '<b>Guaritrice</b>: 1 ' + C + ' per recuperare 6 PV, una volta a turno.', '<b>Condottiero</b>: dal turno 7, 4 ' + C + ' per +1 attacco e +1 vita a una creatura.', '<b>Addestratore</b>: evolvere costa 1 ' + C + '.'])],
        ['Online', 'Hai 60 secondi per gli acquisti e 20 per le magie. Chi si scollega per più di 30 secondi perde.']
      ],
      deck: [
        ['In breve', 'Giochi con un mazzo da 60 carte (24 creature, 12 magie, 24 mana) e scegli tu quando attaccare e parare. Parti con <b>30 PV</b> e 7 carte: puoi rimescolare una volta.'],
        ['Il turno', list(['Peschi una carta. Chi comincia non pesca al primo turno.', 'Puoi mettere <b>un solo mana</b>.', 'Giochi creature e magie finché hai mana, trascinandole sul campo.', 'Puoi fare un solo attacco.', 'Massimo 5 creature in campo. Non puoi finire il turno con 8 carte in mano: ne scarti una a scelta.'])],
        ['Quanto costa', table(['Carta', 'Mana richiesto'], [['Creatura da 1', '1 del suo colore'], ['Creatura da 3', '2 del colore + 1 qualsiasi'], ['Creatura da 5', '3 del colore + 2 qualsiasi'], ['Pozione, Lama, Scudo', '2 qualsiasi'], ['Fulmine', '3 qualsiasi']]) + note('I mana non usati restano per il turno avversario.')],
        ['Attaccare', list(['Tocca le creature e premi <b>Attacca</b>. Premendolo senza scelta si selezionano tutte.', 'Una creatura appena scesa attacca dal turno dopo, ma può già parare.', 'Chi attacca si gira: non para fino al tuo prossimo turno (Peppe sì).'])],
        ['Parare', list(['Il difensore sceglie chi para: una o più creature per attaccante.', 'L’attaccante sceglie in che ordine colpirle.', 'Il danno passa al giocatore solo se muoiono tutte.', 'Dopo il combattimento, e a fine di ogni turno, le superstiti tornano intere.'])],
        ['Sacrificio', list(['Trascina una carta creatura su una tua creatura <b>diversa</b> e tocca <b>Sacrifica</b>: quella in campo brucia e la nuova prende il suo posto. La ✕ annulla.', 'Ricevi mana temporaneo del colore della sacrificata: <b>1</b> se costava 1 o 3, <b>2</b> se costava 5.', 'Vale solo in questo turno e si spende per primo.', 'Un sacrificio per turno, solo nel tuo, e non di una creatura appena scesa.', 'La sacrificata non muore: i suoi effetti «quando muore» non scattano.']) + note('Se il campo non è pieno, punta il centro della creatura; verso il bordo la carta le si mette accanto.')],
        ['Livelli e magie', list(['Trascina una copia sulla creatura, paga il suo costo e tocca <b>Evolvi</b>: sale di livello, fino al 4.', 'Due creature uguali già in campo si uniscono trascinandone una sull’altra e pagando il costo: due dello stesso livello, o una di livello 1 su una più alta.', 'Carta oro: a livello 4, tienila premuta e paga costo + 2.', 'Le magie su una creatura durano fino a fine turno.', 'Due magie uguali in mano si uniscono pagando il costo, fino al livello 3.'])],
        ['Le categorie speciali', special(['<b>Luce</b>: a fine del tuo turno ognuna ti ridà 1 PV.', '<b>Bestie</b>: quando una muore, le altre +1 attacco (massimo 2).', '<b>Piante</b>: con almeno due, chi sopravvive a uno scambio recupera 1 PV.', '<b>Viandanti</b>: con almeno due diversi in campo, ognuno ha +1 scudo.', '<b>Robot</b>: con almeno due diversi in campo, ognuno ha +1 attacco.'])],
        ['Fine e tempi', 'Perdi a 0 PV o se devi pescare senza carte.' + note('I poteri dei personaggi qui non valgono. Hai 20 secondi per parare e 10 per ogni magia.')]
      ]
    },
    en: {
      classic: [
        ['In short', 'You buy creatures at the tavern and field them. Fights play out on their own. You start with <b>30 health</b>: whoever brings the other to zero wins.' + note('Against the CPU and online you choose Classic or Destiny. Classic draws 4 categories out of 9, the same for both; Destiny draws a single one.')],
        ['Your turn', list(['You have 3 ' + C + ' on the first turn, then one more each turn, up to 10.', '<b>Refresh</b> (1 ' + C + '): new offers.', '<b>Freeze</b>: keep the offers for next turn.', '<b>Sell</b>: you get 1 ' + C + '.', 'Battlefield and hand: 5 cards each.'])],
        ['The tavern', 'It offers 4 creatures and 2 spells. Upgrade it and you sometimes find creatures already grown: the stronger, the rarer.' + table(['Creature level', '1', '2', '3', '4'], [['Price ' + C, '3', '7', '9', '10']]) + note('Upgrading the tavern costs 4, 6 and 8 ' + C + ', 1 less for every turn that passes.')],
        ['Growing creatures', CIRO + table(['To reach', 'You need', 'Coins'], [['Level 2', '3 level 1 copies', '2'], ['Levels 3 and 4', 'the card + 2 level 1 copies', '2'], ['Gold', 'level 4 + 1 copy', '4']]) + note('Two identical level 2 or 3 cards also merge. If you have a creature at level 2 or higher, the tavern always offers a copy of it.')],
        ['The fight', list(['Teams attack in turns, left to right, until one has no creatures left.', 'A hit takes shield first, then health. The Bolt and poison hit health directly.', 'Extra damage on a fallen creature goes to the player, even if it is reborn.', 'At the end the surviving creatures hit the player.', 'Then your team comes back whole: you lose no creature.'])],
        ['Spells', spells(['<b>Potion</b>: gives you back health. Stronger with Ghosts.', '<b>Blade</b>: +attack for one fight. Stronger on Monsters.', '<b>Shield</b>: protects for one fight. Stronger on Insects.', '<b>Bolt</b>: hits an enemy before the fight. Stronger with Night.', '<b>Meteor</b>: hits every enemy. Stronger with Light.', '<b>Frost</b>: takes attack from an enemy. Stronger with Plants.', '<b>Phoenix Feather</b>: raises the fallen. Stronger on Beasts.']) + note('Spells are used right away or kept in hand. The Bolt always goes to your hand.')],
        ['Categories', cats(['<b>Ghosts</b>: make the Potion stronger.', '<b>Monsters</b>: make the Blade stronger.', '<b>Insects</b>: make the Shield stronger.', '<b>Night</b>: with Palmiro they heal by wounding. They boost the Bolt.', '<b>Light</b>: after the fight each survivor gives you back 1 health.', '<b>Beasts</b>: when one falls, the others get +1 attack (up to 2).', '<b>Plants</b>: with at least two, wounds recover 1 at the end of a round.', '<b>Wanderers</b>: with at least two different ones, each has +1 shield.', '<b>Robots</b>: with at least two different ones, each has +1 attack.'])],
        ['Characters', chars(['<b>Guardian</b>: takes 1 less damage, at least 1.', '<b>Healer</b>: 1 ' + C + ' to restore 6 health, once per turn.', '<b>Warlord</b>: from turn 7, 4 ' + C + ' for +1 attack and +1 health to a creature.', '<b>Trainer</b>: levelling up costs 1 ' + C + '.'])],
        ['Online', 'You have 60 seconds to shop and 20 for spells. Being disconnected for more than 30 seconds loses the game.']
      ],
      deck: [
        ['In short', 'You play a 60 card deck (24 creatures, 12 spells, 24 mana) and you decide when to attack and block. You start with <b>30 health</b> and 7 cards: you can redraw once.'],
        ['Your turn', list(['Draw a card. Whoever starts draws nothing on the first turn.', 'You can place <b>only one mana</b>.', 'Play creatures and spells while you have mana, dragging them onto the field.', 'You can attack once.', 'At most 5 creatures on the field. You cannot end your turn with 8 cards in hand: discard one of your choice.'])],
        ['Costs', table(['Card', 'Mana needed'], [['1-cost creature', '1 of its colour'], ['3-cost creature', '2 of its colour + 1 any'], ['5-cost creature', '3 of its colour + 2 any'], ['Potion, Blade, Shield', '2 any'], ['Bolt', '3 any']]) + note('Unused mana stays for the opponent’s turn.')],
        ['Attacking', list(['Tap your creatures and press <b>Attack</b>. Pressing it with none chosen selects them all.', 'A new creature attacks from the next turn, but can already block.', 'Attackers turn sideways: they cannot block until your next turn (Peppe can).'])],
        ['Blocking', list(['The defender picks the blockers: one or more creatures per attacker.', 'The attacker picks the order to hit them.', 'Damage reaches the player only if all of them die.', 'After combat, and at the end of every turn, the survivors come back whole.'])],
        ['Sacrifice', list(['Drag a creature card onto a <b>different</b> creature of yours and tap <b>Sacrifice</b>: the one on the field burns and the new one takes its place. The ✕ cancels.', 'You get temporary mana of the sacrificed colour: <b>1</b> if it cost 1 or 3, <b>2</b> if it cost 5.', 'It only lasts this turn and is spent first.', 'One sacrifice per turn, on your own turn, never a creature that just arrived.', 'The sacrificed creature does not die: its “when it dies” effects do not trigger.']) + note('If the field is not full, aim at the middle of the creature; near its edge the card goes next to it.')],
        ['Levels and spells', list(['Drag a copy onto the creature, pay its cost and tap <b>Evolve</b>: it levels up, up to 4.', 'Two identical creatures already on the field merge if you drag one onto the other and pay the cost: two of the same level, or a level 1 onto a higher one.', 'Gold card: at level 4, hold it down and pay cost + 2.', 'Spells on a creature last until the end of the turn.', 'Two identical spells in hand merge when you pay the cost, up to level 3.'])],
        ['Special categories', special(['<b>Light</b>: at the end of your turn each one gives you back 1 health.', '<b>Beasts</b>: when one dies, the others get +1 attack (up to 2).', '<b>Plants</b>: with at least two, one that survives an exchange recovers 1 health.', '<b>Wanderers</b>: with at least two different ones, each has +1 shield.', '<b>Robots</b>: with at least two different ones, each has +1 attack.'])],
        ['End and time', 'You lose at 0 health or if you must draw with no cards left.' + note('Character powers do not apply here. You have 20 seconds to block and 10 for each spell.')]
      ]
    },
    fr: {
      classic: [
        ['En bref', 'Tu achètes des créatures à l’auberge et tu les alignes. Les combats se jouent tout seuls. Tu commences avec <b>30 PV</b> : qui met l’autre à zéro gagne.' + note('Contre la CPU et en ligne, choisis Classique ou Destin. Classique tire 4 catégories sur 9, les mêmes pour les deux ; Destin une seule.')],
        ['Le tour', list(['Au premier tour tu as 3 ' + C + ', puis une de plus par tour, jusqu’à 10.', '<b>Actualiser</b> (1 ' + C + ') : nouvelles offres.', '<b>Bloquer</b> : garde les offres pour le tour suivant.', '<b>Vendre</b> : tu reçois 1 ' + C + '.', 'Champ et main : 5 cartes chacun.'])],
        ['L’auberge', 'Elle propose 4 créatures et 2 sorts. Améliorée, elle offre parfois des créatures déjà grandies : plus elles sont fortes, plus elles sont rares.' + table(['Niveau', '1', '2', '3', '4'], [['Prix ' + C, '3', '7', '9', '10']]) + note('Améliorer l’auberge coûte 4, 6 et 8 ' + C + ', 1 de moins à chaque tour qui passe.')],
        ['Faire grandir', CIRO + table(['Pour atteindre', 'Il faut', 'Pièces'], [['Niveau 2', '3 copies de niveau 1', '2'], ['Niveaux 3 et 4', 'la carte + 2 copies de niveau 1', '2'], ['Or', 'niveau 4 + 1 copie', '4']]) + note('Deux cartes identiques de niveau 2 ou 3 fusionnent aussi. Si tu as une créature de niveau 2 ou plus, l’auberge en propose toujours une copie.')],
        ['Le combat', list(['Les équipes attaquent à tour de rôle, de gauche à droite, jusqu’à ce qu’une n’ait plus de créatures.', 'Un coup enlève d’abord le bouclier, puis la vie. La Foudre et le poison touchent directement la vie.', 'Les dégâts en trop sur une créature abattue vont au joueur, même si elle renaît.', 'À la fin les créatures restantes frappent le joueur.', 'Puis ton équipe revient au complet : tu ne perds aucune créature.'])],
        ['Les sorts', spells(['<b>Potion</b> : te rend des PV. Plus forte avec les Fantômes.', '<b>Lame</b> : +attaque pour un combat. Plus forte sur les Monstres.', '<b>Bouclier</b> : protège pour un combat. Plus fort sur les Insectes.', '<b>Foudre</b> : frappe un ennemi avant le combat. Plus forte avec la Nuit.', '<b>Météore</b> : frappe tous les ennemis. Plus forte avec la Lumière.', '<b>Gel</b> : retire de l’attaque à un ennemi. Plus fort avec les Plantes.', '<b>Plume</b> : relève la créature tombée. Plus forte sur les Bêtes.']) + note('Les sorts s’utilisent tout de suite ou se gardent en main. La Foudre va toujours en main.')],
        ['Les catégories', cats(['<b>Fantômes</b> : renforcent la Potion.', '<b>Monstres</b> : renforcent la Lame.', '<b>Insectes</b> : renforcent le Bouclier.', '<b>Nuit</b> : avec Palmiro ils se soignent en blessant. Ils renforcent la Foudre.', '<b>Lumière</b> : après le combat chaque survivant te rend 1 PV.', '<b>Bêtes</b> : quand une tombe, les autres gagnent +1 en attaque (2 au plus).', '<b>Plantes</b> : avec au moins deux, les blessures récupèrent 1 en fin de tour.', '<b>Voyageurs</b> : avec au moins deux différents, chacun a +1 de bouclier.', '<b>Robots</b> : avec au moins deux différents, chacun a +1 en attaque.'])],
        ['Les personnages', chars(['<b>Gardien</b> : subit 1 dégât de moins, au moins 1.', '<b>Guérisseuse</b> : 1 ' + C + ' pour récupérer 6 PV, une fois par tour.', '<b>Chef de guerre</b> : dès le tour 7, 4 ' + C + ' pour +1 attaque et +1 vie à une créature.', '<b>Dresseur</b> : faire évoluer coûte 1 ' + C + '.'])],
        ['En ligne', 'Tu as 60 secondes pour acheter et 20 pour les sorts. Plus de 30 secondes déconnecté et la partie est perdue.']
      ],
      deck: [
        ['En bref', 'Tu joues avec un deck de 60 cartes (24 créatures, 12 sorts, 24 mana) et tu choisis quand attaquer et bloquer. Tu commences avec <b>30 PV</b> et 7 cartes : tu peux repiocher une fois.'],
        ['Le tour', list(['Tu pioches une carte. Celui qui commence ne pioche pas au premier tour.', 'Tu peux poser <b>un seul mana</b>.', 'Joue créatures et sorts tant que tu as du mana, en les glissant sur le terrain.', 'Tu peux attaquer une fois.', '5 créatures en jeu au plus. Tu ne peux pas finir ton tour avec 8 cartes en main : défausse-en une au choix.'])],
        ['Les coûts', table(['Carte', 'Mana requis'], [['Créature à 1', '1 de sa couleur'], ['Créature à 3', '2 de sa couleur + 1 au choix'], ['Créature à 5', '3 de sa couleur + 2 au choix'], ['Potion, Lame, Bouclier', '2 au choix'], ['Foudre', '3 au choix']]) + note('Le mana non utilisé reste pour le tour adverse.')],
        ['Attaquer', list(['Touche tes créatures puis <b>Attaquer</b>. Sans choix, le bouton les sélectionne toutes.', 'Une créature qui arrive attaque au tour suivant, mais peut déjà bloquer.', 'Celui qui attaque pivote : il ne bloque pas jusqu’à ton prochain tour (Peppe, si).'])],
        ['Bloquer', list(['Le défenseur choisit les bloqueurs : une ou plusieurs créatures par attaquant.', 'L’attaquant choisit l’ordre des coups.', 'Les dégâts n’atteignent le joueur que si elles meurent toutes.', 'Après le combat, et à la fin de chaque tour, les survivantes reviennent au complet.'])],
        ['Sacrifice', list(['Glisse une carte créature sur une de tes créatures <b>différente</b> et touche <b>Sacrifier</b> : celle en jeu brûle et la nouvelle prend sa place. La ✕ annule.', 'Tu reçois du mana temporaire de la couleur sacrifiée : <b>1</b> si elle coûtait 1 ou 3, <b>2</b> si elle coûtait 5.', 'Il ne dure que ce tour et se dépense en premier.', 'Un sacrifice par tour, pendant le tien, jamais une créature qui vient d’arriver.', 'La créature sacrifiée ne meurt pas : ses effets « à sa mort » ne se déclenchent pas.']) + note('Si le terrain n’est pas plein, vise le milieu de la créature ; près du bord la carte se place à côté.')],
        ['Niveaux et sorts', list(['Glisse une copie sur la créature, paie son coût et touche <b>Évoluer</b> : elle monte de niveau, jusqu’à 4.', 'Deux créatures identiques déjà sur le terrain fusionnent si tu en glisses une sur l’autre en payant le coût : deux du même niveau, ou une de niveau 1 sur une plus haute.', 'Carte or : au niveau 4, maintiens-la appuyée et paie coût + 2.', 'Les sorts sur une créature durent jusqu’à la fin du tour.', 'Deux sorts identiques en main fusionnent en payant le coût, jusqu’au niveau 3.'])],
        ['Catégories spéciales', special(['<b>Lumière</b> : à la fin de ton tour chacune te rend 1 PV.', '<b>Bêtes</b> : quand une meurt, les autres gagnent +1 en attaque (2 au plus).', '<b>Plantes</b> : avec au moins deux, celle qui survit à un échange récupère 1 PV.', '<b>Voyageurs</b> : avec au moins deux différents, chacun a +1 de bouclier.', '<b>Robots</b> : avec au moins deux différents, chacun a +1 en attaque.'])],
        ['Fin et temps', 'Tu perds à 0 PV ou si tu dois piocher sans cartes.' + note('Les pouvoirs des personnages ne comptent pas ici. Tu as 20 secondes pour bloquer et 10 par sort.')]
      ]
    }
  };

  // ---------- pannello: scelta e regole ----------
  var page = null, tab = 'classic', onClose = null;
  function panel() {
    var box = $('learn');
    if (!page) { box.className = ''; box.innerHTML = ''; return; }
    var s = saved(), h = '<button class="lr-back" data-l="back" aria-label="' + t('back') + '">\u2039</button>';
    if (page === 'hub') {
      var card = function (key, pic, name, sub, go) {
        return '<div class="lr-p"><div class="lr-head"><img class="' + go + '" src="img/' + pic + '.webp" alt=""><div><h2>' + name + '</h2>' + sub + '<br>' +
          (s[key] ? '<span class="lr-ok">\u2713 ' + t('done') + '</span>' : '<span class="lr-note">' + t('todo') + '</span>') + '</div></div>' +
          '<button data-l="' + go + '"' + (s[key] ? '' : ' class="pri"') + '>' + t(s[key] ? 'again' : 'start') + '</button></div>';
      };
      h += '<h1>' + t('learn') + '</h1><div class="lr-hub">' + card('classic', 'mercante', t('tc'), t('tcSub'), 'tc') + card('deck', 'deck_back', t('td'), t('tdSub'), 'td') +
        '<div class="lr-p"><div><h2>' + t('rules') + '</h2>' + t('rulesSub') + '</div><div><button data-l="rc">' + t('rc') + '</button><button data-l="rd">' + t('rd') + '</button></div></div></div>';
    } else {
      h += '<h1>' + t('rules') + '</h1><div class="lr-tabs">' + ['classic', 'deck'].map(function (k) { return '<button data-tab="' + k + '"' + (k === tab ? ' class="on"' : '') + '>' + t(k) + '</button>'; }).join('') + '</div>' +
        '<div class="lr-cols">' + RULES[lang()][tab].map(function (r, i) { return '<section class="lr-p"><h2>' + (i ? '<b>' + i + '</b>' : '') + r[0] + '</h2>' + r[1] + '</section>'; }).join('') + '</div>';
    }
    box.innerHTML = h;
    box.className = 'on';
  }
  var fromHub = false;
  function hub() { page = 'hub'; panel(); }
  function rules(which, done) { fromHub = false; page = 'rules'; tab = which || 'classic'; onClose = done || null; panel(); $('learn').scrollTop = 0; }
  function shut() { page = null; panel(); var f = onClose; onClose = null; if (f) f(); }
  $('learn').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-l'), tb = b.getAttribute('data-tab');
    if (tb) { tab = tb; panel(); $('learn').scrollTop = 0; }
    else if (k === 'back') { if (page === 'rules' && fromHub) hub(); else shut(); }
    else if (k === 'rc' || k === 'rd') { rules(k === 'rc' ? 'classic' : 'deck'); fromHub = true; }
    else if (k === 'tc') { shut(); run('classic'); }
    else if (k === 'td') { shut(); run('deck'); }
  });
  $('learnbtn').addEventListener('click', hub);

  // ---------- motore dei tutorial ----------
  // ogni passo: { text, when() pronto, done() finito, targets() elementi da toccare, ok: tasto Avanti, last }
  var run_ = null;
  var FREE = 'free';
  function run(kind) {
    var script = kind === 'classic' ? classic() : deck();
    run_ = { kind: kind, steps: script.steps, i: 0, sig: '', hold: false };
    document.body.classList.add('tutoring');
    script.start();
    run_.timer = setInterval(tick, 120);
    tick();
  }
  function stop(completed) {
    var r = run_; if (!r) return;
    clearInterval(r.timer); run_ = null;
    $('tut').innerHTML = ''; $('tut').className = '';
    document.body.classList.remove('tutoring');
    if (completed) remember(r.kind);
    if (r.kind === 'deck') DECK.close();
    GAME.leave();
    hub();
  }
  function els(list) {
    var out = [];
    list.forEach(function (s) {
      [].forEach.call(document.querySelectorAll(s), function (e) { if (e.getBoundingClientRect().width) out.push(e); });
    });
    return out;
  }
  // cosa si vede adesso: il passo corrente, oppure niente mentre il gioco si muove da solo
  function current() {
    var r = run_;
    while (r.i < r.steps.length) {
      var s = r.steps[r.i];
      if (s.done && s.done()) { r.i++; continue; }
      if (s.when && !s.when()) return FREE;
      return s;
    }
    return FREE;
  }
  function tick() {
    if (!run_) return;
    var s = current(), box = $('tut');
    // animazione di evoluzione: si lascia vedere e toccare
    if ($('evo').classList.contains('on')) s = FREE;
    if (s === FREE || run_.hold) { if (run_.sig !== 'free') { box.innerHTML = ''; run_.sig = 'free'; } return; }
    var targets = s.targets ? els(s.targets()) : [];
    var rects = (s.light ? els(s.light()) : []).concat(targets).map(function (e) { var b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; });
    var idx = s.n, total = run_.steps[run_.steps.length - 1].n;
    var sig = [lang(), run_.i, innerWidth, innerHeight, rects.join(';')].join('|');
    if (sig === run_.sig) return;
    run_.sig = sig;
    draw(s, rects, rects.length - targets.length, idx, total);
  }
  function draw(s, rects, look, idx, total) {
    var W = innerWidth, H = innerHeight, P = 5;
    var holes = rects.map(function (r) { return { x: r[0] - P, y: r[1] - P, w: r[2] + P * 2, h: Math.min(r[3], H - r[1] - 2) + P * 2 }; });
    apart(holes);
    var cut = holes.map(function (r) { return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="10" fill="black"/>'; }).join('');
    var ring = holes.map(function (r, i) { return '<rect class="' + (i < look ? 'look' : 'tap') + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="10" fill="none"/>'; }).join('');
    var box = $('tut');
    box.innerHTML = '<svg width="' + W + '" height="' + H + '"><mask id="tutm"><rect width="100%" height="100%" fill="white"/>' + cut + '</mask>' +
      '<rect width="100%" height="100%" fill="rgba(4,6,10,.68)" mask="url(#tutm)"/>' + ring + '</svg>' +
      '<div class="tu-b"><div class="tu-row"><img src="img/mercante.webp" alt=""><p>' + s.text[lang()] + (s.hint ? '<em>' + s.hint[lang()] + '</em>' : '') + '</p></div>' +
      '<div class="tu-foot"><span class="tu-dots">' + dots(idx, total) + '</span><button data-t="skip">' + t('skip') + '</button>' +
      (s.ok || s.last ? '<button data-t="ok" class="pri">' + t(s.last ? 'end' : 'ok') + '</button>' : '') + '</div></div>';
    place(box.querySelector('.tu-b'), holes, W, H);
  }
  // due contorni vicini si fermano a metà strada invece di accavallarsi
  function apart(holes) {
    for (var i = 0; i < holes.length; i++) for (var j = 0; j < holes.length; j++) {
      var a = holes[i], b = holes[j];
      if (a === b) continue;
      var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), d;
      if (ox <= -4 || oy <= -4) continue;
      if (a.y < b.y && oy < 20 && ox > oy) { d = Math.ceil(oy / 2) + 2; a.h -= d; b.y += d; b.h -= d; }
      else if (a.x < b.x && ox < 20 && oy > ox) { d = Math.ceil(ox / 2) + 2; a.w -= d; b.x += d; b.w -= d; }
    }
  }
  function dots(i, n) { var h = ''; for (var k = 1; k <= n; k++) h += '<i' + (k <= i ? ' class="on' + (k === i ? ' now' : '') + '"' : '') + '></i>'; return h; }
  // il fumetto va dove copre meno le cose da toccare
  function place(b, holes, W, H) {
    var k = W >= 1000 && H >= 600 ? 1.28 : 1, widths = [Math.min(440 * k, W - 16), Math.min(300 * k, W - 16)], best = null;
    widths.forEach(function (w, wi) {
      b.style.width = w + 'px';
      var h = b.offsetHeight, xs = [(W - w) / 2, 8, W - w - 8], ys = [H - h - 8, 8, (H - h) / 2];
      ys.forEach(function (y, yi) {
        xs.forEach(function (x, xi) {
          var over = holes.reduce(function (n, r) { return n + Math.max(0, Math.min(x + w, r.x + r.w) - Math.max(x, r.x)) * Math.max(0, Math.min(y + h, r.y + r.h) - Math.max(y, r.y)); }, 0);
          var cost = over * 100 + wi * 30 + yi * 10 + xi;
          if (!best || cost < best.cost) best = { cost: cost, x: x, y: y, w: w };
        });
      });
    });
    b.style.width = best.w + 'px'; b.style.left = best.x + 'px'; b.style.top = Math.max(4, best.y) + 'px';
  }
  // si tocca solo quello che il passo indica: tutto il resto è fermo
  function guard(e) {
    if (!run_) return;
    var on = e.target;
    if (on.closest && on.closest('.tu-b')) {
      var b = on.closest('button');
      if (e.type === 'click' && b) {
        var s = current();
        if (b.getAttribute('data-t') === 'skip') stop(false);
        else if (s !== FREE && s.last) stop(true);
        else if (s !== FREE && s.ok) { run_.i++; run_.sig = ''; tick(); }
      }
      e.stopPropagation();
      return;
    }
    var step = current(), allowed = false;
    if ($('evo').classList.contains('on')) return;
    if (step === FREE) {
      // mentre lo scontro va da solo: velocità e salta, niente uscite
      allowed = !!(on.closest && on.closest('#btns button[data-a="speed"], #btns button[data-a="skip"]'));
    } else if (step.targets) allowed = els(step.targets()).some(function (x) { return x.contains(on); });
    if (allowed) {
      // mentre si trascina il velo si toglie, così si vede dove lasciare la carta
      if (e.type === 'pointerdown') { var x0 = e.clientX, y0 = e.clientY;
        var move = function (m) { if (Math.abs(m.clientX - x0) + Math.abs(m.clientY - y0) > 10) { run_ && (run_.hold = true); tick(); } };
        var up = function () { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); setTimeout(function () { if (run_) { run_.hold = false; run_.sig = ''; } }, 80); };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }
      return;
    }
    e.stopPropagation(); e.preventDefault();
  }
  ['pointerdown', 'click', 'contextmenu'].forEach(function (k) { window.addEventListener(k, guard, true); });
  window.addEventListener('keydown', function (e) { if (run_) { e.stopPropagation(); e.preventDefault(); } }, true);

  function L(it, en, fr) { return { it: it, en: en, fr: fr }; }
  var TAP = L('Tocca la carta o il tasto illuminato', 'Tap the highlighted card or button', 'Touche la carte ou le bouton éclairé');
  var DRAG = L('Trascinala sul campo', 'Drag it onto the field', 'Glisse-la sur le terrain');

  // ---------- Classica ----------
  function classic() {
    var G = GAME.state();
    var SHOP = {
      1: [['ciro_1', 'ugo_1', 'franco_1', 'maura_1'], ['potion_1', 'blade_1']],
      2: [['ciro_1', 'tony_1', 'andreina_1', 'mauro_1'], ['stone_1', 'potion_1']],
      3: [['massimo_1', 'rina_1', 'tony_1', 'mauro_1'], ['blade_1', 'stone_1']],
      4: [['ciro_1', 'franco_1', 'maura_1', 'andreina_1'], ['potion_1', 'blade_1']],
      5: [['ugo_1', 'tony_1', 'rina_1', 'franco_1'], ['bolt_1', 'stone_1']]
    };
    // le squadre del mercante: deboli abbastanza da far vincere chi segue i consigli
    var FOE = { 1: ['tony_1'], 2: ['tony_1', 'andreina_1'], 3: ['tony_1', 'mauro_1'], 4: ['andreina_1', 'mauro_1', 'tony_1'], 5: ['rina_1', 'tony_1'] };
    var rolled = false;
    var hooks = {
      turn: function () {
        var n = Math.min(G.turn, 5);
        G.me.shop = { m: SHOP[n][0].slice(), s: SHOP[n][1].slice() };
        G.ai.board = FOE[n].map(function (id) { return window.Engine.makeCard(id); });
      },
      rolled: function () { rolled = true; G.me.shop = { m: ['ugo_1', 'rina_1', 'franco_1', 'palmiro_1'], s: ['blade_1', 'stone_1'] }; }
    };
    function chr(u) { return u.id.split('_')[0]; }
    function count(where, id) { return G.me[where].filter(function (u) { return u.id === id; }).length; }
    function card(z, i) { return '#stage .card[data-z="' + z + '"][data-i="' + i + '"]'; }
    function preview(z, chr_) { return !!G.sel && G.sel.z === z && (!chr_ || chr_(G.sel.i)); }
    function btn(a) { return '#pvbtns button[data-a="' + a + '"]'; }
    function inTurn(n) { return function () { return G.turn === n && G.phase === 'recruit' && !G.incoming; }; }
    function buyTargets(who) {
      return function () {
        var hi = G.me.hand.map(chr).indexOf(who);
        if (hi >= 0) return G.sel ? [btn('place')] : [card('h', hi)];
        if (G.sel) return [btn('buyt')];
        return [card('s', G.me.shop.m.map(function (id) { return id.split('_')[0]; }).indexOf(who))];
      };
    }
    function buy(n, who, have, text) {
      return { when: inTurn(n), done: function () { return G.turn > n || count('board', who + '_1') >= have || count('board', who + '_2') > 0; }, targets: buyTargets(who), text: text, hint: TAP };
    }
    function fight(n, text) {
      return { when: inTurn(n), done: function () { return G.turn > n || G.phase !== 'recruit'; }, targets: function () { return ['#btns button[data-a="fight"]']; }, text: text, hint: L('Premi Combatti', 'Press Fight', 'Appuie sur Au combat') };
    }
    function next(n, text) {
      return { when: function () { return G.turn === n && G.phase === 'result'; }, done: function () { return G.turn > n; }, targets: function () { return ['#btns button[data-a="next"]']; },
        light: function () { return ['#stage .boardrow']; }, text: text || L('Scontro finito: la tua squadra è di nuovo intera. Avanti con il prossimo turno.', 'Fight over: your team is whole again. On to the next turn.', 'Combat terminé : ton équipe est de nouveau complète. Tour suivant.') };
    }
    var steps = [
      { n: 1, ok: true, when: inTurn(1), light: function () { return ['#band', '#foePill']; }, text: L('Hai <b>30 PV</b>, come l’avversario. Vince chi porta l’altro a zero.', 'You have <b>30 health</b>, like your opponent. Bring theirs to zero to win.', 'Tu as <b>30 PV</b>, comme ton adversaire. Mets les siens à zéro pour gagner.') },
      buy(1, 'ciro', 1, L('Questa è la locanda. Hai 3 monete: compra <b>Ciro</b> e mettilo in campo.', 'This is the tavern. You have 3 coins: buy <b>Ciro</b> and field him.', 'Voici l’auberge. Tu as 3 pièces : achète <b>Ciro</b> et mets-le en jeu.')),
      fight(1, L('Premi <b>Combatti</b>. Lo scontro va da solo, e dopo la tua squadra torna intera.', 'Press <b>Fight</b>. The battle plays itself, then your team comes back whole.', 'Appuie sur <b>Au combat</b>. Le combat se joue seul, puis ton équipe revient au complet.')),
      next(1),
      buy(2, 'ciro', 2, L('Ogni turno hai più monete. Prendi un altro <b>Ciro</b>.', 'Every turn you get more coins. Take another <b>Ciro</b>.', 'Chaque tour tu as plus de pièces. Prends un autre <b>Ciro</b>.')),
      { ok: true, when: inTurn(2), done: function () { return G.turn > 2 || G.phase !== 'recruit'; }, light: function () { return ['#btns button[data-a="freeze"]']; },
        text: L('Con <b>Blocca</b> tieni le offerte della locanda anche per il turno dopo. Adesso però non serve.', '<b>Freeze</b> keeps the tavern offers for next turn too. You don’t need it now.', '<b>Bloquer</b> garde les offres de l’auberge pour le tour suivant. Pas besoin maintenant.') },
      { when: inTurn(2), done: function () { return rolled || G.turn > 2 || G.phase !== 'recruit'; }, targets: function () { return ['#btns button[data-a="roll"]']; }, hint: TAP,
        text: L('Non ti piacciono le offerte? Con <b>Aggiorna</b> ne peschi di nuove per 1 moneta. Premilo.', 'Don’t like the offers? <b>Refresh</b> brings new ones for 1 coin. Tap it.', 'Les offres ne te plaisent pas ? <b>Actualise</b> en amène d’autres pour 1 pièce. Appuie dessus.') },
      fight(2, L('Ora combatti.', 'Now fight.', 'Maintenant, lance le combat.')),
      next(2),
      { when: inTurn(3), done: function () { return G.turn > 3 || G.me.tier > 1; }, targets: function () { return ['#btns button[data-a="up"]']; }, hint: TAP,
        text: L('<b>Migliora la locanda</b>: troverai magie più forti e creature già cresciute.', '<b>Upgrade the tavern</b>: you will find stronger spells and grown creatures.', '<b>Améliore l’auberge</b> : sorts plus forts et créatures déjà grandies.') },
      buy(3, 'massimo', 1, L('Ora compra <b>Massimo</b>.', 'Now buy <b>Massimo</b>.', 'Achète maintenant <b>Massimo</b>.')),
      fight(3, L('Creature della stessa categoria si aiutano. Ciro e Massimo sono <b>Fantasmi</b>.', 'Creatures of one category help each other. Ciro and Massimo are <b>Ghosts</b>.', 'Les créatures d’une même catégorie s’entraident. Ciro et Massimo sont des <b>Fantômes</b>.')),
      next(3),
      buy(4, 'ciro', 3, L('Ecco il terzo <b>Ciro</b>: compralo.', 'Here is a third <b>Ciro</b>: buy him.', 'Voici un troisième <b>Ciro</b> : achète-le.')),
      { when: inTurn(4), done: function () { return G.turn > 4 || count('board', 'ciro_2') > 0; }, hint: TAP,
        targets: function () { return G.sel ? [btn('evolve')] : [card('b', G.me.board.map(chr).indexOf('ciro'))]; },
        text: L('Con 3 copie e 2 monete passa al <b>livello 2</b>. Tocca Ciro e fallo evolvere.', 'With 3 copies and 2 coins he reaches <b>level 2</b>. Tap Ciro and level him up.', 'Avec 3 copies et 2 pièces il passe au <b>niveau 2</b>. Touche Ciro et fais-le évoluer.') },
      fight(4, L('Molto più forte. Combatti!', 'Much stronger. Fight!', 'Bien plus fort. Au combat !')),
      next(4),
      { when: inTurn(5), done: function () { return G.turn > 5 || G.phase !== 'recruit' || G.me.hand.some(function (u) { return chr(u) === 'bolt'; }); }, hint: TAP,
        targets: function () { return G.sel ? [btn('buy')] : [card('p', 0)]; },
        text: L('Questa è una magia. Compra il <b>Fulmine</b>: va in mano.', 'This is a spell. Buy the <b>Bolt</b>: it goes to your hand.', 'Voici un sort. Achète la <b>Foudre</b> : elle va dans ta main.') },
      fight(5, L('Premi <b>Combatti</b>: prima dello scontro potrai usarlo.', 'Press <b>Fight</b>: before the battle you can use it.', 'Appuie sur <b>Au combat</b> : avant le combat tu pourras l’utiliser.')),
      { when: function () { return G.phase === 'prep'; }, done: function () { return G.phase === 'battle' || G.phase === 'result' || (G.phase === 'prep' && !G.me.hand.length); }, hint: TAP,
        targets: function () {
          if (G.aim) return ['#stage .card[data-z="f"]'];
          return G.sel ? [btn('use')] : [card('h', G.me.hand.map(chr).indexOf('bolt'))];
        },
        text: L('Il <b>Fulmine</b> colpisce prima dello scontro. Usalo su un nemico.', 'The <b>Bolt</b> strikes before the battle. Use it on an enemy.', 'La <b>Foudre</b> frappe avant le combat. Lance-la sur un ennemi.') },
      { when: function () { return G.phase === 'prep' && !G.incoming; }, done: function () { return G.phase === 'battle' || G.phase === 'result'; }, targets: function () { return ['#btns button[data-a="start"]']; },
        text: L('Colpito. Ora via allo scontro.', 'Hit. Now start the battle.', 'Touché. Lance le combat.') },
      { ok: true, when: function () { return G.phase === 'result'; }, light: function () { return ['#foePill']; },
        text: L('Il danno in più su una creatura abbattuta passa al <b>giocatore</b>, anche se lei rinasce.', 'Extra damage on a fallen creature goes to the <b>player</b>, even if it is reborn.', 'Les dégâts en trop sur une créature abattue vont au <b>joueur</b>, même si elle renaît.') },
      { last: true, text: L('Puoi <b>vendere</b> una carta per 1 moneta, e ogni personaggio ha un potere diverso. Ora tocca a te!', 'You can <b>sell</b> a card for 1 coin, and each character has its own power. Your turn now!', 'Tu peux <b>vendre</b> une carte pour 1 pièce, et chaque personnage a son pouvoir. À toi de jouer !') }
    ];
    number(steps, [0, 1, 2, 2, 3, 4, 4, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 9, 10]);
    return { steps: steps, start: function () { GAME.tutorial(hooks); G = GAME.state(); } };
  }
  function number(steps, ids) { steps.forEach(function (s, i) { s.n = ids[i] + 1; }); }

  // ---------- Mazzi ----------
  function deck() {
    function G() { return window.__deck(); }
    var id = {}, moves;
    // mani e pescate fisse: l'ordine nella mano mette sopra le carte che servono per prime
    function deal(S) {
      var uid = 0;
      function make(x) {
        var c = x.length === 1 ? { t: 'mana', c: x } : x === 'stone' ? { t: 'spell', s: x, lv: 1 } : { t: 'mon', chr: x };
        c.uid = ++uid;
        return c;
      }
      var mine = ['ciro', 'stone', 'mauro', 'n', 'g', 'ugo', 'g'].map(make), his = ['nicoletta', 'tony', 'm', 'm', 'r', 'm', 'r'].map(make);
      var draw = ['g', 'ugo', 'n'].map(make), theirs = ['m', 'r', 'm', 'r', 'm'].map(make);
      S.p[0].hand = mine; S.p[0].deck = draw.concat(S.p[0].deck.map(function (c) { c.uid += 200; return c; }));
      S.p[1].hand = his; S.p[1].deck = theirs.concat(S.p[1].deck.map(function (c) { c.uid += 400; return c; }));
      S.uid = 1000;
      id = { g1: mine[6].uid, ugo: mine[5].uid, g2: mine[4].uid, n: mine[3].uid, mauro: mine[2].uid, stone: mine[1].uid, ciro: mine[0].uid, ugo2: draw[1].uid, tony: his[1].uid, nico: his[0].uid };
      moves = [
        { k: 'mana', a: his[2].uid }, { k: 'play', a: id.tony }, { k: 'end' },
        { k: 'mana', a: his[4].uid }, { k: 'play', a: id.nico }, { k: 'attack', a: [id.tony] }, { k: 'end' },
        { k: 'mana', a: his[3].uid }, { k: 'attack', a: [id.nico] }, { k: 'end' }
      ];
    }
    var hooks = { deal: deal, move: function () { return moves.shift() || { k: 'end' }; } };
    function hand(uid) { return '#dk .dk-c[data-z="hand"][data-uid="' + uid + '"]'; }
    function field(uid) { return '#dk .dk-c[data-z="field"][data-t="' + uid + '"]'; }
    function me() { return G().S.p[0]; }
    function inHand(uid) { return me().hand.some(function (c) { return c.uid === uid; }); }
    function mineNow(turn) { return function () { var g = G(); return !!g && !g.busy && g.S.turn === turn && g.S.active === 0 && !g.S.pending; }; }
    function past(turn) { return function () { var g = G(); return !!g && g.S.turn > turn; }; }
    function play(turn, key, text) {
      return { when: mineNow(turn), done: function () { return past(turn)() || !inHand(id[key]); }, targets: function () { return [hand(id[key])]; }, text: text, hint: DRAG };
    }
    function end(turn, light, text) {
      return { when: mineNow(turn), done: past(turn), targets: function () { return ['#dk button[data-k="end"]']; }, light: light, text: text, hint: L('Premi Fine turno', 'Press End turn', 'Appuie sur Fin du tour') };
    }
    // parare: prima la mia creatura, poi l'attaccante, poi il tasto
    function block(turn, who, att, text) {
      return { when: function () { var g = G(); return !!g && !!g.defend && g.S.turn === turn; }, light: function () { return [field(id[att])]; },
        done: function () { var g = G(); return !!g && (g.S.turn > turn || (g.S.turn === turn && !!g.S.pending && g.S.pending.stage !== 'block')); },
        targets: function () {
          var df = G().defend;
          if (Object.keys(df.blocks).length) return ['#dk button[data-k="block"]'];
          return df.picked.length ? [field(id[att])] : [field(id[who])];
        },
        text: text, hint: L('Tocca la tua creatura, poi l’attaccante, poi Para', 'Tap your creature, then the attacker, then Block', 'Touche ta créature, puis l’attaquant, puis Bloquer') };
    }
    var steps = [
      play(1, 'g1', L('Hai 30 PV e 7 carte. A ogni turno puoi mettere <b>un solo mana</b>.', 'You have 30 health and 7 cards. Each turn you can place <b>only one mana</b>.', 'Tu as 30 PV et 7 cartes. À chaque tour, <b>un seul mana</b>.')),
      play(1, 'ugo', L('Questa creatura costa <b>1 mana</b> del suo colore.', 'This creature costs <b>1 mana</b> of its colour.', 'Cette créature coûte <b>1 mana</b> de sa couleur.')),
      end(1, function () { return [field(id.ugo)]; }, L('Appena scesa <b>non può attaccare</b>, ma può già parare. Passa il turno.', 'A new creature <b>cannot attack</b> yet, but can block. End your turn.', 'Une créature qui arrive <b>ne peut pas attaquer</b>, mais peut bloquer. Finis ton tour.')),
      play(3, 'n', L('Metti un altro mana.', 'Place another mana.', 'Pose un autre mana.')),
      play(3, 'mauro', L('Schiera una seconda creatura.', 'Field a second creature.', 'Pose une deuxième créature.')),
      { when: mineNow(3), done: function () { return past(3)() || (!!G() && me().attacked); }, light: function () { return [field(id.ugo)]; }, targets: function () { return [field(id.ugo), '#dk button[data-k="attack"]']; },
        text: L('Ora <b>attacca</b> con la prima.', 'Now <b>attack</b> with the first one.', 'Maintenant <b>attaque</b> avec la première.'), hint: L('Tocca Ugo, poi Attacca', 'Tap Ugo, then Attack', 'Touche Ugo, puis Attaquer') },
      end(3, function () { return [field(id.ugo)]; }, L('Chi attacca si gira e <b>non para</b> fino al tuo prossimo turno.', 'Attackers turn sideways and <b>cannot block</b> until your next turn.', 'Qui attaque pivote et <b>ne bloque pas</b> jusqu’à ton prochain tour.')),
      block(4, 'mauro', 'tony', L('L’avversario attacca: scegli <b>chi para</b>.', 'Your opponent attacks: choose <b>who blocks</b>.', 'L’adversaire attaque : choisis <b>qui bloque</b>.')),
      play(5, 'g2', L('Prima di tutto, il mana del turno.', 'First, this turn’s mana.', 'D’abord, le mana du tour.')),
      { when: mineNow(5), done: function () { return past(5)() || !inHand(id.ugo2); }, targets: function () { return G().confirm ? ['#dk button[data-k="yes"]'] : [hand(id.ugo2)]; }, light: function () { return [field(id.ugo)]; },
        text: L('Una copia sulla creatura la fa salire di <b>livello</b>: paghi il suo costo.', 'A copy on the creature raises its <b>level</b>: you pay its cost.', 'Une copie sur la créature la fait monter de <b>niveau</b> : tu paies son coût.'), hint: L('Trascinala sopra Ugo, poi tocca Evolvi', 'Drag it onto Ugo, then tap Evolve', 'Glisse-la sur Ugo, puis touche Évoluer') },
      end(5, function () { return ['#dk .dk-c.pile[data-p="0"]']; }, L('I mana avanzati servono nel turno avversario. Tieni da parte <b>2 mana</b> per una magia.', 'Spare mana works on your opponent’s turn. Keep <b>2 mana</b> for a spell.', 'Le mana restant sert pendant le tour adverse. Garde <b>2 mana</b> pour un sort.')),
      block(6, 'ugo', 'nico', L('Arriva un altro attacco: para con <b>Ugo</b>.', 'Another attack: block with <b>Ugo</b>.', 'Nouvelle attaque : bloque avec <b>Ugo</b>.')),
      { when: function () { var g = G(); return !!g && !!g.waitReact; }, done: function () { var g = G(); return !!g && (g.S.turn > 6 || !inHand(id.stone)); }, targets: function () { return [hand(id.stone)]; }, light: function () { return [field(id.ugo), field(id.nico)]; },
        text: L('Ora usa lo <b>Scudo</b> sulla creatura che para.', 'Now use the <b>Shield</b> on your blocker.', 'Utilise le <b>Bouclier</b> sur ta créature qui bloque.'), hint: L('Trascinalo sopra Ugo', 'Drag it onto Ugo', 'Glisse-le sur Ugo') },
      { ok: true, when: mineNow(7), text: L('Il danno passa al giocatore solo se <b>muoiono tutti</b> quelli che parano.', 'Damage reaches the player only if <b>all blockers die</b>.', 'Les dégâts n’atteignent le joueur que si <b>tous les bloqueurs meurent</b>.') },
      { ok: true, when: mineNow(7), light: function () { return [hand(id.ciro)]; }, text: L('Le creature forti costano di più: <b>3</b> vuol dire 2 del suo colore e 1 qualsiasi.', 'Strong creatures cost more: <b>3</b> means 2 of its colour and 1 of any.', 'Les créatures fortes coûtent plus : <b>3</b>, c’est 2 de sa couleur et 1 au choix.') },
      { last: true, when: mineNow(7), text: L('Sei pronto. Sacrificio, carta oro e unione delle magie le trovi nelle <b>regole</b>.', 'You are ready. Sacrifice, gold cards and merging spells are in the <b>rules</b>.', 'Tu es prêt. Le sacrifice, la carte or et la fusion des sorts sont dans les <b>règles</b>.') }
    ];
    number(steps, [0, 1, 2, 3, 3, 3, 4, 5, 6, 6, 7, 8, 8, 9, 10, 11]);
    return { steps: steps, start: function () { GAME.full(); DECK.tutorial(hooks); } };
  }

  // ---------- al primo ingresso ----------
  function offer() {
    var s = saved();
    if (s.seen || s.classic || s.deck) return;
    remember('seen');
    GAME.ask(t('askTitle'), t('askText'), t('askYes'), hub, t('askNo'));
  }

  window.BazarLearn = { rules: rules, hub: hub, offer: offer, running: function () { return !!run_; }, label: function () { return t('learn'); } };
  // il nome del pulsante segue la lingua
  function label() { $('learnbtn').querySelector('span').textContent = t('learn'); }
  window.BazarLearn.relabel = label;
  label();
})();
