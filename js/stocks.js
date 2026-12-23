// 45 Iconic Historical Stock Medallions (9 per Chapter) — Brand-Inspired Colors, Emblems & Trivia

export const STOCK_CATALOG = {
  // ===== CHAPTER 1: THE CLASSIC FLOOR (1929–1969) =====
  GE:   { sym: 'GE',   name: 'General Electric', chapterId: 1, year: '1929', bg: '#1d4ed8', ring: '#93c5fd', fg: '#ffffff', icon: 'wave',     fact: 'Original Dow Jones industrial titan that survived 1929.' },
  USX:  { sym: 'USX',  name: 'U.S. Steel',       chapterId: 1, year: '1929', bg: '#334155', ring: '#cbd5e1', fg: '#f8fafc', icon: 'beam',     fact: 'First billion-dollar corporation in American history.' },
  RCA:  { sym: 'RCA',  name: 'Radio Corp.',      chapterId: 1, year: '1929', bg: '#b91c1c', ring: '#fde047', fg: '#ffffff', icon: 'bolt',     fact: 'The high-flying "Nvidia" of the Roaring Twenties.' },
  KO:   { sym: 'KO',   name: 'Coca-Cola',        chapterId: 1, year: '1933', bg: '#dc2626', ring: '#fecaca', fg: '#ffffff', icon: 'ribbon',   fact: 'Timeless dividend compounder & Warren\'s favorite.' },
  F:    { sym: 'F',    name: 'Ford Motor',       chapterId: 1, year: '1933', bg: '#1e3a8a', ring: '#93c5fd', fg: '#ffffff', icon: 'oval',     fact: 'Assembly-line pioneer that put America on wheels.' },
  GM:   { sym: 'GM',   name: 'General Motors',   chapterId: 1, year: '1945', bg: '#0369a1', ring: '#bae6fd', fg: '#ffffff', icon: 'underline', fact: 'Icon of mid-century American industrial dominance.' },
  BA:   { sym: 'BA',   name: 'Boeing',           chapterId: 1, year: '1945', bg: '#0c4a6e', ring: '#38bdf8', fg: '#ffffff', icon: 'wing',     fact: 'Aviation powerhouse of the jet-age boom.' },
  IBM:  { sym: 'IBM',  name: 'IBM',              chapterId: 1, year: '1954', bg: '#1e40af', ring: '#60a5fa', fg: '#ffffff', icon: 'stripes',  fact: 'Mainframe giant that powered the post-war boom.' },
  MCD:  { sym: 'MCD',  name: 'McDonald\'s',      chapterId: 1, year: '1962', bg: '#b91c1c', ring: '#facc15', fg: '#fde047', icon: 'arches',   fact: 'Golden Arches franchise star of the 1960s Nifty Fifty.' },

  // ===== CHAPTER 2: THE VOLATILITY ERA (1973–1994) =====
  XOM:  { sym: 'XOM',  name: 'ExxonMobil',       chapterId: 2, year: '1973', bg: '#dc2626', ring: '#f8fafc', fg: '#ffffff', icon: 'doublex',  fact: 'Energy giant that surged during the 1970s oil shock.' },
  CVX:  { sym: 'CVX',  name: 'Chevron',          chapterId: 2, year: '1973', bg: '#1e3a8a', ring: '#ef4444', fg: '#ffffff', icon: 'chevron',  fact: 'Iconic blue & red chevron energy stalwart.' },
  GOLD: { sym: 'GOLD', name: 'Gold Bullion',     chapterId: 2, year: '1973', bg: '#b45309', ring: '#fde047', fg: '#fef08a', icon: 'ingot',    fact: 'Safe-haven rocket during 1970s stagflation.' },
  BRK:  { sym: 'BRK',  name: 'Berkshire Hath.',  chapterId: 2, year: '1979', bg: '#1e293b', ring: '#ffd54f', fg: '#fef08a', icon: 'crown',    fact: 'Warren & Charlie\'s legendary compounding machine.' },
  AAPL: { sym: 'AAPL', name: 'Apple',            chapterId: 2, year: '1980', bg: '#18181b', ring: '#4ade80', fg: '#ffffff', icon: 'apple',    fact: '1980 IPO icon that grew into a $3T powerhouse.' },
  JNJ:  { sym: 'JNJ',  name: 'Johnson & John.',  chapterId: 2, year: '1980', bg: '#991b1b', ring: '#fca5a5', fg: '#ffffff', icon: 'cross',    fact: 'AAA-rated healthcare dividend aristocrat.' },
  PG:   { sym: 'PG',   name: 'Procter & Gamb.',  chapterId: 2, year: '1980', bg: '#1d4ed8', ring: '#bfdbfe', fg: '#ffffff', icon: 'crescent', fact: 'Defensive consumer staple spanning generations.' },
  WMT:  { sym: 'WMT',  name: 'Walmart',          chapterId: 2, year: '1982', bg: '#1d4ed8', ring: '#facc15', fg: '#ffffff', icon: 'spark',    fact: 'Retail supply-chain juggernaut of the 1980s.' },
  DIS:  { sym: 'DIS',  name: 'Disney',           chapterId: 2, year: '1982', bg: '#1e3a8a', ring: '#ffd54f', fg: '#ffffff', icon: 'arc',      fact: 'Entertainment magic bouncing back through the 80s.' },

  // ===== CHAPTER 3: DOT-COM & BUBBLES (1995–2008) =====
  MSFT: { sym: 'MSFT', name: 'Microsoft',        chapterId: 3, year: '1995', bg: '#0f172a', ring: '#38bdf8', fg: '#ffffff', icon: 'fourbox',  fact: 'Windows 95 sparked one of history\'s greatest rallies.' },
  INTC: { sym: 'INTC', name: 'Intel',            chapterId: 3, year: '1995', bg: '#0284c7', ring: '#7dd3fc', fg: '#ffffff', icon: 'orbit',    fact: '"Intel Inside" fueled the PC revolution.' },
  CSCO: { sym: 'CSCO', name: 'Cisco',            chapterId: 3, year: '1995', bg: '#0369a1', ring: '#38bdf8', fg: '#ffffff', icon: 'bridge',   fact: 'Built the routers of the early Internet.' },
  AMZN: { sym: 'AMZN', name: 'Amazon',           chapterId: 3, year: '2000', bg: '#111827', ring: '#f59e0b', fg: '#ffffff', icon: 'smile',    fact: 'Fell 90% in the crash, then reinvented commerce.' },
  YHOO: { sym: 'YHOO', name: 'Yahoo!',           chapterId: 3, year: '2000', bg: '#6d28d9', ring: '#c4b5fd', fg: '#ffffff', icon: 'bang',     fact: 'The front page of the 2000 Dot-Com era.' },
  EBAY: { sym: 'EBAY', name: 'eBay',             chapterId: 3, year: '2000', bg: '#1e293b', ring: '#facc15', fg: '#ffffff', icon: 'quadbar',  fact: 'Online auction pioneer that survived the burst.' },
  GOOG: { sym: 'GOOG', name: 'Google',           chapterId: 3, year: '2004', bg: '#0f172a', ring: '#4285f4', fg: '#ffffff', icon: 'gwheel',   fact: '2004 IPO that organized the world\'s information.' },
  JPM:  { sym: 'JPM',  name: 'JPMorgan Chase',   chapterId: 3, year: '2008', bg: '#1e3a8a', ring: '#60a5fa', fg: '#ffffff', icon: 'octagon',  fact: 'Fortress balance sheet that weathered 2008.' },
  GS:   { sym: 'GS',   name: 'Goldman Sachs',    chapterId: 3, year: '2008', bg: '#3b82f6', ring: '#dbeafe', fg: '#ffffff', icon: 'pillars',  fact: 'Wall Street investment banking icon.' },

  // ===== CHAPTER 4: QUANT & MEME MANIA (2010–2021) =====
  NFLX: { sym: 'NFLX', name: 'Netflix',          chapterId: 4, year: '2010', bg: '#09090b', ring: '#ef4444', fg: '#ef4444', icon: 'nribbon',  fact: 'Top S&P 500 performer of the 2010s streaming boom.' },
  META: { sym: 'META', name: 'Meta Platforms',   chapterId: 4, year: '2013', bg: '#1d4ed8', ring: '#60a5fa', fg: '#ffffff', icon: 'infinity', fact: 'Social-mobile advertising giant of the QE decade.' },
  TSLA: { sym: 'TSLA', name: 'Tesla',            chapterId: 4, year: '2020', bg: '#b91c1c', ring: '#f8fafc', fg: '#ffffff', icon: 'tshield',  fact: 'Surged +743% in 2020 to join the S&P 500.' },
  BTC:  { sym: 'BTC',  name: 'Bitcoin',          chapterId: 4, year: '2017', bg: '#b45309', ring: '#fbbf24', fg: '#fef08a', icon: 'btc',      fact: 'Digital gold that broke $20K in 2017 & $100K in 2024.' },
  ZM:   { sym: 'ZM',   name: 'Zoom',             chapterId: 4, year: '2020', bg: '#2563eb', ring: '#93c5fd', fg: '#ffffff', icon: 'cam',      fact: 'Turned the entire world into video calls overnight.' },
  MRNA: { sym: 'MRNA', name: 'Moderna',          chapterId: 4, year: '2020', bg: '#1d4ed8', ring: '#fb7185', fg: '#ffffff', icon: 'helix',    fact: 'mRNA breakthrough that rallied through lockdown.' },
  GME:  { sym: 'GME',  name: 'GameStop',         chapterId: 4, year: '2021', bg: '#111827', ring: '#ef4444', fg: '#ffffff', icon: 'power',    fact: 'The retail short squeeze heard around the world!' },
  AMC:  { sym: 'AMC',  name: 'AMC Theatres',     chapterId: 4, year: '2021', bg: '#dc2626', ring: '#fde047', fg: '#ffffff', icon: 'star',     fact: 'Meme-era cinema rally backed by retail apes.' },
  DOGE: { sym: 'DOGE', name: 'Dogecoin',         chapterId: 4, year: '2021', bg: '#ca8a04', ring: '#fef08a', fg: '#ffffff', icon: 'doge',     fact: 'Much wow. Very moon. Peak 2021 mania.' },

  // ===== CHAPTER 5: THE AI SUPER-CYCLE (2022–2026) =====
  NVDA: { sym: 'NVDA', name: 'NVIDIA',           chapterId: 5, year: '2023', bg: '#111827', ring: '#76b900', fg: '#a3e635', icon: 'eye',      fact: 'GPU king powering the global AI super-cycle.' },
  AMD:  { sym: 'AMD',  name: 'AMD',              chapterId: 5, year: '2023', bg: '#0f172a', ring: '#ef4444', fg: '#ffffff', icon: 'amd',      fact: 'Relentless silicon challenger in AI & datacenter CPUs.' },
  ORCL: { sym: 'ORCL', name: 'Oracle',           chapterId: 5, year: '2023', bg: '#991b1b', ring: '#f87171', fg: '#ffffff', icon: 'pill',     fact: 'Cloud database veteran reborn as an AI cluster giant.' },
  TSM:  { sym: 'TSM',  name: 'TSMC',             chapterId: 5, year: '2024', bg: '#991b1b', ring: '#e2e8f0', fg: '#ffffff', icon: 'wafer',    fact: 'Silicon foundry fabricating the world\'s AI chips.' },
  AVGO: { sym: 'AVGO', name: 'Broadcom',         chapterId: 5, year: '2024', bg: '#7f1d1d', ring: '#fca5a5', fg: '#ffffff', icon: 'pulse',    fact: 'Custom AI accelerator & networking titan ($1T+).' },
  ETH:  { sym: 'ETH',  name: 'Ethereum',         chapterId: 5, year: '2024', bg: '#312e81', ring: '#a5b4fc', fg: '#ffffff', icon: 'eth',      fact: 'Smart-contract backbone approved for spot ETFs.' },
  COIN: { sym: 'COIN', name: 'Coinbase',         chapterId: 5, year: '2024', bg: '#1d4ed8', ring: '#93c5fd', fg: '#ffffff', icon: 'cring',    fact: 'Publicly traded gateway to the digital asset economy.' },
  V:    { sym: 'V',    name: 'Visa',             chapterId: 5, year: '2022', bg: '#1e3a8a', ring: '#facc15', fg: '#ffffff', icon: 'vcheck',   fact: 'Global payments rail compounding in bull & bear markets.' },
  PLTR: { sym: 'PLTR', name: 'Palantir',         chapterId: 5, year: '2025', bg: '#0f172a', ring: '#e2e8f0', fg: '#ffffff', icon: 'orb',      fact: 'AI data platform breakout star of 2024–2026.' },
};

