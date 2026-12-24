import { SoundEngine } from './audio.js?v=48';
import { BOSS_PRESETS, GiantBearBoss } from './boss.js?v=48';
import { Broker } from './broker.js?v=46';
import { haptics } from './haptics.js?v=46';
import { createTranslator, detectDefaultLanguage, LANGUAGES, translateAchievement, translateStockShortFact, translateStockStory } from './i18n.js?v=49';
import { drawGhostCharacter, drawInvestorCelShaded, getInvestorById, INVESTORS, onInvestorSpritesReady, renderInvestorFaceIcon, renderInvestorPortrait } from './investors.js?v=43';
import { CHAPTERS, getChapterById, getChapterLevels, getDailyChallengeLevel, getLevelChapter, HISTORICAL_LEVELS } from './levels.js?v=43';
import { LiveTickerFeed } from './liveTicker.js?v=43';
import { computeGhostParTime, MARKET_PHASES, MarketWorld, POWERUP_TYPES } from './market.js?v=49';
import { ParticleSystem } from './particles.js?v=43';
import { getRandomInvestorQuote } from './quotes.js?v=43';
import { getStockDetails, renderStockMedallionCanvas, STOCK_LIST } from './stocks.js?v=43';

// Clean 2-Tab Quick Guide: ONLY How to Play & Power-Ups!
const TUTORIAL_PAGES = [
  {
    items: [
      { icon: '⬆️', title: 'Jump & Double Jump', text: 'Tap / Swipe Up (or SPACE / W / ↑) to jump gaps & Red Walls. Tap mid-air for a Double Jump flip!' },
      { icon: '⬇️', title: 'Slide & Fast-Fall', text: 'Hold SLIDE / Swipe Down (or S / ↓) to slide under Margin Call beams. Press mid-air to drop fast!' },
      { icon: '⚡', title: 'Air Dash (Buy the Dip)', text: 'Press DASH / Swipe Right (or SHIFT / D) for a speed burst! Essential to beat the Ghost in Ghost Mode!' },
      { icon: '⭐', title: 'Coins, Stars & Leverage', text: 'Earn 1–3★ based on Coins collected (even in 2x/5x Leverage!). Unlock Chapters with ★ or Medallions!' },
    ],
  },
  {
    items: [
      { icon: '🐂', title: 'Bull Rush', text: 'Unstoppable green surge that smashes every wall, laser, trap & drone for big bonus payouts!' },
      { icon: '🛡️', title: 'Stop-Loss Shield', text: 'Absorbs 1 obstacle hit or rescues you from a liquidation fall without losing a life.' },
      { icon: '🧲', title: 'QE Magnet', text: 'Pulls nearby golden Dividends & Alpha Gems straight into your portfolio.' },
      { icon: '💎', title: 'Diamond Hands & ☕ Espresso', text: 'Diamond Hands gives 1.85x gains & fast Dash! Espresso slows time with a 1.35x Focus bonus!' },
    ],
  },
];

const ERA_MUSIC_LABELS = {
  jazz_20s: '🎷 1920s JAZZ',
  synth_80s: '🎹 80s SYNTH',
  techno_00s: '⚡ 00s TECHNO',
  electro_10s: '🔥 10s ELECTRO',
  quantum_20s: '🌌 QUANTUM AI',
};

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
const STORAGE_GHOST_WINS_KEY = 'bull_run_ghost_wins_v1';
const STORAGE_LANG_KEY = 'bull_run_lang_v1';
const STORAGE_ORACLE_SECRET_KEY = 'bull_run_oracle_secret_v1';
const STORAGE_INVULN_KEY = 'bull_run_invuln_v1';
const STORAGE_CTRL_KEY = 'bull_run_controls_v1';
const STORAGE_LOGIN_KEY = 'bull_run_login_days_v1';
const STORAGE_COMIC_SEEN_KEY = 'bull_run_seen_comics_v1';
const STORAGE_INTRO_TUT_KEY = 'bull_run_intro_tut_v1';
const STORAGE_HAPTICS_KEY = 'bull_run_haptics_v1';

// Balanced Store Upgrades: +4% per level -> MAX +20% at Level 5 (Meaningful long-term progression costs!)
const SHOP_UPGRADES = [
  { id: 'yield', icon: '💰', name: 'Dividend Yield', desc: '+4%/lvl dividend value (max +20%)', baseCost: 450000, maxLvl: 5 },
  { id: 'magnet', icon: '🧲', name: 'QE Magnet', desc: '+4%/lvl magnet range & time (max +20%)', baseCost: 350000, maxLvl: 5 },
  { id: 'bull', icon: '🐂', name: 'Bull Rush', desc: '+4%/lvl surge duration (max +20%)', baseCost: 500000, maxLvl: 5 },
  { id: 'dash', icon: '⚡', name: 'Dash Smash', desc: '+4%/lvl Dash smash bonus (max +20%)', baseCost: 400000, maxLvl: 5 },
  { id: 'fever', icon: '🚀', name: 'Fever Surge', desc: '+4%/lvl faster Fever charge (max +20%)', baseCost: 600000, maxLvl: 5 },
];

