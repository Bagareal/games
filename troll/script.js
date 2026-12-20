/* ============ TROLL — motore di gioco ============
 *
 * Un quadro = una schermata: si vede tutto il percorso, non c'è scorrimento.
 * Quello che non si vede sono le trappole, che stanno sempre nello stesso
 * posto e non lasciano nessun segno: si imparano morendo, e morire non costa
 * niente perché non ci sono né vite né tempo.
 *
 * I comandi devono essere perfetti (vedi COYOTE e BUFFER più sotto): il gioco
 * frega con le trappole, mai col salto che non parte.
 */

// ---------- Lingua condivisa con tutto il sito ----------
const LANGUAGES = {
  it: { label: 'Italiano', flag: 'flag-it' },
  en: { label: 'English', flag: 'flag-en' },
  fr: { label: 'Français', flag: 'flag-fr' },
};
const SITE_LANGUAGE_KEY = 'ffr-language';

const UI_STRINGS = {
  it: {
    levelWord: 'Livello',
    backToHome: 'Torna in Home',
    close: 'Chiudi',
    settingsTitle: 'Impostazioni',
    languageMenuLabel: 'Lingua',
    languageTitle: 'Lingua',
    languageSub: "Scegli la lingua dell'interfaccia",
    howMenuLabel: 'Come si gioca',
    howTitle: 'Come si gioca',
    howMove: 'Al computer: A e D per muoverti, Spazio per saltare. Tieni premuto lo spazio e salti più in alto.',
    howTouch: 'Col dito: la leva a sinistra del campo per muoverti, il tasto a destra per saltare. Tienilo premuto e salti più in alto.',
    howGoal: "Porta il quadrato dal punto A al punto B. Non ci sono vite e non c'è tempo: se muori, il quadro ricomincia.",
    howTraps: 'Il gioco bara. Ci sono trappole che non si vedono, ma stanno sempre nello stesso posto: ogni morte ti insegna dov\'erano.',
    leaderboardMenuLabel: 'Classifica',
    leaderboardTitle: 'Classifica',
    leaderboardSub: 'Vince chi è arrivato più avanti',
    leaderboardEmpty: 'Nessun punteggio ancora: gioca da loggato per essere il primo!',
    turnDevice: 'Gira il telefono',
    resetMenuLabel: 'Ricomincia da zero',
    resetTitle: 'Ricominciare da zero?',
    resetBody: 'Torni al primo quadro e i tentativi ripartono da zero, anche in classifica. Non si può tornare indietro.',
    resetYes: 'Sì, ricomincia da zero',
    resetNo: 'No, lascia stare',
    endTitle: 'Cento su cento',
    endBody: 'Hai finito tutti e cento i quadri. Il gioco non ti frega più: o forse sì, rigiocali.',
    replayLast: "Rigioca l'ultimo quadro",
    // scritte dipinte dentro al primo quadro, al posto del solito pannello
    hintMove: 'A e D per muoverti',
    hintMoveTouch: 'la leva per muoverti',
    hintJump: 'SPAZIO per saltare',
    hintJumpTouch: 'il tasto a destra per saltare',
    hintHold: 'tieni premuto: salti più in alto',
    hintAlmost: 'sei quasi arrivato',
  },
  en: {
    levelWord: 'Level',
    backToHome: 'Back to Home',
    close: 'Close',
    settingsTitle: 'Settings',
    languageMenuLabel: 'Language',
    languageTitle: 'Language',
    languageSub: 'Choose the interface language',
    howMenuLabel: 'How to play',
    howTitle: 'How to play',
    howMove: 'On a computer: A and D to move, Space to jump. Hold Space down to jump higher.',
    howTouch: 'With your finger: the stick on the left of the field moves you, the button on the right jumps. Hold it down to jump higher.',
    howGoal: 'Take the square from point A to point B. No lives and no clock: if you die, the screen starts over.',
    howTraps: 'The game cheats. Some traps are invisible, but they are always in the same spot: every death teaches you where they were.',
    leaderboardMenuLabel: 'Leaderboard',
    leaderboardTitle: 'Leaderboard',
    leaderboardSub: 'Whoever got the furthest wins',
    leaderboardEmpty: 'No scores yet: play while signed in to be the first!',
    turnDevice: 'Turn your phone',
    resetMenuLabel: 'Start over from scratch',
    resetTitle: 'Start over from scratch?',
    resetBody: 'You go back to the first screen and your attempts reset to zero, on the leaderboard too. There is no undo.',
    resetYes: 'Yes, start over',
    resetNo: 'No, leave it',
    endTitle: 'One hundred out of one hundred',
    endBody: 'You finished all one hundred screens. The game cannot cheat you anymore: or maybe it can, play them again.',
    replayLast: 'Replay the last screen',
    hintMove: 'A and D to move',
    hintMoveTouch: 'the stick moves you',
    hintJump: 'SPACE to jump',
    hintJumpTouch: 'the button on the right jumps',
    hintHold: 'hold it down: you jump higher',
    hintAlmost: 'you are almost there',
  },
  fr: {
    levelWord: 'Niveau',
    backToHome: "Retour à l'accueil",
    close: 'Fermer',
    settingsTitle: 'Paramètres',
    languageMenuLabel: 'Langue',
    languageTitle: 'Langue',
    languageSub: "Choisis la langue de l'interface",
    howMenuLabel: 'Comment jouer',
    howTitle: 'Comment jouer',
    howMove: "Sur ordinateur : A et D pour te déplacer, Espace pour sauter. Garde Espace enfoncé et tu sautes plus haut.",
    howTouch: "Au doigt : le manche à gauche du terrain te déplace, le bouton à droite fait sauter. Garde-le enfoncé et tu sautes plus haut.",
    howGoal: "Amène le carré du point A au point B. Pas de vies et pas de chrono : si tu meurs, le tableau recommence.",
    howTraps: "Le jeu triche. Certains pièges sont invisibles, mais ils sont toujours au même endroit : chaque mort t'apprend où ils étaient.",
    leaderboardMenuLabel: 'Classement',
    leaderboardTitle: 'Classement',
    leaderboardSub: 'Celui qui est allé le plus loin gagne',
    leaderboardEmpty: 'Aucun score pour le moment : joue en étant connecté pour être le premier !',
    turnDevice: 'Tourne ton téléphone',
    resetMenuLabel: 'Tout recommencer',
    resetTitle: 'Tout recommencer ?',
    resetBody: "Tu reviens au premier tableau et tes essais repartent de zéro, au classement aussi. On ne peut pas revenir en arrière.",
    resetYes: 'Oui, je recommence',
    resetNo: 'Non, laisse tomber',
    endTitle: 'Cent sur cent',
    endBody: "Tu as fini les cent tableaux. Le jeu ne peut plus te tromper : ou peut-être que si, rejoue-les.",
    replayLast: 'Rejouer le dernier tableau',
    hintMove: 'A et D pour te déplacer',
    hintMoveTouch: 'le manche te déplace',
    hintJump: 'ESPACE pour sauter',
    hintJumpTouch: 'le bouton à droite fait sauter',
    hintHold: 'garde enfoncé : tu sautes plus haut',
    hintAlmost: 'tu y es presque',
  },
};

