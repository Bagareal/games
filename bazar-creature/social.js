// Amici (stanze per le sfide), livello per account e classifica.
// Usa l'account del sito (shared/auth.js) e le funzioni di supabase/migrations/0005_bazar_rooms.sql.
// Se quelle funzioni non ci sono ancora, l'invito torna a essere il semplice link.
(function () {
  'use strict';
  var GAME = 'bazar-creature', ROOMS = 'bazar-creature-rooms', GUEST = 'bazar-creature-guest';
  var TX = {
    it: { title: 'Sfida un amico a duello', back: 'Indietro', roomName: 'Nome della stanza', create: 'Crea stanza', none: 'Nessuna stanza. Creane una qui sopra.', rooms: 'Le tue stanze', waiting: 'In attesa', accepted: 'Ha accettato', declined: 'Ha rifiutato', invited: 'Invitato: {name}', from: 'Ti ha invitato {name}', with: 'Con {name}', wa: 'WhatsApp', copy: 'Copia link', copied: 'Link copiato.', nick: 'Nickname', invite: 'Invita', sent: 'Invito inviato a {name}.', noUser: 'Non esiste un giocatore con questo nickname.', self: 'Sei tu.', limit: 'Hai raggiunto il limite, riprova più tardi.', gone: 'Questa stanza non c’è più.', badName: 'Scegli un nome da 2 a 24 caratteri, senza parolacce.', net: 'Non riesco a collegarmi. Riprova.', play: 'Gioca', accept: 'Accetta', decline: 'Rifiuta', del: 'Elimina', login: 'Accedi', loginHelp: 'Con un account puoi invitare per nickname e ricevere inviti.', challenge: '{name} ti sfida', inRoom: 'Stanza «{room}»', share: 'Ti sfido al Bazar delle Creature', isReady: '{name} ha accettato la sfida!', badge: 'Hai un invito!', ready: 'Duello pronto!', hint: 'Per giocare dovete premere Gioca tutti e due.', level: 'Livello {n}', wins: '{n} vittorie', win1: '1 vittoria', board: 'Classifica', boardNote: 'Contano le vittorie nelle partite Online.', empty: 'Ancora nessuna vittoria.', mine: 'Sei {n}º con {w}.', guest: 'Accedi per avere livello e classifica.', close: 'Chiudi', loading: 'Carico…' },
    en: { title: 'Challenge a friend', back: 'Back', roomName: 'Room name', create: 'Create room', none: 'No rooms yet. Create one above.', rooms: 'Your rooms', waiting: 'Waiting', accepted: 'Accepted', declined: 'Declined', invited: 'Invited: {name}', from: '{name} invited you', with: 'With {name}', wa: 'WhatsApp', copy: 'Copy link', copied: 'Link copied.', nick: 'Nickname', invite: 'Invite', sent: 'Invite sent to {name}.', noUser: 'There is no player with this nickname.', self: 'That is you.', limit: 'You reached the limit, try again later.', gone: 'This room is gone.', badName: 'Choose a name of 2 to 24 characters, no swear words.', net: 'Cannot connect. Try again.', play: 'Play', accept: 'Accept', decline: 'Decline', del: 'Delete', login: 'Sign in', loginHelp: 'With an account you can invite by nickname and get invites.', challenge: '{name} challenges you', inRoom: 'Room “{room}”', share: 'I challenge you at the Creature Bazaar', isReady: '{name} accepted the challenge!', badge: 'You have an invite!', ready: 'Duel ready!', hint: 'To play you both have to press Play.', level: 'Level {n}', wins: '{n} wins', win1: '1 win', board: 'Leaderboard', boardNote: 'Wins in Online games count.', empty: 'No wins yet.', mine: 'You are #{n} with {w}.', guest: 'Sign in to get a level and a rank.', close: 'Close', loading: 'Loading…' },
    fr: { title: 'Défie un ami en duel', back: 'Retour', roomName: 'Nom de la salle', create: 'Créer la salle', none: 'Aucune salle. Crées-en une ci-dessus.', rooms: 'Tes salles', waiting: 'En attente', accepted: 'A accepté', declined: 'A refusé', invited: 'Invité : {name}', from: '{name} t’a invité', with: 'Avec {name}', wa: 'WhatsApp', copy: 'Copier le lien', copied: 'Lien copié.', nick: 'Pseudo', invite: 'Inviter', sent: 'Invitation envoyée à {name}.', noUser: 'Aucun joueur avec ce pseudo.', self: 'C’est toi.', limit: 'Limite atteinte, réessaie plus tard.', gone: 'Cette salle n’existe plus.', badName: 'Choisis un nom de 2 à 24 caractères, sans gros mots.', net: 'Connexion impossible. Réessaie.', play: 'Jouer', accept: 'Accepter', decline: 'Refuser', del: 'Supprimer', login: 'Se connecter', loginHelp: 'Avec un compte tu peux inviter par pseudo et recevoir des invitations.', challenge: '{name} te défie', inRoom: 'Salle « {room} »', share: 'Je te défie au Bazar des Créatures', isReady: '{name} a accepté le défi !', badge: 'Tu as une invitation !', ready: 'Duel prêt !', hint: 'Pour jouer, vous devez appuyer tous les deux sur Jouer.', level: 'Niveau {n}', wins: '{n} victoires', win1: '1 victoire', board: 'Classement', boardNote: 'Les victoires en ligne comptent.', empty: 'Aucune victoire pour le moment.', mine: 'Tu es {n}e avec {w}.', guest: 'Connecte-toi pour avoir un niveau et un classement.', close: 'Fermer', loading: 'Chargement…' }
  };
  var H = null, open = false, list = [], wins = 0, seen = {}, asked = null, seq = 0;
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
        if (r.mine && r.status === 'accepted' && seen[r.code] === 'waiting') H.toast(T('isReady', { name: r.guest_name }), 3200);
        seen[r.code] = r.status;
      });
      if (open) renderList();
      H.changed();
    });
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
      return load();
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
    $('friends').innerHTML = '<div class="page"><div class="head"><button data-f="back">' + T('back') + '</button><h2>' + T('title') + '</h2></div>' +
      '<div class="line"><input id="roomName" maxlength="24" autocomplete="off" placeholder="' + T('roomName') + '"><button class="pri" data-f="create">' + T('create') + '</button></div>' +
      '<div class="line">' + modeButtons() + '</div>' +
      (logged() ? '' : '<div class="line"><span>' + T('loginHelp') + '</span><button data-f="login">' + T('login') + '</button></div>') +
      '<div id="roomList"><p>' + T('loading') + '</p></div></div>';
    $('friends').classList.add('show');
  }
  function renderList() {
    var box = $('roomList'); if (!box) return;
    // non si ridisegna mentre si sta scrivendo un nickname
    if (box.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    box.innerHTML = !list.length ? '<p>' + T('none') + '</p>' : '<h3>' + T('rooms') + '</h3>' + list.map(function (r) {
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
        (who ? '<small>' + who + '</small>' : '') + (r.mine && r.status === 'waiting' && !r.invited_name ? '<div class="line"><input maxlength="20" autocomplete="off" autocapitalize="off" placeholder="' + T('nick') + '">' + b('invite', T('invite')) + '</div>' : '') +
        (acc ? '<small>' + T('hint') + '</small>' : '') + '<div class="line">' + btns + '</div></section>';
    }).join('');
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
      a.ready.then(function () { loadWins().then(H.changed).catch(function () {}); load().catch(function () {}); });
      a.onChange(function () { loadWins().then(H.changed).catch(function () {}); if (open) build(); load().catch(function () {}); });
    }
    // le risposte degli amici arrivano controllando ogni tanto
    var n = 0;
    setInterval(function () {
      n++;
      if (document.hidden || !H.idle()) return;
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
