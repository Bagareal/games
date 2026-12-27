import * as THREE from 'three';
import { WORLDS, LEVELS, passed, unlocked, record, current, rivalBoost } from './campaign.js';
import { makeRace, stepRace, ranking, estTime } from './race.js';
import { STEP, driftLevel } from './physics.js';
import { buildWorld, makeSky } from './world.js';
import { terrain } from './terrain.js';
import { makeCarMesh, materials, setRoughnessMap } from './cars.js';
import { U, SUN, makeTextures } from './gfx.js';
import { makePost } from './post.js';
import * as A from './audio.js';
import { statsFor, loadSave, UPGRADES, PRICES, LOOKS, owns, buyUpgrade, pickLook, reward, upsOf, upPrice, myStats, setNumber, lookOf } from './garage.js';
import { makeShowroom, disposeCar } from './showroom.js';
import { makeProps } from './props.js';
import S from './strings.js';
import * as P from './progress.js';

const $ = id => document.getElementById(id);
const store = { get(k, d) { try { return localStorage.getItem('vroom-' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('vroom-' + k, v); } catch { /* niente */ } } };
// la lingua è quella di tutto il sito
const siteLang = l => { try { if (l) localStorage.setItem('ffr-language', l); return localStorage.getItem('ffr-language'); } catch { return null; } };
let lang = siteLang() || (navigator.language || 'it').slice(0, 2); if (!S[lang]) lang = 'en';
let shakeOn = store.get('shake', '1') === '1'; A.setMuted(store.get('mute', '0') === '1');
const save = loadSave(store.get('save', ''));
let level = current(save);
/* account: finché non si è letto il progresso in cloud non ci si scrive sopra */
const auth = () => window.FFR && window.FFR.auth;
let synced = false, who = null;
/* modalità test: si gioca su una copia; quello vero resta da parte ed è l'unico che si scrive */
let real = null;
function keep() {
  const mine = real || save;
  store.set('save', JSON.stringify(mine));
  if (synced && auth() && (mine.coins || mine.owned.length || Object.keys(mine.done).length)) auth().saveProgress('vroom', mine, P.score(mine, LEVELS, passed) || null);
}

const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance' });
const DPR_MAX = Math.min(devicePixelRatio || 1, 2), DPR_MIN = Math.min(DPR_MAX, 1.3);
let dpr = Math.min(DPR_MAX, 1.75), dprTop = DPR_MAX; renderer.setPixelRatio(dpr);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
const post = makePost(renderer);
makeTextures();
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 460); camera.layers.enable(1);
const hemi = new THREE.HemisphereLight(); scene.add(hemi);
const sun = new THREE.DirectionalLight(); sun.castShadow = true; scene.add(sun, sun.target);
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 5, far: 200 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2;
// il cielo fa da ambiente riflesso per cromature e vernice
const envScene = new THREE.Scene(); envScene.add(makeSky(level.theme)); const floor = new THREE.Mesh(new THREE.CircleGeometry(200, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6e3a1e })); floor.position.y = -6; envScene.add(floor);
const pm = new THREE.PMREMGenerator(renderer); materials(pm.fromScene(envScene, 0.02, 0.1, 500).texture);

const race = () => makeRace(level, myStats(save), rivalBoost(save, level));
let R = race(), world = buildWorld(level, R.track, await terrain(level)); scene.add(world.group);
const meshFor = c => { const m = makeCarMesh(c.rival ? { body: c.rival.body, color: c.rival.color, spoiler: c.rival.body === 'buggy' || c.rival.boss ? 'none' : 'std', decal: c.rival.body === 'scorpion' ? 'flames' : c.rival.boss ? 'none' : 'stripes' } : save.car); scene.add(m.root); return m; };
let meshes = R.cars.map(meshFor), loaded = level;

/* i 12 effetti: ognuno si accende e si spegne per confrontare */
const FX = ['sand', 'normal', 'rough', 'ao', 'shadow', 'sss', 'reflect', 'caustic', 'rim', 'fog', 'fire', 'aces', 'cine'];
let fx = Object.fromEntries(FX.map(k => [k, true])); try { Object.assign(fx, JSON.parse(store.get('fx', '{}'))); } catch { /* niente */ }
const UNI = { sand: 'uSand', normal: 'uNormal', ao: 'uAO', sss: 'uSSS', caustic: 'uCaustic', rim: 'uRim', fog: 'uFog', fire: 'uFire' };
function applyFx() {
  for (const k in UNI) U[UNI[k]].value = fx[k] ? 1 : 0;
  // luce da film (tramonto) oppure la luce piatta di prima
  const c = fx.cine;
  const L = !c ? { sky: 0xb4d0ff, ground: 0xa85a30, hemi: 1.8, sun: 0xffd09a, sunI: 3.5, fog: 0xe6ae80, warm: 0xffd9a0 } : loaded.light || { sky: 0x8fa8ff, ground: 0x8a4634, hemi: 2.0, sun: 0xffae5c, sunI: 4.3, fog: 0xc97f62, warm: 0xffb866 };
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  U.uFogColor.value.set(L.fog); U.uFogWarm.value.set(L.warm);
  U.uWall.value = c ? 1 : 0; U.uShadowOn.value = fx.shadow ? 1 : 0; post.cine = c;
  setRoughnessMap(fx.rough);
  for (const m of world.blobs) m.visible = fx.ao; for (const m of meshes) m.contact.visible = fx.ao;
  sun.shadow.intensity = fx.shadow ? 0.86 : 0;
  world.water.uni.uRef.value = fx.reflect ? 1 : 0; world.mist.visible = fx.fog;
  post.bloom = fx.fire; post.aces = fx.aces;
  store.set('fx', JSON.stringify(fx));
}
const hex = n => '#' + n.toString(16).padStart(6, '0');
let dots = [];
function makeDots() {
  $('dots').innerHTML = R.cars.map((c, i) => `<i style="background:${hex(c.rival ? c.rival.color : save.car.color)};z-index:${i}"></i>`).join('');
  dots = [...$('dots').children]; dots[dots.length - 1].className = 'me'; $('total').textContent = R.cars.length;
}
makeDots();