// ---------- Diagnostica: si attiva solo aprendo la pagina con ?debug ----------
// Mostra in un angolo gli ultimi eventi (inizio quadro, morte, vittoria,
// riavvii e errori) per capire cosa succede su un dispositivo che non si può
// provare da qui. Senza ?debug non fa niente e non pesa.
const DEBUG = typeof location !== 'undefined' && /[?&]debug\b/.test(location.search);
const dbgLines = [];
let dbgBox = null;
function dbg(msg) {
  if (!DEBUG) return;
  dbgLines.push((performance.now() / 1000).toFixed(1) + ' ' + msg);
  if (dbgLines.length > 9) dbgLines.shift();
  if (!dbgBox) {
    dbgBox = document.createElement('pre');
    dbgBox.style.cssText = 'position:fixed;left:4px;bottom:4px;z-index:99999;margin:0;padding:4px 6px;' +
      'font:10px/1.3 monospace;color:#B6FF3D;background:rgba(0,0,0,0.7);pointer-events:none;max-width:96vw;white-space:pre-wrap';
    document.body.appendChild(dbgBox);
  }
  dbgBox.textContent = dbgLines.join('\n');
}
if (DEBUG) {
  window.addEventListener('error', e => dbg('ERRORE ' + e.message));
  window.addEventListener('unhandledrejection', e => dbg('ERRORE promessa ' + (e.reason && e.reason.message || e.reason)));
}

let language = 'it';
function t() { return UI_STRINGS[language] || UI_STRINGS.it; }
function applyTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t()[el.dataset.i18n];
    if (typeof val === 'string') el.textContent = val;
  });
}
function getSiteLanguage() {
  try {
    const v = localStorage.getItem(SITE_LANGUAGE_KEY);
    return v && LANGUAGES[v] ? v : null;
  } catch (e) { return null; }
}
function setSiteLanguage(code) {
  try { localStorage.setItem(SITE_LANGUAGE_KEY, code); } catch (e) { /* ignora */ }
}

// ---------- Misure del campo ----------
const COLS = 40, ROWS = 22, TILE = 16;
const VW = COLS * TILE, VH = ROWS * TILE;   // 640 x 352 unità virtuali
const PSIZE = 12;                            // il quadrato: più stretto di una mattonella

// ---------- Fisica ----------
// Numeri scelti in modo che un salto pieno alzi 2,4 mattonelle e ne copra 3,6
// in orizzontale: tutti i quadri sono disegnati dentro questi limiti.
const GRAVITY = 1500;
const RUN = 132;
const JUMP_V = 340;
const JUMP_CUT = 150;   // lasciando il tasto la salita si spezza qui
const MAX_FALL = 620;
const COYOTE = 0.09;    // si può saltare per un soffio dopo essere usciti dal bordo
const BUFFER = 0.11;    // salto premuto poco prima di atterrare: parte lo stesso
const STEP = 1 / 240;   // passo fisso: la fisica non cambia col fotogramma
const CRUMBLE_MS = 180; // quanto regge un pavimento che collassa
const SPIN_RATE = 9;    // giri al secondo del quadrato, in radianti
const DEATH_MS = 560;   // tanto quanto basta a vedere uscire la spina
const SPIKE_OUT_MS = 130;
const GOAL_SLIDE_MS = 420;  // quanto ci mette l'arrivo a scappare, a vista
const WIN_MS = 620;
const BELT = 80;            // quanto spinge un nastro, in unità al secondo
const TRAMP = 1.6;          // il trampolino lancia 1,6 volte un salto
const TIMED = 0.75;         // mezzo periodo di spine e piattaforme a tempo
const AMBUSH_X = 2.4 * TILE, AMBUSH_Y = 4.5 * TILE;  // quando scatta una spina a sorpresa
const AMBUSH_DELAY = 0.12;  // e quanto ci mette a uscire
const PORTAL_MARGIN = TILE / 2;  // quanto bisogna uscire dal portale perché il giro dei comandi conti
const PORTAL_DELAY = 0.2;        // e quanto ci mette poi a girare: intanto si continua dritti
const TURN_TIME = 0.25;          // dopo il giro il quadrato curva, non inverte di scatto

// ---------- I quadri ----------
// Sono in levels.js (cento quadri, dieci mondi da dieci). La legenda dei
// simboli sta in testa a quel file.

// Simboli nuovi (oltre a quelli del primo mondo, vedi levels.js):
//   w  trampolino            > <  nastro verso destra / sinistra
//   t T  spine a tempo, a turno      p P  piattaforme a tempo, a turno
//   a  fascia che rovescia la gravità
//   u  spina a sorpresa: esce quando ti avvicini
const SOLID = '#mc><w';
const LOOKS_SOLID = '#gc><w';

// ---------- Colori dei mondi ----------
// Ogni dieci quadri cambia il mondo e con lui i colori del fondo e dei muri.
// Il quadrato, il traguardo e le spine restano sempre uguali: sono quelli che
// bisogna riconoscere al volo.
const PALETTES = [
  { bg: '#080C16', grid: '56,242,230', tile: '#2C3A52', top: '#47597A', accent: '#FFB02E' },
  { bg: '#0B1410', grid: '120,255,170', tile: '#27443A', top: '#3F7A62', accent: '#FFB02E' },
  { bg: '#140C16', grid: '255,120,230', tile: '#47284E', top: '#7A4784', accent: '#7DF9FF' },
  { bg: '#16100A', grid: '255,190,90', tile: '#4E3926', top: '#85633F', accent: '#7DF9FF' },
  { bg: '#0A1218', grid: '90,190,255', tile: '#244A5E', top: '#3F7F9E', accent: '#FFD23F' },
  { bg: '#150B0B', grid: '255,110,110', tile: '#552A2A', top: '#8E4A4A', accent: '#7DF9FF' },
  { bg: '#0F1208', grid: '200,255,90', tile: '#3C4A22', top: '#6A8040', accent: '#FF9ED2' },
  { bg: '#0D0B18', grid: '150,130,255', tile: '#35305E', top: '#5B53A0', accent: '#FFD23F' },
  { bg: '#131313', grid: '230,230,230', tile: '#40403F', top: '#757573', accent: '#FF9ED2' },
  { bg: '#10040A', grid: '255,60,120', tile: '#4A1530', top: '#8A2A58', accent: '#B6FF3D' },
];

// ---------- Stato ----------
const els = {};
const state = {
  level: 1,
  maxLevel: 1,
  attempts: {},        // { "1": 4, "2": 11, ... }
  totalAttempts: 0,
  grid: null,          // copia del quadro, modificabile durante il tentativo
  spawn: { x: 0, y: 0 },
  goal: { col: 0, row: 0 },
  goalHome: { col: 0, row: 0 },
  fleeTo: null,
  fleeStep: 0,
  clock: 0,            // secondi di fisica del tentativo: guida spine e piattaforme a tempo
  gs: 1,               // 1 = si cade in basso, -1 = gravità rovesciata
  flipIn: false,
  ambush: {},          // { idx: istante in cui la spina a sorpresa è scattata }
  ambushList: [],
  dynTiles: [],
  palette: null,
  goalSlide: null,     // { fromX, fromY, at } — l'arrivo che scivola via a vista
  inverted: false,
  flips: [],           // istanti (state.clock) in cui scatta un giro dei comandi dopo un portale
  holdDir: 0,          // tasto già premuto al giro: non vale finché non lo si lascia
  turnT: 0,            // secondi che restano alla curva dopo un giro
  portals: [],         // { c0, c1, side } — le strisce specchio del quadro
  crumbling: [],       // { idx, at }
  player: { x: 0, y: 0, vx: 0, vy: 0, onGround: false, coyote: 0, buffer: 0 },
  spin: 0,             // giro del quadrato: solo nel salto con direzione
  killer: null,        // la spina che ti ha appena ucciso, da mostrare a morte
  trail: [],
  particles: [],
  phase: 'play',       // 'play' | 'dead' | 'won'
  phaseAt: 0,
  titleAt: 0,
  running: false,
  dirty: true,
};
const held = { left: false, right: false, jump: false };
const padPointers = new Map();
const isTouch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;