// 30 Achievements including #30 PLATINUM TROPHY unlocked at 100%!
const ACHIEVEMENTS = [
  { id: 'first_trade', icon: '💵', name: 'First Trade', desc: 'Collect 10 Dividends in a run', tier: 'EASY', reward: 5000 },
  { id: 'coin_collector', icon: '🪙', name: 'Dividend Hunter', desc: 'Collect 50 Dividends in a run', tier: 'EASY', reward: 10000 },
  { id: 'wall_breaker', icon: '🧱', name: 'Wall Breaker', desc: 'Smash or stomp 3 hazards in a run', tier: 'EASY', reward: 8000 },
  { id: 'close_shave', icon: '⚡', name: 'Close Shave', desc: 'Score 3 Close Calls in a run', tier: 'EASY', reward: 10000 },
  { id: 'to_the_moon', icon: '🚀', name: 'To The Moon!', desc: 'Trigger TO THE MOON Fever', tier: 'EASY', reward: 12000 },
  { id: 'history_maker', icon: '🏰', name: 'History Maker', desc: 'Clear any Campaign level', tier: 'EASY', reward: 15000 },
  { id: 'first_medallion', icon: '🏅', name: 'Blue-Chip Relic', desc: 'Collect your first Stock Medallion', tier: 'EASY', reward: 10000 },
  { id: 'first_upgrade', icon: '🛠️', name: 'Desk Upgrade', desc: 'Buy any upgrade in the Shop', tier: 'EASY', reward: 15000 },
  { id: 'ghost_first', icon: '👻', name: 'Ghost Buster', desc: 'Beat the Ghost on any level', tier: 'MEDIUM', reward: 25000 },
  { id: 'flawless_era', icon: '⭐', name: '3-Star Trader', desc: 'Earn 3 Stars on any level', tier: 'MEDIUM', reward: 30000 },
  { id: 'daily_grinder', icon: '📅', name: 'Daily Grinder', desc: 'Clear a Daily Market Challenge', tier: 'MEDIUM', reward: 40000 },
  { id: 'margin_win', icon: '📈', name: 'Margin Maverick', desc: 'Clear any level on 2x Margin Leverage', tier: 'MEDIUM', reward: 35000 },
  { id: 'degen_win', icon: '🔥', name: '5x Degen Legend', desc: 'Clear any level on 5x Degen Leverage', tier: 'HARD', reward: 75000 },
  { id: 'drone_stomper', icon: '🤖', name: 'Short Squeezer', desc: 'Stomp-bounce a flying Bear Drone', tier: 'MEDIUM', reward: 25000 },
  { id: 'six_figures', icon: '💼', name: 'Six-Figure Run', desc: 'Hit $100,000 in a single run', tier: 'MEDIUM', reward: 50000 },
  { id: 'ch1_boss', icon: '🎩', name: 'Iron Bear Melted', desc: 'Clear Chapter 1 & defeat Iron Bear 1929', tier: 'MEDIUM', reward: 40000 },
  { id: 'ch2_boss', icon: '🖥️', name: 'Algo Unplugged', desc: 'Clear Chapter 2 & defeat Black Monday Algo', tier: 'MEDIUM', reward: 60000 },
  { id: 'ch3_boss', icon: '🧊', name: 'Subprime Survivor', desc: 'Clear Chapter 3 & defeat Subprime Leviathan', tier: 'HARD', reward: 80000 },
  { id: 'ch4_boss', icon: '👾', name: 'Overlord Liquidated', desc: 'Clear Chapter 4 & defeat Hedge Fund Overlord', tier: 'HARD', reward: 120000 },
  { id: 'ch5_boss', icon: '🌌', name: 'Singularity Master', desc: 'Clear Chapter 5 & defeat Singularity Apex Bear', tier: 'LEGEND', reward: 250000 },
  { id: 'stars_30', icon: '🌟', name: 'Rising Star', desc: 'Earn 30 total Campaign Stars', tier: 'MEDIUM', reward: 50000 },
  { id: 'stars_75', icon: '✨', name: 'All-Star Analyst', desc: 'Earn 75 total Campaign Stars', tier: 'HARD', reward: 200000 },
  { id: 'medallions_25', icon: '🎖️', name: 'Portfolio Curator', desc: 'Collect 25 unique Stock Medallions', tier: 'HARD', reward: 100000 },
  { id: 'medallions_45', icon: '🏛️', name: 'Wall Street Museum', desc: 'Collect all 45 unique Stock Medallions', tier: 'LEGEND', reward: 400000 },
  { id: 'fund_manager', icon: '👔', name: 'Fund Manager', desc: 'Unlock 5 Investors', tier: 'HARD', reward: 100000 },
  { id: 'millionaire', icon: '💎', name: 'Millionaire Sprint', desc: 'Hit $1,000,000 in a single run', tier: 'HARD', reward: 250000 },
  { id: 'ghost_15', icon: '⏱️', name: 'Speed Demon', desc: 'Beat the Ghost on 15 different levels', tier: 'HARD', reward: 200000 },
  { id: 'ghost_all_30', icon: '👻', name: 'Phantom Unlocked', desc: 'Beat the Ghost on all 30 levels & unlock Ghost!', tier: 'LEGEND', reward: 500000 },
  { id: 'oracle_omaha', icon: '🐂', name: 'Oracle of Omaha', desc: 'Unlock Warren ($100M)', tier: 'LEGEND', reward: 2000000 },
  { id: 'platinum_wolf', icon: '🏆', name: 'PLATINUM: Wolf of Wall Street', desc: 'Unlock all other 29 Achievements (100% Platinum!)', tier: 'PLATINUM', reward: 5000000, isPlatinum: true },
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
    this.lang = localStorage.getItem(STORAGE_LANG_KEY) || detectDefaultLanguage();
    if (typeof document !== 'undefined') document.documentElement.lang = this.lang;
    this.t = createTranslator(this.lang);
    this.devMode = localStorage.getItem(STORAGE_ORACLE_SECRET_KEY) === '1';
    this.warrenTapCount = 0;
    this.invulnMode = localStorage.getItem(STORAGE_INVULN_KEY) === '1';
    this.hapticsEnabled = localStorage.getItem(STORAGE_HAPTICS_KEY) !== '0';
    haptics.enabled = this.hapticsEnabled;
    this._resetArmed = false;
    this._resetArmTimer = null;
    this.controlMode = localStorage.getItem(STORAGE_CTRL_KEY) || 'swipe'; // 'swipe' | 'right' | 'left'
    this.seenComics = new Set(JSON.parse(localStorage.getItem(STORAGE_COMIC_SEEN_KEY) || '[]'));
    this.elComicModal = document.getElementById('screen-comic');
    this.elOnboarding = document.getElementById('screen-onboarding');
    this.onboardSlide = 0;
    this._comicOnDismiss = null;
    this.ghostCountdownTimer = 0;
    this.ghostCountdownStep = 0;
    this.ghostGoFlash = 0;
    this.ghostSplitShown = false;
    this.lastEarnedStars = 0;
    this.selectedInvestorId = localStorage.getItem(STORAGE_INVESTOR_KEY) || 'intern';
    this.selectedMode = 'campaign'; // 'campaign' | 'ghost' | 'daily' | 'endless'
    this.selectedTab = 'campaign';  // 'campaign' | 'ghost' | 'endless' | 'daily' | 'shop' | 'vault' | 'leaderboard'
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
    this.ghostWins = new Set(JSON.parse(localStorage.getItem(STORAGE_GHOST_WINS_KEY) || '[]'));
    if (this.ghostWins.size >= HISTORICAL_LEVELS.length) {
      this.unlockedInvestors.add('ghost');
    }
    this.runStocks = new Set();
    this.ghostModeActive = false;
    this.ghostParTime = 45;
    this.ghostVisualY = 300;
    this.runTimer = 0;
    this.ghostRecordTimer = 0;
    this.currentGhostSamples = [];
    this.activeGhost = null;
    this.elSettings = document.getElementById('screen-settings');
    this.elMedallionModal = document.getElementById('screen-medallion');
    this.currentEraMusic = 'endless';
    this.dailyRecord = JSON.parse(localStorage.getItem(STORAGE_DAILY_KEY) || '{}');
    this.hasOnboarded = localStorage.getItem(STORAGE_ONBOARD_KEY) === '1';
    this.onboardTimer = 0;
    this.achToastTimer = 0;
    this.closeCallsInRun = 0;

    if (!this.devMode && !this.unlockedInvestors.has(this.selectedInvestorId)) {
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
    this.elBtnMuteMenu = document.getElementById('btn-mute-menu');
    this.elTickerControls = document.getElementById('ticker-controls');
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
    this.cameraZoom = 1;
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
    this._buildGhostSelector();
    this._renderShop();
    this._renderDailyCard();
    this._renderGallery();
    this._renderAchievements();
    this._renderLeaderboard();
    this._renderSettingsModal();
    this._syncVaultDisplay();
    this._syncStarPill();
    this._applyLanguage();
    this._bindEvents();
    this._syncTouchControls();
    this._checkDailyWelcomeBonus();
    this._registerServiceWorker();
    this._resize();
    this._updateMuteIcon();
    this._syncBestDisplays();

    // Auto-show skippable 4-slide visual onboarding tutorial on very first visit!
    if (localStorage.getItem(STORAGE_INTRO_TUT_KEY) !== '1') {
      this._openOnboardingTutorial(0);
    }

    // Automatically refresh portraits & lives icons the moment the 11 studio PNGs finish loading!
    let spriteRefreshTimer = null;
    onInvestorSpritesReady(() => {
      if (spriteRefreshTimer) clearTimeout(spriteRefreshTimer);
      spriteRefreshTimer = setTimeout(() => {
        this._buildInvestorSelector();
        this._updateLivesHud();
      }, 40);
    });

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
      const unlockedCount = this.devMode ? INVESTORS.length : this.unlockedInvestors.size;
      secLabel.textContent = `${this.t('investors')} (${unlockedCount}/${INVESTORS.length})`;
    }

    for (const inv of INVESTORS) {
      const isGhostUnlock = inv.unlockType === 'ghost_trials';
      const unlocked =
        this.devMode ||
        (isGhostUnlock ? this.unlockedInvestors.has(inv.id) : !inv.cost || this.unlockedInvestors.has(inv.id));
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `investor-card${inv.id === this.selectedInvestorId ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
      card.dataset.id = inv.id;
      card.style.setProperty('--inv-accent', inv.accent);

      const portrait = document.createElement('canvas');
      portrait.width = 88;
      portrait.height = 104;
      portrait.className = 'investor-canvas';
      renderInvestorPortrait(portrait, inv, !unlocked);

      const info = document.createElement('div');
      info.className = 'investor-info';
      const unlockBadge = unlocked
        ? ''
        : isGhostUnlock
        ? `<div class="investor-unlock-tag ghost-req">👻 ${this.t('ghost_unlock_req')} (${this.ghostWins.size}/${HISTORICAL_LEVELS.length})</div>`
        : `<div class="investor-unlock-tag">🔒 ${this._formatCompactMoney(inv.cost)}</div>`;

      info.innerHTML = `
        <div class="investor-name">${!unlocked ? '???' : inv.name}</div>
        <div class="investor-title">${!unlocked ? (isGhostUnlock ? this.t('ghost_locked_sub') : inv.title) : inv.title}</div>
        <div class="investor-perk">${!unlocked ? (isGhostUnlock ? this.t('ghost_locked_perk') : inv.perkLabel) : inv.perkLabel}</div>
        ${unlockBadge}
      `;

      card.appendChild(portrait);
      card.appendChild(info);

      card.addEventListener('click', () => {
        // Secret Easter Egg: Tap Warren Buffett 10 times in a row (even while locked!) to unlock EVERYTHING!
        if (inv.id === 'buffett') {
          this.warrenTapCount++;
          if (this.warrenTapCount >= 10) {
            this.warrenTapCount = 0;
            this._triggerOracleSecretUnlock();
            return;
          }
        } else {
          this.warrenTapCount = 0;
        }

        if (!this.devMode && isGhostUnlock && !unlocked) {
          // Cannot be purchased — direct user to Ghost Mode!
          this.sound.uiLocked();
          haptics.warning();
          this.selectedMode = 'ghost';
          this.selectedTab = 'ghost';
          this._buildGhostSelector();
          this._syncModeUI();
          return;
        }
        if (!this.devMode && !this.unlockedInvestors.has(inv.id) && inv.cost > 0) {
          if (this._spendVault(inv.cost)) {
            this.unlockedInvestors.add(inv.id);
            localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify([...this.unlockedInvestors]));
            this.selectedInvestorId = inv.id;
            localStorage.setItem(STORAGE_INVESTOR_KEY, inv.id);
            this.broker.setInvestor(inv);
            this.sound.powerup();
            haptics.success();
            this._buildInvestorSelector();
            this._renderShop();
            if (this.unlockedInvestors.size >= 5) this._unlockAchievement('fund_manager');
            if (inv.id === 'buffett') this._unlockAchievement('oracle_omaha');
          } else {
            this.sound.uiLocked();
            haptics.warning();
          }
          return;
        }
        this.sound.uiSelect();
        haptics.selection();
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

  _triggerOracleSecretUnlock() {
    this.devMode = true;
    localStorage.setItem(STORAGE_ORACLE_SECRET_KEY, '1');
    for (const inv of INVESTORS) {
      this.unlockedInvestors.add(inv.id);
    }
    localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify([...this.unlockedInvestors]));
    this.selectedInvestorId = 'buffett';
    localStorage.setItem(STORAGE_INVESTOR_KEY, 'buffett');
    this.broker.setInvestor(getInvestorById('buffett'));
    this.sound.victoryFanfare();
    this._vibrate([25, 30, 50]);
    this._syncStarPill();
    this._buildInvestorSelector();
    this._buildLevelSelector();
    this._buildGhostSelector();
    this._renderShop();
    this._syncModeUI();

    const toast = document.createElement('div');
    toast.className = 'ach-toast';
    toast.style.cssText = 'position:fixed;top:48px;left:50%;transform:translateX(-50%);z-index:90;border-color:#ffd54f;box-shadow:0 12px 38px rgba(255,213,79,0.42);';
    toast.innerHTML = `<span class="ach-toast-icon">🐂</span><div><div class="ach-toast-kicker">EASTER EGG</div><div class="ach-toast-title">${this.t('oracle_secret_unlocked')}</div></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5200);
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

  _canSaveProgression() {
    // Invulnerable Accessibility Mode disables all unlocks/progression UNLESS Dev Mode is also ON!
    return !(this.invulnMode && !this.devMode);
  }

  _creditVault(amount) {
    if (!this._canSaveProgression()) return;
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
    if (this.devMode) return true;
    if (!ch || ch.id === 1) return true;
    return this._getTotalStars() >= ch.unlockStars || this._getTotalMedallions() >= ch.unlockMedallions;
  }

  _syncStarPill() {
    const el = document.getElementById('star-progress-pill');
    if (el) el.textContent = `★ ${this._getTotalStars()}/${HISTORICAL_LEVELS.length * 3}`;
    const medEl = document.getElementById('medallion-progress-pill');
    if (medEl) medEl.textContent = `🏅 ${this._getTotalMedallions()}/${HISTORICAL_LEVELS.length * 3}`;
    const devBadge = document.getElementById('dev-active-badge');
    if (devBadge) devBadge.classList.toggle('hidden', !this.devMode);
    const assistBadge = document.getElementById('assist-active-badge');
    if (assistBadge) assistBadge.classList.toggle('hidden', !this.invulnMode);
  }

  _renderDailyCard() {
    const daily = getDailyChallengeLevel();
    const badge = document.getElementById('daily-date-badge');
    const status = document.getElementById('daily-status-pill');
    const best = document.getElementById('daily-best-text');
    if (badge) badge.textContent = `📅 GLOBAL SEED · ${daily.dateKey}`;
    const todayRec = this.dailyRecord[daily.dateKey];
    if (status) {
      status.textContent = todayRec && todayRec.cleared ? this.t('daily_cleared') : this.t('daily_ready');
      status.style.color = todayRec && todayRec.cleared ? '#00e676' : '#00d4ff';
    }
    if (best) {
      best.textContent = `${this.t('daily_best')}: ${this._formatMoney(todayRec ? todayRec.score : 0)}`;
    }
  }

  _renderShop() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (const item of SHOP_UPGRADES) {
      const lvl = this.upgrades[item.id] || 0;
      const isMax = lvl >= item.maxLvl;
      const cost = Math.round(item.baseCost * Math.pow(2.5, lvl));
      const locName = this.t(`shop_${item.id}_n`);
      const locDesc = this.t(`shop_${item.id}_d`);

      const card = document.createElement('div');
      card.className = 'shop-card';
      card.innerHTML = `
        <div class="shop-icon">${item.icon}</div>
        <div class="shop-name">${locName}</div>
        <div class="shop-lvl">LV. ${lvl} / ${item.maxLvl}</div>
        <div class="shop-desc">${locDesc}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shop-buy-btn';
      btn.disabled = isMax || this.vault < cost;
      btn.textContent = isMax ? this.t('maxed') : this._formatCompactMoney(cost);
      btn.addEventListener('click', () => {
        const curLvl = this.upgrades[item.id] || 0;
        if (curLvl >= item.maxLvl) return;
        const liveCost = Math.round(item.baseCost * Math.pow(2.5, curLvl));
        if (!this._spendVault(liveCost)) {
          this.sound.hurt();
          this._renderShop();
          return;
        }
        this.upgrades[item.id] = curLvl + 1;
        localStorage.setItem(STORAGE_UPGRADES_KEY, JSON.stringify(this.upgrades));
        this.sound.powerup();
        this._unlockAchievement('first_upgrade');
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
        this.sound.uiTab();
        haptics.selection();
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
    if (bannerTitle) bannerTitle.textContent = `${activeCh.code} · ${this.t(`ch${activeCh.id}_name`).toUpperCase()} (${activeCh.years})`;
    if (bannerMech) bannerMech.textContent = this.t(`ch${activeCh.id}_mech`);
    const musicTag = document.getElementById('chapter-music-tag');
    if (musicTag) musicTag.textContent = ERA_MUSIC_LABELS[activeCh.musicStyle] || '🎵 ARCADE';
    this._renderChapterEraBanner(activeCh);

    if (lockBar) {
      if (chUnlocked) {
        lockBar.classList.add('hidden');
      } else {
        lockBar.classList.remove('hidden');
        lockBar.textContent = this.t('lock_banner', {
          ch: activeCh.code,
          s: activeCh.unlockStars,
          m: activeCh.unlockMedallions,
          ys: totalStars,
          ym: totalMeds,
        });
      }
    }

    // 3. Render the 6 Large Clear Cards for this Chapter
    grid.innerHTML = '';
    const chapterLevels = getChapterLevels(activeCh.id);
    for (const lvl of chapterLevels) {
      const cleared = this.completedLevels.has(lvl.id);
      const stars = this.levelStars[lvl.id] || (cleared ? 1 : 0);
      const perfected = cleared && stars >= 3;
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
      const clearedCheck = cleared ? `<span class="cleared-check">${perfected ? '👑' : '✓'}</span>` : '';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `level-card${lvl.id === this.selectedLevelId ? ' selected' : ''}${cleared ? ' cleared' : ''}${perfected ? ' perfected' : ''}${lvl.isBoss ? ' boss-card' : ''}${chUnlocked ? '' : ' locked-lvl'}`;
      btn.dataset.id = String(lvl.id);
      btn.innerHTML = `
        <div class="level-top">
          <span class="level-year" style="color:${lvl.accent}">${clearedCheck}${lvl.year}${bossTag}</span>
          <span class="level-badge">${chUnlocked ? starStr : '🔒'}</span>
        </div>
        <div class="level-name">${lvl.stage}. ${lvl.name}</div>
        <div class="level-dist">${lvl.distanceGoal}m${timeTag}</div>
        <div class="level-stocks-mini">${stockBadges}</div>
      `;
      btn.addEventListener('click', () => {
        if (!chUnlocked) {
          this.sound.uiLocked();
          haptics.warning();
          return;
        }
        this.sound.uiTab();
        haptics.selection();
        this.selectedLevelId = lvl.id;
        this.selectedMode = 'campaign';
        this.selectedTab = 'campaign';
        this._syncModeUI();
        grid.querySelectorAll('.level-card').forEach((c) => {
          c.classList.toggle('selected', Number(c.dataset.id) === lvl.id);
        });
        this.startGame();
      });
      grid.appendChild(btn);
    }
  }

  _buildGhostSelector() {
    const tabsEl = document.getElementById('ghost-chapter-tabs');
    const grid = document.getElementById('ghost-level-grid');
    const lockBar = document.getElementById('ghost-lock-bar');
    const progPill = document.getElementById('ghost-progress-pill');
    if (!tabsEl || !grid) return;

    if (progPill) {
      progPill.textContent = `👻 ${this.ghostWins.size} / ${HISTORICAL_LEVELS.length}`;
    }

    const totalStars = this._getTotalStars();
    const totalMeds = this._getTotalMedallions();

    tabsEl.innerHTML = '';
    for (const ch of CHAPTERS) {
      const unlocked = this._isChapterUnlocked(ch);
      const chLevels = getChapterLevels(ch.id);
      const chWins = chLevels.filter((l) => this.ghostWins.has(l.id)).length;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `chapter-tab${ch.id === this.selectedChapterId ? ' active' : ''}${unlocked ? '' : ' locked'}`;
      tab.style.setProperty('--ch-accent', ch.accent);
      tab.innerHTML = `
        <span class="chapter-tab-code">${unlocked ? ch.code : `🔒 ${ch.code}`}</span>
        <span class="chapter-tab-sub">${unlocked ? `👻 ${chWins}/6` : `${ch.unlockStars}★`}</span>
      `;
      tab.addEventListener('click', () => {
        this.sound.uiTab();
        haptics.selection();
        this.selectedChapterId = ch.id;
        this.selectedMode = 'ghost';
        this.selectedTab = 'ghost';
        const curLvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId);
        if (!curLvl || curLvl.chapterId !== ch.id) {
          this.selectedLevelId = chLevels[0].id;
        }
        this._buildGhostSelector();
        this._syncModeUI();
      });
      tabsEl.appendChild(tab);
    }

    const activeCh = getChapterById(this.selectedChapterId);
    const chUnlocked = this._isChapterUnlocked(activeCh);
    this.market.setPreviewChapter(activeCh);

    if (lockBar) {
      if (chUnlocked) {
        lockBar.classList.add('hidden');
      } else {
        lockBar.classList.remove('hidden');
        lockBar.textContent = this.t('lock_banner', {
          ch: activeCh.code,
          s: activeCh.unlockStars,
          m: activeCh.unlockMedallions,
          ys: totalStars,
          ym: totalMeds,
        });
      }
    }

    grid.innerHTML = '';
    for (const lvl of getChapterLevels(activeCh.id)) {
      const par = computeGhostParTime(lvl);
      const pb = this.savedGhosts[lvl.id];
      const beaten = this.ghostWins.has(lvl.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `level-card${lvl.id === this.selectedLevelId ? ' selected' : ''}${beaten ? ' ghost-beaten' : ''}${chUnlocked ? '' : ' locked-lvl'}`;
      btn.dataset.id = String(lvl.id);
      btn.innerHTML = `
        <div class="level-top">
          <span class="level-year" style="color:${lvl.accent}">${lvl.year}</span>
          <span class="level-badge" style="color:${beaten ? 'var(--bull)' : 'var(--cyan)'}">${!chUnlocked ? '🔒' : beaten ? this.t('ghost_beaten') : `🎯 ${this._formatTime(par)}`}</span>
        </div>
        <div class="level-name">${lvl.stage}. ${lvl.name}</div>
        <div class="level-dist">${this.t('ghost_target')}: ${this._formatTime(par)} · ${this.t('ghost_pb')}: ${pb ? this._formatTime(pb.time) : '—'}</div>
      `;
      btn.addEventListener('click', () => {
        if (!chUnlocked) {
          this.sound.uiLocked();
          haptics.warning();
          return;
        }
        this.sound.uiTab();
        haptics.selection();
        this.selectedLevelId = lvl.id;
        this.selectedMode = 'ghost';
        this.selectedTab = 'ghost';
        this._syncModeUI();
        grid.querySelectorAll('.level-card').forEach((c) => {
          c.classList.toggle('selected', Number(c.dataset.id) === lvl.id);
        });
        this.startGame();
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
      endlessEl.innerHTML = `<div class="lb-empty">${this.t('lb_empty')}</div>`;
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
    if (!this._canSaveProgression()) return;
    if (this.unlockedAch.has(achId)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === achId);
    if (!def) return;

    this.unlockedAch.add(achId);
    localStorage.setItem(STORAGE_ACH_KEY, JSON.stringify([...this.unlockedAch]));

    this._creditVault(def.reward);
    this._renderAchievements();
    this.sound.alphaGem();

    const loc = translateAchievement(def, this.lang);
    if (this.elAchToast && this.elAchToastIcon && this.elAchToastTitle) {
      this.elAchToastIcon.textContent = def.icon;
      this.elAchToastTitle.textContent = `${loc.name} (+${this._formatCompactMoney(def.reward)})`;
      this.elAchToast.classList.remove('hidden');
      this.achToastTimer = 3.4;
    }

    // Check 100% PLATINUM TROPHY (Achievement #30) when all other 29 achievements are unlocked!
    if (achId !== 'platinum_wolf' && !this.unlockedAch.has('platinum_wolf')) {
      const nonPlat = ACHIEVEMENTS.filter((a) => !a.isPlatinum);
      if (nonPlat.every((a) => this.unlockedAch.has(a.id))) {
        setTimeout(() => this._unlockAchievement('platinum_wolf'), 650);
      }
    }
  }

  _renderAchievements() {
    const grid = document.getElementById('ach-grid');
    const summary = document.getElementById('ach-summary');
    if (!grid) return;

    if (summary) {
      summary.textContent = this.t('ach_summary', { u: this.unlockedAch.size, t: ACHIEVEMENTS.length });
    }

    grid.innerHTML = '';
    for (const a of ACHIEVEMENTS) {
      const done = this.unlockedAch.has(a.id);
      const loc = translateAchievement(a, this.lang);
      const card = document.createElement('div');
      card.className = `ach-card${done ? ' unlocked' : ''}${a.isPlatinum ? ' platinum' : ''}`;
      card.innerHTML = `
        <div class="ach-icon">${done ? a.icon : a.isPlatinum ? '🏆' : '🔒'}</div>
        <div>
          <div class="ach-name">${loc.name}</div>
          <div class="ach-desc">${loc.desc}</div>
          <div class="ach-tier">${done ? this.t('ach_unlocked') : `${loc.tier} · +${this._formatCompactMoney(a.reward)}`}</div>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  _openMedallionDetail(sym) {
    const details = getStockDetails(sym);
    const got = this._getCollectedSymbolSet().has(sym);
    const whereLevels = HISTORICAL_LEVELS.filter((l) => (l.collectibleStocks || []).includes(sym))
      .map((l) => `CH.${l.chapterId} · ${l.year} ${l.name}`)
      .join('  |  ');

    const canvas = document.getElementById('med-detail-canvas');
    if (canvas) renderStockMedallionCanvas(canvas, sym, got);
    const eraEl = document.getElementById('med-detail-era');
    if (eraEl) eraEl.textContent = `${details.year} · CH.${details.chapterId} · ${got ? this.t('med_collected') : this.t('med_locked')}`;
    const nameEl = document.getElementById('med-detail-name');
    if (nameEl) nameEl.textContent = details.name;
    const symEl = document.getElementById('med-detail-sym');
    if (symEl) symEl.textContent = `${details.sym} · ${details.sector}`;
    const moveEl = document.getElementById('med-detail-move');
    if (moveEl) moveEl.textContent = `📈 ${details.move}`;
    const storyEl = document.getElementById('med-detail-story');
    if (storyEl) storyEl.textContent = translateStockStory(details, this.lang, this.t);
    const whereEl = document.getElementById('med-detail-where');
    if (whereEl) whereEl.textContent = this.t('med_found_in', { list: whereLevels || `CH.${details.chapterId}` });
    if (this.elMedallionModal) this.elMedallionModal.classList.remove('hidden');
  }

  _renderSettingsModal() {
    const grid = document.getElementById('lang-grid');
    if (grid) {
      grid.innerHTML = '';
      for (const l of LANGUAGES) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `lang-btn${this.lang === l.code ? ' active' : ''}`;
        btn.textContent = `${l.flag} ${l.name}`;
        btn.addEventListener('click', () => {
          this.sound.uiToggle(true);
          haptics.selection();
          this.lang = l.code;
          localStorage.setItem(STORAGE_LANG_KEY, this.lang);
          document.documentElement.lang = this.lang;
          this.t = createTranslator(this.lang);
          this._renderSettingsModal();
          this._applyLanguage();
          this._buildInvestorSelector();
          this._buildLevelSelector();
          this._buildGhostSelector();
          this._renderShop();
          this._renderDailyCard();
          this._renderGallery();
          this._renderAchievements();
          this._renderLeaderboard();
          this._syncModeUI();
        });
        grid.appendChild(btn);
      }
    }
    const audioBtn = document.getElementById('btn-settings-audio');
    if (audioBtn) audioBtn.textContent = this.sound.muted ? this.t('sound_off') : this.t('sound_on');
    const hapticsBtn = document.getElementById('btn-settings-haptics');
    if (hapticsBtn) {
      hapticsBtn.textContent = this.hapticsEnabled ? this.t('haptics_on') : this.t('haptics_off');
      hapticsBtn.classList.toggle('dev-on', this.hapticsEnabled);
    }
    const resetBtn = document.getElementById('btn-reset-progress');
    if (resetBtn) {
      resetBtn.textContent = this._resetArmed ? this.t('reset_confirm') : this.t('reset_btn');
      resetBtn.classList.toggle('confirming', this._resetArmed);
    }
    const invulnBtn = document.getElementById('btn-invuln-mode');
    if (invulnBtn) {
      invulnBtn.textContent = this.invulnMode ? this.t('invuln_on') : this.t('invuln_off');
      invulnBtn.classList.toggle('dev-on', this.invulnMode);
    }
    const ctrlBar = document.getElementById('ctrl-mode-bar');
    if (ctrlBar) {
      ctrlBar.querySelectorAll('.ctrl-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.ctrl === this.controlMode);
      });
    }
  }

  _resetAllProgress() {
    const keysToWipe = [
      STORAGE_BEST_KEY,
      STORAGE_INVESTOR_KEY,
      STORAGE_COMPLETED_KEY,
      STORAGE_STARS_KEY,
      STORAGE_LB_ENDLESS_KEY,
      STORAGE_LB_LEVELS_KEY,
      STORAGE_VAULT_KEY,
      STORAGE_UPGRADES_KEY,
      STORAGE_UNLOCKED_KEY,
      STORAGE_DAILY_KEY,
      STORAGE_ONBOARD_KEY,
      STORAGE_ACH_KEY,
      STORAGE_STOCKS_KEY,
      STORAGE_GHOSTS_KEY,
      STORAGE_GHOST_WINS_KEY,
      STORAGE_ORACLE_SECRET_KEY,
      STORAGE_INVULN_KEY,
      STORAGE_LOGIN_KEY,
      STORAGE_COMIC_SEEN_KEY,
    ];
    for (const k of keysToWipe) {
      try { localStorage.removeItem(k); } catch (_) {}
    }

    this.devMode = false;
    this.invulnMode = false;
    this.warrenTapCount = 0;
    this.bestScore = 0;
    this.vault = 0;
    this.selectedInvestorId = 'intern';
    this.selectedChapterId = 1;
    this.selectedLevelId = 1;
    this.selectedMode = 'campaign';
    this.selectedTab = 'campaign';
    this.completedLevels = new Set();
    this.levelStars = {};
    this.lbEndless = [];
    this.lbLevels = {};
    this.upgrades = { yield: 0, magnet: 0, bull: 0, dash: 0, fever: 0 };
    this.unlockedInvestors = new Set(['intern']);
    this.unlockedAch = new Set();
    this.collectedStocks = new Set();
    this.savedGhosts = {};
    this.ghostWins = new Set();
    this.dailyRecord = {};
    this.seenComics = new Set();
    this.broker.setInvestor(getInvestorById('intern'));

    this._buildInvestorSelector();
    this._buildLevelSelector();
    this._buildGhostSelector();
    this._renderShop();
    this._renderDailyCard();
    this._renderGallery();
    this._renderAchievements();
    this._renderLeaderboard();
    this._renderSettingsModal();
    this._syncVaultDisplay();
    this._syncStarPill();
    this._syncBestDisplays();
    this._syncModeUI();
    if (this.elSettings) this.elSettings.classList.add('hidden');
    this.sound.uiClose();
  }

  _registerServiceWorker() {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  _checkDailyWelcomeBonus() {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    let rec = null;
    try {
      rec = JSON.parse(localStorage.getItem(STORAGE_LOGIN_KEY) || 'null');
    } catch (_) {
      rec = null;
    }

    if (!rec || !rec.lastDate) {
      // Day 1: register first visit (bonus starts from Day 2+!)
      localStorage.setItem(STORAGE_LOGIN_KEY, JSON.stringify({ lastDate: today, totalDays: 1 }));
      return;
    }
    if (rec.lastDate === today) return;

    // Day 2+: Award +$5,000 Daily Welcome Bonus!
    const nextDay = Math.max(2, (Number(rec.totalDays) || 1) + 1);
    localStorage.setItem(STORAGE_LOGIN_KEY, JSON.stringify({ lastDate: today, totalDays: nextDay }));
    this._creditVault(5000);
    this._syncVaultDisplay();

    // Celebratory toast visible right in the terminal menu
    const toast = document.createElement('div');
    toast.className = 'ach-toast';
    toast.style.cssText = 'position:fixed;top:48px;left:50%;transform:translateX(-50%);z-index:80;border-color:#00e676;box-shadow:0 12px 34px rgba(0,230,118,0.3);';
    toast.innerHTML = `<span class="ach-toast-icon">🎁</span><div><div class="ach-toast-kicker">DAY ${nextDay}</div><div class="ach-toast-title">${this.t('daily_welcome', { day: nextDay })}</div></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4800);
  }

  _syncTouchControls() {
    if (this.elTickerControls) {
      const inGame = this.state === 'playing' || this.state === 'paused' || this.state === 'celebrating';
      this.elTickerControls.classList.toggle('hidden', !inGame);
    }
    if (!this.elTouchControls) return;
    const showButtons = this.state === 'playing' && (this.controlMode === 'right' || this.controlMode === 'left');
    this.elTouchControls.classList.toggle('hidden', !showButtons);
    this.elTouchControls.classList.toggle('left-handed', this.controlMode === 'left');
  }

  _renderChapterEraBanner(ch) {
    const c = document.getElementById('chapter-era-canvas');
    if (!c || !ch) return;
    const ctx = c.getContext('2d');
    const w = c.width;
    const h = c.height;
    const th = ch.theme || {};

    // Era sky gradient
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, th.skyTop || '#0b0e18');
    g.addColorStop(0.55, th.skyMid || '#17253e');
    g.addColorStop(1, th.skyBot || '#0c1322');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle era skyline silhouettes on the right side
    ctx.fillStyle = th.nearColor || 'rgba(15, 23, 42, 0.85)';
    for (let x = 180; x < w; x += 28) {
      const bh = 24 + ((x * 37 + ch.id * 41) % 44);
      ctx.fillRect(x, h - bh, 22, bh);
      // Warm era window dots
      ctx.fillStyle = th.winWarm || '#ffd54f';
      ctx.globalAlpha = 0.35;
      for (let wy = h - bh + 6; wy < h - 6; wy += 9) {
        ctx.fillRect(x + 4, wy, 4, 4);
        ctx.fillRect(x + 12, wy, 4, 4);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = th.nearColor || 'rgba(15, 23, 42, 0.85)';
    }

    // Era-specific iconic motif overlay!
    ctx.save();
    ctx.strokeStyle = ch.accent || '#00e676';
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    if (ch.id === 1) {
      // Art Deco sunburst fan rays + vintage ticker dots
      for (let i = 0; i < 9; i++) {
        const ang = -Math.PI + (i / 8) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(w * 0.78, h);
        ctx.lineTo(w * 0.78 + Math.cos(ang) * 140, h + Math.sin(ang) * 140);
        ctx.stroke();
      }
    } else if (ch.id === 2) {
      // 1980s CRT retro perspective horizon grid
      for (let y = 14; y < h; y += 14) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    } else if (ch.id === 3) {
      // Dot-Com floating translucent glass bubbles
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(240 + i * 54, 18 + (i % 2) * 32, 10 + (i % 3) * 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (ch.id === 4) {
      // Meme / Crypto upward parabolic rocket curve
      ctx.beginPath();
      ctx.moveTo(210, h - 10);
      ctx.quadraticCurveTo(380, h - 16, w - 20, 10);
      ctx.stroke();
    } else {
      // Quantum AI neural constellation nodes
      const pts = [[260, 52], [320, 22], [390, 48], [450, 18], [520, 42]];
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      pts.forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill(); });
    }
    ctx.restore();

    // Giant subtle historical years watermark on right
    ctx.save();
    ctx.fillStyle = ch.accent || '#ffffff';
    ctx.globalAlpha = 0.14;
    ctx.font = '900 36px "Bungee", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch.years, w - 16, h * 0.56);
    ctx.restore();
  }

  _openOnboardingTutorial(slide = 0) {
    this.onboardSlide = Math.max(0, Math.min(3, slide));
    this._renderOnboardingSlide();
    if (this.elOnboarding) this.elOnboarding.classList.remove('hidden');
  }

  _closeOnboardingTutorial() {
    localStorage.setItem(STORAGE_INTRO_TUT_KEY, '1');
    if (this.elOnboarding) this.elOnboarding.classList.add('hidden');
    this.sound.uiClose();
  }

  _renderOnboardingSlide() {
    const idx = this.onboardSlide;
    const tagEl = document.getElementById('onboard-step-tag');
    const titleEl = document.getElementById('onboard-title');
    const descEl = document.getElementById('onboard-desc');
    const dotsEl = document.getElementById('onboard-dots');
    const skipBtn = document.getElementById('btn-onboard-skip');
    const prevBtn = document.getElementById('btn-onboard-prev');
    const nextBtn = document.getElementById('btn-onboard-next');

    if (tagEl) tagEl.textContent = `GUIDE · ${idx + 1} / 4`;
    if (titleEl) titleEl.textContent = this.t(`onb_s${idx + 1}_t`);
    if (descEl) descEl.textContent = this.t(`onb_s${idx + 1}_d`);
    if (skipBtn) skipBtn.textContent = this.t('onb_skip');
    if (prevBtn) {
      prevBtn.textContent = this.t('onb_back');
      prevBtn.classList.toggle('hidden', idx === 0);
    }
    if (nextBtn) {
      nextBtn.textContent = idx === 3 ? this.t('onb_play') : this.t('onb_next');
    }
    if (dotsEl) {
      dotsEl.innerHTML = [0, 1, 2, 3]
        .map((i) => `<span class="onboard-dot${i === idx ? ' active' : ''}"></span>`)
        .join('');
    }
    this._drawOnboardingCanvas(idx);
  }

  _drawOnboardingCanvas(idx) {
    const c = document.getElementById('onboard-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const w = c.width;
    const h = c.height;

    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0c1c17');
    g.addColorStop(1, '#07110e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(0, 230, 118, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 28; x < w; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 24; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const drawCandle = (x, y, cw, bull, bubble = false, squeeze = false) => {
      ctx.fillStyle = bubble ? 'rgba(0, 212, 255, 0.78)' : bull ? '#00e676' : '#ff3d5a';
      ctx.strokeStyle = '#050a08';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(x, y, cw, h - y + 10, 5);
      ctx.fill();
      ctx.stroke();
      if (squeeze) {
        ctx.fillStyle = '#ffd54f';
        ctx.beginPath();
        ctx.roundRect(x + cw * 0.5 - 32, y - 7, 64, 10, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#050a08';
        ctx.font = '900 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('▲ SQUEEZE ▲', x + cw * 0.5, y + 1);
      }
      if (bubble) {
        ctx.fillStyle = '#050a08';
        ctx.font = '900 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('◌ BUBBLE 0.1s', x + cw * 0.5, y + 18);
      }
    };

    const drawPill = (cx, y, txt, bg, border, fg) => {
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 32, y - 9, 64, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = '900 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, cx, y);
    };

    if (idx === 0) {
      drawCandle(16, 114, 175, true);
      drawCandle(245, 106, 160, true);
      ctx.fillStyle = '#d50032';
      ctx.strokeStyle = '#050a08';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(128, 60, 26, 54, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(126, 60, 30, 6);
      ctx.strokeRect(126, 60, 30, 6);
      drawPill(141, 44, 'JUMP ↑', '#070c17', '#fbbf24', '#fde047');
      ctx.strokeStyle = '#00e676';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(64, 104);
      ctx.quadraticCurveTo(141, 6, 218, 58);
      ctx.quadraticCurveTo(254, 24, 290, 96);
      ctx.stroke();
      ctx.setLineDash([]);
      drawPill(218, 22, '2x JUMP!', '#072214', '#00e676', '#69f0ae');
    } else if (idx === 1) {
      drawCandle(18, 116, 384, false);
      ctx.fillStyle = '#1f060e';
      ctx.strokeStyle = '#ff2a4d';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(156, 54, 118, 28, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(154, 56, 5, 24);
      ctx.fillRect(271, 56, 5, 24);
      ctx.fillStyle = '#ff1744';
      ctx.fillRect(162, 76, 106, 4);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SLIDE ↓', 215, 66);
      ctx.strokeStyle = '#00e676';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(85, 102);
      ctx.lineTo(325, 102);
      ctx.lineTo(312, 94);
      ctx.moveTo(325, 102);
      ctx.lineTo(312, 110);
      ctx.stroke();
      drawPill(215, 28, 'SWIPE ↓', '#072214', '#00e676', '#69f0ae');
    } else if (idx === 2) {
      drawCandle(18, 116, 384, true);
      ctx.fillStyle = 'rgba(0, 229, 255, 0.78)';
      ctx.strokeStyle = '#e0f7ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(110, 62, 30, 54, 5);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(116, 68); ctx.lineTo(128, 88); ctx.lineTo(118, 108);
      ctx.stroke();
      drawPill(125, 44, '⚡ DASH', '#041926', '#00e5ff', '#7df9ff');

      ctx.fillStyle = '#00e5ff';
      ctx.strokeStyle = '#050a08';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(212 + i * 12, 116);
        ctx.lineTo(218 + i * 12, 92);
        ctx.lineTo(224 + i * 12, 116);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawPill(230, 76, '⚡ DASH', '#041926', '#00e5ff', '#7df9ff');

      ctx.fillStyle = '#1a1026';
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(318, 56, 38, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ff1744';
      ctx.fillRect(322, 63, 14, 7);
      drawPill(337, 36, '↓ STOMP', '#072214', '#00e676', '#69f0ae');
      drawPill(337, 98, '⚡ DASH', '#041926', '#00e5ff', '#7df9ff');
    } else {
      drawCandle(18, 112, 112, true, true, false);
      drawCandle(148, 112, 112, true, false, true);
      drawCandle(278, 102, 124, true, false, false);
      ctx.fillStyle = '#050a08';
      ctx.font = '900 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('▲ LIVE ▲', 340, 122);
      ctx.fillStyle = '#ffd54f';
      ctx.strokeStyle = '#050a08';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(204, 44, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#050a08';
      ctx.font = '900 13px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★ GE', 204, 45);
    }
  }

  _openChapterComic(chapterId, onDismiss = null) {
    const ch = getChapterById(chapterId);
    this._comicOnDismiss = onDismiss;
    const badgeEl = document.getElementById('comic-issue-badge');
    const titleEl = document.getElementById('comic-title');
    const bodyEl = document.getElementById('comic-body');
    const mechEl = document.getElementById('comic-mech');
    const btnEl = document.getElementById('btn-comic-start');

    if (badgeEl) badgeEl.textContent = `ISSUE #${ch.id} · ${ch.years}`;
    if (titleEl) titleEl.textContent = this.t(`comic_ch${ch.id}_title`);
    if (bodyEl) bodyEl.textContent = this.t(`comic_ch${ch.id}_body`);
    if (mechEl) mechEl.textContent = ch.mechanicTag;
    if (btnEl) btnEl.textContent = this.t('comic_start');

    this._renderComicIllustration(ch);
    if (this.elComicModal) this.elComicModal.classList.remove('hidden');
  }

  _closeChapterComic() {
    if (this.elComicModal) this.elComicModal.classList.add('hidden');
    const cb = this._comicOnDismiss;
    this._comicOnDismiss = null;
    if (typeof cb === 'function') cb();
  }

  _renderComicIllustration(ch) {
    const c = document.getElementById('comic-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const w = c.width;
    const h = c.height;

    // 1. Era Sky Backdrop
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, ch.skyTop || '#0d1b2a');
    g.addColorStop(1, ch.skyBottom || '#1b263b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Comic halftone action rays
    ctx.save();
    ctx.translate(w * 0.5, h * 0.55);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    for (let i = 0; i < 14; i++) {
      ctx.rotate((Math.PI * 2) / 14);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-10, -260);
      ctx.lineTo(10, -260);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Era Skyline Silhouette
    ctx.fillStyle = 'rgba(7, 12, 23, 0.62)';
    for (let x = 0; x < w; x += 34) {
      const bh = 38 + ((x * 29 + ch.id * 53) % 62);
      ctx.fillRect(x, h - bh, 28, bh);
    }

    // 3. Dramatic Candlestick Chart Line across Panel
    const pts = ch.id === 1
      ? [0.35, 0.28, 0.30, 0.65, 0.82, 0.72, 0.55]
      : ch.id === 2
      ? [0.45, 0.36, 0.78, 0.58, 0.42, 0.32, 0.28]
      : ch.id === 3
      ? [0.68, 0.42, 0.22, 0.55, 0.78, 0.62, 0.48]
      : ch.id === 4
      ? [0.65, 0.52, 0.36, 0.72, 0.25, 0.18, 0.30]
      : [0.58, 0.48, 0.34, 0.26, 0.20, 0.16, 0.12];

    for (let i = 0; i < pts.length; i++) {
      const cx = 62 + i * 52;
      const cy = pts[i] * (h - 46) + 18;
      const prev = i > 0 ? pts[i - 1] : pts[0];
      const bull = pts[i] <= prev;
      ctx.strokeStyle = bull ? '#00e676' : '#ff3d5a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx, cy + 22);
      ctx.stroke();
      ctx.fillStyle = bull ? '#00e676' : '#ff3d5a';
      ctx.strokeStyle = '#070c17';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 10, cy - 6, 20, 18, 3);
      ctx.fill();
      ctx.stroke();
    }

    // 4. Left: Selected Investor Portrait (Action Hero)
    const inv = getInvestorById(this.selectedInvestorId);
    ctx.save();
    ctx.translate(68, h - 18);
    drawInvestorCelShaded(ctx, inv, {
      grounded: true,
      sliding: false,
      runCycle: 1.1,
      vy: 0,
      time: 0.4,
      dashing: true,
      scale: 1.05,
    });
    ctx.restore();

    // 5. Right: Era Chapter Boss Badge & Glowing Eyes
    const boss = BOSS_PRESETS[ch.bossId] || BOSS_PRESETS.iron_bear;
    ctx.save();
    ctx.translate(w - 76, h * 0.54);
    ctx.fillStyle = boss.body;
    ctx.strokeStyle = '#070c17';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-22, -26, 10, 0, Math.PI * 2);
    ctx.arc(22, -26, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-34, -28, 68, 60, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = boss.visor;
    ctx.beginPath();
    ctx.roundRect(-24, -12, 24, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = boss.accent;
    ctx.font = '900 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(boss.name, 0, 46);
    ctx.restore();

    // 6. Comic Sound Effect Burst ("BOOM!" / "CRASH!" / "MOON!")
    const sfxWords = ['CRASH!', 'MARGIN!', 'BUBBLE!', 'SQUEEZE!', 'QUANTUM!'];
    ctx.save();
    ctx.translate(w * 0.5, 30);
    ctx.rotate(-0.07);
    ctx.fillStyle = '#ffd54f';
    ctx.strokeStyle = '#070c17';
    ctx.lineWidth = 4;
    ctx.font = '900 20px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const word = sfxWords[(ch.id - 1) % sfxWords.length];
    ctx.strokeText(word, 0, 0);
    ctx.fillText(word, 0, 0);
    ctx.restore();
  }

  _applyLanguage() {
    const t = this.t;
    const setTxt = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    };
    setTxt('tab-campaign', 'tab_campaign');
    setTxt('tab-ghost', 'tab_ghost');
    setTxt('tab-endless', 'tab_endless');
    setTxt('tab-daily', 'tab_daily');
    setTxt('tab-shop', 'tab_shop');
    setTxt('tab-vault', 'tab_vault');
    setTxt('tab-leaderboard', 'tab_ranks');
    setTxt('investor-swipe-hint', 'swipe_hint');
    setTxt('lev-label-text', 'leverage');
    setTxt('ghost-banner-title', 'ghost_banner_title');
    setTxt('ghost-banner-sub', 'ghost_banner_sub');
    setTxt('daily-title-text', 'daily_title');
    setTxt('daily-desc-text', 'daily_desc');
    setTxt('subtab-medallions', 'subtab_medallions');
    setTxt('subtab-badges', 'subtab_badges');
    setTxt('medallion-tap-hint', 'medallion_hint');
    setTxt('ach-toast-kicker', 'ach_toast_kicker');
    setTxt('endless-brief-text', 'endless_brief');
    setTxt('lb-endless-heading', 'lb_endless');
    setTxt('lb-levels-heading', 'lb_levels');
    setTxt('settings-heading', 'settings_title');
    setTxt('settings-lang-label', 'settings_lang');
    setTxt('settings-controls-label', 'settings_controls');
    setTxt('btn-ctrl-swipe', 'ctrl_swipe');
    setTxt('btn-ctrl-right', 'ctrl_right');
    setTxt('btn-ctrl-left', 'ctrl_left');
    setTxt('settings-disclaimer', 'store_disclaimer');
    setTxt('settings-audio-label', 'settings_audio');
    setTxt('settings-audio-sub', 'settings_audio_sub');
    setTxt('settings-haptics-label', 'settings_haptics');
    setTxt('settings-haptics-sub', 'settings_haptics_sub');
    setTxt('settings-reset-label', 'settings_reset');
    setTxt('settings-reset-sub', 'settings_reset_sub');
    setTxt('settings-invuln-label', 'settings_invuln');
    setTxt('settings-invuln-desc', 'settings_invuln_desc');
    setTxt('btn-settings-close', 'close');
    setTxt('btn-med-close', 'close');
    setTxt('help-heading', 'help_title');
    setTxt('tut-tab-0', 'help_tab_play');
    setTxt('tut-tab-1', 'help_tab_pu');
    setTxt('btn-tut-close', 'help_close');
    setTxt('pause-heading', 'paused');
    setTxt('pause-sub', 'pause_sub');
    setTxt('btn-resume', 'resume');
    setTxt('btn-restart-pause', 'restart');
    setTxt('btn-menu-pause', 'menu_btn');
    setTxt('gameover-heading', 'gameover_title');
    setTxt('btn-retry', 'retry');
    setTxt('btn-share-victory', 'share_pnl');
    setTxt('btn-share-gameover', 'share_pnl');
    setTxt('btn-replay-victory', 'replay');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    this._syncBestDisplays();
  }

  _renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const summary = document.getElementById('gallery-summary');
    const filterEl = document.getElementById('gallery-chapter-filter');
    if (!grid) return;

    const collectedSyms = this._getCollectedSymbolSet();
    if (summary) {
      summary.textContent = this.t('med_summary', {
        u: collectedSyms.size,
        t: STOCK_LIST.length,
        d: this.collectedStocks.size,
      });
    }

    if (filterEl) {
      filterEl.innerHTML = '';
      const filters = [{ id: 0, label: this.t('all_filter') }, ...CHAPTERS.map((c) => ({ id: c.id, label: c.code }))];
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
        <div class="gallery-fact">${got ? translateStockShortFact(st, this.lang, this.t) : this.t('med_find_in', { ch: st.chapterId, y: st.year })}</div>
      `;

      card.append(canvas, meta);
      card.addEventListener('click', () => this._openMedallionDetail(st.sym));
      grid.appendChild(card);
    }
  }

  _syncModeUI() {
    const tabs = ['campaign', 'ghost', 'endless', 'daily', 'shop', 'vault', 'leaderboard'];
    for (const t of tabs) {
      const tabEl = document.getElementById(`tab-${t}`);
      const panelEl = document.getElementById(`panel-${t}`);
      if (tabEl) tabEl.classList.toggle('active', this.selectedTab === t);
      if (panelEl) panelEl.classList.toggle('hidden', this.selectedTab !== t);
    }

    const subMed = document.getElementById('subtab-medallions');
    const subBad = document.getElementById('subtab-badges');
    const panMed = document.getElementById('subpanel-medallions');
    const panBad = document.getElementById('subpanel-badges');
    if (subMed) subMed.classList.toggle('active', this.selectedVaultSubtab === 'medallions');
    if (subBad) subBad.classList.toggle('active', this.selectedVaultSubtab === 'badges');
    if (panMed) panMed.classList.toggle('hidden', this.selectedVaultSubtab !== 'medallions');
    if (panBad) panBad.classList.toggle('hidden', this.selectedVaultSubtab !== 'badges');

    // Hide leverage selector during Ghost Mode (pure equal-footing time trial!)
    const levBar = document.getElementById('leverage-bar');
    if (levBar) levBar.classList.toggle('hidden', this.selectedMode === 'ghost');

    const btnStart = document.getElementById('btn-start');
    if (this.selectedMode === 'campaign' || this.selectedMode === 'ghost') {
      const ch = getChapterById(this.selectedChapterId);
      const unlocked = this._isChapterUnlocked(ch);
      btnStart.disabled = !unlocked;
      if (!unlocked) {
        btnStart.textContent = `🔒 ${this.t('locked_btn', { s: ch.unlockStars, m: ch.unlockMedallions })}`;
      } else {
        const lvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId) || HISTORICAL_LEVELS[0];
        if (this.selectedMode === 'ghost') {
          btnStart.textContent = `👻 ${this.t('play_ghost')} ${lvl.year}: ${lvl.name.toUpperCase()} ▶`;
        } else {
          const bossPrefix = lvl.isBoss ? '👹 ' : '';
          btnStart.textContent = `${this.t('play')} ${bossPrefix}${lvl.year}: ${lvl.name.toUpperCase()} ▶`;
        }
      }
    } else if (this.selectedMode === 'daily') {
      btnStart.disabled = false;
      btnStart.textContent = `${this.t('play_daily')} ▶`;
    } else {
      btnStart.disabled = false;
      btnStart.textContent = `${this.t('play_endless')} ▶`;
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

    document.getElementById('tab-campaign').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedMode = 'campaign';
      this.selectedTab = 'campaign';
      this._buildLevelSelector();
      this._syncModeUI();
    });
    document.getElementById('tab-ghost').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedMode = 'ghost';
      this.selectedTab = 'ghost';
      this._buildGhostSelector();
      this._syncModeUI();
    });
    document.getElementById('tab-daily').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedMode = 'daily';
      this.selectedTab = 'daily';
      this._renderDailyCard();
      this._syncModeUI();
    });
    document.getElementById('tab-endless').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedMode = 'endless';
      this.selectedTab = 'endless';
      this._syncModeUI();
    });
    document.getElementById('tab-shop').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedTab = 'shop';
      this._renderShop();
      this._syncModeUI();
    });
    document.getElementById('tab-vault').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedTab = 'vault';
      this._renderGallery();
      this._renderAchievements();
      this._syncModeUI();
    });
    document.getElementById('subtab-medallions').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedVaultSubtab = 'medallions';
      this._renderGallery();
      this._syncModeUI();
    });
    document.getElementById('subtab-badges').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedVaultSubtab = 'badges';
      this._renderAchievements();
      this._syncModeUI();
    });
    document.getElementById('tab-leaderboard').addEventListener('click', () => {
      this.sound.uiTab(); haptics.selection();
      this.selectedTab = 'leaderboard';
      this._renderLeaderboard();
      this._syncModeUI();
    });

    // Settings Modal
    const openSettings = () => {
      this.sound.uiOpen(); haptics.light();
      this._renderSettingsModal();
      if (this.elSettings) this.elSettings.classList.remove('hidden');
    };
    const closeSettings = () => {
      this.sound.uiClose();
      if (this.elSettings) this.elSettings.classList.add('hidden');
    };
    const btnSettings = document.getElementById('btn-settings');
    if (btnSettings) btnSettings.addEventListener('click', openSettings);
    const btnSettingsClose = document.getElementById('btn-settings-close');
    if (btnSettingsClose) btnSettingsClose.addEventListener('click', closeSettings);
    if (this.elSettings) {
      this.elSettings.addEventListener('click', (e) => {
        if (e.target === this.elSettings) closeSettings();
      });
    }
    document.getElementById('btn-settings-audio').addEventListener('click', () => {
      this.sound.toggleMute();
      this._updateMuteIcon();
      this._renderSettingsModal();
    });
    const btnSettingsHaptics = document.getElementById('btn-settings-haptics');
    if (btnSettingsHaptics) {
      btnSettingsHaptics.addEventListener('click', () => {
        this.hapticsEnabled = !this.hapticsEnabled;
        haptics.enabled = this.hapticsEnabled;
        localStorage.setItem(STORAGE_HAPTICS_KEY, this.hapticsEnabled ? '1' : '0');
        this.sound.uiToggle(this.hapticsEnabled);
        if (this.hapticsEnabled) haptics.medium();
        this._renderSettingsModal();
      });
    }
    const btnResetProgress = document.getElementById('btn-reset-progress');
    if (btnResetProgress) {
      btnResetProgress.addEventListener('click', () => {
        if (!this._resetArmed) {
          this._resetArmed = true;
          this.sound.uiLocked();
          haptics.warning();
          this._renderSettingsModal();
          if (this._resetArmTimer) clearTimeout(this._resetArmTimer);
          this._resetArmTimer = setTimeout(() => {
            this._resetArmed = false;
            this._renderSettingsModal();
          }, 4500);
          return;
        }
        // Confirmed second tap -> cleanly wipe all progression while preserving language & audio/haptics preferences!
        if (this._resetArmTimer) clearTimeout(this._resetArmTimer);
        this._resetArmed = false;
        haptics.heavy();
        this._resetAllProgress();
      });
    }
    document.getElementById('btn-invuln-mode').addEventListener('click', () => {
      this.invulnMode = !this.invulnMode;
      localStorage.setItem(STORAGE_INVULN_KEY, this.invulnMode ? '1' : '0');
      this._syncStarPill();
      this._renderSettingsModal();
      this.sound.shieldSave();
    });

    // Mobile Controls Mode Selector (Tap/Swipe default, Right-Hand Buttons, Left-Hand Mirrored Buttons)
    const ctrlBar = document.getElementById('ctrl-mode-bar');
    if (ctrlBar) {
      ctrlBar.querySelectorAll('.ctrl-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.controlMode = btn.dataset.ctrl || 'swipe';
          localStorage.setItem(STORAGE_CTRL_KEY, this.controlMode);
          this._renderSettingsModal();
          this._syncTouchControls();
          this.sound.coin(2);
        });
      });
    }

    // Chapter Banner & Comic Replay Button -> click banner or 📖 to replay Chapter Comic Story!
    const comicReplayBtn = document.getElementById('btn-chapter-comic');
    if (comicReplayBtn) {
      comicReplayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        haptics.selection();
        this._openChapterComic(this.selectedChapterId, null);
      });
    }
    const chBanner = document.getElementById('chapter-banner');
    if (chBanner) {
      chBanner.addEventListener('click', () => {
        haptics.selection();
        this._openChapterComic(this.selectedChapterId, null);
      });
    }
    const comicStartBtn = document.getElementById('btn-comic-start');
    if (comicStartBtn) {
      comicStartBtn.addEventListener('click', () => this._closeChapterComic());
    }
    if (this.elComicModal) {
      this.elComicModal.addEventListener('click', (e) => {
        if (e.target === this.elComicModal) this._closeChapterComic();
      });
    }

    // iOS Safari First-Touch AudioContext Unlock + Start Chill Wall Street Menu Lounge Music!
    const unlockOnce = () => {
      this.sound.unlock();
      if (this.state === 'menu' && !this.sound.playingMusic && !this.sound.muted) {
        this.sound.startMusic('bull', 'menu_lounge');
      }
    };
    window.addEventListener('touchstart', unlockOnce, { once: true, passive: true });
    window.addEventListener('pointerdown', unlockOnce, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { once: true });

    // Stock Medallion Detail Modal Close
    const closeMed = () => {
      if (this.elMedallionModal) this.elMedallionModal.classList.add('hidden');
    };
    document.getElementById('btn-med-close').addEventListener('click', closeMed);
    if (this.elMedallionModal) {
      this.elMedallionModal.addEventListener('click', (e) => {
        if (e.target === this.elMedallionModal) closeMed();
      });
    }

    document.getElementById('btn-share-victory').addEventListener('click', (e) => this._sharePnLCard(e.currentTarget));
    document.getElementById('btn-share-gameover').addEventListener('click', (e) => this._sharePnLCard(e.currentTarget));

    // Leverage Risk/Reward Selector (1x Cash / 2x Margin / 5x Degen)
    document.getElementById('leverage-bar').querySelectorAll('.lev-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.uiToggle(true);
        haptics.selection();
        this.leverage = Number(btn.dataset.lev) || 1;
        document.getElementById('leverage-bar').querySelectorAll('.lev-btn').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.lev) === this.leverage);
        });
      });
    });

    // Skippable 4-Slide Visual Onboarding Tutorial Controls
    const btnOnbSkip = document.getElementById('btn-onboard-skip');
    const btnOnbPrev = document.getElementById('btn-onboard-prev');
    const btnOnbNext = document.getElementById('btn-onboard-next');
    const btnReplayIntro = document.getElementById('btn-tut-replay-intro');
    if (btnOnbSkip) btnOnbSkip.addEventListener('click', () => this._closeOnboardingTutorial());
    if (btnOnbPrev) {
      btnOnbPrev.addEventListener('click', () => {
        this.sound.uiTab(); haptics.selection();
        this.onboardSlide = Math.max(0, this.onboardSlide - 1);
        this._renderOnboardingSlide();
      });
    }
    if (btnOnbNext) {
      btnOnbNext.addEventListener('click', () => {
        this.sound.uiTab(); haptics.selection();
        if (this.onboardSlide < 3) {
          this.onboardSlide++;
          this._renderOnboardingSlide();
        } else {
          this._closeOnboardingTutorial();
        }
      });
    }
    if (btnReplayIntro) {
      btnReplayIntro.addEventListener('click', () => {
        this.closeTutorial();
        this.sound.uiOpen();
        this._openOnboardingTutorial(0);
      });
    }

    // Clean 2-Tab Help Modal controls
    const btnTut = document.getElementById('btn-tutorial');
    if (btnTut) btnTut.addEventListener('click', () => { this.sound.uiOpen(); this.openTutorial(0); });
    const btnTutClose = document.getElementById('btn-tut-close');
    if (btnTutClose) btnTutClose.addEventListener('click', () => { this.sound.uiClose(); this.closeTutorial(); });
    document.getElementById('tut-tabs').querySelectorAll('.tut-tab').forEach((btn) => {
      btn.addEventListener('click', () => { this.sound.uiTab(); this._setTutorialStep(Number(btn.dataset.step)); });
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
      if ((this.selectedMode === 'campaign' || this.selectedMode === 'ghost') && this.selectedLevelId < HISTORICAL_LEVELS.length) {
        const nextLvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId + 1);
        const nextCh = nextLvl ? getChapterById(nextLvl.chapterId) : null;
        if (nextLvl && nextCh && this._isChapterUnlocked(nextCh)) {
          this.selectedLevelId = nextLvl.id;
          this.selectedChapterId = nextCh.id;
          this._buildLevelSelector();
          this._buildGhostSelector();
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

    const handleMuteToggle = () => {
      this.sound.toggleMute();
      haptics.light();
      if (!this.sound.muted && this.state === 'menu' && !this.sound.playingMusic) {
        this.sound.startMusic('bull', 'menu_lounge');
      }
      this._updateMuteIcon();
      this._renderSettingsModal();
    };
    if (this.elBtnMute) this.elBtnMute.addEventListener('click', handleMuteToggle);
    if (this.elBtnMuteMenu) this.elBtnMuteMenu.addEventListener('click', handleMuteToggle);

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

      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.elComicModal && !this.elComicModal.classList.contains('hidden')) {
          this._closeChapterComic();
          return;
        }
      }

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (this.elComicModal && !this.elComicModal.classList.contains('hidden')) {
          this._closeChapterComic();
          return;
        }
        if (this.elSettings && !this.elSettings.classList.contains('hidden')) {
          this.elSettings.classList.add('hidden');
          return;
        }
        if (this.elMedallionModal && !this.elMedallionModal.classList.contains('hidden')) {
          this.elMedallionModal.classList.add('hidden');
          return;
        }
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

    // Touch controls visibility is managed by _syncTouchControls() ('swipe' default hides buttons!)
    this._syncTouchControls();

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
          const z = this.cameraZoom || 1;
          this.particles.shockwave(
            (e.changedTouches[0].clientX - rect.left) / z,
            (e.changedTouches[0].clientY - rect.top) / z,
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
    const cssW = Math.max(320, Math.floor(rect.width));
    const cssH = Math.max(360, Math.floor(rect.height));
    this.canvas.width = Math.floor(cssW * dpr);
    this.canvas.height = Math.floor(cssH * dpr);

    // Adaptive Portrait Camera Zoom: on vertical phones (e.g. 390px wide), zoom out to ~0.62x
    // so the player gets ~630 world-px horizontal visibility (~1.2s–1.8s reaction time!) & full Boss sightlines!
    const portraitZoom = cssW < 620 ? Math.max(0.58, Math.min(1, cssW / 630)) : 1;
    this.cameraZoom = portraitZoom;
    this.width = Math.round(cssW / portraitZoom);
    this.height = Math.round(cssH / portraitZoom);
    this.ctx.setTransform(dpr * portraitZoom, 0, 0, dpr * portraitZoom, 0, 0);
    this.broker.baseX = Math.round(
      cssW < 620 ? Math.max(96, this.width * 0.17) : Math.min(260, Math.max(110, this.width * 0.22))
    );
  }

  _updateMuteIcon() {
    const icon = this.sound.muted ? '🔇' : '🔊';
    if (this.elBtnMute) this.elBtnMute.textContent = icon;
    if (this.elBtnMuteMenu) {
      this.elBtnMuteMenu.textContent = icon;
      this.elBtnMuteMenu.classList.toggle('muted', this.sound.muted);
    }
  }

  _syncBestDisplays() {
    const formatted = this._formatMoney(this.bestScore);
    this.elBest.textContent = formatted;
    this.elStartBest.textContent = `${this.t('endless_best')}: ${formatted}`;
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
      this.sound.startMusic(MARKET_PHASES[this.phaseIndex].id, this.currentEraMusic);
    }
  }

  _setTutorialStep(step) {
    const pages = [
      [
        { icon: '⬆️', title: this.t('tut_jump_t'), text: this.t('tut_jump_d') },
        { icon: '⬇️', title: this.t('tut_slide_t'), text: this.t('tut_slide_d') },
        { icon: '⚡', title: this.t('tut_dash_t'), text: this.t('tut_dash_d') },
        { icon: '⭐', title: this.t('tut_stars_t'), text: this.t('tut_stars_d') },
      ],
      [
        { icon: '🐂', title: this.t('tut_bull_t'), text: this.t('tut_bull_d') },
        { icon: '🛡️', title: this.t('tut_shield_t'), text: this.t('tut_shield_d') },
        { icon: '🧲', title: this.t('tut_magnet_t'), text: this.t('tut_magnet_d') },
        { icon: '💎', title: this.t('tut_combo_t'), text: this.t('tut_combo_d') },
      ],
    ];
    this.tutStep = ((step % pages.length) + pages.length) % pages.length;

    document.getElementById('tut-tabs').querySelectorAll('.tut-tab').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.step) === this.tutStep);
    });

    this.elTutBody.innerHTML = `<div class="tut-grid">${pages[this.tutStep]
      .map(
        (it) => `<div class="tut-item"><div class="tut-icon">${it.icon}</div><div><h4>${it.title}</h4><p>${it.text}</p></div></div>`
      )
      .join('')}</div>`;
  }

  returnToMenu() {
    this.state = 'menu';
    this.activeLevel = null;
    this.ghostModeActive = false;
    this.sound.stopMusic();
    if (!this.sound.muted) {
      this.sound.startMusic('bull', 'menu_lounge');
    }
    this._setDefaultTicker();
    this._buildInvestorSelector();
    this._buildLevelSelector();
    this._buildGhostSelector();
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
    this._syncTouchControls();
  }

  startGame(skipComic = false) {
    if (this.selectedMode === 'campaign' || this.selectedMode === 'ghost') {
      const ch = getChapterById(this.selectedChapterId);
      if (!this._isChapterUnlocked(ch)) {
        this.sound.hurt();
        return;
      }
    }

    // Auto-show Comic-Book Era Intro once per Chapter (starting from Chapter 1!)
    if (!skipComic && this.selectedMode === 'campaign') {
      const lvl = HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId) || HISTORICAL_LEVELS[0];
      const ch = getLevelChapter(lvl);
      if (ch && !this.seenComics.has(ch.id)) {
        this.seenComics.add(ch.id);
        localStorage.setItem(STORAGE_COMIC_SEEN_KEY, JSON.stringify([...this.seenComics]));
        this._openChapterComic(ch.id, () => this.startGame(true));
        return;
      }
    }

    this.sound.unlock();
    this.sound.init();
    this.state = 'playing';

    const investor = getInvestorById(this.selectedInvestorId);
    this.broker.setInvestor(investor);

    this.ghostModeActive = this.selectedMode === 'ghost';
    this.activeLevel =
      this.selectedMode === 'campaign' || this.selectedMode === 'ghost'
        ? HISTORICAL_LEVELS.find((l) => l.id === this.selectedLevelId) || HISTORICAL_LEVELS[0]
        : this.selectedMode === 'daily'
        ? getDailyChallengeLevel()
        : null;

    this.score = 0;
    this.maxLives = this.ghostModeActive ? 3 : this.leverage === 5 ? 1 : this.leverage === 2 ? 2 : 3;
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

    // Passive starting power-ups: disabled in pure-skill Ghost Mode!
    this.activePowerups = {
      bull: 0,
      shield: !this.ghostModeActive && (investor.id === 'dalio' || investor.id === 'buffett') ? 999 : 0,
      magnet: 0,
      diamond: 0,
      coffee: 0,
    };

    this.particles.clear();
    this.boss.reset();
    this.runTimer = 0;
    this.ghostRecordTimer = 0;
    this.currentGhostSamples = [];
    this.ghostParTime = this.activeLevel ? computeGhostParTime(this.activeLevel) : 45;
    this.ghostCountdownTimer = this.ghostModeActive ? 2.1 : 0;
    this.ghostCountdownStep = this.ghostModeActive ? 4 : 0;
    this.ghostGoFlash = 0;
    this.ghostSplitShown = false;
    this.lastEarnedStars = 0;
    this.activeGhost =
      this.activeLevel && this.ghostModeActive && !this.activeLevel.isDaily
        ? this.savedGhosts[this.activeLevel.id] || null
        : null;

    if (this.elHudTimerRow) {
      this.elHudTimerRow.classList.toggle('hidden', !this.ghostModeActive);
    }

    const startX = this.broker.baseX || Math.round(Math.min(260, Math.max(100, this.width * 0.19)));
    this.market.reset(this.width, this.height, this.activeLevel, startX, this.ghostModeActive);

    const firstCandle = this.market.findCandleUnder(startX) || this.market.candles[0];
    const startFloorY = firstCandle ? firstCandle.topY : this.height * 0.64;
    this.broker.reset(startX, startFloorY);
    this.ghostVisualY = startFloorY - 46;

    this.elStart.classList.add('hidden');
    this.elPause.classList.add('hidden');
    this.elGameOver.classList.add('hidden');
    this.elVictory.classList.add('hidden');
    this.elHud.classList.remove('hidden');

    if (this.activeLevel) {
      const ch = getLevelChapter(this.activeLevel);
      this.currentEraMusic = ch.musicStyle || 'endless';
      this.elLevelProgressWrap.classList.remove('hidden');
      this.elLevelProgressTitle.textContent = this.ghostModeActive
        ? `👻 GHOST · ${this.activeLevel.year} ${this.activeLevel.name.toUpperCase()}`
        : `${this.activeLevel.year} · ${this.activeLevel.name.toUpperCase()}`;
      this._setHistoricalTicker(this.activeLevel);
      if (this.ghostModeActive) {
        const beatTarget = this.activeGhost && this.activeGhost.time < this.ghostParTime
          ? this.activeGhost.time
          : this.ghostParTime;
        this._announceCustomBanner(
          `👻 GHOST RACE · TARGET ${this._formatTime(beatTarget)}`,
          'Use Air Dash ⚡ cleanly to beat the Ghost to Wall Street Castle!',
          '#00e676'
        );
      } else {
        this._announceCustomBanner(
          `${this.activeLevel.year} — ${this.activeLevel.name.toUpperCase()}`,
          this.activeLevel.subtitle,
          this.activeLevel.accent
        );
      }
      const isBearishEra = ['crash_steps', 'sudden_crash', 'bear_grind'].includes(this.activeLevel.trendPattern);
      this.sound.startMusic(isBearishEra ? 'crash' : 'bull', this.currentEraMusic);
    } else {
      this.currentEraMusic = 'endless';
      this.elLevelProgressWrap.classList.add('hidden');
      this._setDefaultTicker();
      this._announcePhase(MARKET_PHASES[0], false);
      this.sound.startMusic('bull', 'endless');
    }

    this._updateLivesHud();
    this._updateLevelStocksHud();
    this._updateHud();
    this._syncTouchControls();
  }

  _updateLevelStocksHud() {
    if (!this.elHudLevelStocks) return;
    if (this.ghostModeActive || !this.activeLevel || !this.activeLevel.collectibleStocks) {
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
      this._syncTouchControls();
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.elPause.classList.add('hidden');
      this.lastFrameTime = performance.now();
      this.sound.startMusic(MARKET_PHASES[this.phaseIndex].id, this.currentEraMusic);
      this._syncTouchControls();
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
    // Route legacy vibration calls cleanly through the Native iOS/Android Haptics bridge!
    if (Array.isArray(pattern)) {
      haptics.success();
    } else if (Number(pattern) >= 35) {
      haptics.error();
    } else if (Number(pattern) >= 15) {
      haptics.medium();
    } else {
      haptics.light();
    }
  }

  _getTotalMultiplier() {
    const phase = MARKET_PHASES[this.phaseIndex];
    const phaseMult = this.activeLevel ? 1.25 : phase.scoreMult;
    const diamondMult = this.activePowerups.diamond > 0 ? 1.45 : 1;
    const bullMult = this.activePowerups.bull > 0 ? 1.35 : 1;
    const coffeeMult = this.activePowerups.coffee > 0 ? 1.25 : 1;
    const feverMult = this.feverTimer > 0 ? 1.55 : 1;

    const invId = this.broker.investor.id;
    let invMult = 1.0;
    if (invId === 'intern') invMult = 1.02;
    else if (invId === 'mellody') invMult = 1.06;
    else if (invId === 'dalio') invMult = 1.08;
    else if (invId === 'buffett') invMult = 1.1;
    else if (invId === 'burry' && (phase.isDanger || (this.activeLevel && this.activeLevel.trendPattern.includes('crash')))) {
      invMult = 1.08;
    }

    const levMult = this.leverage === 5 ? 1.4 : this.leverage === 2 ? 1.2 : 1.0;
    return this.combo * phaseMult * diamondMult * bullMult * coffeeMult * feverMult * invMult * levMult;
  }

  _addFever(amount) {
    if (this.ghostModeActive || this.feverTimer > 0) return;
    // Balanced Shop Upgrade: +4%/lvl -> max +20% at Lv.5!
    const feverUpgradeMult = 1 + (this.upgrades.fever || 0) * 0.04;
    const invId = this.broker.investor.id;
    const invFeverMult = invId === 'nancy' ? 1.1 : invId === 'quant' ? 1.05 : 1.0;
    this.fever = Math.min(100, this.fever + amount * feverUpgradeMult * invFeverMult);
    if (this.fever >= 100) {
      this.fever = 100;
      this.feverTimer = 3.5;
      this.sound.feverStart();
      haptics.fever();
      this._triggerShake(9, 0.25);
      this.particles.shockwave(this.broker.x, this.broker.y - 28, '#ffd54f', 75);
      this.particles.dollarBurst(this.broker.x, this.broker.y - 36, 14, '#ffd54f');
      this.particles.addFloatingText(this.width * 0.5, this.height * 0.28, '🚀 TO THE MOON FEVER! 1.55x', '#ffd54f', 1.35);
      this._unlockAchievement('to_the_moon');
    }
  }

  _loop(ts) {
    const rawDt = this.lastFrameTime ? (ts - this.lastFrameTime) / 1000 : this.FIXED_DT;
    this.lastFrameTime = ts;
    // Clamp frame delta to prevent spiral-of-death after tab switches or lag spikes
    const frameDt = Math.min(Math.max(rawDt, 0), 0.05);

    try {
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
    } catch (err) {
      console.error('Game loop recovered from error:', err);
    }

    requestAnimationFrame((nextTs) => this._loop(nextTs));
  }

  _update(dt) {
    this.time += dt;

    // Ghost Mode Crash-Style 3 · 2 · 1 · GO! Launch Countdown
    if (this.ghostCountdownTimer > 0) {
      this.ghostCountdownTimer = Math.max(0, this.ghostCountdownTimer - dt);
      const step = Math.ceil(this.ghostCountdownTimer / 0.7);
      if (step !== this.ghostCountdownStep && step >= 1 && step <= 3) {
        this.ghostCountdownStep = step;
        this.sound.countdownBeep(false);
      }
      if (this.ghostCountdownTimer <= 0) {
        this.ghostCountdownStep = 0;
        this.ghostGoFlash = 0.65;
        this.sound.countdownBeep(true);
        this.particles.shockwave(this.broker.x, this.broker.y - 26, '#00e676', 60);
      }
      this.particles.update(dt, 0);
      return;
    }

    if (this.ghostGoFlash > 0) {
      this.ghostGoFlash = Math.max(0, this.ghostGoFlash - dt);
    }

    // Dynamic Fever / High-Combo Soundtrack Energy Layer!
    this.sound.setFever(this.combo >= 3 || this.feverTimer > 0);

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

    // Balanced Shop Dash Cooldown upgrade (+4%/lvl, max +20%)! (Ghost +10% Dash handled cleanly in broker.js)
    const dashShopRate = (this.upgrades.dash || 0) * 0.04;
    if (this.broker.dashCooldown > 0 && dashShopRate > 0) {
      this.broker.dashCooldown = Math.max(0, this.broker.dashCooldown - dt * dashShopRate);
    }

    if (this.feverTimer > 0) {
      this.feverTimer = Math.max(0, this.feverTimer - dt);
      this.fever = (this.feverTimer / 3.5) * 100;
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

    if (this.activePowerups.bull > 0 || this.feverTimer > 0) targetSpeed *= 1.15;
    if (this.broker.isDashing()) targetSpeed *= 1.45;
    if (this.activePowerups.coffee > 0) targetSpeed *= 0.78;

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

    // Ghost Mode Stopwatch, Smooth Aerial Ghost Glide & Personal-Best Recording
    if (this.activeLevel && this.ghostModeActive && !this.activeLevel.isDaily) {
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
      // Smoothly lerp the floating Ghost's altitude so it glides effortlessly in mid-air (zero snapping!)
      const rival = this._getGhostRivalState();
      const gx = this.broker.baseX + (rival.s - this.market.scrollOffset);
      const under = this.market.findCandleUnder(gx, 90);
      const targetFloatY = Math.max(
        110,
        Math.min(this.height * 0.68, (under ? under.topY : this.height * 0.56) - 48)
      );
      this.ghostVisualY += (targetFloatY - this.ghostVisualY) * Math.min(1, dt * 3.0);

      // 50% Mid-Level Ghost Split Checkpoint Flash!
      if (!this.ghostSplitShown && progress >= 0.5) {
        this.ghostSplitShown = true;
        const targetTime =
          this.activeGhost && this.activeGhost.time < this.ghostParTime
            ? this.activeGhost.time
            : this.ghostParTime;
        const diff = +(this.runTimer - targetTime * 0.5).toFixed(2);
        const ahead = diff <= 0;
        const splitText = ahead
          ? this.t('ghost_split_ahead', { s: Math.abs(diff).toFixed(2) })
          : this.t('ghost_split_behind', { s: Math.abs(diff).toFixed(2) });
        this.sound.splitChime(ahead);
        this.particles.addFloatingText(this.width * 0.5, this.height * 0.25, splitText, ahead ? '#00e676' : '#ff3d5a', 1.3);
      }
    }

    // Activate Chapter Finale Boss (Clean non-invasive entrance — NO big popup blocking view!)
    if (this.activeLevel && !this.ghostModeActive && this.activeLevel.isBoss && progress >= 0.68 && !this.boss.active && !this.boss.defeated) {
      const bossId = this.activeLevel.bossId || getLevelChapter(this.activeLevel).bossId;
      if (this.boss.activate(this.width, this.height, bossId)) {
        const pset = BOSS_PRESETS[bossId] || BOSS_PRESETS.iron_bear;
        this.elPhase.textContent = `👹 ${pset.name}`;
        this.elPhase.style.color = pset.accent;
        this.particles.addFloatingText(this.width * 0.68, this.height * 0.34, `👹 ${pset.name}!`, pset.accent, 1.05);
        this.sound.phaseChange(true);
        haptics.warning();
      }
    }
    this.boss.update(dt, this.width, this.height, this.broker, this.currentSpeed, this.sound, this.particles, this.market);

    const prevY = this.broker.update(dt, this.currentSpeed, this.sound, this.particles, this.activePowerups);
    this._resolveCandleLanding(prevY);
    this._resolveCollectibles(dt);
    this._resolvePowerups();
    this._resolveObstacles();
    if (this.state !== 'playing') return;
    this._resolveBossProjectiles();
    if (this.state !== 'playing') return;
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
        this.broker.airDashUsed = false;
        this.broker.squashX = 0.78;
        this.broker.squashY = 1.28;
        this.sound.squeezeLaunch();
        haptics.stomp();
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
    // Balanced Shop Upgrade: +4%/lvl magnet radius (max +20%) on nerfed 185px base radius
    const magnetRadius = 185 * (1 + (this.upgrades.magnet || 0) * 0.04);
    const bx = this.broker.x;
    const by = this.broker.y - (this.broker.sliding ? 15 : 30);
    const invId = this.broker.investor.id;
    const invYieldMult =
      invId === 'buffett'
        ? 1.1
        : invId === 'nancy'
        ? 1.08
        : invId === 'charlie'
        ? 1.07
        : invId === 'mellody'
        ? 1.06
        : invId === 'retail'
        ? 1.04
        : 1.0;
    // Balanced Shop Upgrade: +4%/lvl yield (max +20%)
    const yieldMult = (1 + (this.upgrades.yield || 0) * 0.04) * invYieldMult;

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
          this.sound.medallionPickup();
          haptics.medallion();
          this.runStocks.add(c.symbol);
          if (this.activeLevel && !this.activeLevel.isDaily && this._canSaveProgression()) {
            this.collectedStocks.add(`${this.activeLevel.id}:${c.symbol}`);
            localStorage.setItem(STORAGE_STOCKS_KEY, JSON.stringify([...this.collectedStocks]));
            this._unlockAchievement('first_medallion');
            const uniqueSyms = this._getCollectedSymbolSet().size;
            if (uniqueSyms >= 25) this._unlockAchievement('medallions_25');
            if (uniqueSyms >= STOCK_LIST.length) this._unlockAchievement('medallions_45');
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
        if (this.dividendsCollected >= 50) this._unlockAchievement('coin_collector');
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
        // Duplicate Stop-Loss Shield converts into a modest Hedged Bonus + Fever charge
        if (p.id === 'shield' && this.activePowerups.shield > 0) {
          const bonus = Math.round(750 * this._getTotalMultiplier());
          this.score += bonus;
          this._addFever(10);
          this.sound.alphaGem();
          this.particles.burst(p.x, p.y, '#00d4ff', 18, 240, 4);
          this.particles.addFloatingText(p.x, p.y - 18, `🛡️ HEDGED! +$${bonus.toLocaleString()}`, '#00d4ff', 1.15);
          continue;
        }
        // Balanced Shop Upgrades: +4%/lvl duration (max +20%) & Cathie +8% Bull Rush!
        let dur = p.duration;
        if (p.id === 'bull') dur = dur * (1 + (this.upgrades.bull || 0) * 0.04) * (isCathie ? 1.08 : 1.0);
        if (p.id === 'magnet') dur = dur * (1 + (this.upgrades.magnet || 0) * 0.04);
        this.activePowerups[p.id] = dur;
        this.sound.powerup();
        this._vibrate([15, 20, 15]);
        this.particles.burst(p.x, p.y, p.color, 20, 260, 4.5);
        const tag = p.id === 'coffee' ? `${p.icon} ESPRESSO FOCUS 1.25x!` : `${p.icon} ${p.label}!`;
        this.particles.addFloatingText(p.x, p.y - 18, tag, p.color, 1.2);
      }
    }
  }

  _resolveObstacles() {
    const hb = this.broker.getHitbox();
    const superInvuln = this.activePowerups.bull > 0 || this.feverTimer > 0;
    const burrySmashMult = this.broker.investor.id === 'burry' ? 1.1 : 1.0;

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
          const ccMult = invId === 'charlie' ? 1.08 : invId === 'retail' ? 1.04 : 1.0;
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
        this._unlockAchievement('drone_stomper');
        if (this.wallsSmashed >= 3) this._unlockAchievement('wall_breaker');
        this.broker.vy = -650;
        this.broker.jumpsUsed = 1; // Recharges Double Jump & Air Dash in mid-air!
        this.broker.airDashUsed = false;
        this.broker.squashX = 0.8;
        this.broker.squashY = 1.24;
        const bonus = Math.round(800 * this._getTotalMultiplier() * burrySmashMult);
        this.score += bonus;
        this._addFever(14);
        this.sound.stompBounce();
        haptics.stomp();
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
        const dashUpgradeMult = 1 + (this.upgrades.dash || 0) * 0.04;
        const bonus = Math.round(450 * this._getTotalMultiplier() * burrySmashMult * dashUpgradeMult);
        this.score += bonus;
        this._addFever(14);
        if (o.type === 'glass_wall') {
          this.sound.glassShatter();
          haptics.shatter();
        } else if (o.type === 'spike' || o.type === 'drone') {
          this.sound.metalSmash();
          haptics.shatter();
        } else {
          this.sound.smash();
          haptics.heavy();
        }
        this._triggerShake(10, 0.22);
        this.hitstopTimer = 0.032;
        const shatterCol = o.type === 'glass_wall' || o.type === 'spike' ? '#00e5ff' : '#ff3d5a';
        this.particles.burst(o.x + o.w * 0.5, o.y + o.h * 0.5, shatterCol, 22, 330, 5.5);
        this.particles.dollarBurst(o.x + o.w * 0.5, o.y, 7, '#00e676');
        const label =
          o.type === 'drone'
            ? `SHORT CRUSHED! +$${bonus}`
            : o.type === 'glass_wall'
            ? `⚡ GLASS SHATTERED! +$${bonus}`
            : o.type === 'spike'
            ? `⚡ TRAP SMASHED! +$${bonus}`
            : `SMASHED! +$${bonus}`;
        this.particles.addFloatingText(o.x, o.y - 16, label, '#00e676', 1.15);
        continue;
      }

      if (this.invulnMode) {
        o.smashed = true;
        this.particles.burst(o.x + o.w * 0.5, o.y + o.h * 0.5, '#00d4ff', 10, 180, 3.5);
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
        wall: 'LIQUIDATED · HIT RED STEEL RESISTANCE WALL',
        glass_wall: 'LIQUIDATED · HIT CYAN SHORT GLASS (USE DASH ⚡!)',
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
      if (!p || p.smashed) continue;
      const overlap =
        hb.x < p.x + p.w - 4 &&
        hb.x + hb.w > p.x + 4 &&
        hb.y < p.y + p.h - 4 &&
        hb.y + hb.h > p.y + 4;
      if (!overlap) continue;

      // Ch.4 HEDGE FUND OVERLORD Stompable SHORT Rocket -> Super Mario Stomp Bounce (+$1,000)!
      if (p.stompable && this.broker.vy > 0 && this.broker.y <= p.y + p.h * 0.78) {
        p.smashed = true;
        this.wallsSmashed++;
        this.broker.vy = -660;
        this.broker.jumpsUsed = 1;
        this.broker.airDashUsed = false;
        this.broker.squashX = 0.8;
        this.broker.squashY = 1.25;
        const bonus = Math.round(1000 * this._getTotalMultiplier());
        this.score += bonus;
        this._addFever(16);
        this.sound.stompBounce();
        haptics.stomp();
        this.particles.shockwave(p.x + p.w * 0.5, p.y + p.h * 0.5, '#00e676', 56);
        this.particles.burst(p.x + p.w * 0.5, p.y + p.h * 0.5, '#e879f9', 18, 280, 5);
        this.particles.addFloatingText(p.x, p.y - 20, `🚀 SHORT STOMPED! +$${bonus.toLocaleString()}`, '#00e676', 1.25);
        continue;
      }

      p.smashed = true;
      if (superInvuln) {
        this.score += Math.round(500 * this._getTotalMultiplier());
        if (p.type === 'crate') {
          this.sound.smash();
        } else {
          this.sound.metalSmash();
        }
        haptics.shatter();
        this.particles.burst(p.x, p.y, '#ff3d5a', 14, 240, 4.5);
        continue;
      }
      if (this.invulnMode) {
        this.particles.burst(p.x, p.y, '#00d4ff', 10, 180, 3.5);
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
      const rescueY = this.height * (this.height > 900 ? 0.54 : 0.4);
      this.broker.y = rescueY;
      this.broker.vy = -440;
      this.broker.jumpsUsed = 0;
      this.particles.addFloatingText(
        this.broker.x + 20,
        rescueY - 16,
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
      const rescueY = this.height * (this.height > 900 ? 0.54 : 0.4);
      if (this.invulnMode) {
        this.broker.y = rescueY;
        this.broker.vy = -460;
        this.broker.jumpsUsed = 0;
        this.sound.shieldSave();
        this.particles.burst(this.broker.x, this.height - 20, '#00d4ff', 18, 240, 4);
        this.particles.addFloatingText(this.broker.x + 18, rescueY, '🛡️ ASSIST RESCUE!', '#00d4ff', 1.15);
      } else if (this.activePowerups.shield > 0 || this.activePowerups.bull > 0) {
        if (this.activePowerups.shield > 0 && this.activePowerups.bull <= 0) {
          this.activePowerups.shield = 0;
        }
        this.invulnTimer = 1.3;
        this.broker.y = rescueY;
        this.broker.vy = -440;
        this.broker.jumpsUsed = 0;
        this.sound.shieldSave();
        this._triggerShake(10, 0.25);
        this.particles.burst(this.broker.x, this.height - 20, '#00d4ff', 26, 320, 5);
        this.particles.addFloatingText(this.broker.x + 20, rescueY, '🛡️ STOP-LOSS RESCUE!', '#00d4ff', 1.3);
      } else {
        this._takeDamage('LIQUIDATED · FELL BELOW SUPPORT FLOOR', true);
      }
    }
  }

  _startCelebration() {
    this.state = 'celebrating';
    this._syncTouchControls();
    this.broker.celebrating = true;
    this.fireworkTimer = 0;
    this.sound.stopMusic();

    // Trigger multi-stage Boss Meltdown & Explosion Animation at the Castle gates!
    const bossReward = this.boss.defeat(this.particles, this.sound);
    if (bossReward > 0) {
      this.score += bossReward;
      haptics.bossBoom();
    } else {
      haptics.victory();
    }
    this.celebrateTimer = bossReward > 0 ? 3.25 : 2.65;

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
    if (this.shakeTimer > 0) {
      this.shakeTimer -= dt;
      if (this.shakeTimer <= 0) this.shakeMagnitude = 0;
    }

    // Animate Boss Meltdown, Chain Blasts & Final Mega Detonation!
    this.boss.updateExplosion(dt, this.particles, this.sound, (mag, dur) => this._triggerShake(mag, dur));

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
    this._syncTouchControls();
    this.sound.stopMusic();
    this.sound.powerup();
    this.particles.dollarBurst(this.broker.x, this.broker.y - 30, 18, '#00e676');

    const lvl = this.activeLevel;
    const headingEl = document.getElementById('victory-heading');
    const kickerEl = document.getElementById('victory-kicker');
    const statusValEl = document.getElementById('victory-status-val');
    const lbl1 = document.getElementById('victory-lbl-1');
    const lbl2 = document.getElementById('victory-lbl-2');

    const canSave = this._canSaveProgression();

    // === 1. STANDALONE GHOST TIME TRIAL VICTORY ===
    if (this.ghostModeActive && lvl && !lvl.isDaily) {
      const par = this.ghostParTime;
      const myTime = +this.runTimer.toFixed(2);
      const prevPB = this.savedGhosts[lvl.id];
      const beatPar = myTime <= par;
      const beatPB = !prevPB || myTime < prevPB.time;

      if (canSave && beatPB) {
        this.savedGhosts[lvl.id] = {
          time: myTime,
          investorId: this.broker.investor.id,
          samples: this.currentGhostSamples,
        };
        localStorage.setItem(STORAGE_GHOSTS_KEY, JSON.stringify(this.savedGhosts));
      }

      if (canSave && beatPar) {
        this.ghostWins.add(lvl.id);
        localStorage.setItem(STORAGE_GHOST_WINS_KEY, JSON.stringify([...this.ghostWins]));
        this._creditVault(15000);
        this._unlockAchievement('ghost_first');
        if (this.ghostWins.size >= 15) this._unlockAchievement('ghost_15');
        if (this.ghostWins.size >= HISTORICAL_LEVELS.length) {
          this.unlockedInvestors.add('ghost');
          localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify([...this.unlockedInvestors]));
          this._unlockAchievement('ghost_all_30');
        }
      }

      if (kickerEl) kickerEl.textContent = !canSave ? this.t('assist_no_save') : beatPar ? '👻 GHOST TRIAL · RELIC EARNED!' : '👻 GHOST TRIAL · FINISHED';
      if (headingEl) {
        headingEl.textContent = beatPar ? this.t('ghost_win_title') : this.t('ghost_lose_title');
        headingEl.style.color = beatPar ? 'var(--bull)' : 'var(--amber)';
      }
      if (this.elVictoryStars) {
        this.elVictoryStars.textContent = beatPar ? '👻 ★ 👻' : '⏱️ ⏱️ ⏱️';
      }
      const bestShown = this.savedGhosts[lvl.id] ? this._formatTime(this.savedGhosts[lvl.id].time) : this._formatTime(myTime);
      const delta = (myTime - par).toFixed(2);
      this.elVictoryEra.textContent = !canSave
        ? `${lvl.year} · ${lvl.name.toUpperCase()} — ${this._formatTime(myTime)} · ${this.t('assist_no_save')}`
        : beatPar
        ? `${lvl.year} · ${lvl.name.toUpperCase()} — ${this._formatTime(myTime)} vs ${this._formatTime(par)} (${this.t('ghost_pb')}: ${bestShown})`
        : `${lvl.year} · ${lvl.name.toUpperCase()} — +${delta}s (${this.t('ghost_pb')}: ${bestShown})`;
      if (lbl1) lbl1.textContent = this.t('stat_your_time');
      if (lbl2) lbl2.textContent = this.t('stat_ghost_target');
      this.elVictoryScore.textContent = this._formatTime(myTime);
      this.elVictoryCoins.textContent = this._formatTime(par);
      this.elVictorySmashed.textContent = `${this.ghostWins.size}/${HISTORICAL_LEVELS.length}`;
      if (statusValEl) {
        statusValEl.textContent = !canSave ? '🛡️ ASSIST' : beatPar ? this.t('ghost_beaten') : this.t('replay');
        statusValEl.style.color = !canSave ? 'var(--cyan)' : beatPar ? 'var(--bull)' : 'var(--amber)';
      }

      if (lvl.id < HISTORICAL_LEVELS.length) {
        const next = HISTORICAL_LEVELS[lvl.id];
        const nextCh = getChapterById(next.chapterId);
        this.elBtnNextLevel.textContent = this._isChapterUnlocked(nextCh)
          ? `👻 ${next.year} ${next.name.toUpperCase()} ▶`
          : `👻 ${this.t('menu_btn')}`;
      } else {
        this.elBtnNextLevel.textContent = `👻 ${this.t('menu_btn')}`;
      }
      this.elHud.classList.add('hidden');
      this.elVictory.classList.remove('hidden');
      return;
    }

    // === 2. CAMPAIGN & DAILY VICTORY ===
    if (kickerEl) kickerEl.textContent = !canSave ? this.t('assist_no_save') : this.t('victory_kicker');
    if (headingEl) {
      headingEl.textContent = this.t('victory_title');
      headingEl.style.color = '';
    }
    if (lbl1) lbl1.textContent = this.t('stat_portfolio');
    if (lbl2) lbl2.textContent = this.t('stat_coins');

    // Daily Challenge Vault Bonus = $10,000! (Skipped if Invulnerable Accessibility without Dev Mode)
    const vaultBonus = lvl.isDaily ? 10000 : 0;
    if (canSave) this._creditVault(Math.floor(this.score) + vaultBonus);

    // COIN-BASED 3-STAR RATING (Works identically in 1x CASH, 2x MARGIN, and 5x DEGEN Leverage!)
    const totalLevelCoins = Math.max(1, this.market.levelTotalCoins || 40);
    const coinRatio = Math.min(1, this.dividendsCollected / totalLevelCoins);
    const coinPct = Math.round(coinRatio * 100);
    // Balanced 3-Star thresholds: 65% main-route coins for 3★, 38% for 2★ (fair even without Magnet!)
    const earnedStars = coinRatio >= 0.65 ? 3 : coinRatio >= 0.38 ? 2 : 1;
    this.lastEarnedStars = earnedStars;

    if (canSave) {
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
        if (this.leverage === 2) this._unlockAchievement('margin_win');
        if (this.leverage === 5) this._unlockAchievement('degen_win');
        if (lvl.isBoss && lvl.chapterId) this._unlockAchievement(`ch${lvl.chapterId}_boss`);
        const totalStars = this._getTotalStars();
        if (totalStars >= 30) this._unlockAchievement('stars_30');
        if (totalStars >= 75) this._unlockAchievement('stars_75');
      }
    }

    if (this.elVictoryStars) {
      this.elVictoryStars.textContent = !canSave
        ? '🛡️ 🛡️ 🛡️'
        : '★ '.repeat(earnedStars).trim() + (earnedStars < 3 ? ' ' + '☆ '.repeat(3 - earnedStars).trim() : '');
    }

    this._renderLeaderboard();
    this._vibrate([30, 40, 60]);

    this.elVictoryEra.textContent = !canSave
      ? `${lvl.year} · ${lvl.name.toUpperCase()} — ${this.t('assist_no_save')}`
      : `${lvl.year} · ${lvl.name.toUpperCase()} — ${coinPct}% (+${this._formatMoney(this.score + vaultBonus)} VAULT)`;
    this.elVictoryScore.textContent = this._formatMoney(this.score);
    this.elVictoryCoins.textContent = `${this.dividendsCollected} (${coinPct}%)`;
    this.elVictorySmashed.textContent = String(this.wallsSmashed);
    if (statusValEl) {
      statusValEl.textContent = !canSave ? '🛡️ ASSIST' : `★ ${earnedStars}/3`;
      statusValEl.style.color = !canSave ? 'var(--cyan)' : 'var(--bull)';
    }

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
    this._syncTouchControls();
  }

  _gameOver(reason) {
    this.state = 'gameover';
    this.sound.stopMusic();
    this.sound.gameOver();
    this._triggerShake(14, 0.35);
    this.particles.burst(this.broker.x, this.broker.y - 25, '#ff3d5a', 26, 280, 5);

    const finalScore = Math.max(0, Math.floor(this.score));
    const canSave = this._canSaveProgression();
    if (canSave) this._creditVault(finalScore);

    let isNewRecord = false;
    if (canSave && !this.activeLevel) {
      this._recordEndlessScore(finalScore, this.distance, this.broker.investor.id);
      this._renderLeaderboard();
      if (finalScore > this.bestScore) {
        isNewRecord = true;
        this.bestScore = finalScore;
        localStorage.setItem(STORAGE_BEST_KEY, String(this.bestScore));
        this._syncBestDisplays();
      }
    } else if (canSave && this.activeLevel && this.activeLevel.isDaily) {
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
    // Display an authentic famous investor motivational quote on every liquidation!
    const q = getRandomInvestorQuote(this.lang);
    const qTextEl = document.getElementById('gameover-quote-text');
    const qAuthEl = document.getElementById('gameover-quote-author');
    if (qTextEl) qTextEl.textContent = `“${q.text}”`;
    if (qAuthEl) qAuthEl.textContent = `— ${q.author}`;
    haptics.error();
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
    this._syncTouchControls();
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
      if (this.ghostModeActive && !this.activeLevel.isDaily && this.elHudTimer) {
        const pb = this.savedGhosts[this.activeLevel.id];
        this.elHudTimer.textContent = pb
          ? `⏱️ ${this._formatTime(this.runTimer)} · ${this.t('ghost_pb')} ${this._formatTime(pb.time)}`
          : `⏱️ ${this._formatTime(this.runTimer)}`;
        if (this.elHudGhostDelta) {
          const rival = this._getGhostRivalState();
          const diffPx = this.market.scrollOffset - rival.s;
          const ahead = diffPx >= 0;
          this.elHudGhostDelta.textContent = ahead
            ? this.t('ghost_ahead', { m: Math.round(diffPx / 28) })
            : this.t('ghost_behind', { m: Math.round(diffPx / 28) });
          this.elHudGhostDelta.className = `ghost-delta ${ahead ? 'ahead' : 'behind'}`;
        }
      }
    } else {
      const distStr = `${Math.floor(this.distance)}m`;
      if (cache.dist !== distStr) {
        cache.dist = distStr;
        this.elDistance.textContent = distStr;
      }
    }

    const dashReadyPct = this.broker.dashTimer > 0
      ? Math.round((this.broker.dashTimer / 0.26) * 100)
      : !this.broker.grounded && this.broker.airDashUsed
      ? 25
      : 100;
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

  _getGhostRivalState() {
    // If player already beat the Par Time, race their faster Personal Best Ghost; else race the smooth floating AI Ghost!
    const usePB = this.activeGhost && this.activeGhost.samples && this.activeGhost.samples.length > 1 && this.activeGhost.time < this.ghostParTime;
    if (usePB) {
      const gs = this._sampleGhostAt(this.runTimer);
      return {
        s: gs.s,
        y: gs.y - 34 + Math.sin(this.time * 3.2) * 8,
        sl: false,
        dashing: false,
        label: `👻 ${this.t('ghost_pb')} ${this._formatTime(this.activeGhost.time)}`,
      };
    }

    // Silky steady aerial glide across the level (zero jerky surges, floating smoothly in mid-air!)
    const tFrac = Math.min(1.02, this.runTimer / Math.max(1, this.ghostParTime));
    const s = Math.max(0, tFrac * this.market.totalLevelPixels);
    const smoothBob = Math.sin(this.time * 3.1) * 14;
    return {
      s,
      y: this.ghostVisualY + smoothBob,
      sl: false,
      dashing: false,
      label: `👻 GHOST ${this._formatTime(this.ghostParTime)}`,
    };
  }

  _drawGhost(ctx) {
    if (!this.ghostModeActive || this.state !== 'playing') return;
    const rival = this._getGhostRivalState();
    const gx = this.broker.baseX + (rival.s - this.market.scrollOffset);
    if (gx < -80 || gx > this.width + 80) return;

    ctx.save();
    ctx.translate(gx, rival.y);
    // Floating translucent Ghost rival (alpha 0.48, floating=true -> glides smoothly in air without running!)
    drawGhostCharacter(ctx, {
      sliding: false,
      time: this.time,
      dashing: false,
      scale: 1.04,
      silhouette: false,
      alpha: 0.48,
      floating: true,
    });
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#00e676';
    ctx.font = '900 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(rival.label, 0, -78);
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
    this.market.drawBackground(ctx, this.width, this.height, phase, this.time, this.activeLevel);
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

    // Dynamic Peripheral Anime Speed-Lines during Fever, High Combo (>=3x) or Air Dash!
    if (this.state === 'playing' && (this.feverTimer > 0 || this.combo >= 3 || this.broker.isDashing())) {
      ctx.save();
      const lineColor = this.feverTimer > 0 ? 'rgba(255, 213, 79, 0.34)' : 'rgba(0, 212, 255, 0.24)';
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 12; i++) {
        const isTop = i < 6;
        const idx = i % 6;
        const speedOffset = ((this.time * 1350 + idx * 197) % (this.width + 260)) - 130;
        const lx = this.width - speedOffset;
        const ly = isTop ? 16 + idx * 14 : this.height - 16 - idx * 14;
        const len = 55 + (idx % 3) * 35;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx - len, ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Ghost Mode Crash-Style 3 · 2 · 1 · GO! Launch Countdown Overlay
    if (this.state === 'playing' && (this.ghostCountdownTimer > 0 || this.ghostGoFlash > 0)) {
      const label = this.ghostCountdownTimer > 0 ? String(Math.min(3, Math.max(1, Math.ceil(this.ghostCountdownTimer / 0.7)))) : 'GO!';
      const pulse = this.ghostCountdownTimer > 0
        ? 1 + (this.ghostCountdownTimer % 0.7) * 0.45
        : 1 + (0.65 - this.ghostGoFlash) * 0.6;
      ctx.save();
      ctx.translate(this.width * 0.5, this.height * 0.42);
      ctx.scale(pulse, pulse);
      ctx.font = '900 84px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#070c17';
      ctx.fillStyle = label === 'GO!' ? '#00e676' : '#ffd54f';
      ctx.strokeText(label, 0, 0);
      ctx.fillText(label, 0, 0);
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
    c.width = 720;
    c.height = 400;
    const ctx = c.getContext('2d');

    // Deep Wall Street Terminal Brokerage Statement Card
    const g = ctx.createLinearGradient(0, 0, 720, 400);
    g.addColorStop(0, '#070d1a');
    g.addColorStop(1, '#12223d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 720, 400);

    // Subtle chart grid
    ctx.strokeStyle = 'rgba(0, 230, 118, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 40; x < 720; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 400); ctx.stroke();
    }
    for (let y = 40; y < 400; y += 48) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke();
    }

    ctx.strokeStyle = this.ghostModeActive ? '#00d4ff' : '#00e676';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 692, 372);

    ctx.fillStyle = '#00e676';
    ctx.font = '900 24px monospace';
    ctx.fillText('BULL RUN: WALL STREET ADVENTURE', 34, 58);

    const levBadge = this.ghostModeActive ? '👻 GHOST TIME TRIAL' : `${this.leverage}x LEVERAGE`;
    const modeLabel = this.activeLevel
      ? `${this.activeLevel.year} · ${this.activeLevel.name.toUpperCase()}  |  ${levBadge}`
      : `ENDLESS MARKET SPRINT  |  ${levBadge}`;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 14px monospace';
    ctx.fillText(modeLabel, 34, 86);

    // Primary Big Metric (Time in Ghost Mode, Portfolio in Campaign/Endless)
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px monospace';
    ctx.fillText(this.ghostModeActive ? `⏱️ ${this._formatTime(this.runTimer)}` : this._formatMoney(this.score), 34, 162);

    // Earned Stars & Medallions Row
    const starStr = this.ghostModeActive
      ? (this.runTimer <= this.ghostParTime ? '👻 GHOST BEATEN!' : `TARGET: ${this._formatTime(this.ghostParTime)}`)
      : this.lastEarnedStars > 0
      ? '★'.repeat(this.lastEarnedStars) + '☆'.repeat(3 - this.lastEarnedStars)
      : '♾️ ENDLESS';
    const medStr = this.runStocks.size > 0 ? `  ·  🏅 ${[...this.runStocks].join(', ')}` : '';
    ctx.fillStyle = '#ffd54f';
    ctx.font = '900 20px monospace';
    ctx.fillText(`${starStr}${medStr}`, 34, 204);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 16px monospace';
    ctx.fillText(
      `INVESTOR: ${this.broker.investor.name.toUpperCase()} (${this.broker.investor.title})`,
      34,
      244
    );
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 14px monospace';
    ctx.fillText(
      `DISTANCE: ${Math.floor(this.distance)}m  ·  DIVIDENDS: ${this.dividendsCollected}  ·  SMASHED: ${this.wallsSmashed}`,
      34,
      276
    );
    ctx.fillStyle = '#00d4ff';
    ctx.font = '700 13px monospace';
    ctx.fillText('TOTAL STARS: ★ ' + this._getTotalStars() + '/90   ·   MEDALLIONS: 🏅 ' + this._getCollectedSymbolSet().size + '/45', 34, 348);

    // Draw investor face badge on right
    const badge = document.createElement('canvas');
    badge.width = 128;
    badge.height = 128;
    renderInvestorFaceIcon(badge, this.broker.investor, true);
    ctx.drawImage(badge, 550, 96);

    const url = c.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `bull-run-wall-street-pnl-${Math.floor(this.score)}.png`;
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