/* cambio pista: via il vecchio scenario, se ne costruisce uno nuovo */
function dropWorld(old = world, shade = U.uShade.value) {
  old.group.traverse(o => {
    o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose();
    for (const m of [o.material].flat()) if (m) { m.map?.dispose(); m.uniforms?.map?.value?.dispose(); m.dispose(); }
  });
  old.water.dispose(); shade?.dispose(); scene.remove(old.group);
}
// la pista dopo si prepara mentre si guarda la classifica, così "Avanti" non fa aspettare
let ready = null;
function dropReady() { if (ready) { dropWorld(ready.world, ready.shade); ready = null; } }
async function prepare(next) {
  const data = await terrain(next);
  if (ready?.level === next || loaded === next || mode !== 'race' || !R.over) return;
  dropReady();
  const shade = U.uShade.value, rect = U.uShadeRect.value.clone();          // le ombre sono di quella in vista: si rimettono
  const built = buildWorld(next, makeRace(next).track, data);
  ready = { level: next, world: built, shade: U.uShade.value, rect: U.uShadeRect.value.clone() };
  U.uShade.value = shade; U.uShadeRect.value.copy(rect);
}
// se la pista non è ancora in memoria: prima compare la barra, poi si scarica il terreno e si monta
let loading = false;
async function withTrack(then) {
  if (loading) return;
  const next = level;
  if (loaded === next || ready?.level === next) return then(null);
  loading = true; release(); veilRun++; veil.classList.remove('off');
  await new Promise(done => requestAnimationFrame(() => setTimeout(done, 30)));
  const data = await terrain(next);
  loading = false; level = next; then(data); hideWhenStill(250);
}
function newRace(data) {
  for (const m of meshes) disposeCar(m);
  R = race();
  if (loaded !== level) {
    dropWorld();
    if (ready?.level === level) { world = ready.world; U.uShade.value = ready.shade; U.uShadeRect.value.copy(ready.rect); ready = null; }
    else { dropReady(); world = buildWorld(level, R.track, data); }
    scene.add(world.group); loaded = level; applyFx();
  }
  props.clear(); meshes = R.cars.map(meshFor); for (const m of meshes) m.contact.visible = fx.ao; makeDots(); clearDrift(); camPos = null;
}
const room = makeShowroom(), props = makeProps(scene);
// sul telefono in verticale il gioco è girato di 90°: W e H sono le misure del gioco, gx e gy il dito in coordinate di gioco
let turned = false, W = innerWidth, H = innerHeight;
const gx = e => turned ? e.clientY : e.clientX, gy = e => turned ? innerWidth - e.clientX : e.clientY;
const box = el => { const r = el.getBoundingClientRect(); return turned ? { left: r.top, top: innerWidth - r.right, bottom: innerWidth - r.left } : r; };
const size = () => {
  turned = innerHeight > innerWidth && matchMedia('(pointer: coarse)').matches;
  W = turned ? innerHeight : innerWidth; H = turned ? innerWidth : innerHeight;
  const root = document.documentElement; root.classList.toggle('turned', turned); root.style.setProperty('--gw', W + 'px'); root.style.setProperty('--gh', H + 'px');
  renderer.setSize(W, H, false); post.size(Math.round(W * dpr), Math.round(H * dpr)); camera.aspect = W / H; camera.updateProjectionMatrix(); if (camera.view?.enabled) camera.setViewOffset(W, H, -W * 0.22, 0, W, H); room.size(W, H); };
addEventListener('resize', size); size();
// il velo resta finché le misure dello schermo non si fermano
const veil = $('veil');
let veilRun = 0;
function hideWhenStill(min, max = 2000) {
  const run = ++veilRun, t0 = performance.now();
  let prev = '', since = t0;
  veil.classList.remove('off');
  const step = () => {
    if (run !== veilRun) return;
    const now = performance.now(), cur = innerWidth + 'x' + innerHeight;
    if (cur !== prev) { prev = cur; since = now; size(); }
    if (now - t0 > max || (now - t0 > min && now - since > 250)) veil.classList.add('off'); else requestAnimationFrame(step);
  };
  step();
}

/* comandi: più dita insieme, e il dito può scivolare da un tasto all'altro */
const held = {}, pointers = new Map(), pads = [...document.querySelectorAll('[data-k]')], pill = $('pill'), gasZone = pill.querySelector('.gas');
function refresh() {
  const on = new Set(pointers.values()); if (on.has('nitro') || on.has('brake')) on.add('gas');   // il gas resta premuto: frenando in curva si derapa
  for (const p of pads) { const k = p.dataset.k; held[k] = on.has(k) || !!keys[k]; p.classList.toggle('on', held[k]); }
}
// il pollice resta agganciato alla leva anche se esce un po' dai bordi: conta l'altezza
function under(e, prev) {
  const k = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-k]')?.dataset.k;
  if (k) return k;
  if (prev === 'gas' || prev === 'nitro' || prev === 'brake') {
    const r = box(gasZone);
    if (gx(e) > r.left - 30) return gy(e) < r.top ? 'nitro' : gy(e) > r.bottom ? 'brake' : 'gas';
  }
  return null;
}
addEventListener('pointerdown', e => { if (e.target.closest('.side')) { e.preventDefault(); pointers.set(e.pointerId, under(e)); refresh(); } });
addEventListener('pointermove', e => { if (pointers.has(e.pointerId)) { pointers.set(e.pointerId, under(e, pointers.get(e.pointerId))); refresh(); } });
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { pointers.delete(e.pointerId); refresh(); });
const keys = {}, KEY = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'gas', w: 'gas', ArrowDown: 'brake', s: 'brake', ' ': 'nitro', Shift: 'nitro' };
addEventListener('keydown', e => { if (e.target.closest?.('input')) return;   // nel pannello account si scrive
  if (mode === 'garage' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { if (!e.repeat) step(e.key === 'ArrowLeft' ? -1 : 1); return; }
  const k = KEY[e.key]; if (k) { keys[k] = true; refresh(); e.preventDefault(); } if (e.key === 'Escape') pause(); });
addEventListener('keyup', e => { const k = KEY[e.key]; if (k) { keys[k] = false; refresh(); } });
const release = () => { pointers.clear(); for (const k in keys) keys[k] = false; refresh(); };
addEventListener('blur', release);
addEventListener('contextmenu', e => e.preventDefault());

/* menu */
let mode = 'menu';
const frameView = () => { if (mode === 'menu') camera.setViewOffset(W, H, -W * 0.22, 0, W, H); else camera.clearViewOffset(); };
const show = id => { frameView(); for (const s of ['menu', 'pause', 'end', 'fx', 'garage', 'map', 'help', 'board']) $(s).classList.toggle('on', s === id); document.body.classList.toggle('racing', mode === 'race' || mode === 'pause'); };
function texts() {
  const t = S[lang]; document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; });
  $('setTitle').textContent = mode === 'pause' ? t.paused : t.settings;
  $('helpList').innerHTML = t.rules.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  $('lvName').textContent = t.nextUp + ': ' + level.name[lang];
  $('fullBtn').hidden = !FULL; $('fullBtn').textContent = isFull() ? t.unfull : t.full;
  $('addHome').hidden = !!FULL || !matchMedia('(pointer: coarse)').matches || !!navigator.standalone; $('addHome').textContent = t.addHome;
  $('soundBtn').textContent = t.sound + ': ' + (A.muted ? t.off : t.on); $('shakeBtn').textContent = t.shake + ': ' + (shakeOn ? t.on : t.off);
  for (const b of $('langs').querySelectorAll('button')) b.classList.toggle('on', b.dataset.l === lang);
  $('fxList').innerHTML = FX.map((k, i) => `<button data-fx="${k}" class="${fx[k] ? 'on' : ''}">${i < 12 ? i + 1 + '. ' : ''}${t.fx[i]}</button>`).join('');
  $('fxAll').textContent = FX.some(k => fx[k]) ? t.fxNone : t.fxAll;
  $('mCoins').textContent = save.coins;
  garagePanel(); mapPanel();
}
const FULL = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
let wantFull = true;            // chi esce dallo schermo intero dal menu non ci viene rimesso al tocco dopo
// schermo intero e orizzontale dove il browser lo permette (non su Safari per iPhone: lì serve "Aggiungi a Home")
function goFull() {
  const el = document.documentElement, ask = FULL;
  if (!ask || !wantFull || isFull() || !matchMedia('(pointer: coarse)').matches) return;
  if (matchMedia('(pointer: coarse)').matches) hideWhenStill(450);
  try { ask.call(el, { navigationUI: 'hide' })?.then?.(() => screen.orientation?.lock?.('landscape').catch(() => {}), () => {}); } catch { /* niente */ }
}
// il browser concede lo schermo intero solo dopo un tocco: si prende il primo, ovunque sia
const autoFull = e => { if (!e.target.closest?.('#fullBtn')) goFull(); };
addEventListener('click', autoFull, true);
addEventListener('touchend', autoFull, true);
$('fullBtn').onclick = () => {
  wantFull = !isFull();
  if (wantFull) goFull(); else (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
};
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => texts());
function start() {
  goFull(); A.initAudio(); release();
  withTrack(data => { newRace(data); mode = 'race'; acc = 0; lit = 0; launchShown = 0; endShown = false; $('storm').classList.remove('on'); $('banner').textContent = ''; $('lights').className = ''; show(null); A.hush(false); });
}
let lit = 0, launchShown = 0;
function settings() { $('pause').classList.toggle('racing', mode === 'pause'); $('setTitle').textContent = S[lang][mode === 'pause' ? 'paused' : 'settings']; show('pause'); }
function pause() { if (mode !== 'race') return; mode = 'pause'; release(); A.hush(true); settings(); }
// Corri parte subito con la prossima gara; le altre si scelgono dalla mappa
$('playBtn').onclick = () => { level = current(save); start(); };
$('mapBtn').onclick = () => { goFull(); openMap(); };
$('pauseBtn').onclick = pause;
$('gearBtn').onclick = settings; $('setClose').onclick = () => show('menu');
$('helpBtn').onclick = () => show('help'); $('helpClose').onclick = settings;
$('boardBtn').onclick = () => { show('board'); board(); }; $('boardClose').onclick = settings;
$('accountBtn').onclick = () => auth()?.openAccountPanel();
$('resumeBtn').onclick = () => { goFull(); mode = 'race'; A.hush(false); show(null); };
$('restartBtn').onclick = start; $('retryBtn').onclick = start;

