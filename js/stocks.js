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
