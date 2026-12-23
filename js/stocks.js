// 30 Iconic Historical Stock Medallions — Custom Brand-Inspired Colors, Emblems & Trivia

export const STOCK_CATALOG = {
  // 1929 Wall Street Crash
  GE:   { sym: 'GE',   name: 'General Electric', eraId: 1, year: '1929', bg: '#1d4ed8', ring: '#93c5fd', fg: '#ffffff', icon: 'wave',     fact: 'Original Dow Jones industrial titan that survived 1929.' },
  USX:  { sym: 'USX',  name: 'U.S. Steel',       eraId: 1, year: '1929', bg: '#334155', ring: '#cbd5e1', fg: '#f8fafc', icon: 'beam',     fact: 'First billion-dollar corporation in American history.' },
  RCA:  { sym: 'RCA',  name: 'Radio Corp.',      eraId: 1, year: '1929', bg: '#b91c1c', ring: '#fde047', fg: '#ffffff', icon: 'bolt',     fact: 'The high-flying "Nvidia" of the Roaring Twenties.' },

  // 1954 Post-War Boom
  IBM:  { sym: 'IBM',  name: 'IBM',              eraId: 2, year: '1954', bg: '#1e40af', ring: '#60a5fa', fg: '#ffffff', icon: 'stripes',  fact: 'Mainframe giant that powered the post-war boom.' },
  GM:   { sym: 'GM',   name: 'General Motors',   eraId: 2, year: '1954', bg: '#0369a1', ring: '#bae6fd', fg: '#ffffff', icon: 'underline', fact: 'Icon of 1950s American industrial dominance.' },
  KO:   { sym: 'KO',   name: 'Coca-Cola',        eraId: 2, year: '1954', bg: '#dc2626', ring: '#fecaca', fg: '#ffffff', icon: 'ribbon',   fact: 'Timeless dividend compounder & Warren\'s favorite.' },

  // 1973 Oil Shock
  XOM:  { sym: 'XOM',  name: 'ExxonMobil',       eraId: 3, year: '1973', bg: '#dc2626', ring: '#f8fafc', fg: '#ffffff', icon: 'doublex',  fact: 'Energy giant that surged during the 1970s oil shock.' },
  CVX:  { sym: 'CVX',  name: 'Chevron',          eraId: 3, year: '1973', bg: '#1e3a8a', ring: '#ef4444', fg: '#ffffff', icon: 'chevron',  fact: 'Iconic blue & red chevron energy stalwart.' },
  GOLD: { sym: 'GOLD', name: 'Gold Bullion',     eraId: 3, year: '1973', bg: '#b45309', ring: '#fde047', fg: '#fef08a', icon: 'ingot',    fact: 'Safe-haven rocket during 1970s stagflation.' },

  // 1987 Black Monday
  AAPL: { sym: 'AAPL', name: 'Apple',            eraId: 4, year: '1987', bg: '#18181b', ring: '#4ade80', fg: '#ffffff', icon: 'apple',    fact: 'Survived Black Monday to become a $3T powerhouse.' },
  WMT:  { sym: 'WMT',  name: 'Walmart',          eraId: 4, year: '1987', bg: '#1d4ed8', ring: '#facc15', fg: '#ffffff', icon: 'spark',    fact: 'Retail supply-chain juggernaut of the late 80s.' },
  DIS:  { sym: 'DIS',  name: 'Disney',           eraId: 4, year: '1987', bg: '#1e3a8a', ring: '#ffd54f', fg: '#ffffff', icon: 'arc',      fact: 'Entertainment magic bouncing back into the 90s.' },

  // 1995 The 90s Bull Run
  MSFT: { sym: 'MSFT', name: 'Microsoft',        eraId: 5, year: '1995', bg: '#0f172a', ring: '#38bdf8', fg: '#ffffff', icon: 'fourbox',  fact: 'Windows 95 sparked one of history\'s greatest rallies.' },
  INTC: { sym: 'INTC', name: 'Intel',            eraId: 5, year: '1995', bg: '#0284c7', ring: '#7dd3fc', fg: '#ffffff', icon: 'orbit',    fact: '"Intel Inside" fueled the PC revolution.' },
  CSCO: { sym: 'CSCO', name: 'Cisco',            eraId: 5, year: '1995', bg: '#0369a1', ring: '#38bdf8', fg: '#ffffff', icon: 'bridge',   fact: 'Built the routers of the early Internet.' },

  // 2000 Dot-Com Bubble
  AMZN: { sym: 'AMZN', name: 'Amazon',           eraId: 6, year: '2000', bg: '#111827', ring: '#f59e0b', fg: '#ffffff', icon: 'smile',    fact: 'Fell 90% in the crash, then reinvented commerce.' },
  YHOO: { sym: 'YHOO', name: 'Yahoo!',           eraId: 6, year: '2000', bg: '#6d28d9', ring: '#c4b5fd', fg: '#ffffff', icon: 'bang',     fact: 'The front page of the 2000 Dot-Com era.' },
  EBAY: { sym: 'EBAY', name: 'eBay',             eraId: 6, year: '2000', bg: '#1e293b', ring: '#facc15', fg: '#ffffff', icon: 'quadbar',  fact: 'Online auction pioneer that survived the burst.' },

  // 2008 Global Financial Crisis
  JPM:  { sym: 'JPM',  name: 'JPMorgan Chase',   eraId: 7, year: '2008', bg: '#1e3a8a', ring: '#60a5fa', fg: '#ffffff', icon: 'octagon',  fact: 'Fortress balance sheet that weathered 2008.' },
  GS:   { sym: 'GS',   name: 'Goldman Sachs',    eraId: 7, year: '2008', bg: '#3b82f6', ring: '#dbeafe', fg: '#ffffff', icon: 'pillars',  fact: 'Wall Street investment banking icon.' },
  NFLX: { sym: 'NFLX', name: 'Netflix',          eraId: 7, year: '2008', bg: '#09090b', ring: '#ef4444', fg: '#ef4444', icon: 'nribbon',  fact: 'Quietly launched streaming right as 2008 hit.' },

  // 2020 COVID V-Recovery
  ZM:   { sym: 'ZM',   name: 'Zoom',             eraId: 8, year: '2020', bg: '#2563eb', ring: '#93c5fd', fg: '#ffffff', icon: 'cam',      fact: 'Turned the entire world into video calls overnight.' },
  TSLA: { sym: 'TSLA', name: 'Tesla',            eraId: 8, year: '2020', bg: '#b91c1c', ring: '#f8fafc', fg: '#ffffff', icon: 'tshield',  fact: 'Surged +743% in 2020 to join the S&P 500.' },
  MRNA: { sym: 'MRNA', name: 'Moderna',          eraId: 8, year: '2020', bg: '#1d4ed8', ring: '#fb7185', fg: '#ffffff', icon: 'helix',    fact: 'mRNA breakthrough that rallied through lockdown.' },

  // 2021 Meme Stock Squeeze
  GME:  { sym: 'GME',  name: 'GameStop',         eraId: 9, year: '2021', bg: '#111827', ring: '#ef4444', fg: '#ffffff', icon: 'power',    fact: 'The retail short squeeze heard around the world!' },
  AMC:  { sym: 'AMC',  name: 'AMC Theatres',     eraId: 9, year: '2021', bg: '#dc2626', ring: '#fde047', fg: '#ffffff', icon: 'star',     fact: 'Meme-era cinema rally backed by retail apes.' },
  DOGE: { sym: 'DOGE', name: 'Dogecoin',         eraId: 9, year: '2021', bg: '#ca8a04', ring: '#fef08a', fg: '#ffffff', icon: 'doge',     fact: 'Much wow. Very moon. Peak 2021 mania.' },

  // 2025 The AI Super-Cycle
  NVDA: { sym: 'NVDA', name: 'NVIDIA',           eraId: 10, year: '2025', bg: '#111827', ring: '#76b900', fg: '#a3e635', icon: 'eye',      fact: 'GPU king powering the global AI super-cycle.' },
  TSM:  { sym: 'TSM',  name: 'TSMC',             eraId: 10, year: '2025', bg: '#991b1b', ring: '#e2e8f0', fg: '#ffffff', icon: 'wafer',    fact: 'Silicon foundry fabricating the world\'s AI chips.' },
  PLTR: { sym: 'PLTR', name: 'Palantir',         eraId: 10, year: '2025', bg: '#0f172a', ring: '#e2e8f0', fg: '#ffffff', icon: 'orb',      fact: 'AI data platform breakout star of 2024–2025.' },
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
    ctx.globalAlpha = 0.32;
    ctx.filter = 'grayscale(100%)';
  }

  // Soft outer aura ring (fast cel halo, zero shadowBlur!)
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

  // Brand-inspired Stylized Mini Emblem in upper half of medallion!
  ctx.save();
  ctx.translate(0, -radius * 0.2);
  _drawBrandEmblem(ctx, meta, radius * 0.34);
  ctx.restore();

  // Crisp Ticker Pill at lower half of medallion
  ctx.fillStyle = 'rgba(7, 12, 23, 0.78)';
  ctx.beginPath();
  ctx.roundRect(-radius * 0.62, radius * 0.14, radius * 1.24, radius * 0.44, 4);
  ctx.fill();

  ctx.fillStyle = meta.fg;
  ctx.font = `900 ${Math.round(radius * 0.36)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(meta.sym, 0, radius * 0.36);

  // Subtle top glossy highlight arc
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
      // Iconic apple silhouette + green leaf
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
      // Microsoft 4 colored panes!
      const b = s * 0.56;
      const g = s * 0.14;
      ctx.fillStyle = '#f25022'; ctx.fillRect(-b - g * 0.5, -b - g * 0.5, b, b);
      ctx.fillStyle = '#7fba00'; ctx.fillRect(g * 0.5, -b - g * 0.5, b, b);
      ctx.fillStyle = '#00a4ef'; ctx.fillRect(-b - g * 0.5, g * 0.5, b, b);
      ctx.fillStyle = '#ffb900'; ctx.fillRect(g * 0.5, g * 0.5, b, b);
      break;
    }
    case 'smile': {
      // Amazon orange smile arrow!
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
      // NVIDIA neon-green spiral eye!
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
      // Tesla stylized silver T!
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
      // IBM iconic horizontal stripes
      ctx.fillStyle = '#93c5fd';
      for (let i = -2; i <= 2; i++) {
        ctx.fillRect(-s * 0.85, i * s * 0.28 - s * 0.08, s * 1.7, s * 0.14);
      }
      break;
    }
    case 'ribbon': {
      // Coca-Cola classic flowing white wave
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(2, s * 0.28);
      ctx.beginPath();
      ctx.moveTo(-s, s * 0.2);
      ctx.bezierCurveTo(-s * 0.3, -s * 0.6, s * 0.3, s * 0.6, s, -s * 0.2);
      ctx.stroke();
      break;
    }
    case 'chevron': {
      // Chevron blue & red stacked Vs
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
      // Walmart 6-ray yellow spark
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
      // GameStop red power button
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
      // Netflix red N ribbon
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
      // Zoom video camera icon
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
      // Palantir circle over arc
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
      // TSMC silicon wafer grid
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
      // Cisco Golden Gate bars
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
      // Clean geometric badge emblem for remaining heritage stocks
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