/* garage */
// view: l'auto che si sta guardando; se è tua diventa subito quella in uso
let view = save.car.body, looking = false, trying = {}, armed = null;
const priceOf = (slot, v) => LOOKS[slot].find(o => o[0] === v)[1];
const BODIES = LOOKS.body.map(o => o[0]);
const beside = d => BODIES[(BODIES.indexOf(view) + d + BODIES.length) % BODIES.length];
function vetrina(dir = 0) {
  room.set([-1, 0, 1].map(d => { const body = beside(d); return { ...lookOf(save, body), ...(d ? {} : trying), locked: !owns(save, 'body', body) }; }), dir);
}
function step(d) {
  view = beside(d); trying = {}; armed = null;
  if (owns(save, 'body', view) && view !== save.car.body) { pickLook(save, 'body', view); keep(); dress(); }
  vetrina(d); A.tone(520, 0.06); garagePanel();
}
function look(open) { looking = open; trying = {}; armed = null; view = save.car.body; room.aside(open); vetrina(); $('gBody').scrollTop = 0; garagePanel(); }
// barre di confronto: fondo scala sull'auto più forte potenziata al massimo
const BARS = [['top', s => s.top, 44, 74, s => Math.round(s.top * 3.6) + ' km/h'], ['accel', s => s.accel, 9, 33], ['grip', s => s.grip, 4, 19]];
const bars = (t, st) => BARS.map(([k, get, lo, hi, text]) => `<span class="bar"><em>${t.stat[k]}</em><i><b style="width:${Math.round(Math.max(.06, Math.min(1, (get(st) - lo) / (hi - lo))) * 100)}%"></b></i><u>${text ? text(st) : ''}</u></span>`).join('');
const PADLOCK = '<svg viewBox="0 0 64 72"><path d="M18 34V22a14 14 0 0 1 28 0v12" fill="none" stroke="#141014" stroke-width="13"/><path d="M18 34V22a14 14 0 0 1 28 0v12" fill="none" stroke="#e6e3ea" stroke-width="7"/><rect x="8" y="31" width="48" height="37" rx="6" fill="#ffcf1f" stroke="#141014" stroke-width="4"/><circle cx="32" cy="46" r="6" fill="#141014"/><path d="M29 48h6v12h-6z" fill="#141014"/></svg>';
function garagePanel() {
  const t = S[lang], km = v => Math.round(v * 3.6);
  $('gCoins').textContent = save.coins;
  $('garage').classList.toggle('looking', looking);
  $('gLook').textContent = looking ? t.close : t.looks;
  $('gLocked').innerHTML = '';
  if (!looking) {
    const mine = owns(save, 'body', view), price = priceOf('body', view), ups = upsOf(save, view), now = statsFor(ups, view);
    const prize = LEVELS.find(l => l.prize === view), tag = view === save.car.body ? t.driving : '';
    const head = `<div class="gName"><b>${t.opt[view]}</b><small>${tag}</small><u>${BODIES.indexOf(view) + 1}/${BODIES.length}</u></div>`;
    // il testo mostra il valore attuale e quello dopo l'acquisto
    const base = statsFor({}, view), shown = { engine: s => km(s.top), accel: s => Math.round((s.accel / base.accel - 1) * 100), tyres: s => Math.round((s.grip / base.grip - 1) * 100), steering: s => Math.round((s.turn / base.turn - 1) * 100), nitro: s => s.nitroTime.toFixed(1) };
    let info = `<div class="gBars">${bars(t, now)}</div>`, foot;
    if (mine) {
      foot = `<div class="gUps">` + UPGRADES.map(k => {
        const lv = ups[k] || 0, cost = upPrice(view, lv), next = cost === undefined ? null : statsFor({ ...ups, [k]: lv + 1 }, view);
        if (armed === k && next) info = `<div class="gInfo">${t.up[k][1].replace('{a}', shown[k](now) + ' → ' + shown[k](next))}</div>`;
        return `<button class="upBtn ${armed === k ? 'armed' : ''} ${next && save.coins < cost ? 'no' : ''}" data-up="${k}" ${next ? '' : 'disabled'}><b>${t.up[k][0]}</b><span class="pips">${PRICES.map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span><small>${next ? armed === k ? t.confirm : `<i class="coin"></i> ${cost}` : t.max}</small></button>`;
      }).join('') + '</div>';
    } else {
      foot = '';
      const get = price < 0 ? `<button class="buy gGet" disabled>${t.prizeOf.replace('{n}', prize ? prize.name[lang] : t.boss)}</button>`
        : `<button class="buy gGet ${save.coins >= price ? '' : 'poor'}" data-get>${t.buy} <i class="coin"></i> ${price}</button>`;
      $('gLocked').innerHTML = PADLOCK + get;
    }
    $('gDock').innerHTML = head + info + foot;
    $('gBuy').innerHTML = '';
    return;
  }
  const top = $('gBody').scrollTop, shown = slot => slot in trying ? trying[slot] : save.car[slot];
  $('gBody').innerHTML = Object.entries(LOOKS).filter(([slot]) => slot !== 'body').map(([slot, list]) => `<div class="lookRow"><h3>${t.look[slot]}</h3><div class="chips">${list.map(([v, price], i) => {
    const mine = owns(save, slot, v), face = slot === 'color' || slot === 'rim' ? `<span class="sw" style="background:${hex(v)}"></span>` : t.opt[v];
    const tag = mine ? '' : `<small><i class="coin"></i> ${price}</small>`;
    return `<button data-slot="${slot}" data-i="${i}" class="${shown(slot) === v ? 'on' : ''} ${!mine && save.coins < price ? 'no' : ''}">${face}${tag}</button>`;
  }).join('')}</div>${slot === 'decal' && shown('decal') === 'number' ? `<div class="numPick"><span>${t.yourNumber}</span>${[-10, -1].map(d => `<button data-num="${d}">${d}</button>`).join('')}<b>${save.car.num}</b>${[1, 10].map(d => `<button data-num="${d}">+${d}</button>`).join('')}</div>` : ''}</div>`).join('');
  $('gBody').scrollTop = top;
  const all = Object.entries(trying), total = all.reduce((n, [s, v]) => n + priceOf(s, v), 0);
  $('gBuy').innerHTML = !all.length ? '' : `<button class="buy" data-buy ${save.coins >= total ? '' : 'disabled'}>${t.buy} <i class="coin"></i> ${total}</button>`;
}
// l'auto in gara e in vetrina seguono quello che è montato
function dress() {
  const p = meshes.length - 1;
  disposeCar(meshes[p]); meshes[p] = makeCarMesh(save.car); meshes[p].contact.visible = fx.ao; scene.add(meshes[p].root);
  dots[p].style.background = hex(save.car.color);
}
function openGarage() {
  A.initAudio(); release(); mode = 'garage'; A.engine(0, 46, 0, false, false, false, false);
  look(false); show('garage');
}
// si torna sulla griglia di partenza
// 7 tocchi svelti sulla schermata principale: si entra e si esce. Ricaricando la pagina si esce comunque
let taps = 0, tapAt = 0;
function testMode() {
  if (!real) {
    real = structuredClone(save);
    save.test = true; save.coins = 99999;
    for (const [v] of LOOKS.body) if (!save.owned.includes('body:' + v)) save.owned.push('body:' + v);
  } else {
    for (const k in save) delete save[k];
    Object.assign(save, real); real = null;
  }
  document.body.classList.toggle('testing', !!real);
  view = save.car.body; dress(); toMenu(); A.tone(real ? 990 : 440, 0.25); navigator.vibrate?.(60);
}
$('menu').addEventListener('pointerdown', e => {
  if (e.target.closest('button, a')) return;
  taps = e.timeStamp - tapAt < 1200 ? taps + 1 : 1; tapAt = e.timeStamp;
  if (taps === 7) { taps = 0; testMode(); }
});
function toMenu() { level = current(save); withTrack(data => { mode = 'menu'; newRace(data); texts(); show('menu'); }); }

