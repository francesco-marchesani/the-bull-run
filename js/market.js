// Candlestick Terrain Generator, Market Regimes, Deterministic Historical Levels & Wall Street Castle

function createSeededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MARKET_PHASES = [
  {
    id: 'bull',
    name: 'BULL MARKET',
    subtitle: 'Green candles climbing — stack dividends & build your combo!',
    color: '#00e676',
    speedMult: 1.0,
    upBias: 0.76,
    gapChance: 0.13,
    obstacleChance: 0.17,
    heightStep: 28,
    scoreMult: 1.0,
    bgTint: 'rgba(0, 230, 118, 0.04)',
    isDanger: false,
  },
  {
    id: 'volatile',
    name: 'HIGH VOLATILITY',
    subtitle: 'Alternating green & red swings — time your jumps!',
    color: '#ffb300',
    speedMult: 1.09,
    upBias: 0.5,
    gapChance: 0.21,
    obstacleChance: 0.25,
    heightStep: 46,
    scoreMult: 1.35,
    bgTint: 'rgba(255, 179, 0, 0.045)',
    isDanger: false,
  },
  {
    id: 'earnings',
    name: 'EARNINGS SEASON',
    subtitle: 'Big candle moves, Sell Walls & bonus Alpha Gems!',
    color: '#00d4ff',
    speedMult: 1.13,
    upBias: 0.62,
    gapChance: 0.22,
    obstacleChance: 0.28,
    heightStep: 44,
    scoreMult: 1.5,
    bgTint: 'rgba(0, 212, 255, 0.045)',
    isDanger: false,
  },
  {
    id: 'crash',
    name: 'FLASH CRASH!',
    subtitle: 'Red candles dropping — Dash walls & Slide under Margin Calls!',
    color: '#ff3d5a',
    speedMult: 1.2,
    upBias: 0.24,
    gapChance: 0.26,
    obstacleChance: 0.34,
    heightStep: 44,
    scoreMult: 2.0,
    bgTint: 'rgba(255, 61, 90, 0.075)',
    isDanger: true,
  },
  {
    id: 'bear',
    name: 'BEAR MARKET',
    subtitle: 'Steady red sell-off — survive for 1.75x payouts!',
    color: '#ff6e7f',
    speedMult: 1.15,
    upBias: 0.32,
    gapChance: 0.23,
    obstacleChance: 0.31,
    heightStep: 40,
    scoreMult: 1.75,
    bgTint: 'rgba(255, 61, 90, 0.055)',
    isDanger: true,
  },
];

export const POWERUP_TYPES = [
  { id: 'bull', label: 'BULL RUSH', icon: '🐂', color: '#00e676', duration: 4.2 },
  { id: 'shield', label: 'STOP-LOSS', icon: '🛡️', color: '#00d4ff', duration: 999 },
  { id: 'magnet', label: 'QE MAGNET', icon: '🧲', color: '#ffb300', duration: 6.5 },
  { id: 'diamond', label: 'DIAMOND HANDS', icon: '💎', color: '#b388ff', duration: 7.0 },
  { id: 'coffee', label: 'ESPRESSO SHOT', icon: '☕', color: '#ff9100', duration: 5.5 },
];

export class MarketWorld {
  constructor() {
    this.candles = [];
    this.obstacles = [];
    this.collectibles = [];
    this.powerups = [];
    this.skyline = [];
    this.scrollOffset = 0;
    this.candleCount = 0;
    this.lastSurfaceY = 360;
    this.safeCandlesLeft = 6;
    this.nextPowerupIn = 8;
    this.finishPalace = null;
    this.isDeterministicLevel = false;
    this.totalLevelPixels = 0;
    this.rng = Math.random;
    this._initSkyline();
  }

