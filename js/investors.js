// 11 Playable Wall Street Investors — Studio-Illustrated Cel-Shaded Sprites & Dynamic Gameplay Animation

export const INVESTORS = [
  {
    id: 'intern',
    name: 'Intern',
    title: 'Coffee Runner',
    perkLabel: '+2% Hustle Earnings',
    accent: '#38bdf8',
    cost: 0,
    faceCrop: { x: 0.25, y: 0.01, w: 0.56, h: 0.44 },
  },
  {
    id: 'retail',
    name: 'Retail',
    title: 'Diamond Hands',
    perkLabel: '+4% Dividends & Close Calls',
    accent: '#22c55e',
    cost: 60000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.56, h: 0.44 },
  },
  {
    id: 'quant',
    name: 'Jim',
    title: 'Medallion Quant',
    perkLabel: '+5% Dash & +5% Fever',
    accent: '#06b6d4',
    cost: 220000,
    faceCrop: { x: 0.26, y: 0.01, w: 0.54, h: 0.44 },
  },
  {
    id: 'wood',
    name: 'Cathie',
    title: 'Disruptor',
    perkLabel: '+8% Dash & +8% Bull Rush',
    accent: '#b388ff',
    cost: 650000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.54, h: 0.44 },
  },
  {
    id: 'burry',
    name: 'Michael',
    title: 'Big Short',
    perkLabel: '+10% Smash & +8% Bear',
    accent: '#ff3d5a',
    cost: 1600000,
    faceCrop: { x: 0.24, y: 0.01, w: 0.54, h: 0.44 },
  },
  {
    id: 'mellody',
    name: 'Mellody',
    title: 'Boardroom Boss',
    perkLabel: '+6% Yield & +6% Gains',
    accent: '#f472b6',
    cost: 3200000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.54, h: 0.44 },
  },
  {
    id: 'charlie',
    name: 'Charlie',
    title: 'The Partner',
    perkLabel: '+8% Close Call & +7% Yield',
    accent: '#a78bfa',
    cost: 5800000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.56, h: 0.45 },
  },
  {
    id: 'nancy',
    name: 'Nancy',
    title: 'Capitol Alpha',
    perkLabel: '+8% Yield & +10% Fever',
    accent: '#34d399',
    cost: 10000000,
    faceCrop: { x: 0.20, y: 0.01, w: 0.54, h: 0.44 },
  },
  {
    id: 'dalio',
    name: 'Ray',
    title: 'All Weather',
    perkLabel: 'Stop-Loss Shield & +8% Gains',
    accent: '#00d4ff',
    cost: 25000000,
    faceCrop: { x: 0.18, y: 0.01, w: 0.56, h: 0.44 },
  },
  {
    id: 'buffett',
    name: 'Warren',
    title: 'The Oracle',
    perkLabel: '+10% Yield, +10% Gains & Shield',
    accent: '#00e676',
    cost: 100000000,
    faceCrop: { x: 0.20, y: 0.01, w: 0.56, h: 0.45 },
  },
  {
    id: 'ghost',
    name: 'Ghost',
    title: 'Phantom Trader',
    perkLabel: '+10% Dash & Spectral Glide',
    accent: '#00e676',
    cost: 0,
    unlockType: 'ghost_trials',
    isGhost: true,
    faceCrop: { x: 0.24, y: 0.04, w: 0.54, h: 0.48 },
  },
];

export function getInvestorById(id) {
  return INVESTORS.find((inv) => inv.id === id) || INVESTORS[0];
}

// Preload all 11 studio-illustrated transparent RGBA sprites immediately!
const SPRITE_CACHE = new Map();
const READY_LISTENERS = [];

export function onInvestorSpritesReady(cb) {
  if (typeof cb === 'function') READY_LISTENERS.push(cb);
}

function _notifySpriteLoaded() {
  for (let i = 0; i < READY_LISTENERS.length; i++) {
    try {
      READY_LISTENERS[i]();
    } catch (_) {}
  }
}

if (typeof Image !== 'undefined') {
  for (const inv of INVESTORS) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = _notifySpriteLoaded;
    img.src = `assets/investors/${inv.id}.png?v=38`;
    SPRITE_CACHE.set(inv.id, img);
  }
}