/* mappa */
let worldId = WORLDS[0].id;
function mapPanel() {
  const t = S[lang], W = WORLDS.find(w => w.id === worldId), now = current(save);
  $('mapGarage').innerHTML = `${t.garage} · <i class="coin"></i> ${save.coins}`;
  $('worlds').innerHTML = WORLDS.map(w => `<button data-w="${w.id}" class="${w.id === worldId ? 'on' : ''}" ${w.levels.length ? '' : 'disabled'}>${t.worlds[w.id]}<small>${w.levels.length ? w.levels.filter(l => passed(save, l)).length + '/' + w.levels.length : t.soon}</small></button>`).join('');
  $('worldName').textContent = t.worlds[W.id];
  $('races').innerHTML = W.levels.map((l, i) => {
    const open = unlocked(save, l), best = save.done[l.id], ok = passed(save, l);
    const note = !open ? t.locked : ok ? (l.boss ? t.beaten : t.best.replace('{n}', best)) : l.boss ? t.need1 : t.need3;
    const tag = l.boss ? t.boss : ok ? best + '°' : t.race.replace('{n}', i + 1);
    return `<button data-l="${l.id}" class="${l.boss ? 'boss' : ''} ${ok ? 'done' : ''} ${l === now && !ok ? 'now' : ''}" ${open ? '' : 'disabled'}><span class="tag">${tag}</span><b>${l.name[lang]}</b><small>${note}</small>${l.boss && !ok ? `<small>${t.prizes[l.prize]}</small>` : ''}</button>`;
  }).join('');
}
function openMap() { worldId = WORLDS.find(w => w.levels.includes(current(save))).id; A.initAudio(); release(); mode = 'map'; A.hush(false); A.engine(0, 46, 0, false, false, false, false); mapPanel(); show('map'); }
$('worlds').onclick = e => { const b = e.target.closest('button'); if (b) { worldId = b.dataset.w; mapPanel(); } };
$('races').onclick = e => { const b = e.target.closest('button'); if (b) { level = LEVELS.find(l => l.id === b.dataset.l); start(); } };
$('mapBack').onclick = toMenu; $('mapGarage').onclick = () => openGarage();
$('endMap').onclick = openMap; $('quitBtn').onclick = openMap;
$('menuBtn').onclick = () => { release(); A.hush(false); A.engine(0, 46, 0, false, false, false, false); toMenu(); };
$('nextBtn').onclick = () => { level = LEVELS[LEVELS.indexOf(level) + 1]; start(); };
function bought() { keep(); A.tone(660, 0.12); A.tone(990, 0.16); }
$('garageBtn').onclick = openGarage; $('endGarage').onclick = openGarage;
$('gBack').onclick = () => looking ? look(false) : toMenu(); $('gRace').onclick = start;
$('gLook').onclick = () => look(!looking);
for (const b of document.querySelectorAll('.gArrow')) b.onclick = () => step(+b.dataset.step);
$('gDock').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.up) {
    // primo tocco chiede conferma, il secondo compra
    if (armed !== b.dataset.up) armed = b.dataset.up;
    else { armed = null; if (buyUpgrade(save, b.dataset.up)) bought(); }
  }
  garagePanel();
};
$('gLocked').onclick = e => {
  if (!e.target.closest('[data-get]')) return;
  if (pickLook(save, 'body', view)) { bought(); dress(); vetrina(); garagePanel(); } else A.tone(160, 0.15);
};
$('gBody').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.num) { setNumber(save, save.car.num + +b.dataset.num); keep(); dress(); }
  else if (b.dataset.slot) {
    const slot = b.dataset.slot, value = LOOKS[slot][b.dataset.i][0];
    if (owns(save, slot, value)) { delete trying[slot]; pickLook(save, slot, value); keep(); dress(); } else trying[slot] = value;
  }
  vetrina(); garagePanel();
};
$('gBuy').onclick = e => {
  if (!e.target.closest('[data-buy]')) return;
  const list = Object.entries(trying);
  if (save.coins < list.reduce((n, [s, v]) => n + priceOf(s, v), 0)) return;
  for (const [s, v] of list) if (pickLook(save, s, v)) delete trying[s];
  bought(); dress(); vetrina(); garagePanel();
};
// il dito: di lato si cambia auto; col pannello dei colori aperto si gira quella che c'è
let dragX = null, from = 0;
$('gDrag').addEventListener('pointerdown', e => { dragX = from = gx(e); });
addEventListener('pointermove', e => {
  if (dragX === null || mode !== 'garage') return;
  const x = gx(e);
  if (looking) room.drag(x - dragX);
  else if (Math.abs(x - from) > 45) { step(x < from ? 1 : -1); dragX = null; return; }
  dragX = x;
});
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { dragX = null; });
$('soundBtn').onclick = () => { A.setMuted(!A.muted); store.set('mute', A.muted ? 1 : 0); texts(); };
$('shakeBtn').onclick = () => { shakeOn = !shakeOn; store.set('shake', shakeOn ? 1 : 0); texts(); };
$('langs').onclick = e => { const l = e.target.dataset.l; if (l) { lang = l; siteLang(l); auth()?.refreshLabel(); texts(); } };
function setFx(v) { for (const k of FX) fx[k] = v; applyFx(); texts(); }
$('fxOpen').onclick = () => show('fx');
$('fxClose').onclick = settings;
$('fxAll').onclick = () => setFx(!FX.some(k => fx[k]));
$('fxList').onclick = e => { const k = e.target.dataset.fx; if (k) { fx[k] = !fx[k]; applyFx(); texts(); } };
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
applyFx(); frameView();
matchMedia('(orientation: portrait)').addEventListener('change', e => { if (e.matches) pause(); });
texts();

