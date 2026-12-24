// 11 Playable Wall Street Investors — Studio-Illustrated Upper Body + Articulated Biomechanical Running Rig

export const INVESTORS = [
  {
    id: 'intern',
    name: 'Intern',
    title: 'Coffee Runner',
    perkLabel: '+2% Hustle Earnings',
    accent: '#38bdf8',
    cost: 0,
    faceCrop: { x: 0.25, y: 0.01, w: 0.56, h: 0.44 },
    rig: { hip: 0.60, pant: '#334155', pantDark: '#1e293b', shoe: '#f8fafc', shoeTrim: '#2563eb' },
  },
  {
    id: 'retail',
    name: 'Retail',
    title: 'Diamond Hands',
    perkLabel: '+4% Dividends & Close Calls',
    accent: '#22c55e',
    cost: 60000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.56, h: 0.44 },
    rig: { hip: 0.61, pant: '#2c3645', pantDark: '#19202b', shoe: '#f8fafc', shoeTrim: '#16a34a' },
  },
  {
    id: 'quant',
    name: 'Jim',
    title: 'Medallion Quant',
    perkLabel: '+5% Dash & +5% Fever',
    accent: '#06b6d4',
    cost: 220000,
    faceCrop: { x: 0.26, y: 0.01, w: 0.54, h: 0.44 },
    rig: { hip: 0.62, pant: '#27303f', pantDark: '#151b24', shoe: '#3b261d', shoeTrim: '#1e120d' },
  },
  {
    id: 'wood',
    name: 'Cathie',
    title: 'Disruptor',
    perkLabel: '+8% Dash & +8% Bull Rush',
    accent: '#b388ff',
    cost: 650000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.54, h: 0.44 },
    rig: { hip: 0.58, pant: '#1e2430', pantDark: '#0f131b', shoe: '#141821', shoeTrim: '#b388ff' },
  },
  {
    id: 'burry',
    name: 'Michael',
    title: 'Big Short',
    perkLabel: '+10% Smash & +8% Bear',
    accent: '#ff3d5a',
    cost: 1600000,
    faceCrop: { x: 0.24, y: 0.01, w: 0.54, h: 0.44 },
    rig: { hip: 0.59, pant: '#243042', pantDark: '#141b27', shoe: '#475569', shoeTrim: '#f8fafc' },
  },
  {
    id: 'mellody',
    name: 'Mellody',
    title: 'Boardroom Boss',
    perkLabel: '+6% Yield & +6% Gains',
    accent: '#f472b6',
    cost: 3200000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.54, h: 0.44 },
    rig: { hip: 0.58, pant: '#1e2430', pantDark: '#10141c', shoe: '#18181b', shoeTrim: '#ffd54f' },
  },
  {
    id: 'charlie',
    name: 'Charlie',
    title: 'The Partner',
    perkLabel: '+8% Close Call & +7% Yield',
    accent: '#a78bfa',
    cost: 5800000,
    faceCrop: { x: 0.22, y: 0.01, w: 0.56, h: 0.45 },
    rig: { hip: 0.63, pant: '#374151', pantDark: '#1f2937', shoe: '#111827', shoeTrim: '#475569' },
  },
  {
    id: 'nancy',
    name: 'Nancy',
    title: 'Capitol Alpha',
    perkLabel: '+8% Yield & +10% Fever',
    accent: '#34d399',
    cost: 10000000,
    faceCrop: { x: 0.20, y: 0.01, w: 0.54, h: 0.44 },
    rig: { hip: 0.62, pant: '#eef2f6', pantDark: '#cbd5e1', shoe: '#f8fafc', shoeTrim: '#d97706' },
  },
  {
    id: 'dalio',
    name: 'Ray',
    title: 'All Weather',
    perkLabel: 'Stop-Loss Shield & +8% Gains',
    accent: '#00d4ff',
    cost: 25000000,
    faceCrop: { x: 0.18, y: 0.01, w: 0.56, h: 0.44 },
    rig: { hip: 0.64, pant: '#1c263b', pantDark: '#0f1624', shoe: '#0f172a', shoeTrim: '#334155' },
  },
  {
    id: 'buffett',
    name: 'Warren',
    title: 'The Oracle',
    perkLabel: '+10% Yield, +10% Gains & Shield',
    accent: '#00e676',
    cost: 100000000,
    faceCrop: { x: 0.20, y: 0.01, w: 0.56, h: 0.45 },
    rig: { hip: 0.64, pant: '#253957', pantDark: '#162338', shoe: '#111827', shoeTrim: '#475569' },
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
    rig: { hip: 0.72, pant: '#1e293b', pantDark: '#0f172a', shoe: '#0f172a', shoeTrim: '#00e676' },
  },
];