function _getSprite(id) {
  const img = SPRITE_CACHE.get(id);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

/**
 * Draws the studio-illustrated Wall Street Legend on the game canvas with lively
 * arcade squash/stretch, running bounce, forward dash lean, crouch slide & aura!
 * Anchor (0, 0) is bottom-center (feet). Height ~82px at scale=1.
 */
export function drawInvestorCelShaded(ctx, investor, opts = {}) {
  const {
    runCycle = 0,
    sliding = false,
    grounded = true,
    vy = 0,
    time = 0,
    dashing = false,
    celebrating = false,
    scale = 1,
    alpha = 1,
    floating = false,
  } = opts;

  if (investor.isGhost && opts.silhouette) {
    drawGhostCharacter(ctx, opts);
    return;
  }

  const sprite = _getSprite(investor.id);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Soft ground contact shadow
  if (grounded && !floating) {
    const shadowScale = sliding ? 1.25 : 1 - Math.abs(Math.sin(runCycle)) * 0.14;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 21 * shadowScale, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle Heroic Accent Aura during Dash / Celebration / Warren Oracle Sparkles!
  if (dashing || celebrating || investor.id === 'buffett' || investor.isGhost) {
    ctx.save();
    ctx.globalAlpha = alpha * (dashing ? 0.34 : investor.id === 'buffett' ? 0.22 : 0.16);
    ctx.fillStyle = investor.accent || '#00e676';
    ctx.beginPath();
    ctx.ellipse(0, sliding ? -20 : -42, dashing ? 34 : 26, sliding ? 20 : 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Subtle floating spectral wisps for floating Ghost rival
  if (investor.isGhost && floating) {
    ctx.save();
    ctx.fillStyle = 'rgba(125, 211, 252, 0.32)';
    for (let wIdx = 1; wIdx <= 3; wIdx++) {
      const wy = -34 + Math.sin(time * 6 - wIdx * 0.9) * 6;
      ctx.beginPath();
      ctx.arc(-20 - wIdx * 11, wy, Math.max(2.5, 9 - wIdx * 2), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (sprite) {
    const drawSize = 86;

    // Dash kinetic afterimage echo!
    if (dashing && !floating) {
      ctx.save();
      ctx.globalAlpha = alpha * 0.28;
      ctx.translate(-16, -2);
      ctx.rotate(0.22);
      ctx.scale(1.08, 0.92);
      ctx.drawImage(sprite, -drawSize * 0.5, -drawSize + 3, drawSize, drawSize);
      ctx.restore();
    }

    // Expressive Arcade Motion Physics on the Studio Sprite!
    let bobY = 0;
    let rot = 0;
    let sx = 1;
    let sy = 1;

    if (floating) {
      bobY = -8 + Math.sin(time * 4.2) * 5;
      rot = 0.12 + Math.sin(time * 3.1) * 0.04;
    } else if (sliding) {
      bobY = 5;
      rot = -0.68;
      sx = 1.06;
      sy = 0.72;
    } else if (celebrating) {
      bobY = -Math.abs(Math.sin(time * 11)) * 12;
      rot = Math.sin(time * 11) * 0.09;
      sx = 1.04;
      sy = 1.04;
    } else if (dashing) {
      bobY = -3;
      rot = 0.24;
      sx = 1.12;
      sy = 0.90;
    } else if (!grounded) {
      const rising = vy < 0;
      rot = rising ? -0.10 : 0.12;
      sx = rising ? 0.92 : 1.05;
      sy = rising ? 1.10 : 0.95;
    } else {
      // Energetic arcade sprint bounce & forward lean!
      const hop = Math.abs(Math.sin(runCycle));
      bobY = -hop * 6.5;
      rot = 0.07 + Math.sin(runCycle) * 0.085;
      sx = 1 + (0.5 - hop) * 0.07;
      sy = 1 - (0.5 - hop) * 0.07;
    }

    ctx.translate(0, bobY);
    ctx.rotate(rot);
    ctx.scale(sx, sy);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sprite, -drawSize * 0.5, -drawSize + 3, drawSize, drawSize);

    // Floating gold sparkles on $100M Warren Buffett
    if (investor.id === 'buffett' && !sliding) {
      ctx.fillStyle = '#ffd54f';
      for (let s = 0; s < 3; s++) {
        const a = time * 2.5 + s * 2.1;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 28, -46 + Math.sin(a * 1.4) * 20, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // Ultra-brief loading placeholder silhouette (first ~30ms before PNGs resolve)
    ctx.fillStyle = investor.accent || '#00e676';
    ctx.beginPath();
    ctx.roundRect(-14, -64, 28, 60, 12);
    ctx.fill();
  }

  ctx.restore();
}

export function drawGhostCharacter(ctx, opts = {}) {
  const ghostInv = getInvestorById('ghost');
  if (opts.silhouette) {
    const sprite = _getSprite('ghost');
    const size = 84 * (opts.scale || 1);
    ctx.save();
    if (sprite) {
      const off = document.createElement('canvas');
      off.width = 128;
      off.height = 128;
      const octx = off.getContext('2d');
      octx.drawImage(sprite, 0, 0, 128, 128);
      octx.globalCompositeOperation = 'source-in';
      octx.fillStyle = '#070b12';
      octx.fillRect(0, 0, 128, 128);
      ctx.drawImage(off, -size * 0.5, -size + 4, size, size);
    } else {
      ctx.fillStyle = '#070b12';
      ctx.beginPath();
      ctx.arc(0, -size * 0.45, size * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `900 ${Math.round(size * 0.34)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, -size * 0.46);
    ctx.restore();
    return;
  }

  drawInvestorCelShaded(ctx, ghostInv, opts);
}

/**
 * Renders a crisp high-res Hero Portrait for the Investor Select Carousel.
 * Locked characters automatically render as a crisp pure-black silhouette with a bold "?".
 */
export function renderInvestorPortrait(canvas, investor, locked = false) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const sprite = _getSprite(investor.id);

  if (locked) {
    if (sprite) {
      const pad = 4;
      const drawH = h - pad * 2;
      const drawW = drawH;
      const dx = (w - drawW) * 0.5;
      const dy = h - pad - drawH;

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      octx.drawImage(sprite, dx, dy, drawW, drawH);

      // Subtle slate rim around silhouette
      const rim = document.createElement('canvas');
      rim.width = w;
      rim.height = h;
      const rctx = rim.getContext('2d');
      rctx.drawImage(off, 0, 0);
      rctx.globalCompositeOperation = 'source-in';
      rctx.fillStyle = '#475569';
      rctx.fillRect(0, 0, w, h);

      // Pure obsidian inner silhouette
      octx.globalCompositeOperation = 'source-in';
      octx.fillStyle = '#070b12';
      octx.fillRect(0, 0, w, h);

      ctx.save();
      for (const [ox, oy] of [[-1.6, 0], [1.6, 0], [0, -1.6], [0, 1.6]]) {
        ctx.drawImage(rim, ox, oy);
      }
      ctx.drawImage(off, 0, 0);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0a1220';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp "?" mystery emblem centered on locked silhouette
    ctx.save();
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#050811';
    ctx.lineWidth = 4;
    ctx.font = '900 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText('?', w * 0.5, h * 0.52);
    ctx.fillText('?', w * 0.5, h * 0.52);
    ctx.restore();
    return;
  }

  // Vibrant Hero Spotlight Backdrop behind unlocked studio art!
  ctx.save();
  const spot = ctx.createRadialGradient(w * 0.5, h * 0.52, 4, w * 0.5, h * 0.52, w * 0.52);
  spot.addColorStop(0, `${investor.accent}42`);
  spot.addColorStop(0.7, `${investor.accent}12`);
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  if (sprite) {
    const pad = 2;
    const drawH = h - pad * 2;
    const drawW = drawH;
    ctx.drawImage(sprite, (w - drawW) * 0.5, h - pad - drawH, drawW, drawH);
  }
}

/**
 * Renders the investor's studio-illustrated FACE inside a crisp circular badge
 * for the Top 3-Lives HUD & Shareable P&L Card!
 */
export function renderInvestorFaceIcon(canvas, investor, alive = true) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (!alive) {
    ctx.globalAlpha = 0.34;
    ctx.filter = 'grayscale(100%)';
  }

  // Circular badge clip
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
  ctx.fillStyle = alive ? `${investor.accent}24` : 'rgba(100,116,139,0.14)';
  ctx.fill();
  ctx.clip();

  const sprite = _getSprite(investor.id);
  if (sprite) {
    const crop = investor.faceCrop || { x: 0.22, y: 0.01, w: 0.56, h: 0.45 };
    const sw = sprite.naturalWidth;
    const sh = sprite.naturalHeight;
    ctx.drawImage(
      sprite,
      sw * crop.x,
      sh * crop.y,
      sw * crop.w,
      sh * crop.h,
      1,
      1,
      w - 2,
      h - 2
    );
  }
  ctx.restore();

  if (!alive) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 61, 90, 0.88)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(6, 6);
    ctx.lineTo(w - 6, h - 6);
    ctx.moveTo(w - 6, 6);
    ctx.lineTo(6, h - 6);
    ctx.stroke();
    ctx.restore();
  }
}

export const drawInvestorPixelArt = drawInvestorCelShaded;
