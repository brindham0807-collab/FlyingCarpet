(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  // Web Audio procedural soundtrack patterns per mood (Phase 16)
  const MUSIC_PATTERNS = {
    menu: { tempoMs: 460, wave: 'sine', notes: [261.63, 329.63, 392.0, 523.25, 392.0, 329.63] },
    meadow: { tempoMs: 420, wave: 'sine', notes: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0] },
    bridges: { tempoMs: 360, wave: 'triangle', notes: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0] },
    caverns: { tempoMs: 480, wave: 'sine', notes: [220.0, 261.63, 329.63, 440.0, 392.0, 293.66] },
    storm: { tempoMs: 300, wave: 'triangle', notes: [196.0, 233.08, 293.66, 349.23, 293.66, 233.08] },
    palace: { tempoMs: 340, wave: 'sine', notes: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33] }
  };

  FC.AudioManager = {
    ctx: null,
    musicGain: null,
    sfxGain: null,
    enabled: true,
    musicEnabled: true,
    sfxEnabled: true,
    musicVolume: 0.65,
    sfxVolume: 0.8,
    currentTrack: null,
    musicPaused: false,
    musicTimerId: null,
    noteStep: 0,

    init() {
      const s = FC.SaveSystem.data.settings;
      this.musicEnabled = Boolean(s.musicEnabled);
      this.sfxEnabled = Boolean(s.sfxEnabled);
      this.musicVolume = Number(s.musicVolume);
      this.sfxVolume = Number(s.sfxVolume);
      this.enabled = Boolean(this.musicEnabled || this.sfxEnabled);
    },

    unlock() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.musicGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
        this.applyGains();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    applyGains() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (this.musicGain) {
        const mv = this.musicEnabled && !this.musicPaused ? this.musicVolume * 0.14 : 0.0001;
        this.musicGain.gain.setTargetAtTime(mv, now, 0.04);
      }
      if (this.sfxGain) {
        const sv = this.sfxEnabled ? this.sfxVolume : 0.0001;
        this.sfxGain.gain.setTargetAtTime(sv, now, 0.02);
      }
    },

    syncFromSave() {
      const s = FC.SaveSystem.data.settings;
      this.musicEnabled = Boolean(s.musicEnabled);
      this.sfxEnabled = Boolean(s.sfxEnabled);
      this.musicVolume = Number(s.musicVolume);
      this.sfxVolume = Number(s.sfxVolume);
      this.enabled = Boolean(this.musicEnabled || this.sfxEnabled);
      this.applyGains();
    },

    setEnabled(enabled) {
      const val = Boolean(enabled);
      FC.SaveSystem.setSoundEnabled(val);
      this.syncFromSave();
      if (val) {
        this.unlock();
        this.playTone(587.33, 0.08, 'sine', 0.07);
      }
    },

    toggle() {
      this.setEnabled(!this.enabled);
      return this.enabled;
    },

    startMusic(trackName) {
      const next = MUSIC_PATTERNS[trackName] ? trackName : 'meadow';
      if (this.currentTrack === next && this.musicTimerId) {
        this.musicPaused = false;
        this.applyGains();
        return;
      }

      this.stopMusic();
      this.currentTrack = next;
      this.musicPaused = false;
      this.noteStep = 0;

      const pattern = MUSIC_PATTERNS[next];
      this.musicTimerId = global.setInterval(() => {
        if (!this.musicEnabled || this.musicPaused || !this.ctx || this.ctx.state !== 'running') {
          return;
        }
        const freq = pattern.notes[this.noteStep % pattern.notes.length];
        this.noteStep += 1;
        this.playMusicNote(freq, pattern.tempoMs / 1000, pattern.wave);
      }, pattern.tempoMs);
      this.applyGains();
    },

    pauseMusic(paused) {
      this.musicPaused = Boolean(paused);
      this.applyGains();
    },

    stopMusic() {
      if (this.musicTimerId) {
        global.clearInterval(this.musicTimerId);
        this.musicTimerId = null;
      }
      this.currentTrack = null;
    },

    playMusicNote(freq, dur, wave) {
      if (!this.ctx || !this.musicGain || !this.musicEnabled || this.musicPaused) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.32, now + 0.05);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.95);

      osc.connect(env);
      env.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + dur);
    },

    playTone(freq, duration, type, volume, delay) {
      if (!this.sfxEnabled) return;
      this.unlock();
      if (!this.ctx || !this.sfxGain) return;

      const startAt = this.ctx.currentTime + (delay || 0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, startAt);

      const peak = (volume || 0.08) * this.sfxVolume;
      if (peak <= 0.001) return;

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(peak, startAt + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + (duration || 0.12));

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(startAt);
      osc.stop(startAt + (duration || 0.12) + 0.02);
    },

    playClick() { this.playTone(520, 0.06, 'triangle', 0.06); },
    playBump() { this.playTone(170, 0.09, 'triangle', 0.07); },
    playDamage() { this.playTone(130, 0.2, 'sawtooth', 0.1); },
    playCoin() {
      this.playTone(987.77, 0.06, 'sine', 0.07, 0);
      this.playTone(1318.51, 0.1, 'sine', 0.07, 0.05);
    },
    playChest() {
      this.playTone(523.25, 0.09, 'triangle', 0.08, 0);
      this.playTone(659.25, 0.09, 'triangle', 0.08, 0.07);
      this.playTone(783.99, 0.12, 'sine', 0.08, 0.14);
      this.playTone(1046.5, 0.2, 'sine', 0.09, 0.21);
    },
    playStar() {
      this.playTone(659.25, 0.09, 'sine', 0.08, 0);
      this.playTone(880, 0.13, 'sine', 0.08, 0.06);
    },
    playEnergy() {
      this.playTone(523.25, 0.08, 'triangle', 0.07, 0);
      this.playTone(783.99, 0.12, 'sine', 0.07, 0.05);
    },
    playSwitch() {
      this.playTone(440, 0.08, 'triangle', 0.08, 0);
      this.playTone(587.33, 0.12, 'triangle', 0.08, 0.06);
    },
    playGate() {
      this.playTone(293.66, 0.15, 'sine', 0.08, 0);
      this.playTone(392.0, 0.2, 'sine', 0.08, 0.08);
    },
    playCheckpoint() {
      this.playTone(587.33, 0.1, 'sine', 0.08, 0);
      this.playTone(880.0, 0.18, 'sine', 0.08, 0.08);
    },
    playAchievement() {
      this.playTone(523.25, 0.1, 'triangle', 0.08, 0);
      this.playTone(659.25, 0.1, 'triangle', 0.08, 0.09);
      this.playTone(1046.5, 0.22, 'sine', 0.09, 0.18);
    },
    playBoost() {
      this.playTone(440, 0.09, 'sine', 0.07, 0);
      this.playTone(698.46, 0.16, 'triangle', 0.08, 0.04);
    },
    playShield() {
      this.playTone(392, 0.12, 'sine', 0.08, 0);
      this.playTone(523.25, 0.18, 'sine', 0.07, 0.07);
    },
    playLightning() {
      this.playTone(110, 0.18, 'sawtooth', 0.1, 0);
      this.playTone(75, 0.22, 'triangle', 0.08, 0.06);
    },
    playPortal() {
      this.playTone(523.25, 0.12, 'sine', 0.08, 0);
      this.playTone(659.25, 0.12, 'sine', 0.08, 0.08);
      this.playTone(783.99, 0.16, 'sine', 0.09, 0.16);
      this.playTone(1046.5, 0.28, 'sine', 0.09, 0.24);
    },
    playVictory() {
      this.playTone(523.25, 0.14, 'triangle', 0.09, 0);
      this.playTone(659.25, 0.14, 'triangle', 0.09, 0.12);
      this.playTone(783.99, 0.16, 'triangle', 0.09, 0.24);
      this.playTone(1046.5, 0.35, 'sine', 0.1, 0.38);
    },
    playGameOver() {
      this.playTone(329.63, 0.18, 'triangle', 0.08, 0);
      this.playTone(261.63, 0.2, 'triangle', 0.08, 0.18);
      this.playTone(196.0, 0.34, 'sine', 0.09, 0.36);
    }
  };
})(window);