let ctx = null, statCtx = null, statCanvas = null, glowSprite = null;
let scale = 1;
let stickRadius = 42;

// ---------- Il palco: misure e rotazione ----------
// Su telefono e tablet tenuti in verticale il gioco viene costruito orizzontale
// e girato di 90 gradi: chi gira l'apparecchio in mano se lo ritrova dritto
// anche con il blocco rotazione acceso. Su computer non si gira mai, nemmeno
// con la finestra stretta: lì si restringe e basta.
function layout() {
  const w = Math.round(window.innerWidth);
  const h = Math.round(window.innerHeight);
  const rotate = isTouch && h > w;
  state.rotated = rotate;
  const sw = rotate ? h : w;
  const sh = rotate ? w : h;

  els.stage.style.width = sw + 'px';
  els.stage.style.height = sh + 'px';
  els.stage.style.transform = rotate ? 'translateX(' + w + 'px) rotate(90deg)' : 'none';

  // Su telefono e tablet i pulsanti si prendono il loro spazio ai due lati e
  // il campo si stringe: sono fuori dall'area di gioco, non sopra, così il
  // pollice non copre mai quello che stai guardando.
  const zoneH = Math.max(40, sh - els.topbar.offsetHeight);
  let leftW = 0, rightW = 0;
  if (isTouch) {
    // Una leva sola invece di due frecce, e più piccole di prima: i comandi
    // stanno ai lati ma il campo deve restare il pezzo grosso dello schermo.
    const btn = Math.round(Math.min(Math.max(zoneH * 0.19, 40), 58));
    const stick = Math.round(Math.min(Math.max(zoneH * 0.28, 58), 86));
    els.stage.style.setProperty('--btn', btn + 'px');
    els.stage.style.setProperty('--stick', stick + 'px');
    stickRadius = stick / 2;
    leftW = stick + 18;
    rightW = btn + 18;
    els.padLeft.style.width = leftW + 'px';
    els.padRight.style.width = rightW + 'px';
  }
  const zoneW = Math.max(120, sw - leftW - rightW);
  const k = Math.min(zoneW / VW, zoneH / VH);
  const cssW = Math.max(80, Math.floor(VW * k));
  const cssH = Math.max(44, Math.floor(VH * k));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  [els.canvas, statCanvas].forEach(c => {
    c.width = Math.round(cssW * dpr);
    c.height = Math.round(cssH * dpr);
  });
  els.canvas.style.width = cssW + 'px';
  els.canvas.style.height = cssH + 'px';

  scale = els.canvas.width / VW;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  statCtx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingEnabled = true;
  state.dirty = true;
}

// ---------- Caricamento di un quadro ----------
function normalizeRows(raw) {
  const grid = [];
  for (let r = 0; r < ROWS; r++) {
    let line = raw[r] || '';
    if (line.length > COLS) {
      console.warn('[Troll] riga ' + r + ' più lunga di ' + COLS + ': tagliata');
      line = line.slice(0, COLS);
    }
    grid.push((line + '.'.repeat(COLS)).slice(0, COLS).split(''));
  }
  return grid;
}

function startLevel(n) {
  const def = LEVELS[n - 1];
  state.level = n;
  state.maxLevel = Math.max(state.maxLevel, n);
  const grid = normalizeRows(def.rows);
  // A e B non sono mattonelle: si leggono, si tolgono dal disegno e diventano
  // punto di partenza e traguardo
  state.spawn = { x: TILE, y: VH - 4 * TILE };
  state.goalHome = { col: COLS - 2, row: ROWS - 4 };
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === 'A') {
        state.spawn = { x: c * TILE + (TILE - PSIZE) / 2, y: r * TILE + (TILE - PSIZE) };
        grid[r][c] = '.';
      } else if (grid[r][c] === 'B') {
        state.goalHome = { col: c, row: r };
        grid[r][c] = '.';
      }
    }
  }
  state.baseGrid = grid;
  state.basePortals = findPortals(grid);
  state.fleeTo = def.fleeTo ? (typeof def.fleeTo[0] === 'number' ? [def.fleeTo] : def.fleeTo) : null;
  state.palette = PALETTES[Math.floor((n - 1) / 10) % PALETTES.length];
  state.ambushList = [];
  state.dynTiles = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const ch = grid[r][c];
      if (ch === 'u') state.ambushList.push({ c, r });
      if ('tTpPu><'.indexOf(ch) !== -1) state.dynTiles.push({ c, r, ch });
    }
  }
  state.hints = def.hints || null;
  state.titleAt = performance.now();
  resetAttempt(false);
  dbg('inizio quadro ' + n);
  saveProgress();          // a inizio livello, come in tutti i giochi del sito
  updateHUD();
}

function resetAttempt(counts) {
  if (DEBUG) dbg('riavvio (conta=' + !!counts + ') da ' + ((new Error().stack || '').split('\n')[2] || '?').trim().replace(/^at /, '').slice(0, 60));
  if (counts) {
    const key = String(state.level);
    state.attempts[key] = (state.attempts[key] || 0) + 1;
    state.totalAttempts += 1;
  }
  state.grid = state.baseGrid.map(row => row.slice());
  state.goal = { col: state.goalHome.col, row: state.goalHome.row };
  state.fleeStep = 0;
  state.clock = 0;
  state.gs = 1;
  state.flipIn = false;
  state.ambush = {};
  state.goalSlide = null;
  state.inverted = false;
  state.flips = [];
  state.holdDir = 0;
  state.turnT = 0;
  state.portals = state.basePortals.map(p => ({
    c0: p.c0, c1: p.c1,
    side: (state.spawn.x + PSIZE / 2) < p.c0 * TILE ? -1 : 1,
  }));
  state.crumbling = [];
  state.trail = [];
  state.particles = [];
  state.killer = null;
  state.spin = 0;
  state.player = {
    x: state.spawn.x, y: state.spawn.y,
    vx: 0, vy: 0, onGround: false, coyote: 0, buffer: 0, bouncing: false,
  };
  state.phase = 'play';
  state.dirty = true;
}

// Le colonne attaccate che contengono una banda specchio sono un portale solo:
// serve a sapere da che parte del portale ti trovi, non se lo stai toccando.
function findPortals(grid) {
  const cols = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      if (grid[r][c] === 's') { cols.push(c); break; }
    }
  }
  const out = [];
  cols.forEach(c => {
    const last = out[out.length - 1];
    if (last && c === last.c1 + 1) last.c1 = c;
    else out.push({ c0: c, c1: c });
  });
  return out;
}

