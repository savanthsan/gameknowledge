(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.lastStepAt = 0;
    }

    _ensureCtx() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _tone(freq, duration, type = "sine", gainPeak = 0.08, delay = 0) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    selectGender(gender) {
      if (gender === "boy") {
        this._tone(523.25, 0.12, "triangle", 0.09, 0);
        this._tone(659.25, 0.16, "triangle", 0.09, 0.08);
        this._tone(783.99, 0.22, "sine", 0.08, 0.16);
      } else {
        this._tone(587.33, 0.12, "triangle", 0.09, 0);
        this._tone(739.99, 0.16, "triangle", 0.09, 0.08);
        this._tone(880.0, 0.22, "sine", 0.08, 0.16);
      }
    }

    step() {
      const now = performance.now();
      if (now - this.lastStepAt < 230) return;
      this.lastStepAt = now;
      this._tone(130, 0.05, "sine", 0.025, 0);
    }

    interact() {
      this._tone(440, 0.09, "sine", 0.06, 0);
      this._tone(660, 0.12, "sine", 0.06, 0.06);
    }

    pass() {
      this._tone(523.25, 0.12, "triangle", 0.08, 0);
      this._tone(659.25, 0.12, "triangle", 0.08, 0.09);
      this._tone(783.99, 0.14, "triangle", 0.08, 0.18);
      this._tone(1046.5, 0.26, "sine", 0.09, 0.27);
    }

    fail() {
      this._tone(260, 0.14, "sawtooth", 0.04, 0);
      this._tone(210, 0.2, "sawtooth", 0.04, 0.1);
    }

    unlockFloor() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
        this._tone(f, 0.22, "triangle", 0.08, idx * 0.08);
      });
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }
  }

  root.audio = new SoundFX();
})(typeof window !== "undefined" ? window : globalThis);
