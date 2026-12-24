// Native iOS (Capacitor Taptic Engine) + Android / Web Haptics Bridge
// Automatically uses Capacitor Haptics plugin when wrapped for iOS/Android,
// falling back seamlessly to navigator.vibrate() on mobile browsers!

class HapticsBridge {
  constructor() {
    this.enabled = true;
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

  /** Crisp light tick — coins, UI taps, close calls */
  light() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') {
      cap.impact({ style: 'LIGHT' }).catch(() => {});
    } else {
      this._vibrate(8);
    }
  }

  /** Punchy medium thump — jumps, stomp-bounce, squeeze pad, dash */
  medium() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') {
      cap.impact({ style: 'MEDIUM' }).catch(() => {});
    } else {
      this._vibrate(18);
    }
  }

  /** Heavy impact — glass shatter, boss smash, taking damage, liquidation */
  heavy() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.impact === 'function') {
      cap.impact({ style: 'HEAVY' }).catch(() => {});
    } else {
      this._vibrate([22, 18, 30]);
    }
  }

  /** Native iOS Success Notification — medallion pickup, victory, Fever, unlock */
  success() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') {
      cap.notification({ type: 'SUCCESS' }).catch(() => {});
    } else {
      this._vibrate([18, 24, 34]);
    }
  }

  /** Native iOS Warning Notification — Bubble candle crack, shield trigger */
  warning() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') {
      cap.notification({ type: 'WARNING' }).catch(() => {});
    } else {
      this._vibrate([20, 20, 20]);
    }
  }

  /** Native iOS Error Notification — hit hazard, game over */
  error() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.notification === 'function') {
      cap.notification({ type: 'ERROR' }).catch(() => {});
    } else {
      this._vibrate([45, 25, 45]);
    }
  }

  /** Crisp iOS UIPicker selection click — switching tabs / chapters / investor cards */
  selection() {
    if (!this.enabled) return;
    const cap = this._cap();
    if (cap && typeof cap.selectionChanged === 'function') {
      cap.selectionChanged().catch(() => {});
    } else {
      this._vibrate(5);
    }
  }
}

export const haptics = new HapticsBridge();