// ---------- Griglia ----------
function tileAt(c, r) {
  if (c < 0 || c >= COLS) return '#';   // i bordi del campo sono muro
  if (r < 0 || r >= ROWS) return '.';   // sopra è cielo aperto, sotto è il vuoto
  return state.grid[r][c];
}
function phaseOn() { return Math.floor(state.clock / TIMED) % 2 === 0; }
function isSolid(c, r) {
  const ch = tileAt(c, r);
  if (SOLID.indexOf(ch) !== -1) return true;
  if (ch === 'p') return phaseOn();
  if (ch === 'P') return !phaseOn();
  return false;
}
function isDeadly(c, r) {
  const ch = tileAt(c, r);
  if (ch === '^' || ch === 'x') return true;
  if (ch === 't') return phaseOn();
  if (ch === 'T') return !phaseOn();
  if (ch === 'u') {
    const at = state.ambush[r * COLS + c];
    return at != null && state.clock - at > AMBUSH_DELAY;
  }
  return false;
}
function overlapsDeadly(px, py) {
  const c0 = Math.floor(px / TILE), c1 = Math.floor((px + PSIZE - 1) / TILE);
  const r0 = Math.floor(py / TILE), r1 = Math.floor((py + PSIZE - 1) / TILE);
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) if (isDeadly(c, r)) return { c, r };
  }
  return null;
}

function overlapsKind(px, py, chars) {
  const c0 = Math.floor(px / TILE), c1 = Math.floor((px + PSIZE - 1) / TILE);
  const r0 = Math.floor(py / TILE), r1 = Math.floor((py + PSIZE - 1) / TILE);
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (chars.indexOf(tileAt(c, r)) !== -1) return { c, r };
    }
  }
  return null;
}

// ---------- Passo di fisica ----------
function stepPhysics(dt) {
  const p = state.player;
  const gs = state.gs;
  let dir = 0;
  if (held.left) dir -= 1;
  if (held.right) dir += 1;

  // Il giro dei comandi scatta un attimo dopo l'uscita dal portale. Il tasto
  // già premuto in quel momento non vale finché non lo si lascia: senza questo,
  // tenendo premuto si tornava indietro da soli dentro il portale.
  if (state.flips.length && state.clock >= state.flips[0]) {
    state.flips.shift();
    state.inverted = !state.inverted;
    state.holdDir = dir;
    state.turnT = TURN_TIME;
  }
  if (state.holdDir !== 0 && dir !== state.holdDir) state.holdDir = 0;
  if (state.holdDir !== 0) dir = 0;
  else if (state.inverted) dir = -dir;

  // il nastro spinge solo chi ci sta sopra
  let belt = 0;
  if (p.onGround) {
    const fr = gs > 0 ? Math.floor((p.y + PSIZE) / TILE) : Math.floor((p.y - 1) / TILE);
    const bt = tileAt(Math.floor((p.x + PSIZE / 2) / TILE), fr);
    if (bt === '>') belt = BELT; else if (bt === '<') belt = -BELT;
  }

  state.clock += dt;
  // subito dopo un giro la velocità cambia in curva, non di scatto
  const targetVx = dir * RUN + belt;
  if (state.turnT > 0) {
    state.turnT = Math.max(0, state.turnT - dt);
    const maxStep = (2 * RUN / TURN_TIME) * dt;
    p.vx += Math.max(-maxStep, Math.min(maxStep, targetVx - p.vx));
  } else {
    p.vx = targetVx;
  }
  p.vy = Math.max(-MAX_FALL, Math.min(p.vy + GRAVITY * gs * dt, MAX_FALL));

  p.buffer = Math.max(0, p.buffer - dt);
  p.coyote = Math.max(0, p.coyote - dt);
  if (p.buffer > 0 && (p.onGround || p.coyote > 0)) {
    p.vy = -JUMP_V * gs;
    p.buffer = 0; p.coyote = 0; p.onGround = false; p.bouncing = false;
  }
  if (p.bouncing && p.vy * gs >= 0) p.bouncing = false;
  if (!held.jump && !p.bouncing && p.vy * gs < -JUMP_CUT) p.vy = -JUMP_CUT * gs;

  // un asse per volta, o si resta incastrati negli angoli
  p.x += p.vx * dt;
  resolveAxis('x');
  p.y += p.vy * dt;
  resolveAxis('y');
  if (p.onGround) p.coyote = COYOTE;
}

// Si guardano TUTTE le mattonelle che il quadrato sta toccando e si tiene la
// correzione più forte: fermandosi alla prima si può restare dentro a quella
// accanto, e da lì si passa attraverso il muro.
function resolveAxis(axis) {
  const p = state.player;
  const c0 = Math.floor(p.x / TILE), c1 = Math.floor((p.x + PSIZE - 1) / TILE);
  const r0 = Math.floor(p.y / TILE), r1 = Math.floor((p.y + PSIZE - 1) / TILE);
  let fix = null, bounce = false;
  const gs = state.gs;
  if (axis === 'y') p.onGround = false;

  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (!isSolid(c, r)) continue;
      if (axis === 'x') {
        if (p.vx > 0) fix = (fix == null) ? c * TILE - PSIZE : Math.min(fix, c * TILE - PSIZE);
        else if (p.vx < 0) fix = (fix == null) ? (c + 1) * TILE : Math.max(fix, (c + 1) * TILE);
      } else {
        if (p.vy > 0) {
          fix = (fix == null) ? r * TILE - PSIZE : Math.min(fix, r * TILE - PSIZE);
          if (gs > 0) { p.onGround = true; touchFloor(c, r); if (tileAt(c, r) === 'w') bounce = true; }
        } else if (p.vy < 0) {
          fix = (fix == null) ? (r + 1) * TILE : Math.max(fix, (r + 1) * TILE);
          if (gs < 0) { p.onGround = true; touchFloor(c, r); if (tileAt(c, r) === 'w') bounce = true; }
        }
      }
    }
  }
  if (fix == null) return;
  if (axis === 'x') { p.x = fix; p.vx = 0; }
  else {
    p.y = fix;
    if (bounce) { p.vy = -JUMP_V * TRAMP * gs; p.onGround = false; p.bouncing = true; }
    else p.vy = 0;
  }
}

// il pavimento che collassa parte a contare appena ci si appoggia sopra
function touchFloor(c, r) {
  if (tileAt(c, r) !== 'c') return;
  const idx = r * COLS + c;
  if (!state.crumbling.some(k => k.idx === idx)) {
    state.crumbling.push({ idx, at: performance.now() });
  }
}