const fmt = t => { t = Math.max(0, t); return Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0'); };
let endShown = false, endWait = 0;
function finishScreen() {
  const list = ranking(R), place = list.indexOf(R.player) + 1, t = S[lang];
  // premio, piazzamento e auto del boss si assegnano una volta sola per gara
  if (R.paid === undefined) {
    R.paid = reward(save, place, level); record(save, level, place);
    if (place <= (level.boss ? 1 : 3)) save.times[level.id] = Math.min(save.times[level.id] || Infinity, +R.player.finish.toFixed(1));
    if (level.boss && place === 1 && !save.owned.includes('body:' + level.prize)) save.owned.push('body:' + level.prize);
    keep();
  }
  $('endTitle').textContent = level.boss ? (place === 1 ? t.bossWin : t.bossLose.replace('{n}', R.boss.name)) : place === 1 ? t.win : t.place.replace('{n}', place);
  const cup = place <= (level.boss ? 1 : 3);
  $('cup').hidden = !cup; if (cup) $('cup').src = `img/cup${place}.webp`;
  $('end').classList.toggle('podium', cup);
  $('endList').innerHTML = list.map((c, i) => `<li class="${c === R.player ? 'me' : ''}"><span>${i + 1}. ${c === R.player ? t.you : c.name}</span><span>${fmt(estTime(R, c))}</span></li>`).join('');
  $('endCoins').innerHTML = `<i class="coin"></i> ${t.earned.replace('{n}', R.paid)}`;
  const next = LEVELS[LEVELS.indexOf(level) + 1];
  $('nextBtn').style.display = next && unlocked(save, next) ? '' : 'none';
  if (next && unlocked(save, next)) setTimeout(() => { if (mode === 'race' && R.over) prepare(next); }, 500);
  $('mCoins').textContent = save.coins;
  show('end');
}

/* classifica */
async function board() {
  const A = auth(), t = S[lang], L = $('boardList');
  const guest = !A || A.isGuest();
  $('accountBtn').textContent = guest ? t.login : t.account;
  L.innerHTML = '<li>…</li>'; $('boardNote').textContent = '';
  if (A) await A.ready;
  const [rows, me] = A ? await Promise.all([A.getLeaderboard('vroom', 50), A.getMyRank('vroom')]) : [[], null];
  const nick = A && A.getNickname();
  const row = (pos, name, n, mine) => { const li = document.createElement('li'); li.className = mine ? 'me' : ''; const r = P.readScore(n); li.innerHTML = '<span></span><span></span>'; li.children[0].textContent = pos + '. ' + name; li.children[1].textContent = t.boardRow.replace('{n}', r.races) + ' · ' + fmt(r.time); return li; };
  L.replaceChildren(...rows.map((r, i) => row(i + 1, r.nickname, r.score, r.nickname === nick)));
  if (me && !rows.some(r => r.nickname === nick)) L.append(row(me.rank, nick || t.you, me.score, true));
  $('boardNote').textContent = !rows.length ? t.boardNone : guest ? t.boardGuest : '';
}

async function sync() {
  const A = auth(); if (!A) return;
  await A.ready;
  who = A.getUser()?.id || null;
  const cloud = await A.loadProgress('vroom');
  if (cloud) Object.assign(real || save, P.merge(real || save, cloud));
  synced = true; keep();
  if (mode !== 'race' && mode !== 'pause') { level = current(save); if (mode === 'menu') withTrack(newRace); else if (mode === 'garage') { view = save.car.body; vetrina(); garagePanel(); } texts(); }
}
if (auth()) auth().onChange(({ user }) => { if (synced && user && user.id !== who) sync().then(() => { if ($('board').classList.contains('on')) board(); }); });
sync();

/* camera */
let camPos = null, camH = 0, trauma = 0, fov = 62;
function placeCamera(p, dt) {
  const c = R.player;
  if (camPos === null) { camH = p.h; camPos = 1; }
  camH += Math.atan2(Math.sin(p.h - camH), Math.cos(p.h - camH)) * (1 - Math.exp(-6 * dt));
  const fx = Math.sin(camH), fz = Math.cos(camH), sp = Math.max(0, c.v) / 60;
  camera.position.set(p.x - fx * (7.6 + sp * 1.4), 3.5 + R.track.elev(p.s - 8, c.d) + p.air * 0.5, p.z - fz * (7.6 + sp * 1.4));
  camera.lookAt(p.x + fx * 6, 1.1 + R.track.elev(p.s + 6, c.d), p.z + fz * 6);
  if (c.hit > 0.2) trauma = Math.max(trauma, c.hit * 0.7);
  trauma = Math.max(0, trauma - dt * 1.8);
  if (shakeOn) { const s = trauma * trauma + (c.boosting ? 0.06 : 0) + (c.off && sp > 0.25 ? 0.07 : 0), n = performance.now() * 0.03; camera.position.x += Math.sin(n * 1.7) * s * 0.5; camera.position.y += Math.sin(n * 2.3) * s * 0.35; }
  const want = 60 + sp * 12 + (c.boosting || c.sprint > 0 ? 9 : 0); fov += (want - fov) * (1 - Math.exp(-5 * dt));
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

/* polvere dietro le ruote: zolle sfaccettate che saltano, ruotano e spariscono */
const DN = 110, chunkGeo = new THREE.IcosahedronGeometry(0.5, 0), SAND = [0xd9a566, 0xb87a46, 0x8f5a36], SNOW = [0xf2f6ff, 0xcfdcf2, 0xa9bcdd];
const DUSTS = { snow: SNOW, city: [0x8a8f9e, 0x6a6f80, 0x50545f], jungle: [0x8a6a42, 0x6a5030, 0x4c6a2c], volcano: [0x6a5a58, 0x4a3a3a, 0xc2521c] };
const puffs = Array.from({ length: DN }, (_, i) => { const s = new THREE.Mesh(chunkGeo, new THREE.MeshLambertMaterial({ color: SAND[i % 3], emissive: SAND[i % 3], emissiveIntensity: 0.18, flatShading: true, transparent: true })); s.visible = false; s.layers.set(1); scene.add(s); return { s, life: 0, v: new THREE.Vector3(), size: 1 }; });
let dn = 0;
function chunk(x, y, z, size, spread, up, tone) {
  const p = puffs[dn++ % DN];
  const tint = tone || (DUSTS[level.world] || SAND)[dn % 3]; p.s.material.color.set(tint); p.s.material.emissive.set(tint);
  p.s.position.set(x, y, z); p.s.rotation.set(Math.random() * 6, Math.random() * 6, 0); p.v.set((Math.random() - 0.5) * spread, up * (0.5 + Math.random()), (Math.random() - 0.5) * spread); p.size = size * (0.6 + Math.random() * 0.8); p.life = 1; p.s.visible = true;
}
function dust(c, dt) {
  if (c.ford && c.v > 6 && Math.random() < dt * 40) for (const side of [-1, 1]) chunk(c.x - Math.sin(c.h) + Math.cos(c.h) * side, R.track.elev(c.s, c.d) + 0.2, c.z - Math.cos(c.h) - Math.sin(c.h) * side, 0.4, 5, 5, 0xcdf2ff);
  const k = c.air > 0.05 ? 0 : c.drifting || c.off ? 1 : c.v > 25 && c === R.player ? 0.25 : 0;
  if (Math.random() > k * dt * 60 || c.v < 6) return;
  const side = Math.random() < 0.5 ? -0.8 : 0.8;
  chunk(c.x - Math.sin(c.h) * 1.8 + Math.cos(c.h) * side, R.track.elev(c.s, c.d) + 0.25, c.z - Math.cos(c.h) * 1.8 - Math.sin(c.h) * side, c.drifting || c.off ? 0.42 : 0.22, 4, 2.5);
}
function cloud(c) { chunk(c.x - Math.sin(c.h) * 3 + (Math.random() - 0.5) * 5, R.track.elev(c.s, c.d) + 0.8, c.z - Math.cos(c.h) * 3 + (Math.random() - 0.5) * 5, 1.1, 7, 3.5); }
function stepDust(dt) { for (const p of puffs) { if (p.life <= 0) continue; p.life -= dt * 1.7; p.v.y -= 6 * dt; p.s.position.addScaledVector(p.v, dt); p.s.rotation.x += dt * 6; p.s.rotation.y += dt * 4; p.s.scale.setScalar(p.size * (0.5 + 0.8 * (1 - p.life))); p.s.material.opacity = Math.max(0, Math.min(1, p.life * 1.6)); if (p.life <= 0) p.s.visible = false; } }

/* scintille nel punto del colpo: lamelle accese, allungate nella direzione in cui volano */
const sparkGeo = new THREE.BoxGeometry(0.07, 0.07, 1);
const sparks = Array.from({ length: 60 }, (_, i) => { const s = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: i % 3 ? 0xffcf1f : 0xffffff })); s.visible = false; s.layers.set(1); scene.add(s); return { s, life: 0, v: new THREE.Vector3(), own: new THREE.Vector3() }; });
let sn = 0;
function spark(x, z, car) {
  for (let i = 0; i < 20; i++) { const p = sparks[sn++ % sparks.length]; p.s.position.set(x, R.track.elev(car.s, car.d) + 0.8, z); p.own.set((Math.random() - 0.5) * 22, Math.random() * 9, (Math.random() - 0.5) * 22); p.v.set(car.vx, 0, car.vz); p.life = 1; p.s.visible = true; }
}
const aim = new THREE.Vector3();

