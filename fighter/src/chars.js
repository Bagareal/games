// Fighters, move lists and animation windows.
// Every move plays a window [a, b] (in seconds of the source clip) at `speed`; `act` is the time inside the clip where the move can hit.
// Buttons: LP/RP = left/right punch, LK/RK = left/right kick, MG = magic, FURY = super.

export const CHARS = {
  a: {
    id: 'a',
    model: 'assets/fighter1.glb',
    glow: 0x35e0ff,
    magic: 0x46e6ff,
    hp: 100,
    walk: 1.9, back: 1.5,
    sword: false,
    hits: [{ clip: 'hit', a: 0.45, b: 1.75 }, { clip: 'hit2', a: 0.45, b: 2.2 }],
    guard: { clip: 'block', a: 0.0, b: 0.9 },
    ko: { clip: 'knockdown', a: 0.35, b: 1.45 },
    fly: { clip: 'knockdown', a: 0.35, b: 1.2 },
    input: {
      LP: 'jab', RP: 'cross', LK: 'kick', RK: 'highkick', ATK: 'jab', HVY: 'spinkick',
      fLK: 'lungekick', fRK: 'spinkick', dRK: 'sweep', dLK: 'sweep',
      MG: 'fireball', dMG: 'groundwave', FURY: 'furyblast',
    },
    moves: {
      jab: { clip: 'jab', a: 0.30, b: 0.95, speed: 1.25, act: [0.58, 0.78], eff: ['RightHand'], rad: 0.34, dmg: 5, hs: 0.30, bs: 0.17, kb: 0.22, adv: 0.12, gain: 6, chain: { LP: 'jab2', RP: 'cross', LK: 'kick', ATK: 'jab2' }, power: 0.5 },
      jab2: { clip: 'jab2', a: 0.22, b: 0.85, speed: 1.25, act: [0.46, 0.64], eff: ['LeftHand'], rad: 0.34, dmg: 5, hs: 0.30, bs: 0.17, kb: 0.22, adv: 0.12, gain: 6, chain: { RP: 'cross', LK: 'kick', RK: 'highkick', ATK: 'cross', HVY: 'spinkick' }, power: 0.5 },
      cross: { clip: 'cross', a: 0.35, b: 1.2, speed: 1.15, act: [0.72, 0.95], eff: ['RightHand', 'LeftHand'], rad: 0.4, dmg: 8, hs: 0.38, bs: 0.2, kb: 0.4, adv: 0.3, gain: 8, chain: { LK: 'kick', RK: 'highkick', ATK: 'kick', HVY: 'lungekick' }, power: 0.8 },
      kick: { clip: 'kick', a: 0.85, b: 1.95, speed: 1.3, act: [1.33, 1.55], eff: ['RightFoot'], rad: 0.4, dmg: 10, hs: 0.42, bs: 0.22, kb: 0.45, adv: 0.2, gain: 9, chain: { RK: 'highkick', ATK: 'highkick', HVY: 'spinkick' }, power: 0.9 },
      highkick: { clip: 'highkick', a: 0.65, b: 1.55, speed: 1.25, act: [1.05, 1.24], eff: ['RightFoot'], rad: 0.4, dmg: 9, hs: 0.4, bs: 0.2, kb: 0.4, adv: 0.15, gain: 8, power: 0.8 },
      lungekick: { clip: 'lungekick', a: 1.65, b: 2.7, speed: 1.3, act: [2.1, 2.34], eff: ['LeftFoot'], rad: 0.42, dmg: 14, hs: 0.5, bs: 0.26, kb: 0.9, adv: 0.9, gain: 12, knock: true, power: 1.1 },
      spinkick: { clip: 'spinkick', a: 1.0, b: 1.65, speed: 1.15, act: [1.28, 1.46], eff: ['LeftFoot'], rad: 0.42, dmg: 13, hs: 0.5, bs: 0.24, kb: 0.6, adv: 0.5, gain: 11, knock: true, power: 1.1 },
      sweep: { clip: 'sweep', a: 0.95, b: 1.8, speed: 1.25, act: [1.2, 1.45], eff: ['RightFoot'], rad: 0.4, dmg: 8, hs: 0.5, bs: 0.2, kb: 0.4, adv: 0.2, gain: 8, knock: true, low: true, power: 0.8 },
      fireball: { clip: 'spell', a: 0.15, b: 1.3, speed: 1.3, cool: 1.0, spawn: { at: 0.6, kind: 'orb', speed: 7.5, size: 0.55, dmg: 9, hs: 0.38, gain: 8, y: 1.25 }, power: 0.6 },
      groundwave: { clip: 'slam', a: 1.1, b: 2.3, speed: 1.4, cool: 2.4, spawn: { at: 1.68, kind: 'ground', speed: 5.5, dmg: 11, hs: 0.5, gain: 10, knock: true, low: true }, power: 0.8 },
      furyblast: { clip: 'spell2', a: 0.25, b: 1.6, speed: 1.3, fury: true, spawn: { at: 0.67, kind: 'orb', speed: 9, size: 1.5, dmg: 28, hs: 0.8, gain: 0, knock: true, pierce: true, unblockable: true, y: 1.3 }, power: 1.4 },
    },
  },
  b: {
    id: 'b',
    model: 'assets/fighter2.glb',
    glow: 0xff3f6a,
    magic: 0xff5a78,
    hp: 100,
    walk: 1.8, back: 1.45,
    sword: false,
    hits: [{ clip: 'hit', a: 0.45, b: 1.75 }, { clip: 'hit2', a: 0.45, b: 2.2 }],
    guard: { clip: 'block', a: 0.0, b: 0.9 },
    ko: { clip: 'knockdown', a: 0.35, b: 1.45 },
    fly: { clip: 'knockdown', a: 0.35, b: 1.2 },
    input: {
      LP: 'slash', RP: 'thrust', LK: 'kick', RK: 'upslash', ATK: 'slash', HVY: 'charged',
      fRP: 'charged', dRK: 'sweep', dLK: 'sweep',
      MG: 'wave', dMG: 'pillar', FURY: 'flurry',
    },
    moves: {
      slash: { clip: 'slash', a: 0.15, b: 1.0, speed: 1.3, act: [0.48, 0.7], eff: ['RightHand', 'LeftHand'], rad: 0.38, dmg: 7, hs: 0.34, bs: 0.18, kb: 0.3, adv: 0.2, gain: 7, chain: { RP: 'thrust', RK: 'upslash', ATK: 'thrust', HVY: 'upslash' }, power: 0.7 },
      thrust: { clip: 'thrust', a: 0.0, b: 0.95, speed: 1.2, act: [0.26, 0.44], eff: ['RightHand', 'LeftHand'], rad: 0.38, dmg: 9, hs: 0.38, bs: 0.2, kb: 0.45, adv: 0.5, gain: 8, chain: { RK: 'upslash', ATK: 'upslash', HVY: 'charged' }, power: 0.9 },
      kick: { clip: 'kick', a: 0.85, b: 1.95, speed: 1.3, act: [1.33, 1.55], eff: ['RightFoot'], rad: 0.4, dmg: 10, hs: 0.42, bs: 0.22, kb: 0.45, adv: 0.2, gain: 9, power: 0.9 },
      upslash: { clip: 'upslash', a: 0.95, b: 1.9, speed: 1.25, act: [1.28, 1.5], eff: ['RightHand', 'LeftHand'], rad: 0.38, dmg: 11, hs: 0.5, bs: 0.22, kb: 0.4, adv: 0.3, gain: 10, knock: true, power: 1.0 },
      charged: { clip: 'charged', a: 0.75, b: 1.9, speed: 1.1, act: [1.25, 1.42], eff: ['RightHand', 'LeftHand'], rad: 0.4, dmg: 16, hs: 0.6, bs: 0.3, kb: 0.8, adv: 0.5, gain: 14, knock: true, power: 1.2 },
      sweep: { clip: 'sweep', a: 0.95, b: 1.8, speed: 1.25, act: [1.2, 1.45], eff: ['RightFoot'], rad: 0.4, dmg: 8, hs: 0.5, bs: 0.2, kb: 0.4, adv: 0.2, gain: 8, knock: true, low: true, power: 0.8 },
      wave: { clip: 'spell', a: 0.15, b: 1.3, speed: 1.3, cool: 1.1, spawn: { at: 0.6, kind: 'crescent', speed: 6.5, size: 1.5, dmg: 10, hs: 0.4, gain: 9, y: 1.1 }, power: 0.6 },
      pillar: { clip: 'spell2', a: 0.25, b: 1.6, speed: 1.3, cool: 2.8, spawn: { at: 0.67, kind: 'pillar', dmg: 14, hs: 0.6, gain: 10, knock: true, delay: 0.5 }, power: 0.8 },
      flurry: { clip: 'wcombo', a: 0.0, b: 3.25, speed: 1.45, fury: true, multi: [0.23, 0.67, 1.33, 1.8, 2.4, 2.87], eff: ['RightHand', 'RightFoot', 'LeftHand'], rad: 0.5, dmg: 6, lastDmg: 12, hs: 0.5, bs: 0.2, kb: 0.15, adv: 0.0, gain: 0, unblockable: true, power: 1.2 },
    },
  },
};

// Snappier feel: every move plays faster (the clips from the generator are slow and floaty).
export const MOVE_SPEED = 1.5;
for (const c of Object.values(CHARS)) for (const m of Object.values(c.moves)) m.speed *= MOVE_SPEED;
