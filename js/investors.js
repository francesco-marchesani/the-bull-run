// Playable Wall Street Legend Investors — Distinct Recognizable Likenesses in Cel-Shading

export const INVESTORS = [
  {
    id: 'buffett',
    name: 'Warren',
    title: 'The Oracle',
    perkLabel: '+20% Dividend Payouts',
    accent: '#00e676',
    palette: {
      hair: '#f1f5f9',
      hairShadow: '#cbd5e1',
      skin: '#f7cfb0',
      skinShadow: '#dfa47e',
      jacket: '#243b61',
      jacketShadow: '#15233b',
      shirt: '#ffffff',
      tie: '#e63946',
      pants: '#1a2842',
      shoe: '#0c1018',
      glasses: '#d4a359', // classic gold-rimmed aviator/round glasses!
      prop: '#d90429',    // Cherry Coke can!
    },
    hairStyle: 'buffett', // high forehead + wispy white side tufts!
    hasGlasses: true,
    glassesStyle: 'round_gold',
    hasTie: true,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'dalio',
    name: 'Ray',
    title: 'All Weather',
    perkLabel: 'Starts with Stop-Loss Shield',
    accent: '#00d4ff',
    palette: {
      hair: '#cbd5e1',
      hairShadow: '#7e8fa6',
      skin: '#f2c39d',
      skinShadow: '#cf966c',
      jacket: '#1f2937',
      jacketShadow: '#111827',
      shirt: '#93c5fd', // signature open-collar light blue shirt
      tie: '#60a5fa',
      pants: '#161e2b',
      shoe: '#0b0f18',
      glasses: '#cbd5e1',
      prop: '#f59e0b', // Principles book!
    },
    hairStyle: 'dalio', // full swept-back silver-grey hair with side part
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'wood',
    name: 'Cathie',
    title: 'Disruptor',
    perkLabel: 'Fast Dash & +25% Bull Rush',
    accent: '#b388ff',
    palette: {
      hair: '#9c4a2d',
      hairShadow: '#632915',
      skin: '#f9d5ba',
      skinShadow: '#dca886',
      jacket: '#362759',
      jacketShadow: '#201638',
      shirt: '#ffffff',
      tie: '#e879f9',
      pants: '#211938',
      shoe: '#100c1c',
      glasses: '#ff2e55', // iconic red-rimmed glasses!
      prop: '#00d4ff',    // ARK innovation tablet!
    },
    hairStyle: 'wood', // shoulder-length flowing auburn waves + bangs
    hasGlasses: true,
    glassesStyle: 'red_rect',
    hasTie: false,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'burry',
    name: 'Michael',
    title: 'Big Short',
    perkLabel: '+35% Wall Smash & Bear Bonus',
    accent: '#ff3d5a',
    palette: {
      hair: '#5c3a21',
      hairShadow: '#361f10',
      skin: '#f2c5a2',
      skinShadow: '#d09a75',
      jacket: '#4b5563', // casual grey tee/hoodie (no suit!)
      jacketShadow: '#323944',
      shirt: '#6b7280',
      tie: '#4b5563',
      pants: '#283140', // dark jeans
      shoe: '#141821',
      glasses: '#4b5563',
      prop: '#00e676', // CDS terminal smartphone!
    },
    hairStyle: 'burry', // messy tousled brown mop + light stubble!
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: true,
    casual: true,
    cost: 0,
  },
  {
    id: 'powell',
    name: 'Jerome',
    title: 'The Printer',
    perkLabel: '+25% Fever & Starts w/ Magnet',
    accent: '#ffd54f',
    palette: {
      hair: '#e2e8f0',
      hairShadow: '#94a3b8',
      skin: '#f4c7a4',
      skinShadow: '#d49d76',
      jacket: '#1b263b',
      jacketShadow: '#0f172a',
      shirt: '#ffffff',
      tie: '#9333ea', // signature purple Fed tie!
      pants: '#162033',
      shoe: '#0a0e17',
      glasses: '#94a3b8',
      prop: '#00e676', // Fed Money Printer!
    },
    hairStyle: 'dalio',
    hasGlasses: true,
    glassesStyle: 'round_gold',
    hasTie: true,
    hasStubble: false,
    casual: false,
    cost: 25000,
  },
  {
    id: 'wolf',
    name: 'Jordan',
    title: 'The Wolf',
    perkLabel: 'Starts 2.0x Combo & +25% Gains',
    accent: '#ff9100',
    palette: {
      hair: '#784824',
      hairShadow: '#4a2b12',
      skin: '#f5c6a0',
      skinShadow: '#d69c72',
      jacket: '#1e3a5f',
      jacketShadow: '#12243d',
      shirt: '#f8fafc',
      tie: '#ff9100', // bold gold-orange power tie
      pants: '#152a45',
      shoe: '#0a0e17',
      glasses: '#ffd54f',
      prop: '#ffd54f', // Golden Megaphone!
    },
    hairStyle: 'dalio',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: true,
    hasStubble: false,
    casual: false,
    cost: 50000,
  },
];

