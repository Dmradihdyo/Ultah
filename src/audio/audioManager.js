import { birthdayConfig } from "../config/birthdayConfig.js";

/**
 * Audio Manager powered by Howler.js with a clean Web Audio API fallback.
 * Guarantees the visual experience never breaks if audio files are missing or blocked.
 */
class AudioManager {
  constructor() {
    this.muted = Boolean(birthdayConfig.audio.defaultMuted);
    this.ctx = null;
    this.glitchHowl = null;
    this.birthdayHowl = null;
    this.glitchAvailable = false;
    this.birthdayAvailable = false;
    this.glitchInterval = null;
    this.birthdayTimeouts = [];
    this.activeNodes = new Set();
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }

    if (typeof window !== "undefined" && window.Howl) {
      window.Howler.mute(this.muted);

      if (birthdayConfig.audio.useCustomAudio) {
        this.glitchHowl = new window.Howl({
          src: [birthdayConfig.audio.glitchSrc],
          volume: birthdayConfig.audio.glitchVolume,
          loop: true,
          preload: true,
          onload: () => {
            this.glitchAvailable = true;
          },
          onloaderror: () => {
            this.glitchAvailable = false;
          },
        });

        this.birthdayHowl = new window.Howl({
          src: [birthdayConfig.audio.birthdaySrc],
          volume: birthdayConfig.audio.birthdayVolume,
          loop: false,
          preload: true,
          onload: () => {
            this.birthdayAvailable = true;
          },
          onloaderror: () => {
            this.birthdayAvailable = false;
          },
        });
      }
    }
  }

  unlock() {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  isMuted() {
    return this.muted;
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    if (typeof window !== "undefined" && window.Howler) {
      window.Howler.mute(this.muted);
    }
    if (this.muted) {
      this._stopSynthNodes();
    }
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  playKeyBeep() {
    this.unlock();
    if (this.muted || !this.ctx) return;
    this._playTone(880, 0.045, "sine", 0.06);
  }

  playErrorBeep() {
    this.unlock();
    if (this.muted || !this.ctx) return;
    this._playTone(210, 0.14, "triangle", 0.12);
    setTimeout(() => {
      if (!this.muted) this._playTone(175, 0.16, "triangle", 0.1);
    }, 110);
  }

  playUnlockChime() {
    this.unlock();
    if (this.muted || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        if (!this.muted) this._playTone(freq, 0.18, "sine", 0.09);
      }, i * 75);
    });
  }

  startGlitch() {
    this.unlock();
    this.stopGlitch();

    if (this.glitchAvailable && this.glitchHowl) {
      this.glitchHowl.volume(birthdayConfig.audio.glitchVolume);
      this.glitchHowl.play();
      return;
    }

    // Controlled electronic "bzzzt / bzz" synth fallback
    const pulseGlitch = () => {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const dur = 0.09 + Math.random() * 0.11;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = Math.random() > 0.4 ? "sawtooth" : "square";
      osc.frequency.setValueAtTime(75 + Math.random() * 90, now);
      osc.frequency.linearRampToValueAtTime(140 + Math.random() * 220, now + dur);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(600 + Math.random() * 1400, now);
      filter.Q.setValueAtTime(3.2, now);

      const vol = Math.min(0.11, birthdayConfig.audio.glitchVolume * 0.35);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      this.activeNodes.add(osc);
      osc.onended = () => this.activeNodes.delete(osc);

      osc.start(now);
      osc.stop(now + dur + 0.02);
    };

    pulseGlitch();
    this.glitchInterval = setInterval(pulseGlitch, 260);
  }

  stopGlitch() {
    if (this.glitchHowl) {
      this.glitchHowl.stop();
    }
    if (this.glitchInterval) {
      clearInterval(this.glitchInterval);
      this.glitchInterval = null;
    }
  }

  startBirthday() {
    this.unlock();
    this.stopBirthday();

    // Gently lower glitch volume so it doesn't overpower the birthday audio
    if (this.glitchAvailable && this.glitchHowl) {
      this.glitchHowl.volume(birthdayConfig.audio.glitchVolume * 0.35);
    }

    if (this.birthdayAvailable && this.birthdayHowl) {
      this.birthdayHowl.volume(birthdayConfig.audio.birthdayVolume);
      this.birthdayHowl.play();
      return;
    }

    // Warm celebratory music-box / chime melody fallback (fits 5-second window)
    if (!this.ctx) return;
    const melody = [
      { t: 0, f: 523.25, d: 0.28 },
      { t: 280, f: 523.25, d: 0.22 },
      { t: 520, f: 587.33, d: 0.45 },
      { t: 980, f: 523.25, d: 0.45 },
      { t: 1450, f: 698.46, d: 0.45 },
      { t: 1920, f: 659.25, d: 0.75 },
      { t: 2800, f: 523.25, d: 0.28 },
      { t: 3080, f: 523.25, d: 0.22 },
      { t: 3320, f: 587.33, d: 0.42 },
      { t: 3760, f: 523.25, d: 0.42 },
      { t: 4200, f: 783.99, d: 0.42 },
      { t: 4620, f: 698.46, d: 0.55 },
    ];

    melody.forEach((note) => {
      const tid = setTimeout(() => {
        if (!this.muted) {
          this._playTone(note.f, note.d, "triangle", birthdayConfig.audio.birthdayVolume * 0.24);
          this._playTone(note.f * 2, note.d * 0.7, "sine", birthdayConfig.audio.birthdayVolume * 0.08);
        }
      }, note.t);
      this.birthdayTimeouts.push(tid);
    });
  }

  stopBirthday() {
    if (this.birthdayHowl) {
      this.birthdayHowl.stop();
    }
    this.birthdayTimeouts.forEach((tid) => clearTimeout(tid));
    this.birthdayTimeouts = [];
  }

  stopAll() {
    this.stopGlitch();
    this.stopBirthday();
    this._stopSynthNodes();
  }

  _stopSynthNodes() {
    this.activeNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // ignore already stopped
      }
    });
    this.activeNodes.clear();
  }

  _playTone(freq, duration, type = "sine", volume = 0.1) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    this.activeNodes.add(osc);
    osc.onended = () => this.activeNodes.delete(osc);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }
}

export const audioManager = new AudioManager();
