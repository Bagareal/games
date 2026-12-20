// Computer opponent. Three levels; it only uses the same commands a player has.
const LEVELS = [
  { react: 0.55, aggr: 0.30, block: 0.10, magic: 0.18, chain: 0.25, hesitate: 0.5 },
  { react: 0.30, aggr: 0.55, block: 0.38, magic: 0.28, chain: 0.6, hesitate: 0.25 },
  { react: 0.14, aggr: 0.80, block: 0.65, magic: 0.35, chain: 0.9, hesitate: 0.08 },
];

export class AI {
  constructor(level) { this.p = LEVELS[level] || LEVELS[1]; this.reset(); }
  reset() { this.t = 0.8; this.mx = 0; this.guardT = 0; this.seen = -1; this.wait = 0; this.retreatT = 0; }

  cmd(me, opp, g, dt) {
    const c = { mx: 0, down: false, guard: false, press: [] };
    if (g.state !== 'fight') return c;
    const p = this.p, d = Math.abs(opp.x - me.x), dir = opp.x >= me.x ? 1 : -1;
    this.t -= dt; this.wait -= dt; this.guardT -= dt; this.retreatT -= dt;

    // chain follow-ups after contact
    if (me.state === 'attack' && me.contact && me.move && me.move.chain && !me.buf) {
      if (Math.random() < p.chain * dt * 7) {
        const keys = Object.keys(me.move.chain); c.press.push(keys[Math.floor(Math.random() * keys.length)]);
      }
      return c;
    }
    if (!me.actionable) return c;

    // defend: notice an attack that is about to land
    const threat = g.threat(me);
    if (threat && this.guardT <= 0 && this.seen !== g.threatId) {
      this.seen = g.threatId;
      if (Math.random() < p.block) { this.guardT = 0.35 + Math.random() * 0.3; }
    }
    if (this.guardT > 0) { c.guard = true; return c; }

    if (this.retreatT > 0) { c.mx = -dir; return c; }
    if (this.wait > 0) return c;

    // super
    if (me.fury >= 100 && d < 2.6 && Math.random() < 0.02 + p.aggr * 0.03) { c.press.push('FURY'); return c; }

    // decisions
    if (this.t > 0) { c.mx = this.mx; return c; }
    this.t = 0.12 + Math.random() * 0.3;
    const close = d < (me.def.sword ? 1.55 : 1.25);
    if (!close) {
      if (d > 2.7 && Math.random() < p.magic) { c.press.push(Math.random() < 0.3 ? 'MG' : 'MG'); if (Math.random() < 0.3) c.down = true; this.wait = p.react; return c; }
      this.mx = Math.random() < p.hesitate ? 0 : dir; c.mx = this.mx; return c;
    }
    // in range
    this.mx = 0;
    if (Math.random() < p.hesitate) { this.wait = p.react * (0.6 + Math.random()); if (Math.random() < 0.4) this.retreatT = 0.3; return c; }
    if (Math.random() < p.aggr) {
      const r = Math.random();
      if (r < 0.28) c.press.push('LP');
      else if (r < 0.5) c.press.push('RP');
      else if (r < 0.7) c.press.push('LK');
      else if (r < 0.85) c.press.push('RK');
      else { c.press.push('RK'); c.down = Math.random() < 0.5; if (!c.down) c.mx = dir; }
      this.wait = p.react * 0.5;
    } else {
      this.retreatT = 0.35 + Math.random() * 0.4; this.wait = 0;
    }
    return c;
  }
}
