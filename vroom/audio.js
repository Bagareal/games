// Suoni sintetizzati con la Web Audio API, nessun file.
let ac, master, eng, o1, o2, lp, skid, wind;
export let muted = false;
export function initAudio() {
  if (ac) { ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ac = new A(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(ac.destination);
  eng = ac.createGain(); eng.gain.value = 0; lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; lp.connect(eng); eng.connect(master);
  o1 = ac.createOscillator(); o1.type = 'sawtooth'; o2 = ac.createOscillator(); o2.type = 'square'; const g2 = ac.createGain(); g2.gain.value = 0.5; o1.connect(lp); o2.connect(g2); g2.connect(lp); o1.start(); o2.start();
  const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const noise = (type, f, q) => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(master); s.start(); return g; };
  skid = noise('bandpass', 1900, 5); wind = noise('lowpass', 700, 0.7);
}
export function engine(v, top, gas, drifting, boost, off, on) {
  if (!ac) return; const t = ac.currentTime, set = (p, x) => p.setTargetAtTime(x, t, 0.05);
  const f = Math.max(0, v) / top, gear = Math.min(4, Math.floor(f * 5)), rpm = Math.max(0, Math.min(1.2, f * 5 - gear * 0.85));
  const hz = 48 + rpm * 62 + gear * 9;
  set(o1.frequency, hz); set(o2.frequency, hz * 0.503); set(lp.frequency, 380 + rpm * 800 + (gas ? 500 : 0));
  set(eng.gain, on ? 0.09 + (gas ? 0.07 : 0) : 0); set(skid.gain, on && drifting ? 0.16 : 0); set(wind.gain, on ? f * f * 0.12 + (boost ? 0.22 : 0) + (off && f > 0.1 ? 0.14 : 0) : 0);
}
export function tone(f, dur = 0.14, vol = 0.22, type = 'square', to) {
  if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur);
}
export const thud = k => tone(110, 0.18, 0.15 + k * 0.35, 'triangle', 40);
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.7; }
export function hush(h) { if (ac) h ? ac.suspend() : ac.resume(); }
