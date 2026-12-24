// Native iOS (Expo Go Taptic Engine + Capacitor Haptics) & Android / Web Dopamine Haptics Engine
// Choreographed multi-pulse arcade patterns for glass shatters, medallions, Fever, stomps & boss booms!

class HapticsBridge {
  constructor() {
    this.enabled = true;
  }

  _rnPost(type) {
    if (typeof window !== 'undefined' && window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === 'function') {
      try {
        window.ReactNativeWebView.postMessage(type);
        return true;
      } catch (_) {}
    }
    return false;
  }

  _cap() {
    return (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics)
      ? window.Capacitor.Plugins.Haptics
      : null;
  }

  _vibrate(pattern) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  light() {
    if (!this.enabled) return;
    if (this._rnPost('light')) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') cap.impact({ style: 'LIGHT' }).catch(() => {});
    else this._vibrate(8);
  }

  medium() {
    if (!this.enabled) return;
    if (this._rnPost('medium')) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') cap.impact({ style: 'MEDIUM' }).catch(() => {});
    else this._vibrate(16);
  }

  heavy() {
    if (!this.enabled) return;
    if (this._rnPost('heavy')) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') cap.impact({ style: 'HEAVY' }).catch(() => {});
    else this._vibrate(28);
  }

  success() {
    if (!this.enabled) return;
    if (this._rnPost('success')) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') cap.notification({ type: 'SUCCESS' }).catch(() => {});
    else this._vibrate([18, 22, 34]);
  }

  warning() {
    if (!this.enabled) return;
    if (this._rnPost('warning')) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') cap.notification({ type: 'WARNING' }).catch(() => {});
    else this._vibrate([18, 20, 18]);
  }

  error() {
    if (!this.enabled) return;
    if (this._rnPost('error')) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') cap.notification({ type: 'ERROR' }).catch(() => {});
    else this._vibrate([45, 25, 45]);
  }

  selection() {
    if (!this.enabled) return;
    if (this._rnPost('selection')) return;
    const cap = this._cap();
    if (cap && typeof cap.selectionChanged === 'function') cap.selectionChanged().catch(() => {});
    else this._vibrate(5);
  }

  // === CHOREOGRAPHED DOPAMINE MULTI-PULSE PATTERNS ===

  /** Crystalline glass shatter: Heavy thump -> Medium crunch -> Light sparkle! */
  shatter() {
    if (!this.enabled) return;
    if (this._rnPost('shatter')) return;
    this.heavy();
    setTimeout(() => this.medium(), 45);
    setTimeout(() => this.light(), 85);
  }

  /** Crisp Double-Jump / Dash surge: quick rhythmic 2-pulse! */
  dashBurst() {
    if (!this.enabled) return;
    if (this._rnPost('dash')) return;
    this.medium();
    setTimeout(() => this.light(), 50);
  }

  /** Elastic Mario Stomp / Squeeze bounce: snappy spring pop! */
  stomp() {
    if (!this.enabled) return;
    if (this._rnPost('stomp')) return;
    this.medium();
    setTimeout(() => this.light(), 55);
  }

  /** Stock Medallion jackpot crescendo: Light -> Medium -> Success! */
  medallion() {
    if (!this.enabled) return;
    if (this._rnPost('medallion')) return;
    this.light();
    setTimeout(() => this.medium(), 55);
    setTimeout(() => this.success(), 120);
  }

  /** TO THE MOON Fever rocket ignition: 4-pulse rising rumble! */
  fever() {
    if (!this.enabled) return;
    if (this._rnPost('fever')) return;
    this.light();
    setTimeout(() => this.medium(), 55);
    setTimeout(() => this.heavy(), 115);
    setTimeout(() => this.success(), 185);
  }

  /** Boss Meltdown + Final Mega Detonation! */
  bossBoom() {
    if (!this.enabled) return;
    if (this._rnPost('boss_boom')) return;
    this.medium();
    setTimeout(() => this.medium(), 180);
    setTimeout(() => this.medium(), 360);
    setTimeout(() => this.heavy(), 980);
    setTimeout(() => this.success(), 1120);
  }

  /** Level Cleared / Victory Fanfare! */
  victory() {
    if (!this.enabled) return;
    if (this._rnPost('victory')) return;
    this.medium();
    setTimeout(() => this.heavy(), 100);
    setTimeout(() => this.success(), 220);
  }
}

export const haptics = new HapticsBridge();
