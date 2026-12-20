// All sounds are synthesised with WebAudio: no audio files to download.
let ctx = null, master = null, noiseBuf = null, rainGain = null, muted = false;
try { muted = localStorage.getItem('ffr-fighter-mute') === '1'; } catch (e) { /* ignore */ }

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.8;
  master.connect(ctx.destination);
  const len = ctx.sampleRate * 2;
  noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

export function unlock() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume();
  if (c && !rainGain) startRain();
}

function startRain() {
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1500;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
  rainGain = ctx.createGain(); rainGain.gain.value = 0.07;
  src.connect(hp); hp.connect(lp); lp.connect(rainGain); rainGain.connect(master);
  src.start();
}

function noise(dur, type, f0, f1, vol, q = 1) {
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const s = c.createBufferSource(); s.buffer = noiseBuf;
  const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(t, Math.random()); s.stop(t + dur + 0.05);
}

function tone(type, f0, f1, dur, vol) {
  const c = ensure(); if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  whoosh(power = 1) { noise(0.18 + 0.1 * power, 'bandpass', 500, 2400, 0.22 * power, 0.8); },
  hit(power = 1) { tone('sine', 150 + 40 * power, 45, 0.18, 0.7); noise(0.09, 'lowpass', 3500, 400, 0.5 * power); },
  heavy() { tone('sine', 110, 32, 0.4, 0.9); noise(0.2, 'lowpass', 2500, 200, 0.7); },
  block() { tone('square', 260, 140, 0.06, 0.18); noise(0.07, 'highpass', 4000, 1500, 0.3); },
  magic() { tone('sawtooth', 220, 880, 0.35, 0.16); tone('sine', 440, 1320, 0.35, 0.2); },
  blast() { noise(0.5, 'lowpass', 1800, 90, 0.8); tone('sine', 90, 30, 0.5, 0.9); },
  ko() { tone('sine', 90, 25, 0.9, 0.9); noise(0.8, 'lowpass', 1200, 60, 0.7); },
  fury() { tone('sawtooth', 70, 420, 0.7, 0.25); tone('sine', 140, 840, 0.7, 0.3); },
  ui() { tone('sine', 660, 990, 0.08, 0.2); },
  bell() { tone('sine', 880, 880, 0.5, 0.25); tone('sine', 1320, 1320, 0.4, 0.12); },
  thunder() { noise(1.8, 'lowpass', 900, 50, 0.9); },
};

export function isMuted() { return muted; }
export function setMuted(m) {
  muted = m;
  try { localStorage.setItem('ffr-fighter-mute', m ? '1' : '0'); } catch (e) { /* ignore */ }
  if (master) master.gain.value = m ? 0 : 0.8;
}