export function getInvestorById(id) {
  return INVESTORS.find((inv) => inv.id === id) || INVESTORS[0];
}

const INK = '#070c17';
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
    img.src =
      (typeof window !== 'undefined' && window.__INLINE_SPRITES && window.__INLINE_SPRITES[inv.id]) ||
      `assets/investors/${inv.id}.png?v=39`;
    SPRITE_CACHE.set(inv.id, img);
  }
}

function _getSprite(id) {
  const img = SPRITE_CACHE.get(id);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

/**
 * Draws a crisp 2-segment articulated cel-shaded leg (thigh + shin + styled shoe)
 * so the studio-illustrated character runs with realistic athletic stride kinematics!
 */
function _drawArticulatedLeg(ctx, hipX, hipY, hipAng, kneeAng, ankleAng, pantColor, shoeColor, shoeTrim) {
  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(hipAng);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Upper thigh
  ctx.fillStyle = pantColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-4.6, -2, 9.2, 14.5, 4.2);
  ctx.fill();
  ctx.stroke();

  // Knee pivot -> lower shin
  ctx.translate(0, 11.5);
  ctx.rotate(kneeAng);
  ctx.fillStyle = pantColor;
  ctx.beginPath();
  ctx.roundRect(-4.0, -1.5, 8.0, 14.0, 3.6);
  ctx.fill();
  ctx.stroke();

  // Ankle pivot -> dynamic sneaker / oxford shoe
  ctx.translate(0, 11.5);
  ctx.rotate(ankleAng);
  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.roundRect(-4.2, -1.5, 14.2, 7.2, 3.2);
  ctx.fill();
  ctx.stroke();

  // Crisp shoe sole / trim accent
  ctx.fillStyle = shoeTrim;
  ctx.fillRect(-3.0, 3.2, 11.6, 2.2);

  ctx.restore();
}