export const STOCK_EXTRA = {
  GE:   { sector: 'Industrials', move: '-48% (1929)', story: 'Founded by Thomas Edison, General Electric remained in the Dow Jones Industrial Average for over a century, embodying American electrification.' },
  USX:  { sector: 'Materials', move: '-39% (1929)', story: 'Formed by J.P. Morgan and Andrew Carnegie in 1901, U.S. Steel became history\'s first $1B corporation and built the Manhattan skyline.' },
  RCA:  { sector: 'Media / Radio', move: '-89% (1929–32)', story: 'The ultimate Roaring Twenties growth stock—soaring 500% on radio mania before crashing nearly 90% in the Great Depression.' },
  KO:   { sector: 'Consumer Staples', move: '+32% (1933)', story: 'IPO\'d in 1919 at $40; a single share with reinvested dividends grew into millions, becoming Warren Buffett\'s flagship long-term holding.' },
  F:    { sector: 'Automotive', move: 'New Deal Rebound', story: 'Henry Ford\'s moving assembly line revolutionized manufacturing and helped launch the modern American consumer economy.' },
  GM:   { sector: 'Automotive', move: '+65% (1954)', story: 'In the 1950s post-war boom, General Motors became the first U.S. company to earn $1 billion in net income in a single year.' },
  BA:   { sector: 'Aerospace', move: '+49% (1945)', story: 'Transitioned from wartime aviation to commercial jet dominance with the 707 and 747, shrinking the globe.' },
  IBM:  { sector: 'Mainframe Tech', move: '+46% (1954)', story: '"Big Blue" dominated corporate computing for decades—the undisputed crown jewel of the Nifty Fifty era.' },
  MCD:  { sector: 'Consumer / Food', move: '+55% (1969)', story: 'Ray Kroc turned a burger stand into a global real-estate and franchising empire, roaring through the 1960s.' },
  XOM:  { sector: 'Energy', move: 'Oil +300% (1973)', story: 'As the 1973 OPEC oil embargo shook global markets, integrated oil majors became vital inflation hedges.' },
  CVX:  { sector: 'Energy', move: '1970s Oil Boom', story: 'Born from Standard Oil of California, Chevron thrived through the energy shocks and paid steady dividends.' },
  GOLD: { sector: 'Precious Metal', move: '+126% (1979)', story: 'After the U.S. left the gold standard in 1971, gold surged from $35/oz to $850/oz amid 1970s stagflation.' },
  BRK:  { sector: 'Conglomerate', move: '+82% (1979)', story: 'Warren Buffett & Charlie Munger transformed a struggling textile mill into the greatest compounding vehicle in history.' },
  AAPL: { sector: 'Consumer Tech', move: 'IPO $22 (1980)', story: 'Went public in December 1980 creating 300 millionaires overnight—and survived near-bankruptcy to top $3 trillion.' },
  JNJ:  { sector: 'Healthcare', move: '+28% (1980)', story: 'One of only two AAA-rated U.S. corporations, known for resilient medical devices, pharma, and 60+ years of dividend hikes.' },
  PG:   { sector: 'Consumer Staples', move: '+19% (1980)', story: 'Household brands gave Procter & Gamble pricing power during double-digit Volcker-era inflation.' },
  WMT:  { sector: 'Retail', move: '+134% (1982)', story: 'Sam Walton\'s logistics and barcode revolution made Walmart one of the greatest compounding stocks of the 1980s.' },
  DIS:  { sector: 'Entertainment', move: '-29% (1987)', story: 'Hit hard on Black Monday, Disney bounced back with its 1990s animation renaissance and global theme parks.' },
  MSFT: { sector: 'Software', move: '+44% (1995)', story: 'Windows 95 and Office put a Microsoft PC on every desk, fueling the historic 1990s tech bull market.' },
  INTC: { sector: 'Semiconductors', move: '+77% (1995)', story: 'Moore\'s Law and the "Intel Inside" campaign made Pentium processors the engine of the PC revolution.' },
  CSCO: { sector: 'Networking', move: '+112% (1995)', story: 'Briefly the world\'s most valuable company at the March 2000 peak, building the core routers of the early Internet.' },
  AMZN: { sector: 'E-Commerce / Cloud', move: '-90% (2000–02)', story: 'Survived a brutal 90% Dot-Com crash by focusing on customer obsession, Prime, and inventing AWS cloud computing.' },
  YHOO: { sector: 'Internet Portal', move: '-95% (2000–02)', story: 'The iconic front door of the 1990s Web—valued at $125B at peak Dot-Com euphoria before the bubble burst.' },
  EBAY: { sector: 'E-Commerce', move: '-68% (2000)', story: 'One of the first profitable Dot-Com marketplaces, turning online peer-to-peer auctions into a global phenomenon.' },
  GOOG: { sector: 'Internet / AI', move: '+126% (2004)', story: 'Its August 2004 Dutch-auction IPO at $85 launched one of the most dominant advertising and AI empires ever built.' },
  JPM:  { sector: 'Banking', move: '-32% (2008)', story: 'While rivals collapsed in 2008, JPMorgan\'s fortress balance sheet allowed it to acquire Bear Stearns and Washington Mutual.' },
  GS:   { sector: 'Investment Bank', move: '-61% (2008)', story: 'Icon of Wall Street dealmaking that secured a historic $5B preferred investment from Warren Buffett at the height of 2008.' },
  NFLX: { sector: 'Streaming', move: '+298% (2013)', story: 'Pivoted from mailed DVDs to global streaming—becoming the #1 performing S&P 500 stock of the entire 2010s decade.' },
  META: { sector: 'Social / AI', move: '+105% (2013)', story: 'Overcame a rocky 2012 IPO by mastering mobile ads, acquiring Instagram & WhatsApp, and scaling open-weight AI.' },
  TSLA: { sector: 'EV & Robotics', move: '+743% (2020)', story: 'From near-insolvency in "production hell" to a historic +743% rally in 2020 that electrified the auto industry.' },
  BTC:  { sector: 'Digital Asset', move: '$20K→$108K ATH', story: 'Born from the 2008 financial crisis whitepaper, Bitcoin grew from cypherpunk code into a trillion-dollar ETF asset class.' },
  ZM:   { sector: 'Cloud Video', move: '+396% (2020)', story: 'Became a global verb overnight during 2020 lockdowns, jumping from 10M to 300M daily meeting participants.' },
  MRNA: { sector: 'Biotech', move: '+434% (2020)', story: 'Validated mRNA vaccine technology in record time during the 2020 pandemic, catapulting into the S&P 500.' },
  GME:  { sector: 'Meme / Retail', move: '+1625% (Jan 2021)', story: 'Retail traders vs. 140% short interest sparked the most dramatic short squeeze in modern Wall Street history.' },
  AMC:  { sector: 'Cinema / Meme', move: '+1183% (2021)', story: 'Saved from pandemic bankruptcy by millions of passionate retail investors calling themselves "Apes".' },
  DOGE: { sector: 'Meme Crypto', move: '+12,000% (2021)', story: 'Started in 2013 as a Shiba Inu joke, surged into the top 10 global crypto assets during 2021 retail mania.' },
  NVDA: { sector: 'AI Chips', move: '+239% (\'23) +171% (\'24)', story: 'Jensen Huang\'s CUDA ecosystem turned gaming GPUs into the indispensable picks-and-shovels of the global AI revolution.' },
  AMD:  { sector: 'Semiconductors', move: '+128% (2023)', story: 'Under Lisa Su, staged one of tech\'s greatest comebacks from $2/share to a premier AI & datacenter chipmaker.' },
  ORCL: { sector: 'Enterprise Cloud', move: 'AI Cloud Surge', story: 'Reinvented its 1970s database empire into a massive hyperscale GPU cloud infrastructure provider.' },
  TSM:  { sector: 'Foundry', move: '+92% (2024)', story: 'Taiwan Semiconductor manufactures the overwhelming majority of the world\'s leading-edge AI and smartphone silicon.' },
  AVGO: { sector: 'AI Silicon', move: '+108% (2024)', story: 'Crossed $1 trillion valuation by designing custom AI XPUs and high-speed networking switches for tech giants.' },
  ETH:  { sector: 'Smart Contracts', move: 'Spot ETFs (2024)', story: 'Pioneered programmable smart contracts and DeFi, earning U.S. spot ETF approval on Wall Street in 2024.' },
  COIN: { sector: 'Crypto Exchange', move: 'Direct Listing \'21', story: 'The first major publicly traded U.S. crypto exchange and custodian for Wall Street\'s Bitcoin & Ethereum ETFs.' },
  V:    { sector: 'Payments', move: '+22% (2024)', story: 'Processes hundreds of billions of global transactions yearly with ~50% net margins—a classic toll-bridge compounder.' },
  PLTR: { sector: 'AI Software', move: '+340% (2024)', story: 'Joined the S&P 500 in 2024 as its AIP platform drove explosive enterprise and defense AI adoption.' },
};

