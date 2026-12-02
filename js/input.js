(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  const SCROLL_BLOCK_KEYS = new Set([
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Space'
  ]);

  FC.Input = {
    keys: new Set(),
    debugMode: false,
    touchVec: { x: 0, y: 0 },
    joystickPointerId: null,
    joystickBase: null,
    joystickKnob: null,
    onTogglePause: null,
    onToggleDebug: null,
    onDismissBanner: null,
    onActivateBoost: null,
    onActivateShield: null,

    init(callbacks) {
      this.onTogglePause = callbacks && callbacks.onTogglePause ? callbacks.onTogglePause : null;
      this.onToggleDebug = callbacks && callbacks.onToggleDebug ? callbacks.onToggleDebug : null;
      this.onDismissBanner = callbacks && callbacks.onDismissBanner ? callbacks.onDismissBanner : null;
      this.onActivateBoost = callbacks && callbacks.onActivateBoost ? callbacks.onActivateBoost : null;
      this.onActivateShield = callbacks && callbacks.onActivateShield ? callbacks.onActivateShield : null;

      global.addEventListener('keydown', (e) => {
        if (SCROLL_BLOCK_KEYS.has(e.code)) {
          e.preventDefault();
        }

        if (!e.repeat) {
          if (
            e.code.startsWith('Arrow') ||
            e.code === 'KeyW' ||
            e.code === 'KeyA' ||
            e.code === 'KeyS' ||
            e.code === 'KeyD'
          ) {
            document.body.classList.remove('is-touch');
          }
          if (e.code === 'Escape' && this.onTogglePause) {
            this.onTogglePause();
          } else if (e.code === 'F3') {
            e.preventDefault();
            this.debugMode = !this.debugMode;
            if (this.onToggleDebug) this.onToggleDebug(this.debugMode);
          } else if (e.code === 'Enter' && this.onDismissBanner) {
            this.onDismissBanner();
          } else if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && this.onActivateBoost) {
            this.onActivateBoost();
          } else if ((e.code === 'Space' || e.code === 'KeyE') && this.onActivateShield) {
            this.onActivateShield();
          }
        }

        this.keys.add(e.code);
      });

      global.addEventListener('keyup', (e) => {
        this.keys.delete(e.code);
      });

      global.addEventListener('blur', () => this.clear());
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.clear();
      });

      this.initTouchControls();
    },

    initTouchControls() {
      const isCoarsePointer = () =>
        Boolean(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
      if (isCoarsePointer() || (navigator.maxTouchPoints > 0 && global.innerWidth <= 960)) {
        document.body.classList.add('is-touch');
      }

      global.addEventListener(
        'pointerdown',
        (e) => {
          if (e.pointerType === 'touch') {
            document.body.classList.add('is-touch');
          } else if (e.pointerType === 'mouse' && !isCoarsePointer()) {
            document.body.classList.remove('is-touch');
            this.resetJoystick();
          }
        },
        { passive: true }
      );

      this.joystickBase = document.getElementById('touch-joystick');
      this.joystickKnob = document.getElementById('touch-knob');
      const boostBtn = document.getElementById('touch-boost');
      const shieldBtn = document.getElementById('touch-shield');

      if (this.joystickBase && this.joystickKnob) {
        const updateJoystick = (clientX, clientY) => {
          const rect = this.joystickBase.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const maxDist = rect.width * 0.42;

          let dx = clientX - cx;
          let dy = clientY - cy;
          if (document.body.classList.contains('virtual-landscape')) {
            const rawDx = dx;
            const rawDy = dy;
            dx = rawDy;
            dy = -rawDx;
          }
          const dist = Math.hypot(dx, dy);

          if (dist > maxDist && dist > 0) {
            dx = (dx / dist) * maxDist;
            dy = (dy / dist) * maxDist;
          }

          this.joystickKnob.style.transform =
            'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';

          const rawMag = maxDist > 0 && dist > 0 ? Math.min(1, dist / maxDist) : 0;
          const deadzone = 0.12;
          if (rawMag <= deadzone || dist <= 0) {
            this.touchVec.x = 0;
            this.touchVec.y = 0;
          } else {
            const t = (rawMag - deadzone) / (1 - deadzone);
            const curved = Math.pow(t, 1.45) * 0.72;
            this.touchVec.x = (dx / dist) * curved;
            this.touchVec.y = (dy / dist) * curved;
          }
        };

        this.joystickBase.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          this.joystickPointerId = e.pointerId;
          if (this.joystickBase.setPointerCapture) {
            this.joystickBase.setPointerCapture(e.pointerId);
          }
          this.joystickBase.classList.add('active');
          updateJoystick(e.clientX, e.clientY);
        });

        this.joystickBase.addEventListener('pointermove', (e) => {
          if (e.pointerId !== this.joystickPointerId) return;
          e.preventDefault();
          updateJoystick(e.clientX, e.clientY);
        });

        const releaseJoystick = (e) => {
          if (e.pointerId !== this.joystickPointerId) return;
          this.resetJoystick();
        };

        this.joystickBase.addEventListener('pointerup', releaseJoystick);
        this.joystickBase.addEventListener('pointercancel', releaseJoystick);
      }

      if (boostBtn) {
        boostBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (this.onActivateBoost) this.onActivateBoost();
        });
      }

      if (shieldBtn) {
        shieldBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (this.onActivateShield) this.onActivateShield();
        });
      }
    },

    resetJoystick() {
      this.joystickPointerId = null;
      this.touchVec.x = 0;
      this.touchVec.y = 0;
      if (this.joystickBase) this.joystickBase.classList.remove('active');
      if (this.joystickKnob) this.joystickKnob.style.transform = 'translate(0px, 0px)';
    },

    clear() {
      this.keys.clear();
      this.resetJoystick();
    },

    isDown(code) {
      return this.keys.has(code);
    },

    getMoveVector() {
      let dx = this.touchVec.x;
      let dy = this.touchVec.y;

      if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) dx -= 1;
      if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) dx += 1;
      if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) dy -= 1;
      if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) dy += 1;

      const mag = Math.hypot(dx, dy);
      if (mag > 1) {
        dx /= mag;
        dy /= mag;
      }

      return { dx, dy };
    }
  };
})(window);