function updateWorld(now, dt) {
  const p = state.player;

  // pavimenti che collassano
  for (let i = state.crumbling.length - 1; i >= 0; i--) {
    if (now - state.crumbling[i].at < CRUMBLE_MS) continue;
    const idx = state.crumbling[i].idx;
    state.grid[Math.floor(idx / COLS)][idx % COLS] = '.';
    state.crumbling.splice(i, 1);
    state.dirty = true;
  }

  // Il portale gira i comandi quando ne sei USCITO dall'altra parte (di
  // mezza mattonella, per non farli ballare sul bordo), non quando lo tocchi:
  // toccandolo si veniva respinti indietro, si usciva dalla parte da cui si era
  // entrati e il giro si annullava — un muro invalicabile. Il giro vero e
  // proprio scatta dopo PORTAL_DELAY, in stepPhysics.
  const cx = p.x + PSIZE / 2;
  state.portals.forEach(portal => {
    let side = 0;
    if (cx < portal.c0 * TILE - PORTAL_MARGIN) side = -1;
    else if (cx > (portal.c1 + 1) * TILE + PORTAL_MARGIN) side = 1;
    if (side !== 0 && side !== portal.side) {
      portal.side = side;
      state.flips.push(state.clock + PORTAL_DELAY);
    }
  });

  // Giro del quadrato: solo in aria e solo mentre si sta spostando. A terra si
  // incastra sul quarto di giro più vicino, di scatto — srotolandosi piano
  // sembrava che girasse anche di corsa, che non e' quello che deve fare.
  if (!p.onGround && p.vx !== 0) {
    state.spin += Math.sign(p.vx) * SPIN_RATE * dt;
  } else if (p.onGround && state.spin !== 0) {
    const quarter = Math.PI / 2;
    const target = Math.round(state.spin / quarter) * quarter;
    state.spin += (target - state.spin) * Math.min(1, dt * 26);
    if (Math.abs(target - state.spin) < 0.02) state.spin = target % (Math.PI * 2);
  }

  // la fascia arancione rovescia la gravità una volta a ogni passaggio
  const inFlip = overlapsKind(p.x, p.y, 'a');
  if (inFlip && !state.flipIn) { state.gs = -state.gs; state.flipIn = true; p.coyote = 0; p.onGround = false; }
  else if (!inFlip) state.flipIn = false;

  // le spine a sorpresa scattano quando ti avvicini, e da lì non tornano più giù
  const pcx = p.x + PSIZE / 2, pcy = p.y + PSIZE / 2;
  for (let i = 0; i < state.ambushList.length; i++) {
    const a = state.ambushList[i], idx = a.r * COLS + a.c;
    if (state.ambush[idx] != null) continue;
    if (Math.abs(pcx - (a.c * TILE + TILE / 2)) < AMBUSH_X && Math.abs(pcy - (a.r * TILE + TILE / 2)) < AMBUSH_Y) {
      state.ambush[idx] = state.clock;
    }
  }

  // spine e vuoto
  const hit = overlapsDeadly(p.x, p.y);
  if (hit || p.y > VH + TILE || p.y < -4 * TILE) { die(now, hit); return; }

  // traguardo
  const gx = state.goal.col * TILE, gy = state.goal.row * TILE;
  if (p.x + PSIZE > gx + 2 && p.x < gx + TILE - 2 && p.y + PSIZE > gy + 2 && p.y < gy + TILE - 2) {
    if (state.fleeTo && state.fleeStep < state.fleeTo.length) {
      // scivola via davanti agli occhi invece di teletrasportarsi: se sparisce
      // e ricompare altrove non capisci se hai sbagliato tu o se ti ha fregato
      const to = state.fleeTo[state.fleeStep];
      state.fleeStep += 1;
      state.goalSlide = { fromX: gx, fromY: gy, at: now };
      state.goal = { col: to[0], row: to[1] };
    } else {
      win(now);
    }
  }

  // scia
  state.trail.push({ x: p.x, y: p.y });
  if (state.trail.length > 7) state.trail.shift();
}

function die(now, hit) {
  if (state.phase !== 'play') return;
  dbg('morto q' + state.level + ' x' + Math.round(state.player.x) + ' y' + Math.round(state.player.y) + (hit ? ' tile ' + hit.c + ',' + hit.r + '=' + tileAt(hit.c, hit.r) : ' fuori campo'));
  state.phase = 'dead';
  state.phaseAt = now;
  // La spina che ti ha ucciso esce dal terreno mentre muori e poi rientra:
  // invisibile sì, ma almeno vedi dov'era. Al tentativo dopo torna nascosta.
  state.killer = (hit && tileAt(hit.c, hit.r) === 'x') ? hit : null;
  const p = state.player;
  state.particles = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
    const sp = 60 + Math.random() * 150;
    state.particles.push({
      x: p.x + PSIZE / 2, y: p.y + PSIZE / 2,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      s: 2 + Math.random() * 3,
    });
  }
  const key = String(state.level);
  state.attempts[key] = (state.attempts[key] || 0) + 1;
  state.totalAttempts += 1;
}

function win(now) {
  if (state.phase !== 'play') return;
  dbg('vittoria q' + state.level);
  state.phase = 'won';
  state.phaseAt = now;
}

// ---------- Disegno ----------
function buildGlow() {
  const s = 96;
  const cv = document.createElement('canvas');
  cv.width = s; cv.height = s;
  const g = cv.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, 'rgba(56,242,230,0.55)');
  grad.addColorStop(0.4, 'rgba(56,242,230,0.18)');
  grad.addColorStop(1, 'rgba(56,242,230,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  glowSprite = cv;
}

// Il fondo (mattonelle, spine visibili, bande, scritte del primo quadro) viene
// disegnato una volta sola su una tela a parte e poi ricopiato: a ogni
// fotogramma restano da disegnare solo il quadrato, la scia e le schegge.
function drawStatic() {
  const g = statCtx;
  g.clearRect(0, 0, VW, VH);

  const pal = state.palette || PALETTES[0];
  g.fillStyle = pal.bg;
  g.fillRect(0, 0, VW, VH);
  g.strokeStyle = 'rgba(' + pal.grid + ',0.05)';
  g.lineWidth = 1;
  g.beginPath();
  for (let c = 4; c < COLS; c += 4) { g.moveTo(c * TILE, 0); g.lineTo(c * TILE, VH); }
  for (let r = 4; r < ROWS; r += 4) { g.moveTo(0, r * TILE); g.lineTo(VW, r * TILE); }
  g.stroke();

  if (state.hints) drawHints(g);

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const ch = state.grid[r][c];
      const x = c * TILE, y = r * TILE;
      if (ch === 'w') {
        // trampolino: una molla arancione sopra al muro
        g.fillStyle = pal.accent;
        g.fillRect(x + 1, y + TILE - 5, TILE - 2, 5);
        g.fillRect(x + 3, y + TILE - 9, TILE - 6, 2);
        g.strokeStyle = pal.accent;
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(x + 4, y + TILE - 5); g.lineTo(x + TILE - 4, y + TILE - 7);
        g.moveTo(x + TILE - 4, y + TILE - 5); g.lineTo(x + 4, y + TILE - 7);
        g.stroke();
      } else if (LOOKS_SOLID.indexOf(ch) !== -1) {
        g.fillStyle = pal.tile;
        g.fillRect(x, y, TILE, TILE);
        if (!lookSolid(c, r - 1)) {
          g.fillStyle = pal.top;
          g.fillRect(x, y, TILE, 2);
        }
      } else if (ch === '^') {
        drawSpike(g, x, y, 1, spikeDown(c, r));
      } else if (ch === 'a') {
        g.fillStyle = 'rgba(255,140,40,0.20)';
        g.fillRect(x, y, TILE, TILE);
        g.fillStyle = 'rgba(255,140,40,0.75)';
        g.fillRect(x, y, 2, TILE);
        g.fillRect(x + TILE - 2, y, 2, TILE);
        g.beginPath();
        g.moveTo(x + 8, y + 3); g.lineTo(x + 12, y + 7); g.lineTo(x + 4, y + 7); g.closePath();
        g.moveTo(x + 8, y + 13); g.lineTo(x + 12, y + 9); g.lineTo(x + 4, y + 9); g.closePath();
        g.fill();
      } else if (ch === 's') {
        // il bordo solo dove il portale finisce davvero: disegnandolo attorno
        // a ogni mattonella, un portale largo due sembrava due portali
        g.fillStyle = 'rgba(139,92,246,0.22)';
        g.fillRect(x, y, TILE, TILE);
        g.fillStyle = 'rgba(139,92,246,0.55)';
        if (tileAt(c - 1, r) !== 's') g.fillRect(x, y, 2, TILE);
        if (tileAt(c + 1, r) !== 's') g.fillRect(x + TILE - 2, y, 2, TILE);
      }
    }
  }
  state.dirty = false;
}