/* derapata: segni delle gomme, fumo e scintille che cambiano colore quando lo sprint è pronto */
const MK = 420, marks = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0b080a, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), MK);
marks.frustumCulled = false; marks.layers.set(1); scene.add(marks);
const mo = new THREE.Object3D(); mo.rotation.order = 'YXZ';
let mn = 0;
const smokeGeo = new THREE.IcosahedronGeometry(0.5, 1);
const smoke = Array.from({ length: 70 }, () => { const s = new THREE.Mesh(smokeGeo, new THREE.MeshBasicMaterial({ color: 0xd8d2cc, transparent: true, depthWrite: false })); s.visible = false; s.layers.set(1); scene.add(s); return { s, life: 0 }; });
const hot = Array.from({ length: 60 }, () => { const s = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: 0xffffff })); s.visible = false; s.layers.set(1); scene.add(s); return { s, life: 0, v: new THREE.Vector3() }; });
let kn = 0, hn = 0;
function clearDrift() {
  for (const p of [...smoke, ...hot]) { p.life = 0; p.s.visible = false; }
  mo.scale.set(0, 0, 0); mo.position.set(0, 0, 0); mo.updateMatrix(); for (let i = 0; i < MK; i++) marks.setMatrixAt(i, mo.matrix);
  marks.instanceMatrix.needsUpdate = true; mn = 0;
}
clearDrift();
function driftFx(c, m, dt) {
  if (!c.drifting || c.air > 0.05) { m.last = null; return; }
  const yaw = c.h + (m.yaw || 0), fx = Math.sin(yaw), fz = Math.cos(yaw), y = R.track.elev(c.s, c.d), lv = driftLevel(c.driftT);
  const wheels = [-0.85, 0.85].map(side => ({ x: c.x - fx * 1.35 + fz * side, z: c.z - fz * 1.35 - fx * side }));
  if (m.last && Math.hypot(wheels[0].x - m.last[0].x, wheels[0].z - m.last[0].z) > 0.7) {
    wheels.forEach((w, i) => {
      const a = m.last[i], dx = w.x - a.x, dz = w.z - a.z, len = Math.hypot(dx, dz);
      if (len > 4) return;
      mo.position.set((w.x + a.x) / 2, y + 0.085, (w.z + a.z) / 2); mo.rotation.set(-Math.atan(R.track.slopeAt(c.s) * Math.cos(Math.atan2(dx, dz) - R.track.heading(c))), Math.atan2(dx, dz), 0); mo.scale.set(1, 1, len * 1.1); mo.updateMatrix();
      marks.setMatrixAt(mn++ % MK, mo.matrix);
    });
    marks.instanceMatrix.needsUpdate = true; m.last = wheels;
  } else m.last ||= wheels;
  for (const w of wheels) {
    if (Math.random() < dt * 22) { const p = smoke[kn++ % smoke.length]; p.life = 1; p.s.visible = true; p.s.position.set(w.x, y + 0.35, w.z); }
    if (lv && Math.random() < dt * (lv === 2 ? 40 : 24)) { const p = hot[hn++ % hot.length]; p.life = 1; p.s.visible = true; p.s.position.set(w.x, y + 0.2, w.z); p.s.material.color.set(lv === 2 ? 0xff7a1e : 0x35c8ff); p.v.set(c.vx * 0.55 + (Math.random() - 0.5) * 7, 2 + Math.random() * 4, c.vz * 0.55 + (Math.random() - 0.5) * 7); }
  }
}
function stepDrift(dt) {
  for (const p of smoke) { if (p.life <= 0) continue; p.life -= dt * 1.5; p.s.position.y += dt * 1.2; p.s.scale.setScalar(0.5 + 2 * (1 - p.life)); p.s.material.opacity = Math.max(0, p.life * 0.22); if (p.life <= 0) p.s.visible = false; }
  for (const p of hot) { if (p.life <= 0) continue; p.life -= dt * 3; p.v.y -= 18 * dt; p.s.position.addScaledVector(p.v, dt); p.s.lookAt(aim.copy(p.s.position).add(p.v)); p.s.scale.set(1.3, 1.3, Math.max(0.05, p.life * 0.8)); if (p.life <= 0) p.s.visible = false; }
}

