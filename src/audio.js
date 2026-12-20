window.Waddle = window.Waddle || {};

(function (W) {
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freqStart, freqEnd, duration, type = 'sine', volume = 0.14, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    play(name) {
      if (this.muted) return;
      switch (name) {
        case 'jump':
          this.tone(330, 560, 0.13, 'sine', 0.13);
          break;
        case 'boing':
          this.tone(280, 740, 0.19, 'triangle', 0.16);
          this.tone(420, 880, 0.15, 'sine', 0.08, 0.03);
          break;
        case 'land':
          this.tone(180, 105, 0.07, 'sine', 0.08);
          break;
        case 'grab':
          this.tone(420, 620, 0.09, 'triangle', 0.12);
          break;
        case 'toss':
          this.tone(340, 780, 0.14, 'sine', 0.14);
          this.tone(520, 920, 0.1, 'triangle', 0.07, 0.03);
          break;
        case 'button':
          this.tone(520, 660, 0.08, 'triangle', 0.13);
          break;
        case 'key':
          this.tone(660, 660, 0.1, 'sine', 0.14, 0);
          this.tone(880, 880, 0.12, 'sine', 0.14, 0.08);
          this.tone(1174, 1320, 0.22, 'triangle', 0.14, 0.16);
          break;
        case 'splash':
          this.tone(280, 120, 0.22, 'sine', 0.14);
          this.tone(210, 90, 0.2, 'triangle', 0.1, 0.05);
          break;
        case 'bonk':
          this.tone(220, 95, 0.16, 'sawtooth', 0.11);
          this.tone(150, 70, 0.18, 'triangle', 0.12, 0.03);
          break;
        case 'crumble':
          this.tone(190, 85, 0.14, 'square', 0.07);
          break;
        case 'flap':
          this.tone(240, 340, 0.06, 'sine', 0.06);
          break;
        case 'portal':
          this.tone(320, 880, 0.16, 'sine', 0.13);
          this.tone(640, 1180, 0.14, 'triangle', 0.09, 0.04);
          break;
        case 'emote':
          this.tone(587, 784, 0.09, 'sine', 0.1);
          this.tone(784, 988, 0.1, 'sine', 0.09, 0.06);
          break;
        case 'secret':
          this.tone(523, 523, 0.08, 'sine', 0.12, 0);
          this.tone(659, 659, 0.08, 'sine', 0.12, 0.07);
          this.tone(784, 784, 0.09, 'sine', 0.13, 0.14);
          this.tone(1046, 1175, 0.22, 'triangle', 0.14, 0.21);
          break;
        case 'win':
          this.tone(523, 523, 0.12, 'triangle', 0.15, 0);
          this.tone(659, 659, 0.12, 'triangle', 0.15, 0.11);
          this.tone(784, 784, 0.14, 'triangle', 0.15, 0.22);
          this.tone(1046, 1046, 0.34, 'sine', 0.16, 0.34);
          break;
      }
    }
  }

  W.SoundFX = SoundFX;
})(window.Waddle);