function lookSolid(c, r) { return LOOKS_SOLID.indexOf(tileAt(c, r)) !== -1; }
// la spina guarda dalla parte opposta al muro a cui è attaccata
function spikeDown(c, r) { return !lookSolid(c, r + 1) && lookSolid(c, r - 1); }

// out va da 0 (dentro al terreno, invisibile) a 1 (fuori tutta)
function drawSpike(g, x, y, out, down, color) {
  if (out <= 0) return;
  g.save();
  g.beginPath();
  g.rect(x, y, TILE, TILE);
  g.clip();
  if (down) { g.translate(x, y + TILE); g.scale(1, -1); g.translate(-x, -y); }
  const dy = TILE * (1 - out);
  g.fillStyle = color || '#FF2D78';
  g.beginPath();
  g.moveTo(x + 1, y + TILE + dy);
  g.lineTo(x + TILE / 2, y + 3 + dy);
  g.lineTo(x + TILE - 1, y + TILE + dy);
  g.closePath();
  g.fill();
  g.restore();
}

function drawHints(g) {
  g.save();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(221,230,242,0.30)';
  g.font = '600 11px "Chakra Petch", system-ui, sans-serif';
  state.hints.forEach(h => {
    const key = (isTouch && t()[h.key + 'Touch']) ? h.key + 'Touch' : h.key;
    const text = t()[key] || '';
    const x = Math.min(Math.max(h.col * TILE, 60), VW - 60);
    g.fillText(text.toUpperCase(), x, h.row * TILE);
  });
  g.restore();
}

// Quello che cambia col tempo: nastri, spine e piattaforme a tempo, spine a
// sorpresa. Sono poche mattonelle per quadro, si ridisegnano a ogni fotogramma.
function drawDynamic(now) {
  const pal = state.palette || PALETTES[0];
  const phase = phaseOn();
  const left = TIMED - (state.clock % TIMED);
  state.dynTiles.forEach(d => {
    const x = d.c * TILE, y = d.r * TILE;
    const ch = d.ch;
    if (ch === 't' || ch === 'T') {
      const on = ch === 't' ? phase : !phase;
      let out = on ? 1 : 0;
      if (!on && left < 0.2) out = 0.3;          // sta per uscire
      else if (on && left < 0.1) out = 0.6;      // sta per rientrare
      const down = spikeDown(d.c, d.r);
      ctx.fillStyle = 'rgba(255,138,31,0.45)';
      ctx.fillRect(x + 3, down ? y : y + TILE - 2, TILE - 6, 2);
      drawSpike(ctx, x, y, out, down, '#FF8A1F');
    } else if (ch === 'p' || ch === 'P') {
      const solid = ch === 'p' ? phase : !phase;
      ctx.save();
      if (solid) {
        ctx.globalAlpha = left < 0.15 && Math.floor(now / 70) % 2 ? 0.45 : 1;
        ctx.fillStyle = pal.accent;
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(x, y, TILE, 2);
      } else {
        ctx.globalAlpha = left < 0.2 ? 0.8 : 0.28;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
      }
      ctx.restore();
    } else if (ch === 'u') {
      const at = state.ambush[d.r * COLS + d.c];
      if (at != null) drawSpike(ctx, x, y, Math.min(1, (state.clock - at) / AMBUSH_DELAY), spikeDown(d.c, d.r));
    } else if (ch === '>' || ch === '<') {
      const sign = ch === '>' ? 1 : -1;
      const off = (((now / 1000) * 24 * sign) % TILE + TILE) % TILE;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, TILE, TILE);
      ctx.clip();
      ctx.strokeStyle = pal.accent;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 1.5;
      for (let k = -1; k < 2; k++) {
        const cx = x + off + k * TILE / 2 * 1;
        ctx.beginPath();
        ctx.moveTo(cx - sign * 2, y + 3);
        ctx.lineTo(cx + sign * 2, y + 6);
        ctx.lineTo(cx - sign * 2, y + 9);
        ctx.stroke();
      }
      ctx.restore();
    }
  });
}

function draw(now) {
  if (state.dirty) drawStatic();
  ctx.clearRect(0, 0, VW, VH);
  ctx.drawImage(statCanvas, 0, 0, VW, VH);
  drawDynamic(now);

  // traguardo: pulsa, così si vede da lontano dove bisogna arrivare
  const pulse = 0.55 + 0.45 * Math.sin(now / 260);
  let gx = state.goal.col * TILE, gy = state.goal.row * TILE;
  if (state.goalSlide) {
    const k = (now - state.goalSlide.at) / GOAL_SLIDE_MS;
    if (k >= 1) state.goalSlide = null;
    else {
      const e = 1 - Math.pow(1 - k, 3);
      const sx = state.goalSlide.fromX + (gx - state.goalSlide.fromX) * e;
      const sy = state.goalSlide.fromY + (gy - state.goalSlide.fromY) * e;
      ctx.save();   // la scia che lascia scappando
      ctx.globalAlpha = 0.3 * (1 - k);
      ctx.fillStyle = '#B6FF3D';
      ctx.fillRect(state.goalSlide.fromX + 4, state.goalSlide.fromY + 6,
                   sx - state.goalSlide.fromX, TILE - 12);
      ctx.restore();
      gx = sx; gy = sy;
    }
  }
  ctx.save();
  ctx.globalAlpha = 0.35 + 0.3 * pulse;
  ctx.fillStyle = '#B6FF3D';
  ctx.fillRect(gx + 2, gy + 2, TILE - 4, TILE - 4);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#B6FF3D';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(gx + 1.5, gy + 1.5, TILE - 3, TILE - 3);
  ctx.restore();

  if (state.phase !== 'dead') {
    const p = state.player;
    state.trail.forEach((s, i) => {
      ctx.globalAlpha = 0.06 * i;
      ctx.fillStyle = '#38F2E6';
      ctx.fillRect(s.x, s.y, PSIZE, PSIZE);
    });
    ctx.globalAlpha = 1;
    ctx.drawImage(glowSprite, p.x + PSIZE / 2 - 24, p.y + PSIZE / 2 - 24, 48, 48);
    ctx.save();
    ctx.translate(p.x + PSIZE / 2, p.y + PSIZE / 2);
    ctx.rotate(state.spin);
    ctx.fillStyle = state.inverted ? '#C9A6FF' : '#38F2E6';
    ctx.fillRect(-PSIZE / 2, -PSIZE / 2, PSIZE, PSIZE);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(-PSIZE / 2 + 2, state.gs < 0 ? PSIZE / 2 - 5 : -PSIZE / 2 + 2, PSIZE - 4, 3);
    ctx.restore();
  } else {
    // la spina esce, resta fuori un attimo e rientra: il tempo di vederla
    if (state.killer) {
      const age = now - state.phaseAt;
      const out = age < SPIKE_OUT_MS ? age / SPIKE_OUT_MS
        : (age > DEATH_MS - SPIKE_OUT_MS ? Math.max(0, (DEATH_MS - age) / SPIKE_OUT_MS) : 1);
      drawSpike(ctx, state.killer.c * TILE, state.killer.r * TILE, out, spikeDown(state.killer.c, state.killer.r));
    }
    ctx.fillStyle = '#38F2E6';
    state.particles.forEach(q => ctx.fillRect(q.x, q.y, q.s, q.s));
  }

  // il numero del quadro, che sfuma dopo un secondo
  const age = now - state.titleAt;
  if (age < 1400) {
    ctx.save();
    ctx.globalAlpha = age < 900 ? 1 : 1 - (age - 900) / 500;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(221,230,242,0.5)';
    ctx.font = '700 22px "Chakra Petch", system-ui, sans-serif';
    ctx.fillText((t().levelWord + ' ' + state.level).toUpperCase(), VW / 2, VH / 2 - 40);
    ctx.restore();
  }

  if (state.phase === 'won') {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - (now - state.phaseAt) / WIN_MS) * 0.5;
    ctx.fillStyle = '#B6FF3D';
    ctx.fillRect(0, 0, VW, VH);
    ctx.restore();
  }
}

