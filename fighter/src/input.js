// Keyboard, touch (floating stick + buttons) and gamepad, all turned into the same command:
// { mx: -1|0|1 (world direction), down, guard, press: ['LP', ...] }

const KEYS = {
  KeyU: 'LP', KeyI: 'RP', KeyJ: 'LK', KeyK: 'RK', KeyZ: 'LP', KeyX: 'RP', KeyC: 'LK', KeyV: 'RK',
  KeyO: 'MG', KeyB: 'MG', KeyF: 'ATK', KeyG: 'HVY', Space: 'FURY', KeyE: 'FURY',
};

export class Input {
  constructor(onPause) {
    this.onPause = onPause;
    this.keys = new Set(); this.presses = []; this.touchOn = false;
    this.joy = { id: null, ox: 0, oy: 0, mx: 0, down: false, up: false };
    this.guardTouch = new Set();
    this.pad = { held: {}, };
    addEventListener('keydown', (e) => {
      if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) this.onPause(); return; }
      if (e.repeat) return;
      if (KEYS[e.code]) { this.presses.push(KEYS[e.code]); e.preventDefault(); }
      this.keys.add(e.code);
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.guardTouch.clear(); });
  }

  bindTouch(root) {
    this.touchOn = true;
    const zone = root.querySelector('#joyzone'), ring = root.querySelector('#joy'), knob = root.querySelector('#joyknob');
    const R = 54;
    zone.addEventListener('pointerdown', (e) => {
      if (this.joy.id !== null) return;
      zone.setPointerCapture(e.pointerId);
      this.joy.id = e.pointerId; this.joy.ox = e.clientX; this.joy.oy = e.clientY; this.joy.mx = 0; this.joy.down = false;
      ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; ring.classList.add('on');
      knob.style.transform = 'translate(0,0)';
      root.classList.add('hide-idle');
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joy.id) return;
      let dx = e.clientX - this.joy.ox, dy = e.clientY - this.joy.oy;
      const l = Math.hypot(dx, dy);
      if (l > R) { // the stick follows the finger so a drift never gets stuck at the edge
        this.joy.ox += dx / l * (l - R); this.joy.oy += dy / l * (l - R);
        dx = e.clientX - this.joy.ox; dy = e.clientY - this.joy.oy;
        ring.style.left = this.joy.ox + 'px'; ring.style.top = this.joy.oy + 'px';
      }
      this.joy.mx = dx > 22 ? 1 : dx < -22 ? -1 : 0;
      this.joy.down = dy > 30 && Math.abs(dx) < 70;
      this.joy.up = dy < -34;
      knob.style.transform = `translate(${dx}px,${dy}px)`;
    });
    const end = (e) => {
      if (e.pointerId !== this.joy.id) return;
      this.joy.id = null; this.joy.mx = 0; this.joy.down = false; this.joy.up = false; ring.classList.remove('on'); root.classList.remove('hide-idle');
    };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);

    root.querySelectorAll('.tbtn').forEach((b) => {
      const name = b.dataset.btn, hold = b.dataset.hold === '1';
      b.addEventListener('pointerdown', (e) => {
        b.setPointerCapture(e.pointerId); b.classList.add('down');
        if (hold) this.guardTouch.add(e.pointerId); else this.presses.push(name);
        e.preventDefault();
      });
      const up = (e) => { b.classList.remove('down'); this.guardTouch.delete(e.pointerId); };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  pollPad() {
    const gp = (navigator.getGamepads ? navigator.getGamepads() : []).find((g) => g && g.connected);
    if (!gp) return { mx: 0, down: false, up: false, guard: false };
    const map = { 2: 'ATK', 3: 'HVY', 0: 'LK', 1: 'RK', 5: 'MG', 7: 'FURY' };
    for (const k in map) {
      const on = !!(gp.buttons[k] && gp.buttons[k].pressed);
      if (on && !this.pad.held[k]) this.presses.push(map[k]);
      this.pad.held[k] = on;
    }
    const st = !!(gp.buttons[9] && gp.buttons[9].pressed);
    if (st && !this.pad.held[9]) this.onPause();
    this.pad.held[9] = st;
    const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
    const left = ax < -0.4 || (gp.buttons[14] && gp.buttons[14].pressed), right = ax > 0.4 || (gp.buttons[15] && gp.buttons[15].pressed);
    return { mx: right ? 1 : left ? -1 : 0, up: ay < -0.6 || !!(gp.buttons[12] && gp.buttons[12].pressed), down: ay > 0.6 || !!(gp.buttons[13] && gp.buttons[13].pressed), guard: !!(gp.buttons[4] && gp.buttons[4].pressed) || !!(gp.buttons[6] && gp.buttons[6].pressed) };
  }

  cmd() {
    const k = this.keys, pad = this.pollPad();
    let mx = 0;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    if (!mx) mx = pad.mx || this.joy.mx;
    const down = k.has('KeyS') || k.has('ArrowDown') || pad.down || this.joy.down;
    const up = k.has('KeyW') || k.has('ArrowUp') || pad.up || this.joy.up;
    const guard = k.has('KeyL') || k.has('ShiftLeft') || pad.guard || this.guardTouch.size > 0;
    const press = this.presses; this.presses = [];
    return { mx, down, up, guard, press };
  }

  clear() { this.presses = []; }
}
