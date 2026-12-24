// Candlestick Terrain Generator, 5 Era Worlds, Gradual Mechanics, 0.45s Bubble Candles, Split Paths & Wall Street Castle

import { CHAPTERS, getLevelChapter } from './levels.js?v=43';
import { drawStockMedallion } from './stocks.js?v=43';

/**
 * Computes a fair, beatable Crash-Bandicoot-style Ghost Target Par Time for any level.
 * With 0s ground Dash cooldown, smart dash rhythm averages ~1.20x–1.28x cruise speed;
 * setting Ghost to 1.14x makes every Ghost race exciting, fair, and rewarding!
 */
export function computeGhostParTime(levelConfig) {
  if (!levelConfig) return 44;
  const approxPixels = levelConfig.distanceGoal * 28 + 115;
  const cruiseSpeed = levelConfig.baseSpeed + 32;
  const ghostSpeed = cruiseSpeed * 1.14;
  return +(approxPixels / Math.max(180, ghostSpeed)).toFixed(2);
}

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
    subtitle: 'Red candles dropping — Jump walls & Slide under Margin Calls!',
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
  { id: 'bull', label: 'BULL RUSH', icon: '🐂', color: '#00e676', duration: 3.4 },
  { id: 'shield', label: 'STOP-LOSS', icon: '🛡️', color: '#00d4ff', duration: 999 },
  { id: 'magnet', label: 'QE MAGNET', icon: '🧲', color: '#ffb300', duration: 5.2 },
  { id: 'diamond', label: 'DIAMOND HANDS', icon: '💎', color: '#b388ff', duration: 5.2 },
  { id: 'coffee', label: 'ESPRESSO SHOT', icon: '☕', color: '#ff9100', duration: 4.5 },
];

const DEFAULT_THEME = {
  skyTop: '#050914',
  skyMid: '#0c1629',
  skyBot: '#08101d',
  horizonTint: 'rgba(0, 230, 118, 0.04)',
  farColor: 'rgba(13, 24, 46, 0.72)',
  nearColor: 'rgba(16, 28, 50, 0.88)',
  rimColor: 'rgba(100, 145, 200, 0.16)',
  winWarm: '#fde68a',
  winCool: '#7dd3fc',
  gridColor: 'rgba(80, 120, 175, 0.08)',
  emaColor: 'rgba(0, 212, 255, 0.26)',
  style: 'classic',
  ambient: 'none',
};

export class MarketWorld {
  constructor() {
    this.candles = [];
    this.obstacles = [];
    this.collectibles = [];
    this.powerups = [];
    this.skyline = [];
    this.ambientProps = [];
    this.scrollOffset = 0;
    this.candleCount = 0;
    this.lastSurfaceY = 360;
    this.safeCandlesLeft = 6;
    this.nextPowerupIn = 15;
    this.lastDroneCandle = -10;
    this.finishPalace = null;
    this.isDeterministicLevel = false;
    this.isGhostMode = false;
    this.levelTotalCoins = 0;
    this.totalLevelPixels = 0;
    this.activeChapter = CHAPTERS[0];
    this.previewChapter = CHAPTERS[0];
    this.rng = Math.random;
    this._initSkyline();
  }

  setPreviewChapter(chapter) {
    if (chapter) this.previewChapter = chapter;
  }