// ---------- Giro principale ----------
let lastTime = 0, acc = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;
  if (!state.running) return;

  if (state.phase === 'play') {
    acc += dt;
    let guard = 0;
    while (acc >= STEP && guard++ < 60) { stepPhysics(STEP); acc -= STEP; }
    updateWorld(now, dt);
  } else if (state.phase === 'dead') {
    state.particles.forEach(q => {
      q.vy += GRAVITY * dt * 0.6;
      q.x += q.vx * dt; q.y += q.vy * dt;
    });
    if (now - state.phaseAt > DEATH_MS) { resetAttempt(false); acc = 0; }
  } else if (state.phase === 'won') {
    if (now - state.phaseAt > WIN_MS) nextLevel();
  }

  draw(now);
}

function nextLevel() {
  dbg('nextLevel da ' + state.level + ' (totale ' + LEVELS.length + ')');
  if (state.level >= LEVELS.length) {
    state.maxLevel = Math.max(state.maxLevel, LEVELS.length);
    saveProgress();
    state.running = false;
    els.endOverlay.classList.add('show');
    return;
  }
  startLevel(state.level + 1);
  acc = 0;
}

function updateHUD() {
  els.levelValue.textContent = String(state.level);
}

// ---------- Comandi ----------
function bindInput() {
  window.addEventListener('keydown', e => {
    if (e.repeat) return;
    const k = e.code;
    if (k === 'KeyA' || k === 'ArrowLeft') { held.left = true; e.preventDefault(); }
    else if (k === 'KeyD' || k === 'ArrowRight') { held.right = true; e.preventDefault(); }
    else if (k === 'Space' || k === 'KeyW' || k === 'ArrowUp') {
      held.jump = true; state.player.buffer = BUFFER; e.preventDefault();
    }
  });
  window.addEventListener('keyup', e => {
    const k = e.code;
    if (k === 'KeyA' || k === 'ArrowLeft') held.left = false;
    else if (k === 'KeyD' || k === 'ArrowRight') held.right = false;
    else if (k === 'Space' || k === 'KeyW' || k === 'ArrowUp') held.jump = false;
  });

  bindStick();

  // Il tasto del salto è un elemento vero: il browser sa già dov'è anche
  // quando il palco è girato, quindi qui non si converte nessuna coordinata.
  document.querySelectorAll('.gamepad-btn').forEach(btn => {
    const kind = btn.dataset.pad;
    btn.addEventListener('pointerdown', e => {
      try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignora */ }
      padPointers.set(e.pointerId, kind);
      held[kind] = true;
      if (kind === 'jump') state.player.buffer = BUFFER;
      e.preventDefault();
    });
    const release = e => {
      const kind2 = padPointers.get(e.pointerId);
      if (!kind2) return;
      padPointers.delete(e.pointerId);
      if (![...padPointers.values()].includes(kind2)) held[kind2] = false;
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('contextmenu', e => e.preventDefault());
  });
  window.addEventListener('blur', () => {
    held.left = held.right = held.jump = false;
    padPointers.clear();
    releaseStick();
  });
}

// La leva è l'unico comando che ha bisogno di sapere dove sta il dito, e
// quando il palco è girato di 90 gradi lo schermo e il gioco non sono più
// d'accordo su cosa vuol dire "a destra". Il conto è tutto qui dentro.
let stickId = null;
function stickDelta(e) {
  const rect = els.stick.getBoundingClientRect();
  let dx = e.clientX - (rect.left + rect.width / 2);
  let dy = e.clientY - (rect.top + rect.height / 2);
  if (state.rotated) { const t = dx; dx = dy; dy = -t; }
  return { dx, dy };
}
function applyStick(e) {
  const { dx, dy } = stickDelta(e);
  const dead = stickRadius * 0.22;
  held.left = dx < -dead;
  held.right = dx > dead;
  const max = stickRadius * 0.55;
  const kx = Math.max(-max, Math.min(max, dx));
  const ky = Math.max(-max, Math.min(max, dy));
  els.stickKnob.style.transform = 'translate(' + kx + 'px,' + ky + 'px)';
}
function releaseStick() {
  stickId = null;
  held.left = held.right = false;
  els.stick.classList.remove('grabbed');
  els.stickKnob.style.transform = '';
}
function bindStick() {
  els.stick.addEventListener('pointerdown', e => {
    stickId = e.pointerId;
    try { els.stick.setPointerCapture(e.pointerId); } catch (err) { /* ignora */ }
    els.stick.classList.add('grabbed');
    applyStick(e);
    e.preventDefault();
  });
  els.stick.addEventListener('pointermove', e => {
    if (e.pointerId !== stickId) return;
    applyStick(e);
    e.preventDefault();
  });
  const up = e => { if (e.pointerId === stickId) releaseStick(); };
  els.stick.addEventListener('pointerup', up);
  els.stick.addEventListener('pointercancel', up);
  els.stick.addEventListener('contextmenu', e => e.preventDefault());
}

// ---------- Pannelli ----------
// Il gioco non ha la pausa (non serve: il progresso è salvato e non c'è tempo),
// ma finché un pannello è aperto il campo deve stare fermo. Chiudendolo il
// tentativo riparte da capo senza essere contato: nessuno perde un quadro
// perché è andato a cambiare lingua.
function openPanel(overlay) {
  state.running = false;
  els.settingsOverlay.classList.remove('show');
  overlay.classList.add('show');
}
function closePanel(overlay, backToSettings) {
  overlay.classList.remove('show');
  if (backToSettings) els.settingsOverlay.classList.add('show');
  else resumePlay();
}
function resumePlay() {
  dbg('resumePlay');
  if (document.querySelector('.overlay.show')) return;
  if (state.level > LEVELS.length) return;
  resetAttempt(false);
  acc = 0;
  state.running = true;
}