  _initSkyline() {
    this.skylineFar = [];
    this.skyline = [];
    this.stars = [];

    // Subtle night stars above Wall Street
    for (let i = 0; i < 42; i++) {
      this.stars.push({
        x: Math.random() * 1800,
        y: 22 + Math.random() * 240,
        r: 0.8 + Math.random() * 1.4,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    // Far Manhattan Spire Layer (One WTC / Empire State inspired silhouettes)
    let fx = 0;
    for (let i = 0; i < 24; i++) {
      const w = 44 + Math.random() * 58;
      const h = 140 + Math.random() * 195;
      const spire = i % 4 === 0 ? 36 + Math.random() * 34 : 0;
      this.skylineFar.push({ x: fx, w, h, spire });
      fx += w + 18;
    }

    // Near Financial District Towers with lit office windows!
    let x = 0;
    for (let i = 0; i < 32; i++) {
      const w = 42 + Math.random() * 62;
      const h = 80 + Math.random() * 175;
      const winRows = Math.floor((h - 24) / 16);
      const winCols = Math.max(2, Math.floor((w - 14) / 12));
      const litMask = [];
      for (let r = 0; r < winRows * winCols; r++) {
        litMask.push(Math.random() < 0.36 ? (Math.random() < 0.7 ? '#fde68a' : '#7dd3fc') : null);
      }
      this.skyline.push({ x, w, h, winRows, winCols, litMask });
      x += w + 10;
    }
  }

  reset(viewWidth, viewHeight, levelConfig = null, startX = 200) {
    this.candles = [];
    this.obstacles = [];
    this.collectibles = [];
    this.powerups = [];
    this.scrollOffset = 0;
    this.candleCount = 0;
    this.safeCandlesLeft = 5;
    this.nextPowerupIn = 8;
    this.finishPalace = null;
    this.totalLevelPixels = 0;

    if (levelConfig) {
      // 100% deterministic seeded PRNG per Historical Level or Daily Challenge!
      this.isDeterministicLevel = true;
      const seed = levelConfig.seed || (Number(levelConfig.id) * 9973 + 2026);
      this.rng = createSeededRng(seed);
    } else {
      this.isDeterministicLevel = false;
      this.rng = Math.random;
    }

    const rand = () => this.rng();
    const startY = Math.round(viewHeight * 0.64);
    let curY = startY;

    // Opening safe green climbing runway
    let cursorX = -60;
    for (let i = 0; i < 5; i++) {
      const w = i === 0 ? 240 : 140 + rand() * 35;
      const nextY = i === 0 ? curY : curY - Math.round(6 + rand() * 8);
      const bodyH = 75 + rand() * 45;
      this.candles.push({
        x: cursorX,
        w,
        topY: nextY,
        bodyH,
        wickTop: nextY - 14 - rand() * 16,
        wickBottom: nextY + bodyH + 18 + rand() * 28,
        bullish: true,
        volume: 0.4 + rand() * 0.45,
      });
      if (i >= 2 && i <= 4) {
        this._spawnCoinRow(cursorX + 28, nextY - 34, 3, 30);
      }
      curY = nextY;
      cursorX += w + 4;
      this.candleCount++;
    }

    this.lastSurfaceY = curY;

    if (levelConfig) {
      this._buildDeterministicLevel(viewHeight, levelConfig, startX);
    } else {
      this.ensureFilled(viewWidth, viewHeight, MARKET_PHASES[0], 1, 300, false, null, 0);
    }
  }

  /**
   * Pre-builds the entire finite Historical Level deterministically from start to the Wall Street Castle,
   * with ZERO candlestick bars continuing past the Castle!
   */
  _buildDeterministicLevel(viewHeight, levelConfig, startX) {
    const rand = () => this.rng();
    const minSurfaceY = Math.max(175, viewHeight * 0.28);
    const maxSurfaceY = Math.min(viewHeight - 115, viewHeight * 0.76);

    const targetEndX = startX + levelConfig.distanceGoal * 28;
    let cursor = this._getRightmostX();

    // Place the 3 iconic Historical Stock Collectibles (Super Mario Star-Coin style!) at ~24%, ~54%, ~82%
    const stockList = levelConfig.collectibleStocks || [];
    const stockMilestones = [0.24, 0.54, 0.82];
    let nextStockIdx = 0;

    while (cursor < targetEndX - 180) {
      this.candleCount++;
      const progress = Math.max(0, Math.min(1, (cursor - startX) / Math.max(1, targetEndX - startX)));

      let gap = 4;
      if (rand() < levelConfig.gapChance) {
        const minGap = 54;
        const maxGap = Math.min(148, 84 + levelConfig.baseSpeed * 0.14);
        gap = minGap + rand() * (maxGap - minGap);
      }

      const w = 118 + rand() * 68;
      const upProb = this._getUpProbability(MARKET_PHASES[0], levelConfig, progress, false);
      let goingUp = rand() < upProb;

      if (this.lastSurfaceY <= minSurfaceY + 24) goingUp = false;
      else if (this.lastSurfaceY >= maxSurfaceY - 24) goingUp = true;

      const stepMag = Math.round(12 + rand() * Math.max(16, levelConfig.heightStep));
      const cappedMag = goingUp ? Math.min(stepMag, gap > 40 ? 40 : 60) : Math.min(stepMag, 72);
      let nextY = goingUp ? this.lastSurfaceY - cappedMag : this.lastSurfaceY + cappedMag;
      nextY = Math.max(minSurfaceY, Math.min(maxSurfaceY, nextY));
      if (nextY === this.lastSurfaceY) {
        nextY = goingUp ? nextY - 10 : nextY + 10;
      }
      const bullish = nextY < this.lastSurfaceY;

      const bodyH = Math.max(58, Math.abs(nextY - this.lastSurfaceY) + 48 + rand() * 60);
      // 22% of candles after the opening become live MOVING CANDLES that rise (green) & fall (red)!
      const isMoving = this.candleCount > 7 && gap < 95 && rand() < 0.22;
      const isBounce = !isMoving && this.candleCount > 6 && rand() < 0.09;
      const candle = {
        x: cursor + gap,
        w,
        topY: nextY,
        baseTopY: nextY,
        bodyH,
        wickTop: nextY - (12 + rand() * 28),
        wickBottom: nextY + bodyH + (16 + rand() * 42),
        wickTopOffset: 12 + rand() * 28,
        wickBotOffset: 16 + rand() * 42,
        bullish,
        volume: 0.28 + rand() * 0.72,
        moving: isMoving,
        moveAmp: isMoving ? 24 + rand() * 18 : 0,
        moveFreq: isMoving ? 1.9 + rand() * 0.85 : 0,
        movePhase: rand() * Math.PI * 2,
        bouncePad: isBounce,
      };
      this.candles.push(candle);

      if (gap > 45) {
        this._spawnGapArc(cursor, this.lastSurfaceY, candle.x, candle.topY);
      }

      // Bonus high-altitude dividend arc above Bounce Pads!
      if (isBounce) {
        this._spawnCoinRow(candle.x + candle.w * 0.35, nextY - 125, 3, 28);
      }

      let spawnedObstacle = false;
      if (!isMoving && !isBounce && w >= 112 && rand() < levelConfig.obstacleChance) {
        spawnedObstacle = this._spawnObstacleForCandle(candle, MARKET_PHASES[0], Math.ceil(levelConfig.id / 2));
      }

      this.nextPowerupIn--;
      if (this.nextPowerupIn <= 0) {
        this._spawnPowerup(candle, spawnedObstacle);
        this.nextPowerupIn = 11 + Math.floor(rand() * 5);
      } else if (!spawnedObstacle && rand() < 0.76) {
        if (rand() < 0.14) {
          this.collectibles.push({
            x: candle.x + candle.w * 0.5,
            y: candle.topY - 54,
            r: 13,
            type: 'alpha',
            bobPhase: rand() * Math.PI * 2,
          });
        } else {
          const count = Math.min(4, Math.floor((candle.w - 34) / 28));
          if (count > 0) {
            this._spawnCoinRow(candle.x + 26, candle.topY - 30, count, 28);
          }
        }
      }

      // Spawn one of the 3 iconic Historical Stock Badges at its milestone!
      if (nextStockIdx < stockList.length && progress >= stockMilestones[nextStockIdx]) {
        const sym = stockList[nextStockIdx];
        this.collectibles.push({
          x: candle.x + candle.w * 0.5,
          y: candle.topY - (spawnedObstacle ? 105 : 68),
          r: 20,
          type: 'stock',
          symbol: sym,
          stockIndex: nextStockIdx,
          bobPhase: nextStockIdx * 1.4,
        });
        nextStockIdx++;
      }

      this.lastSurfaceY = nextY;
      cursor = candle.x + candle.w;
    }

    // FINAL GRAND WALL STREET CASTLE PLATFORM — and NO MORE CANDLESTICKS AFTER THIS!
    const runwayY = Math.max(minSurfaceY + 75, Math.min(maxSurfaceY - 15, this.lastSurfaceY));
    const runwayW = 470;
    const runwayCandle = {
      x: cursor + 4,
      w: runwayW,
      topY: runwayY,
      bodyH: 240,
      wickTop: runwayY - 10,
      wickBottom: runwayY + 260,
      bullish: true,
      volume: 1.0,
      isVictoryRunway: true,
    };
    this.candles.push(runwayCandle);

    this.finishPalace = {
      flagX: runwayCandle.x + 115,
      palaceX: runwayCandle.x + 195,
      y: runwayY,
      w: 240,
      h: 185,
      year: levelConfig.year,
      flagRaise: 0,
    };

    // Golden dividend carpet leading up to the flagpole
    this._spawnCoinRow(runwayCandle.x + 20, runwayY - 30, 3, 26);

    // Exact deterministic pixel distance from broker start to the Castle flagpole
    this.totalLevelPixels = Math.max(1, this.finishPalace.flagX - startX);
  }

  _getUpProbability(phase, levelConfig, progress, bullRushActive) {
    if (bullRushActive) return 0.92;
    if (!levelConfig) return phase.upBias;

    switch (levelConfig.trendPattern) {
      case 'crash_steps':
        return 0.25;
      case 'steady_bull':
        return 0.74;
      case 'choppy':
        return 0.5;
      case 'sudden_crash':
        return progress < 0.28 ? 0.65 : progress < 0.72 ? 0.2 : 0.72;
      case 'strong_bull':
        return 0.8;
      case 'bubble_burst':
        return progress < 0.46 ? 0.82 : 0.22;
      case 'bear_grind':
        return 0.28;
      case 'v_recovery':
        return progress < 0.38 ? 0.2 : 0.84;
      case 'meme_volatility':
        return Math.sin(progress * Math.PI * 10) > 0 ? 0.76 : 0.24;
      case 'ai_supercycle':
        return progress % 0.32 < 0.22 ? 0.78 : 0.26;
      default:
        return 0.55;
    }
  }

  ensureFilled(viewWidth, viewHeight, phase, day, currentSpeed, bullRushActive, levelConfig = null, progress = 0) {
    // Deterministic Historical Levels are pre-built and END at the Wall Street Castle — never append more bars!
    if (this.isDeterministicLevel) return;

    let cursor = this._getRightmostX();

    const minSurfaceY = Math.max(175, viewHeight * 0.28);
    const maxSurfaceY = Math.min(viewHeight - 115, viewHeight * 0.76);

    const gapChance = phase.gapChance;
    const obsBaseChance = phase.obstacleChance;
    const heightStep = phase.heightStep;

    while (cursor < viewWidth + 560) {
      this.candleCount++;

      // Decide gap width (fair, narrow seam of 4px when no gap; jumpable gap when present)
      let gap = 4;
      if (this.safeCandlesLeft <= 0 && !bullRushActive && Math.random() < gapChance) {
        const minGap = 54;
        const maxGap = Math.min(155, 86 + currentSpeed * 0.14);
        gap = minGap + Math.random() * (maxGap - minGap);
      }
      if (this.safeCandlesLeft > 0) this.safeCandlesLeft--;

      const w = bullRushActive
        ? 155 + Math.random() * 55
        : Math.max(108, 168 - day * 3 + Math.random() * 68);

      // Determine direction (UP = green, DOWN = red) strictly!
      const upProb = this._getUpProbability(phase, levelConfig, progress, bullRushActive);
      let goingUp = Math.random() < upProb;

      // Keep chart comfortably inside playable vertical bounds
      if (this.lastSurfaceY <= minSurfaceY + 24) {
        goingUp = false; // must pull back downward (red candle)
      } else if (this.lastSurfaceY >= maxSurfaceY - 24) {
        goingUp = true; // must bounce upward (green candle)
      }

      const stepMag = Math.round(12 + Math.random() * Math.max(16, heightStep));
      // Cap upward step to be always comfortably reachable (and auto-step-friendly when small)
      const cappedMag = goingUp ? Math.min(stepMag, gap > 40 ? 40 : 62) : Math.min(stepMag, 74);
      let nextY = goingUp ? this.lastSurfaceY - cappedMag : this.lastSurfaceY + cappedMag;
      nextY = Math.max(minSurfaceY, Math.min(maxSurfaceY, nextY));

      // STRICT RULE: moving UP (nextY < lastSurfaceY) => GREEN (bullish = true)
      //              moving DOWN (nextY > lastSurfaceY) => RED (bullish = false)
      if (nextY === this.lastSurfaceY) {
        nextY = goingUp ? nextY - 10 : nextY + 10;
      }
      const bullish = nextY < this.lastSurfaceY;

      const bodyH = Math.max(58, Math.abs(nextY - this.lastSurfaceY) + 48 + Math.random() * 65);
      const isMoving = this.safeCandlesLeft <= 0 && !bullRushActive && gap < 95 && Math.random() < 0.20;
      const isBounce = !isMoving && this.safeCandlesLeft <= 0 && Math.random() < 0.09;
      const candle = {
        x: cursor + gap,
        w,
        topY: nextY,
        baseTopY: nextY,
        bodyH,
        wickTop: nextY - (12 + Math.random() * 30),
        wickBottom: nextY + bodyH + (16 + Math.random() * 44),
        wickTopOffset: 12 + Math.random() * 30,
        wickBotOffset: 16 + Math.random() * 44,
        bullish,
        volume: 0.28 + Math.random() * 0.72,
        moving: isMoving,
        moveAmp: isMoving ? 24 + Math.random() * 18 : 0,
        moveFreq: isMoving ? 1.9 + Math.random() * 0.85 : 0,
        movePhase: Math.random() * Math.PI * 2,
        bouncePad: isBounce,
      };
      this.candles.push(candle);

      // Parabolic dividend arc over gaps
      if (gap > 45) {
        this._spawnGapArc(cursor, this.lastSurfaceY, candle.x, candle.topY);
      }
      if (isBounce) {
        this._spawnCoinRow(candle.x + candle.w * 0.35, nextY - 125, 3, 28);
      }

      // Spawn obstacles (never on moving or bounce candles so platforming stays crisp & fair!)
      let spawnedObstacle = false;
      const effObsChance = Math.min(0.55, obsBaseChance + (day - 1) * 0.03);
      if (!isMoving && !isBounce && this.safeCandlesLeft <= 0 && w >= 110 && Math.random() < effObsChance) {
        spawnedObstacle = this._spawnObstacleForCandle(candle, phase, day);
      }

      // Spawn Power-Ups at balanced cadence
      this.nextPowerupIn--;
      if (this.nextPowerupIn <= 0) {
        this._spawnPowerup(candle, spawnedObstacle);
        this.nextPowerupIn = 10 + Math.floor(Math.random() * 5);
      } else if (!spawnedObstacle && Math.random() < 0.76) {
        if (Math.random() < (phase.id === 'earnings' ? 0.24 : 0.12)) {
          this.collectibles.push({
            x: candle.x + candle.w * 0.5,
            y: candle.topY - 54,
            r: 13,
            type: 'alpha',
            bobPhase: Math.random() * Math.PI * 2,
          });
        } else {
          const count = Math.min(4, Math.floor((candle.w - 34) / 28));
          if (count > 0) {
            this._spawnCoinRow(candle.x + 26, candle.topY - 30, count, 28);
          }
        }
      }

      this.lastSurfaceY = nextY;
      cursor = candle.x + candle.w;
    }
  }

  _spawnObstacleForCandle(candle, phase, day) {
    const rand = () => this.rng();
    const cx = candle.x + candle.w * 0.56;
    const roll = rand();

    // 1. Margin Call Overhead Beam (Slide underneath!)
    if (roll < 0.34 && candle.w >= 115) {
      const beamW = Math.min(72, candle.w * 0.48);
      this.obstacles.push({
        type: 'laser',
        x: cx - beamW * 0.5,
        y: candle.topY - 62,
        w: beamW,
        h: 24,
        smashed: false,
      });
      this._spawnCoinRow(cx - 24, candle.topY - 16, 3, 24);
      return true;
    }

    // 2. Red Resistance Wall (Jump over OR Dash through!)
    if (roll < 0.68) {
      const wallH = 50 + Math.min(20, day * 2);
      this.obstacles.push({
        type: 'wall',
        x: cx - 12,
        y: candle.topY - wallH,
        w: 24,
        h: wallH,
        smashed: false,
      });
      this.collectibles.push({
        x: cx,
        y: candle.topY - wallH - 34,
        r: 10,
        type: 'dividend',
        bobPhase: rand() * Math.PI * 2,
      });
      return true;
    }

    // 3. Bear Trap Spikes (Jump over!)
    if (roll < 0.9 || day < 2) {
      this.obstacles.push({
        type: 'spike',
        x: cx - 15,
        y: candle.topY - 22,
        w: 30,
        h: 22,
        smashed: false,
      });
      return true;
    }

    // 4. Sweeping Bear Drone
    this.obstacles.push({
      type: 'drone',
      x: cx + 36,
      y: candle.topY - 46,
      baseY: candle.topY - 46,
      w: 32,
      h: 22,
      phase: rand() * Math.PI * 2,
      smashed: false,
    });
    return true;
  }

  _spawnPowerup(candle, hasObstacle) {
    const rand = () => this.rng();
    const def = POWERUP_TYPES[Math.floor(rand() * POWERUP_TYPES.length)];
    this.powerups.push({
      ...def,
      x: candle.x + candle.w * 0.5,
      y: candle.topY - (hasObstacle ? 96 : 54),
      r: 18,
      bobPhase: rand() * Math.PI * 2,
    });
  }

  _spawnCoinRow(startX, y, count, spacing) {
    for (let i = 0; i < count; i++) {
      this.collectibles.push({
        x: startX + i * spacing,
        y,
        r: 10,
        type: 'dividend',
        bobPhase: i * 0.5,
      });
    }
  }

  _spawnGapArc(x1, y1, x2, y2) {
    const steps = 4;
    for (let i = 1; i <= steps; i++) {
      const t = i / (steps + 1);
      const x = x1 + (x2 - x1) * t;
      const linY = y1 + (y2 - y1) * t;
      const arc = Math.sin(t * Math.PI) * 52;
      this.collectibles.push({
        x,
        y: linY - 26 - arc,
        r: 10,
        type: 'dividend',
        bobPhase: i * 0.6,
      });
    }
  }

  _getRightmostX() {
    if (this.candles.length === 0) return 0;
    const last = this.candles[this.candles.length - 1];
    return last.x + last.w;
  }

  update(dt, worldSpeed, viewWidth, viewHeight, phase, day, bullRushActive, time, levelConfig = null, progress = 0) {
    const dx = worldSpeed * dt;
    this.scrollOffset += dx;

    for (let i = this.candles.length - 1; i >= 0; i--) {
      const c = this.candles[i];
      c.x -= dx;
      // Live Moving Candlesticks rise (GREEN) & fall (RED) smoothly in real time!
      if (c.moving) {
        const prevTopY = c.topY;
        const offset = Math.sin(time * c.moveFreq + c.movePhase) * c.moveAmp;
        c.topY = c.baseTopY + offset;
        c.dy = c.topY - prevTopY;
        c.bullish = c.dy <= 0; // moving up = GREEN, moving down = RED!
        c.wickTop = c.topY - (c.wickTopOffset || 20);
        c.wickBottom = c.topY + c.bodyH + (c.wickBotOffset || 26);
      }
      if (c.x + c.w < -160) {
        this.candles.splice(i, 1);
      }
    }

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const o = this.obstacles[i];
      o.x -= dx + (o.type === 'drone' ? 65 * dt : 0);
      if (o.type === 'drone') {
        o.y = o.baseY + Math.sin(time * 5 + o.phase) * 16;
      }
      if (o.x + o.w < -120 || o.smashed) {
        this.obstacles.splice(i, 1);
      }
    }

    for (let i = this.collectibles.length - 1; i >= 0; i--) {
      this.collectibles[i].x -= dx;
      if (this.collectibles[i].x < -80) {
        this.collectibles.splice(i, 1);
      }
    }

    for (let i = this.powerups.length - 1; i >= 0; i--) {
      this.powerups[i].x -= dx;
      if (this.powerups[i].x < -80) {
        this.powerups.splice(i, 1);
      }
    }

    if (this.finishPalace) {
      this.finishPalace.flagX -= dx;
      this.finishPalace.palaceX -= dx;
    }

    this.ensureFilled(viewWidth, viewHeight, phase, day, worldSpeed, bullRushActive, levelConfig, progress);
  }

  findCandleUnder(x, tolerance = 14) {
    for (const c of this.candles) {
      if (x >= c.x - tolerance && x <= c.x + c.w + tolerance) {
        return c;
      }
    }
    return null;
  }

  // Returns ALL candles overlapping the broker's horizontal foot span [leftX, rightX]
  findCandlesUnderRange(leftX, rightX) {
    const matches = [];
    for (const c of this.candles) {
      if (rightX >= c.x - 4 && leftX <= c.x + c.w + 4) {
        matches.push(c);
      }
    }
    return matches;
  }

  drawBackground(ctx, w, h, phase, time, levelConfig = null, brokerY = null) {
    const axisW = w < 680 ? 48 : 64;

    // Atmospheric Night Sky Gradient tailored subtly to market mood
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#050914');
    bg.addColorStop(0.58, '#0c1629');
    bg.addColorStop(1, '#08101d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle horizon glow reflecting current era / regime accent
    const horizonColor = levelConfig ? levelConfig.bgTint : phase.bgTint;
    ctx.fillStyle = horizonColor;
    ctx.fillRect(0, h * 0.35, w, h * 0.65);

    // Twinkling night sky stars
    ctx.save();
    for (let i = 0; i < this.stars.length; i++) {
      const st = this.stars[i];
      const sx = ((st.x - this.scrollOffset * 0.015) % w + w) % w;
      if (st.y > h * 0.45) continue;
      const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.2 + st.twinkle));
      ctx.fillStyle = `rgba(226, 240, 255, ${a.toFixed(2)})`;
      ctx.fillRect(sx, st.y, st.r * 1.6, st.r * 1.6);
    }
    ctx.restore();

    // Subtle Historical Era Watermark in background during Campaign levels
    if (levelConfig) {
      ctx.save();
      ctx.font = `900 ${w < 680 ? 78 : 124}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(levelConfig.year, (w - axisW) * 0.5, h * 0.38);
      ctx.restore();
    }

    // Far Manhattan Spire Layer (deep atmospheric blue parallax)
    ctx.save();
    const farSpan = 2100;
    const farShift = (this.scrollOffset * 0.04) % farSpan;
    ctx.fillStyle = 'rgba(13, 24, 46, 0.72)';
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.skylineFar.length; i++) {
        const b = this.skylineFar[i];
        const bx = b.x - farShift + pass * farSpan;
        if (bx + b.w < -20 || bx > w + 20) continue;
        ctx.fillRect(bx, h - b.h - 20, b.w, b.h + 20);
        if (b.spire > 0) {
          ctx.fillRect(bx + b.w * 0.5 - 2, h - b.h - 20 - b.spire, 4, b.spire);
          ctx.fillStyle = 'rgba(255, 61, 90, 0.65)';
          ctx.fillRect(bx + b.w * 0.5 - 2, h - b.h - 24 - b.spire, 4, 4);
          ctx.fillStyle = 'rgba(13, 24, 46, 0.72)';
        }
      }
    }
    ctx.restore();

    // Near Wall Street Towers with Warm Lit Office Windows!
    ctx.save();
    const skySpan = 2250;
    const skyShift = (this.scrollOffset * 0.09) % skySpan;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.skyline.length; i++) {
        const b = this.skyline[i];
        const bx = b.x - skyShift + pass * skySpan;
        if (bx + b.w < -20 || bx > w + 20) continue;
        const by = h - b.h - 28;
        ctx.fillStyle = 'rgba(16, 28, 50, 0.88)';
        ctx.fillRect(bx, by, b.w, b.h + 28);
        // Subtle cel roof rim
        ctx.fillStyle = 'rgba(100, 145, 200, 0.16)';
        ctx.fillRect(bx, by, b.w, 2);

        // Glowing late-night Wall Street office windows!
        let idx = 0;
        for (let r = 0; r < b.winRows; r++) {
          for (let c = 0; c < b.winCols; c++) {
            const col = b.litMask[idx++];
            if (!col) continue;
            ctx.fillStyle = col;
            ctx.globalAlpha = 0.22;
            ctx.fillRect(bx + 7 + c * 11, by + 10 + r * 15, 5, 7);
          }
        }
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();

    // Financial Terminal Grid
    const gridSize = 56;
    const offsetX = -(this.scrollOffset * 0.5) % gridSize;
    ctx.strokeStyle = 'rgba(80, 120, 175, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = offsetX; x < w - axisW; x += gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(w - axisW, y);
    }
    ctx.stroke();

    // Smooth Moving Average (20-EMA cyan ribbon) — frustum culled!
    if (this.candles.length > 2) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.26)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < this.candles.length; i++) {
        const c = this.candles[i];
        if (c.x + c.w < -120) continue;
        if (c.x > w + 120) break;
        const cx = c.x + c.w * 0.5;
        const cy = c.topY - 22;
        if (!started) {
          ctx.moveTo(cx, cy);
          started = true;
        } else {
          ctx.lineTo(cx, cy);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    // Bottom Volume Histogram Bars — frustum culled!
    ctx.save();
    for (let i = 0; i < this.candles.length; i++) {
      const c = this.candles[i];
      if (c.x + c.w < -20) continue;
      if (c.x > w - axisW + 20) break;
      const vh = c.volume * 60;
      ctx.fillStyle = c.bullish ? 'rgba(0, 230, 118, 0.13)' : 'rgba(255, 61, 90, 0.13)';
      ctx.fillRect(c.x + 4, h - vh, Math.max(8, c.w - 8), vh);
    }
    ctx.restore();

    // Right-side Live Price Axis (Adaptive Width for Mobile!)
    ctx.save();
    ctx.fillStyle = 'rgba(8, 13, 22, 0.78)';
    ctx.fillRect(w - axisW, 0, axisW, h);
    ctx.strokeStyle = 'rgba(100, 140, 190, 0.22)';
    ctx.beginPath();
    ctx.moveTo(w - axisW, 0);
    ctx.lineTo(w - axisW, h);
    ctx.stroke();

    ctx.font = `${w < 680 ? 9 : 10}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#6f85a6';
    ctx.textAlign = 'right';
    for (let y = 56; y < h - 30; y += gridSize) {
      const price = (800 - (y / h) * 650).toFixed(0);
      ctx.fillText(`$${price}`, w - 6, y + 3);
    }

    // TradingView-style LIVE PRICE TAG tracking the player's current altitude!
    if (brokerY !== null && brokerY > 40 && brokerY < h - 30) {
      const livePrice = (800 - (brokerY / h) * 650).toFixed(1);
      // Faint dotted horizontal crosshair line
      ctx.strokeStyle = 'rgba(0, 230, 118, 0.22)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, brokerY);
      ctx.lineTo(w - axisW, brokerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bright price pill on axis
      ctx.fillStyle = '#00e676';
      ctx.beginPath();
      ctx.roundRect(w - axisW + 2, brokerY - 9, axisW - 4, 18, 4);
      ctx.fill();
      ctx.fillStyle = '#051a0e';
      ctx.font = `900 ${w < 680 ? 8 : 9}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(`$${livePrice}`, w - axisW * 0.5, brokerY + 3);
    }
    ctx.restore();

    // Liquidation Floor Warning Line
    const liqY = h - 22;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 61, 90, 0.45)';
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, liqY);
    ctx.lineTo(w - axisW, liqY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 61, 90, 0.58)';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillText('▼ MARGIN LIQUIDATION FLOOR ▼', 16, liqY - 5);
    ctx.restore();
  }

  drawWorld(ctx, time, viewWidth = 1600) {
    // 1. Draw Cel-Shaded Candlesticks — Frustum Culled for silky 60/120fps!
    for (let i = 0; i < this.candles.length; i++) {
      const c = this.candles[i];
      if (c.x + c.w < -40) continue;
      if (c.x > viewWidth + 60) break;

      const isBull = c.bullish;
      const mainColor = isBull ? '#00e676' : '#ff3d5a';
      const darkColor = isBull ? '#009e52' : '#c41c38';
      const rimColor = isBull ? '#a8ffcf' : '#ff9eb0';
      const centerX = c.x + c.w * 0.5;

      ctx.save();
      // Cel-shaded wick with dark ink outline
      ctx.strokeStyle = '#070c17';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(centerX, c.wickTop);
      ctx.lineTo(centerX, c.wickBottom);
      ctx.stroke();

      ctx.strokeStyle = isBull ? '#00e676' : '#ff3d5a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, c.wickTop);
      ctx.lineTo(centerX, c.wickBottom);
      ctx.stroke();

      // Candle Body — crisp 2-tone cel shading
      ctx.beginPath();
      ctx.roundRect(c.x, c.topY, c.w, c.bodyH, 5);
      ctx.fillStyle = mainColor;
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = darkColor;
      ctx.fillRect(c.x + c.w * 0.68, c.topY, c.w * 0.34, c.bodyH);
      ctx.fillRect(c.x, c.topY + c.bodyH * 0.72, c.w, c.bodyH * 0.3);
      // Crisp cel-shaded specular sheen strip on left edge
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(c.x + 5, c.topY + 8, 6, Math.max(12, c.bodyH - 22));
      ctx.fillStyle = rimColor;
      ctx.fillRect(c.x, c.topY, c.w, 5);
      ctx.restore();

      ctx.strokeStyle = '#070c17';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      if (c.moving) {
        ctx.fillStyle = '#070c17';
        ctx.font = '900 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(isBull ? '▲ LIVE ▲' : '▼ LIVE ▼', centerX, c.topY + 19);
      } else if (c.bouncePad) {
        ctx.fillStyle = '#ffd54f';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(centerX - 30, c.topY - 7, 60, 10, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#070c17';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('▲ SQUEEZE ▲', centerX, c.topY + 1);
      }
      ctx.restore();
    }

    // 2. Draw Collectibles — Frustum Culled + Zero shadowBlur (fast cel halos!)
    for (let i = 0; i < this.collectibles.length; i++) {
      const item = this.collectibles[i];
      if (item.x < -30 || item.x > viewWidth + 40) continue;

      const bob = Math.sin(time * 5 + item.bobPhase) * 4;
      ctx.save();
      ctx.translate(item.x, item.y + bob);

      if (item.type === 'stock') {
        // Iconic Historical Stock Certificate Badge (Super Mario Star-Coin style!)
        ctx.fillStyle = 'rgba(255, 213, 79, 0.25)';
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fill();

        // Crisp Golden-Emerald Cel-Shaded Medallion
        ctx.fillStyle = '#ffd54f';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-24, -14, 48, 28, 7);
        ctx.fill();
        ctx.stroke();

        // Inner green terminal plate
        ctx.fillStyle = '#062114';
        ctx.beginPath();
        ctx.roundRect(-20, -10, 40, 20, 4);
        ctx.fill();

        // Ticker Symbol
        ctx.fillStyle = '#00e676';
        ctx.font = '900 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.symbol, 0, 0.5);

        // Star crest on top
        ctx.fillStyle = '#ffd54f';
        ctx.font = '11px sans-serif';
        ctx.fillText('★', 0, -18);
      } else if (item.type === 'alpha') {
        ctx.fillStyle = 'rgba(0, 212, 255, 0.22)';
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#00d4ff';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -13);
        ctx.lineTo(11, 0);
        ctx.lineTo(0, 13);
        ctx.lineTo(-11, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#041422';
        ctx.font = '900 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('α', 0, 1);
      } else {
        // Stylized 3D-Spinning Golden Dividend Coin (Cel-Shaded!)
        const spinScale = 0.55 + 0.45 * Math.abs(Math.cos(time * 4 + item.bobPhase));
        ctx.fillStyle = 'rgba(255, 193, 7, 0.20)';
        ctx.beginPath();
        ctx.arc(0, 0, item.r + 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.scale(spinScale, 1);
        ctx.fillStyle = '#ffc107';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, item.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner highlight crescent
        ctx.fillStyle = '#fff59d';
        ctx.beginPath();
        ctx.arc(-2.5, -2.5, item.r * 0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3a2200';
        ctx.font = '900 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 1);
      }
      ctx.restore();
    }

    // 3. Draw Power-Ups — Frustum Culled + Zero shadowBlur
    for (let i = 0; i < this.powerups.length; i++) {
      const p = this.powerups[i];
      if (p.x < -40 || p.x > viewWidth + 50) continue;

      const bob = Math.sin(time * 4.5 + p.bobPhase) * 6;
      ctx.save();
      ctx.translate(p.x, p.y + bob);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.arc(0, 0, p.r + 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(10, 16, 28, 0.94)';
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.icon, 0, 1);

      ctx.font = '800 8px "JetBrains Mono", monospace';
      ctx.fillStyle = p.color;
      ctx.fillText(p.label, 0, p.r + 10);
      ctx.restore();
    }

    // 4. Draw Obstacles — Frustum Culled + Crisp Cel-Shading (Zero shadowBlur!)
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      if (o.x + o.w < -40 || o.x > viewWidth + 60) continue;

      ctx.save();
      if (o.type === 'wall') {
        // Cel-Shaded Red "SELL ORDER BOOK" Resistance Barrier!
        ctx.fillStyle = '#240b15';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 4);
        ctx.fill();
        ctx.stroke();

        // Stacked glowing red order-book resistance bars inside
        for (let sy = o.y + 4; sy < o.y + o.h - 4; sy += 9) {
          const barW = o.w - 6;
          ctx.fillStyle = sy % 18 === 4 ? '#ff3d5a' : '#ff1744';
          ctx.fillRect(o.x + 3, sy, barW, 5);
        }
        // Top yellow hazard cap
        ctx.fillStyle = '#ffd54f';
        ctx.fillRect(o.x + 2, o.y + 1, o.w - 4, 3);

        ctx.fillStyle = '#ffd54f';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('JUMP ↑', o.x + o.w * 0.5, o.y - 6);
      } else if (o.type === 'laser') {
        ctx.fillStyle = '#240912';
        ctx.strokeStyle = '#ff3d5a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ff3d5a';
        ctx.fillRect(o.x + 4, o.y + o.h - 6, o.w - 8, 4);

        ctx.fillStyle = '#ffd6dd';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLIDE ↓', o.x + o.w * 0.5, o.y + 10);
      } else if (o.type === 'spike') {
        // Cel-Shaded Steel & Crimson Bear Trap Jaws
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2;
        ctx.fillRect(o.x, o.y + o.h - 5, o.w, 5);
        ctx.strokeRect(o.x, o.y + o.h - 5, o.w, 5);

        ctx.fillStyle = '#ff3d5a';
        const spikes = 3;
        const sw = o.w / spikes;
        for (let s = 0; s < spikes; s++) {
          ctx.beginPath();
          ctx.moveTo(o.x + s * sw + 1, o.y + o.h - 4);
          ctx.lineTo(o.x + s * sw + sw * 0.5, o.y);
          ctx.lineTo(o.x + (s + 1) * sw - 1, o.y + o.h - 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else if (o.type === 'drone') {
        // Redesigned Cel-Shaded Flying Bear Drone (Rotor, Wings, Red Visor & Clear Motion Trail!)
        const cx = o.x + o.w * 0.5;
        const cy = o.y + o.h * 0.5;
        const wingFlap = Math.sin(time * 24 + o.phase) * 5;
        const rotorW = 14 + Math.sin(time * 40) * 6;

        // Motion trail arrows behind drone (clear left-moving telegraph!)
        ctx.strokeStyle = 'rgba(255, 61, 90, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(o.x + o.w + 4, cy - 4);
        ctx.lineTo(o.x + o.w + 18, cy - 4);
        ctx.moveTo(o.x + o.w + 4, cy + 4);
        ctx.lineTo(o.x + o.w + 14, cy + 4);
        ctx.stroke();

        // Spinning top rotor blade
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, o.y);
        ctx.lineTo(cx, o.y - 6);
        ctx.stroke();
        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - rotorW, o.y - 6);
        ctx.lineTo(cx + rotorW, o.y - 6);
        ctx.stroke();

        // Flapping crimson side wing
        ctx.fillStyle = '#ff3d5a';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + 2, cy);
        ctx.lineTo(cx + 19, cy - 9 + wingFlap);
        ctx.lineTo(cx + 15, cy + 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Armored Bear Drone Body
        ctx.fillStyle = '#241320';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 8);
        ctx.fill();
        ctx.stroke();

        // Little robotic bear ears
        ctx.fillStyle = '#ff3d5a';
        ctx.beginPath();
        ctx.arc(o.x + 6, o.y + 1, 4, 0, Math.PI * 2);
        ctx.arc(o.x + o.w - 6, o.y + 1, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Angry glowing red visor eye facing left
        ctx.fillStyle = '#ff1744';
        ctx.beginPath();
        ctx.roundRect(o.x + 3, o.y + 6, 12, 7, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(o.x + 5, o.y + 8, 3, 2);

        // Clear label
        ctx.fillStyle = '#ffd6dd';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SHORT', cx, o.y + o.h + 9);
      }
      ctx.restore();
    }

    // 5. Draw Grand Cel-Shaded Wall Street Castle & Flagpole (only when in view!)
    if (this.finishPalace && this.finishPalace.flagX < viewWidth + 120) {
      this._drawFinishPalace(ctx, this.finishPalace, time);
    }
  }

  _drawFinishPalace(ctx, fp, time) {
    ctx.save();
    const { flagX, palaceX, y, w, h, year, flagRaise } = fp;
    const ink = '#090f1d';
    ctx.lineJoin = 'round';

    // --- 1. Cel-Shaded Golden Flagpole ---
    const poleH = 200;
    ctx.fillStyle = '#ffca28';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.fillRect(flagX - 4, y - poleH, 8, poleH);
    ctx.strokeRect(flagX - 4, y - poleH, 8, poleH);

    // Finial orb
    ctx.fillStyle = '#ffe082';
    ctx.beginPath();
    ctx.arc(flagX, y - poleH - 8, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Base pedestal
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(flagX - 14, y - 14, 28, 14, 3);
    ctx.fill();
    ctx.stroke();

    // Raising Green Bull Flag (well clear of the Castle!)
    const flagY = y - 66 - flagRaise * (poleH - 96);
    const wave = Math.sin(time * 10) * 3;
    ctx.fillStyle = '#00e676';
    ctx.beginPath();
    ctx.moveTo(flagX + 4, flagY);
    ctx.lineTo(flagX + 56, flagY + 12 + wave);
    ctx.lineTo(flagX + 4, flagY + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#042113';
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('BULL', flagX + 9, flagY + 17);

    // --- 2. Grand Cel-Shaded Wall Street Castle (ZERO overlapping text!) ---
    const bodyTop = y - h + 58;
    const bodyH = h - 80;

    // Twin Battlement Castle Towers flanking the Palace
    const towerW = 30;
    const towerH = 148;
    for (const tx of [palaceX - 18, palaceX + w - towerW + 18]) {
      ctx.fillStyle = '#364b6e';
      ctx.fillRect(tx, y - towerH, towerW, towerH - 12);
      // Cel-shade right shadow slice
      ctx.fillStyle = '#22314a';
      ctx.fillRect(tx + towerW * 0.6, y - towerH, towerW * 0.4, towerH - 12);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(tx, y - towerH, towerW, towerH - 12);

      // Golden crenellations
      ctx.fillStyle = '#ffca28';
      for (let b = 0; b < 3; b++) {
        ctx.fillRect(tx + b * 11, y - towerH - 9, 8, 9);
        ctx.strokeRect(tx + b * 11, y - towerH - 9, 8, 9);
      }

      // Small arched tower window
      ctx.fillStyle = '#ffca28';
      ctx.beginPath();
      ctx.roundRect(tx + 9, y - towerH + 22, 12, 18, [6, 6, 1, 1]);
      ctx.fill();
      ctx.stroke();

      // Tower pennant flag
      ctx.strokeStyle = ink;
      ctx.beginPath();
      ctx.moveTo(tx + towerW * 0.5, y - towerH - 9);
      ctx.lineTo(tx + towerW * 0.5, y - towerH - 32);
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      ctx.beginPath();
      ctx.moveTo(tx + towerW * 0.5, y - towerH - 32);
      ctx.lineTo(tx + towerW * 0.5 + 18, y - towerH - 26 + wave * 0.5);
      ctx.lineTo(tx + towerW * 0.5, y - towerH - 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Main Palace Body
    ctx.fillStyle = '#283956';
    ctx.fillRect(palaceX, bodyTop, w, bodyH);
    ctx.fillStyle = '#19253b';
    ctx.fillRect(palaceX + w * 0.72, bodyTop, w * 0.28, bodyH);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(palaceX, bodyTop, w, bodyH);

    // Marble Steps
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(palaceX - 16, y - 12, w + 32, 12);
    ctx.strokeRect(palaceX - 16, y - 12, w + 32, 12);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(palaceX - 8, y - 22, w + 16, 10);
    ctx.strokeRect(palaceX - 8, y - 22, w + 16, 10);

    // Glowing Golden Arched Palace Door
    const doorW = 54;
    const doorH = 72;
    const doorX = palaceX + w * 0.5 - doorW * 0.5;
    const doorY = y - 22 - doorH;
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.arc(doorX + doorW * 0.5, doorY + 26, doorW * 0.5, Math.PI, 0);
    ctx.lineTo(doorX + doorW, doorY + doorH);
    ctx.lineTo(doorX, doorY + doorH);
    ctx.closePath();
    ctx.fill();
    // Inner bright light slice
    ctx.fillStyle = '#fff9c4';
    ctx.beginPath();
    ctx.arc(doorX + doorW * 0.5, doorY + 28, doorW * 0.32, Math.PI, 0);
    ctx.lineTo(doorX + doorW * 0.82, doorY + doorH);
    ctx.lineTo(doorX + doorW * 0.18, doorY + doorH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(doorX + doorW * 0.5, doorY + 26, doorW * 0.5, Math.PI, 0);
    ctx.lineTo(doorX + doorW, doorY + doorH);
    ctx.lineTo(doorX, doorY + doorH);
    ctx.closePath();
    ctx.stroke();

    // 6 Cel-Shaded Marble Columns
    const colPositions = [12, 42, 72, w - 86, w - 56, w - 26];
    for (const cx of colPositions) {
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(palaceX + cx, bodyTop + 6, 14, bodyH - 6);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(palaceX + cx + 9, bodyTop + 6, 5, bodyH - 6);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(palaceX + cx, bodyTop + 6, 14, bodyH - 6);
      // Golden capital
      ctx.fillStyle = '#ffca28';
      ctx.fillRect(palaceX + cx - 2, bodyTop + 2, 18, 6);
      ctx.strokeRect(palaceX + cx - 2, bodyTop + 2, 18, 6);
    }

    // Golden Architrave Beam (clean dedicated row for year plaque — NO overlap!)
    ctx.fillStyle = '#ffca28';
    ctx.fillRect(palaceX - 10, bodyTop - 18, w + 20, 20);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(palaceX - 10, bodyTop - 18, w + 20, 20);

    ctx.fillStyle = '#090f1d';
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`CLOSING BELL · ${year}`, palaceX + w * 0.5, bodyTop - 8);

    // Grand Triangular Neoclassical Pediment Roof (clean dedicated space for "WALL ST")
    const pedBaseY = bodyTop - 18;
    const pedPeakY = y - h - 24;
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(palaceX - 20, pedBaseY);
    ctx.lineTo(palaceX + w * 0.5, pedPeakY);
    ctx.lineTo(palaceX + w + 20, pedBaseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner dark pediment triangle
    ctx.fillStyle = '#152238';
    ctx.beginPath();
    ctx.moveTo(palaceX + 12, pedBaseY - 7);
    ctx.lineTo(palaceX + w * 0.5, pedPeakY + 14);
    ctx.lineTo(palaceX + w - 12, pedBaseY - 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp centered "WALL ST" crest inside the pediment (ample padding, zero overlap!)
    ctx.fillStyle = '#ffd54f';
    ctx.font = '900 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WALL ST', palaceX + w * 0.5, pedBaseY - 21);

    // Golden Closing Bell perched cleanly ABOVE the roof peak in its own arch
    const bellY = pedPeakY - 18;
    const bellSwing = Math.sin(time * 8) * (flagRaise > 0 ? 0.35 : 0.06);
    ctx.save();
    ctx.translate(palaceX + w * 0.5, bellY);
    ctx.rotate(bellSwing);
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🔔', 0, 0);
    ctx.restore();

    ctx.restore();
  }
}