/* la slavina dello Yeti: mucchio di palle di neve che cade dall'alto e resta su mezza pista */
const slide = new THREE.Group(); slide.visible = false; scene.add(slide);
{ const mat = new THREE.MeshLambertMaterial({ color: 0xeef4ff, emissive: 0x8aa0c8, emissiveIntensity: 0.25, flatShading: true }), geo = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(geo, mat); b.scale.setScalar(0.45 + ((i * 7) % 5) * 0.17); b.userData = { x: ((i * 5) % 16) / 16, z: (((i * 11) % 7) - 3) * 0.65, wait: ((i * 3) % 8) * 0.05 }; b.castShadow = true; slide.add(b); } }
function placeSlide() {
  const q = R.slide; slide.visible = !!q && q.t < 8.6;
  if (!slide.visible) return;
  const p = R.track.point(q.s, 0); slide.position.set(p.x, p.y, p.z); slide.rotation.y = p.h;
  const w = R.track.half + 0.6;
  for (const b of slide.children) { const u = b.userData, f = Math.min(1, Math.max(0, (q.t - u.wait) / 0.6)); b.position.set(-q.side * (u.x * w), b.scale.y * 0.6 + (1 - f * f) * 16, u.z); b.visible = q.t > u.wait; }
}
function stepSparks(dt) { for (const p of sparks) { if (p.life <= 0) continue; p.life -= dt * 2.6; p.own.y -= 22 * dt; p.s.position.addScaledVector(p.v, dt).addScaledVector(p.own, dt); p.s.lookAt(aim.copy(p.s.position).add(p.own)); p.s.scale.set(1, 1, Math.max(0.05, p.life * 1.4)); if (p.life <= 0) p.s.visible = false; } }