function renderLanguageList() {
  els.languageList.innerHTML = Object.entries(LANGUAGES).map(([code, info]) => `
    <button class="language-option${code === language ? ' active' : ''}" data-lang="${code}">
      <span class="ffr-ico language-flag" data-ico="${info.flag}"></span>
      <span class="language-name">${info.label}</span>
    </button>
  `).join('');
  window.FFR.icons(els.languageList);
}
function selectLanguage(code) {
  language = code;
  setSiteLanguage(code);
  applyTranslations();
  state.dirty = true;   // le scritte del primo quadro sono disegnate, non HTML
  closePanel(els.languageOverlay, true);
}

async function openLeaderboard() {
  openPanel(els.leaderboardOverlay);
  els.leaderboardList.innerHTML = '<div class="leaderboard-empty">…</div>';
  const auth = (window.FFR && window.FFR.auth) ? window.FFR.auth : null;
  const [rows, me] = await Promise.all([
    auth ? auth.getLeaderboard('troll', 50) : [],
    auth ? auth.getMyRank('troll') : null,
  ]);
  if (!rows.length) {
    els.leaderboardList.innerHTML = '<div class="leaderboard-empty">' + t().leaderboardEmpty + '</div>';
    return;
  }
  const myNickname = auth ? auth.getNickname() : null;
  const fmt = n => t().levelWord + ' ' + n;
  const row = (pos, nickname, score, isMe) => `
    <div class="leaderboard-row${isMe ? ' is-me' : ''}">
      <span class="leaderboard-rank">N.${pos}</span>
      <span class="leaderboard-name">${escapeHtml(nickname)}</span>
      <span class="leaderboard-score">${fmt(score)}</span>
    </div>`;
  const html = rows.map((r, i) => row(i + 1, r.nickname, r.score, myNickname && r.nickname === myNickname));
  if (me && me.rank > 5 && myNickname) html.splice(5, 0, row(me.rank, myNickname, me.score, true));
  els.leaderboardList.innerHTML = html.join('');
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Ricominciare da zero: butta via i quadri fatti e riporta anche la classifica
// al primo. saveProgress riscrive il punteggio com'è, quindi il cloud scende
// insieme al dispositivo invece di rimettere in piedi il progresso vecchio.
function resetEverything() {
  els.resetOverlay.classList.remove('show');
  state.maxLevel = 1;
  state.attempts = {};
  state.totalAttempts = 0;
  startLevel(1);
  acc = 0;
  state.running = true;
}

// ---------- Progresso ----------
// Si salva a inizio quadro e quando la pagina si nasconde: mai durante il
// caricamento, così un'apertura andata storta non cancella niente.
function saveProgress() {
  if (!(window.FFR && window.FFR.auth)) return;
  window.FFR.auth.saveProgress('troll', {
    maxLevel: state.maxLevel,
    attempts: state.attempts,
    totalAttempts: state.totalAttempts,
  }, state.maxLevel);
}
async function loadProgress() {
  if (!(window.FFR && window.FFR.auth)) return null;
  if (window.FFR.auth.ready) await window.FFR.auth.ready;
  return window.FFR.auth.loadProgress('troll');
}

// ---------- Avvio ----------
async function init() {
  els.stage = document.getElementById('stage');
  els.topbar = document.getElementById('topbar');
  els.canvas = document.getElementById('gameCanvas');
  els.padLeft = document.getElementById('padLeft');
  els.padRight = document.getElementById('padRight');
  els.stick = document.getElementById('stick');
  els.stickKnob = document.getElementById('stickKnob');
  els.levelValue = document.getElementById('levelValue');
  els.turnHint = document.getElementById('turnHint');
  els.loading = document.getElementById('loadingScreen');
  els.settingsOverlay = document.getElementById('settingsOverlay');
  els.languageOverlay = document.getElementById('languageOverlay');
  els.howOverlay = document.getElementById('howOverlay');
  els.leaderboardOverlay = document.getElementById('leaderboardOverlay');
  els.endOverlay = document.getElementById('endOverlay');
  els.languageList = document.getElementById('languageList');
  els.leaderboardList = document.getElementById('leaderboardList');
  els.resetOverlay = document.getElementById('resetOverlay');

  els.stage.classList.toggle('touch', isTouch);
  ctx = els.canvas.getContext('2d');
  statCanvas = document.createElement('canvas');
  statCtx = statCanvas.getContext('2d');
  buildGlow();

  language = getSiteLanguage() || 'it';
  applyTranslations();

  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('orientationchange', () => setTimeout(layout, 250));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { state.dirty = true; });
  }

  bindInput();

  document.getElementById('settingsBtn').addEventListener('click', () => {
    state.running = false;
    els.settingsOverlay.classList.add('show');
  });
  document.getElementById('closeSettingsBtn').addEventListener('click', () => closePanel(els.settingsOverlay, false));
  document.getElementById('openLanguageBtn').addEventListener('click', () => { renderLanguageList(); openPanel(els.languageOverlay); });
  document.getElementById('closeLanguageBtn').addEventListener('click', () => closePanel(els.languageOverlay, true));
  document.getElementById('openHowBtn').addEventListener('click', () => openPanel(els.howOverlay));
  document.getElementById('closeHowBtn').addEventListener('click', () => closePanel(els.howOverlay, true));
  document.getElementById('openLeaderboardBtn').addEventListener('click', openLeaderboard);
  document.getElementById('openResetBtn').addEventListener('click', () => openPanel(els.resetOverlay));
  document.getElementById('cancelResetBtn').addEventListener('click', () => closePanel(els.resetOverlay, true));
  document.getElementById('confirmResetBtn').addEventListener('click', resetEverything);
  document.getElementById('closeLeaderboardBtn').addEventListener('click', () => closePanel(els.leaderboardOverlay, true));
  els.languageList.addEventListener('click', e => {
    const btn = e.target.closest('.language-option');
    if (btn) selectLanguage(btn.dataset.lang);
  });
  // il ↻ non chiede conferma: ricominciare costa dieci secondi e qui si muore
  // in continuazione. Conta come un tentativo, come una morte qualsiasi.
  document.getElementById('restartBtn').addEventListener('click', () => {
    if (!state.running) return;
    resetAttempt(true);
    acc = 0;
  });
  document.getElementById('replayBtn').addEventListener('click', () => {
    els.endOverlay.classList.remove('show');
    startLevel(LEVELS.length);
    acc = 0;
    state.running = true;
  });

  const saved = await loadProgress();
  if (saved) {
    state.maxLevel = Math.max(1, Math.min(saved.maxLevel || 1, LEVELS.length));
    state.attempts = saved.attempts || {};
    state.totalAttempts = saved.totalAttempts || 0;
  }
  startLevel(state.maxLevel);
  state.running = true;
  requestAnimationFrame(loop);

  // primo avvio col telefono in verticale: il gioco è già girato, e questo
  // avviso si legge dritto appena si gira l'apparecchio in mano
  if (isTouch && window.innerHeight > window.innerWidth) {
    els.turnHint.classList.remove('hidden');
    setTimeout(() => els.turnHint.classList.add('hidden'), 3200);
  }

  window.addEventListener('pagehide', saveProgress);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { state.running = false; saveProgress(); }
    else resumePlay();
  });

  setTimeout(() => {
    els.loading.style.opacity = '0';
    setTimeout(() => els.loading.classList.add('hidden'), 300);
  }, 300);
}
init();

// la X dei pannelli (shared/modal-x.js) chiude e basta: qui bisogna anche
// rimettere in moto il campo
window.FFR_ON_MODAL_CLOSE = function () { resumePlay(); };
