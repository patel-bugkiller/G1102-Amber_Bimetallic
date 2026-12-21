/**
 * Lightweight procedural Web Audio synthesizer for game feedback.
 * Gracefully degrades if Web Audio API is unavailable.
 */
class AudioManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.lastHeatTick = 0;
  }

  _ensureContext() {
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

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  _playTone(freq, duration, type = 'sine', volume = 0.12, slideTo = null) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playSwitch() {
    this._playTone(520, 0.08, 'square', 0.08, 760);
  }

  playMirrorRotate() {
    this._playTone(320, 0.14, 'triangle', 0.09, 440);
  }

  playHeatTick(isHeating) {
    const now = performance.now();
    if (now - this.lastHeatTick < 140) return;
    this.lastHeatTick = now;
    if (isHeating) {
      this._playTone(220, 0.06, 'sawtooth', 0.03, 260);
    } else {
      this._playTone(380, 0.06, 'sine', 0.03, 280);
    }
  }

  playLatchActivate() {
    this._playTone(587.33, 0.12, 'triangle', 0.12);
    setTimeout(() => this._playTone(880, 0.2, 'triangle', 0.12), 90);
  }

  playResinHit() {
    this._playTone(160, 0.18, 'sawtooth', 0.11, 90);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this._playTone(n, 0.25, 'triangle', 0.12), idx * 110);
    });
  }

  playDefeat() {
    const notes = [330, 261.63, 196];
    notes.forEach((n, idx) => {
      setTimeout(() => this._playTone(n, 0.28, 'sawtooth', 0.1), idx * 140);
    });
  }
}