  _initSkyline() {
    this.skylineFar = [];
    this.skyline = [];
    this.stars = [];
    this.ambientProps = [];

    for (let i = 0; i < 40; i++) {
      this.stars.push({
        x: Math.random() * 1800,
        y: 22 + Math.random() * 240,
        r: 0.8 + Math.random() * 1.4,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    for (let i = 0; i < 24; i++) {
      this.ambientProps.push({
        x: Math.random() * 1800,
        y: 60 + Math.random() * 480,
        speed: 18 + Math.random() * 34,
        size: 6 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let fx = 0;
    for (let i = 0; i < 24; i++) {
      const w = 44 + Math.random() * 58;
      const h = 140 + Math.random() * 195;
      const spire = i % 3 === 0 ? 34 + Math.random() * 36 : 0;
      this.skylineFar.push({ x: fx, w, h, spire, stepped: i % 2 === 0 });
      fx += w + 18;
    }

    const neonSigns = ['HODL', 'MOON', 'BULL', 'APE', 'YOLO', '24/7'];
    let x = 0;
    for (let i = 0; i < 32; i++) {
      const w = 44 + Math.random() * 62;
      const h = 80 + Math.random() * 175;
      const winRows = Math.floor((h - 24) / 16);
      const winCols = Math.max(2, Math.floor((w - 14) / 12));
      const litMask = [];
      for (let r = 0; r < winRows * winCols; r++) {
        litMask.push(Math.random() < 0.36 ? (Math.random() < 0.68 ? 1 : 2) : 0);
      }
      this.skyline.push({
        x,
        w,
        h,
        winRows,
        winCols,
        litMask,
        sign: i % 4 === 1 ? neonSigns[i % neonSigns.length] : null,
      });
      x += w + 10;
    }
  }

  reset(viewWidth, viewHeight, levelConfig = null, startX = 200, ghostMode = false) {
    this.candles = [];
    this.obstacles = [];
    this.collectibles = [];
    this.powerups = [];
    this.scrollOffset = 0;
    this.candleCount = 0;
    this.safeCandlesLeft = 5;
    this.nextPowerupIn = 22;
    this.lastDroneCandle = -10;
    this.finishPalace = null;
    this.totalLevelPixels = 0;
    this.levelTotalCoins = 0;
    this.isGhostMode = !!ghostMode;

    if (levelConfig) {
      this.isDeterministicLevel = true;
      this.activeChapter = getLevelChapter(levelConfig);
      const seed = levelConfig.seed || (Number(levelConfig.id) * 9973 + 2026);
      this.rng = createSeededRng(seed);
    } else {
      this.isDeterministicLevel = false;
      this.activeChapter = null;
      this.rng = Math.random;
    }

    const rand = () => this.rng();
    const startY = Math.round(viewHeight * (viewHeight > 900 ? 0.68 : 0.64));
    let curY = startY;

    let cursorX = -60;
    for (let i = 0; i < 5; i++) {
      const w = i === 0 ? 240 : 140 + rand() * 35;
      const nextY = i === 0 ? curY : curY - Math.round(6 + rand() * 8);
      const bodyH = 75 + rand() * 45;
      this.candles.push({
        x: cursorX,
        w,
        topY: nextY,
        baseTopY: nextY,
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
   * strictly respecting each Chapter's gradual mechanics rollout!
   */
  _buildDeterministicLevel(viewHeight, levelConfig, startX) {
    const rand = () => this.rng();
    const chapter = getLevelChapter(levelConfig);
    const feat = chapter.features;
    const isPortrait = viewHeight > 900;
    const minSurfaceY = isPortrait ? Math.round(viewHeight * 0.52) : Math.max(185, viewHeight * 0.30);
    const maxSurfaceY = isPortrait ? Math.round(viewHeight * 0.80) : Math.min(viewHeight - 110, viewHeight * 0.77);

    const targetEndX = startX + levelConfig.distanceGoal * 28;
    let cursor = this._getRightmostX();

    const stockList = levelConfig.collectibleStocks || [];
    const stockMilestones = [0.24, 0.54, 0.80];
    let nextStockIdx = 0;
    let prevWasBubble = false;
    let forkBannerPlacedA = false;
    let forkBannerPlacedB = false;
    let nextSetPieceIn = 5 + Math.floor(rand() * 3);
    let lastSetPieceType = '';

    while (cursor < targetEndX - 180) {
      this.candleCount++;
      const progress = Math.max(0, Math.min(1, (cursor - startX) / Math.max(1, targetEndX - startX)));
      const inForkZone =
        feat.splitPaths &&
        ((progress >= 0.30 && progress <= 0.43) || (progress >= 0.58 && progress <= 0.69));

      // Handcrafted Platforming Set-Pieces (Nintendo-style rhythm combos & themed chart patterns!)
      nextSetPieceIn--;
      const nearStockMilestone =
        nextStockIdx < stockList.length && Math.abs(progress - stockMilestones[nextStockIdx]) < 0.045;
      if (
        nextSetPieceIn <= 0 &&
        !inForkZone &&
        !nearStockMilestone &&
        cursor < targetEndX - 860 &&
        this.candleCount > 7
      ) {
        const result = this._buildAuthoredSetPiece(
          cursor,
          minSurfaceY,
          maxSurfaceY,
          feat,
          levelConfig.chapterId,
          lastSetPieceType
        );
        cursor = result.cursor;
        lastSetPieceType = result.type;
        prevWasBubble = false;
        nextSetPieceIn = 6 + Math.floor(rand() * 4);
        continue;
      }

      let gap = 4;
      // In fork zones, keep the lower floor steadier (fewer gaps) while the upper sky route has tighter gaps & skill hazards!
      const effGapChance = inForkZone ? levelConfig.gapChance * 0.45 : levelConfig.gapChance;
      if (rand() < effGapChance) {
        const minGap = 50;
        const maxGap = Math.min(136, 76 + levelConfig.baseSpeed * 0.12);
        gap = minGap + rand() * (maxGap - minGap);
      }

      const w = 122 + rand() * 64;
      const upProb = this._getUpProbability(MARKET_PHASES[0], levelConfig, progress, false);
      let goingUp = rand() < upProb;

      // During Split-Path Forks, keep lower floor comfortably lower so the Upper Sky Route has clear headroom!
      const localMinY = inForkZone
        ? Math.max(minSurfaceY + 115, viewHeight * (isPortrait ? 0.64 : 0.54))
        : minSurfaceY;
      if (this.lastSurfaceY <= localMinY + 24) goingUp = false;
      else if (this.lastSurfaceY >= maxSurfaceY - 24) goingUp = true;

      const stepMag = Math.round(12 + rand() * Math.max(16, levelConfig.heightStep));
      const cappedMag = goingUp ? Math.min(stepMag, gap > 40 ? 38 : 58) : Math.min(stepMag, 70);
      let nextY = goingUp ? this.lastSurfaceY - cappedMag : this.lastSurfaceY + cappedMag;
      nextY = Math.max(localMinY, Math.min(maxSurfaceY, nextY));
      if (nextY === this.lastSurfaceY) {
        nextY = goingUp ? nextY - 10 : nextY + 10;
      }
      const bullish = nextY < this.lastSurfaceY;
      const bodyH = Math.max(58, Math.abs(nextY - this.lastSurfaceY) + 48 + rand() * 58);

      // Gradual Chapter Mechanics Rollout!
      const allowMoving = feat.movingCandles && !inForkZone && this.candleCount > 7 && gap < 90;
      const allowBubble = feat.bubbleCandles && !inForkZone && !prevWasBubble && this.candleCount > 7 && gap < 95;
      const allowBounce = feat.bouncePads && this.candleCount > 6;

      // In Ch.3 Level 14+ introduce Bubble Candles clearly; in Ch.4/5 add Squeeze pads at fork entrances!
      const isForkEntrance =
        inForkZone &&
        ((progress < 0.34 && !forkBannerPlacedA) || (progress >= 0.58 && progress < 0.62 && !forkBannerPlacedB));
      if (isForkEntrance) {
        if (progress < 0.5) forkBannerPlacedA = true;
        else forkBannerPlacedB = true;
      }

      const isBounce = isForkEntrance || (allowBounce && rand() < 0.11);
      const isBubble = !isBounce && allowBubble && rand() < (levelConfig.chapterId === 3 ? 0.15 : 0.12);
      const isMoving = !isBounce && !isBubble && allowMoving && rand() < 0.19;
      prevWasBubble = isBubble;

      const candle = {
        x: cursor + gap,
        w: isBubble ? Math.max(156, w) : w,
        topY: nextY,
        baseTopY: nextY,
        bodyH,
        wickTop: nextY - (12 + rand() * 26),
        wickBottom: nextY + bodyH + (16 + rand() * 40),
        wickTopOffset: 12 + rand() * 26,
        wickBotOffset: 16 + rand() * 40,
        bullish,
        volume: 0.28 + rand() * 0.72,
        moving: isMoving,
        moveAmp: isMoving ? 22 + rand() * 16 : 0,
        moveFreq: isMoving ? 1.85 + rand() * 0.8 : 0,
        movePhase: rand() * Math.PI * 2,
        bouncePad: isBounce,
        forkEntry: isForkEntrance,
        bubble: isBubble,
        bubbleTriggered: false,
        bubbleTimer: 0,
        bubbleMax: 0.10,
        collapsed: false,
        fallVy: 0,
      };
      this.candles.push(candle);

      // HIGH / LOW SPLIT-PATH FORK (Chapters 4 & 5): Balanced Risk/Reward!
      // High Route = narrower sky platforms with jump gaps, occasional 0.45s Bubble or well-spaced Wall/Drone, + extra loot!
      // Low Route = steadier wider candles with reduced hazard rate!
      let upperCandle = null;
      if (inForkZone && !isForkEntrance) {
        const upperY = Math.max(isPortrait ? Math.round(viewHeight * 0.40) : 148, nextY - 126);
        const upperW = Math.max(76, Math.round(candle.w * 0.72));
        const upperIsBubble = feat.bubbleCandles && this.candleCount % 3 === 0;
        upperCandle = {
          x: candle.x + Math.round((candle.w - upperW) * 0.5),
          w: upperW,
          topY: upperY,
          baseTopY: upperY,
          bodyH: 30,
          wickTop: upperY - 10,
          wickBottom: upperY + 40,
          bullish: true,
          volume: 0.7,
          isUpperPath: true,
          bubble: upperIsBubble,
          bubbleTriggered: false,
          bubbleTimer: 0,
          bubbleMax: 0.10,
          collapsed: false,
          fallVy: 0,
        };
        this.candles.push(upperCandle);

        // Rich bonus loot on the riskier Sky Route (excluded from main-path 3-star denominator!)
        this._spawnCoinRow(upperCandle.x + 12, upperCandle.topY - 28, 3, 24, true);
        if (!upperIsBubble) {
          if (feat.drones && this.candleCount - this.lastDroneCandle >= 4 && rand() < 0.38) {
            this.lastDroneCandle = this.candleCount;
            this.obstacles.push({
              type: 'drone',
              x: upperCandle.x + upperCandle.w * 0.65,
              y: upperCandle.topY - 44,
              baseY: upperCandle.topY - 44,
              w: 32,
              h: 22,
              phase: rand() * Math.PI * 2,
              smashed: false,
            });
          } else if (rand() < 0.34) {
            this.obstacles.push({
              type: 'wall',
              x: upperCandle.x + upperCandle.w * 0.5 - 10,
              y: upperCandle.topY - 40,
              w: 20,
              h: 40,
              smashed: false,
            });
          }
        }
      }

      if (gap > 45) {
        this._spawnGapArc(cursor, this.lastSurfaceY, candle.x, candle.topY);
      }

      if (isBounce && !inForkZone) {
        this._spawnCoinRow(candle.x + candle.w * 0.32, nextY - 124, 3, 28);
      }

      // Obstacles (never on moving, bounce, or fragile bubble candles; lighter on lower floor during fork zones!)
      let spawnedObstacle = false;
      const effObsChance = inForkZone ? levelConfig.obstacleChance * 0.55 : levelConfig.obstacleChance;
      if (!isMoving && !isBounce && !isBubble && w >= 112 && rand() < effObsChance) {
        spawnedObstacle = this._spawnObstacleForCandle(candle, feat, levelConfig.chapterId, inForkZone);
      }

      this.nextPowerupIn--;
      if (!this.isGhostMode && this.nextPowerupIn <= 0) {
        this._spawnPowerup(upperCandle || candle, spawnedObstacle && !upperCandle);
        // Tight, balanced power-up frequency (~2–3 per level — skill first!)
        this.nextPowerupIn = 34 + Math.floor(rand() * 12);
      } else if (!spawnedObstacle && rand() < 0.74) {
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

      // Spawn the 3 Iconic Historical Stock Medallions (SKIPPED in Ghost Mode; placed in trickier high-skill arcs!)
      if (!this.isGhostMode && nextStockIdx < stockList.length && progress >= stockMilestones[nextStockIdx]) {
        const sym = stockList[nextStockIdx];
        const host = upperCandle || candle;
        // High-altitude jump / dash / gap challenge placement so 100% completion feels rewarding!
        const trickX = gap > 50 ? candle.x - gap * 0.48 : host.x + host.w * 0.56;
        const minMedY = isPortrait ? Math.round(viewHeight * 0.35) : 96;
        const trickY = Math.max(minMedY, host.topY - (upperCandle ? 96 : spawnedObstacle ? 132 : 122));
        this.collectibles.push({
          x: trickX,
          y: trickY,
          r: 25,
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

    // FINAL GRAND WALL STREET CASTLE PLATFORM — ZERO trailing bars!
    const runwayY = Math.max(minSurfaceY + 75, Math.min(maxSurfaceY - 15, this.lastSurfaceY));
    const runwayW = 470;
    const runwayCandle = {
      x: cursor + 4,
      w: runwayW,
      topY: runwayY,
      baseTopY: runwayY,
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

    this._spawnCoinRow(runwayCandle.x + 20, runwayY - 30, 3, 26);
    this.totalLevelPixels = Math.max(1, this.finishPalace.flagX - startX);
    // Count only main-route coins for 3-Star target so Split-Path bonus coins truly reward risk!
    this.levelTotalCoins = Math.max(
      1,
      this.collectibles.filter((c) => c.type !== 'stock' && !c.isBonusRoute).length
    );
  }

  /**
   * Authored Nintendo-style platforming set-pieces gated by Chapter mechanics.
   * Guarantees crisp rhythmic flow, generous leading-edge margins (>=28px), and zero unfair jumps!
   */
  _buildAuthoredSetPiece(startCursor, minSurfaceY, maxSurfaceY, feat, chapterNum, lastType) {
    const rand = () => this.rng();
    const pool = ['bull_staircase', 'crash_cascade', 'jump_slide_combo'];
    if (feat.bearTraps) pool.push('dash_alley');
    if (feat.bubbleCandles && feat.bouncePads) pool.push('bubble_squeeze');
    if (feat.drones && this.candleCount - this.lastDroneCandle >= 4) pool.push('drone_stomp_chain');

    const filtered = pool.length > 1 ? pool.filter((p) => p !== lastType) : pool;
    const type = filtered[Math.floor(rand() * filtered.length)];
    let cursor = startCursor;

    const pushCandle = (gap, w, y, bullish, extra = {}) => {
      const topY = Math.max(minSurfaceY, Math.min(maxSurfaceY, Math.round(y)));
      const bodyH = Math.max(62, Math.abs(topY - this.lastSurfaceY) + 56 + rand() * 34);
      const c = {
        x: cursor + gap,
        w,
        topY,
        baseTopY: topY,
        bodyH,
        wickTop: topY - 16,
        wickBottom: topY + bodyH + 24,
        wickTopOffset: 16,
        wickBotOffset: 24,
        bullish,
        volume: 0.72,
        ...extra,
      };
      this.candles.push(c);
      this.candleCount++;
      this.lastSurfaceY = topY;
      cursor = c.x + c.w;
      return c;
    };

    if (type === 'bull_staircase') {
      // 3 ascending emerald candles with rhythmic coin arcs + Cyan ⚡ DASH barrier & Alpha Gem at summit!
      const base = Math.min(maxSurfaceY - 12, Math.max(minSurfaceY + 86, this.lastSurfaceY));
      const c1 = pushCandle(52, 132, base - 24, true);
      this._spawnCoinRow(c1.x + 26, c1.topY - 30, 3, 28);
      const c2 = pushCandle(58, 136, c1.topY - 28, true);
      this._spawnGapArc(c1.x + c1.w, c1.topY, c2.x, c2.topY);
      this._spawnCoinRow(c2.x + 28, c2.topY - 30, 3, 28);
      const c3 = pushCandle(60, 176, c2.topY - 28, true);
      this._spawnGapArc(c2.x + c2.w, c2.topY, c3.x, c3.topY);
      const wallH = 50;
      this.obstacles.push({
        type: 'glass_wall',
        x: c3.x + 68,
        y: c3.topY - wallH,
        w: 28,
        h: wallH,
        smashed: false,
      });
      this.collectibles.push({
        x: c3.x + 132,
        y: c3.topY - 46,
        r: 13,
        type: 'alpha',
        bobPhase: 0.5,
      });
      return { cursor, type };
    }

    if (type === 'crash_cascade') {
      // 3 descending crimson candles -> wide recovery candle with SLIDE ↓ beam & dividend treasure underneath!
      const base = Math.max(minSurfaceY + 12, Math.min(maxSurfaceY - 96, this.lastSurfaceY));
      const c1 = pushCandle(36, 126, base + 26, false);
      this._spawnCoinRow(c1.x + 26, c1.topY - 30, 3, 26);
      const c2 = pushCandle(56, 128, c1.topY + 30, false);
      this._spawnGapArc(c1.x + c1.w, c1.topY, c2.x, c2.topY);
      const c3 = pushCandle(58, 214, c2.topY + 30, false);
      this._spawnGapArc(c2.x + c2.w, c2.topY, c3.x, c3.topY);
      this.obstacles.push({
        type: 'laser',
        x: c3.x + 74,
        y: c3.topY - 62,
        w: 76,
        h: 24,
        smashed: false,
      });
      this._spawnCoinRow(c3.x + 76, c3.topY - 16, 4, 22);
      return { cursor, type };
    }

    if (type === 'jump_slide_combo') {
      // Wide authored arena candle: Jump Red Steel Wall -> crisp landing -> Slide under Margin Call beam!
      const c = pushCandle(44, 290, this.lastSurfaceY - 10, true);
      const wallH = 48;
      this.obstacles.push({
        type: 'wall',
        x: c.x + 56,
        y: c.topY - wallH,
        w: 24,
        h: wallH,
        smashed: false,
      });
      this.collectibles.push({
        x: c.x + 68,
        y: c.topY - wallH - 36,
        r: 10,
        type: 'dividend',
        bobPhase: 0,
      });
      this.obstacles.push({
        type: 'laser',
        x: c.x + 178,
        y: c.topY - 62,
        w: 74,
        h: 24,
        smashed: false,
      });
      this._spawnCoinRow(c.x + 184, c.topY - 16, 3, 24);
      return { cursor, type };
    }

    if (type === 'dash_alley') {
      // Rhythmic 0s-cooldown Dash Smash Alley: Glass Wall -> dividend sprint -> Bear Trap!
      const c1 = pushCandle(42, 186, this.lastSurfaceY - 14, true);
      this.obstacles.push({
        type: 'glass_wall',
        x: c1.x + 76,
        y: c1.topY - 50,
        w: 28,
        h: 50,
        smashed: false,
      });
      this._spawnCoinRow(c1.x + 118, c1.topY - 30, 2, 26);
      const c2 = pushCandle(32, 186, c1.topY - 10, true);
      this.obstacles.push({
        type: 'spike',
        x: c2.x + 78,
        y: c2.topY - 22,
        w: 30,
        h: 22,
        smashed: false,
      });
      this.collectibles.push({
        x: c2.x + 140,
        y: c2.topY - 46,
        r: 13,
        type: 'alpha',
        bobPhase: 1.2,
      });
      return { cursor, type };
    }

    if (type === 'bubble_squeeze') {
      // Ch.3+: Icy 0.10s Bubble hop -> solid Squeeze Bounce Pad -> skyward Alpha Gem arc -> safe landing!
      const base = Math.max(minSurfaceY + 56, Math.min(maxSurfaceY - 18, this.lastSurfaceY));
      const c1 = pushCandle(52, 166, base, true, {
        bubble: true,
        bubbleTriggered: false,
        bubbleTimer: 0,
        bubbleMax: 0.10,
        collapsed: false,
        fallVy: 0,
      });
      this._spawnCoinRow(c1.x + 32, c1.topY - 32, 3, 34);
      const c2 = pushCandle(54, 140, base - 10, true, { bouncePad: true });
      this._spawnCoinRow(c2.x + 48, c2.topY - 118, 3, 30);
      this.collectibles.push({
        x: c2.x + c2.w + 48,
        y: Math.max(minSurfaceY - 28, c2.topY - 146),
        r: 13,
        type: 'alpha',
        bobPhase: 0.8,
      });
      const c3 = pushCandle(112, 168, base - 16, true);
      this._spawnCoinRow(c3.x + 34, c3.topY - 30, 3, 28);
      return { cursor, type };
    }

    // drone_stomp_chain (Ch.4+): Dual hovering Bear Drones with safe lower rescue deck + high Alpha Gem reward!
    this.lastDroneCandle = this.candleCount + 2;
    const base = Math.max(minSurfaceY + 64, Math.min(maxSurfaceY - 24, this.lastSurfaceY));
    const c1 = pushCandle(44, 146, base, true);
    const c2 = pushCandle(26, 232, base + 22, false);
    this.obstacles.push({
      type: 'drone',
      x: c2.x + 56,
      y: base - 46,
      baseY: base - 46,
      w: 32,
      h: 22,
      phase: 0,
      smashed: false,
    });
    this.obstacles.push({
      type: 'drone',
      x: c2.x + 158,
      y: base - 64,
      baseY: base - 64,
      w: 32,
      h: 22,
      phase: 1.6,
      smashed: false,
    });
    this.collectibles.push({
      x: c2.x + 108,
      y: base - 104,
      r: 10,
      type: 'dividend',
      bobPhase: 0.3,
    });
    this.collectibles.push({
      x: c2.x + 206,
      y: base - 122,
      r: 13,
      type: 'alpha',
      bobPhase: 1.1,
    });
    const c3 = pushCandle(46, 152, base - 8, true);
    this._spawnCoinRow(c3.x + 32, c3.topY - 30, 3, 28);
    return { cursor, type };
  }

  _getUpProbability(phase, levelConfig, progress, bullRushActive) {
    if (bullRushActive) return 0.92;
    if (!levelConfig) return phase.upBias;

    switch (levelConfig.trendPattern) {
      case 'crash_steps':
        return 0.28;
      case 'steady_bull':
        return 0.74;
      case 'choppy':
        return 0.5;
      case 'sudden_crash':
        return progress < 0.28 ? 0.65 : progress < 0.72 ? 0.22 : 0.72;
      case 'strong_bull':
        return 0.8;
      case 'bubble_burst':
        return progress < 0.46 ? 0.82 : 0.22;
      case 'bear_grind':
        return 0.28;
      case 'v_recovery':
        return progress < 0.38 ? 0.22 : 0.84;
      case 'meme_volatility':
        return Math.sin(progress * Math.PI * 10) > 0 ? 0.76 : 0.24;
      case 'ai_supercycle':
        return progress % 0.32 < 0.22 ? 0.78 : 0.26;
      default:
        return 0.55;
    }
  }

  ensureFilled(viewWidth, viewHeight, phase, day, currentSpeed, bullRushActive, levelConfig = null, progress = 0) {
    if (this.isDeterministicLevel) return;

    let cursor = this._getRightmostX();
    const isPortrait = viewHeight > 900;
    const minSurfaceY = isPortrait ? Math.round(viewHeight * 0.52) : Math.max(185, viewHeight * 0.30);
    const maxSurfaceY = isPortrait ? Math.round(viewHeight * 0.80) : Math.min(viewHeight - 110, viewHeight * 0.77);

    // Endless Mode gradually introduces mechanics across Trading Days!
    const endlessFeat = {
      movingCandles: true,
      bearTraps: true,
      bubbleCandles: day >= 2 || this.candleCount > 22,
      bouncePads: true,
      drones: day >= 2 || this.candleCount > 26,
      splitPaths: false,
    };

    while (cursor < viewWidth + 560) {
      this.candleCount++;

      let gap = 4;
      if (this.safeCandlesLeft <= 0 && !bullRushActive && Math.random() < phase.gapChance) {
        const minGap = 54;
        const maxGap = Math.min(152, 86 + currentSpeed * 0.14);
        gap = minGap + Math.random() * (maxGap - minGap);
      }
      if (this.safeCandlesLeft > 0) this.safeCandlesLeft--;

      const w = bullRushActive
        ? 155 + Math.random() * 55
        : Math.max(110, 168 - day * 3 + Math.random() * 68);

      const upProb = this._getUpProbability(phase, levelConfig, progress, bullRushActive);
      let goingUp = Math.random() < upProb;
      if (this.lastSurfaceY <= minSurfaceY + 24) goingUp = false;
      else if (this.lastSurfaceY >= maxSurfaceY - 24) goingUp = true;

      const stepMag = Math.round(12 + Math.random() * Math.max(16, phase.heightStep));
      const cappedMag = goingUp ? Math.min(stepMag, gap > 40 ? 40 : 60) : Math.min(stepMag, 72);
      let nextY = goingUp ? this.lastSurfaceY - cappedMag : this.lastSurfaceY + cappedMag;
      nextY = Math.max(minSurfaceY, Math.min(maxSurfaceY, nextY));
      if (nextY === this.lastSurfaceY) {
        nextY = goingUp ? nextY - 10 : nextY + 10;
      }
      const bullish = nextY < this.lastSurfaceY;
      const bodyH = Math.max(58, Math.abs(nextY - this.lastSurfaceY) + 48 + Math.random() * 62);

      const isBounce = this.safeCandlesLeft <= 0 && Math.random() < 0.09;
      const isBubble = !isBounce && endlessFeat.bubbleCandles && !bullRushActive && gap < 95 && Math.random() < 0.12;
      const isMoving = !isBounce && !isBubble && this.safeCandlesLeft <= 0 && !bullRushActive && gap < 95 && Math.random() < 0.18;

      const candle = {
        x: cursor + gap,
        w: isBubble ? Math.max(156, w) : w,
        topY: nextY,
        baseTopY: nextY,
        bodyH,
        wickTop: nextY - (12 + Math.random() * 28),
        wickBottom: nextY + bodyH + (16 + Math.random() * 42),
        wickTopOffset: 12 + Math.random() * 28,
        wickBotOffset: 16 + Math.random() * 42,
        bullish,
        volume: 0.28 + Math.random() * 0.72,
        moving: isMoving,
        moveAmp: isMoving ? 24 + Math.random() * 16 : 0,
        moveFreq: isMoving ? 1.9 + Math.random() * 0.8 : 0,
        movePhase: Math.random() * Math.PI * 2,
        bouncePad: isBounce,
        bubble: isBubble,
        bubbleTriggered: false,
        bubbleTimer: 0,
        bubbleMax: 0.10,
        collapsed: false,
        fallVy: 0,
      };
      this.candles.push(candle);

      if (gap > 45) this._spawnGapArc(cursor, this.lastSurfaceY, candle.x, candle.topY);
      if (isBounce) this._spawnCoinRow(candle.x + candle.w * 0.35, nextY - 125, 3, 28);

      let spawnedObstacle = false;
      const effObsChance = Math.min(0.54, phase.obstacleChance + (day - 1) * 0.03);
      if (!isMoving && !isBounce && !isBubble && this.safeCandlesLeft <= 0 && w >= 110 && Math.random() < effObsChance) {
        spawnedObstacle = this._spawnObstacleForCandle(candle, endlessFeat, Math.min(5, day + 1), false);
      }

      this.nextPowerupIn--;
      if (this.nextPowerupIn <= 0) {
        this._spawnPowerup(candle, spawnedObstacle);
        // Rarer, balanced power-ups in Endless too!
        this.nextPowerupIn = 28 + Math.floor(Math.random() * 10);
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
          if (count > 0) this._spawnCoinRow(candle.x + 26, candle.topY - 30, count, 28);
        }
      }

      this.lastSurfaceY = nextY;
      cursor = candle.x + candle.w;
    }
  }

  /**
   * Spawns hazards strictly filtered by the current Chapter's enabled mechanics!
   * Ch.1: ONLY Wall (JUMP ↑) & Margin Call Laser (SLIDE ↓).
   * Ch.2+: Adds Bear Trap Spikes.
   * Ch.4+: Adds Flying Bear Drones (Stomp-Bounce!).
   */
  _spawnObstacleForCandle(candle, feat, chapterNum, inForkZone = false) {
    const rand = () => this.rng();
    // Safe leading-edge margin (>= 28px from candle left edge) so landings never clip unfairly!
    const safeMinX = candle.x + 28;
    const cx = Math.max(safeMinX + 24, candle.x + candle.w * 0.56);

    const pool = ['wall', 'glass_wall'];
    if (candle.w >= 115) pool.push('laser');
    if (feat.bearTraps) pool.push('spike');
    // Strict cooldown: at least 4 candles between any two Bear Drones (never bunched together!)
    if (feat.drones && !inForkZone && this.candleCount - this.lastDroneCandle >= 4) {
      pool.push('drone');
    }

    const pick = pool[Math.floor(rand() * pool.length)];

    if (pick === 'glass_wall') {
      const wallH = 48 + Math.min(14, chapterNum * 2);
      const gx = Math.max(safeMinX, cx - 14);
      this.obstacles.push({
        type: 'glass_wall',
        x: gx,
        y: candle.topY - wallH,
        w: 28,
        h: wallH,
        smashed: false,
      });
      this.collectibles.push({
        x: gx + 14,
        y: candle.topY - wallH - 34,
        r: 10,
        type: 'dividend',
        bobPhase: rand() * Math.PI * 2,
      });
      return true;
    }

    if (pick === 'laser') {
      const beamW = Math.min(72, candle.w * 0.48);
      const lx = Math.max(safeMinX, cx - beamW * 0.5);
      this.obstacles.push({
        type: 'laser',
        x: lx,
        y: candle.topY - 62,
        w: beamW,
        h: 24,
        smashed: false,
      });
      this._spawnCoinRow(lx + 8, candle.topY - 16, 3, 24);
      return true;
    }

    if (pick === 'wall') {
      const wallH = 46 + Math.min(18, chapterNum * 3);
      const wx = Math.max(safeMinX, cx - 12);
      this.obstacles.push({
        type: 'wall',
        x: wx,
        y: candle.topY - wallH,
        w: 24,
        h: wallH,
        smashed: false,
      });
      this.collectibles.push({
        x: wx + 12,
        y: candle.topY - wallH - 34,
        r: 10,
        type: 'dividend',
        bobPhase: rand() * Math.PI * 2,
      });
      return true;
    }

    if (pick === 'spike') {
      const sx = Math.max(safeMinX, cx - 15);
      this.obstacles.push({
        type: 'spike',
        x: sx,
        y: candle.topY - 22,
        w: 30,
        h: 22,
        smashed: false,
      });
      return true;
    }

    // Flying Bear Drone (Ch.4 & Ch.5! Strictly spaced!)
    this.lastDroneCandle = this.candleCount;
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

  _spawnCoinRow(startX, y, count, spacing, isBonusRoute = false) {
    for (let i = 0; i < count; i++) {
      this.collectibles.push({
        x: startX + i * spacing,
        y,
        r: 10,
        type: 'dividend',
        isBonusRoute,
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

  update(dt, worldSpeed, viewWidth, viewHeight, phase, day, bullRushActive, time, levelConfig = null, progress = 0, particles = null, sound = null) {
    const dx = worldSpeed * dt;
    this.scrollOffset += dx;

    for (let i = this.candles.length - 1; i >= 0; i--) {
      const c = this.candles[i];
      c.x -= dx;

      if (c.moving) {
        const prevTopY = c.topY;
        const offset = Math.sin(time * c.moveFreq + c.movePhase) * c.moveAmp;
        c.topY = c.baseTopY + offset;
        c.dy = c.topY - prevTopY;
        c.bullish = c.dy <= 0;
        c.wickTop = c.topY - (c.wickTopOffset || 20);
        c.wickBottom = c.topY + c.bodyH + (c.wickBotOffset || 26);
      }

      // Fragile 0.45s Bubble Candle countdown & shatter physics!
      if (c.bubble && c.bubbleTriggered && !c.collapsed) {
        c.bubbleTimer += dt;
        if (c.bubbleTimer >= c.bubbleMax) {
          c.collapsed = true;
          c.fallVy = 150;
          if (particles) {
            particles.burst(c.x + c.w * 0.5, c.topY + 12, '#00e5ff', 14, 210, 4);
            particles.addFloatingText(c.x + c.w * 0.5, c.topY - 12, 'POP!', '#b388ff', 0.9);
          }
          if (sound) {
            if (typeof sound.bubblePop === 'function') sound.bubblePop();
            else sound.closeCall();
          }
        }
      } else if (c.collapsed) {
        c.fallVy += 1100 * dt;
        c.topY += c.fallVy * dt;
        c.wickTop += c.fallVy * dt;
        c.wickBottom += c.fallVy * dt;
      }

      if (c.x + c.w < -160 || (c.collapsed && c.topY > viewHeight + 220)) {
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
      if (this.collectibles[i].x < -80) this.collectibles.splice(i, 1);
    }

    for (let i = this.powerups.length - 1; i >= 0; i--) {
      this.powerups[i].x -= dx;
      if (this.powerups[i].x < -80) this.powerups.splice(i, 1);
    }

    if (this.finishPalace) {
      this.finishPalace.flagX -= dx;
      this.finishPalace.palaceX -= dx;
    }

    this.ensureFilled(viewWidth, viewHeight, phase, day, worldSpeed, bullRushActive, levelConfig, progress);
  }

  findCandleUnder(x, tolerance = 14) {
    for (const c of this.candles) {
      if (c.collapsed) continue;
      if (x >= c.x - tolerance && x <= c.x + c.w + tolerance) {
        return c;
      }
    }
    return null;
  }

  findCandlesUnderRange(leftX, rightX) {
    const matches = [];
    for (const c of this.candles) {
      if (c.collapsed) continue;
      if (rightX >= c.x - 4 && leftX <= c.x + c.w + 4) {
        matches.push(c);
      }
    }
    return matches;
  }

  drawBackground(ctx, w, h, phase, time, levelConfig = null) {
    const ch = levelConfig ? getLevelChapter(levelConfig) : this.previewChapter;
    const theme = ch ? ch.theme : DEFAULT_THEME;

    // 1. Era-Dedicated Sky Gradient
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, theme.skyTop);
    bg.addColorStop(0.58, theme.skyMid);
    bg.addColorStop(1, theme.skyBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Horizon Glow
    ctx.fillStyle = levelConfig ? theme.horizonTint : phase.bgTint;
    ctx.fillRect(0, h * 0.35, w, h * 0.65);

    // Era-Specific Sky Landmarks (Distinct per Macro-Historical Period!)
    if (theme.style === 'art_deco') {
      // Ch.1 (1929–1969): Sweeping Golden Art Deco Searchlights across Manhattan!
      ctx.save();
      for (let b = 0; b < 3; b++) {
        const bx = w * (0.2 + b * 0.3);
        const angle = Math.sin(time * 0.55 + b * 2.1) * 0.38;
        ctx.save();
        ctx.translate(bx, h);
        ctx.rotate(angle);
        const beam = ctx.createLinearGradient(0, 0, 0, -h * 0.9);
        beam.addColorStop(0, 'rgba(255, 213, 79, 0.11)');
        beam.addColorStop(1, 'rgba(255, 213, 79, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(-95, -h * 0.9);
        ctx.lineTo(95, -h * 0.9);
        ctx.lineTo(18, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    } else if (theme.style === 'crt_monolith') {
      // Ch.2 (1973–1994): Iconic 1980s Synthwave Striped Retro Sun!
      ctx.save();
      const sunX = w * 0.52;
      const sunY = h * 0.44;
      const sunR = Math.min(w, h) * 0.16;
      const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
      sunGrad.addColorStop(0, 'rgba(255, 213, 79, 0.24)');
      sunGrad.addColorStop(0.55, 'rgba(255, 112, 67, 0.22)');
      sunGrad.addColorStop(1, 'rgba(233, 30, 99, 0.18)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.skyMid;
      for (let s = 0; s < 5; s++) {
        const sy = sunY + sunR * (0.1 + s * 0.17);
        ctx.fillRect(sunX - sunR, sy, sunR * 2, 2 + s * 1.4);
      }
      ctx.restore();
    } else if (theme.style === 'dotcom_glass') {
      // Ch.3 (1995–2008): Glowing Cyber Dot-Com Orbit Rings & "@" Network Nodes!
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.34, w * 0.28, h * 0.08, -0.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.34, w * 0.22, h * 0.06, 0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (theme.style === 'neon_billboard') {
      // Ch.4 (2010–2021): Distant Launching Moon Rockets & Glowing Crescent Moon!
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.18)';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.2, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.skyTop;
      ctx.beginPath();
      ctx.arc(w * 0.82 + 12, h * 0.2 - 6, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (theme.ambient === 'neural_aurora') {
      // Ch.5 (2022–2026): Quantum AI Neural Aurora & Constellation Lattice!
      ctx.save();
      ctx.globalAlpha = 0.18;
      const aur = ctx.createLinearGradient(0, h * 0.08, w, h * 0.42);
      aur.addColorStop(0, '#00e676');
      aur.addColorStop(0.5, '#00e5ff');
      aur.addColorStop(1, '#ffd54f');
      ctx.fillStyle = aur;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.25);
      for (let x = 0; x <= w; x += 80) {
        const y = h * 0.19 + Math.sin(x * 0.008 + time * 1.4) * 26;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.38);
      ctx.lineTo(0, h * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Twinkling stars
    ctx.save();
    for (let i = 0; i < this.stars.length; i++) {
      const st = this.stars[i];
      const sx = ((st.x - this.scrollOffset * 0.015) % w + w) % w;
      if (st.y > h * 0.45) continue;
      const a = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.2 + st.twinkle));
      ctx.fillStyle = `rgba(226, 240, 255, ${a.toFixed(2)})`;
      ctx.fillRect(sx, st.y, st.r * 1.6, st.r * 1.6);
    }
    ctx.restore();

    // Era Year Watermark
    if (levelConfig) {
      ctx.save();
      ctx.font = `900 ${w < 680 ? 72 : 120}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(levelConfig.year, w * 0.5, h * 0.36);
      ctx.restore();
    }

    // 2. Far Era Skyline Layer (Art Deco stepped crowns, 80s Twin Towers, glass towers, quantum spires!)
    ctx.save();
    const farSpan = 2100;
    const farShift = (this.scrollOffset * 0.04) % farSpan;
    ctx.fillStyle = theme.farColor;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.skylineFar.length; i++) {
        const b = this.skylineFar[i];
        const bx = b.x - farShift + pass * farSpan;
        if (bx + b.w < -20 || bx > w + 20) continue;
        const top = h - b.h - 20;
        ctx.fillRect(bx, top, b.w, b.h + 20);
        if (theme.style === 'art_deco' && b.stepped) {
          ctx.fillRect(bx + b.w * 0.18, top - 16, b.w * 0.64, 16);
          ctx.fillRect(bx + b.w * 0.36, top - 30, b.w * 0.28, 14);
        }
        if (b.spire > 0) {
          ctx.fillRect(bx + b.w * 0.5 - 2, top - b.spire, 4, b.spire);
          ctx.fillStyle = theme.style === 'quantum_spires' ? '#00e676' : 'rgba(255, 61, 90, 0.72)';
          ctx.fillRect(bx + b.w * 0.5 - 2, top - b.spire - 4, 4, 4);
          ctx.fillStyle = theme.farColor;
        }
      }
    }
    ctx.restore();

    // 3. Near Era Skyline Layer with Theme-Colored Windows & Rooftop Accents
    ctx.save();
    const skySpan = 2250;
    const skyShift = (this.scrollOffset * 0.09) % skySpan;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.skyline.length; i++) {
        const b = this.skyline[i];
        const bx = b.x - skyShift + pass * skySpan;
        if (bx + b.w < -20 || bx > w + 20) continue;
        const by = h - b.h - 28;
        ctx.fillStyle = theme.nearColor;
        ctx.fillRect(bx, by, b.w, b.h + 28);
        ctx.fillStyle = theme.rimColor;
        ctx.fillRect(bx, by, b.w, 2.5);

        if (theme.style === 'quantum_spires') {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 230, 118, 0.24)' : 'rgba(0, 229, 255, 0.22)';
          ctx.fillRect(bx + b.w * 0.5 - 1.5, by + 6, 3, b.h - 14);
        }

        if (theme.style === 'neon_billboard' && b.sign) {
          ctx.fillStyle = 'rgba(179, 136, 255, 0.22)';
          ctx.strokeStyle = 'rgba(216, 180, 254, 0.55)';
          ctx.lineWidth = 1.2;
          ctx.fillRect(bx + 6, by - 16, b.w - 12, 13);
          ctx.strokeRect(bx + 6, by - 16, b.w - 12, 13);
          ctx.fillStyle = '#f0abfc';
          ctx.font = '800 8px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(b.sign, bx + b.w * 0.5, by - 7);
        }

        let idx = 0;
        for (let r = 0; r < b.winRows; r++) {
          for (let c = 0; c < b.winCols; c++) {
            const flag = b.litMask[idx++];
            if (!flag) continue;
            ctx.fillStyle = flag === 1 ? theme.winWarm : theme.winCool;
            ctx.globalAlpha = 0.22;
            ctx.fillRect(bx + 7 + c * 11, by + 10 + r * 15, 5, 7);
          }
        }
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();

    // 4. Era-Specific Ambient Motion Layer
    ctx.save();
    if (theme.ambient === 'ticker_tape') {
      ctx.fillStyle = 'rgba(255, 213, 79, 0.16)';
      for (let i = 0; i < this.ambientProps.length; i++) {
        const p = this.ambientProps[i];
        const px = ((p.x - this.scrollOffset * 0.16) % w + w) % w;
        const py = ((p.y + time * p.speed * 0.45) % (h * 0.85));
        ctx.fillRect(px, py, p.size * 1.4, 2.5);
      }
    } else if (theme.ambient === 'crt_scan') {
      ctx.fillStyle = 'rgba(255, 112, 67, 0.03)';
      for (let y = 0; y < h; y += 6) {
        ctx.fillRect(0, y, w, 2);
      }
    } else if (theme.ambient === 'data_packets') {
      ctx.fillStyle = 'rgba(0, 229, 255, 0.22)';
      for (let i = 0; i < this.ambientProps.length; i++) {
        const p = this.ambientProps[i];
        const px = ((p.x - this.scrollOffset * 0.12) % w + w) % w;
        const py = h - ((p.y + time * p.speed * 1.3) % h);
        ctx.fillRect(px, py, 3, p.size);
      }
    } else if (theme.ambient === 'rocket_sparks') {
      for (let i = 0; i < this.ambientProps.length; i++) {
        const p = this.ambientProps[i];
        const px = ((p.x - this.scrollOffset * 0.18 + Math.sin(time * 2 + p.phase) * 18) % w + w) % w;
        const py = h - ((p.y + time * p.speed * 1.5) % h);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(240, 171, 252, 0.28)' : 'rgba(255, 213, 79, 0.26)';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // 5. Financial Terminal Grid (Full-Width — Right Price Bar Removed!)
    const gridSize = 56;
    const offsetX = -(this.scrollOffset * 0.5) % gridSize;
    ctx.strokeStyle = theme.gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = offsetX; x < w; x += gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // 6. Smooth 20-EMA Ribbon (lower path only!)
    if (this.candles.length > 2) {
      ctx.save();
      ctx.strokeStyle = theme.emaColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < this.candles.length; i++) {
        const c = this.candles[i];
        if (c.isUpperPath || c.collapsed) continue;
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

    // 7. Bottom Volume Histogram
    ctx.save();
    for (let i = 0; i < this.candles.length; i++) {
      const c = this.candles[i];
      if (c.isUpperPath || c.collapsed) continue;
      if (c.x + c.w < -20) continue;
      if (c.x > w + 20) break;
      const vh = c.volume * 58;
      ctx.fillStyle = c.bullish ? 'rgba(0, 230, 118, 0.13)' : 'rgba(255, 61, 90, 0.13)';
      ctx.fillRect(c.x + 4, h - vh, Math.max(8, c.w - 8), vh);
    }
    ctx.restore();

    // 8. Liquidation Floor Warning Line (Full-Width!)
    const liqY = h - 22;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 61, 90, 0.45)';
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, liqY);
    ctx.lineTo(w, liqY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 61, 90, 0.58)';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillText('▼ MARGIN LIQUIDATION FLOOR ▼', 14, liqY - 5);
    ctx.restore();
  }

  drawWorld(ctx, time, viewWidth = 1600) {
    // 1. Draw Cel-Shaded Candlesticks (Normal, Live Moving, 0.45s Bubble, Bounce Pad, & High Split-Path!)
    for (let i = 0; i < this.candles.length; i++) {
      const c = this.candles[i];
      if (c.x + c.w < -40) continue;
      if (c.x > viewWidth + 60) break;

      const isBull = c.bullish;
      const shakeX = c.bubble && c.bubbleTriggered && !c.collapsed ? Math.sin(time * 95) * 3.5 : 0;
      const drawX = c.x + shakeX;
      const centerX = drawX + c.w * 0.5;

      ctx.save();
      if (c.collapsed) ctx.globalAlpha = 0.42;

      if (c.bubble) {
        // FRAGILE 0.45s "BUBBLE" CANDLE (Translucent Cyan/Violet Glass with Crack Warning!)
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(centerX, c.wickTop);
        ctx.lineTo(centerX, c.wickBottom);
        ctx.stroke();
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(centerX, c.wickTop);
        ctx.lineTo(centerX, c.wickBottom);
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(drawX, c.topY, c.w, c.bodyH, 7);
        ctx.fillStyle = c.bubbleTriggered ? 'rgba(255, 64, 129, 0.85)' : 'rgba(0, 212, 255, 0.72)';
        ctx.fill();

        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(124, 77, 255, 0.42)';
        ctx.fillRect(drawX + c.w * 0.65, c.topY, c.w * 0.38, c.bodyH);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.fillRect(drawX + 6, c.topY + 6, 8, Math.max(12, c.bodyH - 18));
        ctx.fillStyle = '#e0f7fa';
        ctx.fillRect(drawX, c.topY, c.w, 5);

        // Fracture crack lines when stepped on!
        if (c.bubbleTriggered) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(centerX - 18, c.topY + 2);
          ctx.lineTo(centerX - 4, c.topY + 22);
          ctx.lineTo(centerX + 16, c.topY + 38);
          ctx.moveTo(centerX + 20, c.topY + 4);
          ctx.lineTo(centerX + 4, c.topY + 26);
          ctx.stroke();
        }
        ctx.restore();

        ctx.strokeStyle = '#e0f7fa';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([7, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Countdown collapse bar along top surface!
        if (c.bubbleTriggered && !c.collapsed) {
          const rem = Math.max(0, 1 - c.bubbleTimer / c.bubbleMax);
          ctx.fillStyle = '#ffd54f';
          ctx.fillRect(drawX + 4, c.topY + 3, (c.w - 8) * rem, 4);
        }

        ctx.fillStyle = '#070c17';
        ctx.font = '900 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(c.bubbleTriggered ? 'CRACKING!' : '◌ BUBBLE ◌', centerX, c.topY + 20);
      } else if (c.isUpperPath) {
        // HIGH SKY-ROUTE SPLIT-PATH PLATFORM (Golden-Rimmed Floating Sky Candle!)
        ctx.beginPath();
        ctx.roundRect(drawX, c.topY, c.w, c.bodyH, 7);
        ctx.fillStyle = '#7c3aed';
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = '#5b21b6';
        ctx.fillRect(drawX, c.topY + c.bodyH * 0.55, c.w, c.bodyH * 0.5);
        ctx.fillStyle = '#ffd54f';
        ctx.fillRect(drawX, c.topY, c.w, 5);
        ctx.restore();
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('★ HIGH ROUTE ★', centerX, c.topY + 19);
      } else {
        // Standard / Live Moving / Squeeze Bounce Cel-Shaded Candle
        const mainColor = isBull ? '#00e676' : '#ff3d5a';
        const darkColor = isBull ? '#009e52' : '#c41c38';
        const rimColor = isBull ? '#a8ffcf' : '#ff9eb0';

        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(centerX, c.wickTop);
        ctx.lineTo(centerX, c.wickBottom);
        ctx.stroke();

        ctx.strokeStyle = mainColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, c.wickTop);
        ctx.lineTo(centerX, c.wickBottom);
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(drawX, c.topY, c.w, c.bodyH, 5);
        ctx.fillStyle = mainColor;
        ctx.fill();

        ctx.save();
        ctx.clip();
        ctx.fillStyle = darkColor;
        ctx.fillRect(drawX + c.w * 0.68, c.topY, c.w * 0.34, c.bodyH);
        ctx.fillRect(drawX, c.topY + c.bodyH * 0.72, c.w, c.bodyH * 0.3);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(drawX + 5, c.topY + 8, 6, Math.max(12, c.bodyH - 22));
        ctx.fillStyle = rimColor;
        ctx.fillRect(drawX, c.topY, c.w, 5);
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
          ctx.roundRect(centerX - 32, c.topY - 7, 64, 10, 4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#070c17';
          ctx.font = '900 8px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(c.forkEntry ? '▲ HIGH PATH ▲' : '▲ SQUEEZE ▲', centerX, c.topY + 1);
        }
      }
      ctx.restore();
    }

    // 2. Collectibles
    for (let i = 0; i < this.collectibles.length; i++) {
      const item = this.collectibles[i];
      if (item.x < -30 || item.x > viewWidth + 40) continue;

      const bob = Math.sin(time * 5 + item.bobPhase) * 4;
      ctx.save();
      ctx.translate(item.x, item.y + bob);

      if (item.type === 'stock') {
        drawStockMedallion(ctx, item.symbol, 26, time, false);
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

    // 3. Power-Ups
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

    // 4. Obstacles — Unmistakable Color Language:
    //    ARMORED RED STEEL + GOLD STRIPES = UNBREAKABLE (MUST JUMP ↑ / SLIDE ↓)
    //    CRACKED ELECTRIC CYAN GLOW + ⚡ = BREAKABLE WITH DASH ⚡ (Bonus Cash!)
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      if (o.x + o.w < -40 || o.x > viewWidth + 60) continue;

      ctx.save();
      if (o.type === 'wall') {
        // UNBREAKABLE ARMORED RED STEEL WALL (MUST JUMP ↑)
        ctx.fillStyle = '#1e0810';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 4);
        ctx.fill();
        ctx.stroke();

        // Heavy red-and-black diagonal steel hazard stripes
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(o.x + 2, o.y + 6, o.w - 4, o.h - 8, 2);
        ctx.clip();
        ctx.fillStyle = '#d50032';
        ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.fillStyle = '#240710';
        for (let sy = -o.w; sy < o.h + o.w; sy += 12) {
          ctx.beginPath();
          ctx.moveTo(o.x, o.y + sy);
          ctx.lineTo(o.x + o.w, o.y + sy - 10);
          ctx.lineTo(o.x + o.w, o.y + sy - 4);
          ctx.lineTo(o.x, o.y + sy + 6);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Reinforced steel top bumper & bolts (reads "solid, cannot dash through!")
        ctx.fillStyle = '#fbbf24';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 1.8;
        ctx.fillRect(o.x - 2, o.y, o.w + 4, 6);
        ctx.strokeRect(o.x - 2, o.y, o.w + 4, 6);
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(o.x + 4, o.y + o.h - 5, 1.8, 0, Math.PI * 2);
        ctx.arc(o.x + o.w - 4, o.y + o.h - 5, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Crisp high-contrast JUMP ↑ pill (larger & unmistakable on mobile!)
        const cx = o.x + o.w * 0.5;
        ctx.fillStyle = '#070c17';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 26, o.y - 24, 52, 17, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = '900 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JUMP ↑', cx, o.y - 15.5);
      } else if (o.type === 'glass_wall') {
        // DASH-BREAKABLE CRACKED ELECTRIC CYAN GLASS BARRIER (⚡ DASH TO SHATTER!)
        const pulse = 0.65 + 0.35 * Math.sin(time * 12);
        ctx.fillStyle = `rgba(0, 229, 255, ${0.18 + pulse * 0.14})`;
        ctx.beginPath();
        ctx.roundRect(o.x - 4, o.y - 4, o.w + 8, o.h + 6, 8);
        ctx.fill();

        // Translucent glowing cyan energy glass body
        const gGrad = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h);
        gGrad.addColorStop(0, 'rgba(125, 249, 255, 0.88)');
        gGrad.addColorStop(0.5, 'rgba(0, 212, 255, 0.72)');
        gGrad.addColorStop(1, 'rgba(14, 116, 144, 0.85)');
        ctx.fillStyle = gGrad;
        ctx.strokeStyle = '#e0f7ff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 5);
        ctx.fill();
        ctx.stroke();

        // Prominent jagged white fracture cracks (classic "break me!" arcade visual)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(o.x + 4, o.y + 8);
        ctx.lineTo(o.x + o.w * 0.55, o.y + o.h * 0.36);
        ctx.lineTo(o.x + o.w - 4, o.y + o.h * 0.25);
        ctx.moveTo(o.x + o.w * 0.55, o.y + o.h * 0.36);
        ctx.lineTo(o.x + o.w * 0.35, o.y + o.h * 0.72);
        ctx.lineTo(o.x + o.w - 5, o.y + o.h - 6);
        ctx.stroke();

        // Big glowing lightning icon in center
        const cx = o.x + o.w * 0.5;
        ctx.fillStyle = '#070c17';
        ctx.font = '900 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚡', cx, o.y + o.h * 0.52);

        // Crisp glowing CYAN "⚡ DASH" pill (larger & unmistakable!)
        ctx.fillStyle = '#041926';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 28, o.y - 24, 56, 17, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#7df9ff';
        ctx.font = '900 10px "JetBrains Mono", monospace';
        ctx.fillText('⚡ DASH', cx, o.y - 15.5);
      } else if (o.type === 'laser') {
        // UNBREAKABLE ARMORED CRIMSON MARGIN BEAM (MUST SLIDE ↓)
        ctx.fillStyle = '#1f060e';
        ctx.strokeStyle = '#ff2a4d';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 5);
        ctx.fill();
        ctx.stroke();
        // Steel end clamps
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(o.x - 2, o.y + 2, 5, o.h - 4);
        ctx.fillRect(o.x + o.w - 3, o.y + 2, 5, o.h - 4);
        // Pulsing red plasma beam underside + clear SLIDE ↓ badge!
        ctx.fillStyle = '#ff1744';
        ctx.fillRect(o.x + 5, o.y + o.h - 6, o.w - 10, 4);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLIDE ↓', o.x + o.w * 0.5, o.y + 9.5);
        // Subtle downward guide arrow under laser so player sees clearance lane immediately
        ctx.fillStyle = 'rgba(255, 214, 221, 0.75)';
        ctx.font = '900 11px sans-serif';
        ctx.fillText('▼', o.x + o.w * 0.5, o.y + o.h + 9);
      } else if (o.type === 'spike') {
        // DASH-BREAKABLE ELECTRIFIED CYAN BEAR TRAP (⚡ DASH OR JUMP!)
        const cx = o.x + o.w * 0.5;
        ctx.fillStyle = 'rgba(0, 229, 255, 0.20)';
        ctx.beginPath();
        ctx.roundRect(o.x - 4, o.y - 4, o.w + 8, o.h + 6, 6);
        ctx.fill();

        ctx.fillStyle = '#0e293b';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2;
        ctx.fillRect(o.x, o.y + o.h - 6, o.w, 6);
        ctx.strokeRect(o.x, o.y + o.h - 6, o.w, 6);

        const spikes = 3;
        const sw = o.w / spikes;
        for (let s = 0; s < spikes; s++) {
          ctx.fillStyle = '#00e5ff';
          ctx.strokeStyle = '#070c17';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(o.x + s * sw + 1, o.y + o.h - 5);
          ctx.lineTo(o.x + s * sw + sw * 0.5, o.y);
          ctx.lineTo(o.x + (s + 1) * sw - 1, o.y + o.h - 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        // Crisp CYAN "⚡ DASH" pill above trap (bigger & super legible!)
        ctx.fillStyle = '#041926';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(cx - 27, o.y - 22, 54, 16, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#7df9ff';
        ctx.font = '900 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚡ DASH', cx, o.y - 14);
      } else if (o.type === 'drone') {
        const cx = o.x + o.w * 0.5;
        const cy = o.y + o.h * 0.5;
        const wingFlap = Math.sin(time * 24 + o.phase) * 5;
        const rotorW = 14 + Math.sin(time * 40) * 6;

        // Glowing cyan dash-breakable target aura
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, o.w * 0.68, o.h * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, o.y);
        ctx.lineTo(cx, o.y - 6);
        ctx.stroke();
        ctx.strokeStyle = '#00e676';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(cx - rotorW, o.y - 6);
        ctx.lineTo(cx + rotorW, o.y - 6);
        ctx.stroke();

        ctx.fillStyle = '#00d4ff';
        ctx.strokeStyle = '#070c17';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + 2, cy);
        ctx.lineTo(cx + 19, cy - 9 + wingFlap);
        ctx.lineTo(cx + 15, cy + 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#1a1026';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ff3d5a';
        ctx.beginPath();
        ctx.arc(o.x + 6, o.y + 1, 4, 0, Math.PI * 2);
        ctx.arc(o.x + o.w - 6, o.y + 1, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ff1744';
        ctx.beginPath();
        ctx.roundRect(o.x + 3, o.y + 6, 12, 7, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(o.x + 5, o.y + 8, 3, 2);

        // Clear dual badge pill: ⚡ DASH · ↓ STOMP
        ctx.fillStyle = '#041926';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(cx - 42, o.y + o.h + 4, 84, 14, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#7df9ff';
        ctx.font = '900 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚡DASH · ↓STOMP', cx, o.y + o.h + 11);
      }
      ctx.restore();
    }

    // 5. Grand Wall Street Castle
    if (this.finishPalace && this.finishPalace.flagX < viewWidth + 120) {
      this._drawFinishPalace(ctx, this.finishPalace, time);
    }
  }

  _drawFinishPalace(ctx, fp, time) {
    ctx.save();
    const { flagX, palaceX, y, w, h, year, flagRaise } = fp;
    const ink = '#090f1d';
    ctx.lineJoin = 'round';

    const poleH = 200;
    ctx.fillStyle = '#ffca28';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.fillRect(flagX - 4, y - poleH, 8, poleH);
    ctx.strokeRect(flagX - 4, y - poleH, 8, poleH);

    ctx.fillStyle = '#ffe082';
    ctx.beginPath();
    ctx.arc(flagX, y - poleH - 8, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(flagX - 14, y - 14, 28, 14, 3);
    ctx.fill();
    ctx.stroke();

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

    const bodyTop = y - h + 58;
    const bodyH = h - 80;

    const towerW = 30;
    const towerH = 148;
    for (const tx of [palaceX - 18, palaceX + w - towerW + 18]) {
      ctx.fillStyle = '#364b6e';
      ctx.fillRect(tx, y - towerH, towerW, towerH - 12);
      ctx.fillStyle = '#22314a';
      ctx.fillRect(tx + towerW * 0.6, y - towerH, towerW * 0.4, towerH - 12);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(tx, y - towerH, towerW, towerH - 12);

      ctx.fillStyle = '#ffca28';
      for (let b = 0; b < 3; b++) {
        ctx.fillRect(tx + b * 11, y - towerH - 9, 8, 9);
        ctx.strokeRect(tx + b * 11, y - towerH - 9, 8, 9);
      }

      ctx.fillStyle = '#ffca28';
      ctx.beginPath();
      ctx.roundRect(tx + 9, y - towerH + 22, 12, 18, [6, 6, 1, 1]);
      ctx.fill();
      ctx.stroke();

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

    ctx.fillStyle = '#283956';
    ctx.fillRect(palaceX, bodyTop, w, bodyH);
    ctx.fillStyle = '#19253b';
    ctx.fillRect(palaceX + w * 0.72, bodyTop, w * 0.28, bodyH);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(palaceX, bodyTop, w, bodyH);

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(palaceX - 16, y - 12, w + 32, 12);
    ctx.strokeRect(palaceX - 16, y - 12, w + 32, 12);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(palaceX - 8, y - 22, w + 16, 10);
    ctx.strokeRect(palaceX - 8, y - 22, w + 16, 10);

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

    const colPositions = [12, 42, 72, w - 86, w - 56, w - 26];
    for (const cx of colPositions) {
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(palaceX + cx, bodyTop + 6, 14, bodyH - 6);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(palaceX + cx + 9, bodyTop + 6, 5, bodyH - 6);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(palaceX + cx, bodyTop + 6, 14, bodyH - 6);
      ctx.fillStyle = '#ffca28';
      ctx.fillRect(palaceX + cx - 2, bodyTop + 2, 18, 6);
      ctx.strokeRect(palaceX + cx - 2, bodyTop + 2, 18, 6);
    }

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

    ctx.fillStyle = '#152238';
    ctx.beginPath();
    ctx.moveTo(palaceX + 12, pedBaseY - 7);
    ctx.lineTo(palaceX + w * 0.5, pedPeakY + 14);
    ctx.lineTo(palaceX + w - 12, pedBaseY - 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffd54f';
    ctx.font = '900 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WALL ST', palaceX + w * 0.5, pedBaseY - 21);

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