export function getStockDetails(sym) {
  const base = STOCK_CATALOG[sym] || { sym, name: sym, chapterId: 1, year: '—', fact: '' };
  const extra = STOCK_EXTRA[sym] || { sector: 'Equities', move: 'Historic Era', story: base.fact };
  return { ...base, ...extra };
}

export const STOCK_LIST = Object.values(STOCK_CATALOG);

const INK = '#070c17';

/**
 * Draws a large, highly recognizable Cel-Shaded Branded Stock Medallion centered at (0, 0).
 */
export function drawStockMedallion(ctx, symbol, radius = 25, time = 0, locked = false) {
  const meta = STOCK_CATALOG[symbol] || {
    sym: symbol,
    bg: '#1e293b',
    ring: '#ffd54f',
    fg: '#ffffff',
    icon: 'star',
  };

  ctx.save();
  if (locked) {
    ctx.globalAlpha = 0.34;
    ctx.filter = 'grayscale(100%)';
  }

  if (!locked) {
    const pulse = 1 + Math.sin(time * 5) * 0.06;
    ctx.fillStyle = 'rgba(255, 213, 79, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 0, (radius + 6) * pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer Metallic Gold Medallion Rim
  ctx.fillStyle = '#ffd54f';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2, radius * 0.1);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Brand-Colored Inner Accent Ring
  ctx.fillStyle = meta.ring;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.86, 0, Math.PI * 2);
  ctx.fill();

  // Main Brand Core Disc
  ctx.fillStyle = meta.bg;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.74, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Stylized Brand Mini Emblem in upper half
  ctx.save();
  ctx.translate(0, -radius * 0.2);
  _drawBrandEmblem(ctx, meta, radius * 0.34);
  ctx.restore();

  // Crisp Ticker Pill at lower half
  ctx.fillStyle = 'rgba(7, 12, 23, 0.8)';
  ctx.beginPath();
  ctx.roundRect(-radius * 0.62, radius * 0.14, radius * 1.24, radius * 0.44, 4);
  ctx.fill();

  ctx.fillStyle = meta.fg;
  ctx.font = `900 ${Math.round(radius * 0.35)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(meta.sym, 0, radius * 0.36);

  // Top glossy highlight arc
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.88, Math.PI * 1.15, Math.PI * 1.65);
  ctx.stroke();

  ctx.restore();

  if (locked) {
    ctx.save();
    ctx.font = `${Math.round(radius * 0.6)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🔒', 0, 1);
    ctx.restore();
  }
}

