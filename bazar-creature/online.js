// Partite online: stanza d'attesa per trovare un avversario e stanza di gioco a due.
// Passa tutto da Supabase Realtime (messaggi e presenza), senza tabelle nel database.
// La libreria si carica solo quando si sceglie di giocare online.
(function () {
  'use strict';
  var URL_ = 'https://xlncmgeglotckkeqwyhg.supabase.co';
  var KEY = 'sb_publishable_d-yMixopM-row39OKWWyKw_MX85caJ2'; // chiave pubblica, la stessa di shared/auth.js
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  var ASK_WAIT = 17000, LOBBY = 'bazar:lobby:v2', ROOM = 'bazar:room:v1:';
  var client = null, loading = null, closing = {};

  function load() {
    if (!loading) loading = new Promise(function (ok, ko) {
      if (window.supabase && window.supabase.createClient) return ok();
      var s = document.createElement('script');
      s.src = LIB; s.onload = ok; s.onerror = ko;
      document.head.appendChild(s);
    }).then(function () {
    }).catch(function (e) { loading = null; throw e; });
    return loading;
  }

  // un canale: messaggi, elenco dei presenti, stato della connessione
  function supabaseChannel(name, id, since, on) {
    var ch = null, ok = false, closed = false;
    load().then(function () { return closing[name]; }).then(function () {
      if (closed) return;
      // un solo collegamento, senza sessione: non tocca l'account di chi ha fatto l'accesso
      client = client || window.supabase.createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'bazar-online' } });
      ch = client.channel(name, { config: { broadcast: { self: false }, presence: { key: id } } });
      ch.on('broadcast', { event: 'm' }, function (p) { if (!closed) on.message(p.payload); })
        .on('presence', { event: 'sync' }, function () {
          if (closed) return;
          var st = ch.presenceState();
          on.peers(Object.keys(st).map(function (k) { return { id: k, since: +(st[k][0] && st[k][0].since) || 0 }; }));
        })
        .subscribe(function (status) {
          if (closed) return;
          ok = status === 'SUBSCRIBED';
          if (ok) ch.track({ since: since });
          on.status(ok);
        });
    }).catch(function () { if (!closed) on.fail(); });
    return {
      send: function (msg) { if (ok && !closed) ch.send({ type: 'broadcast', event: 'm', payload: msg }); },
      leave: function () { if (closed) return; closed = true; if (ch) closing[name] = client.removeChannel(ch); }
    };
  }
  function open(name, id, since, on) { return (window.BazarTransport || supabaseChannel)(name, id, since, on); }

  function randomCode() {
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', a = new Uint8Array(8), s = '';
    crypto.getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += abc[a[i] % abc.length];
    return s;
  }

  // ---------- sala comune ----------
  // tutti quelli che hanno il gioco aperto stanno qui: serve a contarli e a trovare un avversario.
  // Chi cerca chiede a uno alla volta; chi e' libero decide se accettare, chi sta giocando risponde di no.
  var me = randomCode(), arrived = Date.now(), hall = null, peers = [], seek = null, asked = null, host = {};
  function here(id) { return peers.some(function (p) { return p.id === id; }); }
  function send(t, to, more) {
    var m = { t: t, from: me, to: to }, k;
    for (k in more) m[k] = more[k];
    if (hall) hall.send(m);
  }
  function enter(h) {
    if (h) host = h;
    if (hall) return;
    hall = open(LOBBY, me, arrived, {
      message: message,
      peers: function (l) {
        peers = l;
        // chi guarda non si conta
        if (host.count) host.count(l.filter(function (p) { return p.id !== me; }).length);
        if (asked && !here(asked.from)) withdraw();
        if (seek) seek.next();
      },
      status: function () {},
      fail: function () { hall = null; if (seek) seek.fail(); }
    });
  }
  // l'invito che avevo sullo schermo non vale piu'
  function withdraw() { if (!asked) return; asked = null; if (host.cancel) host.cancel(); }
  function accept(from) {
    var code = randomCode();
    send('ok', from, { code: code });
    return code;
  }
  function message(m) {
    if (!m || m.to !== me || typeof m.from !== 'string') return;
    if (m.t === 'inv') invited(m);
    else if (m.t === 'cancel') { if (asked && asked.from === m.from) withdraw(); }
    else if (seek && seek.pending === m.from) {
      if (m.t === 'ok' && /^[A-Z0-9]{8}$/.test(m.code)) seek.finish(m.code, false);
      else if (m.t === 'no') seek.refused(m.from, m.busy);
    }
  }
  function invited(m) {
    // tutti e due cercano la stessa sfida: si parte senza chiedere. Se ci si e' chiesti a vicenda, risponde uno solo
    if (seek && seek.mode === m.mode) {
      if (seek.pending === m.from && me < m.from) return;
      var s = seek;
      if (s.pending && s.pending !== m.from) send('cancel', s.pending);
      withdraw();
      s.finish(accept(m.from), true);
      return;
    }
    if (asked || !host.ask) { send('no', m.from, { busy: true }); return; }
    var q = { from: m.from, mode: m.mode, name: m.name, lvl: m.lvl };
    q.yes = function () {
      if (asked !== q) return null;
      asked = null;
      if (seek) seek.stop();
      return accept(q.from);
    };
    q.no = function () { if (asked !== q) return; asked = null; send('no', q.from); };
    asked = q;
    if (!host.ask(q)) { asked = null; send('no', m.from, { busy: true }); }
  }

  // ---------- ricerca di un avversario ----------
  function search(info, found, fail) {
    var tried = {}, timer = null, again;
    var s = { mode: info.mode, pending: null };
    function end() { clearTimeout(timer); clearInterval(again); if (seek === s) seek = null; }
    s.stop = function () { if (s.pending) send('cancel', s.pending); s.pending = null; end(); };
    s.finish = function (code, isHost) { s.pending = null; end(); if (asked) asked.no(); found(code, isHost); };
    s.fail = function () { end(); fail(); };
    s.refused = function (id, busy) { tried[id] = busy ? Date.now() + 8000 : Infinity; s.pending = null; clearTimeout(timer); s.next(); };
    s.next = function () {
      if (seek !== s) return;
      if (s.pending) { if (!here(s.pending)) { s.pending = null; clearTimeout(timer); } else return; }
      var now = Date.now();
      var list = peers.filter(function (p) { return p.id !== me && !(tried[p.id] > now); })
        .sort(function (a, b) { return a.since - b.since || (a.id < b.id ? -1 : 1); });
      if (!list.length) return;
      var to = s.pending = list[0].id;
      send('inv', to, info);
      timer = setTimeout(function () { send('cancel', to); tried[to] = Date.now() + 60000; s.pending = null; s.next(); }, ASK_WAIT);
    };
    if (seek) seek.stop();
    seek = s;
    enter();
    again = setInterval(s.next, 1000);
    s.next();
    return s;
  }

  // ---------- stanza a due ----------
  // ogni dato ha una chiave: chi l'ha mandato e non riceve la risposta lo rimanda,
  // cosi' un messaggio perso o una breve caduta della rete non bloccano la partita
  function room(code, isHost, cb) {
    var id = randomCode(), role = isHost ? 'h' : 'g', peer = null, peers = [], up = false, closed = false;
    var mine = {}, theirs = {}, answered = {}, ch;
    function out(k) { ch.send({ t: 'd', role: role, from: id, to: peer, k: k, v: mine[k] }); }
    function present() { if (peer) cb.presence(up, peers.some(function (p) { return p.id === peer; })); }
    ch = open(ROOM + code, id, Date.now(), {
      message: function (m) {
        if (closed || !m || m.role === role || (m.to && m.to !== id)) return;
        if (peer && m.from !== peer) { if (isHost) ch.send({ t: 'full', role: role, from: id, to: m.from }); return; }
        if (m.t === 'full') { cb.full(); return; }
        if (m.t === 'bye') { if (peer) cb.bye(); return; }
        if (m.t !== 'd' || typeof m.k !== 'string') return;
        if (!peer) peer = m.from;
        if (m.k in theirs) {
          // ha rimandato: la nostra risposta si era persa
          if (m.k in mine && !(answered[m.k] > Date.now())) { answered[m.k] = Date.now() + 2000; out(m.k); }
          return;
        }
        theirs[m.k] = m.v;
        present();
        cb.data(m.k, m.v);
      },
      peers: function (l) { peers = l; present(); },
      status: function (ok) { up = ok; if (ok) Object.keys(mine).forEach(function (k) { if (!(k in theirs)) out(k); }); present(); },
      fail: function () { cb.fail(); }
    });
    var resend = setInterval(function () { Object.keys(mine).forEach(function (k) { if (!(k in theirs)) out(k); }); }, 3000);
    return {
      mine: mine, theirs: theirs,
      put: function (k, v) { mine[k] = v; out(k); },
      leave: function (bye) {
        if (closed) return;
        closed = true; clearInterval(resend);
        if (bye && peer) ch.send({ t: 'bye', role: role, from: id, to: peer });
        setTimeout(function () { ch.leave(); }, 300);
      }
    };
  }

  window.BazarOnline = { enter: enter, search: search, room: room, randomCode: randomCode };
})();