export function getInvestorById(id) {
  return INVESTORS.find((inv) => inv.id === id) || INVESTORS[0];
}

const INK = '#090e1a';

/**
 * Draws a fluid, expressive Cel-Shaded Wall Street Legend with distinct silhouette & animation.
 * Anchor (0, 0) is bottom-center (feet).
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
  } = opts;

  const pal = investor.palette;
  ctx.save();
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (sliding) {
    _drawSlidingCel(ctx, investor, pal, time);
    ctx.restore();
    return;
  }

  // Fluid pose math (running stride, airborne heroic pose, dash lunge, victory cheer!)
  let strideBack, strideFront, kneeBack, kneeFront;
  if (celebrating) {
    strideBack = -0.25;
    strideFront = 0.25;
    kneeBack = 0.2;
    kneeFront = 0.2;
  } else if (dashing) {
    strideBack = -0.95;
    strideFront = 0.65;
    kneeBack = 0.3;
    kneeFront = 0.9;
  } else if (!grounded) {
    const rising = vy < 0;
    strideBack = rising ? -0.65 : -0.35;
    strideFront = rising ? 0.85 : 0.45;
    kneeBack = rising ? 0.85 : 0.4;
    kneeFront = rising ? 1.05 : 0.35;
  } else {
    const s = Math.sin(runCycle);
    const c = Math.cos(runCycle);
    strideBack = -s * 0.74;
    strideFront = s * 0.74;
    kneeBack = Math.max(0.08, c * 0.88);
    kneeFront = Math.max(0.08, -c * 0.88);
  }

  // Ground shadow scales with height
  if (grounded) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 18, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Back articulated leg
  _drawArticulatedLeg(ctx, -3, -23, strideBack, kneeBack, pal.jacketShadow, pal.shoe);

  // Back arm
  const backArmAngle = celebrating
    ? -2.55 + Math.sin(time * 14) * 0.18
    : dashing
    ? -1.2
    : -strideFront * 0.95;
  _drawArticulatedArm(ctx, -4, -44, backArmAngle, pal.jacketShadow, pal.skinShadow, false, pal.prop, investor.id);

  // Front articulated leg
  _drawArticulatedLeg(ctx, 3, -23, strideFront, kneeFront, pal.pants, pal.shoe);

  // Torso (Cel-Shaded Suit Jacket / Casual Tee)
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-11.5, -47, 23, 27, 6);
  ctx.fillStyle = pal.jacket;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = pal.jacketShadow;
  ctx.fillRect(-11.5, -47, 8.5, 27);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(7.5, -46, 3, 24);
  ctx.restore();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Collar / Lapel / Necklace details per investor
  if (!investor.casual) {
    ctx.fillStyle = pal.shirt;
    ctx.beginPath();
    ctx.moveTo(-4.5, -47);
    ctx.lineTo(6.5, -47);
    ctx.lineTo(2, -31);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Cathie's subtle pearl/violet pendant accent
    if (investor.id === 'wood') {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(1.5, -41, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Michael's casual crew-neck collar line
    ctx.strokeStyle = pal.jacketShadow;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1, -46, 5.5, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

  // Warren's fluttering Red Silk Tie
  if (investor.hasTie) {
    const wave = Math.sin(time * 22) * 4.5;
    ctx.fillStyle = pal.tie;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(2, -45);
    ctx.quadraticCurveTo(-8, -40 + wave * 0.4, -23, -33 + wave);
    ctx.lineTo(-20, -28 + wave);
    ctx.quadraticCurveTo(-6, -34 + wave * 0.4, 4, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Front arm with signature prop (Cherry Coke / Principles Book / ARK Tablet / CDS Phone)
  const frontArmAngle = celebrating
    ? -2.75 - Math.sin(time * 14) * 0.18
    : dashing
    ? -0.95
    : strideFront * 0.78 + 0.28;
  _drawArticulatedArm(ctx, 4, -43, frontArmAngle, pal.jacket, pal.skin, true, pal.prop, investor.id);

  // Expressive Cel-Shaded Head with recognizable likeness!
  const headBob = grounded ? Math.sin(runCycle * 2) * 0.8 : 0;
  _drawCelHead(ctx, investor, pal, 2, -58 + headBob, { time, vy, celebrating, scale: 1 });

  ctx.restore();
}

function _drawSlidingCel(ctx, investor, pal, time) {
  ctx.save();
  ctx.translate(0, -4);

  ctx.fillStyle = pal.pants;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-4, -12, 29, 9.5, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = pal.shoe;
  ctx.beginPath();
  ctx.roundRect(22, -13, 10.5, 10, 3);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.translate(-8, -11);
  ctx.rotate(-0.92);
  ctx.fillStyle = pal.jacket;
  ctx.beginPath();
  ctx.roundRect(-10, -24, 20, 25, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (investor.hasTie) {
    const wave = Math.sin(time * 26) * 3;
    ctx.fillStyle = pal.tie;
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.lineTo(-34, -15 + wave);
    ctx.lineTo(-32, -10 + wave);
    ctx.lineTo(-10, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  _drawCelHead(ctx, investor, pal, -19, -24, { time, vy: 0, celebrating: false, scale: 0.95 });
  ctx.restore();
}

function _drawArticulatedLeg(ctx, ox, oy, hipAngle, kneeBend, pantsColor, shoeColor) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(hipAngle);

  ctx.fillStyle = pantsColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-3.8, -1, 7.6, 13, 3.5);
  ctx.fill();
  ctx.stroke();

  ctx.translate(0, 10.5);
  ctx.rotate(kneeBend);
  ctx.beginPath();
  ctx.roundRect(-3.4, -1, 6.8, 12, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.roundRect(-3, 9.5, 11.5, 5.5, 2.5);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function _drawArticulatedArm(ctx, ox, oy, angle, sleeveColor, skinColor, showProp, propColor, invId) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(angle);

  ctx.fillStyle = sleeveColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-3.2, -1, 6.4, 15, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.arc(0.5, 15.5, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (showProp) {
    ctx.fillStyle = propColor;
    ctx.lineWidth = 1.6;
    if (invId === 'buffett') {
      // Cherry Coke can with silver top rim!
      ctx.beginPath();
      ctx.roundRect(1, 10, 6.5, 9.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(1.5, 10, 5.5, 2);
    } else if (invId === 'dalio') {
      // Principles book with gold spine
      ctx.beginPath();
      ctx.roundRect(0.5, 9.5, 8, 11, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2.5, 12, 4, 2);
    } else {
      // Glowing tablet (Cathie) or trading phone (Michael)
      ctx.beginPath();
      ctx.roundRect(1, 9.5, 7.5, 10.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillRect(2.5, 11.5, 2.5, 5.5);
    }
  }

  ctx.restore();
}

function _drawCelHead(ctx, investor, pal, hx, hy, { time = 0, vy = 0, celebrating = false, scale = 1 }) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(scale, scale);

  const wind = Math.sin(time * 22) * 2.2;
  const hairBounce = Math.max(-3.2, Math.min(3.2, vy * 0.005));

  // --- Back Hair Layer (Cathie's flowing shoulder-length auburn waves) ---
  if (investor.hairStyle === 'wood') {
    ctx.fillStyle = pal.hairShadow;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.quadraticCurveTo(-19, 1 + wind * 0.7, -17, 16 + wind * 0.5);
    ctx.quadraticCurveTo(-9, 17, -4, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // --- Head Shape (slightly fuller/warmer for Warren, sharper jaw for Ray/Michael) ---
  ctx.beginPath();
  if (investor.id === 'buffett') {
    ctx.ellipse(0, 0.5, 11.2, 10.8, 0, 0, Math.PI * 2);
  } else {
    ctx.arc(0, 0, 10.6, 0, Math.PI * 2);
  }
  ctx.fillStyle = pal.skin;
  ctx.fill();

  // 2-tone cel shadow + Michael's subtle stubble
  ctx.save();
  ctx.clip();
  ctx.fillStyle = pal.skinShadow;
  ctx.beginPath();
  ctx.arc(-4.8, 1, 9.6, 0, Math.PI * 2);
  ctx.fill();
  if (investor.hasStubble) {
    ctx.fillStyle = 'rgba(72, 48, 32, 0.28)';
    ctx.beginPath();
    ctx.arc(2.5, 6.5, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // --- Eyes ---
  const panicked = vy > 480;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  const eyeH = investor.id === 'burry' && !panicked ? 2.2 : panicked ? 3.5 : 2.9;
  ctx.ellipse(4.8, -1.2, panicked ? 3.2 : 2.6, eyeH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.fillStyle = '#0a0f18';
  ctx.beginPath();
  ctx.arc(5.6, -1.2, 1.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(6.1, -1.9, 0.55, 0, Math.PI * 2);
  ctx.fill();

  // --- Signature Glasses ---
  if (investor.glassesStyle === 'round_gold') {
    // Warren's classic large gold-rimmed spectacles
    ctx.strokeStyle = pal.glasses;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(5.0, -1.0, 4.7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0.4, -1.5);
    ctx.lineTo(-2.5, -1.8);
    ctx.stroke();
  } else if (investor.glassesStyle === 'red_rect') {
    // Cathie's iconic bright red rectangular/cat-eye frames!
    ctx.strokeStyle = pal.glasses;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.roundRect(1.0, -4.6, 8.2, 6.4, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1.0, -2.0);
    ctx.lineTo(-2.2, -2.2);
    ctx.stroke();
  }

  // --- Eyebrow ---
  ctx.strokeStyle = pal.hairShadow;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  if (investor.id === 'buffett') {
    // Friendly raised grandfatherly brow
    ctx.moveTo(1.8, -6.4);
    ctx.quadraticCurveTo(5.0, -7.8, 8.2, -6.0);
  } else if (investor.id === 'burry') {
    // Intense furrowed contrarian brow
    ctx.moveTo(1.6, -5.6);
    ctx.lineTo(8.2, -4.2);
  } else {
    ctx.moveTo(2.0, -5.8);
    ctx.lineTo(8.0, celebrating ? -6.6 : -4.8);
  }
  ctx.stroke();

  // --- Mouth ---
  ctx.fillStyle = '#6b1d28';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  if (panicked) {
    ctx.beginPath();
    ctx.arc(4.8, 4.8, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (celebrating || investor.id === 'buffett') {
    // Warm big smile for Warren & on victory
    ctx.beginPath();
    ctx.arc(4.8, 3.6, 3.3, 0.05, Math.PI - 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (investor.id === 'burry') {
    // Focused determined flat line
    ctx.beginPath();
    ctx.moveTo(2.5, 4.8);
    ctx.lineTo(7.2, 4.4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(4.5, 3.6, 2.8, 0.1, Math.PI - 0.1);
    ctx.stroke();
  }

  // --- Distinct Recognizable Hair Styles! ---
  ctx.fillStyle = pal.hair;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;

  if (investor.hairStyle === 'buffett') {
    // Warren: Iconic high forehead + wispy white fluffy side/back tufts!
    ctx.beginPath();
    ctx.moveTo(2, -10.5);
    ctx.quadraticCurveTo(-3, -15 + hairBounce * 0.4, -9, -12 + wind * 0.4);
    ctx.lineTo(-14, -9 + wind * 0.6);
    ctx.lineTo(-11, -4);
    ctx.lineTo(-15, -1 - wind * 0.4);
    ctx.quadraticCurveTo(-11, 5, -6, 3);
    ctx.quadraticCurveTo(-5, -5, 2, -10.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Little wispy comb-over tuft on top
    ctx.beginPath();
    ctx.moveTo(2, -10.5);
    ctx.quadraticCurveTo(6, -13 + hairBounce * 0.5, 8.5, -9.5);
    ctx.stroke();
  } else if (investor.hairStyle === 'dalio') {
    // Ray: Full silver-grey swept-back mane with sleek volume
    ctx.beginPath();
    ctx.moveTo(9.2, -5.5);
    ctx.quadraticCurveTo(11, -13, 3, -14.5 + hairBounce * 0.4);
    ctx.quadraticCurveTo(-6, -16 + wind * 0.4, -14, -10 + wind * 0.6);
    ctx.quadraticCurveTo(-15, -3, -11, 3);
    ctx.quadraticCurveTo(-8, 4, -6, 1);
    ctx.quadraticCurveTo(-5, -6, 9.2, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Swept-back silver lines
    ctx.strokeStyle = pal.hairShadow;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(4, -11);
    ctx.quadraticCurveTo(-3, -12, -10, -8);
    ctx.stroke();
  } else if (investor.hairStyle === 'wood') {
    // Cathie: Flowing auburn top waves + side-swept bangs + gold earring!
    ctx.beginPath();
    ctx.moveTo(10, -4.5);
    ctx.quadraticCurveTo(11, -13, 2, -14.5 + hairBounce * 0.4);
    ctx.quadraticCurveTo(-9, -15, -13, -6);
    ctx.quadraticCurveTo(-13, 4, -8, 12 + wind * 0.5);
    ctx.quadraticCurveTo(-5, 9, -5, 1);
    ctx.quadraticCurveTo(-2, -6, 10, -4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold earring glint
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.arc(-4.5, 4.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Michael: Wild messy tousled brown contrarian mop!
    ctx.beginPath();
    ctx.moveTo(9.5, -5);
    ctx.lineTo(11, -11 + hairBounce * 0.4);
    ctx.lineTo(5, -12);
    ctx.lineTo(2, -18 + wind * 0.5 + hairBounce);
    ctx.lineTo(-2, -12);
    ctx.lineTo(-9, -19 - wind * 0.6 + hairBounce);
    ctx.lineTo(-8, -10);
    ctx.lineTo(-16, -12 + wind * 0.8 + hairBounce);
    ctx.lineTo(-11, -4);
    ctx.lineTo(-15, 0 - wind * 0.5);
    ctx.quadraticCurveTo(-10, 4, -6, 2);
    ctx.quadraticCurveTo(-4, -5, 9.5, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

export function renderInvestorPortrait(canvas, investor) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width * 0.52, canvas.height - 5);
  drawInvestorCelShaded(ctx, investor, {
    runCycle: 0.45,
    sliding: false,
    grounded: false,
    time: 0,
    scale: 0.84,
  });
  ctx.restore();
}

export function renderInvestorFaceIcon(canvas, investor, alive = true) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.imageSmoothingEnabled = true;

  if (!alive) {
    ctx.globalAlpha = 0.32;
    ctx.filter = 'grayscale(100%)';
  }

  ctx.fillStyle = alive ? 'rgba(255,255,255,0.08)' : 'rgba(100,116,139,0.12)';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
  ctx.fill();

  const scale = w / 30;
  _drawCelHead(ctx, investor, investor.palette, w * 0.53, h * 0.58, {
    time: 0,
    vy: 0,
    celebrating: false,
    scale,
  });

  ctx.restore();

  if (!alive) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 61, 90, 0.85)';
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