function _drawBrandEmblem(ctx, meta, s) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  switch (meta.icon) {
    case 'apple': {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(-s * 0.25, s * 0.1, s * 0.65, 0, Math.PI * 2);
      ctx.arc(s * 0.25, s * 0.1, s * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = meta.bg;
      ctx.beginPath();
      ctx.arc(s * 0.85, -s * 0.05, s * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(s * 0.15, -s * 0.72, s * 0.36, s * 0.18, -0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'fourbox': {
      const b = s * 0.56;
      const g = s * 0.14;
      ctx.fillStyle = '#f25022'; ctx.fillRect(-b - g * 0.5, -b - g * 0.5, b, b);
      ctx.fillStyle = '#7fba00'; ctx.fillRect(g * 0.5, -b - g * 0.5, b, b);
      ctx.fillStyle = '#00a4ef'; ctx.fillRect(-b - g * 0.5, g * 0.5, b, b);
      ctx.fillStyle = '#ffb900'; ctx.fillRect(g * 0.5, g * 0.5, b, b);
      break;
    }
    case 'gwheel': {
      // Google 4-color segmented ring
      const cols = ['#4285f4', '#34a853', '#fbbc05', '#ea4335'];
      ctx.lineWidth = Math.max(2.2, s * 0.28);
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = cols[i];
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.65, i * Math.PI * 0.5, (i + 0.85) * Math.PI * 0.5);
        ctx.stroke();
      }
      break;
    }
    case 'arches': {
      // Golden Arches
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(2.2, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s * 0.8, s * 0.55);
      ctx.quadraticCurveTo(-s * 0.4, -s * 0.95, 0, s * 0.35);
      ctx.quadraticCurveTo(s * 0.4, -s * 0.95, s * 0.8, s * 0.55);
      ctx.stroke();
      break;
    }
    case 'btc': {
      ctx.fillStyle = '#fef08a';
      ctx.font = `900 ${Math.round(s * 1.45)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('₿', 0, 1);
      break;
    }
    case 'eth': {
      ctx.fillStyle = '#c7d2fe';
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(s * 0.55, 0);
      ctx.lineTo(0, s * 0.85);
      ctx.lineTo(-s * 0.55, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'infinity': {
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = Math.max(2.2, s * 0.25);
      ctx.beginPath();
      ctx.arc(-s * 0.42, 0, s * 0.4, 0, Math.PI * 2);
      ctx.arc(s * 0.42, 0, s * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'crown': {
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, s * 0.45);
      ctx.lineTo(-s * 0.75, -s * 0.25);
      ctx.lineTo(-s * 0.28, s * 0.08);
      ctx.lineTo(0, -s * 0.55);
      ctx.lineTo(s * 0.28, s * 0.08);
      ctx.lineTo(s * 0.75, -s * 0.25);
      ctx.lineTo(s * 0.75, s * 0.45);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'cross': {
      ctx.fillStyle = '#fca5a5';
      ctx.fillRect(-s * 0.22, -s * 0.7, s * 0.44, s * 1.4);
      ctx.fillRect(-s * 0.7, -s * 0.22, s * 1.4, s * 0.44);
      break;
    }
    case 'wing': {
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.moveTo(-s * 0.85, s * 0.35);
      ctx.lineTo(s * 0.85, -s * 0.45);
      ctx.lineTo(s * 0.2, s * 0.45);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'amd': {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = Math.max(2.2, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s * 0.65, -s * 0.55);
      ctx.lineTo(s * 0.55, -s * 0.55);
      ctx.lineTo(s * 0.55, s * 0.65);
      ctx.stroke();
      break;
    }
    case 'pulse': {
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = Math.max(2, s * 0.24);
      ctx.beginPath();
      ctx.moveTo(-s * 0.85, 0);
      ctx.lineTo(-s * 0.3, 0);
      ctx.lineTo(-s * 0.05, -s * 0.6);
      ctx.lineTo(s * 0.22, s * 0.55);
      ctx.lineTo(s * 0.45, 0);
      ctx.lineTo(s * 0.85, 0);
      ctx.stroke();
      break;
    }
    case 'pill': {
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = Math.max(2.2, s * 0.28);
      ctx.beginPath();
      ctx.roundRect(-s * 0.78, -s * 0.36, s * 1.56, s * 0.72, s * 0.36);
      ctx.stroke();
      break;
    }
    case 'cring': {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(2.4, s * 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.58, 0.6, Math.PI * 2 - 0.6);
      ctx.stroke();
      break;
    }
    case 'vcheck': {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(2.4, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s * 0.65, -s * 0.45);
      ctx.lineTo(0, s * 0.55);
      ctx.lineTo(s * 0.68, -s * 0.55);
      ctx.stroke();
      break;
    }
    case 'smile': {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = Math.max(2, s * 0.26);
      ctx.beginPath();
      ctx.moveTo(-s * 0.9, -s * 0.1);
      ctx.quadraticCurveTo(0, s * 0.65, s * 0.9, -s * 0.1);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(s * 0.95, -s * 0.12);
      ctx.lineTo(s * 0.55, -s * 0.35);
      ctx.lineTo(s * 0.72, s * 0.25);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'eye': {
      ctx.strokeStyle = '#76b900';
      ctx.lineWidth = Math.max(2, s * 0.26);
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.95, s * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#a3e635';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.34, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'tshield': {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-s * 0.9, -s * 0.45);
      ctx.quadraticCurveTo(0, -s * 0.72, s * 0.9, -s * 0.45);
      ctx.lineTo(s * 0.65, -s * 0.15);
      ctx.lineTo(s * 0.18, -s * 0.25);
      ctx.lineTo(0, s * 0.85);
      ctx.lineTo(-s * 0.18, -s * 0.25);
      ctx.lineTo(-s * 0.65, -s * 0.15);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'stripes': {
      ctx.fillStyle = '#93c5fd';
      for (let i = -2; i <= 2; i++) {
        ctx.fillRect(-s * 0.85, i * s * 0.28 - s * 0.08, s * 1.7, s * 0.14);
      }
      break;
    }
    case 'ribbon': {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(2, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s, s * 0.2);
      ctx.bezierCurveTo(-s * 0.3, -s * 0.6, s * 0.3, s * 0.6, s, -s * 0.2);
      ctx.stroke();
      break;
    }
    case 'chevron': {
      ctx.lineWidth = Math.max(2, s * 0.28);
      ctx.strokeStyle = '#60a5fa';
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, -s * 0.45);
      ctx.lineTo(0, -s * 0.05);
      ctx.lineTo(s * 0.75, -s * 0.45);
      ctx.stroke();
      ctx.strokeStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, s * 0.05);
      ctx.lineTo(0, s * 0.45);
      ctx.lineTo(s * 0.75, s * 0.05);
      ctx.stroke();
      break;
    }
    case 'spark': {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(2, s * 0.24);
      for (let a = 0; a < 6; a++) {
        const ang = (a * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * s * 0.3, Math.sin(ang) * s * 0.3);
        ctx.lineTo(Math.cos(ang) * s * 0.85, Math.sin(ang) * s * 0.85);
        ctx.stroke();
      }
      break;
    }
    case 'power': {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = Math.max(2, s * 0.24);
      ctx.beginPath();
      ctx.arc(0, s * 0.05, s * 0.65, -Math.PI * 0.25, Math.PI * 1.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.72);
      ctx.lineTo(0, 0);
      ctx.stroke();
      break;
    }
    case 'nribbon': {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = Math.max(2.2, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, s * 0.65);
      ctx.lineTo(-s * 0.55, -s * 0.65);
      ctx.lineTo(s * 0.55, s * 0.65);
      ctx.lineTo(s * 0.55, -s * 0.65);
      ctx.stroke();
      break;
    }
    case 'cam': {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-s * 0.75, -s * 0.42, s * 1.0, s * 0.84, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(s * 0.3, 0);
      ctx.lineTo(s * 0.85, -s * 0.38);
      ctx.lineTo(s * 0.85, s * 0.38);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'orb': {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = Math.max(2, s * 0.22);
      ctx.beginPath();
      ctx.arc(0, -s * 0.2, s * 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, s * 0.55);
      ctx.quadraticCurveTo(0, s * 0.25, s * 0.7, s * 0.55);
      ctx.stroke();
      break;
    }
    case 'wafer': {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.6, 0); ctx.lineTo(s * 0.6, 0);
      ctx.moveTo(0, -s * 0.6); ctx.lineTo(0, s * 0.6);
      ctx.stroke();
      break;
    }
    case 'doge': {
      ctx.fillStyle = '#fef08a';
      ctx.font = `900 ${Math.round(s * 1.4)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Ð', 0, 1);
      break;
    }
    case 'bolt': {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(s * 0.2, -s * 0.75);
      ctx.lineTo(-s * 0.5, s * 0.05);
      ctx.lineTo(0, s * 0.05);
      ctx.lineTo(-s * 0.25, s * 0.75);
      ctx.lineTo(s * 0.5, -s * 0.05);
      ctx.lineTo(0, -s * 0.05);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'bridge': {
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = Math.max(1.8, s * 0.2);
      const hs = [0.3, 0.7, 0.45, 0.7, 0.3];
      hs.forEach((h, i) => {
        const bx = (i - 2) * s * 0.36;
        ctx.beginPath();
        ctx.moveTo(bx, s * 0.45);
        ctx.lineTo(bx, s * 0.45 - h * s * 1.3);
        ctx.stroke();
      });
      break;
    }
    case 'ingot': {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-s * 0.85, s * 0.45);
      ctx.lineTo(-s * 0.55, -s * 0.4);
      ctx.lineTo(s * 0.55, -s * 0.4);
      ctx.lineTo(s * 0.85, s * 0.45);
      ctx.closePath();
      ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = meta.ring;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = meta.bg;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

export function renderStockMedallionCanvas(canvas, symbol, collected = true) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width * 0.5, canvas.height * 0.5);
  drawStockMedallion(ctx, symbol, Math.min(canvas.width, canvas.height) * 0.42, 0, !collected);
  ctx.restore();
}
