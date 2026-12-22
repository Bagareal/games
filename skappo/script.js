// Skappo: corsa 3D a quadri. Tutta la grafica e i suoni nascono da questo file;
// le uniche eccezioni sono three.js (libreria, licenza MIT) e thumbs.jpg, le miniature della mappa.
// Account, progressi e classifica: ../shared/auth.js, come in tutto il sito.
import * as THREE from './three.module.min.js';
import installKit from './kit.js';
import TURNS from './turns.js';
import w1 from './worlds-1.js';
import w2 from './worlds-2.js';
import w3 from './worlds-3.js';
import w4 from './worlds-4.js';

/* ================= QUADRI =================
   Un quadro nuovo = una voce qui: percorso, velocità, distanza fra gli ostacoli,
   costume del personaggio e colori. svolta: 1 destra, -1 sinistra, 0 traguardo. */
// quarto valore: quanto piega il tratto (radianti); quinto: ondeggiamento andata e ritorno
const LEVELS = [{
  id: 'tempio', theme: 'temple', seed: 77, speed: [10.5, 14.5], gap: [19, 15], hard: 0, outfit: 'pellegrino', blocks: ['lantern', 'daruma', 'drum'],
  segs: [['hall', 82, 1, .55], ['bridge', 64, -1, -.6], ['torii', 74, -1, .6], ['hall', 62, 1, 0, -.4], ['garden', 86, 1, -.7],
    ['bamboo', 64, -1, .6], ['hall', 76, -1, -.6], ['bridge', 66, 1, .6], ['torii', 78, 1, -.5], ['bamboo', 64, -1, .45], ['garden', 92, 0, -.4]],
}, {
  id: 'spazio', theme: 'space', seed: 208, speed: [12, 16.2], gap: [18.5, 15], hard: .32, outfit: 'astronauta', blocks: ['crystal', 'alien', 'crate'],
  segs: [['dock', 84, -1, -.5], ['neon', 80, 1, .8], ['moon', 82, 1, -.6], ['rings', 86, -1, .8], ['neon', 72, -1, 0, .45], ['dock', 80, 1, -.7],
    ['moon', 88, -1, .8], ['rings', 80, 1, -.7], ['dock', 76, 1, .6], ['neon', 90, -1, -.8], ['moon', 80, 1, .7], ['rings', 104, 0, -.4]],
}, {
  id: 'dolci', theme: 'candy', seed: 311, speed: [12.8, 17], gap: [18.5, 15.5], hard: .5, pad: true, outfit: 'pasticcere', blocks: ['cupcake', 'budino', 'macaron'],
  segs: [['wafer', 84, 1, .5], ['choco', 86, -1, -.7], ['donut', 88, -1, .8], ['gummy', 80, 1, -.6], ['wafer', 84, 1, 0, .5], ['choco', 88, -1, .7],
    ['donut', 90, -1, -.8], ['gummy', 84, 1, .7], ['wafer', 80, 1, -.7], ['donut', 92, -1, .5], ['choco', 86, -1, .6], ['gummy', 108, 1, -.5], ['donut', 100, 0, -.5]],
}, {
  id: 'abisso', theme: 'sea', seed: 423, speed: [13.4, 17.8], gap: [19, 16], hard: .65, pad: true, outfit: 'sub', blocks: ['riccio', 'forziere', 'anfora'],
  segs: [['ruins', 86, -1, -.6], ['coral', 88, 1, .8], ['wreck', 86, 1, -.7], ['kelp', 90, -1, .7], ['ruins', 84, -1, .4], ['coral', 90, 1, -.8], ['kelp', 88, 1, .8],
    ['wreck', 92, -1, -.6], ['coral', 86, -1, .8], ['ruins', 94, 1, .6], ['kelp', 90, 1, -.7], ['wreck', 90, -1, .7], ['ruins', 104, 0, -.4]],
}, {
  id: 'castello', theme: 'spook', seed: 547, speed: [14, 18.8], gap: [19.5, 16.5], hard: .8, pad: true, outfit: 'vampiro', blocks: ['zucca', 'lapide', 'calderone'],
  segs: [['grave', 88, 1, .6], ['rampart', 90, -1, -.8], ['hallway', 88, -1, .7], ['library', 86, 1, -.6], ['grave', 92, 1, -.1], ['rampart', 94, -1, .7], ['hallway', 90, -1, -.8],
    ['library', 88, 1, .7], ['rampart', 92, 1, -.7], ['grave', 96, -1, .8], ['hallway', 92, -1, .6], ['library', 90, 1, -.6], ['rampart', 96, 1, -.6], ['grave', 110, 0, -.8]],
}, {
  id: 'piramidi', theme: 'egypt', seed: 613, speed: [14.6, 19.6], gap: [19.5, 16.6], hard: .9, pad: true, outfit: 'esploratore', blocks: ['scarabeo', 'vaso', 'sarcofago'],
  segs: [['dunes', 82, 1, 0.5], ['colonnade', 87, -1, -0.7], ['sphinx', 92, -1, 0.8], ['tomb', 83, 1, 0, 0.5], ['dunes', 88, 1, -0.6], ['colonnade', 93, -1, 0.7], ['sphinx', 84, -1, 0.8], ['tomb', 89, 1, -0.6], ['colonnade', 94, -1, 0.7], ['dunes', 85, 1, 0.8], ['tomb', 90, -1, 0, 0.5], ['sphinx', 95, -1, 0.6], ['dunes', 86, 1, 0.7], ['colonnade', 104, 0, -0.8]],
}, {
  id: 'ghiaccio', theme: 'ice', seed: 727, speed: [15.0, 20.2], gap: [20, 16.8], hard: .9, pad: true, outfit: 'polare', blocks: ['pupazzo', 'cubo', 'slitta'],
  segs: [['snow', 82, -1, 0.5], ['floes', 87, -1, -0.7], ['icecave', 92, 1, 0.8], ['village', 83, -1, 0, 0.5], ['snow', 88, 1, -0.6], ['floes', 93, -1, 0.7], ['icecave', 84, 1, 0.8], ['village', 89, -1, -0.6], ['floes', 94, -1, 0.7], ['snow', 85, -1, 0.8], ['village', 90, -1, 0, 0.5], ['icecave', 95, 1, 0.6], ['snow', 86, -1, 0.7], ['floes', 104, 0, -0.8]],
}, {
  id: 'vulcano', theme: 'volcano', seed: 839, speed: [15.4, 20.8], gap: [20.2, 16.9], hard: .9, pad: true, outfit: 'pompiere', blocks: ['masso', 'barile', 'carrello'],
  segs: [['basalt', 82, 1, 0.5], ['chains', 87, 1, -0.7], ['mine', 92, -1, 0.8], ['forge', 83, -1, 0, 0.5], ['basalt', 88, 1, -0.6], ['chains', 93, -1, 0.7], ['mine', 84, 1, 0.8], ['forge', 89, 1, -0.6], ['chains', 94, -1, 0.7], ['basalt', 85, -1, 0.8], ['forge', 90, 1, 0, 0.5], ['mine', 95, -1, 0.6], ['basalt', 86, 1, 0.7], ['chains', 91, -1, -0.8], ['forge', 104, 0, 0.6]],
}, {
  id: 'neon', theme: 'city', seed: 953, speed: [15.8, 21.4], gap: [20.5, 17], hard: .9, pad: true, outfit: 'skater', blocks: ['idrante', 'robot', 'cono'],
  segs: [['street', 82, 1, 0.5], ['billboard', 87, -1, -0.7], ['tunnel', 92, 1, 0.8], ['roofs', 83, 1, 0, 0.5], ['street', 88, -1, -0.6], ['billboard', 93, 1, 0.7], ['tunnel', 84, -1, 0.8], ['roofs', 89, -1, -0.6], ['billboard', 94, 1, 0.7], ['street', 85, -1, 0.8], ['roofs', 90, -1, 0, 0.5], ['tunnel', 95, 1, 0.6], ['street', 86, -1, 0.7], ['billboard', 91, 1, -0.8], ['roofs', 104, 0, 0.6]],
}, {
  id: 'tempesta', theme: 'storm', seed: 1069, speed: [16.2, 22], gap: [20.8, 17.2], hard: .9, pad: true, outfit: 'cavaliere', blocks: ['nuvoletta', 'armatura', 'cristallo'],
  segs: [['clouds', 82, 1, 0.5], ['skyway', 87, -1, -0.7], ['rainbow', 92, -1, 0.8], ['keep', 83, 1, 0, 0.5], ['clouds', 88, -1, -0.6], ['skyway', 93, 1, 0.7], ['rainbow', 84, -1, 0.8], ['keep', 89, -1, -0.6], ['skyway', 94, -1, 0.7], ['clouds', 85, -1, 0.8], ['keep', 90, 1, 0, 0.5], ['rainbow', 95, -1, 0.6], ['clouds', 86, 1, 0.7], ['skyway', 91, -1, -0.8], ['keep', 82, 1, 0.6], ['rainbow', 104, 0, 0.7]],
}];
const OUTFITS = {
  pellegrino: { coat: 0x4a6fdc, coat2: 0x3450b4, trim: 0xfff1d8, belt: 0xe23b2c, scarf: 0xe8402f, hat: 0xf0c468, hat2: 0xdca04a,
    skin: 0xffcba4, hair: 0x4a2f45, legs: 0xfff1d8, shoes: 0xc58f3a },
};

/* ================= TESTI ================= */
const STR = {
  it: { piramidi: 'Quadro 6: le piramidi nel deserto', ghiaccio: 'Quadro 7: il ghiacciaio dell\'aurora', vulcano: 'Quadro 8: il vulcano', neon: 'Quadro 9: la città al neon', tempesta: 'Quadro 10: il cielo in tempesta', mech1: 'Occhio: gli ostacoli si spostano!', mech2: 'La strada crolla: resta sul sicuro!', mech3: 'Vento e ghiaccio ti spostano!', mech4: 'Attento a cosa cade dall\'alto!', e1: 'Dal quadro 11 alcuni ostacoli cambiano corsia mentre arrivi: guarda dove vanno.', e2: 'Dal 21 pezzi di strada crepati crollano: salta il buco o corri sulla corsia intera.', e3: 'Dal 31 le frecce del vento ti spingono di una corsia e sul ghiaccio si scivola.', e4: 'Dal 41 chi ti insegue lancia ostacoli: il cerchio rosso mostra dove cadono.', dt: 'Tocca due volte lo schermo per mettere in pausa. La freccia tonda in alto ricomincia il quadro.', levels: 'Quadri', stage: 'Quadro', board: 'Classifica', boardSub: 'Vince chi arriva al quadro più lontano. A pari quadro contano le monete.', boardNone: 'Ancora nessuno in classifica: puoi essere il primo!', boardGuest: 'Per entrare in classifica serve un account: bastano un nickname e una password.', login: 'Accedi o crea un account', home: 'Torna in Home', first: 'Finisci prima il quadro precedente', loading: 'Carico…', locked: 'Bloccato', testOn: 'Modalità prova attiva', testOff: 'Modalità prova spenta', tempio: 'Quadro 1: il tempio sull\'acqua', spazio: 'Quadro 2: la stazione spaziale', dolci: 'Quadro 3: il regno dei dolci', abisso: 'Quadro 4: la città sommersa', castello: 'Quadro 5: il castello stregato', p: 'La pedana ti lancia in aria sopra il burrone. In volo puoi cambiare corsia.', next: 'Prossimo quadro', prevL: 'Quadro prima', nextL: 'Quadro dopo', play: 'Corri!', soon: 'Finisci un quadro per aprire il successivo.', paused: 'Pausa', resume: 'Riprendi',
    again: 'Ricomincia il quadro', settings: 'Impostazioni', quit: 'Torna al menu', language: 'Lingua', music: 'Musica', sfx: 'Effetti', on: 'Sì', off: 'No',
    how: 'Istruzioni', close: 'Chiudi', gotit: 'Ho capito!', best: n => 'Record: ' + n + ' monete',
    hl: 'Scorri per spostarti', hu: 'Scorri su: salta', hd: 'Scorri giù: abbassati', hr: 'Scorri per girare', win: 'Quadro superato!', lose: 'Preso!',
    s1: 'Arriva al traguardo', s2: n => 'Prendi ' + n + ' monete', s3: 'Non farti mai colpire', coins: 'Monete', road: 'Strada fatta', retry: 'Riprova', replay: 'Gioca ancora',
    magnet: 'Calamita', shield: 'Scudo', dash: 'Scatto!', double: 'Monete doppie', saved: 'Lo scudo ti ha salvato', nogl: 'Questo browser non riesce a mostrare il 3D.',
    i1: 'Scorri a destra o sinistra per cambiare corsia. Quando vedi le frecce sul pavimento, lo stesso gesto ti fa girare.', i2: 'Scorri su per saltare barriere basse, buchi e punte.', i3: 'Scorri giù per passare sotto corde e raggi. In aria ti fa scendere subito.',
    i4: 'Hai tre cuori. A ogni colpo chi ti insegue si avvicina, al terzo ti prende.', m: 'Attira le monete vicine per 9 secondi.', s: 'Ti salva da un colpo.', a: 'Per 4 secondi voli, giri da solo e travolgi tutto.', x: 'Ogni moneta vale due per 11 secondi.' },
  en: { piramidi: 'Stage 6: the desert pyramids', ghiaccio: 'Stage 7: the aurora glacier', vulcano: 'Stage 8: the volcano', neon: 'Stage 9: the neon city', tempesta: 'Stage 10: the storm sky', mech1: 'Watch out: obstacles move!', mech2: 'The road crumbles: stay on solid ground!', mech3: 'Wind and ice push you around!', mech4: 'Look out for things falling!', e1: 'From stage 11 some obstacles change lane as you come close: see where they are going.', e2: 'From 21 cracked pieces of road fall away: jump the gap or run on the solid lane.', e3: 'From 31 wind arrows push you one lane over, and ice makes you slide.', e4: 'From 41 your chaser throws obstacles: the red ring shows where they land.', dt: 'Tap the screen twice to pause. The round arrow at the top restarts the stage.', levels: 'Stages', stage: 'Stage', board: 'Leaderboard', boardSub: 'Whoever reaches the furthest stage wins. Coins break a tie.', boardNone: 'Nobody here yet: you can be the first!', boardGuest: 'You need an account to appear here: just a nickname and a password.', login: 'Log in or create an account', home: 'Back to Home', first: 'Finish the previous stage first', loading: 'Loading…', locked: 'Locked', testOn: 'Test mode on', testOff: 'Test mode off', tempio: 'Stage 1: the temple on the water', spazio: 'Stage 2: the space station', dolci: 'Stage 3: the land of sweets', abisso: 'Stage 4: the sunken city', castello: 'Stage 5: the haunted castle', p: 'The pad launches you over the gap. You can change lane in the air.', next: 'Next stage', prevL: 'Previous stage', nextL: 'Next stage', play: 'Run!', soon: 'Finish a stage to open the next one.', paused: 'Paused', resume: 'Resume',
    again: 'Restart the stage', settings: 'Settings', quit: 'Back to menu', language: 'Language', music: 'Music', sfx: 'Sounds', on: 'On', off: 'Off',
    how: 'How to play', close: 'Close', gotit: 'Got it!', best: n => 'Best: ' + n + ' coins',
    hl: 'Swipe to move', hu: 'Swipe up: jump', hd: 'Swipe down: slide', hr: 'Swipe to turn', win: 'Stage cleared!', lose: 'Caught!',
    s1: 'Reach the finish', s2: n => 'Collect ' + n + ' coins', s3: 'Never get hit', coins: 'Coins', road: 'Distance', retry: 'Try again', replay: 'Play again',
    magnet: 'Magnet', shield: 'Shield', dash: 'Dash!', double: 'Double coins', saved: 'The shield saved you', nogl: 'This browser cannot show 3D.',
    i1: 'Swipe left or right to change lane. When you see arrows on the floor, the same swipe turns the corner.', i2: 'Swipe up to jump low barriers, gaps and spikes.', i3: 'Swipe down to slide under ropes and beams. In the air it brings you down at once.',
    i4: 'You have three hearts. With each hit your chaser gets closer, at the third you are caught.', m: 'Pulls in nearby coins for 9 seconds.', s: 'Saves you from one hit.', a: 'For 4 seconds you fly, turn by yourself and smash through everything.', x: 'Every coin counts twice for 11 seconds.' },
  fr: { piramidi: 'Tableau 6 : les pyramides du désert', ghiaccio: 'Tableau 7 : le glacier des aurores', vulcano: 'Tableau 8 : le volcan', neon: 'Tableau 9 : la ville néon', tempesta: 'Tableau 10 : le ciel d\'orage', mech1: 'Attention : les obstacles bougent !', mech2: 'La route s\'effondre : reste sur le solide !', mech3: 'Le vent et la glace te poussent !', mech4: 'Attention à ce qui tombe !', e1: 'Dès le tableau 11, certains obstacles changent de couloir à ton approche : regarde où ils vont.', e2: 'Dès le 21, des morceaux de route fissurés s\'effondrent : saute le trou ou cours sur le couloir intact.', e3: 'Dès le 31, les flèches du vent te poussent d\'un couloir et la glace fait glisser.', e4: 'Dès le 41, ton poursuivant lance des obstacles : le cercle rouge montre où ils tombent.', dt: 'Touche l\'écran deux fois pour mettre en pause. La flèche ronde en haut recommence le tableau.', levels: 'Tableaux', stage: 'Tableau', board: 'Classement', boardSub: 'Celui qui atteint le tableau le plus loin gagne. À égalité, les pièces comptent.', boardNone: 'Personne pour l\'instant : tu peux être le premier !', boardGuest: 'Pour entrer au classement, il faut un compte : un pseudo et un mot de passe suffisent.', login: 'Se connecter ou créer un compte', home: 'Retour à l\'accueil', first: 'Termine d\'abord le tableau précédent', loading: 'Chargement…', locked: 'Verrouillé', testOn: 'Mode test activé', testOff: 'Mode test désactivé', tempio: 'Tableau 1 : le temple sur l\'eau', spazio: 'Tableau 2 : la station spatiale', dolci: 'Tableau 3 : le royaume des sucreries', abisso: 'Tableau 4 : la cité engloutie', castello: 'Tableau 5 : le château hanté', p: 'Le tremplin te lance au-dessus du vide. En vol, tu peux changer de couloir.', next: 'Tableau suivant', prevL: 'Tableau précédent', nextL: 'Tableau suivant', play: 'Cours !', soon: 'Termine un tableau pour ouvrir le suivant.', paused: 'Pause', resume: 'Reprendre',
    again: 'Recommencer le tableau', settings: 'Réglages', quit: 'Retour au menu', language: 'Langue', music: 'Musique', sfx: 'Effets', on: 'Oui', off: 'Non',
    how: 'Instructions', close: 'Fermer', gotit: 'Compris !', best: n => 'Record : ' + n + ' pièces',
    hl: 'Glisse pour te déplacer', hu: 'Glisse vers le haut : saute', hd: 'Glisse vers le bas : baisse-toi', hr: 'Glisse pour tourner', win: 'Tableau réussi !', lose: 'Attrapé !',
    s1: 'Arrive au bout', s2: n => 'Ramasse ' + n + ' pièces', s3: 'Ne te fais jamais toucher', coins: 'Pièces', road: 'Distance', retry: 'Réessayer', replay: 'Rejouer',
    magnet: 'Aimant', shield: 'Bouclier', dash: 'Sprint !', double: 'Pièces doubles', saved: 'Le bouclier t\'a sauvé', nogl: 'Ce navigateur ne peut pas afficher la 3D.',
    i1: 'Glisse à gauche ou à droite pour changer de couloir. Quand tu vois les flèches au sol, le même geste te fait tourner.', i2: 'Glisse vers le haut pour sauter barrières, trous et pointes.', i3: 'Glisse vers le bas pour passer sous les cordes et les rayons. En l\'air, tu redescends aussitôt.',
    i4: 'Tu as trois cœurs. À chaque coup ton poursuivant se rapproche, au troisième il t\'attrape.', m: 'Attire les pièces proches pendant 9 secondes.', s: 'Te sauve d\'un coup.', a: 'Pendant 4 secondes tu voles, tu tournes tout seul et tu renverses tout.', x: 'Chaque pièce compte double pendant 11 secondes.' },
};
const store = { get(k, d) { try { return localStorage.getItem('skappo-' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('skappo-' + k, v); } catch { /* niente */ } } };
// la lingua è quella di tutto il sito
const siteLang = l => { try { if (l) localStorage.setItem('ffr-language', l); return localStorage.getItem('ffr-language'); } catch (e) { return null; } };
let lang = siteLang() || 'it'; if (!STR[lang]) lang = 'it';
const T = k => STR[lang][k];
const $ = id => document.getElementById(id);

/* ================= UTILITÀ ================= */
const { PI, sin, cos, abs, min, max, floor, sqrt } = Math;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const ease = t => t * t * (3 - 2 * t);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const LANE = 1.75, HW = 2.9, JUMP_H = 2.0, JUMP_T = .6, JV = 4 * JUMP_H / JUMP_T, GR = 2 * JV / JUMP_T, SLIDE_T = .66, BEND = 3.1;

/* ================= SCENA ================= */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('fail').textContent = T('nogl'); $('fail').classList.remove('hidden'); throw e; }
let dpr = min(devicePixelRatio || 1, 2);
renderer.setPixelRatio(dpr);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const HAZE = 0xf7b48f;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x5b4a9c); scene.fog = new THREE.Fog(HAZE, 38, 120);
const camera = new THREE.PerspectiveCamera(66, 1, .1, 420);
const hemi = new THREE.HemisphereLight(0xffeedd, 0xc09fd0, 2.3); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffdcae, 2.2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 24, bottom: -12, near: 1, far: 70 }); sun.shadow.bias = -.0015; sun.shadow.normalBias = .07;
scene.add(sun, sun.target);

const ss = (a, b, v) => ease(clamp((v - a) / (b - a), 0, 1));
const ramp = new THREE.DataTexture(new Uint8Array(Array.from({ length: 64 }, (_, i) => { const v = 255 * ss(.4, .86, i / 63); return [v, v, v, 255]; }).flat()), 64, 1);
ramp.minFilter = ramp.magFilter = THREE.LinearFilter; ramp.needsUpdate = true;
// luce morbida, un filo di controluce sui bordi e, dove serve, un riflesso lucido
function soft(rim, gloss = 0, o = {}) {
  const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, ...o });
  m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', `vec3 vd = normalize(vViewPosition); float fr = 1. - clamp(dot(normal, vd), 0., 1.);
    outgoingLight += vec3(1., .72, .55) * fr * fr * fr * ${rim.toFixed(2)};
    outgoingLight += vec3(1., .95, .8) * pow(clamp(dot(normal, normalize(vd + normalize((viewMatrix * vec4(-.35, .8, .3, 0.)).xyz))), 0., 1.), 48.) * ${gloss.toFixed(2)};
    #include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'soft' + rim + '_' + gloss; return m;
}
const toon = soft(.32), toy = soft(.42, .28), gold = soft(.5, .9), ground = soft(0);
const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
const bubbleMat = (c, k) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(c) } },
  vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader: `uniform vec3 c;varying vec3 n,v;void main(){float d=abs(dot(normalize(n),normalize(v)));float g=smoothstep(.93,.97,dot(normalize(n),normalize(normalize(v)+vec3(-.7,.9,.2))));gl_FragColor=vec4(mix(c,vec3(1.),g*.8),pow(1.-d,2.2)*${k}+.07+g*.6);\n#include <colorspace_fragment>\n}` });

/* ================= COSTRUTTORE DI FORME =================
   Forme tonde o smussate, fuse in una mesh sola per pezzo di strada: una sola chiamata di disegno. */
function rev(fn, nu, nv) {                  // superficie chiusa attorno a un asse, normali continue
  const p = [], ix = [];
  for (let i = 0; i <= nv; i++) for (let j = 0; j < nu; j++) p.push(...fn(j / nu * PI * 2, i / nv));
  for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const k = (j + 1) % nu, a = i * nu + k, b = i * nu + j, c = b + nu, d = a + nu; ix.push(a, b, d, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  const n = g.attributes.normal; for (const o of [0, nv * nu]) { let x = 0, y = 0, z = 0; const q = o * 3; if (Math.hypot(p[q] - p[q + 3 * (nu >> 1)], p[q + 2] - p[q + 3 * (nu >> 1) + 2]) > 1e-4) continue; for (let j = 0; j < nu; j++) { x += n.getX(o + j); y += n.getY(o + j); z += n.getZ(o + j); } const l = Math.hypot(x, y, z) || 1; for (let j = 0; j < nu; j++) n.setXYZ(o + j, x / l, y / l, z / l); }
  return g;
}
const lin = (pts, nu) => rev((a, v) => { const [r, y] = pts[Math.round(v * (pts.length - 1))]; return [sin(a) * r, y, cos(a) * r]; }, nu, pts.length - 1);
const lat = (pts, nu = 22, nv = pts.length * 3) => { const c = new THREE.SplineCurve(pts.map(q => new THREE.Vector2(...q))); return rev((a, v) => { const q = c.getPoint(v), x = max(0, q.x); return [sin(a) * x, q.y, cos(a) * x]; }, nu, nv); };
const cylP = (t, b) => [[0, .5], [t * .8, .5], [t * .9, .497], [t, .47], [lerp(t, b, .08), .42], [lerp(t, b, .92), -.42], [b, -.47], [b * .9, -.497], [b * .8, -.5], [0, -.5]];
const sph = (nu, nv, f = () => 1) => rev((a, v) => { const t = v * PI, x = sin(t) * sin(a), y = cos(t), z = sin(t) * cos(a), k = .5 * f(x, y, z); return [x * k, y * k, z * k]; }, nu, nv);
const lumps = (seed, n, off, rad) => { const r = rng(seed), c = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), a = i * 2.4 + r() * .8; return [cos(a) * q * off, y * off, sin(a) * q * off, rad * (.8 + r() * .4)]; }); return (x, y, z) => { let m = .7; for (const [a, b, d, R] of c) { const t = x * a + y * b + z * d, D = t * t - off * off + R * R; if (D > 0) m = max(m, t + sqrt(D)); } return m; }; };
const P = {
  cyl: lin(cylP(.5, .5), 12), cyl6: new THREE.CylinderGeometry(.5, .5, 1, 9), tap: lin(cylP(.34, .5), 10), cone: lat([[0, .5], [.05, .46], [.25, .02], [.47, -.44], [.46, -.5], [0, -.5]], 18),
  half: lat([[0, .5], [.2, .46], [.38, .32], [.48, .1], [.5, 0], [0, 0]], 18, 14), ball: sph(15, 10), head: sph(28, 20), dot: sph(9, 6), puff: sph(18, 12, lumps(3, 15, .62, .5)), puff2: sph(18, 12, lumps(8, 18, .66, .44)),
  blob: sph(20, 12, (x, y, z) => 1 + .05 * sin(x * 4 + 1) * cos(z * 5) + .03 * sin(y * 7 + x * 3)), rock: sph(16, 11, (x, y, z) => .96 + .09 * sin(x * 3.1 + 2) * cos(y * 3.7) + .07 * sin(z * 4.3 + x * 2)),
  torus: new THREE.TorusGeometry(.5, .12, 9, 26), arc: new THREE.TorusGeometry(.5, .17, 12, 22, PI), smile: new THREE.TorusGeometry(.5, .12, 6, 14, PI).rotateZ(PI),
  leaf: sph(4, 4), ring: new THREE.TorusGeometry(.5, .028, 8, 44), dish: lat([[0, -.1], [.3, .0], [.5, .24], [.48, .27], [.28, .06], [0, -.02]], 18, 12),
  gem: (() => { const g = lin([[0, .5], [.26, .2], [.32, -.3], [.2, -.5]], 6).toNonIndexed(); g.computeVertexNormals(); g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i)); return g; })(),
  // tetto giapponese: falde curve e angoli all'insù
  roof: rev((a, v) => { const t = min(1, v / .8), c = abs(cos(a)), d = abs(sin(a)), sq = 1 / max(c, d), co = (sq - 1) / .414, w = v > .8 ? lerp(.5, 0, (v - .8) / .2) : .06 + .44 * t, up = v > .8 ? (v < .85 ? 1 : 0) : 1; const y = v > .8 ? -.5 + co * .2 * up - .06 * up : .5 - 1.0 * (1 - (1 - t) ** 1.9) + co * .2 * t ** 4; return [sin(a) * sq * w, y, cos(a) * sq * w]; }, 32, 12),
  roof6: lat([[0, .5], [.08, .42], [.2, .02], [.4, -.28], [.52, -.32], [.5, -.42], [.3, -.44], [0, -.44]], 14, 9),
  // trave del portale, incurvata verso l'alto alle estremità
  beam: rev((a, v) => { const q = clamp((v - .03) / .94, 0, 1), k = v === 0 || v === 1 ? 0 : 1, f = t => Math.sign(t) * abs(t) ** .45 * .5 * k, x = .5 - q; return [x, -f(sin(a)) + 1.15 * abs(x * 2) ** 3.2, f(cos(a))]; }, 16, 24),
  rope: rev((a, v) => { const x = .5 - clamp((v - .02) / .96, 0, 1), k = v === 0 || v === 1 ? 0 : 1, f = 1 - (x * 2) ** 2, R = (.2 + .17 * f) * k * (1 + .17 * abs(cos((a + x * 34) * 1.5))); return [x * 5.3, -sin(a) * R - .24 * f, cos(a) * R]; }, 12, 60),
};
const boxes = new Map();
function rbox(w, h, d) {
  const key = [w, h, d].map(v => v.toFixed(2)).join(); let g = boxes.get(key); if (g) return g;
  const H = [w / 2, h / 2, d / 2], o = [w, h, d].sort((a, b) => a - b), plain = o[1] < .16 || o[0] < .13, R = min(.13, o[0] * .45), p = [], n = [], ix = [], cut = d > 3.5 ? Math.ceil(d / 2) : 1, ax = k => { const mid = k === 2 && cut > 1 ? Array.from({ length: cut - 1 }, (_, i) => -H[2] + d * (i + 1) / cut) : []; return plain ? [-H[k], ...mid, H[k]] : [-H[k], -H[k] + R, ...mid, H[k] - R, H[k]]; };
  for (let a = 0; a < 3; a++) for (const sg of [-1, 1]) { const u = (a + 1) % 3, v = (a + 2) % 3, b = p.length / 3, U = ax(u), W = ax(v), N = W.length;
    for (let i = 0; i < U.length; i++) for (let j = 0; j < N; j++) { const q = [0, 0, 0], m = [0, 0, 0]; q[a] = sg * H[a]; q[u] = U[i]; q[v] = W[j]; if (plain) { m[a] = sg; p.push(...q); n.push(...m); continue; } const c = q.map((t, k) => clamp(t, -(H[k] - R), H[k] - R)), e = q.map((t, k) => t - c[k]), l = Math.hypot(...e); p.push(...c.map((t, k) => t + e[k] / l * R)); n.push(...e.map(t => t / l)); }
    for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < N - 1; j++) { const A = b + i * N + j, B = A + N, C = A + 1, D = B + 1; sg > 0 ? ix.push(A, B, C, B, D, C) : ix.push(A, C, B, B, C, D); } }
  g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); boxes.set(key, g); return g;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), N3 = new THREE.Matrix3(), C1 = new THREE.Color(), C2 = new THREE.Color();
class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  // shade: quanto scurire la base, oppure (se è un colore) la tinta della base
  add(geo, col, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, shade = .8) {
    const bx = geo === 'box', g = bx ? rbox(sx, sy, sz) : P[geo] || geo, hy = bx ? sy : 1;
    M4.compose(V1.set(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), bx ? V2.set(1, 1, 1) : V2.set(sx, sy, sz)); N3.getNormalMatrix(M4);
    C1.set(col); shade > 1 ? C2.set(shade) : C2.copy(C1).multiplyScalar(shade);
    const p = g.attributes.position, n = g.attributes.normal, v = V3, o = this.p.length / 3, ix = g.index.array;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const k = clamp(v.y / hy + .5, 0, 1);
      v.applyMatrix4(M4); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(N3).normalize(); this.n.push(v.x, v.y, v.z);
      this.c.push(lerp(C2.r, C1.r, k), lerp(C2.g, C1.g, k), lerp(C2.b, C1.b, k));
    }
    for (let i = 0; i < ix.length; i++) this.i.push(ix[i] + o);
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
    return g;
  }
  // piega tutto lungo la curva del tratto e divide in blocchi, così si disegna solo quello che si vede
  bake(S, mat, cast, uv) {
    const bins = new Map(), { p, n, i: ix } = this;
    for (let k = 0; k < ix.length; k += 3) { const b = floor(-(p[ix[k] * 3 + 2] + p[ix[k + 1] * 3 + 2] + p[ix[k + 2] * 3 + 2]) / 3 / 17); let a = bins.get(b); if (!a) bins.set(b, a = []); a.push(ix[k], ix[k + 1], ix[k + 2]); }
    for (let k = 0; k < p.length; k += 3) { const q = along(S, -p[k + 2]), c = cos(q.a), d = sin(q.a), x = p[k], nx = n[k], nz = n[k + 2]; p[k] = q.x + c * x; p[k + 2] = q.z + d * x; n[k] = nx * c - nz * d; n[k + 2] = nx * d + nz * c; }
    const A = { position: new THREE.Float32BufferAttribute(p, 3), normal: new THREE.Float32BufferAttribute(n, 3), color: new THREE.Float32BufferAttribute(this.c, 3) }; if (uv) A.uv = new THREE.BufferAttribute(uv, 2);
    return [...bins.values()].map(a => { const g = new THREE.BufferGeometry(), bb = new THREE.Box3(); for (const k in A) g.setAttribute(k, A[k]); g.setIndex(a); for (const v of a) bb.expandByPoint(V3.fromArray(p, v * 3)); g.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); g.boundingBox = bb; const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = mat !== glow; m.matrixAutoUpdate = false; return m; });
  }
  mesh(mat = toon, cast = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = mat !== glow; return m; }
}
const part = fn => { const b = new Batch(); fn(b); return b.mesh(toy); };

/* ================= CIELO E ACQUA ================= */
const canvas2d = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const sky = new THREE.Mesh(new THREE.CylinderGeometry(300, 300, 260, 64, 1, true), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: canvas2d(4096, 1024, (g, w, h) => {
  const r = rng(5), hz = h * .8, A = 1.81, gr = g.createLinearGradient(0, 0, 0, hz);
  [[0, '#6a5bb0'], [.32, '#a873b8'], [.6, '#ee8f9d'], [.82, '#ffbd92'], [1, '#ffe3b3']].forEach(q => gr.addColorStop(...q)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.translate(w * .5, hz - 128); g.scale(1, A); let q = g.createRadialGradient(0, 0, 30, 0, 0, 420); q.addColorStop(0, '#fff6d2'); q.addColorStop(.16, '#ffe2a0bb'); q.addColorStop(.45, '#ffcf9444'); q.addColorStop(1, '#ffcf9400'); g.fillStyle = q; g.fillRect(-430, -430, 860, 860); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.restore();
  const cloud = (x, y, k) => { const n = 7 + floor(r() * 5), pts = Array.from({ length: n }, (_, i) => { const t = i / (n - 1) * 2 - 1; return [t * 82 * k, (1 - t * t) * -9 * k * (r() + .3), (10 + 21 * (1 - t * t) * (.6 + r() * .6)) * k]; });
    for (const [c, dy, m] of [['#d98db3', 4, 1], ['#ffc3b4', 0, .97], ['#ffe6d2', -5, .8]]) { g.fillStyle = c; g.save(); g.translate(x, y); g.scale(1, A * .8); g.beginPath(); g.rect(-130 * k, -90 * k, 260 * k, 90 * k + 8 * k + dy * .3 * k); g.clip(); for (const [px, py, pr] of pts) { g.beginPath(); g.arc(px, py + dy * k * .6, pr * m, 0, 7); g.fill(); } g.restore(); } };
  g.filter = 'blur(1.5px)'; for (let i = 0; i < 24; i++) { let x = (i + r() * .7) / 24 * w; if (abs(x - w / 2) < 170) continue; cloud(clamp(x, 180, w - 180), 330 + r() * 300, .55 + r() * .9); }
  [[96, '#dd8fae', 3], [64, '#b973a6', 5], [34, '#8f5b9c', 9]].forEach(([a, c, f], i) => { const top = hz - a * 1.4, m = g.createLinearGradient(0, top, 0, hz); m.addColorStop(0, c); m.addColorStop(1, '#ffc9a4'); g.fillStyle = m; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) { const t = x / w * PI * 2; g.lineTo(x, hz - a * (.75 + .3 * sin(t * f + i) + .2 * sin(t * f * 2 + i * 2) + .08 * sin(t * f * 5))); } g.lineTo(w, h); g.fill(); });
  for (const fx of [.3, .8]) { const x = fx * w, y = hz, m = g.createLinearGradient(0, y - 230, 0, y); m.addColorStop(0, '#9a68ae'); m.addColorStop(1, '#f3b3a6'); const side = k => { g.bezierCurveTo(x + k * 60, y - 190, x + k * 170, y - 40, x + k * 430, y); }; g.fillStyle = m; g.beginPath(); g.moveTo(x - 430, y); g.bezierCurveTo(x - 170, y - 40, x - 60, y - 190, x - 34, y - 232); g.quadraticCurveTo(x, y - 222, x + 34, y - 232); side(1); g.fill();
    g.fillStyle = '#fff2ea'; g.beginPath(); g.moveTo(x - 34, y - 232); g.quadraticCurveTo(x, y - 222, x + 34, y - 232); g.quadraticCurveTo(x + 58, y - 190, x + 88, y - 146); g.quadraticCurveTo(x + 62, y - 160, x + 50, y - 138); g.quadraticCurveTo(x + 30, y - 172, x + 12, y - 126); g.quadraticCurveTo(x - 10, y - 172, x - 34, y - 134); g.quadraticCurveTo(x - 58, y - 164, x - 88, y - 146); g.quadraticCurveTo(x - 58, y - 190, x - 34, y - 232); g.fill(); }
  g.filter = 'none'; const f = g.createLinearGradient(0, hz - 70, 0, hz + 10); f.addColorStop(0, '#f7b48f00'); f.addColorStop(1, '#f7b48f'); g.fillStyle = f; g.fillRect(0, hz - 70, w, h);
}) }));
sky.position.y = 76; sky.renderOrder = -2; scene.add(sky);
const waterU = { t: { value: 0 }, haze: { value: new THREE.Color(HAZE) }, a: { value: new THREE.Color(0x4cc4bd) }, b: { value: new THREE.Color(0x23899c) }, sc: { value: new THREE.Color().setRGB(1, .72, .42) }, sk: { value: 1 } };
const water = new THREE.Mesh(new THREE.PlaneGeometry(560, 560).rotateX(-PI / 2), new THREE.ShaderMaterial({ uniforms: waterU,
  vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `precision highp float;uniform float t;uniform vec3 haze,a,b,sc;uniform float sk;varying vec3 w;
  void main(){vec2 d=w.xz-cameraPosition.xz;float D=length(d);vec2 p=w.xz;
   float s=sin(p.x*.22+t*.35+sin(p.y*.17)*2.)*sin(p.y*.19-t*.28);
   float n=sin(p.x*1.05+sin(p.y*.8+t*.9)*1.4+t*.5)*sin(p.y*1.7-t*1.1+sin(p.x*.55-t*.3)*1.6);
   float near=1.-smoothstep(12.,55.,D);
   vec3 c=mix(b,a,.5+.5*s);c+=vec3(.5,.42,.36)*smoothstep(.72,.98,n)*near*.55;c+=a*.18*smoothstep(-.2,.7,n)*near;
   float ang=d.x/max(-d.y,.01),sun=d.y<0.?exp(-ang*ang*9.):0.;
   float g=sin(p.x*2.1+t*1.3+sin(p.y*.9)*2.)*sin(p.y*2.9-t*2.1);
   c=mix(c,sc,sk*sun*(.25+.55*smoothstep(.1,.75,g))*smoothstep(2.,30.,D));
   c=mix(c,haze,smoothstep(20.,125.,D)*.96);gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }` })); water.position.y = -2.4; scene.add(water);
// pavimenti disegnati: assi, lastre, sentiero (un riquadro = 5,8 metri)
const floorTex = {}; {
  const mk = fn => { const t = canvas2d(1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
  const wood = (cross, base) => mk((g, w, h) => { const r = rng(cross ? 21 : 22), n = cross ? 10 : 9, z = w / n; g.fillStyle = '#a8623c'; g.fillRect(0, 0, w, h); if (cross) { g.translate(w, 0); g.rotate(PI / 2); }
    for (let i = 0; i < n; i++) { const cuts = cross ? [0, w] : [0, (.25 + r() * .5) * w, w]; for (let k = 0; k < cuts.length - 1; k++) { const y0 = cuts[k] + 2, y1 = cuts[k + 1] - 2, x = i * z + 2, l = r(); g.fillStyle = base[floor(l * base.length)]; g.beginPath(); g.roundRect(x, y0, z - 4, y1 - y0, 12); g.fill(); g.save(); g.clip(); g.lineCap = 'round';
      for (let q = 0; q < 9; q++) { const a = x + r() * z, m = r() * 9 - 4; g.strokeStyle = r() < .5 ? '#b56d3f33' : '#fff0cf2e'; g.lineWidth = 1.5 + r() * 4; g.beginPath(); g.moveTo(a, y0); g.bezierCurveTo(a + m, lerp(y0, y1, .3), a - m, lerp(y0, y1, .7), a + m, y1); g.stroke(); } g.fillStyle = '#ffffff24'; g.fillRect(x, y0, 5, y1 - y0); g.restore(); } } });
  floorTex.hall = wood(false, ['#eeb079', '#f0b780', '#e8a872', '#f3bd88']); floorTex.bridge = wood(true, ['#efae78', '#e9a670', '#f4ba86']);
  floorTex.torii = floorTex.garden = mk((g, w, h) => { const r = rng(31); g.fillStyle = '#a7b08c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const y = i * h / 6, H = h / 6, o = r() * 200, e = [0]; while (e.at(-1) < w - 330) e.push(e.at(-1) + 190 + r() * 130); e.push(w); for (let k = 0; k < e.length - 1; k++) for (const wr of [0, -w]) { const x = e[k] + o + wr, W = e[k + 1] - e[k]; g.fillStyle = ['#e6dcea', '#ddd2e4', '#ece2ea', '#d8cfe2'][(k * 3 + i * 5) % 4]; g.beginPath(); g.roundRect(x + 5, y + 5, W - 10, H - 10, 34); g.fill(); g.save(); g.clip(); g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(x + W * .4, y + 26, W * .42, 16, 0, 0, 7); g.fill(); g.fillStyle = '#9a8cb422'; g.beginPath(); g.ellipse(x + W * .5, y + H, W * .6, 26, 0, 0, 7); g.fill(); g.restore(); } } });
  floorTex.bamboo = mk((g, w, h) => { const r = rng(41); g.fillStyle = '#ecd9a6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = ['#e2cb92', '#f6e8bf', '#d9c088'][i % 3]; g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 5, 0, 7); g.fill(); }
    for (let i = 0; i < 12; i++) { const x = ((i % 3) + .5) * w / 3 + (r() - .5) * 60, y = (floor(i / 3) + .5) * h / 4 + (r() - .5) * 30, a = 105 + r() * 35, b = 78 + r() * 20, t = r() - .5; for (const [c, d] of [['#cdb57d', 7], ['#cfc6c4', 0]]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + d, a, b, t, 0, 7); g.fill(); } g.fillStyle = '#ffffff50'; g.beginPath(); g.ellipse(x - 8, y - 14, a * .72, b * .55, t, 0, 7); g.fill(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = ['#a9bd5c', '#c7b04e'][i % 2]; g.beginPath(); g.ellipse(r() * w, r() * h, 15, 4, r() * 6, 0, 7); g.fill(); } });
}
{
  const mk = fn => { const t = canvas2d(1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
  floorTex.dock = () => mk((g, w, h) => { g.fillStyle = '#8b8fd0'; g.fillRect(0, 0, w, h); const R = (x, y, a, b, q, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); };
    for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { const x = i * w / 3, y = k * h / 4, a = w / 3, b = h / 4; R(x + 7, y + 7, a - 14, b - 14, 34, ['#cdd1f6', '#c2c7f1', '#d6d9fa'][(i + k * 2) % 3]); R(x + 22, y + 20, a - 44, 22, 11, '#e6e8ff'); if ((i + k) % 3 === 0) { for (let q = 0; q < 4; q++) R(x + 80, y + 92 + q * 28, a - 160, 13, 7, '#a5aae0'); } else for (const [u, v] of [[36, 60], [a - 52, 60], [36, b - 44], [a - 52, b - 44]]) R(x + u, y + v, 16, 16, 8, '#a5aae0'); }
    for (const x of [w / 3, w * 2 / 3]) R(x - 5, 0, 10, h, 0, '#63e6ff'); });
  floorTex.neon = floorTex.rings = () => mk((g, w, h) => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, '#5a45c8'); q.addColorStop(.5, '#7a5be8'); q.addColorStop(1, '#5a45c8'); g.fillStyle = q; g.fillRect(0, 0, w, h); const c = 8, a = w / c;
    for (let i = -1; i <= c; i++) for (let k = 0; k <= c; k++) { const x = (i + (k % 2 ? .5 : 0) + .5) * a, y = k * a; g.beginPath(); for (let u = 0; u < 6; u++) g.lineTo(x + sin(u * PI / 3) * a * .5, y + cos(u * PI / 3) * a * .5 * 1.1); g.closePath(); g.fillStyle = ['#ffffff12', '#ffffff24', '#2b1c8a22'][((i + 9) * 5 + (k % c) * 3) % 3]; g.fill(); g.strokeStyle = '#b9a3ff66'; g.lineWidth = 5; g.stroke(); }
    for (const x of [w / 3, w * 2 / 3]) for (let k = 0; k < 4; k++) { g.fillStyle = '#7df3ff'; g.beginPath(); g.roundRect(x - 7, k * h / 4 + 40, 14, h / 4 - 80, 7); g.fill(); } });
  floorTex.moon = () => mk((g, w, h) => { const r = rng(61); g.fillStyle = '#cfc0ee'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = ['#c0afe4', '#dccff6', '#b8a6de'][i % 3]; g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 7, 0, 7); g.fill(); }
    for (let i = 0; i < 13; i++) { const x = 90 + r() * (w - 180), y = 80 + r() * (h - 160), a = 26 + r() * 56; for (const [c, dy, k] of [['#e9dffc', 7, 1.16], ['#a995d6', 0, 1], ['#b9a7e2', 8, .8]]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + dy, a * k, a * k * .8, 0, 0, 7); g.fill(); } } });
}
const floorMat = k => { let t = floorTex[k]; if (typeof t === 'function') { const f = t; t = f(); for (const q in floorTex) if (floorTex[q] === f) floorTex[q] = t; } return floorMat[k] ||= soft(0, 0, { map: t }); };
const halo = new THREE.PointsMaterial({ size: 3.4, map: canvas2d(64, 64, g => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#ffb45c88'); q.addColorStop(.4, '#ff9a4a33'); q.addColorStop(1, '#ff8a4000'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
let halos = [];

let cosmos = null; function makeCosmos() {
  const G0 = new THREE.Group(), tx = canvas2d(4096, 2048, (g, w, h) => {
    const r = rng(12), q = g.createLinearGradient(0, 0, 0, h); [[0, '#1c1458'], [.36, '#3a2391'], [.5, '#7a3fb8'], [.6, '#4b2a9e'], [1, '#170f4c']].forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, w, h);
    const puff = (x, y, R, c, a) => { for (const o of [-w, 0, w]) { const k = g.createRadialGradient(x + o, y, 0, x + o, y, R); k.addColorStop(0, c + a); k.addColorStop(1, c + '00'); g.fillStyle = k; g.fillRect(x + o - R, y - R, R * 2, R * 2); } };
    for (let i = 0; i < 90; i++) { const x = r() * w, y = h * (.47 + .11 * sin(x / w * PI * 4)) + (r() - .5) * 430; puff(x, y, 120 + r() * 320, ['#ff5fc4', '#5f8bff', '#ff9a6a', '#8f5cff', '#48d8ff'][i % 5], ['2a', '22', '1c'][i % 3]); }
    for (let i = 0; i < 1500; i++) { const a = r(); g.fillStyle = ['#ffffff', '#bfe6ff', '#ffd9f2', '#fff0bd'][i % 4] + (a < .7 ? '99' : 'ff'); g.beginPath(); g.arc(r() * w, r() * h, a < .7 ? .8 + r() : 1.6 + r() * 1.7, 0, 7); g.fill(); }
    for (let i = 0; i < 46; i++) { const x = r() * w, y = h * (.2 + r() * .5), R = 9 + r() * 15; puff(x, y, R * 1.3, '#ffffff', '66'); g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, e = k % 2 ? R * .1 : R; g.lineTo(x + sin(a) * e, y + cos(a) * e); } g.fill(); }
  });
  const sk = new THREE.Mesh(new THREE.SphereGeometry(330, 40, 24), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false })); sk.renderOrder = -3; G0.add(sk);
  const planet = (x, y, z, R, cols, ring, seed) => { const t = canvas2d(512, 256, (g, w, h) => { const r = rng(seed); g.fillStyle = cols[0]; g.fillRect(0, 0, w, h); for (let k = 0; k < 40; k++) { g.fillStyle = cols[floor(r() * cols.length)]; const y0 = r() * h, H = 6 + r() * 34; g.beginPath(); g.moveTo(0, y0); for (let a = 0; a <= w; a += 16) g.lineTo(a, y0 + sin(a / w * PI * 4 + k) * 5); for (let a = w; a >= 0; a -= 16) g.lineTo(a, y0 + H + sin(a / w * PI * 6 + k) * 4); g.fill(); } });
    const m = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), new THREE.MeshToonMaterial({ map: t, gradientMap: ramp, fog: false })); m.position.set(x, y, z); m.rotation.set(.3, 1, .3); m.renderOrder = -2; const at = new THREE.Mesh(new THREE.SphereGeometry(R * 1.05, 32, 22), bubbleMat(cols[0], '.8')); m.add(at);
    if (ring) for (const [a, b, c, o] of [[1.35, 1.62, 0xffe1b0, .85], [1.68, 1.95, 0xff9fd0, .6], [1.99, 2.06, 0xffffff, .6]]) { const q = new THREE.Mesh(new THREE.RingGeometry(R * a, R * b, 72), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, transparent: true, opacity: o, fog: false })); q.rotation.set(PI / 2 - .25, .2, 0); m.add(q); } G0.add(m); };
  planet(-50, 62, -245, 40, ['#ffb35c', '#ff8f5a', '#ffd48a', '#ff7a6b', '#ffe6b0'], true, 3); planet(235, 40, -90, 34, ['#58d9d0', '#3bb3c9', '#8cf0dc', '#2f8fbf'], false, 5); planet(-245, 48, -70, 30, ['#ff8ac4', '#ff6aa8', '#ffb3da', '#d95ac0'], false, 7); planet(110, 95, -230, 11, ['#e6defa', '#c9bdf0'], false, 9); planet(60, 55, 245, 38, ['#8f7bff', '#6a5ce8', '#b9a6ff'], true, 11);
  scene.add(G0); return G0;
}
const THEME = {
  temple: { fog: 0xf7b48f, near: 38, far: 120, bg: 0x5b4a9c, hemi: [0xffeedd, 0xc09fd0, 2.3], sun: [0xffdcae, 2.2], dust: 0xffb7cb, edge: 0x4a3565, dark: 0x4a3565, wall: [0xc53528, 0x4a3565, 0xfff4e0, 0xe0301f, 0xffc53d], wet: [0xffffff, 0x9be6dc], step: 0xffe9cf },
  space: { fog: 0x6a3cb4, near: 45, far: 150, bg: 0x1c1458, hemi: [0xf1ecff, 0x9a7fe6, 2.25], sun: [0xffeedd, 2.1], dust: 0xbff4ff, edge: 0x4a3fa8, dark: 0x3b3190, wall: [0xe9ebff, 0x4a3fa8, 0x2c2178, 0x6ff3ff, 0xffd84a], wet: [0x7df3ff, 0xff8be0], step: 0xbff4ff },
};

/* ================= PEZZI DI SCENOGRAFIA ================= */
const COL = { red: 0xec4a38, red2: 0xc53528, dark: 0x4a3565, gold: 0xffc94a, teal: 0x3a93a0, teal2: 0x2b7486, wood: 0xe8a56c, wood2: 0xd48d58, stone: 0xd3cbe0, stone2: 0xaaa1c4, white: 0xfff4e0, moss: 0xa4cf5c, moss2: 0x82b34c, pink: 0xffd0dc, pink2: 0xffbccd, bark: 0x7d5060, bam: 0xb5de68, bam2: 0x86bd54, straw: 0xf0cf7c };
function toriiGate(b, z, w = 7.4, h = 5.6, c = COL.red) {
  for (const s of [-1, 1]) { b.add('cyl', c, s * w / 2, h / 2 - .4, z, .52, h + .8, .52); b.add('cyl', COL.dark, s * w / 2, .1, z, .74, .7, .74); }
  b.add('box', c, 0, h - 1.15, z, w + 1.2, .34, .34); b.add('beam', c, 0, h, z, w + 2.1, .38, .5); b.add('beam', COL.dark, 0, h + .3, z, w + 2.7, .3, .78);
  b.add('box', COL.dark, 0, h - .57, z, .74, .92, .2); b.add('box', COL.gold, 0, h - .57, z + .09, .5, .68, .1);
}
const lanB = lat([[0, .3], [.3, .3], [.44, .26], [.47, .16], [.36, .08], [.24, .3], [.2, .7], [.26, .98], [.44, 1.08], [.42, 1.2], [0, 1.2]].reverse(), 12, 18);
function lantern(b, e, x, y, z, s = 1) {
  b.add('cyl', COL.stone2, x, y + .1 * s, z, 1.0 * s, .22 * s, 1.0 * s); b.add(lanB, COL.stone, x, y - .06 * s, z, s, s, s, 0, 0, 0, 1);
  e.add('cyl', 0xffe08a, x, y + 1.38 * s, z, .54 * s, .5 * s, .54 * s, 0, 0, 0, .9); for (let k = 0; k < 4; k++) b.add('cyl6', COL.stone, x + sin(k * PI / 2 + .78) * .28 * s, y + 1.38 * s, z + cos(k * PI / 2 + .78) * .28 * s, .1 * s, .5 * s, .1 * s);
  b.add('roof6', COL.stone, x, y + 1.82 * s, z, 1.3 * s, .6 * s, 1.3 * s); b.add('ball', COL.stone, x, y + 2.18 * s, z, .2 * s, .28 * s, .2 * s); halos.push(x, y + 1.4 * s, z);
}
const papG = lat([[.2, .5], [.34, .45], [.45, .3], [.5, .08], [.5, -.08], [.45, -.3], [.34, -.45], [.2, -.5]], 14, 9);
function paper(b, e, x, y, z, s = 1, c = 0xff8a4c) { b.add('cyl', COL.dark, x, y + .46 * s, z, .36 * s, .1 * s, .36 * s); e.add(papG, c, x, y, z, .8 * s, .9 * s, .8 * s, 0, 0, 0, 0xffc874); b.add('cyl', COL.dark, x, y - .46 * s, z, .36 * s, .1 * s, .36 * s); b.add('cone', COL.gold, x, y - .72 * s, z, .13 * s, .4 * s, .13 * s); halos.push(x, y, z); }
function island(b, r, x, z, w) { b.add('rock', COL.stone2, x, -2.4, z, w * 1.1, 1.5, w * .95, 0, r() * 3); b.add('blob', COL.moss, x, -1.8, z, w, 1.6, w * .86, 0, r() * 3, 0, 0x4f8f55);
  for (let i = 0; i < 5; i++) { const a = r() * 6.28, d = r() * w * .3, gx = x + cos(a) * d, gz = z + sin(a) * d; for (let k = -1; k <= 1; k++) b.add('leaf', COL.moss, gx + k * .12, -.92, gz, .1, .6, .1, 0, a, k * -.35, 0x5f9d50); } }
function cherry(b, r, x, z, s = 1) {
  const y = -1.3; b.add('tap', COL.bark, x, y + 1.5 * s, z, .62 * s, 3.4 * s, .62 * s, 0, 0, .07); b.add('tap', COL.bark, x + .6 * s, y + 3 * s, z, .32 * s, 2 * s, .32 * s, 0, 0, -.7); b.add('tap', COL.bark, x - .6 * s, y + 3 * s, z + .2, .32 * s, 2 * s, .32 * s, .2, 0, .7);
  const a = r() * 6; [[0, 5.0, 0, 3.1], [1.35, 4.15, 0, 2.5], [1.35, 4.35, 2.1, 2.4], [1.4, 4.05, 4.2, 2.6]].forEach(([d, h, t, w], i) => b.add(i % 2 ? 'puff2' : 'puff', i % 2 ? COL.pink : COL.pink2, x + cos(a + t) * d * s, y + h * s, z + sin(a + t) * d * s, w * s, w * .8 * s, w * s, 0, a + i, 0, 0xef7fa3));
}
function bambooStalk(b, r, x, z) { const h = 6.5 + r() * 4, t = (r() - .5) * .12, c = r() < .5 ? COL.bam : COL.bam2, n = 5; for (let k = 0; k < n; k++) { const y = -2.4 + h * (k + .5) / n; b.add('cyl6', c, x + t * y, y, z, .24, h / n - .03, .24, 0, 0, -t, .7); b.add('cyl6', COL.bam, x + t * (y + h / n / 2), y + h / n / 2, z, .3, .12, .3); } for (let k = 0; k < 9; k++) { const a = r() * 6.28, q = h - 2.4 - r() * 3.4; b.add('leaf', COL.bam, x + t * q + cos(a) * .5, q, z + sin(a) * .5, 1.25, .07, .3, 0, -a, -.45 - r() * .3, 0x6fae4c); } }
function pagoda(b, e, x, z) {
  b.add('rock', COL.stone2, x, -2.3, z, 15, 2.4, 14); b.add('blob', COL.moss2, x, -1.6, z, 13, 1.6, 12, 0, 0, 0, 0x4f8f55); let y = -.9;
  for (let k = 0; k < 5; k++) { const w = 6.4 - k * .85; b.add('box', COL.red, x, y + 1, z, w * .72, 2, w * .72); for (const a of [0, 1, 2, 3]) e.add('box', 0xffd58a, x + sin(a * PI / 2) * w * .365, y + 1, z + cos(a * PI / 2) * w * .365, w * .34, 1, .06, 0, a * PI / 2); b.add('roof', COL.teal, x, y + 2.4, z, w * 1.35, 1.25, w * 1.35, 0, 0, 0, .7); y += 2.6; }
  b.add('cyl', COL.gold, x, y + 1.4, z, .22, 3.4, .22); for (let k = 0; k < 4; k++) b.add('cyl', COL.gold, x, y + .8 + k * .5, z, .8 - k * .12, .1, .8 - k * .12);
}

const SP = { hull: 0xf2f3ff, hull2: 0xb4b9ea, dk: 0x4a3fa8, cy: 0x74f4ff, mg: 0xff74d4, or: 0xffa040, ye: 0xffdc5a, rock: 0xb09be0, rock2: 0x6a52b4, gr: 0x9cf06a };
function gems(e, x, y, z, k, c = SP.cy, c2 = 0x4a6bff) { e.add('gem', c, x, y + .62 * k, z, .95 * k, 1.7 * k, .95 * k, 0, .3, .05, c2); e.add('gem', c, x - .42 * k, y + .36 * k, z + .1, .6 * k, 1.05 * k, .6 * k, 0, 1, .5, c2); e.add('gem', c, x + .42 * k, y + .4 * k, z - .05, .62 * k, 1.15 * k, .62 * k, .1, 2, -.45, c2); }
function asteroid(b, e, r, x, y, z, k) { const a = r() * 6; b.add('rock', SP.rock, x, y, z, k, k * .78, k * .9, r() * .4, a, r() * .4, SP.rock2); for (let i = 0; i < 3; i++) { const t = a + i * 2; b.add('cyl', SP.rock2, x + cos(t) * k * .22, y + k * .335, z + sin(t) * k * .2, k * .2, .1, k * .17); } if (r() < .6) gems(e, x + (r() - .5) * k * .3, y + k * .3, z, .5 + k * .12, r() < .5 ? SP.cy : SP.mg, r() < .5 ? 0x4a6bff : 0x9b4dff); }
function satellite(b, e, x, y, z, k, t) { b.add('box', SP.hull, x, y, z, 1.3 * k, 1.3 * k, 1.6 * k, 0, t); b.add('cyl', SP.or, x, y + .8 * k, z, .5 * k, .4 * k, .5 * k); b.add('dish', SP.hull, x, y + 1.3 * k, z, 1.7 * k, 1.5 * k, 1.7 * k, -.5, t, 0); for (const s of [-1, 1]) { const c = cos(t), d = -sin(t); b.add('cyl6', SP.hull2, x + c * s * 1.1 * k, y, z + d * s * 1.1 * k, .14 * k, 1 * k, .14 * k, 0, t, PI / 2); for (const q of [2.1, 3.7]) { b.add('box', 0x3f63e8, x + c * s * q * k, y, z + d * s * q * k, 1.45 * k, .12, 1.5 * k, .3, t, 0, .9); e.add('box', 0x9fd0ff, x + c * s * q * k, y + .05, z + d * s * q * k, 1.3 * k, .06, .07, .3, t); } } e.add('dot', SP.mg, x, y - .75 * k, z, .3 * k, .3 * k, .3 * k); }
function station(b, e, x, y, z, k) { b.add('cyl', SP.hull, x, y, z, 3 * k, 6 * k, 3 * k); b.add('half', SP.hull2, x, y + 3 * k, z, 3 * k, 2.4 * k, 3 * k); b.add('ring', SP.hull, x, y + .5 * k, z, 12 * k, 12 * k, 22 * k, PI / 2); for (let i = 0; i < 4; i++) b.add('cyl', SP.hull2, x, y + .5 * k, z, .6 * k, 11.6 * k, .6 * k, 0, i * PI / 4, PI / 2); for (let i = 0; i < 12; i++) { const a = i * PI / 6; e.add('dot', i % 2 ? SP.cy : SP.ye, x + cos(a) * 6.35 * k, y + .5 * k, z + sin(a) * 6.35 * k, .5 * k, .5 * k, .5 * k); } for (const h of [-1.6, 1.9]) e.add('cyl', SP.cy, x, y + h * k, z, 3.06 * k, .3 * k, 3.06 * k); b.add('cone', SP.or, x, y + 5.3 * k, z, .3 * k, 2.6 * k, .3 * k); }
function ringGate(b, e, z, D, c, c2 = SP.hull) { b.add('ring', c2, 0, 1.9, -z, D, D, D * 1.5); e.add('ring', c, 0, 1.9, -z, D * .965, D * .965, D * .6); for (let k = 0; k < 6; k++) { const a = k * PI / 3 + PI / 6; b.add('ball', SP.or, cos(a) * D / 2, 1.9 + sin(a) * D / 2, -z, .7, .7, .8); } }
function spaceSide(S, b, e, r, K) {
  const both = fn => { fn(-1); fn(1); }, s0 = S.i ? HW : -16, len = S.L - HW - s0, mid = -(S.L - HW + s0) / 2, neon = K === 'dock' ? SP.cy : K === 'moon' ? SP.ye : K === 'rings' ? SP.or : SP.mg;
  both(k => { e.add('box', neon, k * 3.0, .12, mid, .14, .14, len); });
  if (S.i === 0) ringGate(b, e, 13, 10, SP.mg);
  if (K === 'dock') { for (let s = HW + 2, i = 0; s < S.L - 4; s += 6, i++) { b.add('ring', SP.hull, 0, 1.7, -s, 9.6, 9.6, 22); e.add('ring', i % 2 ? SP.cy : SP.mg, 0, 1.7, -s, 9.1, 9.1, 7);
      if (s < S.L - 11) both(k => { const m = -(s + 3); if ((i + k + 9) % 5 === 0) return; b.add('box', SP.hull, k * 3.9, .55, m, .5, 1.5, 5.3); b.add('box', SP.dk, k * 4.05, 2.2, m, .3, 1.9, 5.3); e.add('box', 0x9ad4ff, k * 3.9, 2.2, m, .1, 1.2, 2.1, 0, 0, 0, 0x5a6bff); e.add('box', 0x9ad4ff, k * 3.9, 2.2, m + 1.9, .1, 1.2, .9, 0, 0, 0, 0x5a6bff); b.add('box', SP.hull, k * 3.75, 3.5, m, .6, .7, 5.3, 0, 0, k * .45); b.add('cyl', SP.or, k * 3.62, 1.05, m, .16, 5.2, .16, PI / 2); }); } }
  if (K === 'neon') { for (let s = HW + 4; s < S.L - 5; s += 5) both(k => { b.add('cyl', SP.dk, k * 3.15, .5, -s, .3, 1.3, .3); e.add('ball', SP.cy, k * 3.15, 1.25, -s, .42, .42, .42); halos.push(k * 3.15, 1.25, -s); }); both(k => e.add('box', SP.cy, k * 3.15, .75, mid, .07, .07, len)); }
  if (K === 'rings') for (let s = HW + 3, i = 0; s < S.L - 9; s += 7, i++) ringGate(b, e, s, 10.4, [SP.or, SP.mg, SP.cy][i % 3]);
  if (K === 'moon') for (let s = 10; s < S.L - 10; s += 6.5) both(k => { b.add('rock', SP.rock, k * 7.6, -2.2, -s, 9.5, 4.6, 9, r() * .2, r() * 6, 0, SP.rock2); const q = r(); if (q < .5) gems(e, k * (4.9 + r()), -.3, -s, 1 + r() * .8, q < .25 ? SP.cy : SP.mg, q < .25 ? 0x4a6bff : 0x9b4dff); else if (q < .72) { b.add('cyl', SP.hull2, k * 6, .3, -s, .24, 1.8, .24); b.add('dish', SP.hull, k * 6, 1.6, -s, 2.4, 2, 2.4, -.5, k * .6, 0); e.add('dot', SP.or, k * 6, 2.1, -s, .3, .3, .3); } else { b.add('half', 0x8fe8d8, k * 6.6, -.2, -s, 3.6, 3.4, 3.6, 0, 0, 0, 0x4a9fd0); b.add('torus', SP.hull, k * 6.6, -.1, -s, 3.7, 3.7, 2.4, PI / 2); e.add('dot', SP.ye, k * 6.6, 1.7, -s, .4, .4, .4); } });
  else for (let s = 12; s < S.L - 12; s += 9) both(k => { if (r() < .75) asteroid(b, e, r, k * (9 + r() * 9), -4 + r() * 8, -s - r() * 4, 2 + r() * 3.4); });
  if (S.i % 3 === 1) satellite(b, e, 11, 3.2, -S.L * .55, 1.1, .6); if (S.i % 3 === 2) satellite(b, e, -12, 4.4, -S.L * .4, 1.2, -.5); if (S.i % 3 === 0) station(b, e, S.i % 2 ? 23 : -23, 3, -S.L * .6, 1.25);
}
const rocketG = lat([[0, .5], [.05, .46], [.13, .32], [.17, .12], [.17, -.2], [.13, -.42], [.1, -.44], [0, -.44]], 26, 30);
function spaceEnd(b, e, r, L) {
  const s = L - 8, z = -(L + 14); ringGate(b, e, s, 10.8, SP.ye, SP.ye); for (let i = -5; i <= 5; i++) for (let k = 0; k < 2; k++) b.add('box', (i + k) % 2 ? 0xffffff : SP.dk, i * .52, .02, -(s + k * .52), .52, .05, .52);
  b.add('cyl', SP.hull2, 0, -.8, z, 24, 1.5, 24); b.add('cyl', SP.hull, 0, -.1, z, 21, .3, 21); e.add('ring', SP.cy, 0, .06, z, 17, 17, 4, PI / 2); b.add('cyl', SP.dk, 0, .3, z, 7, .7, 7);
  b.add(rocketG, SP.hull, 0, 8.4, z, 16, 16, 16, 0, 0, 0, .86); b.add(lat([[0, .5], [.05, .46], [.115, .35], [.12, .345], [0, .345]], 26, 18), 0xff5a4a, 0, 8.5, z, 16.4, 16.4, 16.4); b.add('torus', 0xff5a4a, 0, 4.3, z, 5.2, 5.2, 3, PI / 2); b.add('torus', SP.or, 0, 9.4, z + 2.55, 2.2, 2.2, 1.6); e.add('ball', 0x9be8ff, 0, 9.4, z + 2.5, 1.9, 1.9, .5, 0, 0, 0, 0x4a7bff); e.add('ball', 0x9be8ff, 0, 6.6, z + 2.6, 1, 1, .4, 0, 0, 0, 0x4a7bff);
  for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; b.add('ball', 0xff5a4a, sin(a) * 3.2, 2.4, z + cos(a) * 3.2, .6, 4.6, 3, 0, a, 0); } b.add('tap', SP.dk, 0, 1.2, z, 3.4, 1.3, 3.4); for (const k of [-1, 1]) { station(b, e, k * 19, 2, z - 6, 1); b.add('cyl', SP.or, k * 7, 5, z, .5, 10, .5); for (let q = 0; q < 5; q++) b.add('box', SP.hull2, k * 7, 1.4 + q * 2, z, 1.2, .24, 1.2); b.add('cyl', SP.or, k * 5, 8, z, .3, 4.4, .3, 0, 0, PI / 2); e.add('ball', SP.mg, k * 7, 10.3, z, .7, .7, .7); }
}

/* ================= QUADRI 3, 4 E 5: DOLCI, ABISSO, CASTELLO ================= */
P.brick = new THREE.BoxGeometry(1, 1, 1); P.twig = new THREE.CylinderGeometry(.32, .5, 1, 7, 1); P.lip = new THREE.TorusGeometry(.5, .12, 5, 12);
P.arch = new THREE.TorusGeometry(.5, .075, 12, 34, PI);
const PI2 = PI * 2, both = fn => { fn(-1); fn(1); };
const every = (S, from, step, fn, end = 10) => { for (let s = from, i = 0; s < S.L - end; s += step, i++) fn(s, i); };
const span = S => { const s0 = S.i ? HW : -16; return [S.L - HW - s0, -(S.L - HW + s0) / 2]; };   // lunghezza e centro del tratto
const checker = (b, L, c1, c2) => { for (let i = -5; i <= 5; i++) for (let k = 0; k < 2; k++) b.add('box', (i + k) % 2 ? c1 : c2, i * .52, .02, -(L - 8 + k * .52), .52, .05, .52); };

/* ---- dolci ---- */
const CA = { pink: 0xff8fc4, pink2: 0xf0609f, cream: 0xfff3e0, mint: 0x9ff0d0, mint2: 0x55c9a4, choc: 0x9a5a3a, choc2: 0x6b3a28, dough: 0xf3bd76, dough2: 0xd18a48, red: 0xff4d62, lemon: 0xffe272, lilac: 0xc9a4ff, sky: 0x8fd6ff };
const SWEET = [CA.pink, CA.mint, CA.lemon, CA.lilac, CA.sky];
function cane(b, x, y, z, h, f, c = CA.red) { const n = Math.ceil(h / .38); for (let i = 0; i < n; i++) b.add('cyl6', i % 2 ? 0xffffff : c, x, y + (i + .5) * h / n, z, .34, h / n + .02, .34, 0, 0, 0, .9); for (let i = 0; i <= 8; i++) { const a = PI - i / 8 * PI * 1.05; b.add('dot', (i + n) % 2 ? 0xffffff : c, x + f * (.5 + .5 * cos(a)), y + h + .5 * sin(a), z, .36, .36, .36, 0, 0, 0, .9); } }
function lolly(b, x, y, z, k, c) { b.add('cyl6', 0xffffff, x, y + 1.3 * k, z, .16 * k, 2.6 * k, .16 * k); b.add('cyl', c, x, y + 3.2 * k, z, 2 * k, .42 * k, 2 * k, PI / 2, 0, 0, 1); for (const d of [1.35, .7]) b.add('torus', 0xffffff, x, y + 3.2 * k, z + .17 * k, d * k, d * k, 1.1 * k, 0, 0, 0, 1); b.add('dot', 0xffffff, x, y + 3.2 * k, z + .2 * k, .24 * k, .24 * k, .14 * k); }
function gelato(b, x, y, z, k, c, c2) { b.add('cone', CA.dough, x, y + .9 * k, z, 1.3 * k, 1.9 * k, 1.3 * k, PI, 0, 0, CA.dough2); b.add('puff', c, x, y + 2.15 * k, z, 1.6 * k, 1.4 * k, 1.6 * k); b.add('puff2', c2, x, y + 3.05 * k, z, 1.25 * k, 1.15 * k, 1.25 * k); b.add('ball', CA.red, x, y + 3.75 * k, z, .4 * k, .4 * k, .4 * k); }
function macaron(b, x, y, z, k, c) { b.add('ball', c, x, y + .3 * k, z, 1.7 * k, .72 * k, 1.7 * k); b.add('cyl', CA.cream, x, y + .56 * k, z, 1.56 * k, .24 * k, 1.56 * k); b.add('ball', c, x, y + .82 * k, z, 1.7 * k, .72 * k, 1.7 * k); }
function cupcake(b, x, y, z, k, c, w = CA.sky) { b.add('tap', w, x, y + .42 * k, z, 1.35 * k, .85 * k, 1.35 * k, PI, 0, 0, .85); b.add('puff', c, x, y + 1.05 * k, z, 1.65 * k, .95 * k, 1.65 * k); b.add('puff2', c, x, y + 1.5 * k, z, 1.1 * k, .8 * k, 1.1 * k); b.add('ball', CA.red, x, y + 1.95 * k, z, .36 * k, .36 * k, .36 * k); }
function donutArch(b, r, s, c) { b.add('arch', CA.dough, 0, -.7, -s - .15, 16, 16, 15, 0, 0, 0, CA.dough2); b.add('arch', c, 0, -.62, -s + .3, 16.1, 16.1, 12, 0, 0, 0, .92); for (let i = 0; i < 26; i++) { const a = .12 + r() * (PI - .24), R = 8.05 + (r() - .5) * 1.1; b.add('dot', [0xffffff, CA.lemon, CA.sky, CA.mint, CA.red][i % 5], cos(a) * R, -.62 + sin(a) * R, -s + 1.12, .15, .46, .15, 0, 0, r() * 6); } }
function creamIsle(b, r, x, z, w, c = 0xffd9ea) { b.add('puff', c, x, -2.3, z, w, w * .42, w * .9, 0, r() * 6, 0, 0xffa8cf); b.add('puff2', 0xffffff, x + w * .22, -1.9, z + w * .1, w * .55, w * .3, w * .5, 0, r() * 6, 0, 0xffd0e6); }
function sweetBit(b, r, x, z) { const q = r(), c = SWEET[floor(r() * 5)], d = SWEET[floor(r() * 5)]; if (q < .24) lolly(b, x, -1.2, z, 1 + r() * .5, c); else if (q < .46) gelato(b, x, -1.2, z, .95 + r() * .4, c, d); else if (q < .66) { macaron(b, x, -1, z, 1.3, c); macaron(b, x + .2, .3, z, 1.15, d); macaron(b, x - .1, 1.5, z, 1, CA.cream); } else if (q < .84) cupcake(b, x, -1, z, 1.6 + r() * .5, c, d); else { cane(b, x - .5, -1.2, z, 3.4, 1); cane(b, x + .6, -1.2, z - .3, 2.4, -1, CA.mint2); } }
function candySide(S, b, e, r, K) {
  const [len, mid] = span(S); both(k => b.add('box', K === 'choco' ? CA.cream : K === 'wafer' ? CA.choc : 0xffffff, k * 2.98, .06, mid, .3, .3, len));
  if (S.i === 0) donutArch(b, r, -12, CA.pink);
  if (K === 'wafer') every(S, HW + 2, 4.6, (s, i) => both(k => cane(b, k * 3.35, -.4, -s, 2.7 + (i % 2) * .5, -k, i % 2 ? CA.red : CA.mint2)), 5);
  if (K === 'choco') every(S, HW + 2, 3.2, (s, i) => both(k => { b.add('puff', i % 2 ? CA.cream : CA.pink, k * 3.3, .15, -s, 1, .8, 1); b.add('ball', CA.red, k * 3.3, .6, -s, .32, .32, .32); }), 5);
  if (K === 'donut') every(S, HW + 5, 13, (s, i) => donutArch(b, r, s, [CA.pink, CA.choc, CA.mint, CA.lilac][i % 4]), 12);
  if (K === 'gummy') every(S, HW + 2, 2.6, (s, i) => both(k => b.add('half', SWEET[(i + (k > 0 ? 2 : 0)) % 5], k * 3.35, -.1, -s, 1.15, 1.35, 1.15, 0, 0, 0, .75)), 5);
  every(S, 11, 8.5, s => both(k => { const x = k * (7.4 + r() * 1.5); creamIsle(b, r, x, -s, 7.5); sweetBit(b, r, x, -s); if (r() < .6) creamIsle(b, r, k * (15 + r() * 7), -s - 3, 9, 0xe6fff4); }));
  if (S.i % 3 === 1) gelato(b, -20, -2, -S.L * .55, 4, CA.mint, CA.pink); if (S.i % 3 === 2) cupcake(b, 20, -2, -S.L * .5, 7, CA.pink, CA.lemon);
}
function candyEnd(b, e, r, L) {
  const z = -(L + 14); donutArch(b, r, L - 8, CA.lemon); checker(b, L, 0xffffff, CA.pink2); b.add('cyl', 0xffffff, 0, -.6, z, 25, 1.2, 25);
  for (const [R, y, h, c] of [[15, 1.5, 3.2, CA.pink], [10.5, 4.6, 3, CA.cream], [6.4, 7.4, 2.7, CA.mint]]) { b.add('cyl', c, 0, y, z, R, h, R); const n = floor(R * 2); for (let i = 0; i < n; i++) { const a = i / n * PI2; b.add('ball', 0xffffff, sin(a) * R * .49, y + h * .46, z + cos(a) * R * .49, 1.2, 1, 1.2); if (i % 3 === 0) b.add('ball', CA.red, sin(a) * R * .49, y + h * .46 + .62, z + cos(a) * R * .49, .5, .5, .5); } }
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI2, x = sin(a) * 2, q = z + cos(a) * 2; b.add('cyl', SWEET[i], x, 9.6, q, .34, 1.8, .34); e.add('leaf', 0xffe27a, x, 10.9, q, .4, .9, .4, 0, 0, 0, 0xff8a3a); halos.push(x, 10.9, q); }
  both(k => { lolly(b, k * 9.5, 0, z + 4, 2, k > 0 ? CA.sky : CA.lemon); cane(b, k * 6.4, 0, z + 8.6, 4.6, -k); });
}

/* ---- abisso ---- */
const SE = { sand: 0xf3dfae, marble: 0xeaf3f0, marble2: 0x9cc7cf, rock: 0x4c8fa8, rock2: 0x23577e, or: 0xff8a4c, pink: 0xff7fb0, ye: 0xffd658, vio: 0xb583ff, gr: 0x5fd08a, gr2: 0x1f8a78, wood: 0xcf9a68, wood2: 0x7a5140, gold: 0xffcf52, cy: 0x9ff6ff };
const REEF = [SE.or, SE.pink, SE.ye, SE.vio, 0xff5f6e];
function coral(b, r, x, y, z, k, c) { const a0 = r() * 6; for (let i = 0; i < 6; i++) { const a = a0 + i * 1.05, t = i ? .5 : 0, h = (1.5 + r() * .9) * k, dx = cos(a) * sin(t) * h * .5, dz = sin(a) * sin(t) * h * .5; b.add('twig', c, x + dx, y + cos(t) * h * .5, z + dz, .42 * k, h, .42 * k, sin(a) * t, 0, -cos(a) * t, .6); const tx = x + dx * 2, ty = y + cos(t) * h, tz = z + dz * 2; b.add('dot', 0xffffff, tx, ty, tz, .34 * k, .34 * k, .34 * k); b.add('twig', c, tx + cos(a + 1) * .2 * k, ty - .2 * k, tz + sin(a + 1) * .2 * k, .26 * k, .8 * k, .26 * k, .3, 0, -.5); } }
function tubes(b, r, x, y, z, k, c) { for (let i = 0; i < 4; i++) { const a = i * 1.6 + r(), h = (1 + r() * 1.5) * k, px = x + cos(a) * .45 * k, pz = z + sin(a) * .45 * k; b.add('cyl6', c, px, y + h / 2, pz, .55 * k, h, .55 * k, 0, 0, 0, .55); b.add('lip', c, px, y + h, pz, .56 * k, .56 * k, .8 * k, PI / 2, 0, 0, 1); b.add('cyl6', SE.rock2, px, y + h, pz, .4 * k, .06, .4 * k); } }
function weed(b, r, x, z, h) { const n = floor(h / .8), p = r() * 6; for (let i = 0; i < n; i++) b.add('leaf', SE.gr, x + sin(i * .8 + p) * .28, -2.2 + (i + .5) * .8, z, .62 - i * .02, 1.25, .16, 0, p, cos(i * .8 + p) * .4, SE.gr2); }
function column(b, x, y, z, h, cap = true) { b.add('box', SE.marble2, x, y + .15, z, 1.25, .35, 1.25); b.add('cyl', SE.marble, x, y + h / 2, z, .8, h, .8, 0, 0, 0, SE.marble2); for (let k = 0; k < 6; k++) b.add('cyl6', SE.marble2, x + cos(k * PI / 3) * .37, y + h / 2, z + sin(k * PI / 3) * .37, .1, h * .92, .1); if (cap) { b.add('torus', SE.gold, x, y + h - .12, z, .86, .86, 1, PI / 2); b.add('box', SE.marble, x, y + h + .15, z, 1.3, .35, 1.3); } else b.add('rock', SE.marble, x, y + h, z, .82, .5, .82); }
function medusa(b, e, r, x, y, z, k, c) { e.add('half', c, x, y, z, 1.7 * k, 1.5 * k, 1.7 * k, 0, 0, 0, 0xffffff); for (let i = 0; i < 6; i++) { const a = i * 1.05; e.add('leaf', c, x + cos(a) * .5 * k, y - .75 * k, z + sin(a) * .5 * k, .12 * k, (1.5 + r()) * k, .12 * k, 0, 0, (r() - .5) * .3, 0xffffff); } halos.push(x, y, z); }
function fish(b, x, y, z, k, c, a) { const d = cos(a), f = -sin(a); b.add('ball', c, x, y, z, 1.1 * k, .75 * k, .42 * k, 0, a, 0, 0xffffff); b.add('cone', c, x - d * .68 * k, y, z - f * .68 * k, .7 * k, .5 * k, .14 * k, 0, a, -PI / 2, 1); b.add('box', 0xffffff, x + d * .08 * k, y, z + f * .08 * k, .13 * k, .7 * k, .44 * k, 0, a); for (const s of [-1, 1]) b.add('dot', 0x20142e, x + d * .36 * k + f * -s * .15 * k, y + .1 * k, z + f * .36 * k + d * s * .15 * k, .13 * k, .13 * k, .1 * k); }
function reef(b, e, r, x, z, w) { b.add('rock', SE.rock, x, -2.5, z, w, 2.4, w * .9, 0, r() * 6, 0, SE.rock2); const c = REEF[floor(r() * 5)], d = REEF[floor(r() * 5)], q = r(); if (q < .45) coral(b, r, x, -1.5, z, 1.3 + r() * .7, c); else if (q < .7) tubes(b, r, x, -1.5, z, 1.3, c); else { b.add('puff', c, x, -.9, z, 2.6, 1.8, 2.6, 0, r() * 6, 0, .55); } tubes(b, r, x + w * .28, -1.7, z + 1, .7, d); coral(b, r, x - w * .27, -1.7, z - .8, .75, d); }
function seaSide(S, b, e, r, K) {
  const [len, mid] = span(S); both(k => b.add('box', K === 'wreck' ? SE.wood2 : SE.marble, k * 2.98, .05, mid, .32, .3, len));
  if (S.i === 0) { both(k => { column(b, k * 3.8, -.3, 12, 6); reef(b, e, r, k * 8, 8, 7); }); b.add('box', SE.marble, 0, 6.4, 12, 9.6, .8, 1.5); b.add('cone', SE.gold, 0, 7.3, 12, 1.4, 1.2, 1); }
  if (K === 'ruins') every(S, HW + 2, 5.5, (s, i) => { both(k => { const br = (i * 3 + k + 7) % 5 === 0; column(b, k * 3.75, -.3, -s, br ? 2.2 + r() * 1.5 : 6, !br); }); if (i % 3 === 0) { b.add('box', SE.marble, 0, 6.35, -s, 9.2, .6, 1.2); b.add('box', SE.gold, 0, 6.35, -s + .58, 8, .16, .1); } }, 6);
  if (K === 'wreck') every(S, HW + 3, 5, (s, i) => { b.add('arch', SE.wood, 0, -.8, -s, 14, 15.5, 7, 0, 0, 0, 0xe0ae7c); if (i % 2) both(k => { b.add('cyl', SE.wood2, k * 3.6, .8, -s - 2.5, .9, 1.2, .9); for (const y of [.45, 1.15]) b.add('torus', SE.gold, k * 3.6, y, -s - 2.5, .9, .9, .7, PI / 2); }); });
  if (K === 'coral') every(S, HW + 2, 3.4, s => both(k => { const q = r(), c = REEF[floor(r() * 5)]; if (q < .45) coral(b, r, k * 3.9, -.7, -s, .75 + r() * .4, c); else if (q < .75) tubes(b, r, k * 3.8, -.7, -s, .7, c); else b.add('puff', c, k * 3.8, -.2, -s, 1.3, 1, 1.3, 0, 0, 0, .6); }), 5);
  if (K === 'kelp') every(S, 8, 1.9, (s, i) => both(k => { weed(b, r, k * (4 + r() * 1.3), -s, 6 + r() * 4); if (i % 2) weed(b, r, k * (6 + r() * 3), -s, 7 + r() * 5); if (i % 5 === 2) medusa(b, e, r, k * (4.3 + r()), 2.6 + r() * 2, -s, .8, i % 2 ? 0xff9fe0 : SE.cy); }), 8);
  if (K !== 'kelp') every(S, 11, 9, s => both(k => { reef(b, e, r, k * (8 + r() * 2), -s, 6.5); if (r() < .4) medusa(b, e, r, k * (9 + r() * 5), 4 + r() * 4, -s - 4, 1.2, r() < .5 ? 0xff9fe0 : SE.cy); }));
  every(S, 14, 16, s => { const k = r() < .5 ? -1 : 1, c = REEF[floor(r() * 5)], a = r() < .5 ? .4 : 2.7; for (let i = 0; i < 6; i++) fish(b, k * (7 + r() * 5), 2 + r() * 3.5, -s - r() * 5, .7 + r() * .4, c, a); });
}
function seaEnd(b, e, r, L) {
  const z = -(L + 15); both(k => column(b, k * 3.9, -.3, -(L - 8), 6.6)); b.add('box', SE.gold, 0, 7.1, -(L - 8), 9.8, .7, 1.5); checker(b, L, 0xffffff, 0x2f9fc0);
  b.add('box', SE.marble, 0, -.6, z + 1, 25, 1.2, 20); for (let k = 0; k < 4; k++) b.add('box', SE.marble2, 0, .12 + k * .24, z + 8.6 - k * .7, 11, .26, 1);
  b.add('box', SE.marble, 0, 4, z - 1, 14, 6.6, 8); for (let i = 0; i < 6; i++) column(b, -6.4 + i * 2.56, 1, z + 5, 6.4); b.add('box', SE.marble, 0, 8, z + 2, 15.4, 1, 9.5); b.add('half', SE.gold, 0, 8.4, z, 10, 9, 10, 0, 0, 0, 0xe08a2c); b.add('ball', SE.gold, 0, 13.2, z, 1, 1, 1); b.add('cone', SE.gold, 0, 14.4, z, .6, 2, .6); e.add('box', SE.cy, 0, 3.4, z + 3.1, 2.6, 5, .2); halos.push(0, 3.4, z + 4);
  both(k => { b.add('cyl', SE.marble, k * 9.6, 5, z, 3, 10, 3, 0, 0, 0, SE.marble2); b.add('cone', SE.gold, k * 9.6, 11.6, z, 3.7, 3.6, 3.7, 0, 0, 0, 0xe08a2c); for (const y of [4, 7]) e.add('ball', 0xffe9a0, k * 9.6, y, z + 1.45, .8, 1.3, .3); reef(b, e, r, k * 9, z + 10, 5); });
}

/* ---- castello ---- */
const CS = { st: 0xa3a9cf, st2: 0x565c92, dk: 0x3a3a6e, or: 0xff9a3a, or2: 0xe0582c, gr: 0x8dff9a, vio: 0x9a6be0, red: 0xd63a5a, gold: 0xffcf5e, bone: 0xf4efe0, wood: 0x8a5a4c, bark: 0x4d3f63, iron: 0x3d3f68, flame: 0xffd76a };
function candle(b, e, x, y, z, h = .6, k = 1) { b.add('cyl6', CS.bone, x, y + h / 2, z, .2 * k, h, .2 * k); e.add('leaf', 0xfff0a8, x, y + h + .2 * k, z, .2 * k, .44 * k, .2 * k, 0, 0, 0, CS.or); halos.push(x, y + h + .2, z); }
function pumpkin(b, e, x, y, z, k, face = 1) { for (let i = 0; i < 8; i++) { const a = i * PI / 4; b.add('ball', CS.or, x + sin(a) * .36 * k, y + .55 * k, z + cos(a) * .32 * k, .72 * k, 1.1 * k, .72 * k, 0, 0, 0, CS.or2); } b.add('tap', 0x6f9a4a, x, y + 1.15 * k, z, .24 * k, .4 * k, .24 * k, 0, 0, .3); if (face) { for (const s of [-1, 1]) e.add('gem', 0xfff0a0, x + s * .24 * k, y + .68 * k, z + .65 * k, .34 * k, .32 * k, .14 * k, 0, 0, 0, 0xffb03a); e.add('smile', 0xffd76a, x, y + .5 * k, z + .66 * k, .58 * k, .42 * k, .5 * k); } }
function tomb(b, x, y, z, k, a = 0) { b.add('box', CS.st, x, y + .55 * k, z, 1.05 * k, 1.1 * k, .36 * k, 0, a, 0, CS.st2); b.add('cyl', CS.st, x, y + 1.1 * k, z, 1.05 * k, .36 * k, 1.05 * k, PI / 2, 0, a, 1); b.add('box', CS.st2, x, y + .1 * k, z, 1.35 * k, .24 * k, .62 * k, 0, a); b.add('box', CS.st2, x, y + 1.05 * k, z + .19 * k, .14 * k, .6 * k, .06, 0, a); b.add('box', CS.st2, x, y + 1.13 * k, z + .19 * k, .42 * k, .14 * k, .06, 0, a); }
function deadTree(b, r, x, y, z, k) { b.add('tap', CS.bark, x, y + 1.9 * k, z, .9 * k, 4 * k, .9 * k, 0, 0, .1); for (let i = 0; i < 6; i++) { const a = i * 1.1 + r(), t = .7 + r() * .4, h = (1.6 + r()) * k, y0 = y + (2.4 + i * .28) * k; b.add('tap', CS.bark, x + cos(a) * sin(t) * h * .5, y0 + cos(t) * h * .5, z + sin(a) * sin(t) * h * .5, .32 * k, h, .32 * k, sin(a) * t, 0, -cos(a) * t); b.add('tap', CS.bark, x + cos(a) * sin(t) * h, y0 + cos(t) * h + .3 * k, z + sin(a) * sin(t) * h, .16 * k, .9 * k, .16 * k, sin(a + 1) * .4, 0, -cos(a + 1) * .4); } }
function torch(b, e, x, y, z) { b.add('cone', CS.iron, x, y, z, .42, .7, .42, PI); e.add('leaf', 0xfff0a8, x, y + .65, z, .46, 1.05, .46, 0, 0, 0, 0xff6a2a); halos.push(x, y + .6, z); }
function tower(b, e, x, y, z, k, h) { b.add('cyl', CS.st, x, y + h / 2, z, 4 * k, h, 4 * k, 0, 0, 0, CS.st2); b.add('cyl', CS.st2, x, y + h, z, 4.7 * k, .8 * k, 4.7 * k); b.add('cone', CS.vio, x, y + h + 3 * k, z, 5 * k, 5.6 * k, 5 * k, 0, 0, 0, 0x55389c); b.add('ball', CS.gold, x, y + h + 5.9 * k, z, .5 * k, .5 * k, .5 * k); for (let i = 0; i < 4; i++) for (const a of [0, 1.57, 3.14, 4.71]) e.add('ball', CS.flame, x + sin(a) * 1.96 * k, y + h * (.3 + i * .18), z + cos(a) * 1.96 * k, .6 * k, 1.05 * k, .6 * k); }
function books(b, r, x, y, z, w, side) { let q = -w / 2; while (q < w / 2 - .25) { const t = .18 + r() * .16, h = .62 + r() * .3; b.add('brick', [CS.red, CS.vio, 0x3f8f8a, CS.gold, 0x4a6bd0][floor(r() * 5)], x, y + h / 2, z + q + t / 2, .5, h, t - .02); q += t; } }
function spookSide(S, b, e, r, K) {
  const [len, mid] = span(S);
  if (S.i === 0) { both(k => { b.add('box', CS.st2, k * 4.1, 3, 12, 1.6, 7, 1.6); pumpkin(b, e, k * 4.1, 6.5, 12, 1.4); }); b.add('arch', CS.st, 0, 2.2, 12, 9.4, 9.4, 12); }
  if (K === 'hallway') { both(k => { b.add('box', CS.dk, k * 3.05, .1, mid, .34, .4, len); }); every(S, HW + 2, 6, (s, i) => { b.add('arch', CS.st, 0, 2.4, -s, 8.6, 10.4, 9, 0, 0, 0, CS.st2); both(k => { b.add('cyl', CS.st, k * 3.95, 1.1, -s, .95, 3, .95, 0, 0, 0, CS.st2); torch(b, e, k * 3.4, 2.6, -s + .2); if (s < S.L - 11) { const m = -(s + 3), v = (i * 2 + k + 9) % 4; if (v === 1) return; b.add('box', CS.st2, k * 4.25, 1.6, m, .4, 4, 5.2, 0, 0, 0, .75); if (v === 0) { b.add('box', CS.gold, k * 4.02, 2.1, m, .14, 1.9, 1.5); b.add('box', 0x54306e, k * 3.97, 2.1, m, .14, 1.55, 1.15); e.add('dot', 0xff6a5a, k * 3.88, 2.35, m - .2, .1, .16, .16); e.add('dot', 0xff6a5a, k * 3.88, 2.35, m + .2, .1, .16, .16); } else { e.add('box', v === 2 ? CS.gr : CS.flame, k * 4.03, 1.9, m, .1, 1.9, 1.2, 0, 0, 0, v === 2 ? 0x2f9f8a : CS.or); b.add('box', CS.dk, k * 3.98, 1.9, m, .12, 1.95, .1); b.add('box', CS.dk, k * 3.98, 2.1, m, .12, .1, 1.25); } } }); }, 5); }
  if (K === 'grave') { every(S, HW + 1, 1.5, s => both(k => { b.add('cyl6', CS.iron, k * 3.1, .45, -s, .1, 1.2, .1); b.add('cone', CS.iron, k * 3.1, 1.15, -s, .22, .34, .22); }), 4); both(k => { for (const y of [.2, .85]) b.add('box', CS.iron, k * 3.1, y, mid, .09, .09, len - 1); }); every(S, 9, 5.5, s => both(k => { b.add('blob', 0x5f9a72, k * 7.4, -2, -s, 8, 3.2, 7, 0, r() * 6, 0, 0x2a5468); const q = r(); if (q < .3) deadTree(b, r, k * 6.6, -.7, -s, 1.1 + r() * .3); else if (q < .75) { tomb(b, k * 5.4, -.75, -s, 1.2, -k * .3); tomb(b, k * 7.6, -.5, -s - 1.5, 1, k * .3); } else pumpkin(b, e, k * 5.4, -.7, -s, 1.4); })); }
  if (K === 'rampart') { both(k => { b.add('box', CS.st, k * 3.2, .15, mid, .6, .9, len, 0, 0, 0, CS.st2); }); every(S, HW + 1, 1.9, (s, i) => both(k => { b.add('box', CS.st, k * 3.2, .85, -s, .62, .7, 1.05); if (i % 5 === 2) { b.add('cyl6', CS.iron, k * 3.2, 1.8, -s, .12, 1.6, .12); torch(b, e, k * 3.2, 2.7, -s); } }), 4); every(S, 16, 22, (s, i) => tower(b, e, (i % 2 ? 1 : -1) * 10, -3, -s, 1, 11)); every(S, 12, 11, s => both(k => { b.add('rock', CS.st2, k * 7, -2.4, -s, 6, 2.6, 6, 0, r() * 6, 0, CS.dk); if (r() < .5) deadTree(b, r, k * 7, -1.4, -s, 1); else pumpkin(b, e, k * 6, -1.3, -s, 1.3); })); }
  if (K === 'library') { both(k => b.add('box', CS.wood, k * 3.05, .1, mid, .34, .4, len)); every(S, HW + 3.2, 5.6, (s, i) => { both(k => { const x = k * 4.1; b.add('box', CS.wood, x + k * .3, 2.3, -s, .3, 5.4, 4.8); for (const y of [-.2, 1.1, 2.4, 3.7, 5]) b.add('box', 0xa8705c, x, y, -s, .8, .16, 4.8); for (const y of [-.1, 1.2, 2.5, 3.8]) books(b, r, x - k * .05, y, -s, 4.5, k); for (const q of [-2.45, 2.45]) b.add('box', CS.wood, x, 2.3, -s + q, .9, 5.6, .24); candle(b, e, k * 3.4, .3, -s + 2.8, 1.1, 1.2); }); if (i % 2) { const y = 6.6, z = -s; b.add('torus', CS.gold, 0, y, z, 2.6, 2.6, 1.4, PI / 2); b.add('cyl6', CS.iron, 0, y + 1.5, z, .08, 3, .08); for (let q = 0; q < 6; q++) candle(b, e, cos(q * 1.047) * 1.3, y, z + sin(q * 1.047) * 1.3, .4); } }, 7); every(S, 12, 7, s => { const k = r() < .5 ? -1 : 1, x = k * (2.4 + r()), y = 4.6 + r(), z = -s, c = [CS.red, CS.vio, 0x3f8f8a][floor(r() * 3)]; for (const q of [-1, 1]) { b.add('box', c, x + q * .32, y, z, .66, .08, .85, 0, .3, q * .3); b.add('box', CS.bone, x + q * .3, y + .07, z, .58, .07, .75, 0, .3, q * .3); } }); }
  else if (S.i % 3 === 2) tower(b, e, 22, -3, -S.L * .5, 1.7, 17);
}
function spookEnd(b, e, r, L) {
  const z = -(L + 15); both(k => { b.add('box', CS.st, k * 4.2, 2.8, -(L - 8), 1.5, 6.6, 1.5, 0, 0, 0, CS.st2); pumpkin(b, e, k * 4.2, 6.1, -(L - 8), 1.4); }); b.add('arch', CS.gold, 0, 2.6, -(L - 8), 9, 9, 9); checker(b, L, 0xffffff, CS.dk);
  b.add('box', CS.st2, 0, -.7, z + 1, 27, 1.4, 21); b.add('box', CS.st, 0, 4.6, z - 1, 13, 9.4, 8, 0, 0, 0, CS.st2); for (let i = -4; i <= 4; i++) b.add('box', CS.st, i * 1.5, 9.7, z + 2.7, .95, 1, .8); b.add('box', CS.dk, 0, 2.1, z + 3.1, 4, 4.4, .3); b.add('cyl', CS.dk, 0, 4.3, z + 3.1, 4, .3, 4, PI / 2); e.add('box', CS.flame, 0, 1.8, z + 3.3, 2.8, 3.6, .1, 0, 0, 0, CS.or); halos.push(0, 2, z + 4);
  for (const x of [-4.4, 4.4]) for (const y of [4, 7]) e.add('ball', CS.flame, x, y, z + 3, 1.1, 1.7, .4); both(k => { tower(b, e, k * 8.4, -.5, z, 1.25, 12); pumpkin(b, e, k * 3.6, 0, z + 6, 1.7); deadTree(b, r, k * 11, 0, z + 7, 1.2); }); tower(b, e, 0, 8, z - 2, 1.2, 9);
}
const SCN = { space: [spaceSide, spaceEnd], candy: [candySide, candyEnd], sea: [seaSide, seaEnd], spook: [spookSide, spookEnd] };

/* ---- pavimenti ---- */
{
  const mk = fn => () => { const t = canvas2d(1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
  const R = (g, x, y, a, b, q, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); }, O = (g, x, y, a, b, c, t = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fill(); };
  floorTex.wafer = mk((g, w, h) => { R(g, 0, 0, w, h, 0, '#f6c67e'); const n = 9, a = w / n; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { R(g, i * a + 13, k * a + 13, a - 26, a - 26, 16, '#d9974e'); R(g, i * a + 13, k * a + 24, a - 26, a - 37, 14, '#e7ab62'); } });
  floorTex.choco = mk((g, w, h) => { R(g, 0, 0, w, h, 0, '#7f4a34'); const a = w / 3, b = h / 4; for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { const x = i * a, y = k * b; R(g, x + 8, y + 8, a - 16, b - 16, 26, '#b87652'); R(g, x + 14, y + 26, a - 28, b - 42, 22, '#a5623f'); R(g, x + 46, y + 56, a - 92, b - 108, 18, '#b06c48'); R(g, x + 30, y + 17, a - 100, 9, 5, '#e0a882'); } });
  floorTex.donut = mk((g, w, h) => { const r = rng(51); R(g, 0, 0, w, h, 0, '#ff9fcb'); for (let i = 0; i < 16; i++) O(g, r() * w, 60 + r() * (h - 120), 60 + r() * 110, 24 + r() * 30, '#ffb3d6'); for (let i = 0; i < 90; i++) { g.save(); g.translate(30 + r() * (w - 60), 30 + r() * (h - 60)); g.rotate(r() * 6); R(g, -22, -6, 44, 13, 7, ['#ffffff', '#fff09a', '#9fe8ff', '#b8ffd9', '#ff6f8a'][i % 5]); g.restore(); } });
  floorTex.gummy = mk((g, w, h) => { for (let i = 0; i < 6; i++) R(g, i * w / 6, 0, w / 6 + 1, h, 0, i % 2 ? '#fff6ea' : '#a9efd4'); for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) R(g, i * w / 6 + 22, k * h / 2 + 40, 12, h / 2 - 120, 6, '#ffffffaa'); });
  floorTex.ruins = mk((g, w, h) => { const r = rng(61); R(g, 0, 0, w, h, 0, '#6fb0bb'); const n = 12, a = w / n; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const m = i % 4 === 0 || i % 4 === 3 ? 1 : (i + k) % 2; R(g, i * a + 4, k * a + 4, a - 8, a - 8, 14, m ? ['#e9f4ef', '#d8ebe8'][floor(r() * 2)] : ['#58b9c4', '#ffd98a', '#7fd0cf'][floor(r() * 3)]); } });
  floorTex.coral = floorTex.kelp = mk((g, w, h) => { const r = rng(71); R(g, 0, 0, w, h, 0, '#f7e6bb'); g.lineCap = 'round'; for (let i = 0; i < 16; i++) { g.strokeStyle = i % 2 ? '#e6cf98' : '#fff4d6'; g.lineWidth = 10; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, (i + .5) * h / 16 + sin(x / w * PI2 * 2 + i) * 12); g.stroke(); } for (let i = 0; i < 14; i++) { const x = 60 + r() * (w - 120), y = 60 + r() * (h - 120), c = ['#ff9f7a', '#ffb7d2', '#ffffff', '#c9a6ff'][i % 4]; if (i % 2) { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 10; k++) { const q = k % 2 ? 15 : 36, t = k * PI / 5 + i; g.lineTo(x + cos(t) * q, y + sin(t) * q); } g.closePath(); g.fill(); } else { O(g, x, y, 28, 24, c); g.strokeStyle = '#0000001c'; g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x + k * 11, y - 20); g.stroke(); } } } });
  floorTex.wreck = mk((g, w, h) => { const r = rng(81); R(g, 0, 0, w, h, 0, '#5a4348'); for (let i = 0; i < 8; i++) { const a = w / 8, c = r() * h; for (const [y0, y1] of [[0, c], [c, h]]) { R(g, i * a + 4, y0 + 4, a - 8, y1 - y0 - 8, 14, ['#c69263', '#b98457', '#d09d6d'][floor(r() * 3)]); O(g, i * a + a / 2, y0 + 30, 7, 7, '#7a5140'); O(g, i * a + a / 2, y1 - 30, 7, 7, '#7a5140'); } } for (let i = 0; i < 22; i++) O(g, r() * w, 40 + r() * (h - 80), 14 + r() * 34, 10 + r() * 16, '#6fc3a066'); });
  const stone = (c, seam) => (g, w, h) => { const r = rng(91); R(g, 0, 0, w, h, 0, seam); for (let k = 0; k < 7; k++) { let x = -((k * 97) % 180); while (x < w) { const a = 150 + r() * 130; R(g, x + 5, k * h / 7 + 5, a - 10, h / 7 - 10, 24, c[floor(r() * c.length)]); R(g, x + 22, k * h / 7 + 14, a - 60, 9, 5, '#ffffff2e'); x += a; } } };
  floorTex.rampart = mk(stone(['#a9afd6', '#9da3cd', '#b5bade'], '#666c9f')); floorTex.grave = mk((g, w, h) => { const r = rng(95); R(g, 0, 0, w, h, 0, '#7c93a0'); for (let i = 0; i < 500; i++) O(g, r() * w, r() * h, 3 + r() * 7, 3 + r() * 5, ['#8ba3ad', '#6d8493', '#96aeb2'][i % 3]); for (let i = 0; i < 15; i++) { const x = ((i % 3) + .5) * w / 3 + (r() - .5) * 50, y = (floor(i / 3) + .5) * h / 5; O(g, x, y + 8, 128, 76, '#5b7083', r() - .5); O(g, x, y, 126, 72, '#b6c0d6', (r() - .5) * .3); O(g, x - 12, y - 14, 84, 34, '#c6cfe2'); } });
  floorTex.hallway = mk((g, w, h) => { const a = w / 6; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) { R(g, i * a, k * a, a, a, 0, '#4a4a80'); R(g, i * a + 4, k * a + 4, a - 8, a - 8, 14, (i + k) % 2 ? '#b9bde2' : '#777cb4'); } R(g, w * .2, 0, w * .6, h, 0, '#f0bd58'); R(g, w * .22, 0, w * .56, h, 0, '#c93a5c'); for (let k = 0; k < 4; k++) for (const x of [.32, .5, .68]) { g.save(); g.translate(w * x, (k + (x === .5 ? .5 : 0) + .25) * h / 4 % h); g.rotate(PI / 4); R(g, -24, -24, 48, 48, 8, '#e0607a'); g.restore(); } });
  floorTex.library = mk((g, w, h) => { const n = 8, a = w / n; R(g, 0, 0, w, h, 0, '#5d3b4a'); for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) for (let q = 0; q < 3; q++) { const c = ['#b87a62', '#a96d58', '#c5886c'][(i + k + q) % 3], t = a / 3; (i + k) % 2 ? R(g, i * a + 2, k * a + q * t + 2, a - 4, t - 4, 7, c) : R(g, i * a + q * t + 2, k * a + 2, t - 4, a - 4, 7, c); } });
}

/* ---- cieli ---- */
function dome(stops, paint) {
  const G0 = new THREE.Group(), tx = canvas2d(4096, 2048, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); stops.forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, w, h); paint(g, w, h, h * .5); });
  const m = new THREE.Mesh(new THREE.SphereGeometry(330, 48, 28), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -3; G0.add(m); scene.add(G0); return G0;
}
const hills = (g, w, h, hz, a, c, f, p, fade) => { const m = g.createLinearGradient(0, hz - a * 1.4, 0, hz + 20); m.addColorStop(0, c); m.addColorStop(1, fade); g.fillStyle = m; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) { const t = x / w * PI2; g.lineTo(x, hz + 20 - a * (.7 + .3 * sin(t * f + p) + .2 * sin(t * f * 2 + p * 2))); } g.lineTo(w, h); g.fill(); };
const puffs = (g, r, x, y, k, cs) => { const n = 6 + floor(r() * 4), p = Array.from({ length: n }, (_, i) => { const t = i / (n - 1) * 2 - 1; return [t * 90 * k, -r() * 22 * k * (1 - t * t), (22 + 34 * (1 - t * t)) * k]; }); cs.forEach((c, j) => { g.fillStyle = c; for (const [a, b, q] of p) { g.beginPath(); g.arc(x + a - j * 3 * k, y + b - j * 9 * k, q * (1 - j * .13), 0, 7); g.fill(); } }); };
function candySky() {
  const G0 = dome([[0, '#8fc7ff'], [.3, '#b9e2ff'], [.42, '#ffe9f6'], [.5, '#ffd9ec'], [1, '#ffd9ec']], (g, w, h, hz) => { const r = rng(4);
    ['#ff9aa8', '#ffc39a', '#fff0a0', '#b4f3c4', '#a8d8ff', '#d3b8ff'].forEach((c, i) => { g.strokeStyle = c + 'cc'; g.lineWidth = 27; g.beginPath(); g.arc(w * .75, hz + 60, 560 - i * 26, PI, 0); g.stroke(); });
    for (let i = 0; i < 26; i++) puffs(g, r, 160 + r() * (w - 320), hz - 150 - r() * 480, .7 + r() * .9, ['#ffb9dc', '#ffd6ea', '#ffffff']);
    hills(g, w, h, hz, 130, '#d9b8ff', 5, 1, '#ffd9ec'); hills(g, w, h, hz, 88, '#a5ecd2', 8, 2, '#ffe3f0'); hills(g, w, h, hz, 50, '#ffa9d0', 13, 0, '#ffd9ec');
    for (let i = 0; i < 26; i++) { const x = (i + .5) * w / 26 + r() * 40, y = hz - 25 - r() * 30, k = .6 + r() * .7; g.strokeStyle = '#ffffff'; g.lineWidth = 7 * k; g.beginPath(); g.moveTo(x, y + 60); g.lineTo(x, y - 40 * k); g.stroke(); for (const [R, c] of [[34, ['#ff8fbd', '#8fd9ff', '#ffe07a', '#b79aff'][i % 4]], [22, '#ffffff'], [14, ['#ff8fbd', '#8fd9ff', '#ffe07a', '#b79aff'][i % 4]]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y - 60 * k, R * k, 0, 7); g.fill(); } } });
  const f = part(b => { b.add('torus', CA.dough, 0, 0, 0, 14, 14, 16, PI / 2, 0, 0, CA.dough2); b.add('torus', CA.pink, 0, .7, 0, 14, 14, 14, PI / 2); for (let i = 0; i < 24; i++) { const a = i * .262; b.add('dot', [0xffffff, CA.lemon, CA.sky][i % 3], cos(a) * (6.6 + i % 3 * .5), 2.3, sin(a) * (6.6 + i % 3 * .5), .5, .3, 1, 0, i, 0); } b.add('tap', CA.choc, 0, -6, 0, 3, 2.4, 3, PI); for (const s of [-1, 1]) for (const q of [-1, 1]) b.add('cyl6', 0xffffff, s * 2.4, -3, q * 2.4, .15, 5, .15, q * -.35, 0, s * .35); }); f.castShadow = false; G0.add(f);
  G0.userData.anim = t => { f.position.set(sin(t * .07) * 38, 25 + sin(t * .7) * 1.5, -72 + cos(t * .07) * 12); f.rotation.set(.35, t * .25, 0); }; return G0;
}
function seaSky() {
  const G0 = dome([[0, '#d6fffb'], [.18, '#8cf0ee'], [.36, '#4fcfe0'], [.5, '#2fa9cc'], [.62, '#1f7fb0'], [1, '#175a92']], (g, w, h, hz) => { const r = rng(6);
    for (let i = 0; i < 34; i++) { const x = r() * w, a = 40 + r() * 110, d = (r() - .5) * 260, q = g.createLinearGradient(0, 0, 0, hz + 60); q.addColorStop(0, '#ffffff66'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a, 0); g.lineTo(x + a * 1.6 + d, hz + 60); g.lineTo(x + d, hz + 60); g.fill(); }
    hills(g, w, h, hz, 190, '#3f9fc6', 4, 1, '#2aa0c4');
    for (let i = 0; i < 40; i++) { const x = r() * w, H = 60 + r() * 150, a = 22 + r() * 34; g.fillStyle = i % 2 ? '#2f8fb8' : '#3797be'; g.fillRect(x, hz - H, a, H + 40); g.beginPath(); if (i % 3) { g.moveTo(x - 8, hz - H); g.lineTo(x + a / 2, hz - H - a * 1.2); g.lineTo(x + a + 8, hz - H); } else g.arc(x + a / 2, hz - H, a / 2 + 4, PI, 0); g.fill(); g.fillStyle = '#d9fff2aa'; for (let k = 0; k < 3; k++) if (r() < .7) g.fillRect(x + a * .35, hz - H + 18 + k * 30, a * .3, 13); }
    hills(g, w, h, hz, 78, '#217fa9', 9, 2, '#2aa0c4'); });
  const f = part(b => { b.add('ball', 0x5a8fe0, 0, 0, 0, 9, 8, 22, 0, 0, 0, 0xe6f4ff); b.add('ball', 0x5a8fe0, 0, .6, 10, 3.4, 3, 12, -.1, 0, 0, .9); for (const s of [-1, 1]) { b.add('ball', 0x5a8fe0, s * 3, .9, 15.6, 6, .9, 3, 0, s * .5, 0); b.add('ball', 0x4a7dd0, s * 5.4, -2, -3, 6, .8, 3, 0, s * -.4, s * -.5); b.add('ball', 0xffffff, s * 3.7, .6, -6.6, 1.1, 1.1, 1.1); b.add('ball', 0x20142e, s * 4, .6, -7, .8, .8, .8); } b.add('smile', 0x2f4f90, 0, -1.2, -10, 5, 3, 3); }); f.castShadow = false; G0.add(f);
  G0.userData.anim = t => { const a = t * .06; f.position.set(cos(a) * 62, 22 + sin(t * .4) * 3, sin(a) * 62); f.rotation.set(sin(t * .8) * .07, -a - PI, sin(t * .5) * .06); }; return G0;
}
function spookSky() {
  const G0 = dome([[0, '#0f1440'], [.25, '#1d2a6b'], [.4, '#2f5f8f'], [.5, '#5fb3a6'], [.56, '#2f6478'], [1, '#16244f']], (g, w, h, hz) => { const r = rng(8);
    for (let i = 0; i < 700; i++) { g.fillStyle = '#ffffff' + (r() < .7 ? '88' : 'ee'); g.beginPath(); g.arc(r() * w, r() * hz * .85, .8 + r() * 1.7, 0, 7); g.fill(); }
    const X = w * .75, Y = hz - 330, q = g.createRadialGradient(X, Y, 100, X, Y, 620); q.addColorStop(0, '#fff3b8bb'); q.addColorStop(.3, '#ffe9a044'); q.addColorStop(1, '#ffe9a000'); g.fillStyle = q; g.fillRect(X - 620, Y - 620, 1240, 1240); g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(X, Y, 175, 0, 7); g.fill(); for (const [a, b, c] of [[-60, -40, 40], [50, 30, 54], [-30, 85, 26], [70, -80, 24], [-105, 40, 22]]) { g.fillStyle = '#ecdca0'; g.beginPath(); g.arc(X + a, Y + b, c, 0, 7); g.fill(); }
    for (let i = 0; i < 17; i++) puffs(g, r, 200 + r() * (w - 400), hz - 110 - r() * 430, .6 + r() * .8, ['#24356fcc', '#34508fbb', '#4a74a899']);
    hills(g, w, h, hz, 150, '#2a4a78', 5, 1, '#3d8490'); const castle = (x, k) => { g.fillStyle = '#22335f'; for (const [a, b, H] of [[-120, 44, 130], [-62, 60, 200], [10, 80, 150], [70, 40, 240], [124, 50, 140]]) { g.fillRect(x + a * k, hz - H * k, b * k, H * k + 60); g.beginPath(); g.moveTo(x + (a - 8) * k, hz - H * k); g.lineTo(x + (a + b / 2) * k, hz - (H + 80) * k); g.lineTo(x + (a + b + 8) * k, hz - H * k); g.fill(); } g.fillStyle = '#ffd76a'; for (let i = 0; i < 14; i++) g.fillRect(x + (-110 + r() * 260) * k, hz - (20 + r() * 110) * k, 8 * k, 14 * k); }; castle(w * .5, 1.3); castle(w * .1, 1); castle(w * .3, 1.1); castle(w * .93, .8);
    hills(g, w, h, hz, 74, '#1f3c62', 11, 2, '#3a7a88'); });
  const bats = Array.from({ length: 9 }, (_, i) => { const q = new THREE.Group(), m = [-1, 1].map(s => { const b = new Batch(); b.add('leaf', 0x2b2350, s * .75, 0, 0, 1.6, .1, .9, 0, s * .2, 0, 1); b.add('leaf', 0x2b2350, s * 1.3, 0, .3, .9, .1, .6, 0, s * -.7, 0, 1); const a = b.mesh(toy, false); q.add(a); return a; }), b = new Batch(); b.add('ball', 0x3a2f68, 0, 0, 0, .5, .5, .8, 0, 0, 0, 1); q.add(b.mesh(toy, false)); q.w = m; q.p = i; G0.add(q); return q; });
  G0.userData.anim = t => { for (const q of bats) { const a = t * (.35 + q.p * .025) + q.p * .7, R = 22 + q.p * 3.4; q.position.set(cos(a) * R, 11 + q.p % 4 * 2.4 + sin(t * 2 + q.p) * 1.2, sin(a) * R); q.rotation.set(0, -a + PI, 0); const f = sin(t * 13 + q.p * 2) * .7; q.w[0].rotation.z = f; q.w[1].rotation.z = -f; } }; return G0;
}
const SKY = { space: makeCosmos, candy: candySky, sea: seaSky, spook: spookSky };
Object.assign(THEME, {
  candy: { fog: 0xffd9ec, near: 48, far: 150, bg: 0xffd9ec, hemi: [0xfff8fc, 0xf3b9dc, 2.2], sun: [0xfff0dc, 1.9], dust: 0xffffff, edge: 0xff8fc4, dark: 0x9a5a3a, wall: [0xff8fc4, 0x9a5a3a, 0xfff3e0, 0xff4d62, 0xfff3a0], wet: [0xffffff, 0xffb3d9], step: 0xffffff, mark: 0xff4d62, water: [0xd8dcff, 0xb4b6f5, 0xffffff, .35] },
  sea: { fog: 0x2aa0c4, near: 34, far: 122, bg: 0x2aa0c4, hemi: [0xe6fffd, 0x4d9fd0, 2.1], sun: [0xfff6d8, 2.0], dust: 0xd8ffff, edge: 0x3f8fae, dark: 0x2a6a8c, wall: [0xeaf3f0, 0x2a7a9c, 0x17608a, 0xffd658, 0xff8a4c], wet: [0xffffff, 0x9ff6ff], step: 0xf7e6bb, mark: 0xff8a4c, dv: 1.7, water: [0xe9d9a4, 0x7fc0b4, 0xfff6c8, .2] },
  spook: { fog: 0x3a7a88, near: 34, far: 125, bg: 0x1d2a6b, hemi: [0xdcecff, 0x6a6cb8, 1.95], sun: [0xcfe4ff, 1.75], dust: 0xffb347, edge: 0x3a3a6e, dark: 0x3a3a6e, wall: [0x6d72a8, 0x3a3a6e, 0x2a2650, 0xff9a3a, 0x8dff9a], wet: [0x8dff9a, 0x5fd8b8], step: 0xc6cfe2, mark: 0x8dff9a, dv: .5, water: [0x3f8f86, 0x1f4f6a, 0xffe9a0, .6] },
});

/* ================= QUADRI 6-10: SCENOGRAFIE ================= */
const soffit = (S) => span(S);
const edges = (S, b, c, y = .06) => { const [len, mid] = soffit(S); both(k => b.add('box', c, k * 2.98, y, mid, .3, .3, len)); };

/* ---- egitto ---- */
const EG = { sand: 0xf2c879, sand2: 0xd69a52, stone: 0xf0d9a4, stone2: 0xc9a266, blue: 0x2f7fd0, teal: 0x24b3a6, gold: 0xffc53d, red: 0xd9543a, dark: 0x5a3a32, green: 0x6fae4a };
function obelisk(b, x, z, h) { b.add('box', EG.stone2, x, 0, z, 1.5, .5, 1.5); b.add('tap', EG.stone, x, h / 2, z, 1.1, h, 1.1, PI, 0, 0, EG.stone2); b.add('cone', EG.gold, x, h + .45, z, 1, .95, 1); for (let i = 1; i < 5; i++) b.add('box', i % 2 ? EG.teal : EG.red, x, i * h / 5.4, z + .5, .34, .22, .08); }
function palm(b, r, x, y, z, k) { for (let i = 0; i < 6; i++) b.add('cyl6', i % 2 ? 0xa8713f : 0x8f5c34, x + i * i * .03 * k, y + (i + .5) * .75 * k, z, (.55 - i * .04) * k, .8 * k, (.55 - i * .04) * k); const tx = x + 1.08 * k, ty = y + 4.6 * k; for (let i = 0; i < 7; i++) { const a = i * .9 + r(); b.add('leaf', EG.green, tx + cos(a) * 1.1 * k, ty - .2 * k, z + sin(a) * 1.1 * k, 2.5 * k, .18 * k, .7 * k, 0, -a, -.35, 0x3f7a36); } b.add('ball', 0x8a4f2a, tx, ty - .3 * k, z, .5 * k, .5 * k, .5 * k); }
function pyramid(b, x, y, z, k) { for (let i = 0; i < 6; i++) b.add('box', i % 2 ? EG.stone : 0xe8c78a, x, y + i * .9 * k + .45 * k, z, (7 - i * 1.15) * k, .9 * k, (7 - i * 1.15) * k); b.add('cone', EG.gold, x, y + 5.9 * k, z, 1.2 * k, 1.1 * k, 1.2 * k); }
function sphinx(b, x, z, s) { b.add('box', EG.stone2, x, -.6, z, 2.4, 1, 4.4); b.add('ball', EG.stone, x, .5, z - .2, 1.7, 1.4, 3.2); for (const q of [-.55, .55]) b.add('ball', EG.stone, x + q, .15, z + 1.7, .55, .5, 1.5); b.add('ball', EG.stone, x, 1.8, z + 1.1, 1.3, 1.4, 1.2); b.add('box', EG.blue, x, 1.9, z + .75, 1.9, 1.5, .5); b.add('half', EG.gold, x, 2.1, z + 1, 1.55, 1.3, 1.4); for (const q of [-.27, .27]) b.add('dot', EG.dark, x + q, 1.9, z + 1.7, .2, .14, .1); }
function egyptSide(S, b, e, r, K) {
  edges(S, b, EG.gold);
  if (S.i === 0) both(k => { obelisk(b, k * 4.4, 11, 7); palm(b, r, k * 7.5, -1, 9, 1); });
  if (K === 'colonnade') every(S, HW + 2, 4.8, (s, i) => { both(k => { b.add('cyl', EG.stone, k * 3.8, 2.4, -s, 1, 5.6, 1, 0, 0, 0, EG.stone2); for (const [y, c] of [[1, EG.teal], [3.4, EG.red], [4.3, EG.blue]]) b.add('torus', c, k * 3.8, y, -s, 1.04, 1.04, 1.4, PI / 2); b.add('tap', EG.teal, k * 3.8, 5.4, -s, 1.6, .8, 1.6, PI); }); if (i % 2 === 0) { b.add('box', EG.stone, 0, 6.15, -s, 9.4, .7, 1.1); b.add('ball', EG.gold, 0, 6.15, -s + .62, .9, .9, .15); both(k => b.add('box', EG.blue, k * 1.5, 6.15, -s + .6, 1.8, .3, .1, 0, 0, k * .1)); } }, 6);
  if (K === 'sphinx') every(S, 9, 8.5, (s, i) => both(k => { if ((i + (k > 0)) % 2) sphinx(b, k * 5.4, -s, k); else obelisk(b, k * 4.6, -s, 5.5 + r() * 1.5); }));
  if (K === 'tomb') every(S, HW + 2, 5.4, (s, i) => both(k => { b.add('box', EG.stone2, k * 4.3, 2, -s, .7, 5, 5.3, 0, 0, 0, 0x8a6a48); b.add('box', EG.blue, k * 3.92, 3.6, -s, .1, .34, 5.3); b.add('box', EG.red, k * 3.92, 3.1, -s, .1, .16, 5.3); for (let q = -2; q <= 2; q++) b.add(q % 2 ? 'ball' : 'box', (q + i) % 2 ? EG.teal : EG.dark, k * 3.9, 2.2, -s + q * .9, .1, .5, .36); if (i % 2) torch(b, e, k * 3.5, 1.1, -s); else { b.add(lat([[0, .5], [.2, .46], [.3, .2], [.34, -.2], [.25, -.5], [0, -.5]], 14, 16), EG.gold, k * 3.7, 1.1, -s, 1.3, 2.6, .9); b.add('ball', 0xe8b58a, k * 3.3, 1.75, -s, .2, .45, .45); } }), 5);
  if (K === 'dunes') every(S, 7, 6.5, (s, i) => both(k => { if (r() < .55) palm(b, r, k * (5 + r() * 2), -1.4, -s, .85 + r() * .4); else { b.add('rock', EG.stone2, k * 5.2, -1, -s, 2.2, 1.6, 2, r() * .3, r() * 6); b.add('box', EG.stone, k * 4.3, -.4, -s - 1.6, .8, .8, .8, .2, r() * 3, .1); } }));
  every(S, 11, 13, s => both(k => { b.add('blob', EG.sand, k * (9 + r() * 3), -3, -s, 11, 3.4, 12, 0, r() * 6, 0, EG.sand2); if (r() < .3) pyramid(b, k * (17 + r() * 8), -2, -s - 4, 1.2 + r()); }));
}
function egyptEnd(b, e, r, L) {
  const z = -(L + 17); both(k => obelisk(b, k * 4.2, -(L - 8), 7.5)); b.add('box', EG.gold, 0, 6.6, -(L - 8), 8.4, .6, .9); checker(b, L, 0xffffff, EG.blue);
  b.add('box', EG.sand, 0, -.7, z + 3, 26, 1.4, 22, 0, 0, 0, EG.sand2); pyramid(b, 0, 0, z - 3, 2.6); b.add('box', EG.dark, 0, 2.2, z + 6.3, 3.4, 4.4, .4); e.add('box', 0xffe08a, 0, 1.8, z + 6.55, 2.2, 3.4, .1, 0, 0, 0, 0xff9a3a); halos.push(0, 2, z + 7.4);
  both(k => { sphinx(b, k * 7, z + 9, k); palm(b, r, k * 11, 0, z + 5, 1.4); torch(b, e, k * 3, 2.4, z + 6.8); });
}

/* ---- ghiacciaio ---- */
const IC = { snow: 0xf4faff, snow2: 0xb9d4f2, ice: 0x8fe0ff, ice2: 0x3f8fd8, deep: 0x2a5a9c, wood: 0xb9764a, wood2: 0x7a4a34, red: 0xe0455a, green: 0x2f8a6a };
function pine(b, x, y, z, k) { b.add('cyl6', IC.wood2, x, y + .6 * k, z, .4 * k, 1.4 * k, .4 * k); for (let i = 0; i < 3; i++) { b.add('cone', IC.green, x, y + (1.8 + i * 1.05) * k, z, (2.7 - i * .65) * k, 1.8 * k, (2.7 - i * .65) * k, 0, 0, 0, 0x1f5f58); b.add('cone', IC.snow, x, y + (2.33 + i * 1.05) * k, z, (1.25 - i * .28) * k, .78 * k, (1.25 - i * .28) * k); } }
function shard(b, x, y, z, k, a = 0, c = IC.ice) { b.add('gem', c, x, y + 1.3 * k, z, 1.5 * k, 3.6 * k, 1.5 * k, 0, a, .12, IC.ice2); b.add('gem', c, x + .7 * k, y + .6 * k, z + .2, .9 * k, 2 * k, .9 * k, 0, a, -.45, IC.ice2); }
function igloo(b, e, x, y, z, k) { b.add('half', IC.snow, x, y, z, 4 * k, 4.4 * k, 4 * k, 0, 0, 0, IC.snow2); for (const [h, w] of [[.6, 1.93], [1.2, 1.66]]) b.add('torus', IC.snow2, x, y + h * k, z, w * 2 * k, w * 2 * k, .3, PI / 2); b.add('half', IC.snow2, x, y, z + 1.8 * k, 1.7 * k, 2 * k, 1.7 * k); e.add('half', 0xffd98a, x, y, z + 2.5 * k, 1 * k, 1.4 * k, .4 * k, 0, 0, 0, 0xff9a4a); halos.push(x, y + .5, z + 2.8 * k); }
function penguin(b, x, y, z, k) { b.add('ball', 0x2a3560, x, y + .7 * k, z, .9 * k, 1.35 * k, .8 * k); b.add('ball', 0xffffff, x, y + .62 * k, z + .27 * k, .64 * k, 1 * k, .4 * k); for (const s of [-1, 1]) { b.add('dot', 0x20142e, x + s * .17 * k, y + 1.08 * k, z + .42 * k, .12 * k, .14 * k, .08); b.add('ball', 0x2a3560, x + s * .48 * k, y + .7 * k, z, .16 * k, .7 * k, .4 * k, 0, 0, s * .35); b.add('ball', 0xffa53a, x + s * .2 * k, y + .05 * k, z + .2 * k, .34 * k, .14 * k, .5 * k); } b.add('cone', 0xffa53a, x, y + .94 * k, z + .5 * k, .24 * k, .34 * k, .18 * k, PI / 2); }
function iceSide(S, b, e, r, K) {
  edges(S, b, IC.snow);
  if (S.i === 0) both(k => { pine(b, k * 5, -.8, 11, 1.2); shard(b, k * 7.5, -1.5, 7, 1.4, k); });
  if (K === 'snow') every(S, HW + 2, 4.6, (s, i) => both(k => { b.add('puff', IC.snow, k * 3.7, -.3, -s, 1.8, 1, 2, 0, r() * 6, 0, IC.snow2); if ((i + (k > 0)) % 3 === 0) { b.add('cyl6', IC.red, k * 3.4, 1, -s, .18, 2, .18); b.add('box', IC.red, k * 3.4 - k * .4, 1.75, -s, .8, .45, .08); } else pine(b, k * (4.6 + r()), -.8, -s, .85 + r() * .5); }), 5);
  if (K === 'floes') every(S, 8, 5.5, (s, i) => both(k => { b.add('rock', IC.snow, k * (5.4 + r()), -2.1, -s, 3.4, .9, 3.4, 0, r() * 6, 0, IC.ice2); if ((i + (k > 0)) % 2) penguin(b, k * 5.2, -1.65, -s, 1.1 + r() * .4); else if (r() < .5) shard(b, k * 6, -2.2, -s, .9, r() * 6); }));
  if (K === 'icecave') every(S, HW + 2, 5.4, (s, i) => { b.add('arch', IC.ice2, 0, -.6, -s, 11.5, 14, 14, 0, 0, 0, IC.ice); for (let q = -3; q <= 3; q++) b.add('cone', IC.ice, q * 1.05, 6.2 - abs(q) * .36 - (q & 1) * .3, -s, .4, 1.2 + (q & 1) * .6, .4, PI, 0, 0, 0xffffff); both(k => shard(b, k * 4.6, -1, -s - 2.7, .75 + r() * .4, r() * 6, i % 2 ? 0xc9a8ff : IC.ice)); }, 6);
  if (K === 'village') every(S, 10, 10, (s, i) => both(k => { if ((i + (k > 0)) % 2) igloo(b, e, k * 7, -1.2, -s, 1); else { pine(b, k * 5, -1, -s, 1.3); penguin(b, k * 4, -.2, -s + 2, 1); b.add('puff', IC.snow, k * 4, -.8, -s + 2, 2, 1, 2); } }));
  every(S, 11, 14, s => both(k => { b.add('rock', IC.snow, k * (9 + r() * 3), -2.8, -s, 9, 2.6, 10, 0, r() * 6, 0, IC.snow2); if (r() < .5) shard(b, k * (13 + r() * 7), -2.5, -s - 3, 2.2 + r() * 1.5, r() * 6); }));
}
function iceEnd(b, e, r, L) {
  const z = -(L + 15); both(k => shard(b, k * 4.6, -.8, -(L - 8), 1.9, k)); b.add('arch', IC.ice, 0, 1.6, -(L - 8), 9.2, 10, 9, 0, 0, 0, 0xffffff); checker(b, L, 0xffffff, IC.ice2);
  b.add('box', IC.snow, 0, -.7, z + 1, 26, 1.4, 20, 0, 0, 0, IC.snow2); igloo(b, e, 0, 0, z - 1, 2.8);
  both(k => { pine(b, k * 9, 0, z + 3, 1.7); penguin(b, k * 3.4, 0, z + 8, 1.6); penguin(b, k * 5.4, 0, z + 7, 1.2); shard(b, k * 12, 0, z - 4, 2.6, k); });
}

/* ---- vulcano ---- */
const VO = { rock: 0x6a5468, rock2: 0x3a2a44, or: 0xff8a2a, ye: 0xffd23f, red: 0xe04632, iron: 0x55536e, wood: 0x9a6248, gold: 0xffc53d };
function spire(b, e, r, x, y, z, k) { b.add('cone', VO.rock, x, y + 2 * k, z, 2.4 * k, 4.6 * k, 2.4 * k, 0, r() * 6, (r() - .5) * .2, VO.rock2); b.add('rock', VO.rock2, x + .6 * k, y + .4, z, 1.8 * k, 1.4 * k, 1.6 * k, 0, r() * 6); e.add('leaf', VO.ye, x - .3 * k, y + .5 * k, z + 1 * k, .28 * k, 1.3 * k, .2, 0, 0, .4, VO.red); }
function cart(b, x, y, z) { b.add('box', VO.iron, x, y + .7, z, 1.3, .8, 1.7); b.add('box', VO.rock2, x, y + 1.13, z, 1.45, .14, 1.85); for (let i = 0; i < 4; i++) b.add('gem', [0x7df3ff, VO.gold, 0xff74d4][i % 3], x - .35 + i * .23, y + 1.4, z - .4 + (i % 2) * .6, .45, .6, .45); for (const s of [-1, 1]) for (const q of [-.55, .55]) b.add('cyl', VO.rock2, x + s * .68, y + .3, z + q, .55, .18, .55, 0, 0, PI / 2); }
function volcanoSide(S, b, e, r, K) {
  const [len, mid] = soffit(S); both(k => e.add('box', VO.or, k * 2.98, .04, mid, .16, .14, len));
  if (S.i === 0) both(k => { spire(b, e, r, k * 6, -1.5, 10, 1.3); torch(b, e, k * 3.6, 1.6, 8); });
  if (K === 'basalt') every(S, HW + 1, 2.3, (s, i) => both(k => { const h = 1 + r() * 2.6; b.add('cyl6', VO.rock, k * (3.7 + r() * .3), h / 2 - 1.6, -s, 1.25, h, 1.25, 0, r(), 0, VO.rock2); b.add('cyl6', VO.rock2, k * (4.8 + r() * .4), h * .7 - 1.6, -s - 1, 1.2, h * 1.5, 1.2); if ((i * 3 + k + 9) % 7 === 0) e.add('ball', VO.ye, k * 3.7, h - 1.55, -s, .55, .12, .55, 0, 0, 0, VO.or); }), 4);
  if (K === 'chains') every(S, HW + 1, 4, (s, i) => both(k => { b.add('cyl', VO.iron, k * 3.2, .8, -s, .34, 2, .34); b.add('ball', VO.gold, k * 3.2, 1.9, -s, .46, .46, .46); for (let q = 1; q < 6; q++) b.add('torus', VO.iron, k * 3.2, 1.55 - sin(q / 6 * PI) * .7, -s - q * .66, .5, .34, .9, 0, PI / 2, q % 2 ? 0 : PI / 2); if (i % 3 === 0) spire(b, e, r, k * (7 + r() * 2), -2.5, -s, 1 + r()); }), 6);
  if (K === 'mine') every(S, HW + 2, 4.6, (s, i) => { both(k => b.add('box', VO.wood, k * 3.6, 2.2, -s, .45, 5, .45, 0, 0, k * .04)); b.add('box', VO.wood, 0, 4.9, -s, 8.2, .5, .55); if (i % 2 === 0) { b.add('cyl6', VO.iron, 0, 4.4, -s, .08, .6, .08); e.add('ball', VO.ye, 0, 3.95, -s, .45, .55, .45, 0, 0, 0, VO.or); halos.push(0, 3.95, -s); } const k = i % 2 ? 1 : -1; cart(b, k * 4.9, -.7, -s - 2.2); b.add('rock', VO.rock, -k * 5, -.4, -s - 2, 2.4, 3, 2.6, 0, r() * 6, 0, VO.rock2); }, 6);
  if (K === 'forge') every(S, 9, 7.5, (s, i) => both(k => { b.add('cyl', VO.rock, k * 5, .4, -s, 2.4, 3.6, 2.4, 0, 0, 0, VO.rock2); b.add('torus', VO.iron, k * 5, 2.2, -s, 2.5, 2.5, 2, PI / 2); e.add('cyl', VO.ye, k * 5, 2.22, -s, 2, .12, 2, 0, 0, 0, VO.or); e.add('box', VO.or, k * 3.86, .7, -s, .14, 1.2, .9, 0, 0, 0, VO.red); halos.push(k * 5, 2.6, -s); if ((i + (k > 0)) % 2) { b.add('box', VO.iron, k * 4, .9, -s - 3.6, .5, .5, 1.3); b.add('cyl6', VO.iron, k * 4, .3, -s - 3.6, .6, .8, .6); } }));
  every(S, 12, 15, s => both(k => { b.add('rock', VO.rock, k * (11 + r() * 5), -2.6, -s, 7, 3.4, 8, 0, r() * 6, 0, VO.rock2); if (r() < .5) spire(b, e, r, k * (15 + r() * 8), -2.5, -s - 4, 2 + r()); }));
}
function volcanoEnd(b, e, r, L) {
  const z = -(L + 16); both(k => { b.add('cyl', VO.rock, k * 4.2, 2.6, -(L - 8), 1.4, 6, 1.4, 0, 0, 0, VO.rock2); torch(b, e, k * 4.2, 6, -(L - 8)); }); b.add('box', VO.gold, 0, 5.8, -(L - 8), 8.6, .55, .8); checker(b, L, 0xffffff, VO.red);
  b.add('box', VO.rock, 0, -.7, z + 3, 26, 1.4, 20, 0, 0, 0, VO.rock2); b.add('tap', VO.rock, 0, 6, z - 5, 22, 13, 18, 0, 0, 0, VO.rock2); e.add('cyl', VO.ye, 0, 12.4, z - 5, 7, .5, 6, 0, 0, 0, VO.or); for (let i = -2; i <= 2; i++) e.add('leaf', VO.ye, i * 1.5, 9.6 - abs(i), z + 1.8, .7, 6 - abs(i), .5, -.55, 0, i * .08, VO.red); halos.push(0, 13.5, z - 5, -2, 14, z - 4, 2, 14.5, z - 6);
  both(k => { spire(b, e, r, k * 10, 0, z + 6, 2); cart(b, k * 4.6, 0, z + 8); });
}

/* ---- citta al neon ---- */
const CY = { night: 0x2c2a66, wall: 0x454293, wall2: 0x2a2860, roof: 0x6a66b8, cy: 0x5ef2ff, mg: 0xff5fd0, ye: 0xffe35a, gr: 0x7dffb0, road: 0x3a3a70 };
const NEON = [CY.cy, CY.mg, CY.ye, CY.gr];
function tower9(b, e, r, x, y, z, w, h) { b.add('box', r() < .5 ? CY.wall : CY.wall2, x, y + h / 2, z, w, h, w); b.add('box', CY.roof, x, y + h + .15, z, w + .3, .3, w + .3); const c = NEON[floor(r() * 4)], f = x > 0 ? -1 : 1; for (let q = 1; q < h - .8; q += 1.5) for (let k = -1; k <= 1; k++) if (r() < .55) e.add('box', r() < .8 ? 0xffe9b0 : c, x + f * (w / 2 + .03), y + q, z + k * w * .28, .06, .7, w * .17); e.add('box', c, x + f * (w / 2 + .05), y + h - .3, z, .08, .16, w); if (r() < .4) { b.add('cyl6', CY.wall2, x, y + h + 1, z, .12, 2, .12); e.add('ball', CY.mg, x, y + h + 2.1, z, .3, .3, .3); } }
function sign9(b, e, r, x, y, z) { const c = NEON[floor(r() * 4)], d = NEON[floor(r() * 4)]; b.add('box', CY.wall2, x, y, z, .3, 2.2, 3); for (const q of [-1.15, 1.15]) e.add('box', c, x, y + q, z, .36, .12, 3.2); const k = floor(r() * 3); if (k === 0) e.add('torus', d, x, y, z, 1.4, 1.4, 1.4, 0, PI / 2); else if (k === 1) for (let i = -1; i <= 1; i++) e.add('box', d, x, y + i * .55, z - i * .3, .36, .24, 1.9); else for (const s of [-1, 1]) e.add('box', d, x, y, z, .36, .3, 2.2, s * .6); }
function lamp9(b, e, x, z, k, c) { b.add('cyl6', CY.roof, x, 2, z, .18, 4.6, .18); b.add('cyl6', CY.roof, x - k * .55, 4.3, z, .12, 1.2, .12, 0, 0, PI / 2); e.add('ball', c, x - k * 1.1, 4.2, z, .6, .34, .6); halos.push(x - k * 1.1, 4.1, z); }
function citySide(S, b, e, r, K) {
  const [len, mid] = soffit(S); both(k => e.add('box', k < 0 ? CY.cy : CY.mg, k * 2.98, .07, mid, .14, .14, len));
  if (S.i === 0) both(k => { tower9(b, e, r, k * 9, -2, 9, 5, 12); lamp9(b, e, k * 3.7, 7, k, k < 0 ? CY.cy : CY.mg); });
  if (K === 'street') every(S, HW + 2, 7, (s, i) => both(k => { lamp9(b, e, k * 3.6, -s, k, (i + (k > 0)) % 2 ? CY.cy : CY.mg); b.add('box', NEON[floor(r() * 4)], k * 4.9, .1, -s - 3.4, 1.4, .8, 2.6); b.add('box', CY.cy, k * 4.9, .72, -s - 3.6, 1.2, .5, 1.3); for (const q of [-.8, .8]) b.add('cyl', CY.night, k * 4.2, -.2, -s - 3.4 + q, .6, .2, .6, 0, 0, PI / 2); }), 5);
  if (K === 'billboard') every(S, 9, 7, (s, i) => both(k => { sign9(b, e, r, k * (4.4 + r() * .6), 3 + (i % 2) * 1.4, -s); b.add('cyl6', CY.roof, k * 4.6, .6, -s, .2, 3, .2); }));
  if (K === 'tunnel') every(S, HW + 2, 4.4, (s, i) => { e.add('arch', i % 2 ? CY.cy : CY.mg, 0, -.5, -s, 10.4, 16, 1.6, 0, 0, 0, 1); }, 6);
  if (K === 'roofs') every(S, 8, 6.4, (s, i) => both(k => { b.add('box', CY.wall, k * 5.4, -1.6, -s, 3.6, 2.6, 5.4); b.add('box', CY.roof, k * 5.4, -.2, -s, 3.9, .25, 5.7); const q = r(); if (q < .35) { b.add('cyl', CY.wall2, k * 5.6, 1, -s, 1.8, 2, 1.8); b.add('cone', CY.roof, k * 5.6, 2.5, -s, 2.1, 1, 2.1); } else if (q < .7) { b.add('box', CY.roof, k * 4.6, .35, -s, 1.1, .9, 1.4); e.add('torus', CY.cy, k * 4.6, .83, -s, .8, .8, .5, PI / 2); } else sign9(b, e, r, k * 6, 1.6, -s); }));
  every(S, 10, 9, s => both(k => { tower9(b, e, r, k * (10 + r() * 3), -4, -s, 4 + r() * 2, 8 + r() * 10); if (r() < .5) tower9(b, e, r, k * (18 + r() * 8), -4, -s - 4, 6, 14 + r() * 14); }));
}
function cityEnd(b, e, r, L) {
  const z = -(L + 17); both(k => { lamp9(b, e, k * 4.3, -(L - 8), k, CY.ye); b.add('box', CY.roof, k * 4.2, 3, -(L - 8), .5, 6.4, .5); }); e.add('box', CY.mg, 0, 6.2, -(L - 8), 9, .4, .5); e.add('box', CY.cy, 0, 5.6, -(L - 8), 9, .18, .3); checker(b, L, 0xffffff, CY.mg);
  b.add('box', CY.road, 0, -.7, z + 3, 28, 1.4, 22); tower9(b, e, r, 0, 0, z - 4, 7, 22); b.add('cyl', CY.roof, 0, 1, z + 3, 7, 1.6, 7); e.add('torus', CY.cy, 0, 1.9, z + 3, 6.6, 6.6, 1.5, PI / 2); e.add('gem', CY.ye, 0, 5.2, z + 3, 3, 4.6, 3, 0, 0, 0, CY.mg); halos.push(0, 5.2, z + 3);
  both(k => { tower9(b, e, r, k * 9, 0, z, 5, 14); tower9(b, e, r, k * 14, 0, z + 6, 5, 9); sign9(b, e, r, k * 5.6, 4, z + 7); });
}

/* ---- tempesta ---- */
const ST = { cloud: 0xdfe4ff, cloud2: 0x8a90d0, dark: 0x6a66a8, stone: 0xd9d4f0, stone2: 0x9a92c8, gold: 0xffd35a, bolt: 0xfff6a0, roof: 0x4a6ad8, red: 0xe0506a };
const RAIN = [0xff5f6e, 0xffa33a, 0xffe35a, 0x6fe08a, 0x55c8ff, 0xa57cff];
function cloud(b, r, x, y, z, w, c = ST.cloud) { b.add('puff', c, x, y, z, w, w * .55, w * .85, 0, r() * 6, 0, ST.cloud2); b.add('puff2', c, x + w * .34, y - w * .06, z + w * .14, w * .66, w * .4, w * .6, 0, r() * 6, 0, ST.cloud2); }
function bolt(e, x, y, z, k) { for (let i = 0; i < 4; i++) e.add('box', ST.bolt, x + (i % 2 ? .45 : -.1) * k, y - i * 1.1 * k, z, .2 * k, 1.35 * k, .2 * k, 0, 0, i % 2 ? .55 : -.55); halos.push(x, y - 1.6 * k, z); }
function isle10(b, r, x, y, z, k) { b.add('cone', ST.stone2, x, y - 2.2 * k, z, 4 * k, 4 * k, 4 * k, PI, r() * 6, 0, ST.dark); b.add('cyl', 0x6fc08a, x, y - .1, z, 3.9 * k, .5, 3.9 * k); }
function turret(b, e, x, y, z, k, h) { b.add('cyl', ST.stone, x, y + h / 2, z, 2.6 * k, h, 2.6 * k, 0, 0, 0, ST.stone2); b.add('cone', ST.roof, x, y + h + 1.8 * k, z, 3.6 * k, 3.6 * k, 3.6 * k, 0, 0, 0, 0x2f459c); b.add('cyl6', ST.gold, x, y + h + 4.2 * k, z, .12, 1.4 * k, .12); b.add('box', ST.red, x + .55 * k, y + h + 4.5 * k, z, 1 * k, .55 * k, .08); for (let i = 1; i < 3; i++) e.add('ball', 0xffe9a0, x, y + h * i / 3, z + 1.3 * k, .5 * k, .9 * k, .3); }
function stormSide(S, b, e, r, K) {
  edges(S, b, ST.gold);
  if (S.i === 0) both(k => { turret(b, e, k * 5.5, -3, 10, 1, 8); cloud(b, r, k * 6, -3, 8, 7); });
  if (K === 'clouds') every(S, HW + 2, 4.2, (s, i) => both(k => { cloud(b, r, k * (4.4 + r()), -1.4 + r() * .5, -s, 2.8 + r()); if ((i * 3 + k + 9) % 6 === 0) bolt(e, k * (5 + r() * 2), 6 + r() * 2, -s, 1); }), 5);
  if (K === 'skyway') every(S, HW + 2, 5.6, (s, i) => both(k => { column(b, k * 3.8, -.6, -s, (i + (k > 0)) % 3 ? 5.6 : 2.6 + r(), (i + (k > 0)) % 3 > 0); if (i % 3 === 1) { isle10(b, r, k * 9, .5 + r() * 2, -s, 1); turret(b, e, k * 9, .6, -s, .6, 2.6); } }), 6);
  if (K === 'rainbow') { every(S, HW + 9, 26, (s, i) => RAIN.forEach((c, q) => e.add('arch', c, 0, -1, -s - q * .02, 15 - q * .4, 18 - q * .48, 2, 0, 0, 0, 1)), 14); every(S, 9, 7, s => both(k => cloud(b, r, k * (6.5 + r() * 2), -1.5, -s, 4))); }
  if (K === 'keep') every(S, HW + 2, 4, (s, i) => both(k => { b.add('box', ST.stone, k * 3.8, .7, -s, .8, 2, 4, 0, 0, 0, ST.stone2); b.add('box', ST.stone, k * 3.8, 1.95, -s, .8, .55, 1.6); if (i % 3 === 0) turret(b, e, k * 4.6, -1, -s, .75, 5.5); else if (i % 3 === 2) { b.add('cyl6', ST.gold, k * 3.8, 3.3, -s, .12, 2.4, .12); b.add('box', k > 0 ? ST.red : ST.roof, k * 3.8 - k * .5, 4, -s, 1, .8, .08); } }), 5);
  every(S, 11, 12, s => both(k => { cloud(b, r, k * (11 + r() * 6), -4 + r() * 2, -s, 7 + r() * 4, r() < .4 ? ST.dark : ST.cloud); if (r() < .25) bolt(e, k * (13 + r() * 8), 10 + r() * 5, -s - 3, 2); }));
}
function stormEnd(b, e, r, L) {
  const z = -(L + 16); both(k => turret(b, e, k * 4.4, -2, -(L - 8), .8, 8)); RAIN.forEach((c, q) => e.add('arch', c, 0, 2.4, -(L - 8) - q * .02, 9.4 - q * .4, 9.4 - q * .4, 3, 0, 0, 0, 1)); checker(b, L, 0xffffff, ST.gold);
  isle10(b, r, 0, 0, z + 1, 5.5); b.add('box', ST.stone, 0, 4, z - 2, 12, 8, 7, 0, 0, 0, ST.stone2); for (let i = -4; i <= 4; i++) b.add('box', ST.stone, i * 1.4, 8.4, z + 1.2, .9, .9, .8); b.add('box', 0x3a3a6e, 0, 2.1, z + 1.6, 3.6, 4.2, .3); e.add('box', ST.gold, 0, 1.8, z + 1.8, 2.6, 3.4, .1); halos.push(0, 2, z + 3);
  both(k => { turret(b, e, k * 7.4, 0, z - 2, 1.3, 11); cloud(b, r, k * 12, -1, z + 5, 8); }); turret(b, e, 0, 7, z - 4, 1.2, 8);
}
Object.assign(SCN, { egypt: [egyptSide, egyptEnd], ice: [iceSide, iceEnd], volcano: [volcanoSide, volcanoEnd], city: [citySide, cityEnd], storm: [stormSide, stormEnd] });

/* ---- pavimenti 6-10 (512 px: meno memoria) ---- */
{
  const mk = fn => () => { const t = canvas2d(512, 512, g => { g.scale(.5, .5); fn(g, 1024, 1024); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
  const R = (g, x, y, a, b, q, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); }, O = (g, x, y, a, b, c, t = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fill(); };
  const slabs = (seam, cs, cols, rows, seed, q = 22) => (g, w, h) => { const r = rng(seed); R(g, 0, 0, w, h, 0, seam); const a = w / cols, b = h / rows; for (let k = 0; k < rows; k++) for (let i = -1; i <= cols; i++) { const x = i * a + (k % 2) * a / 2; R(g, x + 6, k * b + 6, a - 12, b - 12, q, cs[floor(r() * cs.length)]); R(g, x + 22, k * b + 16, a - 60, 9, 5, '#ffffff33'); } };
  const specks = (base, cs, n, seed, extra) => (g, w, h) => { const r = rng(seed); R(g, 0, 0, w, h, 0, base); for (let i = 0; i < n; i++) O(g, r() * w, r() * h, 3 + r() * 8, 3 + r() * 5, cs[i % cs.length]); extra?.(g, w, h, r); };
  floorTex.dunes = mk(specks('#eec27a', ['#e2b166', '#f7d494', '#d9a45c'], 500, 101, (g, w, h) => { g.lineWidth = 9; for (let i = 0; i < 14; i++) { g.strokeStyle = i % 2 ? '#dca85e' : '#ffe0a6'; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, (i + .5) * h / 14 + sin(x / w * PI2 * 2 + i * 2) * 14); g.stroke(); } }));
  floorTex.colonnade = mk(slabs('#b08448', ['#f0d9a4', '#e8cd90', '#f6e3b4'], 4, 6, 102));
  floorTex.sphinx = mk((g, w, h) => { slabs('#a87c44', ['#ebcf94', '#e3c384'], 4, 4, 103)(g, w, h); R(g, w * .34, 0, w * .32, h, 0, '#2f7fd0'); R(g, w * .37, 0, w * .26, h, 0, '#f0c14c'); for (let k = 0; k < 4; k++) { O(g, w / 2, (k + .5) * h / 4, 46, 30, '#24b3a6'); O(g, w / 2, (k + .5) * h / 4, 16, 16, '#d9543a'); } });
  floorTex.tomb = mk((g, w, h) => { const a = w / 6; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) { R(g, i * a, k * a, a, a, 0, '#6a4a38'); R(g, i * a + 5, k * a + 5, a - 10, a - 10, 12, (i + k) % 2 ? '#d9b06a' : '#2f8f9a'); if ((i + k) % 2) O(g, (i + .5) * a, (k + .5) * a, 26, 26, '#b98a48'); } });
  floorTex.snow = mk(specks('#eef6ff', ['#dcebfb', '#ffffff', '#cfe1f7'], 500, 104, (g, w, h, r) => { for (let i = 0; i < 12; i++) { const x = w * (i % 2 ? .42 : .58) + (r() - .5) * 40, y = i * h / 12 + 30; O(g, x, y, 24, 34, '#c3d8f2', i % 2 ? -.2 : .2); } }));
  floorTex.floes = mk((g, w, h) => { const r = rng(105); R(g, 0, 0, w, h, 0, '#a6e4fb'); g.lineCap = 'round'; for (let i = 0; i < 40; i++) { g.strokeStyle = i % 3 ? '#ffffffcc' : '#62b4e6'; g.lineWidth = 3 + r() * 7; let x = r() * w, y = 40 + r() * (h - 80); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) g.lineTo(x += (r() - .5) * 150, y += (r() - .5) * 90); g.stroke(); } });
  floorTex.icecave = mk(slabs('#3f7fc4', ['#8fd6fa', '#a8e4ff', '#78c4f0', '#b9a8f4'], 5, 5, 106, 46));
  floorTex.village = mk((g, w, h) => { specks('#e4f0fc', ['#cfe1f7', '#ffffff'], 250, 107)(g, w, h); for (let k = 0; k < 8; k++) { R(g, w * .14, k * h / 8 + 14, w * .72, h / 8 - 28, 16, '#a8714c'); R(g, w * .18, k * h / 8 + 22, w * .64, 12, 6, '#c28a62'); O(g, w * .2, k * h / 8 + h / 16, 10, 10, '#6a4434'); O(g, w * .8, k * h / 8 + h / 16, 10, 10, '#6a4434'); } });
  const lava = (seam, cs, cols, rows, seed) => (g, w, h) => { slabs(seam, cs, cols, rows, seed, 40)(g, w, h); const r = rng(seed + 1); for (let i = 0; i < 90; i++) O(g, r() * w, 20 + r() * (h - 40), 3 + r() * 6, 3 + r() * 6, i % 5 ? '#4a3658aa' : '#ffb03a'); };
  floorTex.basalt = mk(lava('#ff8a2a', ['#6e5870', '#7a6278', '#645068'], 4, 5, 108));
  floorTex.chains = mk((g, w, h) => { R(g, 0, 0, w, h, 0, '#3a3050'); for (let k = 0; k < 8; k++) { R(g, 10, k * h / 8 + 10, w - 20, h / 8 - 20, 16, '#77749a'); for (let i = 0; i < 12; i++) R(g, 50 + i * 80, k * h / 8 + 44, 44, 16, 8, '#9a97bc'); O(g, 36, k * h / 8 + h / 16, 14, 14, '#ffc53d'); O(g, w - 36, k * h / 8 + h / 16, 14, 14, '#ffc53d'); } });
  floorTex.mine = mk((g, w, h) => { specks('#8a6a66', ['#765856', '#a07e74'], 400, 109)(g, w, h); for (let k = 0; k < 8; k++) R(g, 60, k * h / 8 + 30, w - 120, 56, 12, '#8f5c40'); for (const x of [.18, .39, .61, .82]) { R(g, w * x - 13, 0, 26, h, 0, '#55536e'); R(g, w * x - 5, 0, 8, h, 0, '#b6b4d4'); } });
  floorTex.forge = mk(lava('#2e2040', ['#8a5a64', '#7a4e5c', '#96646a'], 5, 6, 110));
  floorTex.street = mk((g, w, h) => { specks('#3e3d74', ['#47467f', '#353466'], 600, 111)(g, w, h); for (const x of [w / 3, w * 2 / 3]) for (let k = 0; k < 4; k++) R(g, x - 9, k * h / 4 + 40, 18, h / 4 - 90, 9, '#ffe35a'); R(g, 14, 0, 16, h, 0, '#5ef2ff'); R(g, w - 30, 0, 16, h, 0, '#ff5fd0'); });
  floorTex.billboard = mk((g, w, h) => { const a = w / 6; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) { R(g, i * a, k * a, a, a, 0, '#2a2860'); R(g, i * a + 6, k * a + 6, a - 12, a - 12, 18, (i * 3 + k) % 7 === 0 ? '#ff5fd0' : (i + k * 5) % 11 === 0 ? '#5ef2ff' : (i + k) % 2 ? '#514ea0' : '#46438c'); } });
  floorTex.tunnel = mk((g, w, h) => { R(g, 0, 0, w, h, 0, '#332f70'); g.lineWidth = 16; for (let k = -1; k < 6; k++) { g.strokeStyle = k % 2 ? '#5ef2ff' : '#ff5fd0'; g.beginPath(); g.moveTo(w * .2, k * h / 6 + 130); g.lineTo(w / 2, k * h / 6); g.lineTo(w * .8, k * h / 6 + 130); g.stroke(); } for (const x of [w / 3, w * 2 / 3]) R(g, x - 4, 0, 8, h, 0, '#8a86d8'); });
  floorTex.roofs = mk(slabs('#3f3d7a', ['#7a76c0', '#6e6ab4', '#8682cc'], 5, 8, 112, 14));
  floorTex.clouds = mk(specks('#c9d0fa', ['#e6eaff', '#ffffff', '#b2b9ee'], 90, 113, (g, w, h, r) => { for (let i = 0; i < 26; i++) { const x = r() * w, y = 60 + r() * (h - 120); for (let k = 0; k < 4; k++) O(g, x + k * 34 - 50, y - (k % 3) * 14, 34, 30, '#ffffffcc'); } }));
  floorTex.skyway = mk(slabs('#8a80bc', ['#ece8fc', '#dcd6f4', '#f6f2ff'], 4, 4, 114));
  floorTex.rainbow = mk((g, w, h) => { const c = ['#ff6f7c', '#ffac4c', '#ffe66a', '#7fe498', '#6ccfff', '#ae8cff'], a = w / 6; c.forEach((q, i) => { R(g, i * a, 0, a + 1, h, 0, q); R(g, i * a + 26, 0, 14, h, 0, '#ffffff44'); }); });
  floorTex.keep = mk(slabs('#5f5896', ['#b6b0dc', '#a9a2d2', '#c4bfe8'], 5, 6, 115));
}

/* ---- cieli 6-10 ---- */
const disc = (g, x, y, R, c, a = '00') => { const q = g.createRadialGradient(x, y, R * .7, x, y, R * 2.6); q.addColorStop(0, c + 'aa'); q.addColorStop(1, c + a); g.fillStyle = q; g.fillRect(x - R * 3, y - R * 3, R * 6, R * 6); g.fillStyle = c; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); };
const stars = (g, r, w, h, n) => { for (let i = 0; i < n; i++) { g.fillStyle = ['#ffffff', '#bfe6ff', '#fff0bd'][i % 3] + (r() < .6 ? '88' : 'ff'); g.beginPath(); g.arc(r() * w, r() * h, .8 + r() * 2, 0, 7); g.fill(); } };
function egyptSky() {
  return dome([[0, '#3f7fd8'], [.3, '#79b8ee'], [.43, '#ffd9a0'], [.5, '#ffbe7a'], [1, '#ffbe7a']], (g, w, h, hz) => { const r = rng(14); disc(g, w * .75, hz - 190, 110, '#fff3c0');
    for (let i = 0; i < 9; i++) puffs(g, r, 200 + r() * (w - 400), hz - 330 - r() * 250, .6 + r() * .5, ['#ffd9b0', '#fff2dc']);
    for (let i = 0; i < 12; i++) { const x = 120 + i * w / 12 + r() * 120, a = 90 + r() * 170; g.fillStyle = '#e0a064'; g.beginPath(); g.moveTo(x - a, hz + 10); g.lineTo(x, hz - a * .85); g.lineTo(x + a, hz + 10); g.fill(); g.fillStyle = '#c4824e'; g.beginPath(); g.moveTo(x, hz - a * .85); g.lineTo(x + a, hz + 10); g.lineTo(x + a * .25, hz + 10); g.fill(); }
    hills(g, w, h, hz, 70, '#f0b468', 6, 2, '#ffbe7a'); });
}
function iceSky() {
  return dome([[0, '#0e1a4a'], [.3, '#1f3a7a'], [.44, '#3f78b4'], [.5, '#9fd4ee'], [1, '#9fd4ee']], (g, w, h, hz) => { const r = rng(15); stars(g, r, w, hz - 250, 800);
    for (const [c, y, a, f] of [['#4dffb0', 470, 130, 3], ['#5ee6ff', 360, 90, 5], ['#c08cff', 560, 110, 4]]) for (let x = 0; x < w; x += 6) { const t = x / w * PI2, yy = hz - y + sin(t * f) * a * .6 + sin(t * f * 3 + 1) * 30, q = g.createLinearGradient(0, yy - 190, 0, yy + 40); q.addColorStop(0, c + '00'); q.addColorStop(.8, c + (x % 48 < 18 ? '66' : '40')); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x, yy - 190, 7, 230); }
    disc(g, w * .72, hz - 640, 54, '#f4f8ff'); hills(g, w, h, hz, 240, '#8fb8e8', 7, 1, '#9fd4ee'); hills(g, w, h, hz, 150, '#cfe4fa', 11, 3, '#9fd4ee'); hills(g, w, h, hz, 60, '#f0f8ff', 9, 0, '#c4e4f6'); });
}
function volcanoSky() {
  return dome([[0, '#2a1040'], [.28, '#5a1c58'], [.42, '#b83a4a'], [.5, '#ff8a3a'], [1, '#ff8a3a']], (g, w, h, hz) => { const r = rng(16); stars(g, r, w, hz - 500, 250);
    for (let i = 0; i < 30; i++) puffs(g, r, 160 + r() * (w - 320), hz - 300 - r() * 420, .9 + r(), ['#48204c', '#5e2a54', '#7a3656']);
    for (let i = 0; i < 6; i++) { const x = (i + .3) * w / 6 + r() * 200, H = 180 + r() * 170; g.fillStyle = '#54224a'; g.beginPath(); g.moveTo(x - H * 1.4, hz + 30); g.lineTo(x - H * .28, hz - H); g.lineTo(x + H * .28, hz - H); g.lineTo(x + H * 1.4, hz + 30); g.fill(); disc(g, x, hz - H, 16, '#ffd23f'); g.strokeStyle = '#ff9a3a'; g.lineWidth = 11; for (const s of [-1, .2, 1]) { g.beginPath(); g.moveTo(x + s * H * .2, hz - H); g.quadraticCurveTo(x + s * H * .3, hz - H * .5, x + s * H * .8, hz + 10); g.stroke(); } }
    hills(g, w, h, hz, 70, '#3a1838', 9, 2, '#ff8a3a'); });
}
function citySky() {
  return dome([[0, '#0c0a34'], [.3, '#241a66'], [.43, '#5a2a9c'], [.5, '#d85ac0'], [1, '#2c2a66']], (g, w, h, hz) => { const r = rng(17); stars(g, r, w, hz - 300, 600); disc(g, w * .75, hz - 420, 100, '#ffd0f0');
    for (const [c, a, n] of [['#4a2c88', 260, 70], ['#33226c', 170, 90]]) for (let i = 0; i < n; i++) { const x = i * w / n + r() * 30, H = 50 + r() * a, W = 40 + r() * 70; g.fillStyle = c; g.fillRect(x, hz - H, W, H + 60); for (let y = hz - H + 14; y < hz; y += 24) for (let u = 8; u < W - 10; u += 18) if (r() < .25) { g.fillStyle = ['#ffe9a0', '#8ff4ff', '#ff9ade'][floor(r() * 3)]; g.fillRect(x + u, y, 8, 11); } } });
}
function stormSky() {
  const G0 = dome([[0, '#1a1650'], [.25, '#3a358c'], [.4, '#7a6ac4'], [.5, '#f4a8c4'], [.62, '#8a90d0'], [1, '#5a62b0']], (g, w, h, hz) => { const r = rng(18); stars(g, r, w, hz - 600, 300);
    for (let i = 0; i < 60; i++) puffs(g, r, 160 + r() * (w - 320), hz - 260 - r() * 480, .8 + r() * 1.1, ['#4c4694', '#6660ac', '#8c86cc']);
    for (let i = 0; i < 14; i++) { let x = 150 + r() * (w - 300), y = hz - 420 - r() * 120; g.strokeStyle = '#fff6b0'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x += (k % 2 ? 46 : -30), y += 55); g.stroke(); }
    for (let i = 0; i < 70; i++) puffs(g, r, 160 + r() * (w - 320), hz + 30 + r() * 420, 1 + r(), ['#8c90d4', '#b2b6ec', '#e0e2ff']); });
  return G0;
}
Object.assign(SKY, { egypt: egyptSky, ice: iceSky, volcano: volcanoSky, city: citySky, storm: stormSky });
Object.assign(THEME, {
  egypt: { fog: 0xffbe7a, near: 46, far: 148, bg: 0xffbe7a, hemi: [0xfff4e0, 0xd09a70, 2.1], sun: [0xfff0c8, 2.2], dust: 0xffe0a0, edge: 0xc9a266, dark: 0x8a5a3a, wall: [0xf0d9a4, 0x2f7fd0, 0x8a5a3a, 0xd9543a, 0xffc53d], wet: [0xffe0a0, 0xf2c879], step: 0xffe9c0, mark: 0x2f7fd0, dv: .2, water: [0xe0a85c, 0xc4884a, 0xffe6a8, .25] },
  ice: { fog: 0x9fd4ee, near: 40, far: 135, bg: 0x9fd4ee, hemi: [0xf2fbff, 0x7aa8e0, 2.05], sun: [0xf0f8ff, 1.85], dust: 0xffffff, edge: 0x6fa8e0, dark: 0x2a5a9c, wall: [0x8fd0f4, 0x2a5a9c, 0xf4faff, 0xe0455a, 0x3fd0ff], wet: [0xffffff, 0x9ff0ff], step: 0xffffff, mark: 0xe0455a, dv: -1.4, water: [0x2f7fb8, 0x1a4a86, 0xbfffe6, .5] },
  volcano: { fog: 0xc8503e, near: 36, far: 125, bg: 0x2a1040, hemi: [0xffdcc8, 0x8a4a70, 2.05], sun: [0xffc9a0, 1.95], dust: 0xffb040, edge: 0x3a2a44, dark: 0x3a2a44, wall: [0x6a5468, 0x3a2a44, 0x2a1c34, 0xff8a2a, 0xffd23f], wet: [0xffd23f, 0xff6a2a], step: 0x9a8090, mark: 0xffd23f, dv: 1.3, water: [0xff7a22, 0xd8341c, 0xffe060, .2] },
  city: { fog: 0x4a2c88, near: 40, far: 135, bg: 0x0c0a34, hemi: [0xe8e0ff, 0x6a5ac8, 2.1], sun: [0xd8d0ff, 1.7], dust: 0x8ff4ff, edge: 0x2a2860, dark: 0x2a2860, wall: [0x454293, 0x2a2860, 0x1c1a48, 0xff5fd0, 0x5ef2ff], wet: [0x5ef2ff, 0xff5fd0], step: 0xc8c4ff, mark: 0xffe35a, dv: -.3, water: [0x2a2a70, 0x161648, 0xff7ad8, .75] },
  storm: { fog: 0x8a84c8, near: 40, far: 135, bg: 0x1a1650, hemi: [0xf0f0ff, 0x7a70c0, 2.05], sun: [0xffe8d0, 1.95], dust: 0xd8e4ff, edge: 0x6a66a8, dark: 0x6a66a8, wall: [0xd9d4f0, 0x6a66a8, 0x4a4688, 0xe0506a, 0xffd35a], wet: [0xffffff, 0xd8dcff], step: 0xffffff, mark: 0xe0506a, dv: -2.2 },
});

/* ================= OSTACOLI ================= */
const OB = {
  lantern: { kind: 'block', d: .55, make: () => { const g = new THREE.Group(), e = new Batch(); g.add(part(b => lantern(b, e, 0, 0, 0, 1.12)), e.mesh(glow, false)); return g; } },
  daruma: { kind: 'block', d: .6, make: () => part(b => {
    b.add('ball', COL.red, 0, .85, 0, 1.55, 1.75, 1.4); b.add('ball', COL.white, 0, 1.02, .3, 1.05, .95, .95); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .23, 1.12, .68, .34, .36, .2); b.add('ball', 0x20142e, s * .23, 1.1, .77, .15, .17, .1); b.add('box', 0x20142e, s * .24, 1.36, .68, .36, .1, .12, 0, 0, s * -.35); b.add('ball', COL.gold, s * .42, .42, .52, .24, .3, .2); }
    b.add('box', 0x20142e, 0, .82, .76, .26, .07, .1); b.add('box', COL.gold, 0, .4, .68, .12, .5, .1);
  }) },
  drum: { kind: 'block', d: .6, make: () => part(b => {
    b.add('box', COL.dark, -.45, .3, 0, .16, .6, 1); b.add('box', COL.dark, .45, .3, 0, .16, .6, 1); b.add('box', COL.dark, 0, .16, 0, 1.2, .14, .2);
    b.add('cyl', COL.red, 0, 1.15, 0, 1.5, 1.05, 1.5, PI / 2); for (const s of [-1, 1]) { b.add('cyl', COL.white, 0, 1.15, s * .55, 1.36, .08, 1.36, PI / 2); b.add('torus', COL.gold, 0, 1.15, s * .53, 1.42, 1.42, .7); } b.add('torus', COL.dark, 0, 1.15, .6, .55, .55, .3); b.add('ball', COL.dark, 0, 1.15, .6, .3, .3, .06);
  }) },
  fence: { kind: 'low', d: .35, make: () => part(b => { for (const k of [-1, 0, 1]) { b.add('cyl', 0xe9b84f, k * .7, .46, 0, .2, .96, .2, 0, 0, 0, 0xb9792f); } for (const y of [.3, .74]) b.add('cyl', 0xffe08a, 0, y, .1, .19, 1.74, .19, 0, 0, PI / 2); for (const k of [-1, 0, 1]) for (const y of [.3, .74]) b.add('ball', COL.red, k * .7, y, .1, .25, .27, .27); }) },
  rope: { kind: 'high', d: .4, make: () => part(b => {
    for (const s of [-1, 1]) { b.add('cyl', COL.red, s * 2.72, 1.5, 0, .34, 3, .34); b.add('cyl', COL.dark, s * 2.72, 3.05, 0, .46, .22, .46); }
    b.add('rope', COL.straw, 0, 1.94, 0, 1, 1, 1, 0, 0, 0, 0xd9a552);
    for (const x of [-1.75, -.6, .6, 1.75]) { b.add('box', 0xffffff, x - .06, 1.36, .12, .26, .22, .04); b.add('box', 0xffffff, x + .06, 1.18, .12, .26, .22, .04); }
  }) },
  spikes: { kind: 'spike', d: .7, make: () => {
    const g = new THREE.Group(); g.add(part(b => { b.add('box', COL.dark, 0, .04, 0, 1.6, .1, 1.5); b.add('box', COL.red, 0, .05, .78, 1.66, .14, .1); b.add('box', COL.red, 0, .05, -.78, 1.66, .14, .1); }, false));
    const u = part(b => { for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) { b.add('cyl6', COL.bam, -.5 + i * .5, .28, -.45 + k * .45, .2, .56, .2); b.add('cone', COL.white, -.5 + i * .5, .72, -.45 + k * .45, .2, .4, .2); } }); g.add(u); g.rise = u; return g;
  } },
  log: { kind: 'swing', d: .6, make: () => {
    const g = new THREE.Group(); g.add(part(b => { for (const s of [-1, 1]) { b.add('box', COL.red2, s * 3.05, 2.8, 0, .36, 6, .36); b.add('box', COL.gold, s * 3.05, 1.2, 0, .42, .16, .42); } b.add('box', COL.red2, 0, 5.85, 0, 6.9, .4, .44); }, false));
    const u = new THREE.Group(); u.position.y = 5.7; u.add(part(b => { for (const s of [-1, 1]) b.add('box', COL.straw, 0, -2.35, s * .55, .09, 4.5, .09); b.add('cyl', COL.wood2, 0, -4.75, 0, 1.0, 1.9, 1.0, PI / 2); for (const s of [-1, 1]) { b.add('cyl', COL.gold, 0, -4.75, s * .82, 1.08, .22, 1.08, PI / 2); b.add('cyl', COL.white, 0, -4.75, s * .96, .7, .06, .7, PI / 2); } })); g.add(u); g.swing = u; return g;
  } },
};
const duo = fn => { const g = new THREE.Group(), b = new Batch(), e = new Batch(); fn(b, e); if (b.p.length) g.add(b.mesh(toy)); if (e.p.length) g.add(e.mesh(glow, false)); return g; };
Object.assign(OB, {
  crystal: { kind: 'block', d: .55, make: () => duo((b, e) => { b.add('rock', SP.rock, 0, .1, 0, 1.6, .7, 1.4, 0, 0, 0, SP.rock2); gems(e, 0, .2, 0, 1.15, SP.mg, 0x8a3df0); }) },
  alien: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add(lat([[0, .5], [.2, .47], [.38, .3], [.42, .05], [.4, -.25], [.5, -.46], [.4, -.5], [0, -.5]], 20, 24), SP.gr, 0, .85, 0, 1.6, 1.7, 1.4, 0, 0, 0, 0x3fb07a); b.add('ball', 0xffffff, 0, 1.1, .46, .66, .66, .34); b.add('ball', 0x2a1f4d, 0, 1.08, .6, .32, .36, .16); b.add('dot', 0xffffff, .08, 1.18, .68, .1, .1, .06); b.add('smile', 0x2a1f4d, 0, .68, .57, .4, .26, .3); for (const s of [-1, 1]) { b.add('cyl6', SP.gr, s * .34, 1.75, 0, .08, .55, .08, 0, 0, s * -.35); e.add('dot', SP.ye, s * .45, 2.05, 0, .26, .26, .26); b.add('ball', SP.gr, s * .72, .6, .1, .26, .5, .26, 0, 0, s * .5); } }) },
  crate: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('box', SP.hull, 0, .8, 0, 1.45, 1.45, 1.2); for (const y of [.18, 1.42]) b.add('box', SP.or, 0, y, 0, 1.55, .24, 1.3); for (const s of [-1, 1]) b.add('box', SP.or, s * .66, .8, 0, .24, 1.4, 1.3); e.add('ball', SP.cy, 0, .8, .56, .62, .62, .22); b.add('torus', SP.dk, 0, .8, .6, .72, .72, .7); b.add('cyl', SP.dk, 0, 1.65, 0, .4, .24, .4); e.add('ball', 0xff5a6a, 0, 1.84, 0, .34, .34, .34); }) },
});
// stessi comportamenti, aspetto diverso
const SKIN = { space: {
  fence: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', SP.hull, s * .74, .46, 0, .26, .96, .26); b.add('ball', SP.or, s * .74, .98, 0, .32, .26, .32); b.add('cyl', SP.dk, s * .74, .05, 0, .42, .12, .42); } for (const y of [.28, .54, .8]) { e.add('cyl', 0xff4f7a, 0, y, 0, .13, 1.42, .13, 0, 0, PI / 2); e.add('cyl6', 0xffffff, 0, y, .05, .05, 1.42, .05, 0, 0, PI / 2); } }),
  rope: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', SP.hull, s * 2.72, 1.4, 0, .5, 3, .5); b.add('ball', SP.or, s * 2.72, 3, 0, .7, .6, .7); b.add('box', SP.dk, s * 2.6, 1.9, 0, .5, 1, .8); } e.add('cyl', 0xff4f7a, 0, 1.92, 0, .62, 5, .62, 0, 0, PI / 2); e.add('cyl', 0xffd0e0, 0, 1.92, .1, .32, 5, .5, 0, 0, PI / 2); for (let i = -2; i <= 2; i++) e.add('torus', SP.ye, i * .95, 1.92, 0, .95, .95, .6, 0, PI / 2); }),
  spikes: () => { const g = new THREE.Group(); g.add(part(b => { b.add('box', SP.dk, 0, .04, 0, 1.6, .12, 1.5); for (const z of [-.78, .78]) b.add('box', SP.or, 0, .06, z, 1.66, .15, .14); })); const u = duo((b, e) => { for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) e.add('gem', SP.cy, -.5 + i * .5, .42, -.45 + k * .45, .5, 1.0, .5, 0, i + k, 0, 0x4a5bff); }); g.add(u); g.rise = u; return g; },
  log: () => { const g = new THREE.Group(); g.add(part(b => { for (const s of [-1, 1]) { b.add('cyl', SP.hull, s * 3.1, 2.8, 0, .46, 6, .46); b.add('cyl', SP.or, s * 3.1, 1.2, 0, .56, .3, .56); } b.add('box', SP.hull, 0, 5.85, 0, 6.9, .5, .6); b.add('ball', SP.or, 0, 5.7, 0, .8, .7, .8); })); const u = duo((b, e) => { e.add('cyl', SP.cy, 0, -1.9, 0, .16, 3.7, .16); b.add('rock', SP.rock, 0, -4.7, 0, 2, 1.95, 2, 0, 0, 0, SP.rock2); for (const [x, y, z] of [[.4, .5, .72], [-.45, .1, .84], [.2, -.4, .84]]) b.add('ball', SP.rock2, x, -4.7 + y, z, .46, .4, .2); e.add('torus', SP.cy, 0, -3.8, 0, 1.1, 1.1, 1, PI / 2); }); u.position.y = 5.7; g.add(u); g.swing = u; return g; },
} };
// facce e braccia degli ostacoli dei quadri 3, 4 e 5: comportamento identico, aspetto diverso
const rising = (base, fn) => () => { const g = new THREE.Group(); g.add(part(base)); const u = duo(fn); g.add(u); g.rise = u; return g; };
const swinging = (base, fn) => () => { const g = new THREE.Group(); g.add(duo(base)); const u = duo(fn); u.position.y = 5.7; g.add(u); g.swing = u; return g; };
const grid9 = fn => { for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) fn(-.5 + i * .5, -.45 + k * .45, i + k); };
Object.assign(OB, {
  cupcake: { kind: 'block', d: .6, make: () => duo(b => { cupcake(b, 0, 0, 0, 1.02, CA.pink, CA.sky); for (let i = 0; i < 9; i++) b.add('dot', [0xffffff, CA.lemon, CA.mint][i % 3], cos(i * 2.4) * .62, 1.2 + (i % 3) * .16, sin(i * 2.4) * .62, .1, .22, .1, 0, 0, i); }) },
  budino: { kind: 'block', d: .6, make: () => duo(b => { b.add('cyl', 0xffffff, 0, .06, 0, 1.75, .12, 1.6); b.add(lat([[0, .5], [.26, .49], [.33, .42], [.42, -.3], [.46, -.46], [.42, -.5], [0, -.5]], 26, 22), 0xffdf8e, 0, .8, 0, 1.7, 1.45, 1.55, 0, 0, 0, 0xf2b75a); b.add(lat([[0, .5], [.27, .49], [.35, .4], [.36, .26], [.3, .24], [0, .24]], 26, 18), CA.choc, 0, .82, 0, 1.72, 1.48, 1.58); for (let i = 0; i < 7; i++) b.add('ball', CA.choc, sin(i * .9) * .6, 1.12 - (i % 3) * .07, cos(i * .9) * .55, .24, .46, .2); for (const s of [-1, 1]) { b.add('ball', 0x3a2030, s * .22, .82, .6, .16, .24, .12); b.add('dot', 0xffffff, s * .22 + .03, .88, .66, .06, .07, .04); b.add('ball', 0xff9a8a, s * .4, .66, .56, .2, .12, .1); } b.add('smile', 0x3a2030, 0, .66, .64, .24, .18, .3); b.add('ball', CA.red, 0, 1.68, 0, .34, .34, .34); }) },
  macaron: { kind: 'block', d: .6, make: () => duo(b => { macaron(b, 0, 0, 0, 1, CA.mint); macaron(b, .06, .82, 0, .88, CA.lilac); }) },
  riccio: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('ball', 0x7a4fd0, 0, .82, 0, 1.15, 1.15, 1.1, 0, 0, 0, 0x45308f); for (let i = 0; i < 46; i++) { const y = 1 - 2 * (i + .5) / 46, q = sqrt(1 - y * y), a = i * 2.4, x = cos(a) * q, z = sin(a) * q; if (z > .62 && abs(y) < .55 || y < -.7) continue; b.add('cone', 0xb583ff, x * .72, .82 + y * .72, z * .7, .15, .52, .15, Math.acos(clamp(y, -1, 1)) * (z / (q || 1)), 0, -Math.acos(clamp(y, -1, 1)) * (x / (q || 1)), 0x5a3ab0); } for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .2, .92, .5, .3, .34, .2); b.add('ball', 0x20142e, s * .18, .9, .59, .15, .19, .1); } b.add('smile', 0x20142e, 0, .6, .55, .24, -.14, .3); }) },
  forziere: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('box', SE.wood, 0, .5, 0, 1.55, .95, 1.1, 0, 0, 0, SE.wood2); b.add('cyl', SE.wood, 0, 1.02, 0, 1.1, 1.55, 1, 0, 0, PI / 2); for (const x of [-.6, 0, .6]) { b.add('box', SE.gold, x, .5, 0, .16, 1, 1.18); b.add('cyl', SE.gold, x, 1.02, 0, 1.18, .16, 1.08, 0, 0, PI / 2); } b.add('box', SE.gold, 0, .98, .56, .36, .42, .14); b.add('ball', 0x5a3a30, 0, .96, .64, .12, .16, .06); for (let i = 0; i < 6; i++) b.add('ball', SE.gold, -.7 + i * .28, .1, .68, .26, .12, .26); }) },
  anfora: { kind: 'block', d: .55, make: () => duo(b => { b.add(lat([[0, .5], [.2, .5], [.22, .46], [.13, .38], [.14, .3], [.38, .12], [.42, -.06], [.26, -.36], [.16, -.44], [.24, -.5], [0, -.5]], 24, 34), 0xf08a5a, 0, .95, 0, 1.6, 1.9, 1.6, 0, 0, 0, 0xc05a40); for (const y of [1.0, .72]) b.add('torus', 0xffe9c0, 0, y, 0, 1.3, 1.3, .5, PI / 2); for (const s of [-1, 1]) b.add('torus', 0xd8704c, s * .38, 1.5, 0, .56, .62, .8); coral(b, rng(3), .5, 0, .35, .4, SE.pink); }) },
  zucca: { kind: 'block', d: .6, make: () => duo((b, e) => pumpkin(b, e, 0, 0, 0, 1.4)) },
  lapide: { kind: 'block', d: .5, make: () => duo((b, e) => { tomb(b, 0, 0, 0, 1.3); b.add('blob', 0x6fae7a, -.5, .1, .3, .7, .4, .6); candle(b, e, .55, .15, .38, .35, 1.2); }) },
  calderone: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('ball', 0x4c4e80, 0, .82, 0, 1.6, 1.4, 1.5, 0, 0, 0, 0x2a2b52); b.add('torus', 0x6a6ca8, 0, 1.3, 0, 1.3, 1.25, 1.6, PI / 2); e.add('cyl', CS.gr, 0, 1.34, 0, 1.12, .1, 1.08, 0, 0, 0, 1); for (const [x, y, z, k] of [[.2, 1.5, .1, .34], [-.25, 1.45, -.1, .26], [0, 1.72, 0, .2]]) e.add('ball', 0xc8ffc0, x, y, z, k, k, k, 0, 0, 0, 0x5fe08a); for (const s of [-1, 1]) { b.add('ball', 0x3a3b68, s * .5, .14, .2, .26, .4, .26); b.add('torus', 0x6a6ca8, s * .82, .95, 0, .4, .4, .9, 0, PI / 2); } }) },
});
SKIN.candy = {
  fence: () => duo(b => { for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) b.add('cyl', i % 2 ? 0xffffff : CA.red, s * .74, .14 + i * .24, 0, .25, .25, .25, 0, 0, 0, .9); b.add('ball', CA.lemon, s * .74, 1.02, 0, .36, .34, .36); } for (const y of [.34, .74]) for (let i = 0; i < 7; i++) b.add('cyl6', i % 2 ? 0xffffff : CA.pink2, -.63 + i * .21, y, 0, .2, .22, .2, 0, 0, PI / 2, .95); }),
  rope: () => duo(b => { for (const s of [-1, 1]) { b.add('cyl', CA.choc, s * 2.72, 1.5, 0, .55, 3.1, .55); b.add('puff', 0xffffff, s * 2.72, 3.1, 0, 1, .8, 1); b.add('ball', CA.red, s * 2.72, 3.55, 0, .34, .34, .34); } for (let i = 0; i < 19; i++) b.add('cyl', i % 2 ? 0xffffff : CA.red, -2.52 + i * .28, 1.96, 0, .58, .29, .58, 0, 0, PI / 2, .92); for (let i = 0; i < 12; i++) b.add('ball', 0xffffff, -2.4 + i * .436, 2.22, .04, .52, .34, .66); for (let i = 0; i < 9; i++) b.add('ball', 0xffffff, -2.2 + i * .55, 2 - (i % 3) * .1, .26, .2, .46, .16); }),
  spikes: rising(b => { b.add('box', CA.choc, 0, .05, 0, 1.62, .14, 1.55); for (const z of [-.78, .78]) b.add('box', CA.cream, 0, .08, z, 1.68, .16, .15); }, b => grid9((x, z, i) => { b.add('cyl6', SWEET[i % 5], x, .28, z, .22, .56, .22); b.add('cone', CA.cream, x, .7, z, .22, .34, .22); b.add('cone', SWEET[i % 5], x, .82, z, .1, .16, .1); })),
  log: swinging(b => { both(k => { for (let i = 0; i < 12; i++) b.add('cyl', i % 2 ? 0xffffff : CA.mint2, k * 3.1, .1 + i * .5, 0, .42, .5, .42, 0, 0, 0, .92); b.add('ball', CA.lemon, k * 3.1, 6.1, 0, .8, .8, .8); }); b.add('box', CA.choc, 0, 5.85, 0, 6, .5, .56); }, b => { b.add('cyl6', 0xffffff, 0, -1.9, 0, .16, 3.8, .16); b.add('torus', CA.dough, 0, -4.6, 0, 1.55, 1.55, 2.6, 0, 0, 0, CA.dough2); b.add('torus', CA.pink, 0, -4.6, .14, 1.56, 1.56, 2.2, 0, 0, 0, .95); for (let i = 0; i < 12; i++) b.add('dot', [0xffffff, CA.lemon, CA.sky][i % 3], cos(i * .524) * .78, -4.6 + sin(i * .524) * .78, .36, .08, .22, .08, 0, 0, i); }),
};
SKIN.sea = {
  fence: () => duo(b => { b.add('rock', SE.rock, 0, .02, 0, 1.75, .5, .8, 0, 0, 0, SE.rock2); for (let i = 0; i < 5; i++) { const x = -.66 + i * .33, h = .62 + (i % 2) * .2; b.add('tap', i % 2 ? SE.or : 0xff5f6e, x, .1 + h / 2, 0, .24, h, .24, 0, 0, (i - 2) * -.1); b.add('dot', 0xffffff, x + (i - 2) * .05, .12 + h, 0, .24, .24, .24); b.add('tap', SE.or, x + .1, .42, .08, .14, .4, .14, 0, 0, -.7); } }),
  rope: () => duo(b => { for (const s of [-1, 1]) { b.add('rock', SE.rock, s * 2.8, 1.2, 0, 1.1, 3.2, 1.2, 0, s, 0, SE.rock2); coral(b, rng(5), s * 2.8, 2.5, 0, .45, SE.ye); } b.add('rope', 0xa565e8, 0, 1.96, 0, 1, 1.12, 1.12, 0, 0, 0, 0x6a3ab8); for (let i = 0; i < 13; i++) { const x = -2.2 + i * .366, f = 1 - (x / 2.65) ** 2; b.add('torus', 0xffb7e4, x, 1.84 - .26 * f, .3 + .1 * f, .3, .3, .8, .35); } }),
  spikes: rising(b => { b.add('box', SE.marble, 0, .05, 0, 1.62, .14, 1.55, 0, 0, 0, SE.marble2); for (const z of [-.78, .78]) b.add('box', SE.gold, 0, .07, z, 1.68, .16, .15); }, b => grid9((x, z, i) => { b.add('cone', i % 2 ? SE.ye : 0xfff6e0, x, .45, z, .3, .95, .3, 0, 0, 0, SE.or); b.add('torus', SE.or, x, .2, z, .28, .28, .4, PI / 2); })),
  log: swinging(b => { both(k => { column(b, k * 3.1, -.2, 0, 5.8); }); b.add('box', SE.marble, 0, 6.05, 0, 7, .5, 1); }, b => { for (let i = 0; i < 9; i++) b.add('torus', 0x6d8fa3, 0, -.3 - i * .38, 0, .3, .5, .9, 0, i % 2 * PI / 2); b.add('torus', SE.gold, 0, -3.75, 0, .5, .5, 1); b.add('cyl', 0x55788f, 0, -4.6, 0, .34, 1.7, .34); b.add('cyl', 0x55788f, 0, -4.05, 0, .24, 1.2, .24, 0, 0, PI / 2); b.add('arc', 0x55788f, 0, -4.75, 0, 1.75, 1.5, 1.6, 0, 0, PI); for (const s of [-1, 1]) b.add('cone', SE.gold, s * .88, -4.6, 0, .5, .6, .4, 0, 0, s * -.3); b.add('ball', SE.gold, 0, -5.4, 0, .5, .4, .5); }),
};
SKIN.spook = {
  fence: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', CS.bone, s * .74, .4, 0, .2, .85, .2); b.add('ball', CS.bone, s * .74, 1, 0, .46, .44, .46); for (const q of [-1, 1]) e.add('dot', 0xff9a3a, s * .74 + q * .1, 1.02, .2, .12, .14, .08); } for (const y of [.3, .66]) { b.add('cyl', CS.bone, 0, y, .02, .15, 1.3, .15, 0, 0, PI / 2); for (const s of [-1, 1]) for (const q of [-1, 1]) b.add('dot', CS.bone, s * .6, y + q * .08, .06, .2, .2, .2); } }),
  rope: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl', CS.st, s * 2.72, 1.5, 0, .6, 3.1, .6, 0, 0, 0, CS.st2); b.add('ball', CS.st, s * 2.72, 3.15, 0, .8, .6, .8); } b.add('rope', 0xf3f1ff, 0, 2.0, 0, 1, .8, .8, 0, 0, 0, 0xbfc3ee); for (let i = 0; i < 9; i++) { const x = -2.1 + i * .525; b.add('cyl6', 0xe6e6ff, x, 2.45, 0, .05, 1, .05, 0, 0, (i - 4) * .16); } b.add('box', 0xe6e6ff, 0, 2.95, 0, 5.2, .06, .06);
    b.add('ball', CS.vio, 0, 1.75, .3, .95, .8, .8, 0, 0, 0, 0x5a3a9c); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .17, 1.82, .66, .27, .3, .16); b.add('dot', 0x20142e, s * .15, 1.8, .74, .13, .16, .08); for (let i = 0; i < 4; i++) { b.add('cyl6', 0x5a3a9c, s * (.6 + i * .05), 1.95 - i * .14, .3 - i * .1, .08, .7, .08, 0, 0, s * (-1 - i * .22)); } } b.add('smile', 0x20142e, 0, 1.6, .67, .26, .18, .3); }),
  spikes: rising(b => { b.add('box', CS.st, 0, .05, 0, 1.62, .14, 1.55, 0, 0, 0, CS.st2); for (const z of [-.78, .78]) b.add('box', CS.or, 0, .07, z, 1.68, .16, .15); }, b => grid9((x, z) => { b.add('cyl6', 0x8a8fc4, x, .3, z, .13, .6, .13); b.add('gem', 0xe6ebff, x, .78, z, .34, .5, .34, 0, 0, 0, 0x8a8fc4); })),
  log: swinging((b, e) => { both(k => { b.add('cyl', CS.wood, k * 3.1, 2.8, 0, .5, 6, .5); torch(b, e, k * 3.1, 2.4, .4); }); b.add('box', CS.wood, 0, 5.85, 0, 7, .55, .6); b.add('ball', CS.gold, 0, 5.75, 0, .7, .6, .8); }, b => { b.add('cyl', CS.wood, 0, -2.2, 0, .2, 4.6, .2); for (const y of [-3.6, -4.4]) b.add('cyl', CS.gold, 0, y, 0, .32, .2, .32); for (const s of [-1, 1]) { const w = lat([[0, .5], [.3, .42], [.46, .2], [.5, 0], [.46, -.2], [.3, -.42], [0, -.5]], 20, 16); b.add(w, 0xffedb0, s * .48, -4.3, 0, 1.25, 1.5, .2, 0, 0, 0, 0xff8a3a); } b.add('ball', CS.gold, 0, -4.9, 0, .4, .4, .4); }),
};
// pedana che lancia in aria
const PADC = { candy: [CA.mint, CA.pink2, 0xffffff, 0xff4d62], sea: [0xffa9cf, 0xffffff, 0xffe9f4, 0x17a0c0], spook: [CS.vio, 0xffffff, 0x8dff9a, 0x3a2a7a] };
const padProto = {}; function newPad() {
  const t = level.theme, c = PADC[t]; return (padProto[t] ||= duo((b, e) => { b.add('ball', c[0], 0, .02, 0, 6.1, .85, 2.3, 0, 0, 0, .75); b.add('box', c[1], 0, .16, .98, 5.5, .34, .26); b.add('box', c[1], 0, .16, -.98, 5.5, .34, .26); for (const x of [-1.75, 0, 1.75]) { e.add('cyl', c[2], x, .4, 0, 1.45, .12, 1.35, 0, 0, 0, 1); for (const z of [-.12, .3]) for (const s of [-1, 1]) e.add('box', c[3], x + s * .22, .49, z, .62, .06, .17, 0, s * .7, 0, 1); }
    both(k => { padPost[t]?.(b, k); if (t === 'candy') { cane(b, k * 2.85, 0, 0, 1.5, -k); } if (t === 'sea') { for (let i = -2; i <= 2; i++) b.add('leaf', 0xffc4de, k * 2.85, .7, i * .16, .3, 1.7, .5, i * .42, 0, 0, 0xff8ab8); } if (t === 'spook') { b.add('tap', CS.bone, k * 2.8, .5, 0, .5, 1.1, .5); b.add('half', CS.red, k * 2.8, .95, 0, 1.3, 1.2, 1.3); for (let i = 0; i < 4; i++) b.add('dot', 0xffffff, k * 2.8 + cos(i * 1.6) * .42, 1.35, sin(i * 1.6) * .42, .24, .16, .24); } }); })).clone();
}
// ostacoli dei quadri 6-10: comportamento identico, aspetto diverso
const eyes = (b, x, y, z, k = 1, c = 0x20142e) => { for (const s of [-1, 1]) { b.add('ball', 0xffffff, x + s * .2 * k, y, z, .28 * k, .32 * k, .18 * k); b.add('ball', c, x + s * .18 * k, y - .02 * k, z + .09 * k, .14 * k, .18 * k, .08 * k); } };
const spikesOf = (base, rim, a, c, h = .8) => rising(b => { b.add('box', base, 0, .05, 0, 1.62, .14, 1.55); for (const z of [-.78, .78]) b.add('box', rim, 0, .08, z, 1.68, .16, .15); }, b => grid9((x, z) => { b.add('cone', a, x, h / 2, z, .32, h, .32, 0, 0, 0, c); }));
const posts = (b, c, c2, top, h = 3.1) => { for (const s of [-1, 1]) { b.add('cyl', c, s * 2.72, h / 2, 0, .55, h, .55, 0, 0, 0, c2); b.add('ball', top, s * 2.72, h + .15, 0, .7, .6, .7); } };
const gantry = (c, c2, top) => (b, e) => { both(k => { b.add('cyl', c, k * 3.1, 2.8, 0, .46, 6, .46, 0, 0, 0, c2); b.add('ball', top, k * 3.1, 5.95, 0, .7, .7, .7); }); b.add('box', c, 0, 5.85, 0, 6.6, .46, .56); };
Object.assign(OB, {
  scarabeo: { kind: 'block', d: .6, make: () => duo(b => { b.add('ball', EG.teal, 0, .75, 0, 1.5, 1.25, 1.45, 0, 0, 0, 0x136a70); b.add('box', EG.gold, 0, 1.37, -.05, .1, .1, 1.1); b.add('ball', 0x1f8f96, 0, .72, .6, .95, .85, .6); eyes(b, 0, .86, .86); b.add('smile', 0x20142e, 0, .55, .9, .25, .18, .3); for (const s of [-1, 1]) { b.add('cone', EG.gold, s * .25, 1.42, .55, .18, .6, .18, .5, 0, s * -.5); for (const z of [-.4, .05, .45]) b.add('cyl6', 0x20505a, s * .76, .28, z, .14, .6, .14, 0, 0, s * -.8); } }) },
  vaso: { kind: 'block', d: .55, make: () => duo(b => { b.add(lat([[0, .5], [.3, .48], [.34, .4], [.44, .1], [.4, -.25], [.26, -.5], [0, -.5]], 22, 24), EG.stone, 0, .72, 0, 1.6, 1.45, 1.5, 0, 0, 0, EG.stone2); for (const [y, c] of [[.55, EG.blue], [.85, EG.red]]) b.add('torus', c, 0, y, 0, 1.35, 1.3, .7, PI / 2); b.add('ball', EG.gold, 0, 1.6, 0, .9, .75, .85); b.add('box', EG.blue, 0, 1.55, -.1, 1.2, .7, .4); eyes(b, 0, 1.62, .4, .8); for (const s of [-1, 1]) b.add('cone', EG.gold, s * .3, 2.08, 0, .26, .5, .2, 0, 0, s * -.3); }) },
  sarcofago: { kind: 'block', d: .6, make: () => duo(b => { b.add('box', EG.stone2, 0, .1, 0, 1.6, .2, 1.1); b.add(lat([[0, .5], [.22, .46], [.34, .28], [.4, .08], [.3, -.34], [.24, -.5], [0, -.5]], 18, 22), EG.gold, 0, 1.05, 0, 1.75, 1.8, 1, 0, 0, 0, 0xd8902f); b.add('box', EG.blue, 0, 1.55, .1, 1.2, .5, .8); b.add('ball', 0xe8b58a, 0, 1.5, .42, .62, .66, .3); eyes(b, 0, 1.55, .56, .65); for (let i = 0; i < 4; i++) b.add('box', i % 2 ? EG.blue : EG.teal, 0, 1.04 - i * .2, .46 - i * .03, 1.06 - i * .1, .1, .16); }) },
  pupazzo: { kind: 'block', d: .6, make: () => duo(b => { b.add('ball', IC.snow, 0, .55, 0, 1.45, 1.15, 1.35, 0, 0, 0, IC.snow2); b.add('ball', IC.snow, 0, 1.35, 0, 1, .9, .95, 0, 0, 0, IC.snow2); eyes(b, 0, 1.5, .4, .7); b.add('cone', 0xff8a3a, 0, 1.32, .66, .2, .5, .2, PI / 2); b.add('torus', IC.red, 0, 1.02, 0, .9, .85, 1.5, PI / 2); b.add('cyl', 0x2a3560, 0, 1.92, 0, .62, .45, .62); b.add('cyl', 0x2a3560, 0, 1.72, 0, .95, .08, .95); for (const y of [.5, .75]) b.add('ball', 0x2a3560, 0, y, .66, .14, .14, .1); for (const s of [-1, 1]) b.add('cyl6', IC.wood2, s * .8, 1, 0, .08, .8, .08, 0, 0, s * -1); }) },
  cubo: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('box', IC.ice, 0, .82, 0, 1.55, 1.5, 1.2, 0, 0, 0, IC.ice2); for (const [x, y] of [[-.5, 1.3], [-.5, 1.05]]) b.add('box', 0xffffff, x, y, .62, .14, y > 1.2 ? .14 : .26, .04); penguin(b, .1, .3, .52, .75); b.add('puff', IC.snow, 0, 1.62, 0, 1.7, .5, 1.35); }) },
  slitta: { kind: 'block', d: .6, make: () => duo(b => { for (const s of [-1, 1]) { b.add('box', IC.wood2, s * .62, .12, 0, .14, .14, 1.5); b.add('arc', IC.wood2, s * .62, .42, .72, .6, .6, .4, 0, PI / 2, -PI / 2); b.add('box', IC.wood2, s * .62, .3, -.3, .1, .3, .1); } b.add('box', IC.wood, 0, .5, 0, 1.45, .2, 1.3); for (const [x, y, z, k, c] of [[-.34, 1, 0, .75, IC.red], [.4, .95, .1, .65, IC.green], [0, 1.6, -.05, .55, 0x3f6fd0]]) { b.add('box', c, x, y, z, k, k, k); b.add('box', 0xffe35a, x, y, z, k + .03, k + .03, .14); b.add('box', 0xffe35a, x, y, z, .14, k + .03, k + .03); b.add('ball', 0xffe35a, x, y + k / 2 + .08, z, .3, .18, .2); } }) },
  masso: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('rock', VO.rock, 0, .85, 0, 1.6, 1.7, 1.35, 0, 0, 0, VO.rock2); for (const [x, y, a] of [[-.4, .6, .5], [.35, .5, -.7], [0, 1.45, 1.3]]) e.add('box', VO.ye, x, y, .66, .1, .55, .08, 0, 0, a, VO.or); for (const s of [-1, 1]) { e.add('ball', VO.ye, s * .26, 1.05, .66, .26, .2, .1); b.add('box', VO.rock2, s * .28, 1.27, .68, .42, .13, .12, 0, 0, s * .4); } }) },
  barile: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('cyl', VO.red, 0, .8, 0, 1.35, 1.55, 1.3, 0, 0, 0, 0x9a2a2a); for (const y of [.3, 1.3]) b.add('torus', VO.iron, 0, y, 0, 1.38, 1.33, 1.2, PI / 2); b.add('cyl', VO.iron, 0, 1.6, 0, 1.1, .1, 1.1); e.add('leaf', 0xfff0a8, 0, 1.95, 0, .6, .8, .4, 0, 0, 0, VO.or); b.add('box', 0xffe35a, 0, .82, .66, .7, .6, .06); b.add('cone', 0x20142e, 0, .84, .72, .34, .42, .1); }) },
  carrello: { kind: 'block', d: .6, make: () => duo(b => cart(b, 0, 0, 0)) },
  idrante: { kind: 'block', d: .55, make: () => duo((b, e) => { b.add('cyl', 0xff5a5a, 0, .75, 0, 1, 1.35, 1, 0, 0, 0, 0xc03048); b.add('half', 0xff5a5a, 0, 1.42, 0, 1.05, .9, 1.05); b.add('cyl', 0xffd658, 0, 1.92, 0, .3, .2, .3); b.add('cyl', 0xffd658, 0, .14, 0, 1.4, .26, 1.4); for (const s of [-1, 1]) b.add('cyl', 0xffd658, s * .62, .82, 0, .5, .4, .5, 0, 0, PI / 2); eyes(b, 0, 1.12, .46, .85); b.add('smile', 0x20142e, 0, .72, .52, .3, .22, .3); }) },
  robot: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('box', 0xc8ccee, 0, .66, 0, 1.3, 1, 1); b.add('box', 0xe4e6fa, 0, 1.52, 0, 1.05, .7, .9); b.add('box', 0x20204a, 0, 1.54, .46, .86, .42, .04); for (const s of [-1, 1]) { e.add('ball', CY.cy, s * .2, 1.56, .5, .2, .22, .06); b.add('cyl', 0x6a66b8, s * .45, .1, 0, .46, .24, .46); b.add('ball', 0x6a66b8, s * .78, .7, 0, .3, .6, .3); } b.add('cyl6', 0x6a66b8, 0, 2.02, 0, .07, .35, .07); e.add('ball', CY.mg, 0, 2.24, 0, .22, .22, .22); e.add('box', CY.mg, 0, .7, .52, .6, .14, .04); }) },
  cono: { kind: 'block', d: .55, make: () => duo(b => { for (const [x, z, k] of [[-.34, 0, 1], [.42, .12, .76]]) { b.add('box', 0x2a2860, x, .07, z, .95 * k, .14, .95 * k); b.add('cone', 0xff8a2a, x, .9 * k, z, .9 * k, 1.7 * k, .9 * k); b.add('torus', 0xffffff, x, .72 * k, z, .56 * k, .56 * k, 1.2 * k, PI / 2); b.add('torus', 0xffffff, x, 1.1 * k, z, .36 * k, .36 * k, 1.2 * k, PI / 2); } }) },
  nuvoletta: { kind: 'block', d: .6, make: () => duo((b, e) => { b.add('puff', 0x8a86c8, 0, 1, 0, 1.6, 1.2, 1.3, 0, 0, 0, 0x565294); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .24, 1.12, .62, .3, .3, .16); b.add('ball', 0x20142e, s * .22, 1.1, .7, .14, .17, .08); b.add('box', 0x2a2860, s * .26, 1.36, .68, .36, .1, .08, 0, 0, s * .45); } b.add('smile', 0x20142e, 0, .78, .68, .34, -.2, .3); e.add('box', ST.bolt, -.3, .34, 0, .16, .5, .14, 0, 0, -.5); e.add('box', ST.bolt, .3, .26, 0, .16, .5, .14, 0, 0, .5); }) },
  armatura: { kind: 'block', d: .6, make: () => duo(b => { b.add('cyl', 0xc8d0ec, 0, .7, 0, 1.2, 1, 1, 0, 0, 0, 0x8a92c0); b.add('ball', 0xc8d0ec, 0, 1.55, 0, .95, .9, .9); b.add('box', 0x2a2860, 0, 1.55, .43, .66, .14, .08); b.add('cone', ST.red, 0, 2.2, 0, .4, .7, .4, -.35); for (const s of [-1, 1]) { b.add('ball', 0x9aa2d0, s * .64, 1.1, 0, .5, .46, .6); b.add('cyl', 0x8a92c0, s * .3, .14, 0, .46, .3, .46); } b.add('cyl6', ST.gold, 0, .76, .53, .8, .1, .8, PI / 2); b.add('cyl6', ST.roof, 0, .76, .59, .5, .08, .5, PI / 2); }) },
  cristallo: { kind: 'block', d: .55, make: () => duo((b, e) => { b.add('puff', ST.cloud, 0, .2, 0, 1.7, .7, 1.4, 0, 0, 0, ST.cloud2); e.add('gem', 0xfff6b0, 0, 1.2, 0, 1.1, 1.8, 1.1, 0, .3, 0, 0xffa53a); for (const s of [-1, 1]) e.add('gem', 0xd8c8ff, s * .55, .7, 0, .6, 1, .6, 0, 0, s * -.3, 0x8a6ad8); }) },
});
SKIN.egypt = {
  fence: () => duo(b => { for (const s of [-1, 1]) { b.add('box', EG.stone, s * .74, .5, 0, .3, 1, .4); b.add('cone', EG.gold, s * .74, 1.14, 0, .34, .34, .4); } for (const [y, c] of [[.34, EG.blue], [.74, EG.red]]) { b.add('box', c, 0, y, 0, 1.3, .2, .22); for (const x of [-.34, .34]) b.add('ball', EG.gold, x, y, .12, .2, .2, .08); } }),
  rope: () => duo(b => { posts(b, EG.stone, EG.stone2, EG.gold); b.add('rope', EG.teal, 0, 1.96, 0, 1, 1.1, 1.1, 0, 0, 0, 0x136a70); for (let i = 0; i < 9; i++) { const x = -2 + i * .5; b.add('torus', i % 2 ? EG.gold : 0xfff0c0, x, 1.94 - .24 * (1 - (x / 2.65) ** 2), 0, .5, .62, .7, 0, PI / 2); } b.add('ball', EG.teal, 0, 1.75, .26, .7, .6, .6); eyes(b, 0, 1.84, .52, .8); b.add('box', 0xff5f6e, 0, 1.45, .56, .1, .3, .06); }),
  spikes: spikesOf(EG.dark, EG.gold, 0xfff0c0, EG.stone2),
  log: swinging(gantry(EG.stone, EG.stone2, EG.gold), b => { b.add('cyl6', 0xd8b070, 0, -1.9, 0, .14, 3.8, .14); b.add('ball', EG.gold, 0, -3.9, 0, .5, .5, .5); b.add('rock', EG.stone, 0, -4.75, 0, 1.9, 1.8, 1.7, 0, 0, 0, EG.stone2); eyes(b, 0, -4.6, .82, 1.3); b.add('box', EG.dark, 0, -5.1, .84, .6, .1, .08); b.add('box', EG.blue, 0, -4.05, 0, 1.4, .24, 1.6); }),
};
SKIN.ice = {
  fence: () => duo(b => { for (const s of [-1, 1]) { b.add('cyl6', IC.wood, s * .74, .5, 0, .24, 1, .24); b.add('puff', IC.snow, s * .74, 1.02, 0, .46, .3, .46); } for (const y of [.34, .72]) { b.add('cyl6', IC.red, 0, y, 0, .2, 1.4, .2, 0, 0, PI / 2); b.add('box', IC.snow, 0, y + .11, 0, 1.3, .08, .18); } }),
  rope: () => duo(b => { posts(b, IC.ice, IC.ice2, IC.snow); b.add('cyl', IC.ice, 0, 2.02, 0, .46, 5.4, .46, 0, 0, PI / 2, IC.ice2); b.add('puff', IC.snow, 0, 2.3, 0, 5.2, .32, .6); for (let i = 0; i < 13; i++) b.add('cone', IC.ice, -2.3 + i * .383, 1.72 - (i % 3) * .08, 0, .26, .5 + (i % 3) * .16, .26, PI, 0, 0, 0xffffff); }),
  spikes: spikesOf(IC.deep, IC.snow, 0xffffff, IC.ice2, .95),
  log: swinging(gantry(IC.wood, IC.wood2, IC.snow), b => { b.add('cyl6', 0xd8c090, 0, -1.9, 0, .14, 3.8, .14); b.add('ball', IC.snow, 0, -4.7, 0, 1.9, 1.9, 1.8, 0, 0, 0, IC.snow2); eyes(b, 0, -4.55, .88, 1.2); b.add('smile', 0x20142e, 0, -5.05, .9, .5, .36, .3); b.add('torus', IC.red, 0, -3.8, 0, 1, 1, 2, PI / 2); }),
};
SKIN.volcano = {
  fence: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl6', VO.iron, s * .74, .5, 0, .28, 1, .28); b.add('ball', VO.rock2, s * .74, 1.05, 0, .36, .36, .36); } for (const y of [.34, .72]) e.add('cyl6', VO.ye, 0, y, 0, .18, 1.4, .18, 0, 0, PI / 2, VO.or); }),
  rope: () => duo((b, e) => { posts(b, VO.rock, VO.rock2, VO.or); b.add('cyl', VO.iron, 0, 1.98, 0, .5, 5.4, .5, 0, 0, PI / 2); for (let i = -2; i <= 2; i++) b.add('torus', VO.rock2, i * 1.05, 1.98, 0, .62, .62, 2, 0, PI / 2); for (let i = 0; i < 11; i++) e.add('leaf', 0xfff0a8, -2.2 + i * .44, 2.45 + (i % 2) * .14, 0, .4, .8 + (i % 3) * .2, .3, 0, 0, 0, VO.or); }),
  spikes: spikesOf(VO.rock2, VO.or, VO.ye, VO.red),
  log: swinging((b, e) => { gantry(VO.iron, VO.rock2, VO.gold)(b, e); both(k => torch(b, e, k * 3.1, 2.4, .4)); }, (b, e) => { for (let i = 0; i < 9; i++) b.add('torus', VO.iron, 0, -.3 - i * .41, 0, .3, .52, .9, 0, i % 2 * PI / 2); b.add('ball', VO.rock2, 0, -4.75, 0, 1.8, 1.8, 1.7); for (const [x, y, z, a, c] of [[0, 1, 0, 0, 0], [-1, .2, 0, 1.4, 0], [1, .2, 0, -1.4, 0], [-.7, -.75, 0, 2.4, 0], [.7, -.75, 0, -2.4, 0]]) b.add('cone', 0xc8c4e0, x, -4.75 + y, z, .4, .6, .4, 0, 0, a); for (const s of [-1, 1]) e.add('ball', VO.ye, s * .3, -4.6, .84, .3, .24, .1); }),
};
SKIN.city = {
  fence: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('box', 0x6a66b8, s * .74, .5, 0, .2, 1, .3); e.add('ball', CY.ye, s * .74, 1.14, 0, .3, .3, .3); } b.add('box', 0xffffff, 0, .7, 0, 1.45, .34, .16); b.add('box', 0xffffff, 0, .28, 0, 1.45, .16, .12); for (let i = -2; i <= 2; i++) b.add('box', 0xff4f6a, i * .3, .7, .09, .14, .4, .02, 0, 0, -.6); }),
  rope: () => duo((b, e) => { posts(b, 0x6a66b8, 0x3a3870, CY.mg); b.add('box', 0x20204a, 0, 2.05, 0, 5.3, .8, .4); for (const y of [1.66, 2.44]) e.add('box', CY.mg, 0, y, 0, 5.4, .1, .46); for (let i = -4; i <= 4; i++) e.add('box', i % 2 ? CY.cy : CY.ye, i * .55, 2.05, .23, .26, .4, .04, 0, 0, i % 2 ? .3 : -.3); }),
  spikes: rising(b => { b.add('box', 0x20204a, 0, .05, 0, 1.62, .14, 1.55); for (const z of [-.78, .78]) b.add('box', CY.ye, 0, .08, z, 1.68, .16, .15); }, (b, e) => grid9((x, z, i) => { b.add('cyl6', 0x8a86d8, x, .25, z, .16, .5, .16); e.add('gem', i % 2 ? CY.cy : CY.mg, x, .72, z, .34, .62, .34); })),
  log: swinging(gantry(0x6a66b8, 0x3a3870, CY.cy), (b, e) => { b.add('cyl6', 0xc8ccee, 0, -1.9, 0, .14, 3.8, .14); b.add('box', 0x454293, 0, -4.7, 0, 2, 1.7, .7); for (const y of [-.9, .9]) e.add('box', CY.mg, 0, -4.7 + y, 0, 2.15, .14, .8); for (const x of [-1.05, 1.05]) e.add('box', CY.cy, x, -4.7, 0, .14, 1.9, .8); eyes(b, 0, -4.5, .38, 1.4); e.add('box', CY.ye, 0, -5.15, .38, .8, .16, .06); }),
};
SKIN.storm = {
  fence: () => duo((b, e) => { for (const s of [-1, 1]) { b.add('cyl6', ST.stone, s * .74, .5, 0, .28, 1, .28); e.add('ball', ST.bolt, s * .74, 1.12, 0, .34, .34, .34); } for (let i = 0; i < 6; i++) for (const y of [.36, .72]) e.add('box', ST.bolt, -.55 + i * .22, y + (i % 2 ? .08 : -.08), 0, .09, .3, .09, 0, 0, i % 2 ? .9 : -.9); }),
  rope: () => duo((b, e) => { posts(b, ST.stone, ST.stone2, ST.gold); RAIN.forEach((c, i) => e.add('box', c, 0, 1.7 + i * .12, 0, 5.2, .12, .34)); for (const s of [-1, 1]) b.add('puff', ST.cloud, s * 2.3, 1.95, .1, 1.1, .9, .8, 0, 0, 0, ST.cloud2); }),
  spikes: spikesOf(ST.dark, ST.gold, ST.bolt, 0xffa53a, .9),
  log: swinging(gantry(ST.stone, ST.stone2, ST.gold), (b, e) => { for (let i = 0; i < 9; i++) b.add('torus', ST.gold, 0, -.3 - i * .41, 0, .3, .52, .9, 0, i % 2 * PI / 2); b.add('box', 0x9aa2d0, 0, -4.75, 0, 2.2, 1.3, 1.1); for (const x of [-1.15, 1.15]) b.add('box', ST.gold, x, -4.75, 0, .3, 1.5, 1.3); e.add('box', ST.bolt, -.12, -4.6, .57, .18, .6, .06, 0, 0, -.5); e.add('box', ST.bolt, .12, -4.95, .57, .18, .6, .06, 0, 0, -.5); }),
};
Object.assign(PADC, { egypt: [EG.teal, EG.gold, 0xffffff, 0xd9543a], ice: [0x7fd0ff, 0xffffff, 0xffffff, 0xe0455a], volcano: [VO.or, VO.iron, VO.ye, 0x8a2a2a], city: [0x454293, CY.cy, 0xffffff, 0xff5fd0], storm: [0xdfe4ff, ST.gold, 0xffffff, 0x6a66a8] });
const padPost = {
  egypt: (b, k) => { b.add('cyl', EG.stone, k * 2.85, .6, 0, .5, 1.3, .5); b.add('ball', EG.gold, k * 2.85, 1.45, 0, .55, .55, .55); },
  ice: (b, k) => shard(b, k * 2.85, 0, 0, .55, k),
  volcano: (b, k) => { b.add('cone', VO.rock, k * 2.85, .7, 0, .9, 1.5, .9); b.add('ball', VO.or, k * 2.85, 1.45, 0, .36, .36, .36); },
  city: (b, k) => { b.add('cyl', 0x6a66b8, k * 2.85, .65, 0, .28, 1.4, .28); b.add('torus', CY.mg, k * 2.85, 1.4, 0, .7, .7, 1.6, PI / 2); },
  storm: (b, k) => { b.add('puff', ST.cloud, k * 2.85, .5, 0, 1.1, .9, 1.1); b.add('gem', ST.gold, k * 2.85, 1.3, 0, .6, .9, .6); },
};

const proto = {}; const newOb = t => { const src = proto[level.theme + '/' + t] ||= (SKIN[level.theme]?.[t] || OB[t].make)(), m = src.clone(); if (src.rise) m.rise = m.children[1]; if (src.swing) m.swing = m.children[1]; return m; };

/* ================= COSTRUZIONE DEL PERCORSO ================= */
let level, levelI = 0, segs = [], total = 0, coinTotal = 0;
const world = new THREE.Group(); scene.add(world);

// punto del tratto alla distanza s: posizione e direzione, seguendo la curva
const AL = { x: 0, z: 0, a: 0 };
function along(S, s) { const T0 = S.path, n = T0.length / 3 - 1; if (s <= 0) { AL.x = 0; AL.z = -s; AL.a = 0; return AL; } const e = n * 3; if (s >= S.L) { const d = s - S.L; AL.a = T0[e + 2]; AL.x = T0[e] + sin(AL.a) * d; AL.z = T0[e + 1] - cos(AL.a) * d; return AL; } const f = s / S.L * n, i = min(floor(f), n - 1), t = f - i, k = i * 3; AL.x = lerp(T0[k], T0[k + 3], t); AL.z = lerp(T0[k + 1], T0[k + 4], t); AL.a = lerp(T0[k + 2], T0[k + 5], t); return AL; }
function bendPath(L, net, wave) { const n = Math.ceil(L * 2), T0 = new Float32Array((n + 1) * 3), h = L / n, A = s => { const u = clamp((s - 9) / (L - 26), 0, 1); return net * u * u * u * (u * (u * 6 - 15) + 10) + wave * sin(PI * u) ** 2; }; let x = 0, z = 0; for (let i = 0; i <= n; i++) { T0[i * 3] = x; T0[i * 3 + 1] = z; T0[i * 3 + 2] = A(i * h); const m = A((i + .5) * h); x += sin(m) * h; z -= cos(m) * h; } return T0; }
const place = (S, m, s, x, y = 0) => { const q = along(S, s); m.position.set(q.x + cos(q.a) * x, y, q.z + sin(q.a) * x); m.rotation.set(0, -q.a, 0); };
const iceMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .42, depthWrite: false });
// difficoltà nuove, una ogni dieci quadri: 1 ostacoli che si spostano, 2 strada che crolla, 3 vento e ghiaccio, 4 cose che cadono dall'alto
const MECH = [[], ['mover', 'mover', 'sweep'], ['crumble', 'path', 'path', 'mover'], ['mover', 'sweep', 'path'], ['strike', 'strike', 'sweep', 'path', 'crumble']], FIRST = [null, 'mover', 'path', 'mover', 'strike'];
function layout(L) {                       // cosa c'è su ogni tratto, sempre uguale a parità di seme
  const r = rng(L.seed); let x = 0, z = 0, a = 0, run = 0; total = 0; coinTotal = 0; segs = [];
  const len = L.segs.reduce((a, s) => a + s[1], 0), deck = []; let pw = ['magnet', 'shield', 'dash', 'double'], pi = 0;
  const draw = n => { if (!deck.length) deck.push(...(n < .3 ? ['wall1', 'jump', 'slide', 'wall2', 'pit', 'spike'] : n < .65 ? ['wall2', 'jump', 'slide', 'pit', 'mix', 'swing', 'spike'] : ['wall2', 'pit', 'mix', 'swing', 'half', 'jump', 'slide', 'combo', 'spike'].concat(MECH[L.mech || 0]))); return deck.splice(floor(r() * deck.length), 1)[0]; };
  let padNext = 1;
  // una pedana ogni due tratti circa, dove c'è posto per volare e atterrare
  const padT = (S, s, v, end) => L.pad && S.i >= padNext && s > 30 && s + v + 9 < end && !S.pads.length ? 'bounce' : null;
  L.segs.forEach(([kind, l, turn, net = 0, wave = 0], i) => {
    const S = { i, kind, L: l, turn, x, z, a, path: bendPath(l, net, wave), start: run, obs: [], coins: [], pows: [], pits: [], pads: [], zones: [] }; if (L.fx?.ice && i % 3 === 2) S.zones.push({ a: 14, b: l - (turn ? 16 : 26), ice: 1 });
    const block = () => L.blocks[floor(r() * 3)], ob = (t, s, ln) => S.obs.push({ t, s, x: ln * LANE, wide: t === 'rope' || t === 'log' });
    const coin = (s, ln, y = .75) => { S.coins.push({ s, x: ln * LANE, y }); coinTotal++; };
    const line = (a, ln, n = 5, st = 1.5) => { for (let k = 0; k < n; k++) coin(a + k * st, ln); };
    const arcs = (s, v, lns) => { for (const ln of lns) for (let k = -2; k <= 2; k++) { const u = .5 + k * .19; coin(s + k * .19 * v * JUMP_T, ln, .7 + 4 * JUMP_H * u * (1 - u) * .92); } };
    let s = i ? L.mech ? 23 : 17 : 20, tut = i ? [] : L.mech ? [FIRST[L.mech], 'jump', FIRST[L.mech]] : L.hard ? [] : ['wall1', 'jump', 'slide']; const end = l - (turn ? 15 : 24); let first = true;
    while (s < end) {
      const n = (run + s) / len, v = lerp(L.speed[0], L.speed[1], n), gap = lerp(L.gap[0], L.gap[1], n), ln = floor(r() * 3) - 1, t = padT(S, s, v, end) || tut.shift() || draw(n + L.hard); let ext = 0;
      if (t === 'wall1') { const a = i || L.hard ? ln : 0; ob(block(), s, a); const f = a === 0 ? (r() < .5 ? -1 : 1) : 0; line(s - 3, f); }
      else if (t === 'wall2') { for (const k of [-1, 0, 1]) if (k !== ln) ob(block(), s, k); line(s - 4, ln, 6); }
      else if (t === 'jump') { for (const k of [-1, 0, 1]) ob('fence', s, k); arcs(s, v, [ln]); }
      else if (t === 'slide') { ob('rope', s, 0); line(s - 3, ln); }
      else if (t === 'pit') { S.pits.push({ a: s - 2.1, b: s + 2.1, l: [-1, 0, 1] }); arcs(s, v, [ln]); }
      else if (t === 'bounce') { padNext = S.i + 2; S.pads.push({ s }); S.pits.push({ a: s + 2, b: s + 2 + v * .5, l: [-1, 0, 1] }); const l2 = clamp(ln + (ln > 0 ? -1 : ln < 0 ? 1 : r() < .5 ? 1 : -1), -1, 1); for (let k = 0; k < 9; k++) { const u = .1 + k * .1; coin(s - .5 + u * v, k < 4 ? ln : l2, .8 + 13.3 * u * (1 - u)); } ext = v + 1; }
      else if (t === 'half') { S.pits.push({ a: s - 5, b: s + 5, l: [-1, 0, 1].filter(k => k !== ln) }); line(s - 5, ln, 7); ext = 4; }
      else if (t === 'spike') { for (const k of [-1, 0, 1]) if (k !== ln) ob('spikes', s, k); arcs(s, v, [ln ? -ln : 1]); }
      else if (t === 'swing') { ob('log', s, 0); S.obs.at(-1).ph = r() < .5 ? 0 : PI; line(s + 2.5, ln, 4); }
      else if (t === 'mix') { for (const k of [-1, 0, 1]) ob(k === ln ? 'fence' : block(), s, k); arcs(s, v, [ln]); }
      else if (t === 'combo') { for (const k of [-1, 0, 1]) ob('fence', s, k); arcs(s, v, [ln]); const d = max(13, v * .85); ob('rope', s + d, 0); line(s + d - 2, ln, 4); ext = d; }
      else if (t === 'mover' || t === 'strike') { const m = [-1, 0, 1].filter(k => k !== ln), q = r() < .5 ? 0 : 1; ob(block(), s, m[q]); ob(block(), s, m[1 - q]); const o = S.obs.at(-1); o.v = v; if (t === 'mover') o.from = ln * LANE; else o.drop = 1; line(s - 3, ln, 5); }
      else if (t === 'sweep') { const k0 = ln ? -ln : (r() < .5 ? 1 : -1); for (const k of [-1, 0, 1]) ob(k === k0 ? block() : 'fence', s, k); const o = S.obs.find(o => o.s === s && o.x === k0 * LANE); o.v = v; if (L.mech === 4) o.drop = 1; else o.from = -k0 * LANE; arcs(s, v, [ln]); }
      else if (t === 'crumble') { S.pits.push({ a: s - 2.1, b: s + 2.1, l: [-1, 0, 1], cr: v }); arcs(s, v, [ln]); }
      else if (t === 'path') { const l2 = ln ? 0 : r() < .5 ? 1 : -1, h = 5.5; S.pits.push({ a: s - h, b: s + h, l: [-1, 0, 1].filter(k => k !== ln), cr: v }); line(s - 5, ln, 6, 1.8); if (s + h * 3 + 8 < end) { S.pits.push({ a: s + h + 8, b: s + h * 3 + 8, l: [-1, 0, 1].filter(k => k !== l2), cr: v }); line(s + h + 9, l2, 6, 1.8); ext = h * 2 + 8; } ext += 4; }
      if (L.fx?.wind && !first && i % 3 !== 2 && t !== 'bounce' && r() < .6 && s + ext + gap < end) { const z = s + ext + gap * .24; S.zones.push({ a: z, b: z + gap * .3, wind: r() < .5 ? 1 : -1 }); }
      if (!first && s + gap / 2 < end && S.pows.length === 0 && i && (i % 2 || i === 6)) { S.pows.push({ s: s + ext + gap / 2, x: (floor(r() * 3) - 1) * LANE, t: pw[pi++ % 4] }); }
      first = false; s += gap + ext;
    }
    if (S.coins.length < 14) line(5, 0, 4);
    S.coins = S.coins.filter(c => c.s < l - 3);
    segs.push(S); run += l; const q = along(S, l); x += q.x * cos(a) - q.z * sin(a); z += q.x * sin(a) + q.z * cos(a); a += q.a + turn * PI / 2;
  });
  coinTotal = segs.reduce((a, s) => a + s.coins.length, 0); total = run;
}

function decorate(S) {
  const r = rng(level.seed + S.i * 31), b = new Batch(), e = new Batch(), g = new THREE.Group(), a0 = S.i ? HW : -16, a1 = S.L + HW, K = S.kind;
  const inPit = (s, l) => S.pits.some(p => p.l.includes(l) && s > p.a && s < p.b);
  halos = []; const TH = THEME[level.theme], own = SCN[level.theme], space = !!own;
  // pavimento: tre corsie di assi (o lastre), con i buchi dove servono
  const fl = new Batch(), slab = (x, w, p, q) => { if (q - p > .02) fl.add('box', 0xffffff, x, -.17, -(p + q) / 2, w, .34, q - p, 0, 0, 0, .8); };
  let from = a0; for (const p of S.pits) { slab(0, 5.8, from, p.a); for (const l of [-1, 0, 1]) if (!p.l.includes(l)) slab(l * 1.93, 1.93, p.a, p.b); from = p.b; } slab(0, 5.8, from, a1);
  const nv = fl.p.length / 3, uv = new Float32Array(nv * 2); for (let i = 0; i < nv; i++) { uv[i * 2] = fl.p[i * 3] / 5.8 + .5; uv[i * 2 + 1] = -fl.p[i * 3 + 2] / 5.8; } g.add(...fl.bake(S, floorMat(K), false, uv));
  for (const s of [-1, 1]) { b.add('box', K === 'bridge' ? COL.red : TH.edge, s * (HW + .08), -.12, -(a0 + S.L - HW) / 2, .3, .55, S.L - HW - a0); }
  for (let s = a0 + 3; s < a1; s += 6) for (const k of [-1, 1]) if (!inPit(s, k)) b.add('cyl6', TH.dark, k * 2.2, TH.water || !own ? -1.5 : -.7, -s, .5, TH.water || !own ? 2.6 : 1, .5);
  for (const p of S.pits) for (const l of p.l) for (const q of [p.a, p.b]) { (space ? e : b).add('box', space ? TH.mark || SP.ye : COL.red, l * 1.92, .015, -(q + (q === p.a ? -.55 : .55)), 1.86, .04, .32); }
  const safe = (s, m) => s > a0 + m && s < S.L - m;
  const both = fn => { fn(-1); fn(1); };
  if (space) own[0](S, b, e, r, K); else if (S.i === 0) { toriiGate(b, 13, 7.6, 7.2); both(k => lantern(b, e, k * 2.3, 0, 9)); both(k => { island(b, r, k * 9, 8, 7); cherry(b, r, k * 8.4, 8, 1.15); }); }
  if (K === 'hall') {
    const s0 = S.i ? HW + 1 : 2; const n = floor((S.L - 5 - s0) / 5);
    for (let i = 0; i <= n; i++) { const s = s0 + i * 5; both(k => { b.add('cyl', COL.red, k * 3.4, 2.6, -s, .58, 6.3, .58); b.add('cyl', COL.gold, k * 3.4, .5, -s, .66, .22, .66); b.add('cyl', COL.gold, k * 3.4, 4.3, -s, .66, .22, .66); b.add('box', COL.dark, k * 3.4, 4.98, -s, 1.3, .3, .6); });
      if (i % 2 === 0) { b.add('box', COL.red2, 0, 6, -s, 8.4, .5, .5); b.add('box', COL.gold, 0, 6, -s + .27, .9, .3, .05); } else both(k => paper(b, e, k * 2.6, 4.3, -s, .85, i % 4 === 1 ? 0xff6b3a : 0xffb24a));
      if (i < n) both(k => { const m = -(s + 2.5); if ((i + k + 9) % 4 === 0) { b.add('box', COL.red, k * 3.4, .75, m, .14, .14, 4.4); b.add('box', COL.red, k * 3.4, .4, m, .1, .1, 4.4); return; }
        e.add('box', 0xffe2a8, k * 3.52, 2, m, .06, 2.7, 4.3, 0, 0, 0, .84); b.add('box', COL.dark, k * 3.45, .35, m, .2, .7, 4.4); b.add('box', COL.dark, k * 3.45, 3.4, m, .2, .24, 4.4); for (let q = -2; q <= 2; q++) b.add('box', COL.dark, k * 3.44, 2, m + q * .86, .12, 2.7, .09); for (const y of [1.35, 2.05, 2.75]) b.add('box', COL.dark, k * 3.44, y, m, .12, .08, 4.3); b.add('box', COL.white, k * 3.46, 4.2, m, .16, 1.35, 4.4); }); }
    const m = -(s0 + n * 2.5), l = n * 5 + 1.6; both(k => { b.add('box', COL.teal, k * 4.5, 5.55, m, 3.2, .3, l, 0, 0, k * -.42, .8); for (let i = 0; i < l / 1.1; i++) b.add('box', COL.teal2, k * 4.5, 5.72, m - l / 2 + i * 1.1 + .4, 3.2, .12, .22, 0, 0, k * -.42); b.add('box', COL.gold, k * 3.05, 6.2, m, .4, .3, l); });
  } else if (K === 'bridge') {
    for (let s = HW + .8; s < S.L - 3; s += 2.9) both(k => { const big = floor(s / 2.9) % 3 === 0; b.add('cyl', COL.red, k * 3.05, .5, -s, .3, big ? 1.6 : 1.2, .3); if (big) { b.add('ball', COL.gold, k * 3.05, 1.45, -s, .42, .46, .42); b.add('cone', COL.gold, k * 3.05, 1.75, -s, .18, .3, .18); } });
    const m = -(S.L / 2), l = S.L - HW * 2; both(k => { b.add('box', COL.red, k * 3.05, .98, m, .2, .18, l); b.add('box', COL.red, k * 3.05, .5, m, .13, .13, l); });
    for (let i = 0; i < 26; i++) { const k = r() < .5 ? -1 : 1, x = k * (5 + r() * 9), z = -(12 + r() * (S.L - 24)); b.add('cyl', i % 2 ? COL.moss : COL.moss2, x, -2.32, z, 1 + r(), .08, 1 + r()); if (i % 3 === 0) { b.add('blob', COL.pink, x, -2.1, z, .6, .5, .6); b.add('blob', 0xffffff, x, -1.95, z, .32, .4, .32); } }
    both(k => { for (const f of [.3, .7]) { island(b, r, k * 8.5, -S.L * f, 5); if ((f < .5) === (k > 0)) cherry(b, r, k * 8.5, -S.L * f, 1.1); else lantern(b, e, k * 8, -1.2, -S.L * f, 1.7); } });
  } else if (K === 'torii') {
    for (let s = HW + 2; s < S.L - 4; s += 4.2) toriiGate(b, -s, 7, 7 + (floor(s) % 2) * .25, floor(s / 4.2) % 2 ? COL.red : 0xea5a36);
    for (let s = 13; s < S.L - 12; s += 11) both(k => { island(b, r, k * 8, -s, 6.5); if (r() < .5) cherry(b, r, k * 8.4, -s, 1 + r() * .3); else { b.add('rock', COL.stone2, k * 7.4, -.6, -s, 2, 2.4, 1.8, r(), r()); b.add('blob', COL.moss2, k * 8.6, -.5, -s + 1.5, 2, 1.7, 2, 0, 0, 0, 0x4f8f55); } });
  } else if (K === 'garden') {
    for (let s = HW + 1; s < S.L - 3; s += 1.6) both(k => b.add('cyl6', COL.dark, k * 3.05, .3, -s, .16, .8, .16)); both(k => b.add('box', COL.dark, k * 3.05, .62, -S.L / 2, .13, .13, S.L - HW * 2));
    for (let s = 12; s < S.L - 11; s += 9.5) both(k => { island(b, r, k * 7.6, -s, 7.4); const q = r(); if (q < .55) cherry(b, r, k * 7.8, -s, 1.05 + r() * .4); else { lantern(b, e, k * 5.7, -1.1, -s, 1.5); b.add('blob', COL.moss2, k * 8, -.5, -s, 2.8, 2.2, 2.6, 0, 0, 0, 0x4f8f55); b.add('blob', COL.moss, k * 9.4, -.7, -s + 1, 2, 1.7, 2, 0, 0, 0, 0x4f8f55); } });
  } else if (K === 'bamboo') {
    for (let s = 9; s < S.L - 8; s += 1.5) both(k => { bambooStalk(b, r, k * (4 + r() * 1.2), -s - r()); if (r() < .75) bambooStalk(b, r, k * (5.6 + r() * 3.5), -s - r()); });
    for (let s = 11; s < S.L - 10; s += 7) both(k => island(b, r, k * 6.9, -s, 7.4)); for (let s = 9; s < S.L - 8; s += 12) both(k => paper(b, e, k * 3.2, 2.6, -s, .9, 0xffb24a)); for (let s = 9; s < S.L - 8; s += 12) both(k => b.add('cyl6', COL.bam2, k * 3.2, 1.4, -s, .12, 4.4, .12));
  }
  if (!space && S.L >= 74 && K !== 'hall') pagoda(b, e, (S.i % 4 ? -1 : 1) * 23, -S.L / 2);
  if (S.turn) {                             // angolo: paravento con le frecce, più frecce a terra
    const t = S.turn, z = -(S.L + HW + .15), W = TH.wall;
    b.add('box', W[0], 0, 1.5, z, HW * 2 + .5, 3.3, .24); b.add('box', W[1], 0, 3.2, z, HW * 2 + .8, .26, .4); b.add('box', W[2], 0, 1.55, z + .1, HW * 2 - .3, 2.6, .12);
    const chev = (B, x, y, zz, s, c, fl) => { for (const k of [-1, 1]) B.add('box', c, x, fl ? y : y + k * .36 * s, fl ? zz + k * .36 * s : zz, 1.05 * s, fl ? .04 : .3 * s, fl ? .3 * s : .08, 0, fl ? t * k * PI / 4 : 0, fl ? 0 : -t * k * PI / 4, 1); };
    for (const x of [-1.7, 0, 1.7]) chev(e, x - .1 * t, 1.6, z + .2, 1.15, W[3]);
    for (const s of [9, 6.6, 4.2]) for (const x of [-LANE, 0, LANE]) chev(e, x, .03, -(S.L - s), .95, W[4], true);
    const wb = new Batch(); wb.add('box', W[0], -t * (HW + .15), 1.5, -S.L, .24, 3.3, HW * 2); wb.add('box', W[1], -t * (HW + .15), 3.2, -S.L, .4, .26, HW * 2 + .5); S.wall = wb.bake(S, toon, true); g.add(...S.wall);
    if (!space) paper(b, e, -t * 2.4, 3.9, -(S.L + 2.4), 1.2);
  } else if (space) own[1](b, e, r, S.L); else {   // traguardo
    const s = S.L - 8; toriiGate(b, -s, 7.6, 7.4, COL.gold); for (let i = -5; i <= 5; i++) for (let k = 0; k < 2; k++) b.add('box', (i + k) % 2 ? 0xffffff : COL.red, i * .52, .02, -(s + k * .52), .52, .05, .52);
    const hz = -(S.L + 11); b.add('box', COL.stone, 0, -.6, hz + 2, 19, 1.2, 15); for (let k = 0; k < 4; k++) b.add('box', COL.stone2, 0, .12 + k * .24, hz + 6 - k * .6, 8, .26, 1);
    b.add('box', COL.red, 0, 3, hz, 12, 4.6, 7); b.add('box', COL.dark, 0, 2.6, hz + 3.55, 3.4, 3.8, .1); for (const x of [-4.2, 4.2]) e.add('box', 0xffdc96, x, 2.9, hz + 3.55, 2.8, 2.4, .1); for (const x of [-6, -2.3, 2.3, 6]) b.add('cyl', COL.red2, x, 2.9, hz + 4.2, .6, 5, .6);
    b.add('roof', COL.teal, 0, 6.4, hz, 15, 2.8, 11, 0, 0, 0, .7); b.add('box', COL.white, 0, 8.4, hz, 8, 1.5, 4); b.add('roof', COL.teal, 0, 10.2, hz, 11, 2.7, 8, 0, 0, 0, .7); both(k => b.add('cone', COL.gold, k * 1.4, 11.8, hz, .4, 1.4, .4, 0, 0, k * -.4)); both(k => paper(b, e, k * 3.3, 4.2, hz + 4.8, 1.6)); both(k => { island(b, r, k * 14, hz + 4, 9); cherry(b, r, k * 13, hz + 6, 1.5); });
  }
  for (let i = 0; i < halos.length; i += 3) { const q = along(S, -halos[i + 2]), x = halos[i]; halos[i] = q.x + cos(q.a) * x; halos[i + 2] = q.z + sin(q.a) * x; }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(halos.length ? halos : [0, -50, 0], 3)); S.main = b.bake(S, toon, true); g.add(...S.main, ...e.bake(S, glow, false), new THREE.Points(hg, halo)); S.own = g.children.slice(); g.position.set(S.x, 0, S.z); g.rotation.y = -S.a;
  S.cr = []; for (const p of S.pits) if (p.cr) { const n = Math.round((p.b - p.a) / 1.9), w = (p.b - p.a) / n; for (let i = 0; i < n; i++) { const c = new Batch(); for (const l of p.l) { c.add('box', TH.crack || TH.wall[0], l * 1.92, -.16, 0, 1.84, .34, w - .08, 0, 0, 0, .7); c.add('box', TH.dark, l * 1.92 - .2, .02, .1, .12, .03, w * .8, 0, .5, 0, 1); c.add('box', TH.dark, l * 1.92 + .3, .02, -.2, .1, .03, w * .6, 0, -.7, 0, 1); c.add('box', TH.dark, l * 1.92 + .1, .02, .1, .9, .03, .1, 0, .3, 0, 1); } const q = { m: c.mesh(toon, false), s: p.a + (i + .5) * w, v: p.cr, i }; place(S, q.m, q.s, 0); g.add(q.m); S.own.push(q.m); S.cr.push(q); } }
  for (const z of S.zones) { const c = new Batch(), L0 = z.b - z.a; if (z.ice) { for (let s = z.a; s < z.b; s += 4) if (!S.pits.some(p => s + 4 > p.a && s < p.b)) { c.add('box', 0xbff0ff, 0, .012, -s - 2, 5.7, .02, 4, 0, 0, 0, 1); for (let i = 0; i < 3; i++) c.add('box', 0xffffff, -2 + i * 1.9, .026, -s - 1 - i * .9, .1, .02, 1.6, 0, .6, 0, 1); } } else for (let i = 0; i < 3; i++) for (const x of [-LANE, 0, LANE]) for (const k of [-1, 1]) c.add('box', i % 2 ? 0xffffff : 0x7fe8ff, x + z.wind * .1, .03, -(z.a + (i + .5) * L0 / 3) + k * .3, .95, .04, .26, 0, z.wind * k * PI / 4, 0, 1); if (c.p.length) { const m = c.bake(S, z.ice ? iceMat : glow, false); g.add(...m); S.own.push(...m); } }
  for (const o of S.obs) { if (o.drop) { const c = new Batch(); c.add('torus', 0xff3a3a, 0, .05, 0, 1.7, 1.7, .9, PI / 2, 0, 0, 1); c.add('torus', 0xffffff, 0, .05, 0, 1, 1, .7, PI / 2, 0, 0, 1); o.ring = c.mesh(glow, false); place(S, o.ring, o.s, o.x); g.add(o.ring); S.own.push(o.ring); } o.m = newOb(o.t); place(S, o.m, o.s, o.x); g.add(o.m); }
  for (const p of S.pads) { p.m = newPad(); place(S, p.m, p.s, 0); g.add(p.m); }
  for (const p of S.pows) { p.m = powProto(p.t); place(S, p.m, p.s, p.x, 1.15); g.add(p.m); }
  S.g = g; g.visible = false; world.add(g);
}

/* ================= POTENZIAMENTI ================= */
const bubble = bubbleMat(0xfff0c0, '.9');
const PWT = { magnet: 9, shield: 0, dash: 4, double: 11 };
const powGeo = {};
function powProto(t) {
  const geo = powGeo[t] ||= (() => { const b = new Batch();
    if (t === 'magnet') { b.add('arc', COL.red, 0, .05, 0, .95, .95, 1); for (const s of [-1, 1]) { b.add('box', COL.red, s * .475, -.12, 0, .3, .36, .3); b.add('box', 0xffffff, s * .475, -.4, 0, .31, .22, .31); } }
    if (t === 'shield') { b.add('cyl6', 0x3f7de0, 0, .05, 0, 1.05, .2, 1.05, PI / 2); b.add('cyl6', 0xffffff, 0, .05, .06, .78, .16, .78, PI / 2); b.add('cyl6', 0x3f7de0, 0, .05, .1, .5, .16, .5, PI / 2); }
    if (t === 'dash') { b.add('box', COL.gold, .1, .3, 0, .3, .75, .22, 0, 0, -.45); b.add('box', COL.gold, 0, .02, 0, .62, .2, .22, 0, 0, .1); b.add('box', COL.gold, -.1, -.28, 0, .24, .7, .22, 0, 0, -.45); }
    if (t === 'double') { b.add('cyl', COL.gold, -.2, .12, -.08, .62, .12, .9, PI / 2, 0, .2); b.add('cyl', 0xffdf6e, .2, -.08, .08, .62, .12, .9, PI / 2, 0, -.2); }
    return b.geo(); })();
  const g = new THREE.Group(), m = new THREE.Mesh(geo, toy); g.add(m, new THREE.Mesh(P.ball, bubble)); g.children[1].scale.setScalar(1.75); return g;
}

/* ================= MONETE E PARTICELLE ================= */
const coinGeo = (() => { const b = new Batch(), c = lin([[0, .5], [.34, .5], [.38, .62], [.43, .8], [.48, .72], [.5, .3], [.5, -.3], [.48, -.72], [.43, -.8], [.38, -.62], [.34, -.5], [0, -.5]], 26); b.add(c, 0xffcf45, 0, 0, 0, .62, .1, .86, PI / 2, 0, 0, 0xffc02e); for (const y of [-.16, 0, .16]) for (const z of [-.055, .055]) b.add('dot', 0xf2a21c, 0, y, z, .3, .06, .04); return b.geo(); })();
const MAXC = 110, coinM = new THREE.InstancedMesh(coinGeo, gold, MAXC); coinM.frustumCulled = false; scene.add(coinM);
const PETN = 90, petG = new THREE.CircleGeometry(.1, 8).scale(1, .62, 1), petM = new THREE.InstancedMesh(petG, new THREE.MeshBasicMaterial({ color: 0xffb7cb, side: THREE.DoubleSide }), PETN); petM.frustumCulled = false; scene.add(petM);
const pets = Array.from({ length: PETN }, () => ({ x: Math.random() * 34, y: Math.random() * 11, z: Math.random() * 44, a: Math.random() * 6 }));
const FXN = 90, fxM = new THREE.InstancedMesh(P.dot, new THREE.MeshBasicMaterial({ color: 0xffffff }), FXN); fxM.frustumCulled = false; scene.add(fxM); const fx = []; for (let i = 0; i < FXN; i++) fxM.setColorAt(i, C1.set(0xffffff));
function burst(p, n, col, sp = 4, size = .16, up = 2) { for (let i = 0; i < n; i++) { if (fx.length >= FXN) fx.shift(); const a = Math.random() * 6.28, v = sp * (.4 + Math.random() * .6); fx.push({ p: p.clone(), v: new THREE.Vector3(cos(a) * v, up + Math.random() * sp, sin(a) * v), t: 0, l: .4 + Math.random() * .4, s: size, c: Array.isArray(col) ? col[i % col.length] : col }); } }

/* ================= PERSONAGGIO ================= */
/* personaggi dei quadri 3, 4 e 5 */
const buttons = (b, c, z = -.375) => { for (const x of [-.11, .11]) for (const y of [.5, .34, .18]) b.add('ball', c, x, y, z - (.5 - y) * .12, .075, .075, .05); };
Object.assign(OUTFITS, {
  pasticcere: { coat: 0xfffaf4, coat2: 0xe9dcea, trim: 0xff8fc4, belt: 0xff8fc4, scarf: 0xff4d62, skin: 0xffcfa8, hair: 0xb5683a, legs: 0x9a6a5a, shoes: 0xff4d62,
    chest: b => { buttons(b, 0xff4d62); b.add('ball', 0xff8fc4, 0, .1, -.36, .62, .5, .16, -.1); b.add('torus', 0xff8fc4, 0, .3, 0, .78, .67, .5, PI / 2); b.add('smile', 0xffffff, 0, .14, -.445, .26, .16, .2); for (const s of [-1, 1]) { b.add('ball', 0xff8fc4, s * .14, .32, .36, .26, .18, .1, 0, 0, s * .5); b.add('ball', 0xff8fc4, s * .09, .13, .4, .1, .3, .06, .15, 0, s * .25); } },
    hatFn: b => { b.add('cyl', 0xffffff, 0, .06, 0, .84, .34, .8, 0, 0, 0, .94); b.add('torus', 0xff8fc4, 0, -.06, 0, .84, .8, .5, PI / 2); for (let i = 0; i < 7; i++) b.add('ball', 0xffffff, cos(i * .9) * .34, .38, sin(i * .9) * .32, .52, .5, .52, 0, 0, 0, .9); b.add('ball', 0xffffff, 0, .52, 0, .82, .56, .8); }, hat: [0, .72, .1, -.08] },
  sub: { coat: 0x1fb8b0, coat2: 0x117a94, trim: 0xffd658, belt: 0xffd658, scarf: null, skin: 0xffcba4, hair: 0xf0703a, legs: 0x1fb8b0, shoes: 0xffd658, slim: true,
    chest: b => { b.add('box', 0xffd658, 0, .42, -.31, .1, .62, .1, -.12); for (const s of [-1, 1]) { b.add('cyl', 0xffd658, s * .17, .44, .42, .3, .78, .3); b.add('half', 0xff8a4c, s * .17, .82, .42, .3, .26, .3); b.add('cyl', 0x5a6f8a, s * .17, 1, .42, .12, .14, .12); b.add('torus', 0xff8a4c, s * .17, .55, .42, .32, .32, .5, PI / 2); b.add('box', 0x15506a, s * .24, .5, -.28, .1, .5, .08, -.15, 0, s * .1); } b.add('box', 0x15506a, 0, .45, .3, .62, .24, .12); },
    face: b => { b.add('torus', 0xff5f8f, 0, .33, -.4, .92, .5, .9); b.add('box', 0xff5f8f, 0, .345, -.46, .07, .3, .1); b.add('torus', 0x15506a, 0, .36, .13, 1, .76, .6, PI / 2 - .05); b.add('cyl', 0xffd658, .56, .5, .06, .12, .95, .12, .12); b.add('cyl', 0xff5f6e, .56, .93, .11, .13, .16, .13, .12); for (const s of [-1, 1]) { b.add('puff', 0xf0703a, s * .6, .12, .22, .5, .56, .5); b.add('ball', 0xffd658, s * .5, .22, .18, .16, .16, .16); } b.add('puff2', 0xf0703a, 0, .72, .02, .8, .4, .74); },
    foot: (b, s) => { b.add('ball', 0xffd658, 0, -.34, -.28, .36, .09, .78, 0, s * -.14); for (const q of [-.09, .09]) b.add('ball', 0xff8a4c, q, -.31, -.32, .035, .07, .6, 0, s * -.14); } },
  vampiro: { coat: 0x3a2f68, coat2: 0x241c48, trim: 0xd63a5a, belt: 0xffcf5e, scarf: null, skin: 0xe9dcf8, hair: 0x2a2148, legs: 0x3a2f68, shoes: 0x6a4ad0, slim: true, blush: 0xf0a0c8,
    chest: b => { b.add('ball', 0xb5304f, 0, .42, -.29, .34, .66, .14, -.12); for (const [y, k] of [[.69, .2], [.6, .15]]) b.add('ball', 0xffffff, 0, y, -.33, k, .1, .1); b.add('ball', 0xd63a5a, 0, .76, -.33, .13, .13, .1); for (const s of [-1, 1]) b.add('ball', 0xd63a5a, s * .12, .76, -.31, .17, .13, .07, 0, 0, s * .3); for (const y of [.26, .12]) b.add('ball', 0xffcf5e, 0, y, -.4, .08, .08, .05); },
    face: b => { b.add('cone', 0x2a2148, 0, .56, -.4, .26, .26, .12, PI); for (const s of [-1, 1]) { b.add('cone', 0xffffff, s * .06, .145, -.44, .05, .09, .04, PI); b.add('cone', 0xe9dcf8, s * .54, .42, .02, .16, .34, .12, 0, 0, s * -.7); } for (const [x, y, z, a] of [[-.22, .84, 0, .5], [.02, .9, -.04, 0], [.25, .83, .02, -.5], [0, .82, .22, 0]]) b.add('cone', 0x2a2148, x, y, z, .4, .36, .4, -.25, 0, a); },
    neck: b => { for (let i = 0; i < 9; i++) { const a = .62 + i * .63; b.add('leaf', i % 8 ? 0x2a2148 : 0x2a2148, sin(a) * .33, .1, -cos(a) * .3, .34, .72, .12, 0, -a, 0, 0xd63a5a); } b.add('ball', 0xffcf5e, 0, -.05, -.3, .14, .14, .1); },
    rib: { w: [.3, .52], len: .088, c: i => i % 12 === 0 || i > 11 ? 0xffcf5e : 0xd63a5a } },
});
/* personaggi dei quadri 6-10 */
Object.assign(OUTFITS, {
  esploratore: { coat: 0xd9b06a, coat2: 0xb08448, trim: 0xfff0c8, belt: 0x7a4a2a, scarf: 0xe0582c, skin: 0xe9ac82, hair: 0x3a2418, legs: 0x9a7444, shoes: 0x6a4228, slim: true,
    chest: b => { for (const s of [-1, 1]) { b.add('box', 0x7a4a2a, s * .16, .45, -.3, .09, .6, .07, -.12, 0, s * -.08); b.add('box', 0xb08448, s * .17, .32, -.33, .18, .16, .06); } b.add('box', 0x8a5a34, 0, .46, .46, .54, .62, .3); b.add('cyl', 0x3f8f7a, 0, .84, .46, .24, .66, .24, 0, 0, PI / 2); b.add('ball', 0xffc53d, 0, .1, -.34, .14, .1, .06); },
    hatFn: b => { b.add('half', 0xf0d9a4, 0, 0, 0, 1, .86, .98, 0, 0, 0, 0xc9a266); b.add('cyl', 0xf0d9a4, 0, .02, 0, 1.36, .06, 1.34); b.add('torus', 0x7a4a2a, 0, .09, 0, 1, .98, .7, PI / 2); b.add('ball', 0xffc53d, 0, .44, 0, .13, .1, .13); }, hat: [0, .66, .06, .08] },
  polare: { coat: 0xe8455a, coat2: 0xb52c48, trim: 0xfff8ee, belt: 0x5a3a48, scarf: 0x3fd0c8, skin: 0xffcba4, hair: 0xffc86a, legs: 0x3f5f9c, shoes: 0x8a5a3a,
    chest: b => { b.add('box', 0xfff8ee, 0, .45, -.305, .08, .7, .06, -.14); for (const y of [.55, .35]) for (const s of [-1, 1]) b.add('ball', 0x7a4a34, s * .1, y, -.34 - (.55 - y) * .1, .12, .06, .06); },
    hatFn: b => { b.add('head', 0xe8455a, 0, 0, .1, 1.12, .98, .98, 0, 0, 0, 0xb52c48); for (let i = 0; i < 16; i++) { const a = i / 16 * PI2; b.add('puff', 0xfff8ee, cos(a) * .52, sin(a) * .47 - .06, -.3, .24, .24, .24); } b.add('puff', 0xfff8ee, 0, .52, .14, .34, .34, .34); }, hat: [0, .36, .08, 0] },
  pompiere: { coat: 0x46476e, coat2: 0x2c2d4c, trim: 0xffe35a, belt: 0xffe35a, scarf: null, skin: 0xb9785a, hair: 0x2a1a1c, legs: 0x3a3b60, shoes: 0x2a2030,
    chest: b => { for (const y of [.5, .2]) { b.add('torus', 0xffe35a, 0, y, 0, .72 + (.5 - y) * .12, .61 + (.5 - y) * .1, .7, PI / 2); } b.add('box', 0xc8ccee, 0, .34, -.33, .1, .5, .05, -.1); b.add('cyl', 0xff5a4a, 0, .46, .42, .34, .8, .34); b.add('half', 0xc8ccee, 0, .86, .42, .34, .3, .34); b.add('cyl', 0x6a66a8, 0, 1.02, .42, .12, .16, .12); },
    hatFn: b => { b.add('half', 0xff4a3c, 0, 0, 0, 1.02, .94, 1.02, 0, 0, 0, 0xc02c28); b.add('cyl', 0xff4a3c, 0, 0, .1, 1.18, .07, 1.36); b.add('box', 0xff4a3c, 0, .4, .02, .14, .12, .7); b.add('cyl6', 0xffd23f, 0, .2, -.47, .32, .07, .32, PI / 2 - .2); }, hat: [0, .66, .06, .06] },
  skater: { coat: 0x8a5cf0, coat2: 0x5a34b4, trim: 0x5ef2ff, belt: 0x2a2860, scarf: null, skin: 0xffcfa8, hair: 0xff5fd0, legs: 0x3a5a9c, shoes: 0xffffff,
    chest: b => { b.add('ball', 0x6a44d0, 0, .18, -.3, .46, .24, .12); for (const s of [-1, 1]) b.add('box', 0xffffff, s * .08, .55, -.31, .035, .3, .03, -.2); b.add('ball', 0xffe35a, .13, .52, -.3, .17, .17, .05); b.add('box', 0x5ef2ff, 0, .38, .42, .42, 1.15, .09, .08, 0, .45); for (const [x, y] of [[-.19, .83], [.19, -.07]]) b.add('cyl', 0xff5fd0, x, y, .5, .2, .12, .2, 0, 0, PI / 2); },
    hatFn: b => { b.add('half', 0x5ef2ff, 0, 0, 0, 1, .8, .98, 0, 0, 0, 0x2aa8d0); b.add('ball', 0x5ef2ff, 0, .02, .56, .62, .09, .46); b.add('torus', 0x2a2860, 0, .06, 0, 1.08, 1.12, .8, 0, 0, 0); for (const s of [-1, 1]) { b.add('cyl', 0x2a2860, s * .55, -.24, 0, .34, .18, .34, 0, 0, PI / 2); b.add('cyl', 0xff5fd0, s * .65, -.24, 0, .22, .06, .22, 0, 0, PI / 2); } }, hat: [0, .7, .08, .1] },
  cavaliere: { coat: 0xd4dcf6, coat2: 0x8f99c8, trim: 0xffd35a, belt: 0xffd35a, scarf: null, skin: 0xffcba4, hair: 0xf0d070, legs: 0x8f99c8, shoes: 0xffd35a, slim: true,
    chest: b => { b.add('ball', 0x4a6ad8, 0, .44, -.29, .46, .6, .14, -.12); b.add('gem', 0xffd35a, 0, .46, -.37, .2, .28, .1); for (const s of [-1, 1]) { b.add('ball', 0xffd35a, s * .36, .72, 0, .28, .24, .36); for (let i = 0; i < 4; i++) b.add('leaf', i ? 0xfff8ee : 0xffffff, s * (.4 + i * .17), .75 - i * .1, .4, .24, .8 - i * .1, .1, .1, 0, s * (-.7 - i * .2), 0xc8d0f4); } },
    hatFn: b => { b.add('half', 0xd4dcf6, 0, 0, 0, 1.04, .96, 1.02, 0, 0, 0, 0x8f99c8); b.add('torus', 0xffd35a, 0, .03, 0, 1.03, 1.01, .8, PI / 2); for (let i = 0; i < 5; i++) b.add('ball', 0xe0506a, 0, .52 + sin(i * .6) * .12, i * .17 - .1, .15, .3 - i * .02, .24); for (const s of [-1, 1]) b.add('cone', 0xffd35a, s * .53, .22, 0, .16, .42, .2, 0, 0, s * -.7); }, hat: [0, .66, .04, .06] },
});
// il mantello del cavaliere usa lo stesso nastro della sciarpa
OUTFITS.cavaliere.rib = { w: [.28, .48], len: .09, c: i => i % 12 === 0 || i > 11 ? 0xffd35a : 0x4a6ad8 };

function makeHero(o) {
  const H = new THREE.Group(), body = new THREE.Group(); H.add(body); const at = (p, m, x, y, z = 0) => { m.position.set(x, y, z); p.add(m); return m; }, grp = (p, x, y, z = 0) => at(p, new THREE.Group(), x, y, z);
  const coat = lat([[0, .86], [.17, .84], [.27, .74], [.34, .52], [.36, .34], [.43, .12], [.5, -.06], [.48, -.1], [.3, -.06], [0, -.04]], 26, 34), hem = lat([[.44, .035], [.5, .03], [.525, 0], [.5, -.03], [.44, -.035]], 26, 8), sash = lat([[.3, .1], [.375, .085], [.4, 0], [.385, -.085], [.3, -.1]], 26, 10);
  const own = !!o.chest, suit = lat([[0, .86], [.17, .84], [.3, .74], [.36, .54], [.36, .32], [.37, .08], [.31, -.06], [0, -.1]], 26, 30);
  const torso = at(body, part(b => {
    if (o.slim) { b.add(suit, o.coat, 0, 0, 0, 1, 1, .86, 0, 0, 0, o.coat2); b.add('torus', o.belt, 0, .1, 0, .75, .66, .7, PI / 2); b.add('torus', o.trim, 0, .8, 0, .5, .46, .8, PI / 2); return o.chest(b); }
    b.add(coat, o.coat, 0, 0, 0, 1, 1, .84, 0, 0, 0, o.coat2); b.add(hem, o.trim, 0, -.07, 0, 1, 1.2, .84, 0, 0, 0, 1); if (own) return o.chest(b); b.add(sash, o.belt, 0, .32, 0, 1, 1, .86);
    for (const s of [-1, 1]) b.add('ball', o.trim, s * .075, .63, -.235, .1, .42, .08, -.34, 0, s * .42); b.add('ball', o.belt, 0, .33, .35, .2, .17, .13); for (const s of [-1, 1]) { b.add('ball', o.belt, s * .13, .37, .34, .2, .15, .09, 0, 0, s * .5); b.add('ball', o.belt, s * .08, .17, .39, .11, .3, .06, .2, 0, s * .28); }
    b.add('cyl', o.trim, 0, .6, .262, .3, .03, .3, PI / 2 - .2); b.add('cyl', o.belt, 0, .6, .272, .19, .03, .19, PI / 2 - .2);
  }), 0, .7);
  const head = grp(body, 0, 1.52); head.add(part(b => {
    b.add('head', o.skin, 0, .34, 0, .98, .88, .9, 0, 0, 0, 0xf09a72); b.add('head', o.hair, 0, .41, .1, 1.02, .88, .86); o.face?.(b); for (const s of [-1, 0, 1]) b.add('ball', o.hair, s * .24, .6, -.33 + abs(s) * .07, .36, .2, .22, .3, 0, s * -.5);
    for (const s of [-1, 1]) { b.add('ball', 0x33203f, s * .19, .33, -.415, .17, .245, .1, 0, s * -.35); b.add('ball', 0xffffff, s * .19 + .035, .395, -.462, .066, .08, .03); b.add('ball', 0xffffff, s * .19 - .035, .285, -.46, .035, .04, .02); b.add('ball', o.blush || 0xff8d7d, s * .315, .2, -.345, .17, .1, .07, 0, s * -.7, 0, 1); b.add('ball', o.skin, s * .49, .31, .01, .13, .2, .16); b.add('ball', o.hair, s * .19, .5, -.43, .16, .035, .04, 0, s * -.3, s * -.18); }
    b.add('ball', 0xf29a76, 0, .245, -.452, .07, .05, .05); b.add('smile', 0x9c3b3b, 0, .185, -.432, .15, .12, .1); if (!own) { b.add('ball', o.hair, 0, .2, .48, .26, .34, .22); b.add('ball', o.belt, 0, .3, .5, .2, .09, .2); }
  }));
  if (o.hatFn) { const [x, y, z, a] = o.hat; at(head, part(o.hatFn), x, y, z).rotation.x = a; }
  if (!own) { const hat = at(head, part(b => { b.add(lat([[0, .4], [.07, .385], [.2, .27], [.4, .12], [.62, .0], [.8, -.075], [.835, -.1], [.8, -.115], [.6, -.05], [.3, .06], [0, .1]], 34, 34), o.hat, 0, 0, 0, 1, 1, 1, 0, 0, 0, o.hat2); for (const [R, y] of [[.27, .225], [.56, .035], [.76, -.055]]) b.add('torus', o.hat2, 0, y, 0, R * 2, R * 2, .12, PI / 2); b.add('torus', o.belt, 0, .15, 0, .76, .76, .5, PI / 2); b.add('ball', o.belt, 0, .4, 0, .13, .11, .13); }), 0, .72); hat.rotation.x = .1; }
  const A = [], E = [], L = [], N = [];
  for (const s of [-1, 1]) {
    const a = grp(body, s * .31, 1.36), e = grp(a, 0, -.25); A.push(a); E.push(e); a.add(part(b => b.add(lat([[0, .1], [.1, .08], [.14, -.02], [.145, -.2], [.12, -.3], [0, -.33]], 16), o.coat, 0, 0, 0)));
    e.add(part(b => { b.add(lat([[0, .08], [.1, .06], [.135, -.02], [.17, -.17], [.19, -.24], [.17, -.26], [0, -.2]], 16), o.coat, 0, 0, 0, 1, 1, 1, 0, 0, 0, o.coat2); b.add(hem, o.trim, 0, -.235, 0, .385, .7, .385); b.add('ball', o.skin, 0, -.33, 0, .2, .22, .2); b.add('ball', o.skin, -s * .08, -.31, -.05, .09, .13, .09, 0, 0, s * -.5); }));
    const l = grp(body, s * .17, .7), n = grp(l, 0, -.3); L.push(l); N.push(n); l.add(part(b => b.add(lat([[0, .08], [.12, .06], [.155, -.06], [.135, -.24], [.11, -.34], [0, -.38]], 16), o.legs, 0, 0, 0, 1, 1, 1, 0, 0, 0, .86)));
    n.add(part(b => { b.add(lat([[0, .08], [.1, .06], [.125, -.02], [.115, -.16], [.085, -.28], [0, -.31]], 16), o.legs, 0, 0, 0, 1, 1, 1, 0, 0, 0, .86); b.add('torus', o.belt, 0, -.2, 0, .19, .19, .36, PI / 2); b.add('ball', o.legs, 0, -.31, -.06, .22, .17, .36); b.add('ball', o.shoes, 0, -.375, -.065, .27, .08, .46); if (own) b.add('ball', o.shoes, 0, -.31, -.065, .27, .21, .43); o.foot?.(b, s); b.add('torus', o.belt, 0, -.31, -.1, .2, .16, .3, .35); }));
  }
  if (o.neck) at(body, part(o.neck), 0, 1.5, 0);
  if (o.scarf) at(body, part(b => { b.add('torus', o.scarf, 0, 0, 0, .5, .46, 1.7, PI / 2); b.add('torus', o.scarf, 0, .08, 0, .44, .42, 1.3, PI / 2 + .08); b.add('ball', o.scarf, .1, .02, .25, .2, .19, .16); }), 0, 1.53);
  return { H, body, torso, head, A, E, L, N };
}
function makeAstro() {
  const H = new THREE.Group(), body = new THREE.Group(); H.add(body); const at = (p, m, x, y, z = 0) => { m.position.set(x, y, z); p.add(m); return m; }, grp = (p, x, y, z = 0) => at(p, new THREE.Group(), x, y, z);
  const W = 0xf6f6ff, W2 = 0xc3c6ee, O = 0xff8a3a, D = 0x4a3fa8, SK = 0xffcba4, HR = 0x4a2f45;
  const torso = at(body, part(b => {
    b.add(lat([[0, .84], [.2, .82], [.34, .7], [.42, .5], [.44, .28], [.42, .06], [.34, -.08], [0, -.12]], 26, 30), W, 0, 0, 0, 1, 1, .86, 0, 0, 0, W2); b.add('torus', O, 0, .1, 0, .88, .76, .9, PI / 2); b.add('torus', W2, 0, .8, 0, .6, .56, 1.4, PI / 2);
    b.add('box', W2, 0, .47, -.34, .42, .28, .16, -.08); for (const [x, c] of [[-.11, 0xff5a6a], [0, 0xffd84a], [.11, 0x5fe08a]]) b.add('ball', c, x, .5, -.43, .08, .08, .06); b.add('box', D, 0, .4, -.42, .26, .05, .06);
    b.add('box', W, 0, .44, .44, .62, .72, .34); b.add('box', O, 0, .66, .47, .5, .14, .34); for (const s of [-1, 1]) { b.add('cyl', W2, s * .2, .02, .46, .22, .24, .22); b.add('tap', D, s * .2, -.12, .46, .26, .12, .26); } b.add('cyl', D, 0, .4, .6, .24, .08, .24, PI / 2);
  }), 0, .74);
  const fl = [-1, 1].map(s => { const b = new Batch(); b.add('cone', 0xff8a3a, 0, -.5, 0, .24, 1, .24, PI, 0, 0, 0xffe27a); b.add('cone', 0xfff6cf, 0, -.32, 0, .13, .6, .13, PI, 0, 0, 0xffffff); return at(torso, b.mesh(glow, false), s * .2, -.18, .46); });
  const head = grp(body, 0, 1.58); head.add(part(b => {
    b.add('head', SK, 0, .32, 0, .84, .76, .78, 0, 0, 0, 0xf09a72); b.add('head', HR, 0, .39, .08, .88, .76, .74); for (const s of [-1, 0, 1]) b.add('ball', HR, s * .2, .55, -.29 + abs(s) * .06, .3, .18, .18, .3, 0, s * -.5);
    for (const s of [-1, 1]) { b.add('ball', 0x33203f, s * .165, .31, -.36, .15, .215, .09, 0, s * -.35); b.add('ball', 0xffffff, s * .165 + .03, .37, -.4, .058, .07, .03); b.add('ball', 0xff8d7d, s * .275, .195, -.3, .15, .09, .06, 0, s * -.7, 0, 1); b.add('ball', HR, s * .165, .46, -.375, .14, .03, .04, 0, s * -.3, s * -.18); }
    b.add('ball', 0xf29a76, 0, .23, -.392, .06, .045, .045); b.add('smile', 0x9c3b3b, 0, .175, -.375, .13, .1, .1);
    b.add('torus', W, 0, -.04, 0, .82, .8, 1.5, PI / 2); b.add('torus', O, 0, .04, 0, .8, .78, .7, PI / 2);
    b.add(lat([[0, .5], [.2, .46], [.38, .32], [.48, .1], [.5, -.05], [.47, -.2], [.4, -.32]], 26, 22).rotateX(.0), W, 0, .36, .17, 1.12, 1.14, .98); for (const s of [-1, 1]) { b.add('cyl', O, s * .57, .34, .1, .28, .12, .28, 0, 0, PI / 2); b.add('cyl6', W2, s * .6, .62, .1, .05, .5, .05); b.add('ball', 0xff5a6a, s * .6, .9, .1, .12, .12, .12); }
  })); const glass = new THREE.Mesh(new THREE.SphereGeometry(.56, 28, 20), bubbleMat(0x9be8ff, '.7')); at(head, glass, 0, .34, -.03);
  const A = [], E = [], L = [], N = [];
  for (const s of [-1, 1]) {
    const a = grp(body, s * .37, 1.36), e = grp(a, 0, -.26); A.push(a); E.push(e); a.add(part(b => { b.add(lat([[0, .13], [.13, .1], [.17, -.02], [.155, -.2], [.14, -.3], [0, -.33]], 16), W, 0, 0, 0, 1, 1, 1, 0, 0, 0, W2); b.add('torus', O, 0, -.12, 0, .3, .3, .5, PI / 2); }));
    e.add(part(b => { b.add(lat([[0, .1], [.12, .07], [.15, -.04], [.14, -.18], [.13, -.24], [0, -.25]], 16), W, 0, 0, 0, 1, 1, 1, 0, 0, 0, W2); b.add('torus', D, 0, -.21, 0, .27, .27, .7, PI / 2); b.add('ball', O, 0, -.33, 0, .26, .27, .26); b.add('ball', O, -s * .1, -.3, -.05, .11, .16, .11, 0, 0, s * -.5); }));
    const l = grp(body, s * .2, .7), n = grp(l, 0, -.3); L.push(l); N.push(n); l.add(part(b => b.add(lat([[0, .1], [.15, .07], [.19, -.06], [.17, -.24], [.14, -.34], [0, -.38]], 16), W, 0, 0, 0, 1, 1, 1, 0, 0, 0, W2)));
    n.add(part(b => { b.add(lat([[0, .1], [.13, .07], [.16, -.02], [.15, -.16], [.14, -.27], [0, -.31]], 16), W, 0, 0, 0, 1, 1, 1, 0, 0, 0, W2); b.add('torus', O, 0, -.04, 0, .3, .3, .5, PI / 2); b.add('ball', D, 0, -.3, -.05, .34, .26, .48); b.add('ball', 0x8f86e6, 0, -.375, -.05, .36, .1, .5); b.add('torus', W2, 0, -.2, 0, .27, .27, .7, PI / 2); }));
  }
  return { H, body, torso, head, A, E, L, N, fl };
}
const heroes = {}; let hero = null;
function wear(k) { if (hero) scene.remove(hero.H); hero = heroes[k] ||= k === 'astronauta' ? makeAstro() : makeHero(OUTFITS[k]); scene.add(hero.H); hero.H.add(shieldM); }
// sciarpa: un nastro vero, che segue la corsa per inerzia
const RN = 13, rib = Array.from({ length: RN }, () => ({ p: new THREE.Vector3(), o: new THREE.Vector3() })), ribG = new THREE.BufferGeometry(), ribP = new Float32Array(RN * 6), ribN = new Float32Array(RN * 6), ribC = new Float32Array(RN * 6);
{ const ix = []; for (let i = 0; i < RN - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } for (let i = 0; i < RN; i++) { C1.set(i > RN - 3 ? 0xfff1d8 : i === RN - 4 ? 0xc53528 : 0xe8402f); for (const k of [0, 3]) ribC.set([C1.r, C1.g, C1.b], i * 6 + k); } ribG.setIndex(ix); ribG.setAttribute('position', new THREE.BufferAttribute(ribP, 3)); ribG.setAttribute('normal', new THREE.BufferAttribute(ribN, 3)); ribG.setAttribute('color', new THREE.BufferAttribute(ribC, 3)); }
const ribM = new THREE.Mesh(ribG, soft(.02, 0, { side: THREE.DoubleSide })); ribM.frustumCulled = false; ribM.castShadow = true; scene.add(ribM);
const RA = new THREE.Vector3(), RT = new THREE.Vector3(), RS = new THREE.Vector3(), RU = new THREE.Vector3(0, 1, 0);
OUTFITS.pellegrino.rib = { w: [.075, .105], len: .125, c: i => i > RN - 3 ? 0xfff1d8 : i === RN - 4 ? 0xc53528 : 0xe8402f };
let RIB = null; function dressRib(q) { RIB = q; ribM.visible = !!q; if (!q) return; for (let i = 0; i < RN; i++) { C1.set(q.c(i)); for (const k of [0, 3]) ribC.set([C1.r, C1.g, C1.b], i * 6 + k); } ribG.attributes.color.needsUpdate = true; rib[0].p.set(999, 0, 0); }
function ribbon(dt) {
  if (!hero.fl && !RIB) { ribM.visible = false; return; }
  if (hero.fl) { ribM.visible = false; const u = G.pw.dash > 0 ? 1.7 : G.y > .05 && G.vy > 0 ? 1.15 : G.mode === 'run' ? .3 : .12; hero.fl.forEach((f, i) => { G.fl = damp(G.fl || 0, u, 16, dt); f.scale.set(.7 + G.fl * .35, G.fl * (.85 + .25 * sin(clockT * 47 + i * 2)), .7 + G.fl * .35); }); return; }
  hero.H.updateMatrixWorld(true); hero.body.localToWorld(RA.set(.1, 1.53, .3)); const bx = sin(G.hyaw), bz = cos(G.hyaw), rx = cos(G.hyaw), rz = -sin(G.hyaw), w = clockT;
  if (rib[0].p.distanceTo(RA) > 3) rib.forEach((q, i) => { q.p.set(RA.x + bx * i * .1, RA.y - i * .08, RA.z + bz * i * .1); q.o.copy(q.p); });
  rib[0].p.copy(RA); const wind = 5 + G.v * 1.1;
  for (let i = 1; i < RN; i++) { const q = rib[i], f = sin(w * 13 - i * .75) * (4 + G.v * 4.2) * i / RN, u = cos(w * 10 - i * .8) * G.v * .9 * i / RN; RT.copy(q.p); q.p.x += (q.p.x - q.o.x) * .9 + (bx * wind + rx * f) * dt * dt; q.p.y += (q.p.y - q.o.y) * .9 + (-9 + G.v * .9 + u * 1.6) * dt * dt; q.p.z += (q.p.z - q.o.z) * .9 + (bz * wind + rz * f) * dt * dt; q.o.copy(RT); }
  for (let k = 0; k < 4; k++) for (let i = 1; i < RN; i++) { const a = rib[i - 1].p, b = rib[i].p; RT.subVectors(b, a); const l = RT.length() || 1e-4, d = (l - RIB.len) / l; if (i === 1) b.addScaledVector(RT, -d); else { a.addScaledVector(RT, d * .5); b.addScaledVector(RT, -d * .5); } }
  for (let i = 1; i < RN; i++) { const q = rib[i].p, d = (q.x - RA.x) * bx + (q.z - RA.z) * bz, m = .1 + min(i, 5) * .035; if (d < m && G.mode !== 'dead') { q.x += bx * (m - d); q.z += bz * (m - d); } q.y = max(q.y, G.fall ? -9 : .06); }
  for (let i = 0; i < RN; i++) { const p = rib[i].p; RT.subVectors(rib[min(i + 1, RN - 1)].p, rib[max(i - 1, 0)].p).normalize(); RS.set(rx, .25 * sin(w * 8 - i * .6), rz).addScaledVector(RT, -RS.dot(RT)).normalize(); const h = lerp(RIB.w[0], RIB.w[1], i / RN); for (const k of [0, 1]) { const o = i * 6 + k * 3, g = k ? h : -h; ribP[o] = p.x + RS.x * g; ribP[o + 1] = p.y + RS.y * g; ribP[o + 2] = p.z + RS.z * g; } RS.cross(RT).normalize(); if (RS.y < 0) RS.negate(); ribN.set([RS.x, RS.y, RS.z, RS.x, RS.y, RS.z], i * 6); }
  ribG.attributes.position.needsUpdate = ribG.attributes.normal.needsUpdate = true; ribM.visible = hero.H.visible;
}
const shieldM = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 22), bubbleMat(0x6cc8ff, '1.')); shieldM.position.y = 1.02;
// la lanterna dispettosa che insegue: spirito di carta del folklore giapponese
let ghost = new THREE.Group(); const chasers = { temple: ghost }; { const e = new Batch(); e.add('ball', 0xff8440, 0, 0, 0, 1.25, 1.5, 1.25, 0, 0, 0, 0xffb75e); ghost.add(e.mesh(glow, false));
  ghost.add(part(b => { b.add('cyl', COL.dark, 0, .72, 0, .74, .2, .74); b.add('cyl', COL.dark, 0, -.72, 0, .74, .2, .74); for (const y of [-.4, -.1, .2, .48]) b.add('torus', 0xb8391c, 0, y, 0, 1.13 * sqrt(1 - (y / .78) ** 2) + .04, 1.13 * sqrt(1 - (y / .78) ** 2) + .04, .22, PI / 2); b.add('ball', 0xffffff, 0, .2, -.55, .62, .6, .3); b.add('ball', 0x231530, 0, .18, -.7, .26, .32, .12); b.add('box', 0x231530, 0, .54, -.56, .6, .1, .12, 0, 0, .12); b.add('box', 0x5a1220, 0, -.3, -.58, .7, .2, .1); b.add('box', 0xff5f7a, .08, -.52, -.68, .3, .5, .08, .25); }, false)); scene.add(ghost); }

{ const g = chasers.space = new THREE.Group(); g.add(part(b => { b.add(lat([[0, .2], [.4, .16], [.75, .02], [.85, -.06], [.75, -.14], [.35, -.26], [0, -.28]], 30, 26), 0xb58cff, 0, -.15, 0, 1, 1, 1, 0, 0, 0, 0x6a4ad0); b.add('torus', 0xf2f3ff, 0, -.21, 0, 1.66, 1.66, .7, PI / 2); b.add('ball', 0x9cf06a, 0, .3, 0, .66, .74, .6); for (const s of [-1, 1]) { b.add('ball', 0x231530, s * .15, .36, -.25, .2, .3, .14, 0, 0, s * -.35); b.add('dot', 0xffffff, s * .13, .43, -.32, .07, .07, .04); } b.add('smile', 0x231530, 0, .16, -.27, .16, .12, .2); }), duo((b, e) => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; e.add('dot', i % 2 ? 0xffdc5a : 0x74f4ff, cos(a) * .72, -.25, sin(a) * .72, .17, .13, .17); } e.add('cone', 0xffdc5a, 0, -.75, 0, .7, .75, .7, 0, 0, 0, 0xff8a3a); }), new THREE.Mesh(new THREE.SphereGeometry(.56, 24, 16), bubbleMat(0x9be8ff, '.8'))); g.children[2].position.y = .22; g.visible = false; scene.add(g); }

{ const mkG = (k, fn, gl) => { const g = chasers[k] = new THREE.Group(); g.add(duo(fn)); if (gl) { const m = new THREE.Mesh(new THREE.SphereGeometry(gl[0], 22, 16), bubbleMat(gl[1], '.8')); m.position.set(...gl[2]); g.add(m); } g.visible = false; scene.add(g); };
  mkG('candy', b => { b.add('torus', CA.dough, 0, 0, 0, 1.3, 1.3, 3, 0, 0, 0, CA.dough2); b.add('torus', CA.choc, 0, 0, -.12, 1.31, 1.31, 2.7); b.add('ball', CA.choc2, 0, -.02, 0, .62, .6, .3); for (let i = 0; i < 14; i++) b.add('dot', SWEET[i % 5], cos(i * .45) * .66, sin(i * .45) * .66, -.36, .08, .22, .08, 0, 0, i); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .26, .36, -.42, .38, .42, .22); b.add('ball', 0x20142e, s * .22, .33, -.52, .18, .22, .12); b.add('box', CA.choc2, s * .28, .62, -.48, .42, .1, .12, 0, 0, s * .4); b.add('ball', CA.dough, s * .92, -.1, 0, .34, .34, .34); } for (let i = 0; i < 5; i++) b.add('cone', 0xffffff, -.24 + i * .12, .12, -.22, .12, .16, .1, PI); });
  mkG('sea', (b, e) => { b.add('ball', 0x3f6fc0, 0, 0, .1, 1.35, 1.2, 1.5, 0, 0, 0, 0x8fd0e8); b.add('cone', 0x3f6fc0, 0, 0, 1.05, .9, .7, .2, -PI / 2, 0, 0); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .32, .3, -.48, .42, .42, .3); b.add('ball', 0x20142e, s * .3, .28, -.62, .2, .22, .12); b.add('ball', 0x2f55a0, s * .74, -.1, .2, .5, .12, .4, 0, 0, s * -.5); } b.add('ball', 0x3a1838, 0, -.24, -.5, .92, .44, .4); for (let i = 0; i < 6; i++) { b.add('cone', 0xffffff, -.32 + i * .13, -.1, -.66, .12, .22, .1, PI); b.add('cone', 0xffffff, -.32 + i * .13, -.38, -.64, .12, .2, .1); } b.add('arc', 0x2f55a0, 0, .62, -.3, .12, .9, .6, 0, PI / 2, 0); e.add('ball', 0xfff6a8, 0, .66, -.78, .32, .32, .32, 0, 0, 0, 0xffd658); });
  mkG('spook', (b, e) => { b.add(lat([[0, .62], [.3, .54], [.46, .3], [.48, 0], [.5, -.36], [.62, -.62], [.5, -.66], [.3, -.55], [0, -.5]], 26, 30), 0xffffff, 0, 0, 0, 1.15, 1.2, 1.05, 0, 0, 0, 0x9fd8e8); for (let i = 0; i < 8; i++) b.add('ball', 0xdff4ff, sin(i * .785) * .56, -.74, cos(i * .785) * .5, .34, .3, .34); for (const s of [-1, 1]) { b.add('ball', 0x2a2148, s * .2, .24, -.46, .22, .34, .14); b.add('dot', 0xffffff, s * .18, .32, -.53, .08, .09, .05); b.add('ball', 0xffffff, s * .66, .02, -.2, .42, .24, .28, 0, 0, s * .5); b.add('ball', 0xffb0d0, s * .36, .06, -.44, .16, .1, .06); } b.add('ball', 0x2a2148, 0, -.08, -.5, .26, .3, .12); b.add('ball', 0xff7f9f, 0, -.14, -.55, .16, .14, .08); });
}

// inseguitori dei quadri 6-10
{ const mkG = (k, fn) => { const g = chasers[k] = new THREE.Group(); g.add(duo(fn)); g.visible = false; scene.add(g); };
  mkG('egypt', (b, e) => { b.add('ball', 0xefe2c0, 0, 0, 0, 1.25, 1.35, 1.15, 0, 0, 0, 0xb8a078); for (const [y, a] of [[.42, .14], [.12, -.1], [-.22, .16], [-.46, -.12]]) b.add('torus', 0xd8c49a, 0, y, 0, 1.26 * sqrt(1 - (y / .72) ** 2), 1.18 * sqrt(1 - (y / .72) ** 2), .6, PI / 2 + a); b.add('box', 0x3a2430, 0, .25, -.53, .72, .28, .1); for (const s of [-1, 1]) { e.add('ball', 0x9fff7a, s * .18, .26, -.6, .2, .22, .08); b.add('box', 0xefe2c0, s * .72, -.2, -.25, .24, .22, .8, .2, s * .3); b.add('box', 0xd8c49a, s * .5, -.75, .15, .12, .7, .08, 0, 0, s * .4); } b.add('smile', 0x3a2430, 0, -.16, -.58, .34, -.2, .3); });
  mkG('ice', b => { b.add('puff', 0xf4faff, 0, 0, 0, 1.45, 1.55, 1.3, 0, 0, 0, 0xb9d4f2); b.add('ball', 0x9fd4ee, 0, .08, -.46, .86, .86, .4); for (const s of [-1, 1]) { b.add('ball', 0x20305a, s * .2, .24, -.66, .15, .19, .08); b.add('box', 0x20305a, s * .22, .44, -.66, .36, .09, .08, 0, 0, s * .4); b.add('cone', 0xffe9b0, s * .5, .82, 0, .24, .55, .24, 0, 0, s * -.5); b.add('puff', 0xf4faff, s * .88, -.18, -.1, .6, .55, .55); b.add('cone', 0xffffff, s * .14, -.14, -.66, .1, .18, .08, PI); } b.add('ball', 0x3a1f48, 0, -.2, -.6, .5, .3, .16); });
  mkG('volcano', (b, e) => { b.add('rock', 0x6a5468, 0, 0, 0, 1.3, 1.3, 1.2, 0, 0, 0, 0x3a2a44); for (const s of [-1, 1]) { e.add('ball', 0xffd23f, s * .24, .2, -.6, .28, .22, .1); b.add('box', 0x3a2a44, s * .26, .42, -.62, .42, .13, .14, 0, 0, s * .45); b.add('rock', 0x6a5468, s * .95, -.35, -.1, .55, .6, .55); e.add('box', 0xff8a2a, s * .4, -.45, -.46, .08, .4, .1, 0, 0, s * .7); } e.add('box', 0xffd23f, 0, -.2, -.62, .62, .2, .08); for (let i = -1; i <= 1; i++) { b.add('box', 0x3a2a44, i * .2, -.12, -.66, .09, .1, .06); e.add('leaf', 0xfff0a8, i * .34, .85 - abs(i) * .12, 0, .36, .8, .3, 0, 0, i * -.4, 0xff6a2a); } });
  mkG('city', (b, e) => { b.add('ball', 0xe4e6fa, 0, 0, 0, 1.2, .8, 1, 0, 0, 0, 0x8a86d8); b.add('ball', 0x20204a, 0, .03, -.4, .74, .46, .3); for (const s of [-1, 1]) { e.add('ball', 0xff4f6a, s * .17, .06, -.55, .17, .15, .06); b.add('cyl6', 0x6a66b8, s * .7, .2, 0, .09, .8, .09, 0, 0, s * -1.1); b.add('cyl6', 0x6a66b8, s * 1.02, .46, 0, .14, .24, .14); e.add('cyl', 0x5ef2ff, s * 1.02, .6, 0, .9, .03, .9); b.add('box', 0x20204a, s * .2, .24, -.55, .3, .07, .06, 0, 0, s * .35); } e.add('cone', 0xff5fd0, 0, -.6, 0, .4, .5, .4, PI); e.add('ball', 0xffe35a, 0, .46, 0, .2, .2, .2); });
  mkG('storm', (b, e) => { const c = 0x55c890, c2 = 0x2a7a70; b.add('ball', c, 0, 0, 0, 1.2, 1.1, 1.15, 0, 0, 0, c2); b.add('ball', 0x8fe0a8, 0, -.18, -.5, .82, .56, .7); for (const s of [-1, 1]) { b.add('ball', 0xffffff, s * .26, .3, -.44, .36, .38, .24); b.add('ball', 0x20142e, s * .24, .28, -.56, .17, .22, .1); b.add('cone', 0xffd35a, s * .36, .72, 0, .24, .6, .24, .35, 0, s * -.35); b.add('dot', 0x20142e, s * .16, -.08, -.86, .1, .08, .06); for (let i = 0; i < 3; i++) b.add('leaf', 0xa57cff, s * (.9 + i * .28), .2 - i * .14, .25, .3, .95 - i * .16, .12, 0, 0, s * (-.9 - i * .25), 0x6a4ad0); } for (let i = 0; i < 3; i++) b.add('cone', 0xffd35a, 0, .66 - i * .12, .12 + i * .24, .2, .34, .2, .6 + i * .3); e.add('leaf', 0xfff0a8, 0, -.45, -.86, .3, .28, .7, 0, 0, 0, 0xff6a2a); });
}

/* ================= AUDIO ================= */
let ac, master, musicG, sfxG, musicOn = store.get('music', '1') === '1', sfxOn = store.get('sfx', '1') === '1', nextT = 0, stepN = 0;
function audioOn() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createDynamicsCompressor(); master.connect(ac.destination); musicG = ac.createGain(); sfxG = ac.createGain(); musicG.connect(master); sfxG.connect(master); vol(); } if (ac.state === 'suspended') ac.resume(); } catch { ac = null; } }
const vol = () => { if (!ac) return; musicG.gain.value = musicOn ? .33 : 0; sfxG.gain.value = sfxOn ? .6 : 0; };
function tone(f, t, d, v, type = 'triangle', out = sfxG, f2) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.01, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.01, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); }
let nb; function noise(t, d, v, fq, out = sfxG) { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = fq; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.01, t + d); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .5, d + .02); }
const lazyChaser = {}, saw = new Set(['space', 'spook', 'volcano', 'city']);
const ROOT = { temple: 293.66, space: 261.63, candy: 349.23, sea: 246.94, spook: 220, egypt: 293.66, ice: 329.63, volcano: 196, city: 277.18, storm: 246.94 }, BPM = { temple: 138, space: 146, candy: 156, sea: 132, spook: 150 , egypt: 140, ice: 148, volcano: 158, city: 164, storm: 168 }, SCALES = { candy: [0, 2, 4, 7, 9], sea: [0, 2, 4, 7, 11], spook: [0, 3, 6, 7, 11], temple: [0, 1, 5, 7, 8], space: [0, 3, 5, 7, 10], egypt: [0, 1, 4, 7, 8], ice: [0, 2, 4, 7, 9], volcano: [0, 1, 3, 7, 8], city: [0, 3, 5, 7, 10], storm: [0, 2, 3, 7, 8] }, note = n => ROOT[level.theme] * 2 ** ((SCALES[level.theme][((n % 5) + 5) % 5] + 12 * floor(n / 5)) / 12);
const TUNES = {
  egypt: [[5, 6, 7, , 6, 5, , , 8, 7, 6, , 7, , 5, ,], [5, 6, 7, , 8, , 9, 8, 7, , 6, , 5, , , ,], [10, , 9, 8, , 7, 8, , 6, 7, 5, , 6, , 7, ,], [8, 9, 8, 7, 6, , 7, 6, 5, , , , 5, , , ,]],
  ice: [[10, , 8, , 7, , 8, , 10, , 12, , 10, , , ,], [9, , 7, , 5, , 7, , 9, , 10, , 8, , , ,], [10, 12, , 13, , 12, 10, , 8, 10, , 7, , , 8, ,], [9, , 8, , 7, , 8, , 5, , , , , , , ,]],
  volcano: [[5, , 5, 5, 6, , 5, , 8, , 7, , 6, , 5, ,], [5, , 5, 5, 8, , 9, , 10, , 9, 8, 7, , 6, ,], [10, 10, , 9, 8, , 7, , 8, 8, , 7, 6, , 5, ,], [5, 6, 8, 6, 5, , 3, , 5, , 5, , 5, , , ,]],
  city: [[5, , 8, 10, , 8, , 7, 5, , 8, 10, , 12, , ,], [4, , 6, 9, , 8, , 6, 4, , 6, 9, , 11, , ,], [10, 10, , 12, , 10, 8, , 7, , 8, , 10, 8, 7, ,], [5, , 7, , 8, 10, 8, , 7, , 5, , 5, 5, , ,]],
  storm: [[5, 7, 8, , 7, 8, 10, , 9, 8, 7, , 8, , 5, ,], [6, 8, 9, , 8, 9, 11, , 10, 9, 8, , 9, , 7, ,], [10, , 12, 13, 12, , 10, , 8, , 10, 12, 10, , 8, ,], [13, , 12, , 10, , 9, , 10, , , , 10, , , ,]],
  candy: [[5, , 7, 5, 8, , 7, , 5, , 7, 8, 9, , 8, ,], [10, , 9, 8, 7, , 8, , 5, 5, 7, , 6, , , ,], [5, , 7, 5, 8, , 7, , 10, , 9, 8, 9, , 10, ,], [12, , 10, , 9, 8, 7, , 8, , 7, , 5, , , ,]],
  sea: [[5, , , 7, , , 8, , 9, , , 8, , , 7, ,], [6, , , 8, , , 9, , 10, , , , 9, , 8, ,], [5, , , 7, , , 8, , 12, , , 10, , , 9, ,], [8, , 7, , 6, , 7, , 5, , , , , , , ,]],
  spook: [[5, , 5, 6, , 7, , 8, , 7, 6, , 5, , , ,], [5, , 5, 6, , 7, , 9, , 8, , 7, 8, , , ,], [10, , 9, , 8, , 7, , 6, 7, 8, , 7, , , ,], [5, 6, 7, 6, 5, , 4, , 5, , , 5, 5, , , ,]],
  space: [[5, 7, 8, 10, 8, 7, 5, 7, 8, 10, 12, 10, 8, 7, 8, ,], [4, 6, 8, 9, 8, 6, 4, 6, 8, 9, 11, 9, 8, 6, 4, ,], [3, 5, 7, 8, 7, 5, 3, 5, 7, 8, 10, 8, 7, 5, 7, ,], [5, 5, , 8, 8, , 10, , 12, , 10, 8, 10, , , ,]], temple: [[5, , 7, 8, , 7, 5, , 4, , 5, , 3, , , ,], [5, , 7, 8, , 10, 9, , 8, , 7, , 5, , , ,], [3, , 4, 5, , 4, 3, , 2, , 3, , 0, , , ,], [3, 4, 5, , 7, , 8, 7, 5, , 4, , 5, , , ,]] };
function music() { if (!ac || ac.state !== 'running') return; const sp = saw.has(level.theme), TUNE = TUNES[level.theme], st = 60 / BPM[level.theme] / 2; if (nextT < ac.currentTime - .3) nextT = ac.currentTime + .05; while (nextT < ac.currentTime + .15) { const i = stepN % 16, bar = floor(stepN / 16), n = TUNE[bar % 4][i], t = nextT; if (musicOn) { if (n !== undefined) { tone(note(n), t, sp ? .28 : .5, sp ? .32 : .5, 'triangle', musicG); tone(note(n) * (sp ? 1 : 2), t, .18, sp ? .11 : .16, sp ? 'sawtooth' : 'square', musicG); } if (i % 4 === 0) tone(note([-5, -5, -7, -3][bar % 4]), t, .35, .34, 'triangle', musicG); if (G.mode === 'run' && [0, 3, 6, 8, 11, 14].includes(i)) tone(i % 8 ? 120 : 92, t, .22, i % 8 ? .5 : .9, 'sine', musicG, 46); if (G.mode === 'run' && i % 2) noise(t, .04, .09, 6500, musicG); } nextT += st; stepN++; } }
let coinRun = 0, coinAt = 0;
const SFX = {
  coin(t) { coinRun = clockT - coinAt < .6 ? min(coinRun + 1, 9) : 0; coinAt = clockT; tone(note(8 + coinRun), t, .16, .3); tone(note(8 + coinRun) * 2, t + .03, .14, .14, 'square'); }, jump(t) { tone(300, t, .2, .35, 'triangle', sfxG, 640); }, slide(t) { noise(t, .3, .4, 900); }, lane(t) { noise(t, .09, .22, 2200); }, turn(t) { noise(t, .22, .45, 1500); },
  hit(t) { tone(190, t, .3, .8, 'square', sfxG, 55); noise(t, .2, .7, 500); }, boost(t) { tone(180, t, .5, .5, 'triangle', sfxG, 1100); tone(note(5), t + .05, .3, .3); tone(note(10), t + .16, .4, .3); }, splash(t) { noise(t, .5, .8, 1100); tone(340, t, .35, .3, 'sine', sfxG, 80); }, pow(t) { [5, 7, 8, 10].forEach((n, i) => tone(note(n), t + i * .06, .22, .4)); }, smash(t) { noise(t, .22, .8, 700); tone(130, t, .18, .6, 'sine', sfxG, 50); }, shield(t) { tone(880, t, .4, .4, 'sine', sfxG, 440); noise(t, .2, .3, 3500); },
  win(t) { [5, 7, 8, 10, 12, 13].forEach((n, i) => tone(note(n), t + i * .11, .5, .5)); tone(70, t + .66, .9, 1, 'sine', sfxG, 45); }, lose(t) { [8, 6, 5, 3].forEach((n, i) => tone(note(n), t + i * .16, .35, .45)); },
};
const play = n => { if (ac && ac.state === 'running' && sfxOn) SFX[n](ac.currentTime); };

/* ================= STATO E CORSA ================= */
const G = { mode: 'menu', seg: 0, s: 0, x: 0, lane: 0, y: 0, vy: 0, slide: 0, hearts: 3, coins: 0, hits: 0, inv: 0, v: 0, slow: 1, turnQ: 0, fall: 0, pw: { magnet: 0, dash: 0, double: 0, shield: 0 }, orbit: 1, yaw: 0, hyaw: 0, shake: 0, near: 0, endT: 0, buf: 0, bufS: 0, run: 0, camx: 0 };
let clockT = 0, paused = false, counting = 0; const pos = new THREE.Vector3(), camP = new THREE.Vector3(), look = new THREE.Vector3(), flying = [], thrown = [];
const local = (S, s, x, y, out) => { const q = along(S, s), px = q.x + cos(q.a) * x, pz = q.z + sin(q.a) * x, c = cos(S.a), d = sin(S.a); return out.set(S.x + px * c - pz * d, y, S.z + px * d + pz * c); };
const GATE = document.querySelector('.gate').innerHTML, FLAG = '<path d="M4 1h2.500v19H4zM7 2h15l-3.500 5L22 12H7z"/>';
function loadLevel(i) {
  levelI = i; level = LEVELS[i]; store.set('level', i); const TH = THEME[level.theme], sp = level.theme === 'space';
  for (const S of segs) if (S.g) { world.remove(S.g); S.own.forEach(m => m.geometry.dispose()); }
  for (const k in floorTex) if (floorTex[k].isTexture && !level.segs.some(q => q[0] === k)) floorTex[k].dispose(); // tornano da sole se servono
  wear(level.outfit); dressRib((OUTFITS[level.outfit] || {}).rib); layout(level); segs.forEach(decorate); // un solo cielo alla volta in memoria
  if (cosmos && cosmos.userData.k !== level.theme) { scene.remove(cosmos); cosmos.traverse(o => { if (o.geometry && !Object.values(P).includes(o.geometry)) o.geometry.dispose(); if (o.material?.map) { o.material.map.dispose(); o.material.dispose(); } }); cosmos = null; }
  if (SKY[level.theme] && !cosmos) { cosmos = SKY[level.theme](); cosmos.userData.k = level.theme; } sky.visible = !SKY[level.theme]; water.visible = !SKY[level.theme] || !!TH.water; { const q = TH.water || [0x4cc4bd, 0x23899c, 0, 1]; waterU.a.value.set(q[0]); waterU.b.value.set(q[1]); if (TH.water) waterU.sc.value.set(q[2]); else waterU.sc.value.setRGB(1, .72, .42); waterU.sk.value = q[3]; waterU.haze.value.set(TH.fog); }
  scene.fog.color.set(TH.fog); scene.fog.near = TH.near; scene.fog.far = TH.far; scene.background.set(TH.bg); hemi.color.set(TH.hemi[0]); hemi.groundColor.set(TH.hemi[1]); hemi.intensity = TH.hemi[2]; sun.color.set(TH.sun[0]); sun.intensity = TH.sun[1]; petM.material.color.set(TH.dust); petM.material.needsUpdate = false;
  for (const k in proto) if (!k.startsWith(level.theme + '/')) { proto[k].traverse(o => { if (o.geometry && !Object.values(P).includes(o.geometry)) o.geometry.dispose(); }); delete proto[k]; } // un quadro alla volta anche per ostacoli e inseguitori
  for (const k in chasers) { chasers[k].visible = false; if (lazyChaser[k] && k !== level.theme) { scene.remove(chasers[k]); chasers[k].traverse(o => o.geometry?.dispose()); delete chasers[k]; } }
  if (!chasers[level.theme]) scene.add(chasers[level.theme] = lazyChaser[level.theme]()); ghost = chasers[level.theme]; ['--red', '--red2', '--ink'].forEach((k, i) => TH.ui ? document.body.style.setProperty(k, TH.ui[i]) : document.body.style.removeProperty(k)); document.body.dataset.theme = level.theme; document.querySelector('.gate').innerHTML = level.theme === 'temple' ? GATE : FLAG; if (noShadow) dropShadows(); warm();
}
// manda tutto alla scheda grafica prima di partire: niente scatti all'ingresso di un tratto
function warm() { const all = []; scene.traverse(o => { if (o === sky || o === water || o === cosmos) return; all.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); renderer.render(scene, camera); for (const [o, v, f] of all) { o.visible = v; o.frustumCulled = f; } }
// togliere le ombre senza ricompilare i materiali (che farebbe uno scatto): una mappa vuota e basta
let noShadow = false; function dropShadows() { noShadow = true; blob.visible = true; scene.traverse(o => { o.castShadow = o === sun; }); renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; }
const blob = new THREE.Mesh(new THREE.CircleGeometry(.62, 24).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvas2d(64, 64, g => { const q = g.createRadialGradient(32, 32, 4, 32, 32, 32); q.addColorStop(0, '#2a1f4daa'); q.addColorStop(1, '#2a1f4d00'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }) })); blob.visible = false; scene.add(blob);
function reset(mode) {
  for (const S of segs) { for (const o of S.obs) { o.done = false; o.m.visible = true; place(S, o.m, o.s, o.x); } for (const c of S.coins) c.got = false; for (const p of S.pows) { p.got = false; p.m.visible = true; } }
  flying.length = thrown.length = fx.length = 0;
  Object.assign(G, { mode, seg: 0, s: 0, x: 0, lane: 0, y: 0, vy: 0, slide: 0, hearts: 3, coins: 0, hits: 0, inv: 0, v: 0, slow: 1, turnQ: 0, fall: 0, pw: { magnet: 0, dash: 0, double: 0, shield: 0 }, yaw: 0, hyaw: 0, shake: 0, near: 0, endT: 0, buf: 0, bufS: 0, run: 0, camx: 0, orbit: 1, boost: 0, gust: null, ice: 0, padS: null, since: 99, ox: 0, oz: 0, head: 0, cam: 0 });
  $('hud').classList.toggle('hidden', mode === 'menu'); $('menu').classList.toggle('hidden', mode !== 'menu'); hint(''); hud(true); best();
}
const inTurn = () => { const S = segs[G.seg]; return S.turn && G.s > S.L - 12; };
function act(d) {                           // l, r, u, d
  if (G.mode !== 'run' || paused || counting || G.fall) return;
  if (d === 'l' || d === 'r') { const k = d === 'r' ? 1 : -1; if (inTurn() && k === segs[G.seg].turn) { if (!G.turnQ) { G.turnQ = 1; play('turn'); } } else if (abs(G.lane + k) < 2) { G.lane += k; play('lane'); } }
  if (d === 'u') { if (G.y <= .01) { jump(); } else G.buf = .2; }
  if (d === 'd' && !G.boost) { if (G.y > .01) { G.vy = -27; G.bufS = .5; } else { G.slide = SLIDE_T; play('slide'); } }
}
function jump() { G.sv = 2.2; G.vy = JV; G.y = .02; G.slide = 0; G.buf = 0; play('jump'); }
function takeTurn() { const S = segs[G.seg], t = S.turn, nx = clamp(t > 0 ? S.L - G.s : G.s - S.L, -LANE, LANE), ns = t > 0 ? G.x : -G.x; G.seg++; G.s = ns; G.x = nx; G.lane = Math.round(nx / LANE); G.turnQ = 0; G.camx = 0; G.since = 0; G.from = t; }
function hurt(kind) {
  if (G.pw.shield) { G.pw.shield = 0; G.inv = 1.3; toast(T('saved')); play('shield'); burst(pos.clone().setY(1), 16, 0x9fdcff, 5); if (kind === 'low') G.slow = .8; return true; }
  G.hearts--; G.hits++; G.inv = 1.9; G.slow = .45; G.shake = .5; G.near = 3; play(kind === 'pit' ? (THEME[level.theme].water || level.theme === 'temple' ? 'splash' : 'lose') : 'hit'); $('flash').style.opacity = .9; try { navigator.vibrate?.(60); } catch { /* niente */ }
  if (G.hearts <= 0) { G.mode = 'dead'; G.endT = 0; play('lose'); hint(''); } return false;
}
function smash(o) { play('smash'); o.done = true; const S = segs[G.seg]; burst(local(S, o.s, clamp(G.x, -2, 2), 1, new THREE.Vector3()), 12, [0xffc53d, 0xffffff, 0xe0412f], 6); if (!o.wide) thrown.push({ o, v: [(o.x - G.x || (Math.random() - .5)) * 5, 9, -17], r: Math.random() * 8 + 4 }); }
const swingX = o => sin((o.s - G.s) * .23 + PI / 2 + o.ph) * 2.1;

function step(dt) {
  clockT += dt; const S0 = segs[G.seg]; G.run = S0.start + G.s;
  if (G.mode === 'run') {
    const pr = clamp(G.run / total, 0, 1), dash = G.pw.dash > 0; G.slow = min(1, G.slow + dt * .75);
    const want = lerp(level.speed[0], level.speed[1], pr) * G.slow * (dash ? 1.75 : 1); G.v = damp(G.v, want, dash ? 5 : 7, dt);
    if (!G.fall) G.s += G.v * dt; const S = segs[G.seg];
    // svolte
    if (S.turn) {
      const at = clamp(S.L - S.turn * G.lane * LANE, S.L - LANE, S.L + LANE);
      if ((G.turnQ || dash) && G.s >= at) takeTurn();
      else if (G.s > S.L + HW - .75) { if (G.inv > 0 || !hurt('wall')) { /* sbatte e viene rimesso in strada */ } if (G.mode === 'run') { takeTurn(); G.inv = max(G.inv, 1.4); } }
    } else if (G.s > S.L - 8) { G.mode = 'win'; G.endT = 0; G.lane = 0; hint(''); play('win'); for (let i = 0; i < 3; i++) burst(pos.clone().setY(3 + i), 24, [0xffc53d, 0xff8bab, 0xffffff, 0xe0412f], 7, .2, 4); }
    collide(segs[G.seg], dt, dash);
  } else if (G.mode === 'win') { G.v = damp(G.v, 0, 2.2, dt); G.s = min(G.s + G.v * dt, S0.L); }
  else if (G.mode === 'dead') G.v = damp(G.v, 0, 5, dt), G.s += G.mode === 'dead' && !G.fall ? G.v * dt * .3 : 0;
  // corpo
  const S = segs[G.seg], ox = G.x; { const z = G.mode === 'run' && S.zones.find(z => G.s > z.a && G.s < z.b); G.ice = z && z.ice && G.y < .05 ? 1 : 0; if (z && z.wind) { if (G.gust !== z && !(G.pw.dash > 0) && !G.fall) { G.gust = z; if (abs(G.lane + z.wind) < 2) G.lane += z.wind; play('lane'); } if (Math.random() < dt * 40) burst(local(S, G.s + 2 + Math.random() * 9, -z.wind * 3 + (Math.random() - .5) * 3, .5 + Math.random() * 2.4, new THREE.Vector3()), 1, 0xe8fbff, .5, .16, 1), fx.length && fx.at(-1).v.set(cos(G.head) * z.wind * 13, .6, sin(G.head) * z.wind * 13); } }
  G.x = damp(G.x, G.lane * LANE, G.ice ? 7.5 : 24, dt); const vx = (G.x - ox) / max(dt, .001);
  G.slide = max(0, G.slide - dt); G.buf = max(0, G.buf - dt); G.bufS = max(0, G.bufS - dt); G.inv = max(0, G.inv - dt); G.near = max(0, G.near - dt); G.shake = max(0, G.shake - dt);
  if (G.fall) { G.fall += dt; G.vy -= GR * dt; G.y += G.vy * dt; if (G.y < -2.2 && !G.wet) { G.wet = 1; burst(pos.clone().setY(-2), 22, THEME[level.theme].wet, 5, .22, 5); if (!hurt('pit')) G.shake = .3; } if (G.fall > .75 && G.mode === 'run') { G.s = G.pitEnd + .8; G.y = 2.2; G.vy = 0; G.fall = 0; G.v *= .4; G.slow = .5; G.inv = 2; G.lane = clamp(Math.round(G.x / LANE), -1, 1); } }
  else if (G.pw.dash > 0 && G.mode === 'run') { G.y = damp(G.y, .75 + sin(clockT * 9) * .08, 9, dt); G.vy = 0; G.slide = 0; }
  else if (G.y > 0 || G.vy > 0) { G.vy -= GR * (G.boost ? .6 : 1) * dt; G.y += G.vy * dt; if (G.y <= 0) { G.boost = 0; G.sv = clamp(G.vy * .16, -4, 0); G.y = 0; G.vy = 0; if (G.bufS) { G.slide = SLIDE_T; G.bufS = 0; play('slide'); } else if (G.buf && G.mode === 'run') jump(); else if (G.mode === 'run') burst(pos.clone().setY(.05), 5, THEME[level.theme].step, 2, .13, .6); } }
  if (G.mode === 'run') for (const k of ['magnet', 'dash', 'double']) if (G.pw[k] > 0) { G.pw[k] -= dt; if (G.pw[k] <= 0) { G.pw[k] = 0; if (k === 'dash') { G.inv = max(G.inv, 1.5); G.y = max(G.y, .02); } } }
  local(S, G.s, G.x, G.y, pos); const A0 = S.a + along(S, G.s).a; G.since = (G.since ?? 99) + G.v * dt;
  // angolo arrotondato: comincia a girare prima dello spigolo e finisce dopo
  { let t = -1, k = 0; if (G.mode === 'run' && S.turn && (G.turnQ || G.pw.dash > 0)) { const d = clamp(S.L - S.turn * G.lane * LANE, S.L - LANE, S.L + LANE) - G.s; if (d < BEND) { t = clamp((BEND - d) / (2 * BEND), 0, .5); k = S.turn; } } if (t < 0 && G.since < BEND) { t = .5 + G.since / (2 * BEND); k = G.from; }
    const e0 = t < 0 ? 0 : t <= .5 && !(G.since < BEND) ? A0 : A0 - k * PI / 2, e1 = e0 + k * PI / 2, w = t < 0 ? 0 : BEND * (t < .5 ? t * t : (1 - t) * (1 - t)), f = 1 - Math.exp(-32 * dt);
    G.ox = lerp(G.ox || 0, w * (sin(e1) - sin(e0)), f); G.oz = lerp(G.oz || 0, w * (cos(e0) - cos(e1)), f); pos.x += G.ox; pos.z += G.oz; // appena arriva il gesto corpo e telecamera cominciano già a girarsi
    const q = G.turnQ && G.mode === 'run' ? S.turn : 0, turned = t < 0 ? 0 : PI / 2 * ease(t);
    G.head = t < 0 ? A0 + q * .34 : e0 + k * (t < .5 && q ? max(.34, turned) : turned); G.cam = t < 0 ? A0 + q * .16 : e0 + k * (t < .5 && q ? max(.16, turned * 1.12) : turned); }
  // cose in movimento sul tratto e su quello dopo
  segs.forEach((q, i) => { const on = i >= G.seg - (G.s < 16 ? 1 : 0) && i <= G.seg + 2 && q.start - G.run < 105; q.g.visible = on; if (q.wall) for (const m of q.wall) m.visible = i >= G.seg;  if (!on) return;
    for (const o of q.obs) { const d = q.start + o.s - G.run; if (o.m.rise) o.m.rise.position.y = -.95 + .98 * ease(clamp((15 - d) / 5, 0, 1)); if (o.t === 'rope') o.m.position.y = min(0, (d + .7) * 1.7); if (o.from !== undefined && !o.done && d > -1) { const u = clamp((o.v * 1.75 - d) / (o.v * 1.1), 0, 1), e = ease(u); place(q, o.m, o.s, lerp(o.from, o.x, e), abs(sin(u * PI * 3)) * .4); o.m.rotation.z = -Math.sign(o.x - o.from) * sin(u * PI) * .28; }
      if (o.drop && !thrown.some(h => h.o === o)) { const h = (d - o.v * .62) * 1.5; o.m.visible = d < o.v * 2 && !(o.done && G.pw.dash > 0 && d > -1); o.m.position.y = max(0, h); if (h > 0) o.m.rotation.y = -along(q, o.s).a + h * .25; o.ring.visible = d < o.v * 2.6 && d > 0 && !o.done; o.ring.scale.setScalar(1 + sin(clockT * 12) * .1); if (h > 0) o.hit = 0; else if (!o.hit && d > 0 && G.mode === 'run') { o.hit = 1; G.shake = max(G.shake, .16); play('smash'); burst(local(q, o.s, o.x, .2, new THREE.Vector3()), 10, THEME[level.theme].step, 4, .18, 2); } if (h > 0 && h < 26 && G.mode === 'run') G.near = max(G.near, .5); }
      if (o.m.swing) { const x = i === G.seg ? swingX(o) : sin(d * .23 + PI / 2 + o.ph) * 2.1; o.m.swing.rotation.z = Math.asin(x / 4.75); } }
    for (const c of q.cr) { const d = q.start + c.s - G.run - c.v * .72, f = max(0, -d) / c.v; c.m.position.y = -26 * f * f + (d > 0 && d < 16 ? abs(sin(clockT * 26 + c.i * 2)) * .05 * (1 - d / 16) : 0); c.m.rotation.x = f * (c.i % 2 ? 1.2 : -1.2); c.m.visible = c.m.position.y > -9; }
    for (const p of q.pows) if (!p.got) { p.m.children[0].rotation.y = clockT * 2.4; p.m.position.y = 1.15 + sin(clockT * 3) * .12; } });
  for (let i = thrown.length; i--;) { const h = thrown[i], m = h.o.m; h.v[1] -= 26 * dt; m.position.x += h.v[0] * dt; m.position.y += h.v[1] * dt; m.position.z += h.v[2] * dt; m.rotation.x += h.r * dt; m.rotation.z += h.r * .6 * dt; if (m.position.y < -4) { m.visible = false; thrown.splice(i, 1); } }
  drawCoins(dt); drawFx(dt); animate(dt, vx); view(dt); tips(); hud();
  if (G.mode === 'win' || G.mode === 'dead') { G.endT += dt; if (G.mode === 'win' && floor(G.endT * 3) !== floor((G.endT - dt) * 3)) burst(pos.clone().add(V1.set((Math.random() - .5) * 5, 3.5, (Math.random() - .5) * 4)), 10, [0xffc53d, 0xff8bab, 0xffffff], 4, .18, 1); if (G.endT > (G.mode === 'win' ? 2.4 : 1.5) && G.endT < 90) { G.endT = 99; finish(); } }
}
function collide(S, dt, dash) {
  if (!G.fall && G.y <= .02 && !dash) for (const p of S.pits) { const l = clamp(Math.round(G.x / 1.85), -1, 1); if (G.s > p.a + .35 && G.s < p.b - .35 && p.l.includes(l)) { if (G.inv > .0) { G.y = .02; G.vy = 6; break; } G.fall = .001; G.wet = 0; G.vy = -1; G.pitEnd = p.b; hint(''); return; } }
  for (const o of S.obs) { if (o.done) continue; const k = OB[o.t], ds = o.s - G.s; if (ds < -k.d) { o.done = true; continue; } if (ds > k.d) continue;
    const ox = o.t === 'log' ? swingX(o) : o.x; if (!(k.kind === 'high') && abs(ox - G.x) > (o.t === 'log' ? 1.12 : 1.05)) continue;
    if (dash) { smash(o); continue; }
    if (k.kind === 'low' && G.y > .62) continue; if (k.kind === 'spike' && G.y > .6) continue; if (k.kind === 'high' && G.slide > 0 && G.y < .3) continue; if (k.kind === 'high' && G.y > 2.2) continue;
    if (G.inv > 0) continue; const blk = k.kind === 'block' || k.kind === 'swing'; for (const q of S.obs) if (abs(q.s - o.s) < .5) q.done = true; if (!o.wide && k.kind !== 'spike') { smash(o); } hurt(blk ? 'block' : 'low'); break; }
  if (!dash && !G.fall) for (const p of S.pads) if (G.padS !== p && G.s > p.s - .7 && G.s < p.s + 1.3) { G.padS = p; G.boost = 1; G.vy = 13.33; G.y = max(G.y * .5, .02); G.slide = G.buf = G.bufS = 0; G.slow = 1; G.v = max(G.v, level.speed[0]); G.sv = 4; play('boost'); burst(pos.clone().setY(.4), 16, THEME[level.theme].wet, 6, .2, 3); }
  for (const c of S.coins) { if (c.got) continue; const ds = c.s - G.s; if (ds > 11 || ds < -1.5) continue; if (abs(ds) < .8 && abs(c.x - G.x) < .95 && abs(c.y - G.y - .8) < 1.15) { c.got = true; gain(c, S); } else if (G.pw.magnet > 0 && ds < 9) { c.got = true; flying.push({ p: local(S, c.s, c.x, c.y, new THREE.Vector3()), t: 0 }); } }
  for (const p of S.pows) if (!p.got && abs(p.s - G.s) < 1 && abs(p.x - G.x) < 1.15 && G.y < 2.1) { p.got = true; p.m.visible = false; if (p.t === 'shield') G.pw.shield = 1; else G.pw[p.t] = PWT[p.t]; toast(T(p.t)); play('pow'); burst(pos.clone().setY(1.2), 18, [0xffc53d, 0xffffff], 5); }
}
function gain(c, S) { G.coins += G.pw.double > 0 ? 2 : 1; play('coin'); burst(c.p || local(S, c.s, c.x, c.y, new THREE.Vector3()), 4, 0xffe27a, 2.5, .1, 1.5); }
const D = new THREE.Object3D();
function drawCoins(dt) {
  let n = 0; D.scale.setScalar(1); D.rotation.set(0, clockT * 3.2, 0);
  for (let i = max(0, G.seg - 1); i <= min(segs.length - 1, G.seg + 1); i++) { const S = segs[i]; for (const c of S.coins) { if (c.got || n >= MAXC) continue; const d = S.start + c.s - G.run; if (d < -7 || d > 80) continue; local(S, c.s, c.x, c.y, D.position); D.rotation.y = clockT * 3.2 + c.s * .3; D.updateMatrix(); coinM.setMatrixAt(n++, D.matrix); } }
  for (let i = flying.length; i--;) { const f = flying[i]; f.t += dt * 3.4; V2.copy(pos).y += 1; f.p.lerp(V2, min(1, f.t * .5 + dt * 5)); if (f.t >= 1 || f.p.distanceTo(V2) < .6) { flying.splice(i, 1); gain({ p: f.p }); continue; } if (n < MAXC) { D.position.copy(f.p); D.updateMatrix(); coinM.setMatrixAt(n++, D.matrix); } }
  coinM.count = n; coinM.instanceMatrix.needsUpdate = true;
}
function drawFx(dt) {
  for (let i = fx.length; i--;) { const f = fx[i]; f.t += dt; if (f.t > f.l) { fx.splice(i, 1); continue; } f.v.y -= 13 * dt; f.p.addScaledVector(f.v, dt); }
  fx.forEach((f, i) => { D.position.copy(f.p); D.rotation.set(f.t * 9, f.t * 7, 0); D.scale.setScalar(f.s * (1 - f.t / f.l)); D.updateMatrix(); fxM.setMatrixAt(i, D.matrix); fxM.setColorAt(i, C1.set(f.c)); }); fxM.count = fx.length; fxM.instanceMatrix.needsUpdate = true; if (fxM.instanceColor) fxM.instanceColor.needsUpdate = true;
  const wrap = (v, c, w) => c + ((v - c) % w + w * 1.5) % w - w / 2; D.scale.setScalar(1);
  const fw = [sin(G.head), -cos(G.head)], cx = pos.x + fw[0] * 12, cz = pos.z + fw[1] * 12;
  const dv = THEME[level.theme].dv ?? -.9; pets.forEach((p, i) => { p.y += dt * dv; if (p.y > 9) p.y -= 11; p.x += dt * (.8 + sin(clockT + p.a) * .6); if (p.y < -2) p.y += 11; D.position.set(wrap(p.x, cx, 40), p.y, wrap(p.z, cz, 40)); D.rotation.set(clockT * 2 + p.a, clockT + p.a * 3, p.a); D.updateMatrix(); petM.setMatrixAt(i, D.matrix); }); petM.instanceMatrix.needsUpdate = true;
}
function animate(dt, vx) {
  const h = hero, run = G.mode === 'run', dash = run && G.pw.dash > 0, w = clockT, ph = (G.ph = (G.ph || 0) + dt * (3 + G.v * 1.02)), air = G.y > .05 || G.fall, sl = G.slide > 0, k = 1 - Math.exp(-18 * dt);
  h.H.position.copy(pos); const ty = -G.head, df = ((ty - G.hyaw + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; G.hyaw += df * (1 - Math.exp(-26 * dt)); h.H.rotation.y = G.hyaw - clamp(vx * .05, -.5, .5) + (G.boost ? PI * 2 * ease(clamp((13.33 - G.vy) / 24, 0, 1)) : 0);
  let bx = 0, by = 0, bz = clamp(-vx * .03, -.38, .38), l = [.04, -.04], n = [-.08, -.08], a = [.1, .1], el = [.35, .35], az = .16, hx = 0, tw = 0, q = k;
  const kk = 1 - Math.exp(-26 * dt);
  if (G.mode === 'menu') { by = sin(w * 2.6) * .018; a = [.12 + sin(w * 2.6) * .05, 2.5]; el = [.3, .55 + sin(w * 7) * .38]; az = .22; hx = sin(w * 1.3) * .05; bz = sin(w * 1.3) * .03; }
  else if (G.mode === 'win' && G.v < 3) { const j = abs(sin(w * 6)); by = j * .42; a = [2.9, 2.9]; el = [.2 + j * .4, .2 + j * .4]; az = .3; l = [.5 * j, .2 * j]; n = [-1.1 * j, -.8 * j]; }
  else if (G.mode === 'dead' && !G.fall) { bx = -1.35; by = -.42; a = [2.4, 2.5]; el = [.5, .3]; az = .6; l = [.2, .05]; n = [-.5, -.15]; hx = .5; }
  else if (dash) { bx = -1.15; by = .1; a = [2.9, .2]; el = [.05, .5]; l = [-.15 + sin(w * 16) * .14, .1 - sin(w * 16) * .14]; n = [-.25, -.4]; hx = .9; }
  else if (sl) { bx = 1.1; by = -.4; a = [-.7, -1.0]; el = [.5, .3]; az = .4; l = [.5, .35]; n = [-.15, -1.25]; hx = -.75; }
  else if (air) { const u = clamp(G.vy / JV, -1, 1); bx = -.18 + u * .12; l = [1.25, -.35 - u * .25]; n = [-1.15 + (1 - u) * .3, -.9 + (1 - u) * .3]; a = [-.7, 1.7]; el = [.9, .7]; az = .55; if (G.fall) { a = [2.8 + sin(w * 30) * .3, 2.8 - sin(w * 30) * .3]; l = [sin(w * 24) * .6, -sin(w * 24) * .6]; } }
  else { const go = clamp(G.v / 6, 0, 1), s = sin(ph), c = cos(ph); bx = -.2 * go; by = (.055 - .055 * cos(ph * 2 + .6)) * go; bz += c * .035; tw = s * .2 * go; q = 1;
    l = [(.22 + s * .98) * go, (.22 - s * .98) * go]; n = [-(.22 + 1.35 * max(0, c) ** 1.3) * go, -(.22 + 1.35 * max(0, -c) ** 1.3) * go]; a = [-s * .95 * go, s * .95 * go]; el = [1.25 - s * .3, 1.25 + s * .3]; hx = .12; }
  G.bl = lerp(G.bl ?? 1, q === 1 ? 1 : 0, 1 - Math.exp(-14 * dt)); const m = q === 1 ? lerp(kk, 1, G.bl ** 3) : kk;
  // molla: si allunga in salto e si schiaccia all'atterraggio
  G.sv = ((G.sv || 0) - (G.sq || 0) * 420 * dt) * Math.exp(-17 * dt); G.sq = clamp((G.sq || 0) + G.sv * dt, -.28, .22);
  const B = h.body, st = 1 + G.sq + (air && !G.fall && !dash ? clamp(abs(G.vy) / JV, 0, 1) * .06 : 0); B.scale.set(1 / sqrt(st), st, 1 / sqrt(st)); B.rotation.x = lerp(B.rotation.x, bx, kk); B.rotation.z = lerp(B.rotation.z, bz, kk); B.rotation.y = lerp(B.rotation.y, -tw * .5, kk); B.position.y = lerp(B.position.y, by, m); h.head.rotation.x = lerp(h.head.rotation.x, hx, k); h.head.rotation.y = lerp(h.head.rotation.y, tw * .4 - clamp(vx * .035, -.4, .4), k); h.torso.rotation.y = lerp(h.torso.rotation.y, tw, kk);
  for (const i of [0, 1]) { h.L[i].rotation.x = lerp(h.L[i].rotation.x, l[i], m); h.N[i].rotation.x = lerp(h.N[i].rotation.x, n[i], m); h.A[i].rotation.x = lerp(h.A[i].rotation.x, a[i], m); h.E[i].rotation.x = lerp(h.E[i].rotation.x, el[i], m); h.A[i].rotation.z = lerp(h.A[i].rotation.z, (i ? 1 : -1) * az, kk); }
  h.H.visible = !(G.inv > 0 && G.mode === 'run' && !dash && floor(clockT * 14) % 2); shieldM.visible = !!G.pw.shield; shieldM.scale.setScalar(1 + sin(w * 5) * .03);
  if (run && !air && !sl && G.v > 8 && Math.random() < dt * 9) burst(V1.copy(pos).setY(.06), 1, THEME[level.theme].step, 1, .12, .5); if (dash) burst(V1.copy(pos).setY(pos.y + 1), 1, [0xffc53d, 0xff6a3c, 0xffffff][floor(w * 20) % 3], 2, .2, .5);
  ribbon(dt); if (noShadow) { blob.position.set(pos.x, .03, pos.z); blob.scale.setScalar(clamp(1.1 - G.y * .22, .3, 1.1)); blob.visible = !G.fall; }
  // inseguitore
  const show = G.mode === 'dead' ? 1 : run && (G.near > 0 || G.hearts === 1) ? 1 : 0; G.gh = damp(G.gh || 0, show, 5, dt); ghost.visible = G.gh > .03;
  if (ghost.visible) { const back = G.mode === 'dead' ? lerp(2.2, .9, min(1, G.endT)) : 1.5, sd = (G.gx = damp(G.gx ?? 1, G.x > .3 ? -1 : G.x < -.3 ? 1 : G.gx > 0 ? 1 : -1, 5, dt)); local(segs[G.seg], G.s - back - (1 - G.gh) * 5, G.x * .75 + sd * 1.3, 1.0 + sin(w * 6) * .16, ghost.position); ghost.rotation.set(-.15, G.hyaw + (G.mode === 'dead' ? PI : sd * 2.3), sin(w * 5) * .15); ghost.scale.setScalar(.72); }
}
function view(dt) {
  const ty = -G.cam, df = ((ty - G.yaw + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; G.yaw += df * (1 - Math.exp(-13 * dt)); G.camx = damp(G.camx, G.x * .3, 12, dt);
  const dash = G.mode === 'run' && G.pw.dash > 0, tgt = G.mode === 'menu' ? 1 : G.mode === 'win' && G.v < 4 ? .82 : 0; G.orbit = damp(G.orbit, tgt, tgt ? 2.2 : 3.6, dt); const o = ease(clamp(G.orbit, 0, 1)), tall = camera.aspect < .8;
  const an = G.yaw + o * PI * .93, tl = level.outfit === 'pasticcere' || OUTFITS[level.outfit]?.tall ? 1 : 0, dist = lerp(tall ? 6.6 : 6, 5.1 + tl * .9, o), hgt = lerp(tall ? 4.5 : 3.9, 1.95, o), yb = G.fall ? 0 : pos.y * .35;
  camP.set(pos.x + sin(an) * dist, yb + hgt, pos.z + cos(an) * dist); const rx = cos(G.yaw), rz = -sin(G.yaw), fx2 = -sin(G.yaw), fz = -cos(G.yaw), back = (1 - o) * -G.camx; camP.x += rx * back; camP.z += rz * back;
  look.set(pos.x + (rx * -G.camx * .6 + fx2 * 5.6) * (1 - o), lerp(yb + .75, 1.18 + tl * .3, o), pos.z + (rz * -G.camx * .6 + fz * 5.6) * (1 - o));
  if (G.shake > 0) { camP.x += (Math.random() - .5) * G.shake * .5; camP.y += (Math.random() - .5) * G.shake * .5; }
  camera.position.copy(camP); camera.lookAt(look); const f = lerp((tall ? 68 : 58) + (dash ? 13 : 0), tall ? 52 : 44, o); if (abs(camera.fov - f) > .05) { camera.fov = damp(camera.fov, f, 6, dt); camera.updateProjectionMatrix(); }
  sky.position.x = water.position.x = pos.x; sky.position.z = water.position.z = pos.z; if (cosmos) { cosmos.position.set(pos.x, 0, pos.z); cosmos.userData.anim?.(clockT); } waterU.t.value = clockT;
  const fw = [sin(G.head), -cos(G.head)]; sun.target.position.set(pos.x + fw[0] * 7, 0, pos.z + fw[1] * 7); sun.position.copy(sun.target.position).add(V1.set(-9, 24, -11)); setT('sp', dash, v => $('speed').style.opacity = v ? .8 : 0);
}

/* ================= INTERFACCIA ================= */
const heartS = '<svg viewBox="0 0 24 24"><path d="M12 21C5 15.5 2 12 2 8a5.3 5.3 0 0 1 10-2.5A5.3 5.3 0 0 1 22 8c0 4-3 7.5-10 13z"/></svg>';
const PI_ = { magnet: '<path d="M4 4h5v9a3 3 0 0 0 6 0V4h5v9a8 8 0 0 1-16 0z" fill="#d93a2b"/><path d="M4 4h5v4H4zM15 4h5v4h-5z" fill="#fff" stroke="#2a1f4d"/>', shield: '<path d="M12 2l8 3v6c0 6-3.5 9-8 11-4.5-2-8-5-8-11V5z" fill="#3f7de0"/><path d="M12 6v12c2.7-1.5 4.5-3.6 4.5-7V7.6z" fill="#fff"/>', dash: '<path d="M14 2 4 14h6l-2 8L19 9h-6z" fill="#ffb01f" stroke="#2a1f4d"/>', double: '<ellipse cx="9" cy="11" rx="5.5" ry="8" fill="#ffc53d" stroke="#2a1f4d"/><ellipse cx="15.5" cy="13" rx="5.5" ry="8" fill="#ffdf6e" stroke="#2a1f4d"/>' };
const svgP = k => `<svg viewBox="0 0 24 24">${PI_[k]}</svg>`;
const old = {};
const setT = (k, v, fn) => { if (old[k] !== v) { old[k] = v; fn(v); } };
function hud(all) {
  if (all) for (const k in old) delete old[k];
  setT('c', G.coins, v => $('coins').textContent = v); setT('x2', G.pw.double > 0, v => document.querySelector('.coins').classList.toggle('x2', v));
  setT('h', G.hearts, v => { $('hearts').innerHTML = heartS.repeat(3); [...$('hearts').children].forEach((n, i) => n.classList.toggle('off', i >= v)); });
  setT('p', floor(clamp(G.run / (total - 8), 0, 1) * 200) / 2, v => $('fill').style.clipPath = `inset(0 ${100 - v}% 0 0 round 9px)`);
  const on = Object.keys(G.pw).filter(k => G.pw[k] > 0); setT('pw', on.join() + lang, () => { $('powers').innerHTML = on.map(k => `<div class="pw">${svgP(k)}${PWT[k] ? '<i><u></u></i>' : T('shield')}</div>`).join(''); });
  on.forEach((k, i) => { const u = $('powers').children[i]?.querySelector('u'); if (u) u.style.transform = `scaleX(${G.pw[k] / PWT[k]})`; });
  const f = $('flash'), o = +f.style.opacity || 0; if (o > 0) f.style.opacity = max(0, o - .035);
}
let hintNow = ''; function hint(d, txt) { const k = d + (txt || ''); if (k === hintNow) return; hintNow = k; $('hint').classList.toggle('hidden', !d); if (d) { $('hint').dataset.d = d; $('hint').querySelector('span').textContent = txt; } }
function tips() {                           // il primo tratto insegna i gesti, le prime due svolte pure
  if (G.mode !== 'run' || G.fall || levelI) return; const S = segs[G.seg]; if (G.seg < 3 && S.turn && G.s > S.L - 12 && !G.turnQ && !(G.pw.dash > 0)) return hint(S.turn > 0 ? 'r' : 'l', T('hr'));
  if (G.seg === 0) for (const o of S.obs.filter((o, i, a) => a.findIndex(q => q.s === o.s) === i).slice(0, 3)) { const d = o.s - G.s; if (d > 0 && d < 13) { const k = OB[o.t].kind; if (k === 'block' && abs(o.x - G.lane * LANE) < 1) return hint('r', T('hl')); if (k === 'low' && G.y < .1) return hint('u', T('hu')); if (k === 'high' && !G.slide) return hint('d', T('hd')); } } hint('');
}
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.remove('on', 'long'); void e.offsetWidth; e.classList.add('on'); }
const goal = () => Math.round(coinTotal * (level.pad ? .55 : .7) / 5) * 5;
function finish() {
  const w = G.mode === 'win'; if (w) won(level.id, G.coins); const st = [w, w && G.coins >= goal(), w && !G.hits];
  $('endTitle').textContent = T(w ? 'win' : 'lose'); $('stars').innerHTML = w ? [T('s1'), T('s2')(goal()), T('s3')].map((t, i) => `<div class="${st[i] ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z"/></svg>${t}</div>`).join('') : '';
  $('endStats').innerHTML = `<dt>${T('coins')}</dt><dd>${G.coins}</dd>` + (w ? '' : `<dt>${T('road')}</dt><dd>${floor(clamp(G.run / total, 0, 1) * 100)}%</dd>`); const nx = w && levelI < LEVELS.length - 1; $('endGo').textContent = T(nx ? 'next' : w ? 'replay' : 'retry'); $('endAgain').classList.toggle('hidden', !nx); G.next = nx; $('endSheet').classList.add('on');
}

/* ================= PROGRESSI E CLASSIFICA =================
   PROG.done = quadri finiti, PROG.best = monete migliori per quadro. Il punteggio in classifica
   è: quadri finiti di fila dal primo x 100000 + somma delle monete migliori. */
const auth = () => window.FFR && window.FFR.auth, norm = p => ({ done: { ...(p && p.done) }, best: { ...(p && p.best) } });
let PROG = norm((() => { try { return JSON.parse(localStorage.getItem('ffr-skappo-progress')); } catch (e) { return null; } })());
let synced = false, early = [], who = null;
const mark = (id, c) => { PROG.done[id] = 1; PROG.best[id] = max(PROG.best[id] || 0, c); };
const score = () => { let n = 0; while (n < LEVELS.length && done(n)) n++; return n * 100000 + min(99999, LEVELS.slice(0, n).reduce((a, L) => a + (PROG.best[L.id] || 0), 0)); };
function save() { if (Object.keys(PROG.done).length && auth()) auth().saveProgress('skappo', PROG, score()); }
function won(id, c) { if (tester) return; mark(id, c); if (synced) save(); else early.push([id, c]); }      // in modalità prova non si salva niente
async function sync() {
  const A = auth(); if (!A) return; synced = false; await A.ready; who = A.getUser()?.id || null;
  PROG = norm(await A.loadProgress('skappo')); for (const w of early) mark(...w); early = []; synced = true; save(); best(); grid();
}
async function board() {
  sheet('boardSheet', true); const A = auth(), L = $('boardList'); L.textContent = '…'; $('boardGuest').classList.toggle('hidden', !A || !A.isGuest());
  const [rows, me] = A ? await Promise.all([A.getLeaderboard('skappo', 50), A.getMyRank('skappo')]) : [[], null], nick = A && A.getNickname(); L.textContent = '';
  if (!rows.length) { L.textContent = T('boardNone'); return; }
  const row = (pos, name, s, mine) => { const e = document.createElement('div'), n = floor(s / 100000); e.className = 'rank' + (mine ? ' me' : ''); e.innerHTML = `<b>${pos}</b><span></span><em>${T('stage')} ${min(n + 1, LEVELS.length)}${n >= LEVELS.length ? ' ★' : ''}<small><i class="koban"></i>${s % 100000}</small></em>`; e.querySelector('span').textContent = name; return e; };
  const list = rows.map((r, i) => row(i + 1, r.nickname, r.score, nick && r.nickname === nick)); if (me && nick && me.rank > 5) list.splice(5, 0, row(me.rank, nick, me.score, true)); L.append(...list);
}
let tester = store.get('test', '0') === '1', taps = 0, tapT = 0;          // prova: 7 tocchi sul titolo
const done = i => !!PROG.done[LEVELS[i].id];
const open = i => tester || !i || done(i - 1);
const LOCK = '<svg viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.500 0h5V8a2.500 2.500 0 0 0-5 0z"/></svg>';
const shortName = i => { const t = T(LEVELS[i].id).split(/:\s*/).slice(1).join(': '); return t.charAt(0).toUpperCase() + t.slice(1); };
// mappa a tappe: quadro 1 in basso, miniature fisse (thumbs.jpg, 10 per riga), così scorre senza caricare il 3D
const STEP = 146, PX = [30, 70];
function grid() {
  const n = LEVELS.length, H = n * STEP + 24, y = i => H - 84 - i * STEP, x = i => PX[i % 2];
  const path = (to) => LEVELS.slice(0, to).map((L, i) => i ? `C${x(i - 1)} ${y(i - 1) - STEP / 2} ${x(i)} ${y(i) + STEP / 2} ${x(i)} ${y(i)}` : `M${x(0)} ${y(0)}`).join('');
  let reached = 1; while (reached < n && open(reached)) reached++;
  $('road').style.height = H + 'px';
  $('road').innerHTML = `<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${path(n)}"/><path class="done" d="${path(reached)}"/></svg>` +
    LEVELS.map((L, i) => { const ok = open(i); return `<button data-n="${i}" class="node${i === levelI ? ' on' : ''}${ok ? '' : ' off'}" style="left:${x(i)}%;top:${y(i)}px"><i style="background-position:${i % 10 * 100 / 9}% ${floor(i / 10) * 25}%"><b>${i + 1}</b>${ok ? (done(i) ? '<em>★</em>' : '') : LOCK}</i><span>${shortName(i)}</span></button>`; }).join('');
}
const lockUi = () => { const ok = open(levelI); $('playBtn').disabled = !ok; $('playBtn').textContent = T(ok ? 'play' : 'locked'); };
const best = () => { lockUi(); $('lvName').textContent = T(level.id); const b = PROG.best[level.id]; $('best').textContent = b ? T('best')(b) : ''; };
// costruire un quadro richiede un attimo: prima si mostra l'avviso, poi si lavora
function busy(fn) { $('loading').classList.remove('hidden'); requestAnimationFrame(() => setTimeout(() => { fn(); $('loading').classList.add('hidden'); })); }
function texts() {
  document.documentElement.lang = lang; document.querySelectorAll('[data-t]').forEach(e => e.textContent = T(e.dataset.t)); best(); grid();
  $('langs').innerHTML = [['it', 'Italiano'], ['en', 'English'], ['fr', 'Français']].map(([k, n]) => `<button data-l="${k}" class="${k === lang ? 'on' : ''}">${n}</button>`).join('');
  $('musicBtn').querySelector('b').textContent = T(musicOn ? 'on' : 'off'); $('sfxBtn').querySelector('b').textContent = T(sfxOn ? 'on' : 'off');
  const ar = d => `<svg viewBox="0 0 48 48"><path transform="rotate(${d} 24 24)" d="M24 6 40 24H30v18H18V24H8z" fill="#d93a2b"/></svg>`;
  $('howList').innerHTML = [[ar(90), 'i1'], [ar(0), 'i2'], [ar(180), 'i3'], [heartS.replace('<path', '<path fill="#d93a2b"'), 'i4'], ['<svg viewBox="0 0 48 48"><path d="M14 10h7v28h-7zM27 10h7v28h-7z" fill="#d93a2b"/></svg>', 'dt'], [svgP('magnet'), 'm'], [svgP('shield'), 's'], [svgP('dash'), 'a'], [svgP('double'), 'x'], ['<svg viewBox="0 0 48 48"><rect x="4" y="36" width="40" height="8" rx="4" fill="#55c9a4"/><path d="m24 5 13 14h-8v13H19V19h-8z" fill="#d93a2b"/></svg>', 'p'], [ar(90), 'e1'], [ar(180), 'e2'], [ar(90), 'e3'], [ar(180), 'e4']].map(([s, k]) => `<li>${s}<span>${T(k)}</span></li>`).join('');
}
const sheet = (id, on) => $(id).classList.toggle('on', on);
function pause() { if (G.mode !== 'run' || paused) return; paused = true; counting = 0; $('count').textContent = ''; sheet('pauseSheet', true); if (ac) ac.suspend(); }
function resume() { sheet('pauseSheet', false); paused = false; counting = 2.4; audioOn(); }
function start() { audioOn(); document.querySelectorAll('.sheet').forEach(s => s.classList.remove('on')); paused = false; counting = 0; const o = G.mode === 'menu'; reset('run'); if (!o) { G.orbit = 0; } if (level.mech) { toast(T('mech' + level.mech)); $('toast').classList.add('long'); } }
function toMenu() { document.querySelectorAll('.sheet').forEach(s => s.classList.remove('on')); paused = false; counting = 0; $('count').textContent = ''; reset('menu'); audioOn(); }
$('playBtn').onclick = start;
$('lvBtn').onclick = () => { grid(); sheet('lvSheet', true); const t = document.querySelector('.node.on'), m = $('map'); m.scrollTop = t.offsetTop - m.clientHeight / 2; };
$('road').onclick = e => { const t = e.target.closest('[data-n]'); if (!t || G.mode !== 'menu') return; const n = +t.dataset.n; sheet('lvSheet', false); if (n !== levelI) busy(() => { loadLevel(n); reset('menu'); G.head = G.cam = 0; texts(); if (!open(n)) toast(T('first')); else if (ac && ac.state === 'running') play('turn'); }); else if (!open(n)) toast(T('first')); };
document.querySelector('#menu h1').onclick = () => { const now = Date.now(); taps = now - tapT < 1500 ? taps + 1 : 1; tapT = now; if (taps < 7) return; taps = 0; tester = !tester; store.set('test', +tester); best(); grid(); toast(T(tester ? 'testOn' : 'testOff')); };
$('endGo').onclick = () => { if (!G.next) return start(); G.next = false; document.querySelectorAll('.sheet').forEach(x => x.classList.remove('on')); busy(() => { loadLevel(levelI + 1); start(); }); }; $('endAgain').onclick = start; $('againBtn').onclick = start; $('quitBtn').onclick = toMenu; $('endQuit').onclick = toMenu; $('pauseBtn').onclick = pause; $('resumeBtn').onclick = resume;
$('boardBtn').onclick = board; $('redoBtn').onclick = () => { if (G.mode === 'run' || G.mode === 'dead') start(); }; $('loginBtn').onclick = () => auth().openLoginModal();
$('gearBtn').onclick = $('pauseSetBtn').onclick = () => sheet('setSheet', true); $('howBtn').onclick = () => sheet('howSheet', true); document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.sheet').classList.remove('on'));
$('langs').onclick = e => { const l = e.target.dataset.l; if (l) { lang = l; siteLang(l); texts(); hud(true); } };
$('musicBtn').onclick = () => { musicOn = !musicOn; store.set('music', +musicOn); audioOn(); vol(); texts(); }; $('sfxBtn').onclick = () => { sfxOn = !sfxOn; store.set('sfx', +sfxOn); audioOn(); vol(); texts(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.mode === 'run') pause(); else if (ac) ac.suspend(); } else if (!paused && ac) ac.resume(); });

// gesti: lo scorrimento vale appena supera la soglia, senza aspettare che il dito si alzi
let tp = null; const cv = document;
cv.addEventListener('pointerdown', e => { if (e.target.closest('button,a,.card,.ffr-auth-overlay')) return; tp = { id: e.pointerId, x: e.clientX, y: e.clientY, last: '' }; });
cv.addEventListener('pointermove', e => { if (!tp || e.pointerId !== tp.id) return; const dx = e.clientX - tp.x, dy = e.clientY - tp.y, th = tp.last ? 30 : 11; if (max(abs(dx), abs(dy)) < th) return; const d = abs(dx) > abs(dy) ? (dx > 0 ? 'r' : 'l') : dy > 0 ? 'd' : 'u'; if (d === tp.last && max(abs(dx), abs(dy)) < 95) return; tp.x = e.clientX; tp.y = e.clientY; tp.last = d; act(d); });
// due tocchi fermi e vicini = pausa; il clic che segue non deve premere i tasti appena comparsi
let tap1 = null, mute = 0;
cv.addEventListener('pointerup', e => { if (!tp || e.pointerId !== tp.id) return; const still = !tp.last && Math.hypot(e.clientX - tp.x, e.clientY - tp.y) < 11, now = e.timeStamp; if (!still || G.mode !== 'run' || paused) { tap1 = null; return; } if (tap1 && now - tap1.t < 320 && Math.hypot(e.clientX - tap1.x, e.clientY - tap1.y) < 70) { tap1 = null; mute = performance.now() + 350; pause(); } else tap1 = { t: now, x: e.clientX, y: e.clientY }; });
cv.addEventListener('click', e => { if (performance.now() < mute) { e.stopPropagation(); e.preventDefault(); } }, true);
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (tp && e.pointerId === tp.id) tp = null; });
document.addEventListener('touchmove', e => { if (!e.target.closest('.card,#map,.ffr-auth-overlay')) e.preventDefault(); }, { passive: false });
addEventListener('keydown', e => { if (e.target.closest?.('input')) return; const d = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ' ': 'u', ArrowDown: 'd', s: 'd' }[e.key]; if (e.repeat) return; if (e.key === 'Escape' || e.key === 'p') return paused ? resume() : pause(); if (d && G.mode === 'run') { e.preventDefault(); act(d); } });

/* ================= QUADRI 11-50 ================= */
installKit({ THREE, P, lat, lin, rng, duo, part, rising, swinging, grid9, eyes, both, every, checker, edges, floorTex, canvas2d, renderer, dome, hills, puffs, disc, stars, Batch, THEME, SCN, SKY, SKIN, OB, OUTFITS, PADC, padPost, LEVELS, STR, TUNES, ROOT, BPM, SCALES, TURNS, lazyChaser, saw, halos: () => halos }, [w1, w2, w3, w4]);

/* ================= AVVIO E CICLO ================= */
function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); } addEventListener('resize', size);
size(); camera.position.set(0, 4, 8); loadLevel(clamp(+store.get('level', 0) || 0, 0, LEVELS.length - 1)); texts(); size();
let last = 0, slowT = 0, nF = 0, sumF = 0;
function quality(dt) {                          // se il telefono fatica: prima meno pixel, poi via le ombre
  sumF += dt; if (++nF < 50) return; const a = sumF / nF; nF = sumF = 0; if (a > 1 / 46) slowT++; else slowT = max(0, slowT - 1); if (slowT < 2) return; slowT = 0;
  if (dpr > 1.3) { dpr = max(1.25, dpr - .4); renderer.setPixelRatio(dpr); size(); } else if (!noShadow) dropShadows(); else if (dpr > .8) { dpr -= .2; renderer.setPixelRatio(dpr); size(); }
}
function frame(t) {
  requestAnimationFrame(frame); if (window.skappo.hold) return; const raw = (t - last) / 1000; last = t; const dt = clamp(raw, 0, .05); if (raw < .2) quality(raw);
  if (paused) return; if (counting > 0) { counting -= dt; const n = Math.ceil(counting / .8); setT('n', n, v => $('count').textContent = v > 0 ? v : ''); if (counting <= 0) { counting = 0; $('count').textContent = ''; } } else for (let r = dt; r > 1e-4; r -= 1 / 60) step(min(r, 1 / 60));
  music(); renderer.render(scene, camera);
}
// appiglio per le prove automatiche: vuoto sul sito pubblico
window.skappo = !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? {} : { pos: () => [pos.x, pos.z], load: i => { loadLevel(i); reset('menu'); }, along, G, step, act, start, segs: () => segs, LANE, swingX, OB, render: () => renderer.render(scene, camera), info: renderer.info, hold: false, goal, coins: () => coinTotal };
requestAnimationFrame(frame);

// i progressi arrivano dall'account; se si entra o si esce a gioco aperto, si rileggono
sync();
if (auth()) auth().onChange(({ user }) => { if (synced && user && user.id !== who) sync().then(() => { if ($('boardSheet').classList.contains('on')) board(); }); });
