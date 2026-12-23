import { SoundEngine } from './audio.js?v=25';
import { BOSS_PRESETS, GiantBearBoss } from './boss.js?v=25';
import { Broker } from './broker.js?v=25';
import { drawInvestorCelShaded, getInvestorById, INVESTORS, renderInvestorFaceIcon, renderInvestorPortrait } from './investors.js?v=25';
import { CHAPTERS, getChapterById, getChapterLevels, getDailyChallengeLevel, getLevelChapter, HISTORICAL_LEVELS } from './levels.js?v=25';
import { LiveTickerFeed } from './liveTicker.js?v=25';
import { MARKET_PHASES, MarketWorld, POWERUP_TYPES } from './market.js?v=25';
import { ParticleSystem } from './particles.js?v=25';
import { renderStockMedallionCanvas, STOCK_LIST } from './stocks.js?v=25';

const TUTORIAL_PAGES = [
  {
    items: [
      { icon: '⬆️', title: 'Jump & Double Jump', text: 'Tap / Swipe Up (or SPACE / W / ↑) to leap over gaps and Red Walls. Tap again mid-air for a Double Jump flip!' },
      { icon: '⬇️', title: 'Slide & Fast-Fall', text: 'Hold SLIDE / Swipe Down (or S / ↓) to slide cleanly under red Margin Call beams. Press in mid-air to drop fast!' },
      { icon: '⚡', title: 'Air Dash (Buy the Dip)', text: 'Press DASH / Swipe Right (or SHIFT / D) for a horizontal burst across wide gaps or to smash flying Bear Drones.' },
      { icon: '❤️', title: 'Leverage & Lives', text: 'Pick 1x CASH (3♥), 2x MARGIN (2♥ · 1.2x$), or 5x DEGEN (1♥ · 1.4x$) before any run!' },
    ],
  },
  {
    items: [
      { icon: '🏛️', title: 'Ch.1–2: Basics & Live Bars', text: 'Ch.1 teaches Walls (JUMP ↑) & Margin Calls (SLIDE ↓). Ch.2 introduces ▲ LIVE ▼ Moving Candles & Steel Bear Traps!' },
      { icon: '🫧', title: 'Ch.3: 0.45s Bubble Candles', text: 'Glassy cyan BUBBLE candles crack and collapse 0.45s after you land — keep moving! Bounce skyward on ▲ SQUEEZE ▲ pads!' },
      { icon: '🤖', title: 'Ch.4: Drones & Split Paths', text: 'Stomp on top of flying Bear Drones to bounce & recharge Double Jump! Ride ▲ HIGH PATH ▲ forks for extra loot!' },
      { icon: '🚀', title: 'Ch.5: AI Super-Cycle', text: 'Full mix of every Wall Street mechanic at apex speed across 6 high-octane 2022–2026 stages!' },
    ],
  },
  {
    items: [
      { icon: '🐂', title: 'Bull Rush & Stop-Loss', text: 'Bull Rush smashes every obstacle! Stop-Loss Shield absorbs 1 hit or rescues you from falling without losing a life.' },
      { icon: '🧲', title: 'QE Magnet & Diamond Hands', text: 'QE Magnet pulls nearby Dividends & Alpha Gems straight to you. Diamond Hands boosts payout (1.85x) & speeds up Dash!' },
      { icon: '☕', title: 'Espresso Shot', text: 'Slow-motion hyper-focus with a 1.35x score boost — lifesaver during Flash Crashes and Boss gauntlets!' },
      { icon: '🔥', title: 'TO THE MOON Fever', text: 'Collect Dividends and score CLOSE CALL! near-misses to hit 100% Fever for invincible 2x overdrive!' },
    ],
  },
  {
    items: [
      { icon: '👹', title: '5 Unique Chapter Bosses', text: 'Every Chapter ends with a dedicated era Boss (Iron Bear 1929 → Singularity Apex Bear)! Dodge Put Bombs & Margin Swipes to reach the Castle!' },
      { icon: '⭐', title: 'Unlock Chapters with ★ or Medallions', text: 'Ch.1 is open immediately. Unlock Ch.2 at 8 ★ or 10 Medallions — replay for 3-Star mastery or hunt Stock Medallions!' },
      { icon: '★', title: '45 Iconic Stock Medallions', text: 'Every level hides 3 era-authentic Stock Medallions (GE, AAPL, AMZN, GME, NVDA...). View your collection in ★ VAULT!' },
      { icon: '👻', title: 'Time Trial Ghost Runs', text: 'Toggle ⏱️ GHOST: ON to race your personal-best translucent ghost across any of the 30 deterministic stages!' },
    ],
  },
  {
    items: [
      { icon: '🏦', title: 'Hedge Fund Vault & Shop', text: 'Every dollar earned banks into your Vault! Upgrade Dividend Yield, Magnet, Bull Rush, Dash & Fever in 🏦 SHOP.' },
      { icon: '👔', title: '10-Investor Career Ladder', text: 'Start as the Intern and unlock 9 legendary Wall Street icons up to the $20M Warren!' },
      { icon: '📅', title: 'Live Ticker & Daily Run', text: 'Real keyless market quotes scroll at the top (auto-switches to authentic historical crashes during Campaign eras!).' },
      { icon: '📸', title: 'Shareable P&L Card', text: 'Click SHARE P&L after any run to save a crisp Wall Street Brokerage Statement PNG.' },
    ],
  },
];

const STORAGE_BEST_KEY = 'candle_run_best_portfolio_v1';
const STORAGE_INVESTOR_KEY = 'bull_run_investor_v2';
const STORAGE_COMPLETED_KEY = 'candle_run_completed_levels_v1';
const STORAGE_STARS_KEY = 'candle_run_stars_v1';
const STORAGE_LB_ENDLESS_KEY = 'candle_run_lb_endless_v1';
const STORAGE_LB_LEVELS_KEY = 'candle_run_lb_levels_v1';
const STORAGE_VAULT_KEY = 'bull_run_vault_v1';
const STORAGE_UPGRADES_KEY = 'bull_run_upgrades_v1';
const STORAGE_UNLOCKED_KEY = 'bull_run_unlocked_v2';
const STORAGE_DAILY_KEY = 'bull_run_daily_v1';
const STORAGE_ONBOARD_KEY = 'bull_run_onboarded_v1';
const STORAGE_ACH_KEY = 'bull_run_achievements_v1';
const STORAGE_STOCKS_KEY = 'bull_run_stocks_v1';
const STORAGE_GHOSTS_KEY = 'bull_run_ghosts_v1';

const SHOP_UPGRADES = [
  { id: 'yield', icon: '💰', name: 'Dividend Yield', desc: '+15% dividend & alpha value', baseCost: 150000, maxLvl: 5 },
  { id: 'magnet', icon: '🧲', name: 'QE Magnet', desc: '+1.5s magnet & wider pull', baseCost: 120000, maxLvl: 5 },
  { id: 'bull', icon: '🐂', name: 'Bull Rush', desc: '+1.2s unstoppable surge', baseCost: 160000, maxLvl: 5 },
  { id: 'dash', icon: '⚡', name: 'Dip Dash', desc: 'Faster Dash recharge', baseCost: 140000, maxLvl: 5 },
  { id: 'fever', icon: '🚀', name: 'Fever Surge', desc: '+15% faster Fever charge', baseCost: 180000, maxLvl: 5 },
];

const ACHIEVEMENTS = [
  { id: 'first_trade', icon: '💵', name: 'First Trade', desc: 'Collect 10 Dividends in a run', tier: 'EASY', reward: 5000 },
  { id: 'wall_breaker', icon: '🧱', name: 'Wall Breaker', desc: 'Smash 3 obstacles in a run', tier: 'EASY', reward: 8000 },
  { id: 'close_shave', icon: '⚡', name: 'Close Shave', desc: 'Score 3 Close Calls in a run', tier: 'EASY', reward: 10000 },
  { id: 'to_the_moon', icon: '🚀', name: 'To The Moon!', desc: 'Trigger TO THE MOON Fever', tier: 'EASY', reward: 12000 },
  { id: 'history_maker', icon: '🏰', name: 'History Maker', desc: 'Clear any Historical Era', tier: 'MEDIUM', reward: 20000 },
  { id: 'flawless_era', icon: '⭐', name: 'Flawless Trader', desc: 'Earn 3 Stars on any Era', tier: 'MEDIUM', reward: 35000 },
  { id: 'daily_grinder', icon: '📅', name: 'Daily Grinder', desc: 'Clear a Daily Market Challenge', tier: 'MEDIUM', reward: 40000 },
  { id: 'six_figures', icon: '💼', name: 'Six-Figure Run', desc: 'Hit $100,000 in a single run', tier: 'MEDIUM', reward: 50000 },
  { id: 'fund_manager', icon: '👔', name: 'Fund Manager', desc: 'Unlock 5 Investors', tier: 'HARD', reward: 100000 },
  { id: 'millionaire', icon: '💎', name: 'Millionaire Sprint', desc: 'Hit $1,000,000 in a single run', tier: 'HARD', reward: 250000 },
  { id: 'century_master', icon: '👑', name: 'Century Master', desc: 'Clear all 30 Levels (5 Chapters)', tier: 'LEGEND', reward: 500000 },
  { id: 'oracle_omaha', icon: '🐂', name: 'Oracle of Omaha', desc: 'Unlock Warren ($20M)', tier: 'LEGEND', reward: 1000000 },
];

const DEFAULT_TICKERS = [
  { sym: 'SPY', price: 598.42, chg: '+1.42%' },
  { sym: 'NVDA', price: 148.90, chg: '+4.85%' },
  { sym: 'AAPL', price: 241.15, chg: '+0.94%' },
  { sym: 'TSLA', price: 389.20, chg: '-2.61%' },
  { sym: 'MSFT', price: 452.70, chg: '+1.18%' },
  { sym: 'GME', price: 34.50, chg: '+18.40%' },
  { sym: 'BTC', price: 104250, chg: '+3.72%' },
  { sym: 'AMZN', price: 226.80, chg: '+1.65%' },
  { sym: 'VIX', price: 19.40, chg: '+8.12%' },
  { sym: 'GOLD', price: 2714.0, chg: '+0.55%' },
];

class CandleRunGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.sound = new SoundEngine();
    this.broker = new Broker();
    this.market = new MarketWorld();
    this.particles = new ParticleSystem();
    this.boss = new GiantBearBoss();

    // Persistent selections & progression — starts as Intern!
    this.selectedInvestorId = localStorage.getItem(STORAGE_INVESTOR_KEY) || 'intern';
    this.selectedMode = 'campaign'; // 'campaign' | 'daily' | 'endless'
    this.selectedTab = 'campaign';  // 'campaign' | 'endless' | 'daily' | 'shop' | 'vault' | 'leaderboard'
    this.selectedChapterId = 1;
    this.selectedVaultSubtab = 'medallions';
    this.selectedGalleryChapter = 0; // 0 = All, 1..5 = Chapter filter
    this.selectedLevelId = 1;
    this.completedLevels = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED_KEY) || '[]'));
    this.levelStars = JSON.parse(localStorage.getItem(STORAGE_STARS_KEY) || '{}');
    this.lbEndless = JSON.parse(localStorage.getItem(STORAGE_LB_ENDLESS_KEY) || '[]');
    this.lbLevels = JSON.parse(localStorage.getItem(STORAGE_LB_LEVELS_KEY) || '{}');
    const rawVault = Number(localStorage.getItem(STORAGE_VAULT_KEY));
    this.vault = Number.isFinite(rawVault) && rawVault > 0 ? Math.floor(rawVault) : 0;
    localStorage.setItem(STORAGE_VAULT_KEY, String(this.vault));
    this.upgrades = JSON.parse(localStorage.getItem(STORAGE_UPGRADES_KEY) || '{"yield":0,"magnet":0,"bull":0,"dash":0,"fever":0}');
    this.unlockedInvestors = new Set(JSON.parse(localStorage.getItem(STORAGE_UNLOCKED_KEY) || '["intern"]'));
    this.unlockedAch = new Set(JSON.parse(localStorage.getItem(STORAGE_ACH_KEY) || '[]'));
    this.collectedStocks = new Set(JSON.parse(localStorage.getItem(STORAGE_STOCKS_KEY) || '[]'));
    this.savedGhosts = JSON.parse(localStorage.getItem(STORAGE_GHOSTS_KEY) || '{}');
    this.runStocks = new Set();
    this.timeTrialMode = false;
    this.runTimer = 0;
    this.ghostRecordTimer = 0;
    this.currentGhostSamples = [];
    this.activeGhost = null;
    this.dailyRecord = JSON.parse(localStorage.getItem(STORAGE_DAILY_KEY) || '{}');
    this.hasOnboarded = localStorage.getItem(STORAGE_ONBOARD_KEY) === '1';
    this.onboardTimer = 0;
    this.achToastTimer = 0;
    this.closeCallsInRun = 0;

    if (!this.unlockedInvestors.has(this.selectedInvestorId)) {
      this.selectedInvestorId = 'intern';
    }
    this.broker.setInvestor(getInvestorById(this.selectedInvestorId));

    // DOM elements
    this.elHud = document.getElementById('hud');
    this.elScore = document.getElementById('hud-score');
    this.elCombo = document.getElementById('hud-combo');
    this.elDistance = document.getElementById('hud-distance');
    this.elPhaseCard = document.getElementById('phase-card');
    this.elPhase = document.getElementById('hud-phase');
    this.elDay = document.getElementById('hud-day');
    this.elBest = document.getElementById('hud-best');
    this.elDashFill = document.getElementById('dash-bar-fill');
    this.elFeverCard = document.getElementById('fever-card');
    this.elFeverFill = document.getElementById('fever-bar-fill');
    this.elFeverPct = document.getElementById('hud-fever-pct');
    this.elAchToast = document.getElementById('ach-toast');
    this.elAchToastIcon = document.getElementById('ach-toast-icon');
    this.elAchToastTitle = document.getElementById('ach-toast-title');
    this.elVictoryStars = document.getElementById('victory-stars');
    this.elPowerups = document.getElementById('active-powerups');
    this.elPhaseBanner = document.getElementById('phase-banner');
    this.elPhaseBannerTitle = document.getElementById('phase-banner-title');
    this.elPhaseBannerSub = document.getElementById('phase-banner-sub');

    this.elLevelProgressWrap = document.getElementById('level-progress-wrap');
    this.elLevelProgressTitle = document.getElementById('level-progress-title');
    this.elLevelProgressPct = document.getElementById('level-progress-pct');
    this.elLevelProgressFill = document.getElementById('level-progress-fill');
    this.elHudTimerRow = document.getElementById('hud-timer-row');
    this.elHudTimer = document.getElementById('hud-timer');
    this.elHudGhostDelta = document.getElementById('hud-ghost-delta');
    this.elHudLevelStocks = document.getElementById('hud-level-stocks');
    this.elLivesCard = document.getElementById('lives-card');
    this.elLivesHearts = document.getElementById('hud-lives');

    this.elStart = document.getElementById('screen-start');
    this.elStartBest = document.getElementById('start-high-score');
    this.elPause = document.getElementById('screen-pause');
    this.elGameOver = document.getElementById('screen-gameover');
    this.elGameOverReason = document.getElementById('gameover-reason');
    this.elNewRecord = document.getElementById('new-record-badge');
    this.elStatScore = document.getElementById('stat-score');
    this.elStatBest = document.getElementById('stat-best');
    this.elStatDistance = document.getElementById('stat-distance');
    this.elStatCoins = document.getElementById('stat-coins');
    this.elStatSmashed = document.getElementById('stat-smashed');
    this.elStatDays = document.getElementById('stat-days');

    this.elVictory = document.getElementById('screen-victory');
    this.elVictoryEra = document.getElementById('victory-era');
    this.elVictoryScore = document.getElementById('victory-score');
    this.elVictoryCoins = document.getElementById('victory-coins');
    this.elVictorySmashed = document.getElementById('victory-smashed');
    this.elBtnNextLevel = document.getElementById('btn-next-level');

    this.elBtnMute = document.getElementById('btn-mute');
    this.elBtnPause = document.getElementById('btn-pause');
    this.elTickerBadge = document.getElementById('ticker-badge');
    this.elTouchControls = document.getElementById('touch-controls');
    this.elTutorial = document.getElementById('screen-tutorial');
    this.elTutBody = document.getElementById('tut-body');
    this.tutStep = 0;
    this._wasPausedByTut = false;

    // Game State & Fixed-Timestep Engine
    this.state = 'menu'; // 'menu' | 'playing' | 'paused' | 'celebrating' | 'gameover' | 'victory'
    this.width = 1280;
    this.height = 720;
    this.time = 0;
    this.lastFrameTime = 0;
    this.accumulator = 0;
    this.FIXED_DT = 1 / 120; // Deterministic 120Hz physics across 60Hz/90Hz/120Hz/144Hz displays!
    this._hudCache = {};
    this._hudThrottle = 0;

    this.activeLevel = null; // null in Endless, level object in Campaign
    this.leverage = 1;       // 1 = 1x Cash (3 lives, 1.0x$), 2 = 2x Margin (2 lives, 1.2x$), 5 = 5x Degen (1 life, 1.4x$)
    this.maxLives = 3;
    this.lives = 3;
    this.passedBestInRun = false;
    this.fever = 0;      // 0..100
    this.feverTimer = 0; // > 0 when TO THE MOON FEVER is active!
    this.hurtVignette = 0;
    this.celebrateTimer = 0;
    this.fireworkTimer = 0;
    this.score = 0;
    this.bestScore = Number(localStorage.getItem(STORAGE_BEST_KEY) || 0);
    this.distance = 0;
    this.dividendsCollected = 0;
    this.wallsSmashed = 0;
    this.runStocks.clear();
    this.combo = 1;
    this.comboTimer = 0;

    this.phaseIndex = 0;
    this.phaseTimer = 0;
    this.phaseDuration = 24;
    this.marketDay = 1;
    this.bannerTimer = 0;

    this.baseSpeed = 295;
    this.currentSpeed = 295;
    this.invulnTimer = 0;
    this.shakeTimer = 0;
    this.shakeMagnitude = 0;
    this.hitstopTimer = 0;

    this.activePowerups = {
      bull: 0,
      shield: 0,
      magnet: 0,
      diamond: 0,
      coffee: 0,
    };

    this.tickerFeed = new LiveTickerFeed((quotes, isLive) => {
      // Only update top ticker with live prices when in Menu, Endless, or Daily mode!
      if (!this.activeLevel || this.activeLevel.isDaily) {
        this._renderLiveTicker(quotes, isLive);
      }
    });
    this._setDefaultTicker();
    this.tickerFeed.start();
    this._buildInvestorSelector();
    this._buildLevelSelector();
    this._renderShop();
    this._renderDailyCard();
    this._renderGallery();
    this._renderAchievements();
    this._renderLeaderboard();
    this._syncVaultDisplay();
    this._syncStarPill();
    this._bindEvents();
    this._resize();
    this._updateMuteIcon();
    this._syncBestDisplays();

    // Scenic showcase behind menu
    this.market.reset(this.width, this.height);
    const startCandle = this.market.findCandleUnder(this.width * 0.22) || this.market.candles[1];
    this.broker.reset(Math.round(this.width * 0.22), startCandle ? startCandle.topY : this.height * 0.64);

    requestAnimationFrame((ts) => this._loop(ts));
  }

  _renderLiveTicker(quotes, isLive) {
    const track = document.getElementById('ticker-track');
    if (!track) return;
    if (this.elTickerBadge) {
      this.elTickerBadge.textContent = isLive ? 'LIVE ●' : 'SIM';
      this.elTickerBadge.className = `ticker-badge${isLive ? ' live' : ''}`;
    }
    const html = quotes
      .map((q) => {
        const cls = q.chgPct >= 0 ? 'ticker-up' : 'ticker-down';
        return `<span class="ticker-item"><span class="ticker-sym">${q.sym}</span><span>${this.tickerFeed.formatPrice(q.price)}</span><span class="${cls}">${this.tickerFeed.formatChange(q.chgPct)}</span></span>`;
      })
      .join('');
    track.innerHTML = html + html;
  }

  _setDefaultTicker() {
    if (this.tickerFeed) {
      this._renderLiveTicker(this.tickerFeed.quotes, this.tickerFeed.isLive);
      return;
    }
    const track = document.getElementById('ticker-track');
    const html = DEFAULT_TICKERS.map((s) => {
      const cls = s.chg.startsWith('+') ? 'ticker-up' : 'ticker-down';
      return `<span class="ticker-item"><span class="ticker-sym">${s.sym}</span><span>$${s.price}</span><span class="${cls}">${s.chg}</span></span>`;
    }).join('');
    track.innerHTML = html + html;
  }

  _setHistoricalTicker(level) {
    if (level.isDaily && this.tickerFeed) {
      this._renderLiveTicker(this.tickerFeed.quotes, this.tickerFeed.isLive);
      return;
    }
    if (this.elTickerBadge) {
      this.elTickerBadge.textContent = `HIST ${level.year}`;
      this.elTickerBadge.className = 'ticker-badge hist';
    }
    const track = document.getElementById('ticker-track');
    const items = level.tickers.map((t) => {
      const isDown = t.includes('-') || t.includes('$0.00') || t.includes('HALTED');
      const cls = isDown ? 'ticker-down' : 'ticker-up';
      return `<span class="ticker-item"><span class="ticker-sym">[${level.year}]</span><span class="${cls}">${t}</span></span>`;
    }).join('');
    track.innerHTML = items + items + items + items;
  }

  _formatCompactMoney(val) {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M`;
    if (val >= 1000) return `$${Math.round(val / 1000)}K`;
    return `$${val}`;
  }

  _buildInvestorSelector() {
    const grid = document.getElementById('investor-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const secLabel = document.getElementById('investor-section-label');
    if (secLabel) {
      secLabel.textContent = `INVESTORS (${this.unlockedInvestors.size}/${INVESTORS.length})`;
    }

    for (const inv of INVESTORS) {
      const unlocked = !inv.cost || this.unlockedInvestors.has(inv.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `investor-card${inv.id === this.selectedInvestorId ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
      card.dataset.id = inv.id;
      card.style.setProperty('--inv-accent', inv.accent);

      const portrait = document.createElement('canvas');
      portrait.width = 88;
      portrait.height = 104;
      portrait.className = 'investor-canvas';
      renderInvestorPortrait(portrait, inv);

      const info = document.createElement('div');
      info.className = 'investor-info';
      info.innerHTML = `
        <div class="investor-name">${inv.name}</div>
        <div class="investor-title">${inv.title}</div>
        <div class="investor-perk">${inv.perkLabel}</div>
        ${unlocked ? '' : `<div class="investor-unlock-tag">🔒 ${this._formatCompactMoney(inv.cost)}</div>`}
      `;

      card.appendChild(portrait);
      card.appendChild(info);

      card.addEventListener('click', () => {
        if (!this.unlockedInvestors.has(inv.id) && inv.cost > 0) {
          if (this._spendVault(inv.cost)) {
            this.unlockedInvestors.add(inv.id);
            localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify([...this.unlockedInvestors]));
            this.selectedInvestorId = inv.id;
            localStorage.setItem(STORAGE_INVESTOR_KEY, inv.id);
            this.broker.setInvestor(inv);
            this.sound.powerup();
            this._buildInvestorSelector();
            this._renderShop();
            if (this.unlockedInvestors.size >= 5) this._unlockAchievement('fund_manager');
            if (inv.id === 'buffett') this._unlockAchievement('oracle_omaha');
          } else {
            this.sound.hurt();
          }
          return;
        }
        this.selectedInvestorId = inv.id;
        localStorage.setItem(STORAGE_INVESTOR_KEY, inv.id);
        this.broker.setInvestor(inv);
        grid.querySelectorAll('.investor-card').forEach((c) => {
          c.classList.toggle('selected', c.dataset.id === inv.id);
        });
      });

      grid.appendChild(card);
    }
  }

  _spendVault(amount) {
    const cost = Math.floor(Number(amount));
    if (!Number.isFinite(cost) || cost <= 0) return false;
    if (this.vault < cost) return false;
    this.vault = Math.max(0, Math.floor(this.vault - cost));
    localStorage.setItem(STORAGE_VAULT_KEY, String(this.vault));
    this._syncVaultDisplay();
    return true;
  }

  _creditVault(amount) {
    const gain = Math.floor(Number(amount));
    if (!Number.isFinite(gain) || gain <= 0) return;
    this.vault = Math.max(0, Math.floor(this.vault + gain));
    localStorage.setItem(STORAGE_VAULT_KEY, String(this.vault));
    this._syncVaultDisplay();
  }

  _syncVaultDisplay() {
    this.vault = Math.max(0, Math.floor(Number(this.vault) || 0));
    const el = document.getElementById('vault-pill');
    if (el) el.textContent = `🏦 ${this._formatCompactMoney(this.vault)}`;
  }

  _getTotalStars() {
    let sum = 0;
    for (const lvl of HISTORICAL_LEVELS) {
      sum += this.levelStars[lvl.id] || (this.completedLevels.has(lvl.id) ? 1 : 0);
    }
    return sum;
  }

  _getTotalMedallions() {
    return this.collectedStocks.size;
  }

  _getCollectedSymbolSet() {
    const syms = new Set();
    for (const key of this.collectedStocks) {
      const parts = String(key).split(':');
      if (parts[1]) syms.add(parts[1]);
    }
    return syms;
  }

  _isChapterUnlocked(ch) {
    if (!ch || ch.id === 1) return true;
    return this._getTotalStars() >= ch.unlockStars || this._getTotalMedallions() >= ch.unlockMedallions;
  }

  _syncStarPill() {
    const el = document.getElementById('star-progress-pill');
    if (el) el.textContent = `★ ${this._getTotalStars()} / ${HISTORICAL_LEVELS.length * 3}`;
  }

  _renderDailyCard() {
    const daily = getDailyChallengeLevel();
    const badge = document.getElementById('daily-date-badge');
    const status = document.getElementById('daily-status-pill');
    const best = document.getElementById('daily-best-text');
    if (badge) badge.textContent = `📅 GLOBAL SEED · ${daily.dateKey}`;
    const todayRec = this.dailyRecord[daily.dateKey];
    if (status) {
      status.textContent = todayRec && todayRec.cleared ? '★ CLEARED TODAY' : 'READY TO TRADE';
      status.style.color = todayRec && todayRec.cleared ? '#00e676' : '#00d4ff';
    }
    if (best) {
      best.textContent = `TODAY'S BEST: ${this._formatMoney(todayRec ? todayRec.score : 0)}`;
    }
  }

  _renderShop() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (const item of SHOP_UPGRADES) {
      const lvl = this.upgrades[item.id] || 0;
      const isMax = lvl >= item.maxLvl;
      const cost = Math.round(item.baseCost * Math.pow(2.3, lvl));

      const card = document.createElement('div');
      card.className = 'shop-card';
      card.innerHTML = `
        <div class="shop-icon">${item.icon}</div>
        <div class="shop-name">${item.name}</div>
        <div class="shop-lvl">LV. ${lvl} / ${item.maxLvl}</div>
        <div class="shop-desc">${item.desc}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shop-buy-btn';
      btn.disabled = isMax || this.vault < cost;
      btn.textContent = isMax ? 'MAXED ★' : this._formatCompactMoney(cost);
      btn.addEventListener('click', () => {
        const curLvl = this.upgrades[item.id] || 0;
        if (curLvl >= item.maxLvl) return;
        const liveCost = Math.round(item.baseCost * Math.pow(2.3, curLvl));
        if (!this._spendVault(liveCost)) {
          this.sound.hurt();
          this._renderShop();
          return;
        }
        this.upgrades[item.id] = curLvl + 1;
        localStorage.setItem(STORAGE_UPGRADES_KEY, JSON.stringify(this.upgrades));
        this.sound.powerup();
        this._renderShop();
        this._buildInvestorSelector();
      });

      card.appendChild(btn);
      grid.appendChild(card);
    }
  }

  _buildLevelSelector() {
    const tabsEl = document.getElementById('chapter-tabs');
    const grid = document.getElementById('level-grid');
    const bannerEl = document.getElementById('chapter-banner');
    const bannerTitle = document.getElementById('chapter-banner-title');
    const bannerMech = document.getElementById('chapter-banner-mech');
    const lockBar = document.getElementById('chapter-lock-bar');
    if (!grid || !tabsEl) return;

    this._syncStarPill();
    const totalStars = this._getTotalStars();
    const totalMeds = this._getTotalMedallions();

    // 1. Render 5-Chapter Tabbar
    tabsEl.innerHTML = '';
    for (const ch of CHAPTERS) {
      const unlocked = this._isChapterUnlocked(ch);
      const chLevels = getChapterLevels(ch.id);
      let chStars = 0;
      for (const l of chLevels) {
        chStars += this.levelStars[l.id] || (this.completedLevels.has(l.id) ? 1 : 0);
      }
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `chapter-tab${ch.id === this.selectedChapterId ? ' active' : ''}${unlocked ? '' : ' locked'}`;
      tab.style.setProperty('--ch-accent', ch.accent);
      tab.innerHTML = `
        <span class="chapter-tab-code">${unlocked ? ch.code : `🔒 ${ch.code}`}</span>
        <span class="chapter-tab-sub">${unlocked ? `★ ${chStars}/18` : `${ch.unlockStars}★`}</span>
      `;
      tab.addEventListener('click', () => {
        this.selectedChapterId = ch.id;
        this.selectedMode = 'campaign';
        this.selectedTab = 'campaign';
        // Auto-select first level of this chapter if current selected level belongs to another chapter
        const curLvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId);
        if (!curLvl || curLvl.chapterId !== ch.id) {
          this.selectedLevelId = chLevels[0].id;
        }
        this._buildLevelSelector();
        this._syncModeUI();
      });
      tabsEl.appendChild(tab);
    }

    // 2. Render Active Chapter Banner + Live Skyline Preview
    const activeCh = getChapterById(this.selectedChapterId);
    const chUnlocked = this._isChapterUnlocked(activeCh);
    this.market.setPreviewChapter(activeCh);

    if (bannerEl) bannerEl.style.setProperty('--ch-accent', activeCh.accent);
    if (bannerTitle) bannerTitle.textContent = `${activeCh.code} · ${activeCh.name.toUpperCase()} (${activeCh.years})`;
    if (bannerMech) bannerMech.textContent = activeCh.mechanicsLabel;

    if (lockBar) {
      if (chUnlocked) {
        lockBar.classList.add('hidden');
      } else {
        lockBar.classList.remove('hidden');
        lockBar.textContent = `🔒 UNLOCK ${activeCh.code} WITH ${activeCh.unlockStars} ★ OR ${activeCh.unlockMedallions} MEDALLIONS · YOU HAVE ${totalStars} ★ & ${totalMeds} MEDALLIONS`;
      }
    }

    // 3. Render the 6 Large Clear Cards for this Chapter
    grid.innerHTML = '';
    const chapterLevels = getChapterLevels(activeCh.id);
    for (const lvl of chapterLevels) {
      const cleared = this.completedLevels.has(lvl.id);
      const stars = this.levelStars[lvl.id] || (cleared ? 1 : 0);
      const starStr = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : lvl.difficulty;
      const stockBadges = (lvl.collectibleStocks || [])
        .map((sym) => {
          const got = this.collectedStocks.has(`${lvl.id}:${sym}`);
          return `<span class="mini-stock${got ? ' got' : ''}">${got ? '★' : ''}${sym}</span>`;
        })
        .join('');
      const bestGhost = this.savedGhosts[lvl.id];
      const timeTag = bestGhost ? ` · ⏱${this._formatTime(bestGhost.time)}` : '';
      const bossTag = lvl.isBoss ? `<span class="boss-chip">👹 BOSS</span>` : '';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `level-card${lvl.id === this.selectedLevelId ? ' selected' : ''}${cleared ? ' cleared' : ''}${lvl.isBoss ? ' boss-card' : ''}${chUnlocked ? '' : ' locked-lvl'}`;
      btn.dataset.id = String(lvl.id);
      btn.innerHTML = `
        <div class="level-top">
          <span class="level-year" style="color:${lvl.accent}">${lvl.year}${bossTag}</span>
          <span class="level-badge">${chUnlocked ? starStr : '🔒'}</span>
        </div>
        <div class="level-name">${lvl.stage}. ${lvl.name}</div>
        <div class="level-dist">${lvl.distanceGoal}m${timeTag}</div>
        <div class="level-stocks-mini">${stockBadges}</div>
      `;
      btn.addEventListener('click', () => {
        if (!chUnlocked) {
          this.sound.hurt();
          return;
        }
        this.selectedLevelId = lvl.id;
        this.selectedMode = 'campaign';
        this.selectedTab = 'campaign';
        this._syncModeUI();
        grid.querySelectorAll('.level-card').forEach((c) => {
          c.classList.toggle('selected', Number(c.dataset.id) === lvl.id);
        });
      });
      grid.appendChild(btn);
    }
  }

  _recordEndlessScore(score, distance, investorId) {
    if (score <= 0) return;
    this.lbEndless.push({
      score: Math.floor(score),
      distance: Math.floor(distance),
      investorId,
    });
    this.lbEndless.sort((a, b) => b.score - a.score);
    this.lbEndless = this.lbEndless.slice(0, 8);
    localStorage.setItem(STORAGE_LB_ENDLESS_KEY, JSON.stringify(this.lbEndless));
  }

  _recordLevelScore(levelId, score, investorId) {
    const prev = this.lbLevels[levelId];
    const cleanScore = Math.floor(score);
    if (!prev || cleanScore > prev.score) {
      this.lbLevels[levelId] = {
        score: cleanScore,
        investorId,
      };
      localStorage.setItem(STORAGE_LB_LEVELS_KEY, JSON.stringify(this.lbLevels));
    }
  }

  _renderLeaderboard() {
    const endlessEl = document.getElementById('lb-endless-list');
    const levelsEl = document.getElementById('lb-levels-list');
    if (!endlessEl || !levelsEl) return;

    // 1. Endless Mode Top Scores (with pixel-art investor face!)
    endlessEl.innerHTML = '';
    if (this.lbEndless.length === 0) {
      endlessEl.innerHTML = '<div class="lb-empty">No Endless runs yet — play Endless Mode to claim #1!</div>';
    } else {
      this.lbEndless.forEach((entry, idx) => {
        const inv = getInvestorById(entry.investorId);
        const row = document.createElement('div');
        row.className = 'lb-row';

        const rank = document.createElement('span');
        rank.className = 'lb-rank';
        rank.textContent = `#${idx + 1}`;

        const face = document.createElement('canvas');
        face.width = 24;
        face.height = 24;
        face.className = 'lb-face';
        renderInvestorFaceIcon(face, inv, true);

        const meta = document.createElement('div');
        meta.className = 'lb-meta';
        meta.innerHTML = `<span class="lb-name">${inv.name}</span><span class="lb-sub">${entry.distance}m</span>`;

        const sc = document.createElement('span');
        sc.className = 'lb-score';
        sc.textContent = this._formatMoney(entry.score);

        row.append(rank, face, meta, sc);
        endlessEl.appendChild(row);
      });
    }

    // 2. Historical Eras Best Scores (with pixel-art investor face!)
    levelsEl.innerHTML = '';
    for (const lvl of HISTORICAL_LEVELS) {
      const rec = this.lbLevels[lvl.id];
      const row = document.createElement('div');
      row.className = 'lb-row';

      const yearSpan = document.createElement('span');
      yearSpan.className = 'lb-rank';
      yearSpan.style.width = '36px';
      yearSpan.style.color = lvl.accent;
      yearSpan.textContent = lvl.year;
      row.appendChild(yearSpan);

      if (rec) {
        const inv = getInvestorById(rec.investorId);
        const face = document.createElement('canvas');
        face.width = 24;
        face.height = 24;
        face.className = 'lb-face';
        renderInvestorFaceIcon(face, inv, true);
        row.appendChild(face);

        const meta = document.createElement('div');
        meta.className = 'lb-meta';
        meta.innerHTML = `<span class="lb-name">${lvl.name}</span><span class="lb-sub">· ${inv.name}</span>`;
        row.appendChild(meta);

        const sc = document.createElement('span');
        sc.className = 'lb-score';
        sc.textContent = this._formatMoney(rec.score);
        row.appendChild(sc);
      } else {
        const meta = document.createElement('div');
        meta.className = 'lb-meta';
        meta.innerHTML = `<span class="lb-name" style="opacity:0.55">${lvl.name}</span>`;
        row.appendChild(meta);

        const sc = document.createElement('span');
        sc.className = 'lb-sub';
        sc.textContent = '—';
        row.appendChild(sc);
      }

      levelsEl.appendChild(row);
    }
  }

  _unlockAchievement(achId) {
    if (this.unlockedAch.has(achId)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === achId);
    if (!def) return;

    this.unlockedAch.add(achId);
    localStorage.setItem(STORAGE_ACH_KEY, JSON.stringify([...this.unlockedAch]));

    this._creditVault(def.reward);
    this._renderAchievements();
    this.sound.alphaGem();

    if (this.elAchToast && this.elAchToastIcon && this.elAchToastTitle) {
      this.elAchToastIcon.textContent = def.icon;
      this.elAchToastTitle.textContent = `${def.name} (+${this._formatCompactMoney(def.reward)})`;
      this.elAchToast.classList.remove('hidden');
      this.achToastTimer = 3.4;
    }
  }

  _renderAchievements() {
    const grid = document.getElementById('ach-grid');
    const summary = document.getElementById('ach-summary');
    if (!grid) return;

    if (summary) {
      summary.textContent = `UNLOCKED: ${this.unlockedAch.size} / ${ACHIEVEMENTS.length} ACHIEVEMENTS`;
    }

    grid.innerHTML = '';
    for (const a of ACHIEVEMENTS) {
      const done = this.unlockedAch.has(a.id);
      const card = document.createElement('div');
      card.className = `ach-card${done ? ' unlocked' : ''}`;
      card.innerHTML = `
        <div class="ach-icon">${done ? a.icon : '🔒'}</div>
        <div>
          <div class="ach-name">${a.name}</div>
          <div class="ach-desc">${a.desc}</div>
          <div class="ach-tier">${done ? '✓ UNLOCKED' : `${a.tier} · +${this._formatCompactMoney(a.reward)}`}</div>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  _renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const summary = document.getElementById('gallery-summary');
    const filterEl = document.getElementById('gallery-chapter-filter');
    if (!grid) return;

    const collectedSyms = this._getCollectedSymbolSet();
    if (summary) {
      summary.textContent = `★ MEDALLIONS: ${collectedSyms.size} / ${STOCK_LIST.length} (${this.collectedStocks.size}/90 STAGE DROPS)`;
    }

    if (filterEl) {
      filterEl.innerHTML = '';
      const filters = [{ id: 0, label: 'ALL' }, ...CHAPTERS.map((c) => ({ id: c.id, label: c.code }))];
      for (const f of filters) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `filter-pill${this.selectedGalleryChapter === f.id ? ' active' : ''}`;
        pill.textContent = f.label;
        pill.addEventListener('click', () => {
          this.selectedGalleryChapter = f.id;
          this._renderGallery();
        });
        filterEl.appendChild(pill);
      }
    }

    grid.innerHTML = '';
    const filtered = this.selectedGalleryChapter === 0
      ? STOCK_LIST
      : STOCK_LIST.filter((s) => s.chapterId === this.selectedGalleryChapter);

    for (const st of filtered) {
      const got = collectedSyms.has(st.sym);
      const card = document.createElement('div');
      card.className = `gallery-card${got ? ' collected' : ''}`;

      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      canvas.className = 'gallery-canvas';
      renderStockMedallionCanvas(canvas, st.sym, got);

      const meta = document.createElement('div');
      meta.className = 'gallery-meta';
      meta.innerHTML = `
        <div class="gallery-top">
          <span class="gallery-sym">${st.sym}</span>
          <span class="gallery-year">${st.year} · CH.${st.chapterId}</span>
        </div>
        <div class="gallery-name">${st.name}</div>
        <div class="gallery-fact">${got ? st.fact : `Find in Ch.${st.chapterId} (${st.year})`}</div>
      `;

      card.append(canvas, meta);
      grid.appendChild(card);
    }
  }

  _syncModeUI() {
    const tabs = ['campaign', 'endless', 'daily', 'shop', 'vault', 'leaderboard'];
    for (const t of tabs) {
      const tabEl = document.getElementById(`tab-${t}`);
      const panelEl = document.getElementById(`panel-${t}`);
      if (tabEl) tabEl.classList.toggle('active', this.selectedTab === t);
      if (panelEl) panelEl.classList.toggle('hidden', this.selectedTab !== t);
    }

    // Segmented Vault subtabs
    const subMed = document.getElementById('subtab-medallions');
    const subBad = document.getElementById('subtab-badges');
    const panMed = document.getElementById('subpanel-medallions');
    const panBad = document.getElementById('subpanel-badges');
    if (subMed) subMed.classList.toggle('active', this.selectedVaultSubtab === 'medallions');
    if (subBad) subBad.classList.toggle('active', this.selectedVaultSubtab === 'badges');
    if (panMed) panMed.classList.toggle('hidden', this.selectedVaultSubtab !== 'medallions');
    if (panBad) panBad.classList.toggle('hidden', this.selectedVaultSubtab !== 'badges');

    const btnStart = document.getElementById('btn-start');
    if (this.selectedMode === 'campaign') {
      const ch = getChapterById(this.selectedChapterId);
      const unlocked = this._isChapterUnlocked(ch);
      btnStart.disabled = !unlocked;
      if (!unlocked) {
        btnStart.textContent = `🔒 LOCKED — NEED ${ch.unlockStars}★ OR ${ch.unlockMedallions} MEDALLIONS`;
      } else {
        const lvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId) || HISTORICAL_LEVELS[0];
        const bossPrefix = lvl.isBoss ? '👹 ' : '';
        btnStart.textContent = this.timeTrialMode
          ? `⏱️ GHOST ${lvl.year}: ${lvl.name.toUpperCase()} ▶`
          : `PLAY ${bossPrefix}${lvl.year}: ${lvl.name.toUpperCase()} ▶`;
      }
    } else if (this.selectedMode === 'daily') {
      btnStart.disabled = false;
      btnStart.textContent = "PLAY TODAY'S DAILY CHALLENGE ▶";
    } else {
      btnStart.disabled = false;
      btnStart.textContent = 'START ENDLESS MODE ▶';
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize());
    document.addEventListener('visibilitychange', () => {
      this.lastFrameTime = 0;
      this.accumulator = 0;
      if (document.hidden && this.state === 'playing') {
        this.togglePause();
      }
    });

    document.getElementById('btn-timetrial-toggle').addEventListener('click', (e) => {
      this.timeTrialMode = !this.timeTrialMode;
      e.currentTarget.classList.toggle('active', this.timeTrialMode);
      e.currentTarget.textContent = this.timeTrialMode ? '⏱️ GHOST: ON' : '⏱️ GHOST: OFF';
      this._syncModeUI();
    });

    document.getElementById('tab-campaign').addEventListener('click', () => {
      this.selectedMode = 'campaign';
      this.selectedTab = 'campaign';
      this._buildLevelSelector();
      this._syncModeUI();
    });
    document.getElementById('tab-daily').addEventListener('click', () => {
      this.selectedMode = 'daily';
      this.selectedTab = 'daily';
      this._renderDailyCard();
      this._syncModeUI();
    });
    document.getElementById('tab-endless').addEventListener('click', () => {
      this.selectedMode = 'endless';
      this.selectedTab = 'endless';
      this._syncModeUI();
    });
    document.getElementById('tab-shop').addEventListener('click', () => {
      this.selectedTab = 'shop';
      this._renderShop();
      this._syncModeUI();
    });
    document.getElementById('tab-vault').addEventListener('click', () => {
      this.selectedTab = 'vault';
      this._renderGallery();
      this._renderAchievements();
      this._syncModeUI();
    });
    document.getElementById('subtab-medallions').addEventListener('click', () => {
      this.selectedVaultSubtab = 'medallions';
      this._renderGallery();
      this._syncModeUI();
    });
    document.getElementById('subtab-badges').addEventListener('click', () => {
      this.selectedVaultSubtab = 'badges';
      this._renderAchievements();
      this._syncModeUI();
    });
    document.getElementById('tab-leaderboard').addEventListener('click', () => {
      this.selectedTab = 'leaderboard';
      this._renderLeaderboard();
      this._syncModeUI();
    });

    document.getElementById('btn-share-victory').addEventListener('click', (e) => this._sharePnLCard(e.currentTarget));
    document.getElementById('btn-share-gameover').addEventListener('click', (e) => this._sharePnLCard(e.currentTarget));

    // Leverage Risk/Reward Selector (1x Cash / 2x Margin / 5x Degen)
    document.getElementById('leverage-bar').querySelectorAll('.lev-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.leverage = Number(btn.dataset.lev) || 1;
        document.getElementById('leverage-bar').querySelectorAll('.lev-btn').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.lev) === this.leverage);
        });
      });
    });

    // Optional Interactive Tutorial controls
    document.getElementById('btn-tutorial').addEventListener('click', () => this.openTutorial(0));
    document.getElementById('btn-help').addEventListener('click', () => this.openTutorial(0));
    document.getElementById('btn-tut-close').addEventListener('click', () => this.closeTutorial());
    document.getElementById('btn-tut-prev').addEventListener('click', () => this._setTutorialStep(this.tutStep - 1));
    document.getElementById('btn-tut-next').addEventListener('click', () => this._setTutorialStep(this.tutStep + 1));
    document.getElementById('tut-tabs').querySelectorAll('.tut-tab').forEach((btn) => {
      btn.addEventListener('click', () => this._setTutorialStep(Number(btn.dataset.step)));
    });
    this.elTutorial.addEventListener('click', (e) => {
      if (e.target === this.elTutorial) this.closeTutorial();
    });

    document.getElementById('btn-start').addEventListener('click', () => this.startGame());
    document.getElementById('btn-resume').addEventListener('click', () => this.togglePause());
    document.getElementById('btn-restart-pause').addEventListener('click', () => this.startGame());
    document.getElementById('btn-menu-pause').addEventListener('click', () => this.returnToMenu());
    document.getElementById('btn-retry').addEventListener('click', () => this.startGame());
    document.getElementById('btn-menu-gameover').addEventListener('click', () => this.returnToMenu());
    document.getElementById('btn-menu-victory').addEventListener('click', () => this.returnToMenu());
    document.getElementById('btn-replay-victory').addEventListener('click', () => this.startGame());

    this.elBtnNextLevel.addEventListener('click', () => {
      if (this.selectedMode === 'campaign' && this.selectedLevelId < HISTORICAL_LEVELS.length) {
        const nextLvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId + 1);
        const nextCh = nextLvl ? getChapterById(nextLvl.chapterId) : null;
        if (nextLvl && nextCh && this._isChapterUnlocked(nextCh)) {
          this.selectedLevelId = nextLvl.id;
          this.selectedChapterId = nextCh.id;
          this._buildLevelSelector();
          this._syncModeUI();
          this.startGame();
          return;
        }
        if (nextCh) {
          this.selectedChapterId = nextCh.id;
        }
      }
      this.returnToMenu();
    });

    this.elBtnMute.addEventListener('click', () => {
      this.sound.toggleMute();
      this._updateMuteIcon();
    });

    this.elBtnPause.addEventListener('click', () => {
      if (this.state === 'playing' || this.state === 'paused') {
        this.togglePause();
      }
    });

    // Keyboard Controls
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.code === 'KeyM') {
        this.sound.toggleMute();
        this._updateMuteIcon();
        return;
      }

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (this.elTutorial && !this.elTutorial.classList.contains('hidden')) {
          this.closeTutorial();
          return;
        }
        if (this.state === 'playing' || this.state === 'paused') {
          this.togglePause();
        }
        return;
      }

      if (this.state === 'gameover' && (e.code === 'Space' || e.code === 'Enter')) {
        this.startGame();
        return;
      }

      if (this.state !== 'playing') return;

      if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && !e.repeat) {
        this.broker.requestJump(this.sound, this.particles);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        this.broker.startSlide(this.sound, this.particles);
      } else if (
        (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyD' || e.code === 'ArrowRight' || e.code === 'KeyE') &&
        !e.repeat
      ) {
        this.broker.triggerDash(this.sound, this.particles, this.activePowerups.diamond > 0);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        this.broker.releaseJump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        this.broker.endSlide();
      }
    });

    // Touch controls
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      this.elTouchControls.classList.remove('hidden');
    }

    const bindTouch = (id, onDown, onUp = null) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.state === 'playing') onDown();
      });
      if (onUp) {
        btn.addEventListener('pointerup', (e) => {
          e.preventDefault();
          onUp();
        });
        btn.addEventListener('pointercancel', () => onUp());
      }
    };

    bindTouch(
      'touch-jump',
      () => this.broker.requestJump(this.sound, this.particles),
      () => this.broker.releaseJump()
    );
    bindTouch(
      'touch-slide',
      () => this.broker.startSlide(this.sound, this.particles),
      () => this.broker.endSlide()
    );
    bindTouch('touch-dash', () =>
      this.broker.triggerDash(this.sound, this.particles, this.activePowerups.diamond > 0)
    );

    // Mobile-First Full-Canvas Swipe Gestures (Swipe Up/Tap = Jump, Swipe Down = Slide, Swipe Right = Dash)
    let touchStartX = 0;
    let touchStartY = 0;
    let swipeHandled = false;
    this.canvas.addEventListener('touchstart', (e) => {
      if (this.state !== 'playing' || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      swipeHandled = false;
    }, { passive: true });

    this.canvas.addEventListener('touchmove', (e) => {
      if (this.state !== 'playing' || swipeHandled || !e.touches.length) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (Math.abs(dx) > 34 && dx > Math.abs(dy)) {
        swipeHandled = true;
        this.broker.triggerDash(this.sound, this.particles, this.activePowerups.diamond > 0);
      } else if (dy > 34 && dy > Math.abs(dx)) {
        swipeHandled = true;
        this.broker.startSlide(this.sound, this.particles);
      } else if (dy < -30 && -dy > Math.abs(dx)) {
        swipeHandled = true;
        this.broker.requestJump(this.sound, this.particles);
      }
    }, { passive: true });

    this.canvas.addEventListener('touchend', (e) => {
      if (this.state !== 'playing') return;
      if (!swipeHandled) {
        this.broker.requestJump(this.sound, this.particles);
        if (e.changedTouches && e.changedTouches.length) {
          const rect = this.canvas.getBoundingClientRect();
          this.particles.shockwave(
            e.changedTouches[0].clientX - rect.left,
            e.changedTouches[0].clientY - rect.top,
            'rgba(0, 230, 118, 0.65)',
            28
          );
        }
      }
      this.broker.endSlide();
    }, { passive: true });

    this._syncModeUI();
  }

  _resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(360, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.broker.baseX = Math.round(Math.min(260, Math.max(110, this.width * 0.22)));
  }

  _updateMuteIcon() {
    this.elBtnMute.textContent = this.sound.muted ? '🔇' : '🔊';
  }

  _syncBestDisplays() {
    const formatted = this._formatMoney(this.bestScore);
    this.elBest.textContent = formatted;
    this.elStartBest.textContent = `ENDLESS ALL-TIME HIGH: ${formatted}`;
  }

  _formatMoney(val) {
    const safe = Number.isFinite(Number(val)) ? Math.max(0, Math.floor(Number(val))) : 0;
    return '$' + safe.toLocaleString('en-US');
  }

  _formatTime(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const mins = Math.floor(s / 60);
    const rem = (s % 60).toFixed(2).padStart(5, '0');
    return `${String(mins).padStart(2, '0')}:${rem}`;
  }

  openTutorial(step = 0) {
    if (this.state === 'playing') {
      this._wasPausedByTut = true;
      this.state = 'paused';
      this.sound.stopMusic();
    } else {
      this._wasPausedByTut = false;
    }
    this._setTutorialStep(step);
    this.elTutorial.classList.remove('hidden');
  }

  closeTutorial() {
    this.elTutorial.classList.add('hidden');
    if (this._wasPausedByTut && this.state === 'paused') {
      this._wasPausedByTut = false;
      this.state = 'playing';
      this.lastFrameTime = performance.now();
      this.sound.startMusic(MARKET_PHASES[this.phaseIndex].id);
    }
  }

  _setTutorialStep(step) {
    const total = TUTORIAL_PAGES.length;
    this.tutStep = ((step % total) + total) % total;
    const page = TUTORIAL_PAGES[this.tutStep];

    document.getElementById('tut-tabs').querySelectorAll('.tut-tab').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.step) === this.tutStep);
    });

    this.elTutBody.innerHTML = `<div class="tut-grid">${page.items
      .map(
        (it) => `<div class="tut-item"><div class="tut-icon">${it.icon}</div><div><h4>${it.title}</h4><p>${it.text}</p></div></div>`
      )
      .join('')}</div>`;
  }

  returnToMenu() {
    this.state = 'menu';
    this.activeLevel = null;
    this.sound.stopMusic();
    this._setDefaultTicker();
    this._buildInvestorSelector();
    this._buildLevelSelector();
    this._renderShop();
    this._renderDailyCard();
    this._renderGallery();
    this._renderAchievements();
    this._renderLeaderboard();
    this._syncVaultDisplay();
    this._syncStarPill();
    this._syncModeUI();
    this.elHud.classList.add('hidden');
    this.elPause.classList.add('hidden');
    this.elGameOver.classList.add('hidden');
    this.elVictory.classList.add('hidden');
    this.elStart.classList.remove('hidden');
  }

  startGame() {
    if (this.selectedMode === 'campaign') {
      const ch = getChapterById(this.selectedChapterId);
      if (!this._isChapterUnlocked(ch)) {
        this.sound.hurt();
        return;
      }
    }
    this.sound.init();
    this.state = 'playing';

    const investor = getInvestorById(this.selectedInvestorId);
    this.broker.setInvestor(investor);

    this.activeLevel =
      this.selectedMode === 'campaign'
        ? HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId) || HISTORICAL_LEVELS[0]
        : this.selectedMode === 'daily'
        ? getDailyChallengeLevel()
        : null;

    this.score = 0;
    this.maxLives = this.leverage === 5 ? 1 : this.leverage === 2 ? 2 : 3;
    this.lives = this.maxLives;
    this.passedBestInRun = false;
    this.fever = 0;
    this.feverTimer = 0;
    this.hurtVignette = 0;
    this.closeCallsInRun = 0;
    this.celebrateTimer = 0;
    this.fireworkTimer = 0;
    this.distance = 0;
    this.dividendsCollected = 0;
    this.wallsSmashed = 0;
    this.runStocks.clear();
    this.combo = 1;
    this.comboTimer = 0;

    // Zero-text interactive onboarding prompts on first run
    this.onboardTimer = !this.hasOnboarded ? 9.5 : 0;
    if (!this.hasOnboarded) {
      this.hasOnboarded = true;
      localStorage.setItem(STORAGE_ONBOARD_KEY, '1');
    }

    this.phaseIndex = 0;
    this.phaseTimer = 0;
    this.marketDay = 1;
    // Easier Endless base speed (295) vs level-tailored speed
    this.baseSpeed = this.activeLevel ? this.activeLevel.baseSpeed : 295;
    this.currentSpeed = this.baseSpeed;
    this.invulnTimer = 0;
    this.shakeTimer = 0;
    this.hitstopTimer = 0;
    this.accumulator = 0;
    this.lastFrameTime = 0;
    this._hudCache = {};
    this._hudThrottle = 0;

    // Passive starting power-ups: Ray Dalio & Warren = Stop-Loss Shield!
    this.activePowerups = {
      bull: 0,
      shield: investor.id === 'dalio' || investor.id === 'buffett' ? 999 : 0,
      magnet: 0,
      diamond: 0,
      coffee: 0,
    };

    this.particles.clear();
    this.boss.reset();
    this.runTimer = 0;
    this.ghostRecordTimer = 0;
    this.currentGhostSamples = [];
    this.activeGhost =
      this.activeLevel && this.timeTrialMode && !this.activeLevel.isDaily
        ? this.savedGhosts[this.activeLevel.id] || null
        : null;

    if (this.elHudTimerRow) {
      this.elHudTimerRow.classList.toggle('hidden', !(this.activeLevel && this.timeTrialMode && !this.activeLevel.isDaily));
    }

    const startX = Math.round(Math.min(260, Math.max(110, this.width * 0.22)));
    this.market.reset(this.width, this.height, this.activeLevel, startX);

    const firstCandle = this.market.findCandleUnder(startX) || this.market.candles[0];
    this.broker.reset(startX, firstCandle ? firstCandle.topY : this.height * 0.64);

    this.elStart.classList.add('hidden');
    this.elPause.classList.add('hidden');
    this.elGameOver.classList.add('hidden');
    this.elVictory.classList.add('hidden');
    this.elHud.classList.remove('hidden');

    if (this.activeLevel) {
      this.elLevelProgressWrap.classList.remove('hidden');
      this.elLevelProgressTitle.textContent = `${this.activeLevel.year} · ${this.activeLevel.name.toUpperCase()}`;
      this._setHistoricalTicker(this.activeLevel);
      this._announceCustomBanner(
        `${this.activeLevel.year} — ${this.activeLevel.name.toUpperCase()}`,
        this.activeLevel.subtitle,
        this.activeLevel.accent
      );
      const isBearishEra = ['crash_steps', 'sudden_crash', 'bear_grind'].includes(this.activeLevel.trendPattern);
      this.sound.startMusic(isBearishEra ? 'crash' : 'bull');
    } else {
      this.elLevelProgressWrap.classList.add('hidden');
      this._setDefaultTicker();
      this._announcePhase(MARKET_PHASES[0], false);
      this.sound.startMusic('bull');
    }

    this._updateLivesHud();
    this._updateLevelStocksHud();
    this._updateHud();
  }

  _updateLevelStocksHud() {
    if (!this.elHudLevelStocks) return;
    if (!this.activeLevel || !this.activeLevel.collectibleStocks) {
      this.elHudLevelStocks.innerHTML = '';
      return;
    }
    this.elHudLevelStocks.innerHTML = this.activeLevel.collectibleStocks
      .map((sym) => {
        const key = `${this.activeLevel.id}:${sym}`;
        const got = this.runStocks.has(sym) || this.collectedStocks.has(key);
        return `<span class="stock-slot${got ? ' got' : ''}">${got ? '★ ' : ''}${sym}</span>`;
      })
      .join('');
  }

  _updateLivesHud() {
    if (!this.elLivesHearts) return;
    const inv = this.broker.investor;
    this.elLivesHearts.innerHTML = '';
    for (let i = 0; i < this.maxLives; i++) {
      const alive = i < this.lives;
      const slot = document.createElement('div');
      slot.className = `life-face-slot${alive ? '' : ' lost'}`;
      slot.style.setProperty('--life-accent', inv.accent);

      const faceCanvas = document.createElement('canvas');
      faceCanvas.width = 30;
      faceCanvas.height = 30;
      faceCanvas.className = 'life-face-canvas';
      renderInvestorFaceIcon(faceCanvas, inv, alive);

      slot.appendChild(faceCanvas);
      this.elLivesHearts.appendChild(slot);
    }
    if (this.elLivesCard) {
      this.elLivesCard.classList.toggle('low-lives', this.lives === 1);
    }
  }

  togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.elPause.classList.remove('hidden');
      this.sound.stopMusic();
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.elPause.classList.add('hidden');
      this.lastFrameTime = performance.now();
      this.sound.startMusic(MARKET_PHASES[this.phaseIndex].id);
    }
  }

  _announceCustomBanner(title, sub, color) {
    this.elPhaseBannerTitle.textContent = title;
    this.elPhaseBannerTitle.style.color = color;
    this.elPhaseBanner.style.borderColor = color;
    this.elPhaseBannerSub.textContent = sub;
    this.elPhaseBanner.classList.remove('hidden');
    this.bannerTimer = 3.4;

    this.elPhase.textContent = this.activeLevel ? `${this.activeLevel.year} ERA` : title;
    this.elPhase.style.color = color;
  }

  _announcePhase(phase, playSound = true) {
    this._announceCustomBanner(phase.name, phase.subtitle, phase.color);
    this.elPhaseCard.className = `hud-card phase-card ${phase.id}`;
    this.sound.setPhase(phase.id);
    if (playSound) {
      this.sound.phaseChange(phase.isDanger);
    }
  }

  _triggerShake(magnitude = 8, duration = 0.22) {
    this.shakeMagnitude = Math.max(this.shakeMagnitude, magnitude);
    this.shakeTimer = Math.max(this.shakeTimer, duration);
  }

  _vibrate(pattern) {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  _getTotalMultiplier() {
    const phase = MARKET_PHASES[this.phaseIndex];
    const phaseMult = this.activeLevel ? 1.25 : phase.scoreMult;
    const diamondMult = this.activePowerups.diamond > 0 ? 1.85 : 1;
    const bullMult = this.activePowerups.bull > 0 ? 1.6 : 1;
    const coffeeMult = this.activePowerups.coffee > 0 ? 1.35 : 1; // Focus Bonus!
    const feverMult = this.feverTimer > 0 ? 2.0 : 1;

    const invId = this.broker.investor.id;
    let invMult = 1.0;
    if (invId === 'intern') invMult = 1.05;
    else if (invId === 'mellody') invMult = 1.15;
    else if (invId === 'dalio') invMult = 1.2;
    else if (invId === 'buffett') invMult = 1.3;
    else if (invId === 'burry' && (phase.isDanger || (this.activeLevel && this.activeLevel.trendPattern.includes('crash')))) {
      invMult = 1.2;
    }

    const levMult = this.leverage === 5 ? 1.4 : this.leverage === 2 ? 1.2 : 1.0;
    return this.combo * phaseMult * diamondMult * bullMult * coffeeMult * feverMult * invMult * levMult;
  }

  _addFever(amount) {
    if (this.feverTimer > 0) return;
    const feverUpgradeMult = 1 + (this.upgrades.fever || 0) * 0.15;
    const invId = this.broker.investor.id;
    const invFeverMult = invId === 'nancy' ? 1.25 : invId === 'quant' ? 1.1 : 1.0;
    this.fever = Math.min(100, this.fever + amount * feverUpgradeMult * invFeverMult);
    if (this.fever >= 100) {
      this.fever = 100;
      this.feverTimer = 4.5;
      this.sound.feverStart();
      this._vibrate([25, 30, 40]);
      this._triggerShake(9, 0.25);
      this.particles.shockwave(this.broker.x, this.broker.y - 28, '#ffd54f', 75);
      this.particles.dollarBurst(this.broker.x, this.broker.y - 36, 14, '#ffd54f');
      this.particles.addFloatingText(this.width * 0.5, this.height * 0.28, '🚀 TO THE MOON FEVER! 2x', '#ffd54f', 1.4);
      this._unlockAchievement('to_the_moon');
    }
  }

  _loop(ts) {
    const rawDt = this.lastFrameTime ? (ts - this.lastFrameTime) / 1000 : this.FIXED_DT;
    this.lastFrameTime = ts;
    // Clamp frame delta to prevent spiral-of-death after tab switches or lag spikes
    const frameDt = Math.min(Math.max(rawDt, 0), 0.05);

    if (this.state === 'menu') {
      this.time += frameDt;
      this.market.update(frameDt, 125, this.width, this.height, MARKET_PHASES[0], 1, false, this.time);
      const under = this.market.findCandleUnder(this.broker.baseX);
      if (under) {
        this.broker.y += (under.topY - this.broker.y) * Math.min(1, frameDt * 8);
      }
      this.broker.grounded = true;
      this.broker.runCycle += frameDt * 6;
      this._render();
    } else if (this.state === 'playing') {
      // Fixed-Timestep 120Hz Physics Accumulator for silky, rock-solid platforming!
      this.accumulator += frameDt;
      let steps = 0;
      while (this.accumulator >= this.FIXED_DT && steps < 6 && this.state === 'playing') {
        this._update(this.FIXED_DT);
        this.accumulator -= this.FIXED_DT;
        steps++;
      }
      // Throttled dirty-checked HUD update (~24Hz max -> zero DOM thrashing!)
      this._hudThrottle += frameDt;
      if (this._hudThrottle >= 0.04) {
        this._hudThrottle = 0;
        this._updateHud();
      }
      this._render();
    } else if (this.state === 'celebrating') {
      this._updateCelebration(frameDt);
      this._render();
    } else {
      this._render();
    }

    requestAnimationFrame((nextTs) => this._loop(nextTs));
  }

  _update(dt) {
    this.time += dt;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      return;
    }

    if (this.shakeTimer > 0) {
      this.shakeTimer -= dt;
      if (this.shakeTimer <= 0) this.shakeMagnitude = 0;
    }

    if (this.invulnTimer > 0) {
      this.invulnTimer -= dt;
    }

    if (this.hurtVignette > 0) {
      this.hurtVignette = Math.max(0, this.hurtVignette - dt * 2.2);
    }

    if (this.onboardTimer > 0) {
      this.onboardTimer = Math.max(0, this.onboardTimer - dt);
    }

    // Apply Shop Dash Cooldown upgrade
    if (this.broker.dashCooldown > 0 && (this.upgrades.dash || 0) > 0) {
      this.broker.dashCooldown = Math.max(0, this.broker.dashCooldown - dt * this.upgrades.dash * 0.14);
    }

    if (this.feverTimer > 0) {
      this.feverTimer = Math.max(0, this.feverTimer - dt);
      this.fever = (this.feverTimer / 4.5) * 100;
    }

    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) {
        this.elPhaseBanner.classList.add('hidden');
      }
    }

    if (this.achToastTimer > 0) {
      this.achToastTimer -= dt;
      if (this.achToastTimer <= 0 && this.elAchToast) {
        this.elAchToast.classList.add('hidden');
      }
    }

    // Combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = Math.max(1, +(this.combo - 0.5).toFixed(1));
        this.comboTimer = this.combo > 1 ? 2.8 : 0;
      }
    }

    // Update Power-Up timers
    for (const key of ['bull', 'magnet', 'diamond', 'coffee']) {
      if (this.activePowerups[key] > 0) {
        this.activePowerups[key] = Math.max(0, this.activePowerups[key] - dt);
      }
    }

    // Endless Mode Market Regime Cycling
    if (!this.activeLevel) {
      this.phaseTimer += dt;
      if (this.phaseTimer >= this.phaseDuration) {
        this.phaseTimer = 0;
        this.phaseIndex = (this.phaseIndex + 1) % MARKET_PHASES.length;
        if (this.phaseIndex === 0) {
          this.marketDay++;
          this.particles.addFloatingText(
            this.width * 0.5,
            this.height * 0.3,
            `TRADING DAY ${this.marketDay}!`,
            '#ffb300',
            1.35
          );
        }
        this._announcePhase(MARKET_PHASES[this.phaseIndex], true);
      }
    }

    const phase = MARKET_PHASES[this.phaseIndex];
    const progress = this.activeLevel
      ? Math.min(1, this.market.scrollOffset / Math.max(1, this.market.totalLevelPixels))
      : 0;

    // Gentle speed curve in Endless Mode; tailored speed in Historical Levels
    let targetSpeed;
    if (this.activeLevel) {
      targetSpeed = this.activeLevel.baseSpeed + progress * 65;
    } else {
      const distRamp = Math.min(155, this.distance * 0.048);
      const dayBonus = (this.marketDay - 1) * 20;
      targetSpeed = (this.baseSpeed + distRamp + dayBonus) * phase.speedMult;
    }

    if (this.activePowerups.bull > 0 || this.feverTimer > 0) targetSpeed *= 1.18;
    if (this.broker.isDashing()) targetSpeed *= 1.45;
    if (this.activePowerups.coffee > 0) targetSpeed *= 0.72;

    this.currentSpeed += (targetSpeed - this.currentSpeed) * Math.min(1, dt * 6);

    // Distance & score
    const stepMeters = (this.currentSpeed * dt) / 28;
    this.distance += stepMeters;
    this.score += stepMeters * 18 * this._getTotalMultiplier();
    if (!this.activeLevel && this.bestScore > 1000 && !this.passedBestInRun && this.score > this.bestScore) {
      this.passedBestInRun = true;
      this.sound.alphaGem();
      this.particles.addFloatingText(this.width * 0.5, this.height * 0.22, '★ NEW ALL-TIME HIGH! ★', '#ffd54f', 1.35);
    }
    if (this.score >= 100000) this._unlockAchievement('six_figures');
    if (this.score >= 1000000) this._unlockAchievement('millionaire');

    // Check if the player reached the Grand Wall Street Castle Flagpole!
    if (this.activeLevel) {
      const fp = this.market.finishPalace;
      if (fp && this.broker.x >= fp.flagX - 8) {
        this._startCelebration();
        return;
      }
    }

    // Update Market, Boss & Broker
    const bullActive = this.activePowerups.bull > 0;
    this.market.update(
      dt,
      this.currentSpeed,
      this.width,
      this.height,
      phase,
      this.marketDay,
      bullActive,
      this.time,
      this.activeLevel,
      progress,
      this.particles,
      this.sound
    );

    // Time Trial Stopwatch & Ghost Recording
    if (this.activeLevel && this.timeTrialMode && !this.activeLevel.isDaily) {
      this.runTimer += dt;
      this.ghostRecordTimer += dt;
      if (this.ghostRecordTimer >= 0.08) {
        this.ghostRecordTimer = 0;
        this.currentGhostSamples.push({
          t: +this.runTimer.toFixed(2),
          s: Math.round(this.market.scrollOffset),
          y: Math.round(this.broker.y),
          sl: this.broker.sliding ? 1 : 0,
        });
      }
    }

    // Activate Chapter Finale Boss (Levels 6, 12, 18, 24, 30 & Daily Run) for the final ~15-20s gauntlet!
    if (this.activeLevel && this.activeLevel.isBoss && progress >= 0.68 && !this.boss.active && !this.boss.defeated) {
      const bossId = this.activeLevel.bossId || getLevelChapter(this.activeLevel).bossId;
      if (this.boss.activate(this.width, this.height, bossId)) {
        const pset = BOSS_PRESETS[bossId] || BOSS_PRESETS.iron_bear;
        this._announceCustomBanner(`👹 ${pset.name}!`, pset.subtitle, pset.accent);
        this.sound.phaseChange(true);
      }
    }
    this.boss.update(dt, this.width, this.height, this.broker, this.currentSpeed, this.sound, this.particles);

    const prevY = this.broker.update(dt, this.currentSpeed, this.sound, this.particles, this.activePowerups);
    this._resolveCandleLanding(prevY);
    this._resolveCollectibles(dt);
    this._resolvePowerups();
    this._resolveObstacles();
    this._resolveBossProjectiles();
    this._checkLiquidationFloor();

    this.particles.update(dt, this.currentSpeed);
  }

  /**
   * Rock-solid candlestick landing & auto-step-up so the player NEVER falls off or clips through a valid candle!
   */
  _resolveCandleLanding(prevY) {
    const overlapping = this.market.findCandlesUnderRange(this.broker.x - 14, this.broker.x + 14);

    let bestSurfaceY = null;
    let landedCandle = null;

    for (const c of overlapping) {
      // Case 1: Falling or running onto candle top (generous sweep tolerance for moving candles)
      const landingOnTop = this.broker.vy >= 0 && prevY <= c.topY + 34 && this.broker.y >= c.topY - 8;

      // Case 2: Grounded (or coyote time) smoothly tracking rising OR descending moving candles!
      const stickyTrack =
        (this.broker.grounded || this.broker.coyoteTimer > 0) &&
        this.broker.vy >= -40 &&
        ((this.broker.y >= c.topY - 12 && this.broker.y - c.topY <= 48) ||
          (c.moving && c.topY >= this.broker.y && c.topY - this.broker.y <= 18));

      if (landingOnTop || stickyTrack) {
        if (bestSurfaceY === null || c.topY < bestSurfaceY) {
          bestSurfaceY = c.topY;
          landedCandle = c;
        }
      }
    }

    if (landedCandle !== null) {
      // Short-Squeeze Bounce Pad launches the broker skyward!
      if (landedCandle.bouncePad) {
        this.broker.y = bestSurfaceY - 2;
        this.broker.vy = -860;
        this.broker.grounded = false;
        this.broker.jumpsUsed = 1;
        this.broker.squashX = 0.78;
        this.broker.squashY = 1.28;
        this.sound.doubleJump();
        this._vibrate(18);
        this.particles.shockwave(this.broker.x, bestSurfaceY, '#ffd54f', 58);
        this.particles.addFloatingText(this.broker.x, bestSurfaceY - 46, '▲ SHORT SQUEEZE! ▲', '#ffd54f', 1.1);
        return;
      }

      // Trigger 0.45s Fragile "Bubble" Candle countdown on contact!
      if (landedCandle.bubble && !landedCandle.bubbleTriggered) {
        landedCandle.bubbleTriggered = true;
        this.particles.burst(this.broker.x, bestSurfaceY, '#00e5ff', 6, 110, 3);
      }

      const wasAirborne = !this.broker.grounded && this.broker.vy > 120;
      this.broker.y = bestSurfaceY;
      this.broker.vy = 0;
      this.broker.grounded = true;
      this.broker.jumpsUsed = 0;
      this.broker.coyoteTimer = 0.14;

      if (wasAirborne) {
        this.broker.squashX = 1.22;
        this.broker.squashY = 0.8;
        this.particles.burst(this.broker.x, this.broker.y, landedCandle.bullish ? '#00e676' : '#ff3d5a', 6, 95, 3);
      }
      return;
    }

    // Left the candle edge -> activate generous coyote time
    if (this.broker.grounded) {
      this.broker.grounded = false;
      this.broker.coyoteTimer = 0.14;
    }
  }

  _resolveCollectibles(dt) {
    const magnetOn = this.activePowerups.magnet > 0;
    const magnetRadius = 235 + (this.upgrades.magnet || 0) * 28;
    const bx = this.broker.x;
    const by = this.broker.y - (this.broker.sliding ? 15 : 30);
    const invId = this.broker.investor.id;
    const invYieldMult =
      invId === 'buffett'
        ? 1.4
        : invId === 'nancy'
        ? 1.35
        : invId === 'charlie' || invId === 'mellody'
        ? 1.25
        : invId === 'retail'
        ? 1.1
        : 1.0;
    const yieldMult = (1 + (this.upgrades.yield || 0) * 0.15) * invYieldMult;

    for (let i = this.market.collectibles.length - 1; i >= 0; i--) {
      const c = this.market.collectibles[i];
      const dx = bx - c.x;
      const dy = by - c.y;
      const dist = Math.hypot(dx, dy);

      if (magnetOn && dist < magnetRadius) {
        const pull = 840 * dt;
        c.x += (dx / Math.max(1, dist)) * pull;
        c.y += (dy / Math.max(1, dist)) * pull;
      }

      const pickupRadius = c.type === 'stock' ? 46 : this.broker.sliding ? 32 : 36;
      if (dist < pickupRadius) {
        this.market.collectibles.splice(i, 1);
        this.dividendsCollected++;
        this.combo = Math.min(5, +(this.combo + 0.25).toFixed(2));
        this.comboTimer = 4.0;
        this._vibrate(8);

        if (c.type === 'stock') {
          const payout = Math.round(2500 * this._getTotalMultiplier() * yieldMult);
          this.score += payout;
          this._addFever(16);
          this.sound.alphaGem();
          this._vibrate([20, 25, 30]);
          this.runStocks.add(c.symbol);
          if (this.activeLevel && !this.activeLevel.isDaily) {
            this.collectedStocks.add(`${this.activeLevel.id}:${c.symbol}`);
            localStorage.setItem(STORAGE_STOCKS_KEY, JSON.stringify([...this.collectedStocks]));
          }
          this._updateLevelStocksHud();
          this.particles.shockwave(c.x, c.y, '#ffd54f', 56);
          this.particles.burst(c.x, c.y, '#ffd54f', 16, 230, 4.5);
          this.particles.addFloatingText(c.x, c.y - 16, `★ ${c.symbol} +$${payout.toLocaleString()} ★`, '#ffe082', 1.25);
        } else if (c.type === 'alpha') {
          const payout = Math.round(500 * this._getTotalMultiplier() * yieldMult);
          this.score += payout;
          this._addFever(12);
          this.sound.alphaGem();
          this.particles.burst(c.x, c.y, '#00d4ff', 14, 210, 4);
          this.particles.addFloatingText(c.x, c.y - 12, `+$${payout} α`, '#00d4ff', 1.15);
        } else {
          const payout = Math.round(100 * this._getTotalMultiplier() * yieldMult);
          this.score += payout;
          this._addFever(3.5);
          this.sound.coin(Math.round(this.combo * 2));
          this.particles.dollarBurst(c.x, c.y, 4, '#ffc107');
          this.particles.addFloatingText(c.x, c.y - 10, `+$${payout}`, '#ffd54f', 0.85);
        }
        if (this.dividendsCollected >= 10) this._unlockAchievement('first_trade');
      }
    }
  }

  _resolvePowerups() {
    const bx = this.broker.x;
    const by = this.broker.y - (this.broker.sliding ? 15 : 30);
    const isCathie = this.broker.investor.id === 'wood';

    for (let i = this.market.powerups.length - 1; i >= 0; i--) {
      const p = this.market.powerups[i];
      const dist = Math.hypot(bx - p.x, by - p.y);
      if (dist < 42) {
        this.market.powerups.splice(i, 1);
        // Duplicate Stop-Loss Shield converts into a Hedged Bonus + Fever charge (never wasted!)
        if (p.id === 'shield' && this.activePowerups.shield > 0) {
          const bonus = Math.round(1500 * this._getTotalMultiplier());
          this.score += bonus;
          this._addFever(15);
          this.sound.alphaGem();
          this.particles.burst(p.x, p.y, '#00d4ff', 18, 240, 4);
          this.particles.addFloatingText(p.x, p.y - 18, `🛡️ HEDGED! +$${bonus.toLocaleString()}`, '#00d4ff', 1.15);
          continue;
        }
        let dur = p.duration;
        if (p.id === 'bull') dur = (dur + (this.upgrades.bull || 0) * 0.7) * (isCathie ? 1.2 : 1.0);
        if (p.id === 'magnet') dur += (this.upgrades.magnet || 0) * 1.0;
        this.activePowerups[p.id] = dur;
        this.sound.powerup();
        this._vibrate([15, 20, 15]);
        this.particles.burst(p.x, p.y, p.color, 20, 260, 4.5);
        const tag = p.id === 'coffee' ? `${p.icon} ESPRESSO FOCUS 1.35x!` : `${p.icon} ${p.label}!`;
        this.particles.addFloatingText(p.x, p.y - 18, tag, p.color, 1.2);
      }
    }
  }

  _resolveObstacles() {
    const hb = this.broker.getHitbox();
    const superInvuln = this.activePowerups.bull > 0 || this.feverTimer > 0;
    const burrySmashMult = this.broker.investor.id === 'burry' ? 1.35 : 1.0;

    for (let i = this.market.obstacles.length - 1; i >= 0; i--) {
      const o = this.market.obstacles[i];
      const overlap =
        hb.x < o.x + o.w - 6 &&
        hb.x + hb.w > o.x + 6 &&
        hb.y < o.y + o.h - 6 &&
        hb.y + hb.h > o.y + 6;

      // Close-Call / Near-Miss reward when cleanly dodging an obstacle!
      if (!overlap && !o.nearMissed && o.x + o.w < hb.x && o.x + o.w > hb.x - 28) {
        const vertClose = Math.abs((hb.y + hb.h * 0.5) - (o.y + o.h * 0.5)) < 85;
        if (vertClose) {
          o.nearMissed = true;
          this.closeCallsInRun++;
          if (this.closeCallsInRun >= 3) this._unlockAchievement('close_shave');
          const invId = this.broker.investor.id;
          const ccMult = invId === 'charlie' ? 1.3 : invId === 'retail' ? 1.1 : 1.0;
          const bonus = Math.round(250 * this._getTotalMultiplier() * ccMult);
          this.score += bonus;
          this._addFever(8);
          this.sound.closeCall();
          this.particles.addFloatingText(this.broker.x, this.broker.y - 78, `CLOSE CALL! +$${bonus}`, '#00d4ff', 0.95);
        }
      }

      if (!overlap) continue;

      // Super Mario-style STOMP BOUNCE on flying Bear Drones! Falling onto top crushes it & recharges Double Jump!
      const isDroneStomp = o.type === 'drone' && this.broker.vy > 0 && this.broker.y <= o.y + o.h * 0.72;
      if (isDroneStomp) {
        o.smashed = true;
        this.wallsSmashed++;
        if (this.wallsSmashed >= 3) this._unlockAchievement('wall_breaker');
        this.broker.vy = -650;
        this.broker.jumpsUsed = 1; // Recharges Double Jump in mid-air!
        this.broker.squashX = 0.8;
        this.broker.squashY = 1.24;
        const bonus = Math.round(800 * this._getTotalMultiplier() * burrySmashMult);
        this.score += bonus;
        this._addFever(14);
        this.sound.doubleJump();
        this._vibrate(20);
        this.particles.shockwave(o.x + o.w * 0.5, o.y + o.h * 0.5, '#00e676', 54);
        this.particles.burst(o.x + o.w * 0.5, o.y + o.h * 0.5, '#ff3d5a', 18, 280, 5);
        this.particles.addFloatingText(o.x, o.y - 18, `🐻 SHORT COVERED! +$${bonus}`, '#00e676', 1.2);
        continue;
      }

      // Red Resistance Walls & Margin Call Beams MUST be dodged (Jump / Slide) — Dash cannot smash them!
      // Only Bull Rush or TO THE MOON Fever smashes walls/lasers; Dash still smashes flying Bear Drones & Spikes.
      const canSmash = superInvuln || (this.broker.isDashing() && o.type !== 'wall' && o.type !== 'laser');
      if (canSmash) {
        o.smashed = true;
        this.wallsSmashed++;
        if (this.wallsSmashed >= 3) this._unlockAchievement('wall_breaker');
        const bonus = Math.round(450 * this._getTotalMultiplier() * burrySmashMult);
        this.score += bonus;
        this._addFever(14);
        this.sound.smash();
        this._triggerShake(10, 0.22);
        this.hitstopTimer = 0.032;
        this.particles.burst(o.x + o.w * 0.5, o.y + o.h * 0.5, '#ff3d5a', 20, 310, 5.5);
        this.particles.dollarBurst(o.x + o.w * 0.5, o.y, 7, '#00e676');
        const label = o.type === 'drone' ? `SHORT CRUSHED! +$${bonus}` : `SMASHED! +$${bonus}`;
        this.particles.addFloatingText(o.x, o.y - 16, label, '#00e676', 1.15);
        continue;
      }

      if (this.invulnTimer > 0) continue;

      if (this.activePowerups.shield > 0) {
        this.activePowerups.shield = 0;
        this.invulnTimer = 1.2;
        o.smashed = true;
        this.sound.shieldSave();
        this._triggerShake(9, 0.25);
        this.particles.burst(this.broker.x, this.broker.y - 28, '#00d4ff', 24, 280, 5);
        this.particles.addFloatingText(this.broker.x, this.broker.y - 70, '🛡️ STOP-LOSS TRIGGERED!', '#00d4ff', 1.25);
        continue;
      }

      const reasons = {
        wall: 'LIQUIDATED · HIT RED RESISTANCE WALL',
        laser: 'LIQUIDATED · MARGIN CALLED',
        spike: 'LIQUIDATED · CAUGHT IN A BEAR TRAP',
        drone: 'LIQUIDATED · INTERCEPTED BY BEAR DRONE',
      };
      o.smashed = true;
      this._takeDamage(reasons[o.type] || 'LIQUIDATED · MARKET CRASH', false);
      return;
    }
  }

  _resolveBossProjectiles() {
    if (!this.boss.active || this.boss.projectiles.length === 0) return;
    const hb = this.broker.getHitbox();
    const superInvuln = this.activePowerups.bull > 0 || this.feverTimer > 0;

    for (let i = this.boss.projectiles.length - 1; i >= 0; i--) {
      const p = this.boss.projectiles[i];
      const overlap =
        hb.x < p.x + p.w - 4 &&
        hb.x + hb.w > p.x + 4 &&
        hb.y < p.y + p.h - 4 &&
        hb.y + hb.h > p.y + 4;
      if (!overlap) continue;

      p.smashed = true;
      if (superInvuln) {
        this.score += Math.round(500 * this._getTotalMultiplier());
        this.sound.smash();
        this.particles.burst(p.x, p.y, '#ff3d5a', 14, 240, 4.5);
        continue;
      }
      if (this.invulnTimer > 0) continue;
      if (this.activePowerups.shield > 0) {
        this.activePowerups.shield = 0;
        this.invulnTimer = 1.2;
        this.sound.shieldSave();
        this.particles.addFloatingText(this.broker.x, this.broker.y - 70, '🛡️ SHIELDED BOSS HIT!', '#00d4ff', 1.2);
        continue;
      }
      this._takeDamage('LIQUIDATED · CRUSHED BY MEGA BEAR BOSS', false);
      return;
    }
  }

  _takeDamage(reason, isFall) {
    this.lives = Math.max(0, this.lives - 1);
    this._updateLivesHud();

    if (this.lives <= 0) {
      this._gameOver(reason);
      return;
    }

    this.invulnTimer = 1.65;
    this.hurtVignette = 1.0;
    this._vibrate(45);
    this.sound.hurt();
    this._triggerShake(11, 0.28);
    this.particles.burst(this.broker.x, this.broker.y - 28, '#ff3d5a', 18, 250, 4.5);

    if (isFall) {
      this.broker.y = this.height * 0.4;
      this.broker.vy = -440;
      this.broker.jumpsUsed = 0;
      this.particles.addFloatingText(
        this.broker.x + 20,
        this.height * 0.38,
        `BAILOUT! -1 ♥ (${this.lives} LEFT)`,
        '#ff6e7f',
        1.2
      );
    } else {
      this.particles.addFloatingText(
        this.broker.x,
        this.broker.y - 72,
        `-1 ♥ (${this.lives} LEFT)`,
        '#ff3d5a',
        1.2
      );
    }
  }

  _checkLiquidationFloor() {
    if (this.broker.y > this.height - 6) {
      if (this.activePowerups.shield > 0 || this.activePowerups.bull > 0) {
        if (this.activePowerups.shield > 0 && this.activePowerups.bull <= 0) {
          this.activePowerups.shield = 0;
        }
        this.invulnTimer = 1.3;
        this.broker.y = this.height * 0.4;
        this.broker.vy = -440;
        this.broker.jumpsUsed = 0;
        this.sound.shieldSave();
        this._triggerShake(10, 0.25);
        this.particles.burst(this.broker.x, this.height - 20, '#00d4ff', 26, 320, 5);
        this.particles.addFloatingText(this.broker.x + 20, this.height * 0.4, '🛡️ STOP-LOSS RESCUE!', '#00d4ff', 1.3);
      } else {
        this._takeDamage('LIQUIDATED · FELL BELOW SUPPORT FLOOR', true);
      }
    }
  }

  _startCelebration() {
    this.state = 'celebrating';
    this.broker.celebrating = true;
    this.celebrateTimer = 2.8;
    this.fireworkTimer = 0;
    this.sound.stopMusic();

    // Defeat the Chapter Boss triumphantly at the Castle gates!
    const bossReward = this.boss.defeat(this.particles, this.sound);
    if (bossReward > 0) {
      this.score += bossReward;
    }

    this.sound.victoryFanfare();

    if (this.activeLevel) {
      this.distance = this.activeLevel.distanceGoal;
      this._updateHud();
    }

    const fp = this.market.finishPalace;
    const fx = fp ? fp.flagX : this.broker.x;
    const fy = fp ? fp.y - 120 : this.broker.y - 80;
    this.particles.dollarBurst(fx, fy, 16, '#00e676');
    this.particles.burst(fx, fy, '#ffd54f', 26, 320, 5);
    this.particles.addFloatingText(
      this.width * 0.5,
      this.height * 0.26,
      '🔔 CLOSING BELL! ERA CONQUERED! 🔔',
      '#ffd54f',
      1.45
    );
  }

  _updateCelebration(dt) {
    this.time += dt;
    this.celebrateTimer -= dt;

    const fp = this.market.finishPalace;
    if (fp) {
      fp.flagRaise = Math.min(1, fp.flagRaise + dt * 1.15);

      const doorCenterX = fp.palaceX + fp.w * 0.5;
      if (this.broker.x < doorCenterX) {
        this.broker.x = Math.min(doorCenterX, this.broker.x + 175 * dt);
        this.broker.runCycle += dt * 14;
      }
      this.broker.y = fp.y - Math.abs(Math.sin(this.time * 9)) * 22;
      this.broker.grounded = true;
      this.broker.sliding = false;
      this.broker.flipAngle = 0;
    }

    this.fireworkTimer -= dt;
    if (this.fireworkTimer <= 0) {
      this.fireworkTimer = 0.36;
      const colors = ['#00e676', '#ffd54f', '#00d4ff', '#ff3d5a', '#b388ff'];
      const col = colors[Math.floor(Math.random() * colors.length)];
      const rx = (fp ? fp.palaceX : this.width * 0.45) + (Math.random() - 0.2) * 260;
      const ry = this.height * (0.14 + Math.random() * 0.24);
      this.particles.burst(rx, ry, col, 24, 260, 4.5);
      this.particles.dollarBurst(rx, ry, 6, '#ffd54f');
    }

    this.particles.update(dt, 0);

    if (this.celebrateTimer <= 0) {
      this._levelVictory();
    }
  }

  _levelVictory() {
    this.state = 'victory';
    this.sound.stopMusic();
    this.sound.powerup();
    this.particles.dollarBurst(this.broker.x, this.broker.y - 30, 18, '#00e676');

    const lvl = this.activeLevel;
    // Deposit earnings into persistent Hedge Fund Vault!
    const vaultBonus = lvl.isDaily ? 5000 : 0;
    this._creditVault(Math.floor(this.score) + vaultBonus);

    // 3-Star Rating (1★ = Cleared, 2★ = >=2 lives left, 3★ = Flawless 3 lives!)
    const earnedStars = this.lives >= 3 ? 3 : this.lives === 2 ? 2 : 1;

    if (lvl.isDaily) {
      const prev = this.dailyRecord[lvl.dateKey];
      this.dailyRecord[lvl.dateKey] = {
        cleared: true,
        score: Math.max(prev ? prev.score : 0, Math.floor(this.score)),
        investorId: this.broker.investor.id,
      };
      localStorage.setItem(STORAGE_DAILY_KEY, JSON.stringify(this.dailyRecord));
      this._renderDailyCard();
      this._unlockAchievement('daily_grinder');
    } else {
      this.completedLevels.add(lvl.id);
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify([...this.completedLevels]));
      this.levelStars[lvl.id] = Math.max(this.levelStars[lvl.id] || 0, earnedStars);
      localStorage.setItem(STORAGE_STARS_KEY, JSON.stringify(this.levelStars));
      this._recordLevelScore(lvl.id, this.score, this.broker.investor.id);
      this._unlockAchievement('history_maker');
      if (earnedStars >= 3) this._unlockAchievement('flawless_era');
      if (this.completedLevels.size >= HISTORICAL_LEVELS.length) this._unlockAchievement('century_master');

      // Save Time Trial Ghost Run if faster than previous record!
      if (this.timeTrialMode && this.runTimer > 0) {
        const prevG = this.savedGhosts[lvl.id];
        if (!prevG || this.runTimer < prevG.time) {
          this.savedGhosts[lvl.id] = {
            time: +this.runTimer.toFixed(2),
            investorId: this.broker.investor.id,
            samples: this.currentGhostSamples,
          };
          localStorage.setItem(STORAGE_GHOSTS_KEY, JSON.stringify(this.savedGhosts));
        }
      }
    }

    if (this.elVictoryStars) {
      this.elVictoryStars.textContent = '★ '.repeat(earnedStars).trim() + (earnedStars < 3 ? ' ' + '☆ '.repeat(3 - earnedStars).trim() : '');
    }

    this._renderLeaderboard();
    this._vibrate([30, 40, 60]);

    const timeSummary =
      this.timeTrialMode && !lvl.isDaily ? ` · ⏱️ ${this._formatTime(this.runTimer)}` : '';
    this.elVictoryEra.textContent = `${lvl.year} · ${lvl.name.toUpperCase()} — CLEARED!${timeSummary} (+${this._formatMoney(this.score + vaultBonus)} TO VAULT)`;
    this.elVictoryScore.textContent = this._formatMoney(this.score);
    this.elVictoryCoins.textContent = String(this.dividendsCollected);
    this.elVictorySmashed.textContent = String(this.wallsSmashed);

    if (!lvl.isDaily && lvl.id < HISTORICAL_LEVELS.length) {
      const next = HISTORICAL_LEVELS[lvl.id];
      const nextCh = getChapterById(next.chapterId);
      if (this._isChapterUnlocked(nextCh)) {
        this.elBtnNextLevel.textContent = `NEXT: ${next.year} ${next.name.toUpperCase()} ▶`;
      } else {
        this.elBtnNextLevel.textContent = `🗺️ ${nextCh.code} NEEDS ${nextCh.unlockStars}★ OR ${nextCh.unlockMedallions} MEDALLIONS`;
      }
      this.elBtnNextLevel.classList.remove('hidden');
    } else {
      this.elBtnNextLevel.textContent = '🏦 BACK TO CHAPTER MAP & SHOP';
    }

    this.elHud.classList.add('hidden');
    this.elVictory.classList.remove('hidden');
  }

  _gameOver(reason) {
    this.state = 'gameover';
    this.sound.stopMusic();
    this.sound.gameOver();
    this._triggerShake(14, 0.35);
    this.particles.burst(this.broker.x, this.broker.y - 25, '#ff3d5a', 26, 280, 5);

    const finalScore = Math.max(0, Math.floor(this.score));
    // Bank run earnings into Hedge Fund Vault!
    this._creditVault(finalScore);

    let isNewRecord = false;
    if (!this.activeLevel) {
      this._recordEndlessScore(finalScore, this.distance, this.broker.investor.id);
      this._renderLeaderboard();
      if (finalScore > this.bestScore) {
        isNewRecord = true;
        this.bestScore = finalScore;
        localStorage.setItem(STORAGE_BEST_KEY, String(this.bestScore));
        this._syncBestDisplays();
      }
    } else if (this.activeLevel.isDaily) {
      const prev = this.dailyRecord[this.activeLevel.dateKey];
      if (!prev || finalScore > prev.score) {
        this.dailyRecord[this.activeLevel.dateKey] = {
          cleared: prev ? prev.cleared : false,
          score: finalScore,
          investorId: this.broker.investor.id,
        };
        localStorage.setItem(STORAGE_DAILY_KEY, JSON.stringify(this.dailyRecord));
        this._renderDailyCard();
      }
    }

    this.elGameOverReason.textContent = reason;
    this.elNewRecord.classList.toggle('hidden', !isNewRecord);
    this.elStatScore.textContent = this._formatMoney(finalScore);
    this.elStatBest.textContent = this._formatMoney(this.bestScore);
    this.elStatDistance.textContent = this.activeLevel
      ? `${Math.floor(this.distance)}m / ${this.activeLevel.distanceGoal}m`
      : `${Math.floor(this.distance)}m`;
    this.elStatCoins.textContent = String(this.dividendsCollected);
    this.elStatSmashed.textContent = String(this.wallsSmashed);
    this.elStatDays.textContent = this.activeLevel ? this.activeLevel.year : String(this.marketDay);

    this.elHud.classList.add('hidden');
    this.elGameOver.classList.remove('hidden');
  }

  _updateHud() {
    const cache = this._hudCache;
    const scoreStr = this._formatMoney(this.score);
    if (cache.score !== scoreStr) {
      cache.score = scoreStr;
      this.elScore.textContent = scoreStr;
    }

    const comboStr = `${this._getTotalMultiplier().toFixed(1)}x`;
    if (cache.combo !== comboStr) {
      cache.combo = comboStr;
      this.elCombo.textContent = comboStr;
    }

    const speedRatio = (this.currentSpeed / this.baseSpeed).toFixed(1);
    const dayStr = this.activeLevel
      ? `${this.broker.investor.name.toUpperCase()} · ${speedRatio}x SPD`
      : `DAY ${this.marketDay} · ${speedRatio}x SPD`;
    if (cache.day !== dayStr) {
      cache.day = dayStr;
      this.elDay.textContent = dayStr;
    }

    if (this.activeLevel) {
      const pct = this.state === 'celebrating'
        ? 100
        : Math.min(99, Math.round((this.market.scrollOffset / Math.max(1, this.market.totalLevelPixels)) * 100));
      if (cache.pct !== pct) {
        cache.pct = pct;
        this.elLevelProgressPct.textContent = `${pct}%`;
        this.elLevelProgressFill.style.width = `${pct}%`;
        const displayMeters = Math.round((pct / 100) * this.activeLevel.distanceGoal);
        this.elDistance.textContent = `${displayMeters}/${this.activeLevel.distanceGoal}m`;
      }
      if (this.timeTrialMode && !this.activeLevel.isDaily && this.elHudTimer) {
        this.elHudTimer.textContent = `⏱️ ${this._formatTime(this.runTimer)}`;
        if (this.elHudGhostDelta) {
          if (this.activeGhost && this.activeGhost.samples.length > 0) {
            const gs = this._sampleGhostAt(this.runTimer);
            const diffPx = this.market.scrollOffset - gs.s;
            const ahead = diffPx >= 0;
            this.elHudGhostDelta.textContent = ahead
              ? `👻 AHEAD (+${Math.round(diffPx / 28)}m)`
              : `👻 BEHIND (${Math.round(diffPx / 28)}m)`;
            this.elHudGhostDelta.className = `ghost-delta ${ahead ? 'ahead' : 'behind'}`;
          } else {
            this.elHudGhostDelta.textContent = '👻 RECORDING NEW GHOST';
            this.elHudGhostDelta.className = 'ghost-delta';
          }
        }
      }
    } else {
      const distStr = `${Math.floor(this.distance)}m`;
      if (cache.dist !== distStr) {
        cache.dist = distStr;
        this.elDistance.textContent = distStr;
      }
    }

    const dashReadyPct =
      this.broker.dashCooldown <= 0
        ? 100
        : Math.round(Math.max(0, Math.min(100, (1 - this.broker.dashCooldown / this.broker.dashMaxCooldown) * 100)));
    if (cache.dash !== dashReadyPct) {
      cache.dash = dashReadyPct;
      this.elDashFill.style.width = `${dashReadyPct}%`;
    }

    if (this.elFeverFill && this.elFeverPct) {
      const fpct = Math.round(this.fever);
      const feverActive = this.feverTimer > 0;
      if (cache.fever !== fpct || cache.feverActive !== feverActive) {
        cache.fever = fpct;
        cache.feverActive = feverActive;
        this.elFeverFill.style.width = `${fpct}%`;
        this.elFeverPct.textContent = feverActive ? 'MAX!' : `${fpct}%`;
        if (this.elFeverCard) this.elFeverCard.classList.toggle('active', feverActive);
      }
    }

    // Dirty-checked power-up pills (only touches DOM when active power-ups or quantized bars change!)
    const pills = [];
    for (const def of POWERUP_TYPES) {
      const rem = this.activePowerups[def.id];
      if (rem > 0) {
        if (def.id === 'shield') {
          pills.push(
            `<div class="pu-badge" style="border-color:${def.color};color:${def.color}">${def.icon} ${def.label} <span>ARMED</span></div>`
          );
        } else {
          const pct = Math.round(Math.min(100, (rem / def.duration) * 100) / 5) * 5;
          pills.push(
            `<div class="pu-badge" style="border-color:${def.color};color:${def.color}">
              ${def.icon} ${def.label}
              <div class="pu-bar"><div class="pu-bar-fill" style="width:${pct}%;background:${def.color}"></div></div>
            </div>`
          );
        }
      }
    }
    const pillsHtml = pills.join('');
    if (cache.pills !== pillsHtml) {
      cache.pills = pillsHtml;
      this.elPowerups.innerHTML = pillsHtml;
    }
  }

  _sampleGhostAt(t) {
    const samples = this.activeGhost.samples;
    if (!samples || samples.length === 0) return { s: 0, y: 300, sl: 0 };
    if (t <= samples[0].t) return samples[0];
    const last = samples[samples.length - 1];
    if (t >= last.t) return last;
    let lo = 0;
    let hi = samples.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].t <= t) lo = mid;
      else hi = mid;
    }
    const a = samples[lo];
    const b = samples[hi];
    const frac = (t - a.t) / Math.max(0.001, b.t - a.t);
    return {
      s: a.s + (b.s - a.s) * frac,
      y: a.y + (b.y - a.y) * frac,
      sl: a.sl,
    };
  }

  _drawGhost(ctx) {
    if (!this.timeTrialMode || !this.activeGhost || this.state !== 'playing') return;
    const gs = this._sampleGhostAt(this.runTimer);
    const gx = this.broker.baseX + (gs.s - this.market.scrollOffset);
    if (gx < -60 || gx > this.width + 60) return;

    const inv = getInvestorById(this.activeGhost.investorId);
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.translate(gx, gs.y);
    drawInvestorCelShaded(ctx, inv, {
      runCycle: this.time * 12,
      sliding: gs.sl === 1,
      grounded: true,
      time: this.time,
      scale: 1.04,
    });
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#00d4ff';
    ctx.font = '900 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`👻 ${this._formatTime(this.activeGhost.time)}`, 0, -74);
    ctx.restore();
  }

  _render() {
    const ctx = this.ctx;
    ctx.save();

    if (this.shakeTimer > 0 && this.shakeMagnitude > 0) {
      const sx = (Math.random() - 0.5) * this.shakeMagnitude * 2;
      const sy = (Math.random() - 0.5) * this.shakeMagnitude * 2;
      ctx.translate(sx, sy);
    }

    const phase = MARKET_PHASES[this.phaseIndex];
    const liveAltitude = this.state === 'playing' || this.state === 'celebrating' ? this.broker.y : null;
    this.market.drawBackground(ctx, this.width, this.height, phase, this.time, this.activeLevel, liveAltitude);
    this.market.drawWorld(ctx, this.time, this.width);
    this.boss.draw(ctx, this.time, this.width);
    this._drawGhost(ctx);

    const showBroker = this.invulnTimer <= 0 || Math.floor(this.time * 18) % 2 === 0;
    if (showBroker) {
      this.broker.draw(ctx, this.time, this.activePowerups);
    }

    this.particles.draw(ctx);

    // Soft red damage flash vignette
    if (this.hurtVignette > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 61, 90, ${this.hurtVignette * 0.25})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    // Zero-text Interactive Onboarding Hints on very first run
    if (this.state === 'playing' && this.onboardTimer > 0) {
      const msg =
        this.onboardTimer > 6.3
          ? 'SPACE / TAP → JUMP OVER WALLS'
          : this.onboardTimer > 3.2
          ? 'S / SWIPE ↓ → SLIDE UNDER MARGIN CALLS'
          : 'SHIFT / SWIPE → → AIR DASH ACROSS GAPS';
      ctx.save();
      ctx.font = '800 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(msg).width + 28;
      ctx.fillStyle = 'rgba(10, 16, 28, 0.85)';
      ctx.strokeStyle = '#00d4ff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(this.width * 0.5 - tw * 0.5, this.height - 76, tw, 32, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e0f7ff';
      ctx.fillText(msg, this.width * 0.5, this.height - 56);
      ctx.restore();
    }

    if (this.activePowerups.coffee > 0) {
      ctx.save();
      const vig = ctx.createRadialGradient(
        this.width * 0.5,
        this.height * 0.5,
        this.height * 0.35,
        this.width * 0.5,
        this.height * 0.5,
        this.width * 0.72
      );
      vig.addColorStop(0, 'rgba(255, 145, 0, 0)');
      vig.addColorStop(1, 'rgba(255, 145, 0, 0.18)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    ctx.restore();
  }
  _sharePnLCard(btnEl) {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 360;
    const ctx = c.getContext('2d');

    // Deep Wall Street Terminal Card background
    const g = ctx.createLinearGradient(0, 0, 640, 360);
    g.addColorStop(0, '#0a1222');
    g.addColorStop(1, '#12223d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 360);

    ctx.strokeStyle = '#00e676';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 616, 336);

    ctx.fillStyle = '#00e676';
    ctx.font = '900 28px monospace';
    ctx.fillText('THE BULL RUN · P&L STATEMENT', 34, 62);

    const modeLabel = this.activeLevel
      ? `${this.activeLevel.year} · ${this.activeLevel.name.toUpperCase()}`
      : 'ENDLESS MARKET SPRINT';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 15px monospace';
    ctx.fillText(modeLabel, 34, 92);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px monospace';
    ctx.fillText(this._formatMoney(this.score), 34, 168);

    ctx.fillStyle = '#ffd54f';
    ctx.font = '700 18px monospace';
    ctx.fillText(
      `INVESTOR: ${this.broker.investor.name.toUpperCase()} (${this.broker.investor.title})`,
      34,
      214
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 15px monospace';
    ctx.fillText(
      `DISTANCE: ${Math.floor(this.distance)}m   ·   DIVIDENDS: ${this.dividendsCollected}   ·   WALLS SMASHED: ${this.wallsSmashed}`,
      34,
      250
    );
    ctx.fillStyle = '#00d4ff';
    ctx.font = '700 13px monospace';
    ctx.fillText('PLAY THE BULL RUN — CAN YOU BEAT MY PORTFOLIO?', 34, 316);

    // Draw investor face badge on right
    const badge = document.createElement('canvas');
    badge.width = 110;
    badge.height = 110;
    renderInvestorFaceIcon(badge, this.broker.investor, true);
    ctx.drawImage(badge, 490, 96);

    const url = c.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `the-bull-run-pnl-${Math.floor(this.score)}.png`;
    a.click();

    if (btnEl) {
      const old = btnEl.textContent;
      btnEl.textContent = '✓ P&L CARD SAVED!';
      setTimeout(() => {
        btnEl.textContent = old;
      }, 2000);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__candleRun = new CandleRunGame();
});