/* ciclo */
let lastLv = 0;
let last = performance.now(), acc = 0, clock = 0, fr = 0, ft = 0, slow = 0, fast = 0, odd = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = Math.max(0, (now - last) / 1000); last = now; const dt = Math.min(raw, 0.1);
  fr++; ft += raw;
  if (ft >= 0.5) {
    const fps = fr / ft; fr = ft = 0;
    // punta a 60: se non ci arriva abbassa la risoluzione, se avanza margine a lungo la rialza
    slow = mode === 'race' && fps < 48 ? slow + 1 : 0; fast = mode === 'race' && fps > 57 ? fast + 1 : 0;
    if (slow >= 3 && dpr > DPR_MIN) { slow = 0; dpr = Math.max(DPR_MIN, dpr - 0.15); dprTop = dpr; renderer.setPixelRatio(dpr); size(); }
    if (fast >= 16 && dpr + 0.15 <= dprTop) { fast = 0; dpr += 0.15; renderer.setPixelRatio(dpr); size(); }
  }
  if (mode !== 'pause') clock += dt;
  if (mode === 'garage') { U.uTime.value = clock % 1000; renderer.shadowMap.needsUpdate = false; room.render(post, dt); return; }
  if (mode === 'race') {
    acc += dt;
    while (acc >= STEP) {
      const i = R.player.input; i.steer = (held.right ? 1 : 0) - (held.left ? 1 : 0); i.gas = held.gas ? 1 : 0; i.brake = held.brake ? 1 : 0; i.nitro = held.nitro ? 1 : 0;
      const was = R.player.hit; stepRace(R); acc -= STEP;
      for (const r of R.rams) spark(r.x, r.z, r.to);
      if (R.player.hit > was + 0.2) { A.thud(R.player.hit); navigator.vibrate?.(30); }
      if (R.player.fired) { A.tone(330, 0.35, 0.2, 'sawtooth', 990); navigator.vibrate?.(R.player.fired * 30); }
      const lv = R.player.drifting ? driftLevel(R.player.driftT) : 0; if (lv > lastLv) A.tone(lv === 2 ? 1180 : 880, 0.1, 0.16); lastLv = lv;
    }
    // semaforo: un rosso al secondo, l'ultimo resta acceso un tempo sempre diverso, poi tutti verdi
    if (lit === 0 && R.from === undefined) R.from = R.time;
    const n = R.time >= 0 ? 4 : Math.min(3, Math.max(0, Math.floor(R.time - R.from + 0.8)));
    if (n !== lit) { lit = n; if (n > 0) A.tone(n === 4 ? 880 : 440, n === 4 ? 0.45 : 0.18); }
    const lamps = $('lights'); lamps.className = R.time < 0.8 ? 'on' : '';
    [...lamps.children].forEach((l, i) => { l.className = n === 4 ? 'green' : i < n ? 'red' : ''; });
    if (R.launch && !launchShown) { launchShown = R.time + 1.6; if (R.launch === 'perfect') { A.tone(660, 0.3, 0.2, 'sawtooth', 1320); navigator.vibrate?.(40); } else A.tone(160, 0.3); }
    const move = R.boss?.rival.special;
    if (R.storm > 0 && move === 'sandstorm') { cloud(R.boss); cloud(R.boss); }
    if (move === 'eruption' && R.storm > 1.6) trauma = Math.max(trauma, 0.6);
    $('rain').classList.toggle('on', !!R.rain && !R.over);
    $('storm').classList.toggle('fire', move === 'eruption');
    if (R.slide && R.slide.t > 0.6 && R.slide.t < 1) { const p = R.track.point(R.slide.s, R.slide.side * 3 + (Math.random() - 0.5) * 5); chunk(p.x, p.y + 0.6, p.z, 1.2, 9, 4); }
    $('storm').classList.toggle('on', (!!R.blind || (move === 'eruption' && R.storm > 1.6)) && !R.over); $('banner').textContent = R.launch && R.time < launchShown ? S[lang][R.launch] : R.storm > 0 && !R.over ? S[lang][R.boss.rival.special].replace('{n}', R.boss.name) : '';
    if (R.over && !endShown) { endShown = true; endWait = 1.4; A.tone(523, 0.5, 0.2, 'square', 1046); }
    if (endShown && $('end').classList.contains('on') === false) { endWait -= dt; if (endWait <= 0) finishScreen(); }
  }
  // interpolazione fra due passi di fisica
  const a = mode === 'race' ? acc / STEP : 1;
  let pp;
  R.cars.forEach((c, i) => {
    const m = meshes[i], x = c.px + (c.x - c.px) * a, z = c.pz + (c.z - c.pz) * a, h = c.ph + Math.atan2(Math.sin(c.h - c.ph), Math.cos(c.h - c.ph)) * a;
    const s = c.s, gy = R.track.elev(s, c.d);
    const air = c.air;
    m.root.position.set(x, gy + air, z); m.root.rotation.order = 'YXZ'; m.root.rotation.y = h + (m.yaw || 0);                    // auto di traverso, ruote comprese
    m.root.rotation.x = -Math.atan(R.track.slopeAt(s) * Math.cos(h - R.track.heading(c)));
    m.root.rotation.z = c.br ? 0 : Math.atan(R.track.bank[c.i]) * Math.cos(h - R.track.h[c.i]);
    if (c === R.player) pp = { x, y: gy, z, h, s, air };
    if (mode === 'race') {
      for (const w of m.wheels) w.rotation.x += c.v * dt / m.wheelRadius;
      for (const s of m.steer) s.rotation.y = c.drift ? c.drift * 0.34 : -c.steer * 0.42;   // in derapata si controsterza
      m.yaw = (m.yaw || 0) + (-c.drift * 0.42 - (m.yaw || 0)) * (1 - Math.exp(-7 * dt));
      m.lean.rotation.z += (-c.steer * Math.min(1, c.v / 30) * 0.06 - m.lean.rotation.z) * (1 - Math.exp(-8 * dt));
      m.flame.visible = c.boosting || c.sprint > 0; dust(c, dt); driftFx(c, m, dt); if (m.flame.visible) m.flame.scale.set(1, 1, 0.7 + Math.random() * 0.6);
    }
    dots[i].style.left = Math.min(100, c.s / R.track.finishS * 100) + '%';
  });
  placeSlide(); props.sync(R, mode === 'race' ? dt : 0);
  if (mode !== 'pause') placeCamera(pp, dt);
  U.uBaseY.value = pp.y;
  world.update(clock, camera);
  U.uTime.value = clock % 1000; if (mode === 'race') { stepDust(dt); stepSparks(dt); stepDrift(dt); }
  const p = R.player;
  $('speed').firstElementChild.textContent = Math.round(Math.abs(p.v) * 3.6);
  const tm = fmt(p.finish || R.time);
  if ($('time').dataset.v !== tm) { $('time').dataset.v = tm; $('time').innerHTML = [...tm].map(ch => `<span class="${ch < '0' || ch > '9' ? 'sep' : ''}">${ch}</span>`).join(''); }
  $('pos').textContent = ranking(R).indexOf(p) + 1;
  $('nitroFill').style.height = p.nitro * 100 + '%';
  pill.classList.toggle('boost', mode === 'race' && p.boosting);
  A.engine(p.v, p.stats.top, p.input.gas, p.drifting, p.boosting, p.off, mode === 'race' && !endShown);
  // l'ombra del sole segue il giocatore
  sun.target.position.set(pp.x, pp.y, pp.z); sun.position.copy(SUN).multiplyScalar(90).add(sun.target.position);
  renderer.shadowMap.needsUpdate = fx.shadow;
  const lakeS = R.player.s / R.track.length, lake = level.lake;
  if (fx.reflect && lake && lakeS > lake.from - 0.1 && lakeS < lake.to + 0.04 && (odd ^= 1)) world.water.reflect(renderer, scene, camera);
  post.render(scene, camera);
}
requestAnimationFrame(frame);
window.vroom = { get race() { return R; }, renderer, held, setFx, fx };
// menu pronto, caratteri compresi: si scopre il gioco
(document.fonts?.ready || Promise.resolve()).then(() => requestAnimationFrame(() => hideWhenStill(0)));