/**
 * Draws the studio-illustrated Wall Street Legend with REAL articulated running legs,
 * dynamic upper-body heave/lean, jump knee-tuck, baseball slide, & dash lunge!
 * Anchor (0, 0) is bottom-center (feet). Height ~84px at scale=1.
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
  const rig = investor.rig || { hip: 0.62, pant: '#27303f', pantDark: '#151b24', shoe: '#111827', shoeTrim: '#334155' };

  ctx.save();
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Dynamic ground contact shadow (scales smoothly with jump altitude / stride lift!)
  if (grounded && !floating) {
    const strideLift = sliding ? 0 : Math.abs(Math.sin(runCycle)) * 0.16;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, -1, (sliding ? 26 : 21) * (1 - strideLift), 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle Heroic Accent Aura during Dash / Celebration / Warren Oracle!
  if (dashing || celebrating || investor.id === 'buffett' || investor.isGhost) {
    ctx.save();
    ctx.globalAlpha = alpha * (dashing ? 0.32 : investor.id === 'buffett' ? 0.2 : 0.15);
    ctx.fillStyle = investor.accent || '#00e676';
    ctx.beginPath();
    ctx.ellipse(0, sliding ? -18 : -44, dashing ? 34 : 25, sliding ? 18 : 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Floating Ghost Rival (pure spectral air glide — hides legs cleanly!)
  if (floating && sprite) {
    ctx.save();
    ctx.fillStyle = 'rgba(125, 211, 252, 0.30)';
    for (let wIdx = 1; wIdx <= 3; wIdx++) {
      const wy = -34 + Math.sin(time * 6 - wIdx * 0.9) * 6;
      ctx.beginPath();
      ctx.arc(-20 - wIdx * 11, wy, Math.max(2.5, 9 - wIdx * 2), 0, Math.PI * 2);
      ctx.fill();
    }
    const drawSize = 86;
    const sw = sprite.naturalWidth;
    const sh = sprite.naturalHeight;
    const cropH = Math.round(sh * 0.78);
    ctx.translate(0, -14 + Math.sin(time * 4.2) * 5);
    ctx.rotate(0.14 + Math.sin(time * 3.1) * 0.04);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sprite, 0, 0, sw, cropH, -drawSize * 0.5, -drawSize * 0.78, drawSize, drawSize * 0.78);
    ctx.restore();
    ctx.restore();
    return;
  }

  // Victory Celebration Pose -> full joyous original studio pose hopping!
  if (celebrating && sprite) {
    const drawSize = 86;
    ctx.save();
    ctx.translate(0, -Math.abs(Math.sin(time * 11)) * 14);
    ctx.rotate(Math.sin(time * 11) * 0.08);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sprite, -drawSize * 0.5, -drawSize + 3, drawSize, drawSize);
    ctx.restore();
    ctx.restore();
    return;
  }

  // === REALISTIC ARTICULATED RUNNING / JUMPING / SLIDING / DASHING RIG ===
  const drawSize = 86;
  const hipY = sliding ? -12 : -27;

  // Compute realistic biomechanical leg angles
  let backHip, backKnee, backAnkle, frontHip, frontKnee, frontAnkle;
  let torsoBob = 0;
  let torsoRot = 0;
  let torsoX = 0;

  if (sliding) {
    // Low athletic baseball slide!
    frontHip = -1.48; frontKnee = 0.14; frontAnkle = 0.25;
    backHip = -0.65; backKnee = 1.45; backAnkle = -0.35;
    torsoBob = 6;
    torsoRot = -0.58;
    torsoX = -10;
  } else if (dashing) {
    // High-speed aerodynamic sprint lunge!
    frontHip = -0.88; frontKnee = 1.05; frontAnkle = 0.22;
    backHip = 0.98; backKnee = 0.55; backAnkle = 0.42;
    torsoBob = -3;
    torsoRot = 0.26;
    torsoX = 4;
  } else if (!grounded) {
    const rising = vy < 0;
    // Dynamic airborne knee tuck on rise, landing reach on fall!
    frontHip = rising ? -0.95 : -0.42;
    frontKnee = rising ? 1.25 : 0.42;
    frontAnkle = rising ? 0.25 : -0.15;
    backHip = rising ? 0.62 : 0.34;
    backKnee = rising ? 0.85 : 0.48;
    backAnkle = 0.28;
    torsoBob = rising ? -3 : 1;
    torsoRot = rising ? -0.06 : 0.12;
  } else {
    // True athletic 2-phase running stride (wide swing, crisp heel kick, push-off lift!)
    const s = Math.sin(runCycle);
    const c = Math.cos(runCycle);
    frontHip = -s * 0.86;
    backHip = s * 0.86;
    // Knee flexes on recovery swing, straightens on stance contact!
    frontKnee = Math.max(0.08, (c + 0.35) * 0.95);
    backKnee = Math.max(0.08, (-c + 0.35) * 0.95);
    frontAnkle = -frontHip * 0.28;
    backAnkle = -backHip * 0.28;
    // Double-frequency vertical center-of-mass bob (peaks mid-flight between steps!)
    torsoBob = -Math.abs(s) * 4.8 + 1.5;
    torsoRot = 0.08 + c * 0.055;
    torsoX = Math.sin(runCycle * 2) * 1.4;
  }

  // 1. Back Leg (behind upper body)
  _drawArticulatedLeg(ctx, -3 + torsoX * 0.4, hipY + torsoBob * 0.5, backHip, backKnee, backAnkle, rig.pantDark, rig.shoe, rig.shoeTrim);

  // 2. Front Leg (slightly offset forward, drawn cleanly under jacket hem)
  _drawArticulatedLeg(ctx, 3 + torsoX * 0.4, hipY + torsoBob * 0.5, frontHip, frontKnee, frontAnkle, rig.pant, rig.shoe, rig.shoeTrim);

  // 3. Studio-Illustrated Upper Body (Head, Face, Jacket/Hoodie, Arms & Iconic Prop!)
  if (sprite) {
    const sw = sprite.naturalWidth;
    const sh = sprite.naturalHeight;
    const upperFrac = rig.hip; // Natural jacket/hoodie/hem line seamlessly overlaps hip pivot!
    const srcH = Math.round(sh * upperFrac);
    const dstH = drawSize * upperFrac;

    // Kinetic dash afterimage echo
    if (dashing) {
      ctx.save();
      ctx.globalAlpha = alpha * 0.26;
      ctx.translate(-15 + torsoX, hipY + torsoBob + 5);
      ctx.rotate(torsoRot);
      ctx.drawImage(sprite, 0, 0, sw, srcH, -drawSize * 0.5, -dstH + 4, drawSize, dstH);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(torsoX, hipY + torsoBob + (investor.isGhost ? 14 : 6));
    ctx.rotate(torsoRot);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sprite, 0, 0, sw, srcH, -drawSize * 0.5, -dstH + 4, drawSize, dstH);
    ctx.restore();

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
    ctx.fillStyle = investor.accent || '#00e676';
    ctx.beginPath();
    ctx.roundRect(-14, -64, 28, 42, 12);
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
 * Renders the full untouched studio Hero Portrait for the Investor Select Carousel.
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

      const rim = document.createElement('canvas');
      rim.width = w;
      rim.height = h;
      const rctx = rim.getContext('2d');
      rctx.drawImage(off, 0, 0);
      rctx.globalCompositeOperation = 'source-in';
      rctx.fillStyle = '#475569';
      rctx.fillRect(0, 0, w, h);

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
