// Procedural Web Audio API Instrumental Multi-Era Soundtrack & SFX Engine for BULL RUN: Wall Street Adventure
// Rich non-8-bit layered instrument synthesis:
// - Ch.1 (1929–1969): Upright Bass, Stride Piano, Muted Jazz Trumpet & Brushed Ride
// - Ch.2 (1973–1994): Analog Chorus Pads, DX7 Electric Piano, Slap Funk Bass & Gated Snare
// - Ch.3 (1995–2008): Lush String Swells, Plucked Guitar-Synth Arp & Progressive House Groove
// - Ch.4 (2010–2021): Warm Marimba/Kalimba Lead, Silky Future-Bass Chords & Smooth 808
// - Ch.5 (2022–2026): Cinematic Brass & Cello Swells, Crystalline Grand Piano & Epic Pulse
// - Endless / Ghost: Signature Wall Street Jazz-Funk Fusion (Rhodes + Horns + Funk Bass)

const ERA_TRACKS = {
  // CHAPTER 1 (1929–1969): Swinging 1920s–30s Wall Street Jazz / Ragtime in Bb Major
  jazz_20s: {
    stepMs: 146,
    swing: 0.24,
    instrument: 'jazz_trumpet',
    chordStyle: 'stride_piano',
    bassStyle: 'upright',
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

  // CHAPTER 2 (1973–1994): 1980s Wall Street Analog Synth-Funk & DX7 E-Piano in D Minor / F
  synth_80s: {
    stepMs: 124,
    swing: 0,
    instrument: 'dx7_epiano',
    chordStyle: 'analog_pad',
    bassStyle: 'slap_funk',
    drumStyle: 'synth80s',
    lead: [
      74, 0, 77, 0,   81, 0, 79, 77,  76, 0, 72, 0,   74, 0, 0,  0,
      81, 0, 84, 0,   86, 0, 84, 81,  79, 0, 77, 76,  74, 0, 72, 0,
      70, 0, 74, 0,   77, 0, 79, 81,  79, 0, 76, 0,   72, 0, 76, 79,
      81, 0, 84, 86,  84, 0, 81, 79,  74, 0, 0,  0,   72, 0, 74, 0,
    ],
    bass: [
      38, 0, 50, 38,  0, 50, 38, 41,  36, 0, 48, 36,  0, 48, 36, 40,
      38, 0, 50, 38,  0, 50, 41, 45,  43, 0, 55, 43,  36, 0, 48, 40,
      46, 0, 58, 46,  0, 58, 46, 45,  48, 0, 60, 48,  43, 0, 55, 40,
      41, 0, 53, 41,  43, 0, 55, 45,  38, 0, 50, 38,  38, 0, 36, 0,
    ],
    chords: [
      [62, 65, 69, 72], [60, 64, 67, 70], [62, 65, 69, 72], [67, 70, 74, 77],
      [70, 74, 77, 81], [60, 64, 67, 72], [65, 69, 72, 76], [62, 65, 69, 74],
    ],
  },

  // CHAPTER 3 (1995–2008): Millennial Plucked Guitar-Synth & Lush Progressive Strings in A Minor / C
  techno_00s: {
    stepMs: 114,
    swing: 0,
    instrument: 'plucked_guitar',
    chordStyle: 'lush_strings',
    bassStyle: 'warm_house',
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

  // CHAPTER 4 (2010–2021): Warm Marimba / Kalimba Future-Pop & Smooth 808 in G Minor
  electro_10s: {
    stepMs: 116,
    swing: 0.05,
    instrument: 'marimba',
    chordStyle: 'rhodes',
    bassStyle: 'smooth_808',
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

  // CHAPTER 5 (2022–2026): Cinematic Grand Piano, Orchestral Brass & Cello Pulse in E Minor / G
  quantum_20s: {
    stepMs: 110,
    swing: 0,
    instrument: 'grand_piano',
    chordStyle: 'cinematic_brass',
    bassStyle: 'cello_pulse',
    drumStyle: 'cinematic',
    lead: [
      76, 79, 83, 88, 86, 83, 79, 76, 74, 78, 81, 86, 83, 81, 78, 74,
      72, 76, 79, 84, 83, 79, 76, 72, 71, 74, 78, 83, 86, 83, 78, 74,
      88, 0,  86, 83, 88, 0,  91, 88, 86, 0,  83, 81, 83, 0,  86, 0,
      84, 0,  83, 79, 86, 0,  83, 79, 76, 0,  83, 0,  88, 0,  0,  0,
    ],
    bass: [
      40, 0, 52, 40,  0, 52, 40, 43,  38, 0, 50, 38,  0, 50, 38, 42,
      36, 0, 48, 36,  0, 48, 36, 38,  35, 0, 47, 35,  38, 0, 50, 42,
      40, 0, 52, 40,  43, 0, 55, 43,  38, 0, 50, 38,  42, 0, 54, 42,
      36, 0, 48, 36,  38, 0, 50, 38,  40, 0, 52, 40,  40, 0, 38, 0,
    ],
    chords: [
      [64, 67, 71, 76], [62, 66, 69, 74], [60, 64, 67, 72], [59, 62, 66, 71],
      [64, 67, 71, 76], [62, 66, 69, 74], [60, 64, 67, 72], [64, 67, 71, 76],
    ],
  },

  // MENU SELECTION SOUNDTRACK: Classy, Warm Wall Street Lounge (Rhodes + Upright Bass + Soft Brushed Groove!)
  menu_lounge: {
    stepMs: 175,
    swing: 0.14,
    instrument: 'dx7_epiano',
    chordStyle: 'rhodes',
    bassStyle: 'upright',
    drumStyle: 'lounge',
    lead: [
      72, 0, 0,  76,  79, 0, 76, 0,   74, 0, 0,  77,  81, 0, 79, 0,
      76, 0, 79, 0,   84, 0, 81, 79,  76, 0, 74, 0,   72, 0, 0,  0,
      69, 0, 0,  72,  76, 0, 74, 0,   71, 0, 0,  74,  79, 0, 76, 0,
      74, 0, 76, 79,  81, 0, 79, 76,  72, 0, 0,  0,   0,  0, 76, 0,
    ],
    bass: [
      48, 0, 0,  0,   55, 0, 52, 0,   50, 0, 0,  0,   57, 0, 53, 0,
      48, 0, 0,  0,   52, 0, 55, 0,   43, 0, 0,  0,   48, 0, 50, 0,
      45, 0, 0,  0,   52, 0, 48, 0,   43, 0, 0,  0,   50, 0, 47, 0,
      50, 0, 0,  53,  43, 0, 47, 0,   48, 0, 0,  0,   55, 0, 0,  0,
    ],
    chords: [
      [60, 64, 67, 71], [62, 65, 69, 72], [60, 64, 67, 71], [55, 59, 62, 65],
      [57, 60, 64, 67], [55, 59, 62, 67], [62, 65, 69, 72], [60, 64, 67, 71],
    ],
  },

  // ENDLESS & GHOST MODE: Signature Upbeat F-Major Wall Street Jazz-Funk Fusion (Rhodes + Warm Brass)!
  endless: {
    stepMs: 124,
    swing: 0.04,
    instrument: 'warm_brass',
    chordStyle: 'rhodes',
    bassStyle: 'slap_funk',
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
    this.master = null;
    this.muted = localStorage.getItem('candle_run_muted') === '1';
    this.musicTimer = null;
    this.step = 0;
    this.phase = 'bull';
    this.eraStyle = 'endless';
    this.feverActive = false;
    this.playingMusic = false;
    this._iosUnlocked = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        // Warm soft-limiter master bus prevents clipping & sounds polished on mobile speakers!
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 16;
        comp.ratio.value = 4;
        comp.attack.value = 0.004;
        comp.release.value = 0.14;
        const outGain = this.ctx.createGain();
        outGain.gain.value = 0.92;
        comp.connect(outGain);
        outGain.connect(this.ctx.destination);
        this.master = comp;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Unlocks iOS Safari Web Audio on the very first touch gesture!
  unlock() {
    this.init();
    if (!this.ctx || this._iosUnlocked) return;
    try {
      const buf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.ctx.destination);
      src.start(0);
      this._iosUnlocked = true;
    } catch (_) {}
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

  setFever(active) {
    this.feverActive = Boolean(active);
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
      let ms = isFast ? track.stepMs * 0.93 : track.stepMs;
      if (this.feverActive) ms *= 0.94; // Subtle dynamic excitement lift during Fever / high combo!
      if (track.swing > 0) {
        ms *= curStep % 2 === 0 ? 1 + track.swing : 1 - track.swing;
      }
      this.musicTimer = setTimeout(scheduleNext, ms);
    };

    scheduleNext();
  }

  stopMusic() {
    this.playingMusic = false;
    this.feverActive = false;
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

    // 1. Era-Specific Warm Instrumental Chords
    const chordBeat =
      track.chordStyle === 'stride_piano'
        ? beatInBar === 0 || beatInBar === 2 || beatInBar === 5
        : track.chordStyle === 'lush_strings' || track.chordStyle === 'cinematic_brass'
        ? beatInBar === 0 || beatInBar === 4
        : beatInBar === 0 || beatInBar === 3 || beatInBar === 6;

    if (chordBeat) {
      const chord = track.chords[barIdx];
      this._playChord(track.chordStyle, chord, beatInBar === 0, now);
    }

    // 2. Era-Specific Instrumental Lead Voice
    if (leadMidi > 0) {
      const nextIsRest = track.lead[(idx + 1) % len] === 0;
      const dur = nextIsRest ? 0.30 : 0.16;
      this._playLeadInstrument(track.instrument, this._midiToFreq(leadMidi), dur, now);

      // Dynamic Fever / High-Combo Shimmering Octave Counter-Melody!
      if (this.feverActive && idx % 2 === 0) {
        this._tone({
          type: 'sine',
          freq: this._midiToFreq(leadMidi + 12),
          duration: dur * 0.85,
          gain: 0.022,
          attack: 0.008,
          now: now + 0.015,
        });
      }
    }

    // 3. Era-Specific Acoustic / Electric Bass Voice
    if (bassMidi > 0) {
      this._playBassInstrument(track.bassStyle, this._midiToFreq(bassMidi), now);
    }

    // 4. Era-Specific Percussion Groove (+ Fever Shaker Energy!)
    this._playDrums(track.drumStyle, idx, now);
    if (this.feverActive && idx % 2 === 1) {
      this._noise(0.022, 0.016, 6800, now);
    }
  }

  _playLeadInstrument(inst, freq, dur, now) {
    if (inst === 'jazz_trumpet') {
      // Muted Jazz Trumpet: warm brassy fundamental + nasal muted filter swell + gentle vibrato
      this._tone({ type: 'sawtooth', freq, duration: dur, gain: 0.028, attack: 0.018, filterFreq: 1350, filterEnd: 2100, q: 2.2, now });
      this._tone({ type: 'triangle', freq: freq * 1.002, duration: dur, gain: 0.042, attack: 0.015, filterFreq: 1900, now });
    } else if (inst === 'dx7_epiano') {
      // 1980s DX7 Electric Piano: crystalline bell-like tine attack + silky sine sustain
      this._tone({ type: 'sine', freq, duration: dur * 1.25, gain: 0.058, attack: 0.004, now });
      this._tone({ type: 'triangle', freq: freq * 2, duration: 0.075, gain: 0.028, attack: 0.002, now });
      this._tone({ type: 'sine', freq: freq * 3, duration: 0.045, gain: 0.012, attack: 0.002, now });
    } else if (inst === 'plucked_guitar') {
      // Millennial Plucked Acoustic/Electric Guitar Synth: crisp string transient + warm chorus tail
      this._tone({ type: 'triangle', freq, duration: dur * 1.1, gain: 0.052, attack: 0.003, filterFreq: 2600, filterEnd: 950, now });
      this._tone({ type: 'sawtooth', freq: freq * 1.0035, duration: dur * 0.7, gain: 0.018, attack: 0.003, filterFreq: 2200, filterEnd: 650, now });
    } else if (inst === 'marimba') {
      // Warm Wooden Marimba / Kalimba: woody fundamental + soft 4th-harmonic mallet strike
      this._tone({ type: 'sine', freq, duration: dur * 0.95, gain: 0.062, attack: 0.002, now });
      this._tone({ type: 'triangle', freq: freq * 4, duration: 0.032, gain: 0.016, attack: 0.001, now });
    } else if (inst === 'grand_piano') {
      // Crystalline Concert Grand Piano: bright hammer body + warm multi-harmonic decay
      this._tone({ type: 'triangle', freq, duration: dur * 1.35, gain: 0.054, attack: 0.003, filterFreq: 3200, filterEnd: 1100, now });
      this._tone({ type: 'sine', freq: freq * 2, duration: dur * 0.65, gain: 0.022, attack: 0.002, now });
      this._tone({ type: 'sine', freq: freq * 0.5, duration: dur * 0.9, gain: 0.018, attack: 0.004, now });
    } else {
      // Warm Wall Street Funk Brass / Rhodes Lead (Endless & Ghost)
      this._tone({ type: 'triangle', freq, duration: dur * 1.1, gain: 0.052, attack: 0.012, filterFreq: 2400, now });
      this._tone({ type: 'sawtooth', freq: freq * 0.998, duration: dur * 0.9, gain: 0.022, attack: 0.016, filterFreq: 1650, filterEnd: 2400, now });
    }
  }

  _playChord(style, chord, isDownbeat, now) {
    if (style === 'stride_piano') {
      const dur = isDownbeat ? 0.26 : 0.14;
      const g = isDownbeat ? 0.017 : 0.011;
      for (const n of chord) {
        this._tone({ type: 'triangle', freq: this._midiToFreq(n), duration: dur, gain: g, attack: 0.004, filterFreq: 1750, filterEnd: 700, now });
      }
    } else if (style === 'analog_pad') {
      const dur = isDownbeat ? 0.42 : 0.22;
      const g = isDownbeat ? 0.014 : 0.009;
      for (const n of chord) {
        const f = this._midiToFreq(n);
        this._tone({ type: 'sawtooth', freq: f, duration: dur, gain: g, attack: 0.028, filterFreq: 1200, filterEnd: 1700, now });
        this._tone({ type: 'sine', freq: f * 1.004, duration: dur, gain: g * 0.85, attack: 0.03, now });
      }
    } else if (style === 'lush_strings') {
      const dur = 0.54;
      for (const n of chord) {
        const f = this._midiToFreq(n);
        this._tone({ type: 'sawtooth', freq: f * 0.997, duration: dur, gain: 0.011, attack: 0.065, filterFreq: 1500, now });
        this._tone({ type: 'triangle', freq: f * 1.003, duration: dur, gain: 0.014, attack: 0.06, filterFreq: 1800, now });
      }
    } else if (style === 'cinematic_brass') {
      const dur = 0.50;
      for (const n of chord) {
        const f = this._midiToFreq(n);
        this._tone({ type: 'sawtooth', freq: f, duration: dur, gain: 0.013, attack: 0.045, filterFreq: 950, filterEnd: 1850, now });
        this._tone({ type: 'triangle', freq: f * 0.5, duration: dur, gain: 0.012, attack: 0.04, filterFreq: 900, now });
      }
    } else {
      // Silky Rhodes Electric Piano comping
      const dur = isDownbeat ? 0.34 : 0.18;
      const g = isDownbeat ? 0.018 : 0.012;
      for (const n of chord) {
        this._tone({ type: 'sine', freq: this._midiToFreq(n), duration: dur, gain: g, attack: 0.006, now });
      }
    }
  }

  _playBassInstrument(style, freq, now) {
    if (style === 'upright') {
      // Woody Acoustic Upright Bass pluck
      this._tone({ type: 'triangle', freq, duration: 0.25, gain: 0.095, attack: 0.005, filterFreq: 460, filterEnd: 190, now });
      this._tone({ type: 'sine', freq: freq * 0.5, duration: 0.22, gain: 0.055, attack: 0.006, now });
    } else if (style === 'slap_funk') {
      // Punchy 80s / Wall Street Slap Funk Bass
      this._tone({ type: 'sawtooth', freq, duration: 0.14, gain: 0.058, attack: 0.003, filterFreq: 1350, filterEnd: 320, q: 3.0, now });
      this._tone({ type: 'sine', freq: freq * 0.5, duration: 0.14, gain: 0.055, attack: 0.003, now });
    } else if (style === 'smooth_808') {
      // Deep Warm 808 Sub-Bass
      this._tone({ type: 'sine', freq: freq * 1.06, endFreq: freq, duration: 0.24, gain: 0.115, attack: 0.004, now });
      this._tone({ type: 'triangle', freq, duration: 0.16, gain: 0.032, filterFreq: 380, now });
    } else if (style === 'cello_pulse') {
      // Bowed Cello / Cinematic Sub Pulse
      this._tone({ type: 'sawtooth', freq, duration: 0.22, gain: 0.052, attack: 0.018, filterFreq: 680, now });
      this._tone({ type: 'sine', freq: freq * 0.5, duration: 0.22, gain: 0.058, attack: 0.015, now });
    } else {
      // Warm House Bass
      this._tone({ type: 'triangle', freq, duration: 0.15, gain: 0.088, attack: 0.003, filterFreq: 620, filterEnd: 260, now });
      this._tone({ type: 'sine', freq: freq * 0.5, duration: 0.15, gain: 0.052, now });
    }
  }

  _playDrums(style, idx, now) {
    if (style === 'lounge') {
      // Gentle warm Wall Street lobby beat (soft feather kick + silky brushed rim)
      if (idx % 8 === 0) {
        this._tone({ type: 'sine', freq: 98, endFreq: 48, duration: 0.09, gain: 0.052, now });
      }
      if (idx % 4 === 2) {
        this._noise(0.032, 0.011, 5200, now);
      }
      if (idx % 8 === 4) {
        this._noise(0.045, 0.014, 3200, now);
      }
    } else if (style === 'jazz') {
      if (idx % 4 === 0) {
        this._tone({ type: 'sine', freq: 108, endFreq: 48, duration: 0.09, gain: 0.072, now });
      }
      // Classic "spang-a-lang" brushed ride cymbal
      if (idx % 2 === 0 || idx % 4 === 3) {
        this._noise(0.042, 0.015, 5400, now);
      }
      if (idx % 8 === 4) {
        this._noise(0.06, 0.02, 2400, now);
      }
    } else if (style === 'techno') {
      if (idx % 2 === 0) {
        this._tone({ type: 'sine', freq: 148, endFreq: 42, duration: 0.085, gain: 0.105, now });
      }
      if (idx % 2 === 1) {
        this._noise(0.028, 0.016, 7000, now);
      }
      if (idx % 8 === 4) {
        this._noise(0.06, 0.032, 2200, now);
      }
    } else if (style === 'trap') {
      if (idx % 8 === 0 || idx % 8 === 3) {
        this._tone({ type: 'sine', freq: 122, endFreq: 38, duration: 0.12, gain: 0.115, now });
      }
      if (idx % 8 === 4) {
        this._noise(0.055, 0.036, 2200, now);
      }
      if (idx % 2 === 1 || idx % 8 === 6 || idx % 8 === 7) {
        this._noise(0.015, 0.013, 7600, now);
      }
    } else if (style === 'cinematic') {
      // Deep Taiko / Orchestral Tom + crisp pulse
      if (idx % 4 === 0) {
        this._tone({ type: 'sine', freq: 132, endFreq: 38, duration: 0.14, gain: 0.11, now });
      }
      if (idx % 8 === 4 || idx % 8 === 7) {
        this._tone({ type: 'triangle', freq: 185, endFreq: 78, duration: 0.09, gain: 0.055, now });
        this._noise(0.05, 0.026, 1800, now);
      }
      if (idx % 2 === 1) {
        this._noise(0.02, 0.012, 6200, now);
      }
    } else {
      // Funk / 80s Synthwave punchy kick + warm gated snare
      if (idx % 4 === 0) {
        this._tone({ type: 'sine', freq: 138, endFreq: 44, duration: 0.09, gain: 0.105, now });
      } else if (idx % 8 === 4) {
        this._noise(style === 'synth80s' ? 0.095 : 0.06, 0.034, 1650, now);
        this._tone({ type: 'triangle', freq: 200, endFreq: 112, duration: 0.05, gain: 0.038, now });
      } else if (idx % 2 === 1) {
        this._noise(0.02, 0.012, 6400, now);
      }
    }
  }

  _midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  _tone({
    type = 'sine',
    freq = 440,
    endFreq = null,
    duration = 0.12,
    gain = 0.1,
    attack = 0.004,
    filterFreq = null,
    filterEnd = null,
    q = 1.0,
    now = null,
  }) {
    if (this.muted || !this.ctx) return;
    try {
      const safeDur = Math.max(0.02, Number(duration) || 0.1);
      const t = Math.max(this.ctx.currentTime, now || this.ctx.currentTime);
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, Number(freq) || 440), t);
      if (endFreq !== null && Number.isFinite(endFreq)) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + safeDur);
      }

      const atk = Math.min(Math.max(0.001, attack), safeDur * 0.4);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(Math.max(0.001, gain), t + atk);
      g.gain.exponentialRampToValueAtTime(0.0008, t + safeDur);

      const dest = this.master || this.ctx.destination;
      if (filterFreq) {
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = q;
        filter.frequency.setValueAtTime(Math.max(80, filterFreq), t);
        if (filterEnd) {
          filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterEnd), t + safeDur);
        }
        osc.connect(filter);
        filter.connect(g);
      } else {
        osc.connect(g);
      }
      g.connect(dest);
      osc.start(t);
      osc.stop(t + safeDur + 0.015);
    } catch (_) {}
  }

  _noise(duration = 0.08, gainVal = 0.05, hpFreq = 1200, now = null) {
    if (this.muted || !this.ctx) return;
    try {
      const safeDur = Math.max(0.02, Number(duration) || 0.08);
      const t = Math.max(this.ctx.currentTime, now || this.ctx.currentTime);
      const bufferSize = Math.max(1, Math.floor(this.ctx.sampleRate * safeDur));
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(Math.max(60, hpFreq), t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(Math.max(0.001, gainVal), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + safeDur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.master || this.ctx.destination);
      src.start(t);
    } catch (_) {}
  }

  uiSelect() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    // Warm marimba/brass pop when picking an investor character!
    this._tone({ type: 'triangle', freq: 523.25, duration: 0.075, gain: 0.085, now });
    this._tone({ type: 'sine', freq: 783.99, duration: 0.095, gain: 0.065, now: now + 0.035 });
  }

  uiTab() {
    this.init();
    this._tone({ type: 'triangle', freq: 640, endFreq: 760, duration: 0.055, gain: 0.06 });
  }

  uiToggle(on = true) {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    const f1 = on ? 460 : 620;
    const f2 = on ? 720 : 420;
    this._tone({ type: 'triangle', freq: f1, duration: 0.06, gain: 0.065, now });
    this._tone({ type: 'sine', freq: f2, duration: 0.075, gain: 0.055, now: now + 0.04 });
  }

  uiOpen() {
    this.init();
    this._tone({ type: 'sine', freq: 380, endFreq: 680, duration: 0.085, gain: 0.065 });
  }

  uiClose() {
    this.init();
    this._tone({ type: 'sine', freq: 580, endFreq: 340, duration: 0.075, gain: 0.055 });
  }

  uiLocked() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'triangle', freq: 190, endFreq: 135, duration: 0.09, gain: 0.075, now });
    this._tone({ type: 'triangle', freq: 155, endFreq: 115, duration: 0.09, gain: 0.06, now: now + 0.06 });
  }

  countdownBeep(isGo = false) {
    this.init();
    if (isGo) {
      this._tone({ type: 'triangle', freq: 880, duration: 0.22, gain: 0.13 });
      this._tone({ type: 'sine', freq: 1318.5, duration: 0.24, gain: 0.09 });
    } else {
      this._tone({ type: 'triangle', freq: 440, duration: 0.12, gain: 0.11 });
    }
  }

  splitChime(ahead = true) {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    const notes = ahead ? [659.25, 880, 1174.66] : [440, 392];
    notes.forEach((f, i) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.13, gain: 0.08, now: now + i * 0.05 });
    });
  }

  dailyBonus() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this._tone({ type: 'sine', freq: f, duration: 0.18, gain: 0.09, now: now + i * 0.055 });
    });
  }

  jump() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'triangle', freq: 240, endFreq: 560, duration: 0.13, gain: 0.125, now });
    this._tone({ type: 'sine', freq: 480, endFreq: 840, duration: 0.08, gain: 0.045, now: now + 0.02 });
  }

  doubleJump() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: 440, endFreq: 920, duration: 0.14, gain: 0.115, now });
    this._tone({ type: 'triangle', freq: 660, endFreq: 1320, duration: 0.12, gain: 0.07, now: now + 0.025 });
  }

  slide() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._noise(0.11, 0.065, 1900, now);
    this._tone({ type: 'sine', freq: 250, endFreq: 105, duration: 0.11, gain: 0.075, now });
  }

  dash() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._noise(0.14, 0.085, 1100, now);
    this._tone({ type: 'sawtooth', freq: 260, endFreq: 1040, duration: 0.15, gain: 0.085, filterFreq: 2800, now });
    this._tone({ type: 'sine', freq: 140, endFreq: 68, duration: 0.09, gain: 0.08, now });
  }

  coin(combo = 1) {
    this.init();
    // Musical ascending C-major pentatonic scale -> collecting coin rows feels irresistibly juicy!
    const penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
    const base = penta[Math.min(penta.length - 1, Math.max(0, combo - 1))];
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: base, duration: 0.09, gain: 0.095, now });
    this._tone({ type: 'triangle', freq: base * 1.5, duration: 0.11, gain: 0.065, now: now + 0.036 });
    this._tone({ type: 'sine', freq: base * 2.0, duration: 0.08, gain: 0.03, now: now + 0.06 });
  }

  medallionPickup() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    // Golden jackpot harp + bright bell chord!
    [698.46, 880.0, 1046.5, 1318.51, 1396.91, 1760.0].forEach((f, idx) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.22, gain: 0.08, now: now + idx * 0.038 });
      this._tone({ type: 'sine', freq: f * 2, duration: 0.14, gain: 0.028, now: now + idx * 0.038 + 0.01 });
    });
  }

  bossExplode() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    // Massive cinematic sub-bass detonation + golden scatter!
    this._noise(0.45, 0.16, 220, now);
    this._tone({ type: 'sine', freq: 145, endFreq: 28, duration: 0.48, gain: 0.18, now });
    this._tone({ type: 'sawtooth', freq: 210, endFreq: 42, duration: 0.36, gain: 0.12, filterFreq: 680, now });
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
      this._tone({ type: 'sine', freq: f, duration: 0.22, gain: 0.055, now: now + 0.16 + i * 0.055 });
    });
  }

  alphaGem() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [880, 1108.73, 1318.51, 1760].forEach((f, idx) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.15, gain: 0.085, now: now + idx * 0.036 });
    });
  }

  powerup() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
      this._tone({ type: 'triangle', freq: f, duration: 0.15, gain: 0.08, filterFreq: 3000, now: now + idx * 0.045 });
    });
  }

  glassShatter() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    // Punchy tactile impact thump + 6-shard crystalline glass cascade!
    this._tone({ type: 'sine', freq: 165, endFreq: 52, duration: 0.11, gain: 0.13, now });
    this._noise(0.18, 0.12, 3400, now);
    [1980, 2640, 3250, 3920, 4560, 5280].forEach((f, i) => {
      this._tone({ type: 'triangle', freq: f, endFreq: f * 0.74, duration: 0.095, gain: 0.052, now: now + i * 0.015 });
    });
  }

  metalSmash() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._noise(0.19, 0.14, 520, now);
    this._tone({ type: 'sine', freq: 155, endFreq: 42, duration: 0.14, gain: 0.14, now });
    this._tone({ type: 'sawtooth', freq: 260, endFreq: 60, duration: 0.18, gain: 0.11, filterFreq: 1050, now });
    this._tone({ type: 'triangle', freq: 1040, endFreq: 520, duration: 0.12, gain: 0.065, now: now + 0.018 });
  }

  stompBounce() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: 170, endFreq: 740, duration: 0.15, gain: 0.14, now });
    this._tone({ type: 'triangle', freq: 523.25, endFreq: 1174.66, duration: 0.13, gain: 0.08, now: now + 0.025 });
    this._tone({ type: 'sine', freq: 1567.98, duration: 0.09, gain: 0.045, now: now + 0.065 });
  }

  bubblePop() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'sine', freq: 1040, endFreq: 220, duration: 0.09, gain: 0.11, now });
    this._noise(0.065, 0.075, 2900, now + 0.018);
  }

  squeezeLaunch() {
    this.init();
    const now = this.ctx ? this.ctx.currentTime : 0;
    this._tone({ type: 'triangle', freq: 230, endFreq: 1220, duration: 0.24, gain: 0.13, now });
    this._tone({ type: 'sine', freq: 520, endFreq: 1580, duration: 0.19, gain: 0.08, now: now + 0.035 });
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
      this._tone({ type: 'triangle', freq: n.f, duration: n.d, gain: 0.085, attack: 0.008, now: now + n.t });
      this._tone({ type: 'sawtooth', freq: n.f, duration: n.d * 0.85, gain: 0.024, attack: 0.012, filterFreq: 2200, now: now + n.t });
    });
    chord.forEach((n) => {
      this._tone({ type: 'sine', freq: n.f, duration: n.d, gain: 0.055, attack: 0.02, now: now + n.t });
    });
    [1396.9, 1760.0, 2093.0].forEach((f, idx) => {
      this._tone({ type: 'sine', freq: f, duration: 0.85, gain: 0.048, attack: 0.01, now: now + 1.05 + idx * 0.08 });
    });
  }
}
