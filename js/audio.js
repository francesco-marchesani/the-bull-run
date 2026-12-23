// Procedural Web Audio API Synth & SFX Engine for CANDLE RUN

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('candle_run_muted') === '1';
    this.musicTimer = null;
    this.step = 0;
    this.phase = 'bull';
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
      this.startMusic(this.phase);
    }
    return this.muted;
  }

  setPhase(phaseId) {
    this.phase = phaseId;
  }

  startMusic(phaseId = 'bull') {
    this.phase = phaseId;
    this.playingMusic = true;
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    if (this.musicTimer) clearTimeout(this.musicTimer);
    this.step = 0;

    // 128-step (16-bar) UPBEAT MAJOR-KEY Modern Funk / Arcade Soundtrack in F Major!
    // Warm Electric Piano chords + Funk Bass + Bright Brass/Pluck Lead (NOT 8-bit!)
    // Progression: Fmaj7 -> Dm7 -> Gm7 -> C9 (Verse A) | Bbmaj7 -> Am7 -> Gm7 -> C9 (Chorus B)
    this._leadSeq = [
      // Section A (bars 1-4): Bright, sunny, energetic Wall Street opening theme (F Major)
      77, 0,  81, 0,   84, 0,  81, 79,   77, 0,  74, 0,   72, 0,  0,  0,
      74, 0,  77, 79,  81, 0,  79, 77,   79, 0,  76, 0,   72, 0,  74, 76,
      77, 0,  81, 0,   84, 86, 84, 81,   77, 0,  74, 77,  81, 0,  0,  0,
      79, 0,  77, 74,  76, 0,  79, 81,   77, 0,  0,  0,   0,  0,  72, 74,

      // Section B (bars 5-8): Soaring Chorus — joyful, heroic, App Store earworm!
      82, 0,  82, 81,  79, 0,  77, 0,    81, 0,  81, 79,  77, 0,  74, 0,
      79, 0,  79, 77,  74, 0,  77, 79,   81, 0,  84, 0,   86, 0,  84, 0,
      82, 0,  84, 86,  89, 0,  86, 84,   81, 0,  84, 81,  77, 0,  74, 77,
      79, 0,  81, 79,  76, 0,  79, 84,   81, 0,  77, 0,   77, 0,  0,  0,
    ];

    // Electric Piano Rhodes chord voicings triggered on beat 1 & syncopated offbeat
    this._chords = [
      [65, 69, 72, 76], // Fmaj7
      [62, 65, 69, 72], // Dm7
      [67, 70, 74, 77], // Gm7
      [60, 64, 67, 70, 74], // C9
      [65, 69, 72, 76], // Fmaj7
      [62, 65, 69, 72], // Dm7
      [67, 70, 74, 77], // Gm7
      [60, 64, 67, 70], // C7
      // Chorus chords
      [70, 74, 77, 81], // Bbmaj7
      [69, 72, 76, 79], // Am7
      [67, 70, 74, 77], // Gm7
      [60, 64, 67, 70, 74], // C9
      [70, 74, 77, 81], // Bbmaj7
      [65, 69, 72, 76], // Fmaj7
      [67, 70, 74, 77], // Gm7
      [65, 69, 72, 77], // F6/maj
    ];

    // Bouncy Modern Funk Bassline (roots, octaves, & funky passing tones)
    this._bassSeq = [
      // F -> Dm -> Gm -> C
      41, 0, 53, 41,  0, 45, 48, 0,   38, 0, 50, 38,  0, 41, 45, 0,
      43, 0, 55, 43,  0, 46, 50, 0,   36, 0, 48, 36,  0, 40, 43, 45,
      41, 0, 53, 41,  0, 45, 48, 0,   38, 0, 50, 38,  0, 41, 45, 0,
      43, 0, 55, 43,  36, 0, 48, 43,  41, 0, 48, 53,  41, 0, 45, 48,
      // Chorus: Bb -> Am -> Gm -> C -> Bb -> F -> Gm -> F
      46, 0, 58, 46,  0, 50, 53, 0,   45, 0, 57, 45,  0, 48, 52, 0,
      43, 0, 55, 43,  0, 46, 50, 0,   36, 0, 48, 36,  40, 0, 43, 45,
      46, 0, 58, 46,  0, 50, 53, 0,   41, 0, 53, 41,  0, 45, 48, 0,
      43, 0, 55, 43,  36, 0, 48, 43,  41, 0, 53, 0,   41, 0, 0,  0,
    ];

    const scheduleNext = () => {
      if (!this.playingMusic) return;
      if (!this.muted && this.ctx && this.ctx.state === 'running') {
        this._playMusicStep(this.step++);
      }
      const isFast = this.phase === 'crash' || this.phase === 'bear';
      const stepMs = isFast ? 116 : 128; // ~117-129 BPM upbeat funk groove
      this.musicTimer = setTimeout(scheduleNext, stepMs);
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

  _playMusicStep(step) {
    const now = this.ctx.currentTime;
    const len = this._leadSeq.length;
    const idx = step % len;

    const leadMidi = this._leadSeq[idx];
    const bassMidi = this._bassSeq[idx];
    const barIdx = Math.floor(idx / 8) % this._chords.length;
    const beatInBar = idx % 8;

    // 1. Warm Electric Piano / Rhodes Chords (on downbeat and funky offbeat)
    if (beatInBar === 0 || beatInBar === 3 || beatInBar === 6) {
      const chord = this._chords[barIdx];
      const dur = beatInBar === 0 ? 0.32 : 0.16;
      const gVal = beatInBar === 0 ? 0.017 : 0.012;
      for (const n of chord) {
        this._tone({
          type: 'sine',
          freq: this._midiToFreq(n),
          duration: dur,
          gain: gVal,
          now,
        });
      }
    }

    // 2. Smooth Modern Pluck / Synth-Brass Lead (warm filtered triangle + soft saw)
    if (leadMidi > 0) {
      const nextIsRest = this._leadSeq[(idx + 1) % len] === 0;
      const dur = nextIsRest ? 0.25 : 0.13;
      this._tone({
        type: 'triangle',
        freq: this._midiToFreq(leadMidi),
        duration: dur,
        gain: 0.055,
        filterFreq: 3200,
        now,
      });
      this._tone({
        type: 'sawtooth',
        freq: this._midiToFreq(leadMidi),
        duration: dur * 0.75,
        gain: 0.016,
        filterFreq: 1600,
        now,
      });
    }

    // 3. Warm Funk Slap-Synth Bass
    if (bassMidi > 0) {
      this._tone({
        type: 'triangle',
        freq: this._midiToFreq(bassMidi),
        duration: 0.13,
        gain: 0.095,
        filterFreq: 720,
        now,
      });
      this._tone({
        type: 'sine',
        freq: this._midiToFreq(bassMidi - 12),
        duration: 0.12,
        gain: 0.055,
        now,
      });
    }

    // 4. Crisp Modern Groove Drums (Punchy Kick + Warm Clap/Snare + Shuffled Hat)
    if (idx % 4 === 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(138, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.085);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (idx % 8 === 4) {
      // Crisp funk snare/clap
      this._noise(0.06, 0.036, 1800, now);
      this._tone({ type: 'triangle', freq: 210, endFreq: 120, duration: 0.05, gain: 0.04, now });
    } else if (idx % 2 === 1) {
      // Soft shaker / closed hat
      this._noise(0.02, 0.012, 6500, now);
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
    // Original triumphant Modern Brass & Rhodes Fanfare in F Major + Closing Bell!
    const lead = [
      { f: 523.25, t: 0.00, d: 0.11 }, // C5
      { f: 698.46, t: 0.11, d: 0.11 }, // F5
      { f: 880.00, t: 0.22, d: 0.16 }, // A5
      { f: 1046.5, t: 0.40, d: 0.22 }, // C6
      { f: 932.33, t: 0.64, d: 0.12 }, // Bb5
      { f: 1046.5, t: 0.78, d: 0.14 }, // C6
      { f: 1396.9, t: 0.96, d: 0.72 }, // F6!!
    ];
    const chord = [
      { f: 349.23, t: 0.00, d: 0.90 }, // F4
      { f: 440.00, t: 0.00, d: 0.90 }, // A4
      { f: 523.25, t: 0.96, d: 0.75 }, // C5
      { f: 698.46, t: 0.96, d: 0.75 }, // F5
    ];
    lead.forEach((n) => {
      this._tone({ type: 'triangle', freq: n.f, duration: n.d, gain: 0.08, now: now + n.t });
      this._tone({ type: 'sawtooth', freq: n.f, duration: n.d * 0.8, gain: 0.024, filterFreq: 2400, now: now + n.t });
    });
    chord.forEach((n) => {
      this._tone({ type: 'sine', freq: n.f, duration: n.d, gain: 0.055, now: now + n.t });
    });
    // Shimmering NYSE Closing Bell
    [1396.9, 1760.0, 2093.0].forEach((f, idx) => {
      this._tone({ type: 'sine', freq: f, duration: 0.85, gain: 0.048, now: now + 1.05 + idx * 0.08 });
    });
  }
}
