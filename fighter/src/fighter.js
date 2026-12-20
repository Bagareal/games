import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const YAW_OFF = 0.2; // the animations point a little to one side of +Z; this turns them to face the opponent
const BONES = ['Hips', 'Spine01', 'Spine02', 'Head', 'RightHand', 'LeftHand', 'RightFoot', 'LeftFoot'];
const _v = new THREE.Vector3();

export class Fighter {
  constructor(def, gltf, scene, game) {
    this.def = def; this.game = game;
    this.root = new THREE.Group();
    this.model = SkeletonUtils.clone(gltf.scene);
    this.root.add(this.model);
    scene.add(this.root);
    this.mats = [];
    this.model.traverse((o) => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.castShadow = true; o.frustumCulled = false;
        o.material = o.material.clone(); o.material.envMapIntensity = 0.6; this.mats.push(o.material);
      }
    });
    this.bone = {};
    for (const n of BONES) this.bone[n] = this.model.getObjectByName(n);
    this.mixer = new THREE.AnimationMixer(this.model);
    this.actions = {};
    for (const c of gltf.animations) this.actions[c.name] = this.mixer.clipAction(c);
    this.light = new THREE.PointLight(def.glow, 0, 4, 2); this.light.position.y = 1.1; this.root.add(this.light);
    if (def.sword) this.buildSword();
    this.hip0 = 0.85; this.yOff = 0; this.jvx = 0;
    this.reset(0, 1);
  }

  buildSword() {
    const hand = this.bone.RightHand;
    hand.getWorldScale(_v); const s = _v.x || 1;
    const g = new THREE.Group();
    g.scale.setScalar(1 / s);
    const steel = new THREE.MeshStandardMaterial({ color: 0xd8e4ff, metalness: 0.9, roughness: 0.22, emissive: 0x3b5cff, emissiveIntensity: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1a1c24, metalness: 0.5, roughness: 0.5 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xb8863a, metalness: 0.8, roughness: 0.35 });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.95, 0.014), steel); blade.position.y = 0.58;
    const tipM = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 4), steel); tipM.position.y = 1.1; tipM.rotation.y = Math.PI / 4; tipM.scale.set(1, 1, 0.3);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.05), gold); guard.position.y = 0.09;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.17, 8), dark); grip.position.y = 0.0;
    g.add(blade, tipM, guard, grip);
    for (const m of g.children) m.castShadow = true;
    this.tip = new THREE.Object3D(); this.tip.position.y = 1.05; g.add(this.tip);
    this.mid = new THREE.Object3D(); this.mid.position.y = 0.6; g.add(this.mid);
    g.rotation.set(0, 0, Math.PI / 2 + 0.55); g.position.set(0, 0, 0);
    this.swordG = g; hand.add(g);
    this.swordMat = steel;
  }

  reset(x, face) {
    this.x = x; this.vx = 0; this.face = face;
    this.hp = this.def.hp; this.fury = 0; this.furyT = 0;
    this.state = 'idle'; this.stateT = 0;
    this.move = null; this.moveId = null; this.buf = null; this.cool = {};
    this.combo = 0; this.comboDmg = 0; this.hitCount = 0;
    this.cur = null; this.win = null; this.hold = false; this.lastHitClip = 0; this.invul = 0; this.cmd = null;
    this.root.position.set(x, 0, 0); this.applyFace();
    this.play('idle', 1.55, 1.7, 1, 0.01, true);
  }

  applyFace() { this.root.rotation.y = (this.face > 0 ? Math.PI / 2 : -Math.PI / 2) + YAW_OFF; }

  // ---- animation
  play(clip, a, b, speed = 1, fade = 0.1, hold = false) {
    const act = this.actions[clip]; if (!act) return null;
    if (this.cur && this.cur !== act) this.cur.fadeOut(fade);
    act.reset(); act.setLoop(THREE.LoopRepeat, Infinity);
    act.time = a; act.timeScale = speed; act.paused = false; act.enabled = true;
    act.setEffectiveWeight(1); if (fade > 0.011) act.fadeIn(fade);
    act.play();
    this.cur = act; this.win = { a, b, speed, loop: false }; this.animEnd = false;
    return act;
  }
  loop(clip, speed, fade = 0.15) {
    const act = this.actions[clip]; if (!act) return;
    if (this.cur === act && this.win && this.win.loop) { act.timeScale = speed; return; }
    if (this.cur && this.cur !== act) this.cur.fadeOut(fade);
    act.reset(); act.setLoop(THREE.LoopRepeat, Infinity); act.timeScale = speed; act.paused = false; act.enabled = true;
    act.setEffectiveWeight(1); act.fadeIn(fade); act.play();
    this.cur = act; this.win = { loop: true }; this.animEnd = false;
  }
  get ct() { return this.cur ? this.cur.time : 0; }

  // ---- state helpers
  startJump(mx) {
    const fwd = mx * this.face > 0;
    this.jvx = mx === 0 ? 0 : mx * (fwd ? this.def.walk : this.def.back) * 1.15;
    this.state = 'jump'; this.stateT = 0; this.move = null; this.vx = 0; this.buf = null;
    this.play('jump', 0, 1.05, 1.25, 0.06);
  }

  get actionable() { return this.state === 'idle' || this.state === 'walk' || this.state === 'guard'; }
  get busy() { return this.state === 'hitstun' || this.state === 'fly' || this.state === 'down' || this.state === 'getup' || this.state === 'ko'; }
  get blocking() { return this.state === 'guard' || this.state === 'blockstun'; }

  setIdle(fade = 0.14) { this.state = 'idle'; this.stateT = 0; this.move = null; this.play('idle', 1.55, 1.7, 1, fade, true); }

  resolveMove(btn, cmd, f) {
    const inp = this.def.input; const m = f ? 'f' : (cmd.down ? 'd' : '');
    return inp[m + btn] || inp[btn] || null;
  }

  startMove(id) {
    const m = this.def.moves[id]; if (!m) return false;
    if (m.cool && (this.cool[id] || 0) > 0) return false;
    if (m.fury && this.fury < 100) return false;
    if (m.fury) { this.fury = 0; this.furyT = 6; this.game.onFuryStart(this); }
    if (m.cool) this.cool[id] = m.cool;
    this.move = m; this.moveId = id; this.state = 'attack'; this.stateT = 0; this.hitDone = false; this.contact = false;
    this.spawned = false; this.multiIdx = 0; this.advDone = 0; this.sfxDone = false; this.buf = null;
    this.play(m.clip, m.a, m.b, m.speed, 0.06);
    return true;
  }

  // ---- per-frame
  update(dt, cmd, opp) {
    this.cmd = cmd;
    this.stateT += dt;
    for (const k in this.cool) if (this.cool[k] > 0) this.cool[k] -= dt;
    if (this.furyT > 0) this.furyT -= dt;
    if (this.invul > 0) this.invul -= dt;
    if (this.buf && this.game.time - this.buf.t > 0.2) this.buf = null;
    const dir = opp.x >= this.x ? 1 : -1;
    const g = this.game;

    // button presses -> buffer
    if (cmd && cmd.press.length) this.buf = { btn: cmd.press[cmd.press.length - 1], t: g.time };

    switch (this.state) {
      case 'idle': case 'walk': case 'guard': {
        this.face = dir; this.applyFace();
        if (cmd.up && this.actions.jump) { this.startJump(cmd.mx); break; }
        if (this.buf) {
          const f = cmd.mx * this.face > 0;
          const id = this.resolveMove(this.buf.btn, cmd, f);
          this.buf = null;
          if (id && this.startMove(id)) break;
        }
        const back = cmd.mx * this.face < 0, fwd = cmd.mx * this.face > 0;
        const wantGuard = cmd.guard || (back && g.threat(this));
        if (wantGuard) {
          if (this.state !== 'guard') { this.state = 'guard'; this.play(this.def.guard.clip, this.def.guard.a, this.def.guard.b, 2.4, 0.08); }
          this.vx = 0;
        } else if (cmd.mx !== 0) {
          const sp = fwd ? this.def.walk : this.def.back;
          this.vx = cmd.mx * sp;
          if (this.state !== 'walk') this.state = 'walk';
          this.loop(fwd ? 'walk_fwd' : 'walk_back', 0.9 + sp * 0.18, 0.12);
        } else {
          this.vx = 0;
          if (this.state !== 'idle') this.setIdle(0.14);
        }
        break;
      }
      case 'attack': this.updateAttack(dt, cmd, opp, dir); break;
      case 'jump':
        this.face = dir; this.applyFace();
        this.vx = (this.stateT > 0.22 && this.stateT < 0.72) ? this.jvx : 0;
        if (this.stateT >= 0.84 || this.animEnd) { this.vx = 0; this.setIdle(0.1); }
        break;
      case 'hitstun': case 'blockstun':
        this.vx *= Math.pow(0.0005, dt);
        if (this.stateT >= this.stun) { if (this.state === 'blockstun' && (cmd.guard || cmd.mx * this.face < 0)) { this.state = 'guard'; } else this.setIdle(0.18); this.combo = 0; }
        break;
      case 'fly':
        this.vx *= Math.pow(0.15, dt);
        if (this.stateT >= 0.5) { this.state = 'down'; this.stateT = 0; this.vx = 0; g.sfxThud(this); }
        break;
      case 'down':
        if (this.hp <= 0) break;
        if (this.stateT >= 1.0) { this.state = 'getup'; this.stateT = 0; const d = this.def.fly; this.invul = 0.7; this.playBack(d.clip, d.b, d.a, 1.7); }
        break;
      case 'getup':
        if (this.stateT >= 0.55) { this.combo = 0; this.setIdle(0.2); }
        break;
      case 'ko': case 'win':
        this.vx *= Math.pow(0.05, dt);
        break;
    }

    // keep the clip inside its window
    if (this.cur && this.win && !this.win.loop && !this.animEnd) {
      const t = this.cur.time;
      if ((this.win.speed > 0 && t >= this.win.b) || (this.win.speed < 0 && t <= this.win.b)) { this.cur.time = this.win.b; this.cur.paused = true; this.animEnd = true; }
    }
  }

  playBack(clip, from, to, speed) {
    const act = this.actions[clip]; if (!act) return;
    if (this.cur && this.cur !== act) this.cur.fadeOut(0.08);
    act.reset(); act.time = from; act.timeScale = -speed; act.paused = false; act.enabled = true; act.setEffectiveWeight(1); act.fadeIn(0.08); act.play();
    this.cur = act; this.win = { a: from, b: to, speed: -speed, loop: false }; this.animEnd = false;
  }

  updateAttack(dt, cmd, opp, dir) {
    const m = this.move, g = this.game, ct = this.ct;
    // step forward a little during the move
    if (m.adv && this.advDone < m.adv) {
      const span = Math.max(0.12, (m.act ? m.act[0] - m.a : 0.4) / m.speed);
      const step = Math.min(m.adv - this.advDone, m.adv * dt / span);
      this.advDone += step; this.x += this.face * step;
    }
    if (m.act && !this.sfxDone && ct >= m.act[0] - 0.1) { this.sfxDone = true; g.sfx.whoosh(m.power || 1); }
    if (m.act && !this.hitDone && ct >= m.act[0] && ct <= m.act[1]) g.tryMelee(this, opp, m);
    if (m.spawn && !this.spawned && ct >= m.spawn.at) { this.spawned = true; g.spawnProjectile(this, opp, m); }
    if (m.multi) {
      while (this.multiIdx < m.multi.length && ct >= m.multi[this.multiIdx]) {
        const last = this.multiIdx === m.multi.length - 1; this.multiIdx++;
        g.tryMulti(this, opp, m, last);
      }
    }
    // chain into the next move once this one has made contact
    if (this.buf && m.chain && this.contact && m.act && ct >= m.act[1] - 0.02) {
      const nx = m.chain[this.buf.btn];
      if (nx) { this.buf = null; this.startMove(nx); return; }
    }
    if (this.animEnd || (m.act && this.animEnd)) { this.setIdle(0.16); }
    else if (this.stateT > 4) this.setIdle(0.1);
  }

  // damage taken. info: {dmg, hs, kb, knock, from, blocked}
  takeHit(info) {
    const g = this.game;
    if (info.blocked) {
      this.state = 'blockstun'; this.stateT = 0; this.stun = info.bs;
      this.vx = -this.face * info.kb * 7;
      this.hp = Math.max(1, this.hp - info.dmg * 0.1);
      this.play(this.def.guard.clip, this.def.guard.b, this.def.guard.b, 1, 0.04); this.cur.paused = true;
      return;
    }
    this.hp -= info.dmg; this.hitCount++; this.flashT = 0.12;
    this.move = null; this.buf = null;
    if (this.hp <= 0) {
      this.hp = 0; this.state = 'ko'; this.stateT = 0; this.vx = -this.face * 4;
      const k = this.def.ko; this.play(k.clip, k.a, k.b, 1.3, 0.08); return;
    }
    if (info.knock) {
      this.state = 'fly'; this.stateT = 0; this.vx = -this.face * (3.4 + info.kb * 2); this.invul = 0;
      const f = this.def.fly; this.play(f.clip, f.a, f.b, 1.7, 0.06); return;
    }
    this.state = 'hitstun'; this.stateT = 0; this.stun = info.hs; this.vx = -this.face * info.kb * 7;
    const h = this.def.hits[this.lastHitClip++ % this.def.hits.length];
    this.play(h.clip, h.a, h.b, (h.b - h.a) / Math.max(0.2, info.hs), 0.05);
  }

  // positions of the parts that hit
  effectorPoints(names, out) {
    out.length = 0;
    for (const n of names) {
      if (n === 'sword') {
        if (this.tip) { this.tip.getWorldPosition(_v); out.push(_v.clone()); this.mid.getWorldPosition(_v); out.push(_v.clone()); }
      } else if (this.bone[n]) { this.bone[n].getWorldPosition(_v); out.push(_v.clone()); }
    }
    return out;
  }

  // after the mixer: movement, bounds, little extras
  post(dt, t) {
    this.x += this.vx * dt;
    this.root.position.x = this.x;
    this.bone.Hips.getWorldPosition(_v); const hy = _v.y;
    if (this.state === 'idle') this.hip0 = hy;
    this.yOff = (this.state === 'jump') ? Math.max(0, hy - this.hip0) : 0;
    // breathing
    if (this.state === 'idle') {
      const b = Math.sin(t * 2.3) * 0.012;
      if (this.bone.Spine01) this.bone.Spine01.rotation.x += b;
      if (this.bone.Spine02) this.bone.Spine02.rotation.x += b * 0.8;
    }
    // fury glow
    if (this.flashT > 0) this.flashT -= dt;
    const on = this.furyT > 0 || this.fury >= 100 || this.flashT > 0;
    const k = this.flashT > 0 ? 1.6 : this.furyT > 0 ? 0.55 + Math.sin(t * 14) * 0.2 : (this.fury >= 100 ? 0.18 + Math.sin(t * 6) * 0.08 : 0);
    for (const m of this.mats) { if (m.emissive) { m.emissive.setHex(this.flashT > 0 ? 0xffffff : this.furyT > 0 ? 0xff4a10 : this.def.glow); m.emissiveIntensity = on ? k : 0; } }
    this.light.intensity = on ? (this.furyT > 0 ? 22 : 6) * (0.8 + 0.2 * Math.sin(t * 17)) : 0;
    this.light.color.setHex(this.furyT > 0 ? 0xff6a20 : this.def.glow);
  }

  dispose(scene) { scene.remove(this.root); this.mixer.stopAllAction(); }
}
