// Partite online: stanza d'attesa per trovare un avversario e stanza di gioco a due.
// Passa tutto da Supabase Realtime (messaggi e presenza), senza tabelle nel database.
// La libreria si carica solo quando si sceglie di giocare online.
(function () {
  'use strict';
  var URL_ = 'https://xlncmgeglotckkeqwyhg.supabase.co';
  var KEY = 'sb_publishable_d-yMixopM-row39OKWWyKw_MX85caJ2'; // chiave pubblica, la stessa di shared/auth.js
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  var LOBBY = 'bazar:lobby:v1', ROOM = 'bazar:room:v1:';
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

  // ---------- ricerca di un avversario a caso ----------
  // chi e' arrivato dopo invita chi aspetta da piu' tempo, che crea la stanza
  function search(found, fail) {
    var id = randomCode(), since = Date.now(), peers = [], tried = {}, pending = null, done = false, pendingT = null, ch;
    function finish(code, isHost) { if (done) return; done = true; clearTimeout(pendingT); setTimeout(function () { ch.leave(); }, 300); found(code, isHost); }
    function older(p) { return p.since < since || (p.since === since && p.id < id); }
    function tryNext() {
      if (done || pending) return;
      var now = Date.now();
      var list = peers.filter(function (p) { return p.id !== id && older(p) && !(tried[p.id] > now); })
        .sort(function (a, b) { return a.since - b.since || (a.id < b.id ? -1 : 1); });
      if (!list.length) return;
      pending = list[0].id;
      ch.send({ t: 'inv', from: id, to: pending });
      pendingT = setTimeout(function () { tried[pending] = Date.now() + 8000; pending = null; tryNext(); }, 2500);
    }
    ch = open(LOBBY, id, since, {
      message: function (m) {
        if (done || !m || m.to !== id) return;
        if (m.t === 'inv' && !pending) {
          var code = randomCode();
          ch.send({ t: 'ok', from: id, to: m.from, code: code });
          finish(code, true);
        } else if (m.t === 'ok' && m.from === pending && /^[A-Z0-9]{8}$/.test(m.code)) finish(m.code, false);
      },
      peers: function (l) { peers = l; tryNext(); },
      status: function () {},
      fail: function () { if (!done) { done = true; fail(); } }
    });
    var again = setInterval(function () { if (done) clearInterval(again); else tryNext(); }, 1000);
    return { stop: function () { done = true; clearTimeout(pendingT); clearInterval(again); ch.leave(); } };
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

  // quanti hanno il gioco aperto in questo momento
  function count(cb) {
    var id = randomCode();
    open('bazar:here:v1', id, Date.now(), {
      message: function () {}, status: function () {}, fail: function () {},
      // chi guarda non si conta
      peers: function (l) { cb(l.filter(function (p) { return p.id !== id; }).length); }
    });
  }

  window.BazarOnline = { count: count, search: search, room: room, randomCode: randomCode };
})();
