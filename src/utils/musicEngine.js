/**
 * Dual-Mode Romantic Wedding Audio Engine
 * ---------------------------------------
 * 1. First checks if a custom MP3 exists at `public/music/wedding-song.mp3`.
 * 2. If not present (default on fresh install), seamlessly activates a lush,
 *    built-in Web Audio API Romantic Serenade (warm harp arpeggios, shimmering
 *    celesta/piano melody inspired by Raag Yaman / royal romantic harmony,
 *    and silky orchestral string pads) with zero external dependencies!
 */

class WeddingMusicEngine {
  constructor() {
    this.isPlaying = false;
    this.volume = 0.45;
    this.mode = 'synth'; // 'custom' | 'synth'
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.initialized = false;
  }

  async init(customUrl, defaultVolume = 0.45) {
    if (this.initialized) return;
    this.initialized = true;
    this.volume = defaultVolume;

    if (customUrl) {
      try {
        const res = await fetch(customUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && (contentType.includes('audio') || customUrl.endsWith('.mp3'))) {
          // Verify it is truly an audio file and not an SPA HTML fallback
          if (!contentType.includes('text/html')) {
            this.audioEl = new Audio(customUrl);
            this.audioEl.loop = true;
            this.audioEl.volume = this.volume;
            this.mode = 'custom';
            return;
          }
        }
      } catch {
        // Gracefully fall back to built-in romantic Web Audio synthesizer
      }
    }
    this.mode = 'synth';
  }

  ensureAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playBellNote(freq, startTime, duration, gainLevel = 0.14) {
    if (!this.ctx || !this.masterGain) return;

    // Warm piano/harp hybrid: fundamental sine + soft octave triangle overtone
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, startTime);
    filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.22, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  playPadChord(freqs, startTime, duration, gainLevel = 0.045) {
    if (!this.ctx || !this.masterGain) return;

    freqs.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, startTime);

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(gainLevel, startTime + 1.2);
      g.gain.setValueAtTime(gainLevel, startTime + duration - 1.2);
      g.gain.linearRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    });
  }

  startSynthLoop() {
    this.ensureAudioContext();
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.5);

    // Romantic royal progression in D Major / Lydian shimmer (inspired by Raag Yaman warmth)
    const chords = [
      { pad: [146.83, 220.0, 293.66, 369.99], arp: [293.66, 369.99, 440.0, 587.33, 659.25, 587.33, 440.0, 369.99] }, // Dmaj9
      { pad: [123.47, 185.0, 246.94, 369.99], arp: [246.94, 369.99, 440.0, 493.88, 587.33, 493.88, 440.0, 369.99] }, // Bm7
      { pad: [196.0, 246.94, 293.66, 369.99], arp: [293.66, 392.0, 493.88, 587.33, 739.99, 587.33, 493.88, 392.0] }, // Gmaj7
      { pad: [110.0, 164.81, 220.0, 329.63], arp: [220.0, 329.63, 440.0, 554.37, 659.25, 554.37, 440.0, 329.63] },  // A6/9
    ];

    const melodyNotes = [
      739.99, 0, 659.25, 587.33, 659.25, 0, 880.0, 739.99,
      587.33, 0, 659.25, 739.99, 587.33, 0, 493.88, 0,
      587.33, 0, 739.99, 880.0, 987.77, 0, 880.0, 739.99,
      659.25, 0, 554.37, 587.33, 659.25, 0, 587.33, 0,
    ];

    const scheduleStep = () => {
      if (!this.isPlaying || !this.ctx) return;
      const t = this.ctx.currentTime + 0.06;
      const barIdx = Math.floor(this.stepIndex / 8) % chords.length;
      const beatInBar = this.stepIndex % 8;
      const chord = chords[barIdx];

      // Pad chord on beat 0 of every bar
      if (beatInBar === 0) {
        this.playPadChord(chord.pad, t, 4.6, 0.032);
      }

      // Soft harp arpeggio every step
      const arpFreq = chord.arp[beatInBar];
      this.playBellNote(arpFreq, t, 1.85, 0.09);

      // Expressive celesta/piano melody line
      const melFreq = melodyNotes[this.stepIndex % melodyNotes.length];
      if (melFreq > 0) {
        this.playBellNote(melFreq, t + 0.04, 2.5, 0.11);
      }

      this.stepIndex += 1;
    };

    scheduleStep();
    this.loopTimer = window.setInterval(scheduleStep, 560);
  }

  playUnlockChime() {
    this.ensureAudioContext();
    const now = this.ctx.currentTime;
    // Magical ascending royal harp glissando
    const notes = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0, 1174.66];
    notes.forEach((f, idx) => {
      this.playBellNote(f, now + idx * 0.075, 2.2, 0.14);
    });
  }

  async play() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.mode === 'custom' && this.audioEl) {
      try {
        this.audioEl.volume = this.volume;
        await this.audioEl.play();
      } catch {
        this.mode = 'synth';
        this.startSynthLoop();
      }
    } else {
      this.startSynthLoop();
    }
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.mode === 'custom' && this.audioEl) {
      this.audioEl.pause();
    }
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    this.play();
    return true;
  }

  setVolume(val) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.mode === 'custom' && this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.ctx && this.masterGain && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
    }
  }
}

export const musicEngine = new WeddingMusicEngine();
