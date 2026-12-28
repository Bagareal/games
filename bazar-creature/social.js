// Amici (stanze per le sfide), livello per account e classifica.
// Usa l'account del sito (shared/auth.js) e le funzioni di supabase/migrations/0005_bazar_rooms.sql.
// Se quelle funzioni non ci sono ancora, l'invito torna a essere il semplice link.
(function () {
  'use strict';
  var GAME = 'bazar-creature', ROOMS = 'bazar-creature-rooms', GUEST = 'bazar-creature-guest';
  var TX = {
    it: { title: 'Sfida un amico a duello', back: 'Indietro', roomName: 'Nome della stanza', create: 'Crea stanza', none: 'Nessuna stanza. Creane una qui sopra.', rooms: 'Le tue stanze', waiting: 'In attesa', accepted: 'Ha accettato', declined: 'Ha rifiutato', invited: 'Invitato: {name}', from: 'Ti ha invitato {name}', with: 'Con {name}', wa: 'WhatsApp', copy: 'Copia link', copied: 'Link copiato.', nick: 'Nickname', invite: 'Invita', sent: 'Invito inviato a {name}.', noUser: 'Non esiste un giocatore con questo nickname.', self: 'Sei tu.', limit: 'Hai raggiunto il limite, riprova più tardi.', gone: 'Questa stanza non c’è più.', badName: 'Scegli un nome da 2 a 24 caratteri, senza parolacce.', net: 'Non riesco a collegarmi. Riprova.', play: 'Gioca', accept: 'Accetta', decline: 'Rifiuta', del: 'Elimina', login: 'Accedi', loginHelp: 'Con un account puoi aggiungere amici e ricevere inviti.', challenge: '{name} ti sfida', inRoom: 'Stanza «{room}»', share: 'Ti sfido al Bazar delle Creature', isReady: '{name} ha accettato la sfida!', badge: 'Hai un invito!', ready: 'Duello pronto!', hint: 'Per giocare dovete premere Gioca tutti e due.', level: 'Livello {n}', wins: '{n} vittorie', win1: '1 vittoria', board: 'Classifica', boardNote: 'Contano le vittorie nelle partite Online.', empty: 'Ancora nessuna vittoria.', mine: 'Sei {n}º con {w}.', guest: 'Accedi per avere livello e classifica.', close: 'Chiudi', loading: 'Carico…', friends: 'Amici', online1: '{n} online', add: 'Aggiungi', noFriends: 'Nessun amico. Aggiungine uno con il suo nickname.', asks: 'vuole essere tuo amico', no: 'No', reqSent: 'Richiesta inviata a {name}.', reqWait: 'Richiesta inviata', nowFriends: 'Tu e {name} siete amici.', already: 'Siete già amici.', stOn: 'Online', stPlay: 'In partita', stOff: 'Offline', stInvited: 'Invito inviato, in attesa…', sentBtn: 'Inviato', needRoom: 'Crea una stanza per poter invitare.', pickOnline: 'Invita un amico online dalla lista.', newRoom: 'Nuova stanza', remove: 'Togli', sure: 'Sicuro?', cancel: 'Annulla', invitesYou: '{name} ti invita!' },
    en: { title: 'Challenge a friend', back: 'Back', roomName: 'Room name', create: 'Create room', none: 'No rooms yet. Create one above.', rooms: 'Your rooms', waiting: 'Waiting', accepted: 'Accepted', declined: 'Declined', invited: 'Invited: {name}', from: '{name} invited you', with: 'With {name}', wa: 'WhatsApp', copy: 'Copy link', copied: 'Link copied.', nick: 'Nickname', invite: 'Invite', sent: 'Invite sent to {name}.', noUser: 'There is no player with this nickname.', self: 'That is you.', limit: 'You reached the limit, try again later.', gone: 'This room is gone.', badName: 'Choose a name of 2 to 24 characters, no swear words.', net: 'Cannot connect. Try again.', play: 'Play', accept: 'Accept', decline: 'Decline', del: 'Delete', login: 'Sign in', loginHelp: 'With an account you can add friends and get invites.', challenge: '{name} challenges you', inRoom: 'Room “{room}”', share: 'I challenge you at the Bazaar of Creatures', isReady: '{name} accepted the challenge!', badge: 'You have an invite!', ready: 'Duel ready!', hint: 'To play you both have to press Play.', level: 'Level {n}', wins: '{n} wins', win1: '1 win', board: 'Leaderboard', boardNote: 'Wins in Online games count.', empty: 'No wins yet.', mine: 'You are #{n} with {w}.', guest: 'Sign in to get a level and a rank.', close: 'Close', loading: 'Loading…', friends: 'Friends', online1: '{n} online', add: 'Add', noFriends: 'No friends yet. Add one by nickname.', asks: 'wants to be your friend', no: 'No', reqSent: 'Request sent to {name}.', reqWait: 'Request sent', nowFriends: 'You and {name} are friends.', already: 'You are already friends.', stOn: 'Online', stPlay: 'In a game', stOff: 'Offline', stInvited: 'Invited, waiting…', sentBtn: 'Sent', needRoom: 'Create a room to invite.', pickOnline: 'Invite an online friend from the list.', newRoom: 'New room', remove: 'Remove', sure: 'Sure?', cancel: 'Cancel', invitesYou: '{name} invites you!' },
    fr: { title: 'Défie un ami en duel', back: 'Retour', roomName: 'Nom de la salle', create: 'Créer la salle', none: 'Aucune salle. Crées-en une ci-dessus.', rooms: 'Tes salles', waiting: 'En attente', accepted: 'A accepté', declined: 'A refusé', invited: 'Invité : {name}', from: '{name} t’a invité', with: 'Avec {name}', wa: 'WhatsApp', copy: 'Copier le lien', copied: 'Lien copié.', nick: 'Pseudo', invite: 'Inviter', sent: 'Invitation envoyée à {name}.', noUser: 'Aucun joueur avec ce pseudo.', self: 'C’est toi.', limit: 'Limite atteinte, réessaie plus tard.', gone: 'Cette salle n’existe plus.', badName: 'Choisis un nom de 2 à 24 caractères, sans gros mots.', net: 'Connexion impossible. Réessaie.', play: 'Jouer', accept: 'Accepter', decline: 'Refuser', del: 'Supprimer', login: 'Se connecter', loginHelp: 'Avec un compte tu peux ajouter des amis et recevoir des invitations.', challenge: '{name} te défie', inRoom: 'Salle « {room} »', share: 'Je te défie au Bazar des Créatures', isReady: '{name} a accepté le défi !', badge: 'Tu as une invitation !', ready: 'Duel prêt !', hint: 'Pour jouer, vous devez appuyer tous les deux sur Jouer.', level: 'Niveau {n}', wins: '{n} victoires', win1: '1 victoire', board: 'Classement', boardNote: 'Les victoires en ligne comptent.', empty: 'Aucune victoire pour le moment.', mine: 'Tu es {n}e avec {w}.', guest: 'Connecte-toi pour avoir un niveau et un classement.', close: 'Fermer', loading: 'Chargement…', friends: 'Amis', online1: '{n} en ligne', add: 'Ajouter', noFriends: 'Aucun ami. Ajoutes-en un avec son pseudo.', asks: 'veut être ton ami', no: 'Non', reqSent: 'Demande envoyée à {name}.', reqWait: 'Demande envoyée', nowFriends: 'Toi et {name} êtes amis.', already: 'Vous êtes déjà amis.', stOn: 'En ligne', stPlay: 'En partie', stOff: 'Hors ligne', stInvited: 'Invitation envoyée, en attente…', sentBtn: 'Envoyé', needRoom: 'Crée une salle pour inviter.', pickOnline: 'Invite un ami en ligne depuis la liste.', newRoom: 'Nouvelle salle', remove: 'Retirer', sure: 'Sûr ?', cancel: 'Annuler', invitesYou: '{name} t’invite !' }
  };
  var H = null, open = false, list = [], wins = 0, seen = {}, asked = null, seq = 0;
  // amici: null finche' non si sa, false se il database non li ha ancora
  var fr = null, frSeq = 0, popped = {}, armed = '';
  var $ = function (id) { return document.getElementById(id); };
  function T(k, v) { return TX[H.lang()][k].replace(/\{(\w+)\}/g, function (m, n) { return v && n in v ? v[n] : m; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function auth() { return window.FFR && window.FFR.auth; }
  function logged() { return !!(auth() && !auth().isGuest()); }
  function guestName() {
    var n = null; try { n = localStorage.getItem(GUEST); } catch (e) {}
    if (!/^Player_[0-9]{4}$/.test(n || '')) { n = 'Player_' + (1000 + Math.floor(Math.random() * 9000)); try { localStorage.setItem(GUEST, n); } catch (e) {} }
    return n;
  }
  function myName() { return (logged() && auth().getNickname()) || guestName(); }
  function stored() { try { var l = JSON.parse(localStorage.getItem(ROOMS) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function store(l) { try { localStorage.setItem(ROOMS, JSON.stringify(l.slice(-20))); } catch (e) {} }
  function forget(code) { store(stored().filter(function (r) { return r.code !== code; })); list = list.filter(function (r) { return r.code !== code; }); }
  function link(code) { return location.origin + location.pathname + '?room=' + code; }

  // chiamata a una funzione del database; senza la migrazione l'errore e' 'missing'
  function rpc(fn, args) {
    if (!auth() || !auth().getClient) return Promise.reject(new Error('net'));
    return auth().getClient().then(function (c) { return c.rpc(fn, args); }).then(function (r) {
      if (!r.error) return r.data;
      var e = r.error;
      throw new Error(e.code === 'PGRST202' || e.code === '42883' ? 'missing' : e.message || 'net');
    });
  }

  // ---------- stanze ----------
  function load() {
    var local = stored(), codes = local.map(function (r) { return r.code; }), me = ++seq;
    return Promise.all([rpc('bazar_rooms_info', { p_codes: codes }), logged() ? rpc('bazar_my_rooms') : []]).then(function (a) {
      if (me !== seq) return;
      var all = {};
      (a[0] || []).forEach(function (r) {
        var l = local.filter(function (x) { return x.code === r.code; })[0];
        r.mine = l.role === 'host'; r.host_key = l.key; all[r.code] = r;
      });
      (a[1] || []).forEach(function (r) { all[r.code] = r; });
      // le stanze scadute o cancellate spariscono anche dal dispositivo
      store(stored().filter(function (r) { return all[r.code] || codes.indexOf(r.code) < 0; }));
      list = Object.keys(all).map(function (k) { return all[k]; }).filter(function (r) { return r.mine || r.status !== 'declined'; });
      list.forEach(function (r) {
        if (r.mine && r.status === 'accepted' && seen[r.code] === 'waiting') {
          if (r.invited_name && H.canAsk()) readyWindow(r);
          else H.toast(T('isReady', { name: r.guest_name }), 3200);
        }
        seen[r.code] = r.status;
      });
      if (open) renderList();
      H.changed();
    });
  }
  function readyWindow(r) {
    H.overlay(function () {
      return { title: T('isReady', { name: esc(r.guest_name) }), text: T('inRoom', { room: esc(r.name) }), buttons: [
        [T('play'), function () { H.overlay(null); if (open) close(); H.duel(r.code, true, r.guest_name); }],
        [T('close'), function () { H.overlay(null); }]] };
    });
  }

  // ---------- amici ----------
  function friendsOn() { return logged() && !!fr; }
  // il giro serve anche da segno di vita: e' cosi' che gli amici mi vedono online
  function loadFriends() {
    if (!logged() || fr === false) return Promise.resolve();
    var me = ++frSeq;
    return rpc('bazar_friends_state', { p_busy: !H.free() }).then(function (d) {
      if (me !== frSeq || !logged()) return;
      var first = !fr;
      fr = d;
      if (open) { if (first) { build(); renderList(); } else renderFriends(); }
      inviteWindow();
    }).catch(function (e) { if (e.message === 'missing') fr = false; });
  }
  // un invito appena arrivato si mostra subito, se non si sta facendo altro
  function inviteWindow() {
    var inv = (fr.invites || []).filter(function (i) { return !popped[i.code]; })[0];
    if (!inv || !H.canAsk()) return;
    popped[inv.code] = true;
    var mode = H.modes().filter(function (m) { return m.key === inv.mode; })[0];
    var room = { code: inv.code };
    H.overlay(function () {
      return { title: T('invitesYou', { name: esc(inv.host) }), text: T('inRoom', { room: esc(inv.name) }) + (mode ? ' · ' + mode.name : ''), buttons: [
        [T('accept'), function () {
          H.overlay(null);
          respond(room, true).then(function (ok) { if (ok) { if (open) close(); H.duel(inv.code, false, inv.host); } });
        }],
        [T('decline'), function () { H.overlay(null); respond(room, false); }]] };
    });
  }
  // la propria stanza in cui si possono ancora invitare amici
  function myRoom() { return list.filter(function (r) { return r.mine && r.status === 'waiting' && r.host_key; })[0]; }
  function friendRow(nick, sub, cls, buttons) {
    return '<div class="fr ' + cls + '" data-nick="' + esc(nick) + '"><i></i><p><b>' + esc(nick) + '</b><small>' + sub + '</small></p>' + buttons + '</div>';
  }
  function renderFriends() {
    var box = $('friendList'); if (!box || !fr) return;
    var order = { on: 0, play: 1, off: 2 }, room = myRoom();
    var friends = fr.friends.slice().sort(function (a, b) { return order[a.state] - order[b.state] || a.nick.localeCompare(b.nick); });
    var online = friends.filter(function (f) { return f.state !== 'off'; }).length;
    $('friendTitle').textContent = T('friends') + ' · ' + T('online1', { n: online });
    var h = fr.requests.map(function (n) {
      return friendRow(n, T('asks'), 'req', '<button data-f="accept" class="pri">' + T('accept') + '</button><button data-f="drop">' + T('no') + '</button>');
    }).join('');
    h += friends.map(function (f) {
      var invited = !!room && !!room.invited_name && room.invited_name.toLowerCase() === f.nick.toLowerCase();
      var sub = invited ? T('stInvited') : T(f.state === 'on' ? 'stOn' : f.state === 'play' ? 'stPlay' : 'stOff') + ' · ' + T('level', { n: levelOf(f.wins) });
      var off = !room || invited || f.state !== 'on';
      return friendRow(f.nick, sub, f.state, '<button data-f="friend" class="pri"' + (off ? ' disabled' : '') + '>' + T(invited ? 'sentBtn' : 'invite') + '</button>' +
        '<button data-f="unfriend" class="x" aria-label="' + T('remove') + '">' + (armed === f.nick ? T('sure') : '✕') + '</button>');
    }).join('');
    h += fr.sent.map(function (n) {
      return friendRow(n, T('reqWait'), 'off', '<button data-f="drop">' + T('cancel') + '</button>');
    }).join('');
    box.innerHTML = h || '<p>' + T('noFriends') + '</p>';
  }
  function friendCall(fn, args) { return rpc(fn, args).then(loadFriends).catch(fail); }
  function addFriend() {
    var input = $('friendNick'), nick = input.value.trim(); if (!nick) return;
    rpc('bazar_add_friend', { p_nick: nick }).then(function (res) {
      H.toast(T({ sent: 'reqSent', friends: 'nowFriends', already: 'already', no_user: 'noUser', self: 'self', limit: 'limit' }[res] || 'net', { name: nick }), 2600);
      if (res === 'sent' || res === 'friends') input.value = '';
      return loadFriends();
    }).catch(fail);
  }
  function inviteToRoom(nick) {
    var r = myRoom(); if (!r) return;
    rpc('bazar_invite_friend', { p_code: r.code, p_key: r.host_key, p_nick: nick, p_mode: H.roomMode(r.code) }).then(function (res) {
      H.toast(T({ ok: 'sent', no_user: 'noUser', self: 'self', limit: 'limit', gone: 'gone' }[res] || 'net', { name: nick }), 2600);
      return load();
    }).then(renderFriends).catch(fail);
  }
  // inviti ricevuti e non ancora accettati o rifiutati
  function pending() { return list.filter(function (r) { return !r.mine && r.status === 'waiting'; }).length; }
  function summary() {
    var invites = pending();
    var ready = list.filter(function (r) { return r.status === 'accepted'; }).length;
    return ready ? T('ready') : invites === 1 ? T('badge') : '';
  }
  function fail(e) {
    H.toast(T(/bad_name/.test(e.message) ? 'badName' : /limit/.test(e.message) ? 'limit' : 'net'), 2600);
  }
  function share(r, how) {
    var url = link(r.code);
    if (how === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(T('share') + ' ' + url), '_blank', 'noopener');
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { H.toast(T('copied')); });
    else H.toast(url, 8000);
  }
  var newMode = 'classic';
  function modeButtons() {
    return H.modes().map(function (m) {
      return '<button data-f="mode" data-mode="' + m.key + '" aria-pressed="' + (m.key === newMode) + '" class="mode"><img src="' + m.pic + '" alt="">' + m.name + '</button>';
    }).join('');
  }
  function create() {
    var name = $('roomName').value.trim(), code = window.BazarOnline.randomCode();
    if (name.length < 2) { H.toast(T('badName'), 2600); return; }
    rpc('bazar_create_room', { p_code: code, p_name: name, p_guest: guestName() }).then(function (key) {
      store(stored().concat({ code: code, key: key, role: 'host' }));
      H.setRoomMode(code, newMode);
      $('roomName').value = '';
      return load();
    }).catch(fail);
  }
  function invite(r, input) {
    var nick = input.value.trim(); if (!nick) return;
    rpc('bazar_invite', { p_code: r.code, p_key: r.host_key, p_nick: nick }).then(function (res) {
      H.toast(T({ ok: 'sent', no_user: 'noUser', self: 'self', limit: 'limit', gone: 'gone' }[res] || 'net', { name: nick }), 2600);
      return load();
    }).catch(fail);
  }
  function respond(r, yes) {
    return rpc('bazar_respond', { p_code: r.code, p_accept: yes, p_guest: guestName() }).then(function (ok) {
      if (!ok) H.toast(T('gone'), 2600);
      else if (yes) { if (!stored().some(function (x) { return x.code === r.code; })) store(stored().concat({ code: r.code, role: 'guest' })); }
      else forget(r.code);
      return load().then(function () { return ok; });
    }).catch(fail);
  }
  function remove(r) {
    var p = r.mine ? rpc('bazar_delete_room', { p_code: r.code, p_key: r.host_key }) : Promise.resolve();
    p.then(function () { forget(r.code); renderList(); H.changed(); }).catch(fail);
  }
  // la partita e' cominciata: la stanza ha finito il suo lavoro
  function used(code) {
    var r = list.filter(function (x) { return x.code === code; })[0];
    if (r) remove(r);
  }

  // ---------- pagina ----------
  function build() {
    var two = friendsOn();
    var form = '<div id="createForm"><div class="line"><input id="roomName" maxlength="24" autocomplete="off" placeholder="' + T('roomName') + '">' + (two ? '' : '<button class="pri" data-f="create">' + T('create') + '</button>') + '</div>' +
      '<div class="line">' + modeButtons() + '</div>' +
      (two ? '<div class="line"><button class="go" data-f="create">' + T('create') + '</button></div><p class="hint">' + T('needRoom') + '</p>' : '') + '</div>';
    var rooms = '<div id="roomList"><p>' + T('loading') + '</p></div>';
    $('friends').innerHTML = '<div class="page' + (two ? ' two' : '') + '"><div class="head"><button data-f="back">' + T('back') + '</button><h2>' + T('title') + '</h2></div>' +
      (two ? '<div class="cols"><div class="col"><h3 id="friendTitle">' + T('friends') + '</h3><div class="line"><input id="friendNick" maxlength="20" autocomplete="off" autocapitalize="off" placeholder="' + T('nick') + '"><button data-f="add">' + T('add') + '</button></div><div id="friendList"></div></div>' +
        '<div class="col">' + form + rooms + '</div></div>'
        : form + (logged() ? '' : '<div class="line"><span>' + T('loginHelp') + '</span><button data-f="login">' + T('login') + '</button></div>') + rooms) +
      '</div>';
    $('friends').classList.add('show');
    if (two) renderFriends();
  }
  function renderList() {
    var box = $('roomList'); if (!box) return;
    // non si ridisegna mentre si sta scrivendo un nickname
    if (box.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    var two = friendsOn();
    // con gli amici: finche' c'e' una stanza in attesa si vede quella, non il modulo per crearne un'altra
    if (two) $('createForm').hidden = !!myRoom();
    box.innerHTML = !list.length ? (two ? '' : '<p>' + T('none') + '</p>') : '<h3>' + T('rooms') + '</h3>' + list.map(function (r) {
      var other = r.mine ? r.guest_name || r.invited_name : r.host_name, acc = r.status === 'accepted';
      var who = r.mine ? (r.guest_name ? T('with', { name: esc(r.guest_name) }) : other ? T('invited', { name: esc(other) }) : '') : T(acc ? 'with' : 'from', { name: esc(r.host_name) });
      var b = function (a, label, cls) { return '<button data-f="' + a + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + label + '</button>'; };
      var btns = '';
      if (acc) btns += b('play', T('play'), 'go');
      else if (r.mine && r.status === 'waiting') btns += b('wa', T('wa'), 'pri') + b('copy', T('copy'));
      else if (!r.mine) btns += b('yes', T('accept'), 'pri') + b('no', T('decline'));
      if (r.mine || acc) btns += b('del', T('del'));
      var mode = r.mine ? H.modes().filter(function (m) { return m.key === H.roomMode(r.code); })[0] : null;
      return '<section data-code="' + r.code + '"><div class="top"><b>' + esc(r.name) + (mode ? ' · ' + mode.name : '') + '</b><span class="st-' + r.status + '">' + T(r.status) + '</span></div>' +
        (who ? '<small>' + who + '</small>' : '') + (two && r.mine && r.status === 'waiting' && !r.invited_name ? '<small>' + T('pickOnline') + '</small>' : '') + (!two && r.mine && r.status === 'waiting' && !r.invited_name ? '<div class="line"><input maxlength="20" autocomplete="off" autocapitalize="off" placeholder="' + T('nick') + '">' + b('invite', T('invite')) + '</div>' : '') +
        (acc ? '<small>' + T('hint') + '</small>' : '') + '<div class="line">' + btns + '</div></section>';
    }).join('');
    if (two) renderFriends();
  }
  function onClick(e) {
    var btn = e.target.closest('button[data-f]'); if (!btn) return;
    var a = btn.getAttribute('data-f');
    if (a === 'back') { close(); return; }
    if (a === 'create') { create(); return; }
    if (a === 'mode') {
      newMode = btn.getAttribute('data-mode');
      [].forEach.call($('friends').querySelectorAll('button.mode'), function (x) { x.setAttribute('aria-pressed', x === btn); });
      return;
    }
    if (a === 'login') { auth().openAccountPanel(); return; }
    if (a === 'add') { addFriend(); return; }
    var row = btn.closest('.fr');
    if (row) {
      var nick = row.getAttribute('data-nick');
      if (a === 'accept') friendCall('bazar_accept_friend', { p_nick: nick });
      else if (a === 'drop') friendCall('bazar_remove_friend', { p_nick: nick });
      else if (a === 'friend') inviteToRoom(nick);
      else if (a === 'unfriend') {
        // si toglie solo al secondo tocco
        if (armed === nick) { armed = ''; friendCall('bazar_remove_friend', { p_nick: nick }); }
        else { armed = nick; renderFriends(); setTimeout(function () { if (armed === nick) { armed = ''; renderFriends(); } }, 3000); }
      }
      return;
    }
    var sec = btn.closest('section'), r = sec && list.filter(function (x) { return x.code === sec.getAttribute('data-code'); })[0];
    if (!r) return;
    if (a === 'wa' || a === 'copy') share(r, a);
    else if (a === 'invite') invite(r, sec.querySelector('input'));
    else if (a === 'yes') respond(r, true);
    else if (a === 'no') respond(r, false);
    else if (a === 'del') remove(r);
    else if (a === 'play') { close(); H.duel(r.code, !!r.mine, (r.mine ? r.guest_name : r.host_name) || ''); }
  }
  function show() {
    open = true; build();
    loadFriends();
    load().catch(function (e) {
      if (!open) return;
      // database non ancora aggiornato: resta l'invito con il solo link
      if (e.message === 'missing') { close(); H.linkOnly(); return; }
      $('roomList').innerHTML = '<p>' + T('net') + '</p>';
    });
  }
  function close() { open = false; $('friends').classList.remove('show'); $('friends').innerHTML = ''; H.changed(); }

  // chi apre il link di un amico
  function fromLink(code) {
    rpc('bazar_rooms_info', { p_codes: [code] }).then(function (d) {
      var r = d && d[0];
      if (!r) { H.joinLink(code); return; }
      // la propria stanza, o una gia' accettata da questo dispositivo
      if (stored().some(function (x) { return x.code === code; })) { show(); return; }
      if (r.status !== 'waiting') { H.toast(T('gone'), 2600); return; }
      asked = r;
      H.overlay(function () {
        return { title: T('challenge', { name: esc(asked.host_name) }), text: T('inRoom', { room: esc(asked.name) }), buttons: [
          [T('accept'), function () { H.overlay(null); open = true; build(); respond(asked, true); }],
          [T('decline'), function () { H.overlay(null); respond(asked, false); }]] };
      });
    }).catch(function () { H.joinLink(code); });
  }

  // ---------- livello e classifica ----------
  // livello 2 con 3 vittorie, poi ne servono ogni volta una in piu'
  function levelOf(w) { var l = 1, need = 3, sum = 3; while (w >= sum) { l++; need++; sum += need; } return l; }
  function winsText(n) { return n === 1 ? T('win1') : T('wins', { n: n }); }
  // le vittorie stanno solo sul server: una copia sul dispositivo passerebbe da un account all'altro
  function loadWins() {
    if (!logged()) { wins = 0; return Promise.resolve(0); }
    return auth().getClient().then(function (c) {
      return c.from('game_progress').select('score').eq('user_id', auth().getUser().id).eq('game', GAME).maybeSingle();
    }).then(function (r) {
      if (r.error) throw new Error('net');
      wins = (r.data && +r.data.score) || 0;
      return wins;
    });
  }
  function recordWin() {
    if (!logged()) return;
    // se la lettura non riesce non si scrive: si cancellerebbero le vittorie vecchie
    loadWins().then(function () { wins++; return auth().saveScore(GAME, wins); }).then(function () { H.changed(); }).catch(function () {});
  }
  function account() {
    return logged() ? esc(myName()) + ' · ' + T('level', { n: levelOf(wins) }) + ' · ' + winsText(wins) : T('guest');
  }
  function leaderboard() {
    var state = { rows: null, rank: null };
    function view() {
      var body = !state.rows ? T('loading') : !state.rows.length ? T('empty') : '<ol class="lb">' + state.rows.map(function (r) {
        return '<li' + (r.nickname === auth().getNickname() ? ' class="mine"' : '') + '><span>' + esc(r.nickname) + '</span><small>' + T('level', { n: levelOf(r.score) }) + '</small><b>' + (+r.score) + '</b></li>';
      }).join('') + '</ol>';
      var mine = state.rank ? '<br>' + T('mine', { n: state.rank.rank, w: winsText(state.rank.score) }) : '';
      var buttons = [[T('close'), function () { H.overlay(null); }]];
      if (!logged()) buttons.push([T('login'), function () { H.overlay(null); auth().openAccountPanel(); }]);
      return { title: T('board'), text: '<small>' + T('boardNote') + '</small>' + body + mine, buttons: buttons };
    }
    if (!auth()) return;
    H.overlay(view);
    Promise.all([auth().getLeaderboard(GAME, 10), auth().getMyRank(GAME)]).then(function (a) {
      state.rows = a[0]; state.rank = a[1]; H.redraw(view);
    });
  }

  function init(host) {
    H = host;
    $('friends').addEventListener('click', onClick);
    var a = auth();
    if (a) {
      a.ready.then(function () { loadWins().then(H.changed).catch(function () {}); load().catch(function () {}); loadFriends(); });
      a.onChange(function () { loadWins().then(H.changed).catch(function () {}); if (!logged()) fr = null; if (open) build(); load().catch(function () {}); loadFriends(); });
    }
    // le risposte degli amici arrivano controllando ogni tanto
    var n = 0;
    setInterval(function () {
      n++;
      if (document.hidden) return;
      // il segno di vita va mandato anche durante la partita: ogni 10 secondi, 5 sulla pagina amici
      if (open || n % 2 === 0) loadFriends();
      if (!H.idle()) return;
      if (!open && n % 3) return;
      if (open || stored().length || logged()) load().catch(function () {});
    }, 5000);
  }

  window.BazarSocial = {
    init: init, show: show, close: close, fromLink: fromLink, used: used, summary: summary, pending: pending, account: account,
    recordWin: recordWin, leaderboard: leaderboard, name: myName,
    level: function () { return logged() ? levelOf(wins) : 0; },
    text: function (k) { return T(k); }
  };
})();
