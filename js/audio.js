// Procedural Web Audio API Multi-Era Soundtrack & SFX Engine for BULL RUN: Wall Street
// 6 Distinct Themes: 1920s Jazz Swing, 80s Synthwave, 2000s Dot-Com Techno, 2010s Hyper-Electro, 2020s Quantum Synth, & Signature Funk Arcade!

const ERA_TRACKS = {
  // CHAPTER 1 (1929–1969): Swinging 1920s–30s Wall Street Jazz / Ragtime in Bb Major!
  jazz_20s: {
    stepMs: 146,
    swing: 0.24, // Authentic jazz swing bounce!
    leadType: 'triangle',
    leadFilter: 2200,
    bassType: 'triangle',
    bassFilter: 520,
    chordType: 'sine',
    drumStyle: 'jazz',
    lead: [
      70, 0, 74, 77,  81, 0, 79, 77,  74, 0, 70, 72,  74, 0, 0,  0,
      72, 0, 75, 79,  82, 0, 81, 79,  77, 0, 74, 72,  70, 0, 74, 0,
      77, 0, 81, 82,  86, 0, 84, 82,  81, 0, 79, 77,  74, 0, 72, 74,
      75, 0, 79, 77,  74, 0, 72, 70,  70, 0, 0,  0,   77, 0, 74, 0,
    ],
    bass: [
      46, 0, 50, 0,   53, 0, 55, 0,   52, 0, 50, 0,   48, 0, 45, 0,
      48, 0, 51, 0,   55, 0, 53, 0,   53, 0, 50, 0,   46, 0, 48, 0,
      51, 0, 55, 0,   58, 0, 55, 0,   53, 0, 50, 0,   46, 0, 45, 0,
      48, 0, 51, 0,   53, 0, 48, 0,   46, 0, 53, 0,   46, 0, 0,  0,
    ],
    chords: [
      [58, 62, 65, 69], [55, 58, 62, 65], [60, 63, 67, 70], [53, 57, 60, 63],
      [63, 67, 70, 74], [58, 62, 65, 69], [60, 63, 67, 70], [58, 62, 65, 69],
    ],
  },

  // CHAPTER 2 (1973–1994): 1980s Wall Street Synthwave / Analog Funk in D Minor / F!
  synth_80s: {
    stepMs: 122,
    swing: 0,
    leadType: 'sawtooth',
    leadFilter: 2400,
    bassType: 'sawtooth',
    bassFilter: 680,
    chordType: 'triangle',
    drumStyle: 'synth80s',
    lead: [
      74, 0, 77, 0,   81, 0, 79, 77,  76, 0, 72, 0,   74, 0, 0,  0,
      81, 0, 84, 0,   86, 0, 84, 81,  79, 0, 77, 76,  74, 0, 72, 0,
      70, 0, 74, 0,   77, 0, 79, 81,  79, 0, 76, 0,   72, 0, 76, 79,
      81, 0, 84, 86,  84, 0, 81, 79,  74, 0, 0,  0,   72, 0, 74, 0,
    ],
    bass: [
      38, 38, 50, 38, 38, 50, 38, 41, 36, 36, 48, 36, 36, 48, 36, 40,
      38, 38, 50, 38, 38, 50, 41, 45, 43, 43, 55, 43, 36, 36, 48, 40,
      46, 46, 58, 46, 46, 58, 46, 45, 48, 48, 60, 48, 43, 43, 55, 40,
      41, 41, 53, 41, 43, 43, 55, 45, 38, 38, 50, 38, 38, 0,  36, 0,
    ],
    chords: [
      [62, 65, 69, 72], [60, 64, 67, 70], [62, 65, 69, 72], [67, 70, 74, 77],
      [70, 74, 77, 81], [60, 64, 67, 72], [65, 69, 72, 76], [62, 65, 69, 74],
    ],
  },

  // CHAPTER 3 (1995–2008): Dot-Com Cyber Techno / Trance Arpeggios in A Minor / C!
  techno_00s: {
    stepMs: 112,
    swing: 0,
    leadType: 'sawtooth',
    leadFilter: 3400,
    bassType: 'sawtooth',
    bassFilter: 820,
    chordType: 'sine',
    drumStyle: 'techno',
    lead: [
      81, 76, 81, 84, 88, 84, 81, 76, 79, 74, 79, 83, 86, 83, 79, 74,
      77, 72, 77, 81, 84, 81, 77, 72, 76, 71, 76, 79, 83, 79, 76, 79,
      81, 0,  84, 88, 91, 0,  88, 84, 86, 0,  83, 79, 83, 0,  86, 0,
      84, 0,  81, 77, 81, 0,  84, 88, 81, 0,  76, 0,  81, 0,  0,  0,
    ],
    bass: [
      45, 0, 57, 45,  45, 0, 57, 45,  43, 0, 55, 43,  43, 0, 55, 43,
      41, 0, 53, 41,  41, 0, 53, 41,  40, 0, 52, 40,  43, 0, 55, 43,
      45, 0, 57, 45,  48, 0, 60, 48,  43, 0, 55, 43,  43, 0, 55, 47,
      41, 0, 53, 41,  43, 0, 55, 43,  45, 0, 57, 45,  45, 0, 43, 0,
    ],
    chords: [
      [69, 72, 76], [67, 71, 74], [65, 69, 72], [64, 68, 71],
      [69, 72, 76], [67, 71, 74], [65, 69, 72], [69, 72, 76],
    ],
  },

  // CHAPTER 4 (2010–2021): Hyper-Arcade Electro / Viral Meme Bounce in G Minor!
  electro_10s: {
    stepMs: 114,
    swing: 0.05,
    leadType: 'square',
    leadFilter: 2600,
    bassType: 'sine',
    bassFilter: 500,
    chordType: 'triangle',
    drumStyle: 'trap',
    lead: [
      79, 0, 82, 86,  0, 84, 82, 79,  82, 0, 79, 77,  74, 0, 0,  0,
      79, 0, 82, 86,  89, 0, 86, 82,  84, 0, 82, 79,  79, 0, 77, 0,
      87, 0, 86, 82,  84, 0, 82, 79,  77, 0, 79, 82,  86, 0, 0,  0,
      89, 0, 87, 86,  84, 0, 82, 79,  82, 0, 79, 0,   79, 0, 0,  0,
    ],
    bass: [
      43, 0, 0,  43,  55, 0, 43, 0,   39, 0, 0,  39,  51, 0, 41, 0,
      43, 0, 0,  43,  55, 0, 46, 0,   41, 0, 0,  41,  43, 0, 55, 0,
      39, 0, 51, 0,   41, 0, 53, 0,   46, 0, 58, 0,   43, 0, 55, 0,
      39, 0, 41, 0,   43, 0, 55, 46,  43, 0, 0,  0,   41, 0, 0,  0,
    ],
    chords: [
      [67, 70, 74], [63, 67, 70], [67, 70, 74], [65, 69, 72],
      [63, 67, 70], [65, 69, 72], [70, 74, 77], [67, 70, 74],
    ],
  },

  // CHAPTER 5 (2022–2026): Futuristic Quantum AI Cyberpunk in E Minor / G!
  quantum_20s: {
    stepMs: 106,
    swing: 0,
    leadType: 'sawtooth',
    leadFilter: 3800,
    bassType: 'sawtooth',
    bassFilter: 920,
    chordType: 'triangle',
    drumStyle: 'techno',
    lead: [
      76, 79, 83, 88, 86, 83, 79, 76, 74, 78, 81, 86, 83, 81, 78, 74,
      72, 76, 79, 84, 83, 79, 76, 72, 71, 74, 78, 83, 86, 83, 78, 74,
      88, 0,  86, 83, 88, 0,  91, 88, 86, 0,  83, 81, 83, 0,  86, 0,
      84, 0,  83, 79, 86, 0,  83, 79, 76, 0,  83, 0,  88, 0,  0,  0,
    ],
    bass: [
      40, 40, 52, 40, 40, 52, 40, 43, 38, 38, 50, 38, 38, 50, 38, 42,
      36, 36, 48, 36, 36, 48, 36, 38, 35, 35, 47, 35, 38, 38, 50, 42,
      40, 40, 52, 40, 43, 43, 55, 43, 38, 38, 50, 38, 42, 42, 54, 42,
      36, 36, 48, 36, 38, 38, 50, 38, 40, 40, 52, 40, 40, 0,  38, 0,
    ],
    chords: [
      [64, 67, 71, 76], [62, 66, 69, 74], [60, 64, 67, 72], [59, 62, 66, 71],
      [64, 67, 71, 76], [62, 66, 69, 74], [60, 64, 67, 72], [64, 67, 71, 76],
    ],
  },

  // ENDLESS & GHOST MODE: Signature Upbeat F-Major Modern Funk-Arcade Groove!
  endless: {
    stepMs: 124,
    swing: 0,
    leadType: 'triangle',
    leadFilter: 3200,
    bassType: 'triangle',
    bassFilter: 720,
    chordType: 'sine',
    drumStyle: 'funk',
    lead: [
      77, 0,  81, 0,   84, 0,  81, 79,   77, 0,  74, 0,   72, 0,  0,  0,
      74, 0,  77, 79,  81, 0,  79, 77,   79, 0,  76, 0,   72, 0,  74, 76,
      77, 0,  81, 0,   84, 86, 84, 81,   77, 0,  74, 77,  81, 0,  0,  0,
      79, 0,  77, 74,  76, 0,  79, 81,   77, 0,  0,  0,   0,  0,  72, 74,
      82, 0,  82, 81,  79, 0,  77, 0,    81, 0,  81, 79,  77, 0,  74, 0,
      79, 0,  79, 77,  74, 0,  77, 79,   81, 0,  84, 0,   86, 0,  84, 0,
      82, 0,  84, 86,  89, 0,  86, 84,   81, 0,  84, 81,  77, 0,  74, 77,
      79, 0,  81, 79,  76, 0,  79, 84,   81, 0,  77, 0,   77, 0,  0,  0,
    ],
    bass: [
      41, 0, 53, 41,  0, 45, 48, 0,   38, 0, 50, 38,  0, 41, 45, 0,
      43, 0, 55, 43,  0, 46, 50, 0,   36, 0, 48, 36,  0, 40, 43, 45,
      41, 0, 53, 41,  0, 45, 48, 0,   38, 0, 50, 38,  0, 41, 45, 0,
      43, 0, 55, 43,  36, 0, 48, 43,  41, 0, 48, 53,  41, 0, 45, 48,
      46, 0, 58, 46,  0, 50, 53, 0,   45, 0, 57, 45,  0, 48, 52, 0,
      43, 0, 55, 43,  0, 46, 50, 0,   36, 0, 48, 36,  40, 0, 43, 45,
      46, 0, 58, 46,  0, 50, 53, 0,   41, 0, 53, 41,  0, 45, 48, 0,
      43, 0, 55, 43,  36, 0, 48, 43,  41, 0, 53, 0,   41, 0, 0,  0,
    ],
    chords: [
      [65, 69, 72, 76], [62, 65, 69, 72], [67, 70, 74, 77], [60, 64, 67, 70, 74],
      [65, 69, 72, 76], [62, 65, 69, 72], [67, 70, 74, 77], [60, 64, 67, 70],
      [70, 74, 77, 81], [69, 72, 76, 79], [67, 70, 74, 77], [60, 64, 67, 70, 74],
      [70, 74, 77, 81], [65, 69, 72, 76], [67, 70, 74, 77], [65, 69, 72, 77],
    ],
  },
};

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('candle_run_muted') === '1';
    this.musicTimer = null;
    this.step = 0;
    this.phase = 'bull';
    this.eraStyle = 'endless';
    this.playingMusic = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('candle_run_muted', this.muted ? '1' : '0');
    if (this.muted) {
      this.stopMusic();
    } else if (this.playingMusic) {
      this.startMusic(this.phase, this.eraStyle);
    }
    return this.muted;
  }

  setPhase(phaseId) {
    this.phase = phaseId;
  }

  startMusic(phaseId = 'bull', eraStyle = 'endless') {
    this.phase = phaseId;
    this.eraStyle = ERA_TRACKS[eraStyle] ? eraStyle : 'endless';
    this.playingMusic = true;
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    if (this.musicTimer) clearTimeout(this.musicTimer);
    this.step = 0;

    const scheduleNext = () => {
      if (!this.playingMusic) return;
      const track = ERA_TRACKS[this.eraStyle] || ERA_TRACKS.endless;
      const curStep = this.step++;
      if (!this.muted && this.ctx && this.ctx.state === 'running') {
        this._playMusicStep(curStep, track);
      }
      const isFast = this.phase === 'crash' || this.phase === 'bear';
      let ms = isFast ? track.stepMs * 0.92 : track.stepMs;
      if (track.swing > 0) {
        ms *= curStep % 2 === 0 ? 1 + track.swing : 1 - track.swing;
      }
      this.musicTimer = setTimeout(scheduleNext, ms);
    };

    scheduleNext();
  }

  stopMusic() {
    this.playingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  _playMusicStep(step, track) {
    const now = this.ctx.currentTime;
    const len = track.lead.length;
    const idx = step % len;
    const leadMidi = track.lead[idx];
    const bassMidi = track.bass[idx];
    const barIdx = Math.floor(idx / 8) % track.chords.length;
    const beatInBar = idx % 8;

    // 1. Era-Specific Chord Comping
    const chordBeat = track.drumStyle === 'jazz' ? (beatInBar === 0 || beatInBar === 2 || beatInBar === 5) : (beatInBar === 0 || beatInBar === 3 || beatInBar === 6);
    if (chordBeat) {
      const chord = track.chords[barIdx];
      const dur = beatInBar === 0 ? 0.30 : 0.15;
      const gVal = beatInBar === 0 ? 0.017 : 0.011;
      for (const n of chord) {
        this._tone({
          type: track.chordType,
          freq: this._midiToFreq(n),
          duration: dur,
          gain: gVal,
          filterFreq: track.drumStyle === 'jazz' ? 1600 : 2800,
          now,
        });
      }
    }

    // 2. Era Lead Voice
    if (leadMidi > 0) {
      const nextIsRest = track.lead[(idx + 1) % len] === 0;
      const dur = nextIsRest ? 0.24 : 0.12;
      this._tone({
        type: track.leadType,
        freq: this._midiToFreq(leadMidi),
        duration: dur,
        gain: track.leadType === 'triangle' ? 0.056 : 0.036,
        filterFreq: track.leadFilter,
        now,
      });
      if (track.drumStyle === 'jazz') {
        // Warm brass overtone
        this._tone({
          type: 'sine',
          freq: this._midiToFreq(leadMidi + 12),
          duration: dur * 0.65,
          gain: 0.015,
          now,
        });
      }
    }

    // 3. Era Bassline
    if (bassMidi > 0) {
      this._tone({
        type: track.bassType,
        freq: this._midiToFreq(bassMidi),
        duration: track.drumStyle === 'jazz' ? 0.22 : 0.12,
        gain: track.bassType === 'sawtooth' ? 0.055 : 0.095,
        filterFreq: track.bassFilter,
        now,
      });
      this._tone({
        type: 'sine',
        freq: this._midiToFreq(bassMidi - 12),
        duration: 0.12,
        gain: 0.05,
        now,
      });
    }

    // 4. Era Drum Groove
    if (track.drumStyle === 'jazz') {
      // Brushed swing ride cymbal + soft feather kick
      if (idx % 4 === 0) {
        this._tone({ type: 'sine', freq: 112, endFreq: 46, duration: 0.09, gain: 0.075, now });
      }
      if (idx % 2 === 0 || idx % 4 === 3) {
        this._noise(0.035, 0.015, 5800, now);
      }
      if (idx % 8 === 4) {
        this._noise(0.055, 0.022, 2600, now);
      }
    } else if (track.drumStyle === 'techno') {
      // 4-on-the-floor punchy club kick + crisp offbeat hi-hat
      if (idx % 2 === 0) {
        this._tone({ type: 'sine', freq: 152, endFreq: 40, duration: 0.085, gain: 0.11, now });
      }
      if (idx % 2 === 1) {
        this._noise(0.03, 0.018, 7200, now);
      }
      if (idx % 8 === 4) {
        this._noise(0.065, 0.036, 2200, now);
      }
    } else if (track.drumStyle === 'trap') {
      // Modern 808 bounce + rapid hat rolls
      if (idx % 8 === 0 || idx % 8 === 3) {
        this._tone({ type: 'sine', freq: 125, endFreq: 36, duration: 0.12, gain: 0.12, now });
      }
      if (idx % 8 === 4) {
        this._noise(0.055, 0.04, 2400, now);
      }
      if (idx % 2 === 1 || idx % 8 === 6 || idx % 8 === 7) {
        this._noise(0.016, 0.014, 7800, now);
      }
    } else {
      // Funk / 80s Synthwave punchy kick + gated snare
      if (idx % 4 === 0) {
        this._tone({ type: 'sine', freq: 140, endFreq: 42, duration: 0.09, gain: 0.11, now });
      } else if (idx % 8 === 4) {
        this._noise(track.drumStyle === 'synth80s' ? 0.095 : 0.06, 0.038, 1700, now);
        this._tone({ type: 'triangle', freq: 205, endFreq: 115, duration: 0.05, gain: 0.04, now });
      } else if (idx % 2 === 1) {
        this._noise(0.02, 0.012, 6500, now);
      }
    }
  }

  _midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  _tone({ type = 'sine', freq = 440, endFreq = null, duration = 0.12, gain = 0.1, filterFreq = null, now = null }) {
    if (this.muted || !this.ctx) return;
    const t = now || this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + duration);
    }
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + duration);

    if (filterFreq) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, t);
      osc.connect(filter);
      filter.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  }

  _noise(duration = 0.08, gainVal = 0.05, hpFreq = 1200, now = null) {
    if (this.muted || !this.ctx) return;
    const t = now || this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(hpFreq, t);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(t);
  }

  jump() {
    this.init();
    this._tone({ type: 'triangle', freq: 260, endFreq: 540, duration: 0.13, gain: 0.12 });
  }

  doubleJump() {
    this.init();
    this._tone({ type: 'sine', freq: 420, endFreq: 860, duration: 0.14, gain: 0.11 });
    this._tone({ type: 'triangle', freq: 620, endFreq: 1080, duration: 0.11, gain: 0.06 });
  }

  slide() {
    this.init();
    this._noise(0.11, 0.06, 1800);
    this._tone({ type: 'sine', freq: 240, endFreq: 110, duration: 0.11, gain: 0.07 });
  }

  dash() {
    this.init();
    this._noise(0.16, 0.08, 900);
    this._tone({ type: 'sawtooth', freq: 280, endFreq: 920, duration: 0.16, gain: 0.08, filterFreq: 2400 });
  }

  coin(combo = 1) {
    this.init();
    const base = 760 + Math.min(combo, 12) * 48;
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: base, duration: 0.08, gain: 0.09, now });
    this._tone({ type: 'sine', freq: base * 1.25, duration: 0.1, gain: 0.07, now: now + 0.045 });
  }

  alphaGem() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [880, 1108, 1318, 1760].forEach((f, idx) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.14, gain: 0.08, now: now + idx * 0.04 });
    });
  }

  powerup() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [523, 659, 784, 1046].forEach((f, idx) => {
      this._tone({ type: 'square', freq: f, duration: 0.12, gain: 0.055, filterFreq: 2600, now: now + idx * 0.055 });
    });
  }

  smash() {
    this.init();
    this._noise(0.22, 0.14, 300);
    this._tone({ type: 'sawtooth', freq: 190, endFreq: 48, duration: 0.22, gain: 0.14, filterFreq: 700 });
  }

  shieldSave() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: 340, endFreq: 980, duration: 0.24, gain: 0.12, now });
    this._tone({ type: 'triangle', freq: 680, endFreq: 1360, duration: 0.2, gain: 0.08, now: now + 0.05 });
  }

  phaseChange(isDanger) {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    const notes = isDanger ? [440, 392, 330] : [440, 554, 659];
    notes.forEach((f, i) => {
      this._tone({ type: isDanger ? 'sawtooth' : 'triangle', freq: f, duration: 0.14, gain: 0.07, filterFreq: 1800, now: now + i * 0.08 });
    });
  }

  gameOver() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [392, 349, 311, 220].forEach((f, i) => {
      this._tone({ type: 'sawtooth', freq: f, endFreq: f * 0.85, duration: 0.19, gain: 0.09, filterFreq: 900, now: now + i * 0.11 });
    });
  }

  hurt() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._noise(0.14, 0.11, 400, now);
    this._tone({ type: 'sawtooth', freq: 240, endFreq: 95, duration: 0.18, gain: 0.11, filterFreq: 800, now });
  }

  feverStart() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.18, gain: 0.085, now: now + i * 0.05 });
    });
  }

  closeCall() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: 987.77, endFreq: 1318.5, duration: 0.11, gain: 0.075, now });
  }

  victoryFanfare() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const lead = [
      { f: 523.25, t: 0.00, d: 0.11 },
      { f: 698.46, t: 0.11, d: 0.11 },
      { f: 880.00, t: 0.22, d: 0.16 },
      { f: 1046.5, t: 0.40, d: 0.22 },
      { f: 932.33, t: 0.64, d: 0.12 },
      { f: 1046.5, t: 0.78, d: 0.14 },
      { f: 1396.9, t: 0.96, d: 0.72 },
    ];
    const chord = [
      { f: 349.23, t: 0.00, d: 0.90 },
      { f: 440.00, t: 0.00, d: 0.90 },
      { f: 523.25, t: 0.96, d: 0.75 },
      { f: 698.46, t: 0.96, d: 0.75 },
    ];
    lead.forEach((n) => {
      this._tone({ type: 'triangle', freq: n.f, duration: n.d, gain: 0.08, now: now + n.t });
      this._tone({ type: 'sawtooth', freq: n.f, duration: n.d * 0.8, gain: 0.024, filterFreq: 2400, now: now + n.t });
    });
    chord.forEach((n) => {
      this._tone({ type: 'sine', freq: n.f, duration: n.d, gain: 0.055, now: now + n.t });
    });
    [1396.9, 1760.0, 2093.0].forEach((f, idx) => {
      this._tone({ type: 'sine', freq: f, duration: 0.85, gain: 0.048, now: now + 1.05 + idx * 0.08 });
    });
  }
}
