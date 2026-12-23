// 10 Playable Wall Street Investors — Editorial Cel-Shaded 3/4 Artwork, Expressive Likenesses & Fluid Animations

export const INVESTORS = [
  {
    id: 'intern',
    name: 'Intern',
    title: 'Coffee Runner',
    perkLabel: '+2% Hustle Earnings',
    accent: '#38bdf8',
    cost: 0,
    gender: 'm',
    faceShape: 'youth',
    palette: {
      hair: '#4b3121',
      hairHi: '#755039',
      hairShadow: '#2a1a10',
      skin: '#f8d2b4',
      skinShadow: '#dfa680',
      jacket: '#f1f5f9',      // rumpled white shirt (rolled sleeves!)
      jacketShadow: '#cbd5e1',
      shirt: '#ffffff',
      tie: '#0ea5e9',
      pants: '#334155',
      shoe: '#0f172a',
      glasses: '#38bdf8',
      prop: '#92400e',
    },
    hairStyle: 'intern_messy',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: true,
    hasSuitJacket: false,
    shortSleeves: true,
    underEyeBags: true,
  },
  {
    id: 'retail',
    name: 'Retail',
    title: 'Reddit Ape',
    perkLabel: '+4% Dividends & Close Calls',
    accent: '#22c55e',
    cost: 60000,
    gender: 'm',
    faceShape: 'youth',
    palette: {
      hair: '#3a2315',
      hairHi: '#5e3c26',
      hairShadow: '#20120a',
      skin: '#f5c9a4',
      skinShadow: '#d69d74',
      jacket: '#16a34a',      // bright green ape hoodie
      jacketShadow: '#15803d',
      shirt: '#4ade80',
      tie: '#16a34a',
      pants: '#1e293b',
      shoe: '#f8fafc',
      glasses: '#22c55e',
      prop: '#00e676',
    },
    hairStyle: 'retail_cap',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasSuitJacket: false,
    hoodie: true,
    headphones: true,
    redBandana: true,
    diamondHands: true,
  },
  {
    id: 'quant',
    name: 'Jim',
    title: 'Medallion Quant',
    perkLabel: '+5% Dash & +5% Fever',
    accent: '#06b6d4',
    cost: 220000,
    gender: 'm',
    faceShape: 'mature',
    palette: {
      hair: '#e2e8f0',
      hairHi: '#ffffff',
      hairShadow: '#94a3b8',
      skin: '#f6ceb0',
      skinShadow: '#d7a17d',
      jacket: '#1e293b',      // MIT-professor navy blazer
      jacketShadow: '#0f172a',
      shirt: '#18181b',       // black turtleneck!
      tie: '#06b6d4',
      pants: '#1e293b',
      shoe: '#0a0e17',
      glasses: '#94a3b8',
      prop: '#06b6d4',
    },
    hairStyle: 'simons',
    hasGlasses: true,
    glassesStyle: 'thin_silver',
    hasTie: false,
    hasSuitJacket: true,
    turtleneck: true,
    whiteBeard: true,
  },
  {
    id: 'wood',
    name: 'Cathie',
    title: 'Disruptor',
    perkLabel: '+8% Dash & +8% Bull Rush',
    accent: '#b388ff',
    cost: 650000,
    gender: 'f',
    faceShape: 'refined',
    palette: {
      hair: '#a8512e',        // warm auburn-copper waves
      hairHi: '#d97b4c',
      hairShadow: '#6b2c14',
      skin: '#fad7be',
      skinShadow: '#dfa987',
      jacket: '#3b2866',      // sleek ARK indigo-violet blazer
      jacketShadow: '#231642',
      shirt: '#ffffff',
      tie: '#e879f9',
      pants: '#22173d',
      shoe: '#100b1e',
      glasses: '#ff2448',     // iconic bright RED rectangular frames!
      prop: '#00d4ff',
    },
    hairStyle: 'cathie_waves',
    hasGlasses: true,
    glassesStyle: 'red_rect',
    hasTie: false,
    hasSuitJacket: true,
    lipstick: '#d95b72',
    earring: '#ffd54f',
  },
  {
    id: 'burry',
    name: 'Michael',
    title: 'Big Short',
    perkLabel: '+10% Smash & +8% Bear',
    accent: '#ff3d5a',
    cost: 1600000,
    gender: 'm',
    faceShape: 'angular',
    palette: {
      hair: '#5c3b22',
      hairHi: '#855836',
      hairShadow: '#331e0f',
      skin: '#f3c7a6',
      skinShadow: '#d19b76',
      jacket: '#525b68',      // casual grey short-sleeve tee!
      jacketShadow: '#373e49',
      shirt: '#64748b',
      tie: '#525b68',
      pants: '#273142',
      shoe: '#141923',
      glasses: '#525b68',
      prop: '#00e676',
    },
    hairStyle: 'burry_mop',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasSuitJacket: false,
    shortSleeves: true,
    stubble: true,
    intenseEyes: true,
  },
  {
    id: 'mellody',
    name: 'Mellody',
    title: 'Boardroom Boss',
    perkLabel: '+6% Yield & +6% Gains',
    accent: '#f472b6',
    cost: 3200000,
    gender: 'f',
    faceShape: 'refined',
    palette: {
      hair: '#1a1514',        // rich dark voluminous curls/waves
      hairHi: '#3d3330',
      hairShadow: '#090707',
      skin: '#9c5d30',        // warm rich brown complexion
      skinShadow: '#73401c',
      jacket: '#f8fafc',      // tailored ivory executive blazer!
      jacketShadow: '#cbd5e1',
      shirt: '#ec4899',       // vibrant magenta blouse
      tie: '#f472b6',
      pants: '#1e293b',
      shoe: '#0f172a',
      glasses: '#ffd54f',
      prop: '#ffd54f',
    },
    hairStyle: 'mellody_curls',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasSuitJacket: true,
    lipstick: '#be3455',
    earring: '#ffd54f',
    goldHoop: true,
  },
  {
    id: 'charlie',
    name: 'Charlie',
    title: 'The Partner',
    perkLabel: '+8% Close Call & +7% Yield',
    accent: '#a78bfa',
    cost: 5800000,
    gender: 'm',
    faceShape: 'round_elder',
    palette: {
      hair: '#e2e8f0',
      hairHi: '#ffffff',
      hairShadow: '#94a3b8',
      skin: '#f5cbb0',
      skinShadow: '#d69e7c',
      jacket: '#374151',      // classic charcoal grey suit
      jacketShadow: '#1f2937',
      shirt: '#ffffff',
      tie: '#2563eb',         // royal blue silk tie
      pants: '#1f2937',
      shoe: '#0a0e17',
      glasses: '#451a03',     // iconic super-thick dark tortoiseshell frames!
      prop: '#6366f1',
    },
    hairStyle: 'munger',
    hasGlasses: true,
    glassesStyle: 'thick_tortoise',
    hasTie: true,
    hasSuitJacket: true,
    elderLines: true,
  },
  {
    id: 'nancy',
    name: 'Nancy',
    title: 'Capitol Alpha',
    perkLabel: '+8% Yield & +10% Fever',
    accent: '#34d399',
    cost: 10000000,
    gender: 'f',
    faceShape: 'refined',
    palette: {
      hair: '#6b4428',        // iconic voluminous chestnut Capitol bob!
      hairHi: '#9c6842',
      hairShadow: '#3d2412',
      skin: '#f8d3b8',
      skinShadow: '#daa380',
      jacket: '#f8fafc',      // signature crisp white power blazer!
      jacketShadow: '#cbd5e1',
      shirt: '#ffffff',
      tie: '#f8fafc',
      pants: '#e2e8f0',
      shoe: '#1e293b',
      glasses: '#34d399',
      prop: '#00e676',
    },
    hairStyle: 'nancy_bob',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasSuitJacket: true,
    lipstick: '#dc2626',      // signature red lipstick!
    pearls: true,
    earring: '#ffffff',
  },
  {
    id: 'dalio',
    name: 'Ray',
    title: 'All Weather',
    perkLabel: 'Stop-Loss Shield & +8% Gains',
    accent: '#00d4ff',
    cost: 25000000,
    gender: 'm',
    faceShape: 'angular',
    palette: {
      hair: '#cbd5e1',        // thick swept-back silver lion mane!
      hairHi: '#f8fafc',
      hairShadow: '#7b8fa8',
      skin: '#f2c39e',
      skinShadow: '#cf976d',
      jacket: '#1b2434',      // dark midnight blazer
      jacketShadow: '#0f1622',
      shirt: '#93c5fd',       // open-collar sky-blue dress shirt
      tie: '#60a5fa',
      pants: '#151d2b',
      shoe: '#0a0e17',
      glasses: '#cbd5e1',
      prop: '#f59e0b',
    },
    hairStyle: 'dalio_mane',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasSuitJacket: true,
    openCollar: true,
    elderLines: true,
  },
  {
    id: 'buffett',
    name: 'Warren',
    title: 'The Oracle',
    perkLabel: '+10% Yield, +10% Gains & Shield',
    accent: '#00e676',
    cost: 100000000,
    gender: 'm',
    faceShape: 'round_elder',
    palette: {
      hair: '#f1f5f9',        // iconic high forehead + wispy fluffy white sides!
      hairHi: '#ffffff',
      hairShadow: '#cbd5e1',
      skin: '#f7cfb2',
      skinShadow: '#dea47f',
      jacket: '#1e355c',      // classic Omaha navy suit
      jacketShadow: '#12213b',
      shirt: '#ffffff',
      tie: '#dc2626',         // bright red silk tie
      pants: '#172947',
      shoe: '#0b0f18',
      glasses: '#d4a359',     // large iconic gold double-bridge spectacles!
      prop: '#dc2626',        // Cherry Coke can!
    },
    hairStyle: 'buffett_oracle',
    hasGlasses: true,
    glassesStyle: 'buffett_gold',
    hasTie: true,
    hasSuitJacket: true,
    elderLines: true,
    warmSmile: true,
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
    gender: 'm',
    faceShape: 'youth',
    palette: {
      hair: '#e2f8ff',
      hairHi: '#ffffff',
      hairShadow: '#7dd3fc',
      skin: '#e2f8ff',
      skinShadow: '#93c5fd',
      jacket: '#d8f3ff',
      jacketShadow: '#7dd3fc',
      shirt: '#ffffff',
      tie: '#00e676',
      pants: '#7dd3fc',
      shoe: '#0a0f1d',
      glasses: '#00e676',
      prop: '#00e676',
    },
    hairStyle: 'ghost',
    hasGlasses: false,
    hasTie: true,
    hasSuitJacket: false,
  },
];

export function getInvestorById(id) {
  return INVESTORS.find((inv) => inv.id === id) || INVESTORS[0];
}

const INK = '#0a0f1d';

/**
 * Draws an expressive, detailed 3/4 Editorial Cel-Shaded Wall Street Legend.
 * Anchor (0, 0) is bottom-center (feet). Height ~74px at scale=1.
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

  if (investor.isGhost) {
    drawGhostCharacter(ctx, { runCycle, sliding, grounded, vy, time, dashing, celebrating, scale, silhouette: false, floating: false });
    return;
  }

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

  // Dynamic articulated stride & upper-body follow-through
  let strideBack, strideFront, kneeBack, kneeFront, armBack, armFront;
  if (celebrating) {
    const cheer = Math.sin(time * 14) * 0.16;
    strideBack = -0.22;
    strideFront = 0.22;
    kneeBack = 0.18;
    kneeFront = 0.18;
    armBack = -2.65 + cheer;
    armFront = -2.8 - cheer;
  } else if (dashing) {
    strideBack = -0.95;
    strideFront = 0.7;
    kneeBack = 0.35;
    kneeFront = 0.95;
    armBack = -1.3;
    armFront = -0.95;
  } else if (!grounded) {
    const rising = vy < 0;
    strideBack = rising ? -0.62 : -0.32;
    strideFront = rising ? 0.88 : 0.48;
    kneeBack = rising ? 0.9 : 0.35;
    kneeFront = rising ? 1.1 : 0.35;
    armBack = rising ? -1.4 : -0.8;
    armFront = rising ? -1.1 : -0.4;
  } else {
    const s = Math.sin(runCycle);
    const c = Math.cos(runCycle);
    strideBack = -s * 0.78;
    strideFront = s * 0.78;
    kneeBack = Math.max(0.08, c * 0.92);
    kneeFront = Math.max(0.08, -c * 0.92);
    armBack = -s * 0.82;
    armFront = s * 0.72 + 0.22;
  }

  // Soft ground shadow
  if (grounded) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 19, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Signature Heroic Rim Aura (gives every Wall Street Legend the bold star-power pop of Ghost!)
  ctx.save();
  ctx.globalAlpha = investor.id === 'buffett' ? 0.24 : 0.14;
  ctx.fillStyle = investor.accent;
  ctx.beginPath();
  ctx.ellipse(1, -44, 24, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle floating gold sparkles for the $100M Oracle (Warren Buffett)!
  if (investor.id === 'buffett') {
    ctx.save();
    ctx.fillStyle = '#ffd54f';
    for (let s = 0; s < 3; s++) {
      const a = time * 2.4 + s * 2.1;
      const sx = Math.cos(a) * 23;
      const sy = -48 + Math.sin(a * 1.3) * 18;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 1. Back Leg & Back Arm (chunkier arcade-hero silhouette)
  _drawLeg(ctx, -4, -21, strideBack, kneeBack, pal.jacketShadow, pal.shoe, investor.id === 'retail' || investor.id === 'burry');
  _drawArm(ctx, -6, -40, armBack, investor.shortSleeves ? pal.skinShadow : pal.jacketShadow, pal.skinShadow, false, investor, time);

  // 2. Fluttering Coat Tail or Iconic Red Bandana Tails behind torso!
  if (investor.hasSuitJacket) {
    const tailFlap = Math.sin(time * 20) * 3.2 + (grounded ? 0 : Math.max(-5, Math.min(5, -vy * 0.008)));
    ctx.fillStyle = pal.jacketShadow;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-9, -28);
    ctx.quadraticCurveTo(-18, -22 + tailFlap, -22, -16 + tailFlap);
    ctx.lineTo(-10, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // 3. Front Leg
  _drawLeg(ctx, 4, -21, strideFront, kneeFront, pal.pants, pal.shoe, investor.id === 'retail' || investor.id === 'burry');

  // 4. Chunky Stylized Hero Torso
  _drawTorso(ctx, investor, pal, time);

  // 5. Front Arm + Oversized Recognizable Prop
  _drawArm(ctx, 6, -39, armFront, investor.shortSleeves ? pal.skin : pal.jacket, pal.skin, true, investor, time);

  // 6. BIG Expressive Arcade-Cartoon Head (45% larger for instant unmistakable charisma!)
  const headBob = grounded ? Math.sin(runCycle * 2) * 1.1 : 0;
  _drawSculptedHead(ctx, investor, pal, 2, -55 + headBob, {
    time,
    vy,
    dashing,
    celebrating,
    scale: 1.32,
  });

  ctx.restore();
}

function _drawTorso(ctx, investor, pal, time) {
  ctx.save();
  // Bold chibi-hero torso silhouette (compact & chunky like Brawl Stars / Jetpack Joyride!)
  const topW = investor.gender === 'f' ? 11.5 : investor.faceShape === 'round_elder' ? 14.2 : 12.8;
  const botW = investor.gender === 'f' ? 10.5 : investor.faceShape === 'round_elder' ? 13.8 : 11.8;

  ctx.beginPath();
  ctx.moveTo(-topW, -42);
  ctx.quadraticCurveTo(0, -45, topW, -42);
  ctx.lineTo(botW, -20);
  ctx.quadraticCurveTo(0, -18, -botW, -20);
  ctx.closePath();
  ctx.fillStyle = pal.jacket;
  ctx.fill();

  // Crisp 2-tone cel shadow + glossy right rim highlight
  ctx.save();
  ctx.clip();
  ctx.fillStyle = pal.jacketShadow;
  ctx.fillRect(-topW - 2, -46, topW * 0.72, 30);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(topW - 4, -44, 4, 26);
  ctx.restore();

  ctx.lineWidth = 2.6;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Shirt V-neck + Suit Lapels
  if (investor.hasSuitJacket) {
    ctx.fillStyle = pal.shirt;
    ctx.beginPath();
    ctx.moveTo(-4.5, -43);
    ctx.lineTo(7, -43);
    ctx.lineTo(2.2, -27);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Bold Suit Lapel notch lines (with glowing cyan trim for Cathie!)
    ctx.strokeStyle = investor.id === 'wood' ? '#00e5ff' : INK;
    ctx.lineWidth = investor.id === 'wood' ? 2.0 : 1.7;
    ctx.beginPath();
    ctx.moveTo(-6.5, -42);
    ctx.lineTo(-3.2, -35);
    ctx.lineTo(1.8, -27);
    ctx.moveTo(8.5, -42);
    ctx.lineTo(7, -35);
    ctx.lineTo(2.8, -27);
    ctx.stroke();

    // Gold lapel pin / buttons (Warren, Ray, Nancy, Mellody)
    ctx.fillStyle = investor.id === 'nancy' || investor.id === 'mellody' || investor.id === 'buffett' || investor.id === 'dalio' ? '#ffd54f' : INK;
    ctx.beginPath();
    ctx.arc(2.2, -24.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    if (investor.id === 'dalio') {
      // Gold All-Weather medallion pin on lapel!
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(-5, -36, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Open-collar Ray Dalio shirt flaps
    if (investor.openCollar) {
      ctx.fillStyle = pal.shirt;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-4.5, -43);
      ctx.lineTo(-7.5, -38);
      ctx.lineTo(-1, -39);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (investor.hoodie) {
    // Retail Ape Hoodie: Glowing Diamond Chest Emblem + white cords + neon headphones!
    ctx.fillStyle = '#00e5ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(2.5, -35);
    ctx.lineTo(7, -30);
    ctx.lineTo(2.5, -24.5);
    ctx.lineTo(-2, -30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-2, -41);
    ctx.lineTo(-3, -33);
    ctx.moveTo(6, -41);
    ctx.lineTo(7, -33);
    ctx.stroke();

    if (investor.headphones) {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#00e676';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(-6, -40, 4.0, 0, Math.PI * 2);
      ctx.arc(8, -40, 4.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (investor.id === 'intern') {
    // Intern blue lanyard & Wall Street visitor badge!
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-3.5, -43);
    ctx.lineTo(1.5, -31);
    ctx.lineTo(6, -43);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillRect(-2, -31, 7.5, 8.5);
    ctx.strokeRect(-2, -31, 7.5, 8.5);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(-0.4, -29.5, 4.2, 2.8);
  } else {
    // Michael Burry casual dark rock-contrarian tee with bold "-100%" short graphic!
    ctx.strokeStyle = pal.jacketShadow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(2, -42, 6, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.fillStyle = '#ff3d5a';
    ctx.fillRect(-3.5, -33, 9.5, 3);
  }

  // Nancy Pelosi's iconic oversized gleaming Pearl Necklace!
  if (investor.pearls) {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    const pts = [[-5.2, -41.5], [-2, -38.8], [1.8, -38], [5.4, -38.8], [8.2, -41.2]];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Dramatic Flowing Silk Tie (Warren, Charlie, Intern)
  if (investor.hasTie) {
    const wave = Math.sin(time * 22) * 5;
    ctx.fillStyle = pal.tie;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.roundRect(0.2, -42.5, 5.2, 4.5, 1.8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2.4, -39);
    ctx.quadraticCurveTo(-8, -34 + wave * 0.4, -24, -27 + wave);
    ctx.lineTo(-20, -21 + wave);
    ctx.quadraticCurveTo(-6, -28 + wave * 0.4, 4.8, -36.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function _drawSlidingCel(ctx, investor, pal, time) {
  ctx.save();
  ctx.translate(0, -4);

  // Extended leg + shoe
  ctx.fillStyle = pal.pants;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-4, -12, 30, 9.5, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = pal.shoe;
  ctx.beginPath();
  ctx.roundRect(23, -13, 11, 10, 3);
  ctx.fill();
  ctx.stroke();

  // Reclined torso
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

  _drawSculptedHead(ctx, investor, pal, -20, -25, { time, vy: 0, dashing: true, celebrating: false, scale: 0.92 });
  ctx.restore();
}

function _drawLeg(ctx, ox, oy, hipAngle, kneeBend, pantsColor, shoeColor, isSneaker) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(hipAngle);

  ctx.fillStyle = pantsColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(-4, -1, 8, 13.5, 3.8);
  ctx.fill();
  ctx.stroke();

  ctx.translate(0, 11);
  ctx.rotate(kneeBend);
  ctx.beginPath();
  ctx.roundRect(-3.6, -1, 7.2, 12.5, 3.2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.roundRect(-3, 10, 12, 5.8, 2.8);
  ctx.fill();
  ctx.stroke();

  if (isSneaker) {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-2, 13.5, 10, 2);
  }

  ctx.restore();
}

function _drawArm(ctx, ox, oy, angle, sleeveColor, skinColor, showProp, investor, time) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(angle);

  // Upper arm / sleeve
  ctx.fillStyle = sleeveColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(-3.4, -1, 6.8, 15.5, 3.2);
  ctx.fill();
  ctx.stroke();

  // Short-sleeve cuff line for Michael & Intern
  if (investor.shortSleeves) {
    ctx.fillStyle = investor.palette.jacket;
    ctx.beginPath();
    ctx.roundRect(-3.8, -1, 7.6, 7, 2.5);
    ctx.fill();
    ctx.stroke();
  }

  // Hand (or Glowing Diamond Hands Fist for Retail Ape!)
  if (showProp && investor.diamondHands) {
    ctx.fillStyle = 'rgba(0, 229, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(1, 16, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7df9ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(1, 9);
    ctx.lineTo(7, 15);
    ctx.lineTo(1, 22);
    ctx.lineTo(-5, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(0.5, 15.5, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Iconic Character Props!
  if (showProp && !investor.diamondHands) {
    const id = investor.id;
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = INK;
    if (id === 'intern') {
      // Takeout coffee cup + curling steam!
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(1, 10, 7.5, 10.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.fillRect(1.5, 13.5, 6.5, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0.2, 9.2, 9, 2.4);
      ctx.strokeRect(0.2, 9.2, 9, 2.4);
      // Animated steam wisp
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.4;
      const sw = Math.sin(time * 9) * 1.8;
      ctx.beginPath();
      ctx.moveTo(4.5, 8);
      ctx.quadraticCurveTo(4.5 + sw, 4.5, 4.5 - sw, 1.5);
      ctx.stroke();
    } else if (id === 'buffett') {
      // Iconic Red Cherry Coke Can!
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.roundRect(1, 10, 7.2, 10.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(1.6, 14, 6, 2.4);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(1.4, 10, 6.4, 2);
    } else if (id === 'nancy') {
      // Glowing Green NVDA CALLS Option Sheet!
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(0.5, 9, 9.5, 12, 1.8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      ctx.fillRect(2, 11.5, 6.5, 3);
      ctx.fillRect(2, 16, 4.8, 2);
    } else if (id === 'dalio' || id === 'charlie') {
      // Hardcover book (Principles / Poor Charlie's Almanack)
      ctx.fillStyle = investor.palette.prop;
      ctx.beginPath();
      ctx.roundRect(0.5, 9, 9, 12, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2.5, 11.5, 5, 2.5);
    } else {
      // Glowing ARK Tablet / Medallion Terminal / Trading Phone
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(0.5, 9, 8.5, 11.5, 2.2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = investor.palette.prop;
      ctx.fillRect(2, 10.8, 5.5, 8);
    }
  }

  ctx.restore();
}

/**
 * Draws a rich, sculpted 3/4 editorial cartoon head with BOTH eyes, distinct jawline,
 * sculpted nose, recognizable hair/beard/glasses/earrings & dynamic facial expressions!
 */
function _drawSculptedHead(ctx, investor, pal, hx, hy, { time = 0, vy = 0, dashing = false, celebrating = false, scale = 1 }) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(scale, scale);

  const wind = Math.sin(time * 20) * 2.2;
  const hairBounce = Math.max(-3.0, Math.min(3.0, vy * 0.005));

  // --- 1. Back Hair Layer (for long/voluminous female hairstyles) ---
  if (investor.hairStyle === 'cathie_waves') {
    ctx.fillStyle = pal.hairShadow;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-6, -10);
    ctx.quadraticCurveTo(-21, 0 + wind * 0.6, -19, 18 + wind * 0.5);
    ctx.quadraticCurveTo(-10, 20, -4, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (investor.hairStyle === 'mellody_curls') {
    ctx.fillStyle = pal.hairShadow;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    for (const [cx, cy, r] of [[-12, -2, 6.5], [-14, 6, 6.5], [-11, 13, 6], [-5, 14, 5.5]]) {
      ctx.beginPath();
      ctx.arc(cx, cy + wind * 0.25, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (investor.hairStyle === 'nancy_bob') {
    ctx.fillStyle = pal.hairShadow;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-7, -9);
    ctx.quadraticCurveTo(-18, 0, -15, 10 + wind * 0.25);
    ctx.quadraticCurveTo(-9, 13, -4, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // --- 2. Neck ---
  ctx.fillStyle = pal.skinShadow;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.fillRect(-4, 8, 8, 6);
  ctx.strokeRect(-4, 8, 8, 6);

  // --- 3. Sculpted Head / Jawline (unique per faceShape!) ---
  ctx.beginPath();
  if (investor.faceShape === 'round_elder') {
    // Warren & Charlie: warm, fuller jowls & distinguished forehead
    ctx.moveTo(-11, -3);
    ctx.bezierCurveTo(-12, -14, 10, -15, 12, -3);
    ctx.bezierCurveTo(13.5, 6, 9, 13, 1, 13);
    ctx.bezierCurveTo(-8, 13, -12, 7, -11, -3);
  } else if (investor.faceShape === 'angular') {
    // Ray Dalio & Michael Burry: strong sculpted jaw
    ctx.moveTo(-10.5, -3);
    ctx.bezierCurveTo(-11, -13.5, 10, -14, 11.5, -2.5);
    ctx.lineTo(10.5, 6.5);
    ctx.lineTo(4, 12.2);
    ctx.lineTo(-4.5, 11.5);
    ctx.quadraticCurveTo(-11, 7, -10.5, -3);
  } else if (investor.faceShape === 'refined') {
    // Cathie, Mellody, Nancy: refined cheekbones & tapered chin
    ctx.moveTo(-10, -3);
    ctx.bezierCurveTo(-10.5, -13.5, 10, -13.5, 11, -2.5);
    ctx.quadraticCurveTo(11, 6, 3, 11.8);
    ctx.quadraticCurveTo(-5, 11.5, -10, 4);
    ctx.closePath();
  } else {
    // Intern & Retail: energetic youthful cartoon oval
    ctx.ellipse(0.5, -0.5, 11, 11.8, 0, 0, Math.PI * 2);
  }
  ctx.fillStyle = pal.skin;
  ctx.fill();

  // Cel-Shaded Face Shadow + Beard / Stubble / Cheek Blush
  ctx.save();
  ctx.clip();
  // Soft-hard shadow on left side of face
  ctx.fillStyle = pal.skinShadow;
  ctx.beginPath();
  ctx.ellipse(-6.5, 2, 7.5, 12.5, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Michael Burry's distinct stubble beard!
  if (investor.stubble) {
    ctx.fillStyle = 'rgba(65, 42, 26, 0.34)';
    ctx.beginPath();
    ctx.ellipse(2.5, 8.5, 9.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Jim Simons's distinguished trimmed white beard!
  if (investor.whiteBeard) {
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.ellipse(2.5, 9.5, 10.2, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Rosy warm cheeks
  if (investor.warmSmile || investor.gender === 'f') {
    ctx.fillStyle = investor.id === 'mellody' ? 'rgba(244, 114, 182, 0.24)' : 'rgba(255, 105, 135, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 3.2, 2.8, 1.5, 0, 0, Math.PI * 2);
    ctx.ellipse(9.2, 2.8, 2.0, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // --- 4. Ear (+ Earrings for Cathie, Mellody, Nancy!) ---
  ctx.fillStyle = pal.skin;
  ctx.beginPath();
  ctx.arc(-9.2, 1.2, 3.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.stroke();

  if (investor.goldHoop) {
    ctx.strokeStyle = '#ffd54f';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.arc(-9.5, 5.2, 2.8, 0, Math.PI * 2);
    ctx.stroke();
  } else if (investor.earring) {
    ctx.fillStyle = investor.earring;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-9.2, 4.4, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // --- 5. BIG Glossy Arcade-Cartoon Eyes in 3/4 Perspective! ---
  const panicked = vy > 480;
  const eyeH = investor.intenseEyes && !panicked ? 2.6 : panicked ? 4.4 : 3.9;

  // Under-eye caffeinated tiredness lines for Intern + comic sweat drop!
  if (investor.underEyeBags) {
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(1.2, 2.2, 3.0, 0.2, Math.PI - 0.2);
    ctx.arc(8.6, 2.2, 2.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Little animated blue cartoon sweat drop on temple!
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6.2, -7.2);
    ctx.quadraticCurveTo(-4.2, -3.4, -6.2, -2.5);
    ctx.quadraticCurveTo(-8.2, -3.4, -6.2, -7.2);
    ctx.fill();
    ctx.stroke();
  }

  // Left eye (closer to viewer) & Right eye (3/4 far side) — BIG & EXPRESSIVE!
  const eyes = [
    { x: 1.2, rx: 3.3, ry: eyeH },
    { x: 8.7, rx: 2.7, ry: eyeH * 0.96 },
  ];
  const irisColor =
    investor.id === 'wood'
      ? '#7c3aed'
      : investor.id === 'buffett'
      ? '#0284c7'
      : investor.id === 'burry'
      ? '#dc2626'
      : investor.id === 'nancy' || investor.id === 'dalio'
      ? '#0f766e'
      : '#1e293b';

  for (const e of eyes) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(e.x, -1.6, e.rx, e.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Vibrant iris ring
    ctx.fillStyle = irisColor;
    ctx.beginPath();
    ctx.arc(e.x + 0.75, -1.5, investor.id === 'intern' ? 1.5 : 2.05, 0, Math.PI * 2);
    ctx.fill();

    // Deep glossy pupil
    ctx.fillStyle = '#060a12';
    ctx.beginPath();
    ctx.arc(e.x + 0.85, -1.5, investor.id === 'intern' ? 0.9 : 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Big Pixar/Anime upper white catchlight + secondary sparkle!
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(e.x + 1.35, -2.5, 0.9, 0, Math.PI * 2);
    ctx.arc(e.x - 0.1, -0.5, 0.42, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bold stylish eyelashes for female legends
  if (investor.gender === 'f') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-1.8, -4.0);
    ctx.lineTo(-3.6, -5.2);
    ctx.moveTo(10.8, -4.0);
    ctx.lineTo(12.4, -5.0);
    ctx.stroke();
  }

  // --- 6. Sculpted 3/4 Nose ---
  ctx.fillStyle = pal.skinShadow;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (investor.faceShape === 'round_elder') {
    ctx.moveTo(5.2, -1.5);
    ctx.quadraticCurveTo(8.5, 1.5, 5.2, 3.2);
  } else {
    ctx.moveTo(5.4, -1.5);
    ctx.lineTo(7.4, 1.8);
    ctx.lineTo(4.8, 2.6);
  }
  ctx.stroke();

  // --- 7. Eyebrows (expressive per character!) ---
  ctx.strokeStyle = investor.hairStyle === 'buffett_oracle' || investor.hairStyle === 'munger' ? '#94a3b8' : pal.hairShadow;
  ctx.lineWidth = investor.id === 'dalio' ? 2.4 : 1.9;
  ctx.beginPath();
  if (investor.intenseEyes || dashing) {
    // Focused furrowed brows (Burry / Dash)
    ctx.moveTo(-1.8, -6.2);
    ctx.lineTo(4.2, -4.8);
    ctx.moveTo(6.4, -4.8);
    ctx.lineTo(11.2, -6.0);
  } else if (investor.warmSmile || celebrating) {
    // Warm cheerful arched brows (Warren / Victory)
    ctx.moveTo(-1.8, -5.8);
    ctx.quadraticCurveTo(1.4, -7.8, 4.2, -5.8);
    ctx.moveTo(6.4, -5.8);
    ctx.quadraticCurveTo(8.6, -7.6, 10.8, -5.8);
  } else {
    ctx.moveTo(-1.8, -5.8);
    ctx.lineTo(4.0, -5.6);
    ctx.moveTo(6.4, -5.6);
    ctx.lineTo(10.8, -5.8);
  }
  ctx.stroke();

  // --- 8. Signature Two-Lens Glasses! ---
  if (investor.hasGlasses) {
    ctx.save();
    ctx.strokeStyle = pal.glasses;
    if (investor.glassesStyle === 'buffett_gold') {
      // Warren's iconic large gold double-bridge aviator/round glasses!
      ctx.fillStyle = 'rgba(186, 230, 253, 0.18)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.roundRect(-2.4, -5.4, 7.6, 6.8, 3);
      ctx.roundRect(6.0, -5.4, 6.2, 6.8, 2.8);
      ctx.fill();
      ctx.stroke();
      // Double bridge + temple arm
      ctx.beginPath();
      ctx.moveTo(5.2, -3.5);
      ctx.lineTo(6.2, -3.5);
      ctx.moveTo(5.2, -1.8);
      ctx.lineTo(6.2, -1.8);
      ctx.moveTo(-2.4, -2.5);
      ctx.lineTo(-9.0, -1.5);
      ctx.stroke();
    } else if (investor.glassesStyle === 'thick_tortoise') {
      // Charlie Munger's unmistakable thick rectangular tortoiseshell frames!
      ctx.fillStyle = 'rgba(219, 234, 254, 0.22)';
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.roundRect(-2.6, -5.4, 7.8, 6.8, 1.8);
      ctx.roundRect(5.8, -5.4, 6.4, 6.8, 1.8);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5.0, -2.4);
      ctx.lineTo(6.0, -2.4);
      ctx.moveTo(-2.6, -2.4);
      ctx.lineTo(-9.0, -1.5);
      ctx.stroke();
    } else if (investor.glassesStyle === 'red_rect') {
      // Cathie Wood's signature oversized bright RED designer frames + glossy diagonal lens shine!
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-2.8, -5.4, 8.0, 6.6, 2.0);
      ctx.roundRect(5.6, -5.4, 6.6, 6.6, 2.0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.72)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-1.2, -4.2); ctx.lineTo(0.8, -0.5);
      ctx.moveTo(7.2, -4.2); ctx.lineTo(9.0, -0.5);
      ctx.stroke();
      ctx.strokeStyle = pal.glasses;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(5.0, -2.2);
      ctx.lineTo(5.8, -2.2);
      ctx.moveTo(-2.8, -2.2);
      ctx.lineTo(-9.0, -1.5);
      ctx.stroke();
    } else if (investor.glassesStyle === 'thin_silver') {
      // Jim Simons's round silver wire frames with glowing cyan quant-matrix lens gleam!
      ctx.fillStyle = 'rgba(0, 229, 255, 0.24)';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(1.2, -1.6, 4.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8.7, -1.6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5.3, -1.6);
      ctx.lineTo(5.8, -1.6);
      ctx.moveTo(-2.9, -1.6);
      ctx.lineTo(-9.0, -1.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 9. Expressive Mouth (Warm Smile, Red Lipstick, Focused Line, or Victory Cheer!) ---
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = INK;
  if (panicked) {
    ctx.fillStyle = '#5c1420';
    ctx.beginPath();
    ctx.ellipse(4.8, 6.8, 2.6, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (celebrating || investor.warmSmile) {
    // Big bright toothy smile (Warren & Victory!)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(4.8, 5.2, 4.2, 0.08, Math.PI - 0.08);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (investor.lipstick) {
    // Stylish sculpted smiling lips (Nancy, Cathie, Mellody)
    ctx.fillStyle = investor.lipstick;
    ctx.beginPath();
    ctx.ellipse(4.8, 6.2, 3.4, 1.8, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(3.2, 5.7, 3.2, 1.1);
  } else if (investor.intenseEyes || investor.id === 'charlie') {
    // Determined straight smirk (Burry / Munger)
    ctx.beginPath();
    ctx.moveTo(1.8, 6.6);
    ctx.quadraticCurveTo(5.0, 6.0, 7.8, 6.4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(4.6, 5.2, 3.2, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

  // --- 10. Distinct Iconic Hairstyles (Front Layer with Cel Highlight!) ---
  ctx.fillStyle = pal.hair;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;

  switch (investor.hairStyle) {
    case 'buffett_oracle': {
      // Warren Buffett: Iconic broad forehead + fluffy white side/back hair & light wispy strands!
      ctx.beginPath();
      ctx.moveTo(-2, -12.5);
      ctx.quadraticCurveTo(-9, -15 + hairBounce * 0.3, -13, -8 + wind * 0.3);
      ctx.quadraticCurveTo(-16, -2 + wind * 0.4, -12, 4);
      ctx.quadraticCurveTo(-8, 4, -7, -2);
      ctx.quadraticCurveTo(-6, -8, -2, -12.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gentle combed white wisp on crown
      ctx.strokeStyle = pal.hairShadow;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-2, -12.2);
      ctx.quadraticCurveTo(4, -14.2 + hairBounce * 0.25, 9, -10.5);
      ctx.stroke();
      break;
    }
    case 'munger': {
      // Charlie Munger: Neat white executive side hair & clean balding dome
      ctx.beginPath();
      ctx.moveTo(-3, -12);
      ctx.quadraticCurveTo(-11, -13, -12.5, -5);
      ctx.quadraticCurveTo(-13, 2, -9.5, 4);
      ctx.quadraticCurveTo(-7, 2, -7.5, -4);
      ctx.quadraticCurveTo(-7, -9, -3, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'dalio_mane': {
      // Ray Dalio: Thick swept-back silver-grey lion mane with waves!
      ctx.beginPath();
      ctx.moveTo(10.5, -7.5);
      ctx.quadraticCurveTo(11, -16, 1, -17.5 + hairBounce * 0.3);
      ctx.quadraticCurveTo(-10, -18.5 + wind * 0.3, -16, -10 + wind * 0.5);
      ctx.quadraticCurveTo(-17, -1, -11, 4.5);
      ctx.quadraticCurveTo(-7.5, 3, -7.5, -4);
      ctx.quadraticCurveTo(-5, -10, 10.5, -7.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = pal.hairHi;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(6, -12.5);
      ctx.quadraticCurveTo(-3, -14, -11, -9);
      ctx.stroke();
      break;
    }
    case 'simons': {
      // Jim Simons: Soft academic silver hair swept slightly sideways
      ctx.beginPath();
      ctx.moveTo(10, -8);
      ctx.quadraticCurveTo(9, -15.5, 0, -16.5 + hairBounce * 0.3);
      ctx.quadraticCurveTo(-10, -16.5, -13.5, -8);
      ctx.quadraticCurveTo(-14, 0, -10, 3.5);
      ctx.quadraticCurveTo(-7, 1, -7.5, -5);
      ctx.quadraticCurveTo(-3, -10, 10, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'nancy_bob': {
      // Nancy Pelosi: Iconic voluminous sculpted Capitol chestnut bob!
      ctx.beginPath();
      ctx.moveTo(10.5, -7);
      ctx.quadraticCurveTo(11, -16.5, 0, -17.5 + hairBounce * 0.25);
      ctx.quadraticCurveTo(-12, -17.5, -15.5, -6);
      ctx.quadraticCurveTo(-16.5, 5, -9, 9.5 + wind * 0.2);
      ctx.quadraticCurveTo(-5.5, 6, -6, -2);
      ctx.quadraticCurveTo(-3, -9.5, 10.5, -7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glossy highlight arc
      ctx.strokeStyle = pal.hairHi;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-7, -13);
      ctx.quadraticCurveTo(1, -15, 7, -11);
      ctx.stroke();
      break;
    }
    case 'cathie_waves': {
      // Cathie Wood: Layered copper-auburn sweeping bangs & flowing side waves!
      ctx.beginPath();
      ctx.moveTo(10.5, -7);
      ctx.quadraticCurveTo(11, -16, 1, -17 + hairBounce * 0.3);
      ctx.quadraticCurveTo(-11, -17, -14.5, -6);
      ctx.quadraticCurveTo(-15, 7, -9, 15 + wind * 0.45);
      ctx.quadraticCurveTo(-5.5, 10, -6.5, -1);
      ctx.quadraticCurveTo(-3, -9, 10.5, -7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = pal.hairHi;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-6, -12.5);
      ctx.quadraticCurveTo(2, -14.5, 7.5, -10.5);
      ctx.stroke();
      break;
    }
    case 'mellody_curls': {
      // Mellody Hobson: Rich voluminous dark executive waves/curls!
      ctx.beginPath();
      ctx.arc(-5, -12, 7.5, 0, Math.PI * 2);
      ctx.arc(3, -13.5, 6.8, 0, Math.PI * 2);
      ctx.arc(-11, -7.5, 6.8, 0, Math.PI * 2);
      ctx.arc(9, -10.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = pal.hairHi;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(2, -14, 3.8, Math.PI * 1.1, Math.PI * 1.8);
      ctx.stroke();
      break;
    }
    case 'retail_cap': {
      // Retail Ape: Iconic Roaring-Kitty RED headband with fluttering twin tails + backwards cap!
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -6.5, 11.4, Math.PI * 0.96, Math.PI * 2.04);
      ctx.lineTo(11.2, -6.5);
      ctx.lineTo(-19.5, -6.5); // backwards brim
      ctx.lineTo(-17.5, -10.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Fluttering red headband ribbons streaming behind!
      ctx.fillStyle = '#ff1744';
      ctx.beginPath();
      ctx.moveTo(-9.5, -7.2);
      ctx.quadraticCurveTo(-18, -11 + wind * 0.6, -24, -6 + wind);
      ctx.lineTo(-22, -2.5 + wind);
      ctx.quadraticCurveTo(-15, -6.5 + wind * 0.4, -9.5, -5.0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crisp cyan diamond emblem on cap
      ctx.fillStyle = '#7df9ff';
      ctx.beginPath();
      ctx.moveTo(2.5, -15);
      ctx.lineTo(5.5, -11.8);
      ctx.lineTo(2.5, -8.8);
      ctx.lineTo(-0.5, -11.8);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'burry_mop': {
      // Michael Burry: Tousled brown contrarian mop with side fringe over forehead
      ctx.beginPath();
      ctx.moveTo(11, -6.5);
      ctx.quadraticCurveTo(11, -15, 2, -16.5 + hairBounce * 0.35);
      ctx.lineTo(-2, -14);
      ctx.lineTo(-8, -18.5 + wind * 0.3 + hairBounce);
      ctx.lineTo(-11, -11);
      ctx.lineTo(-16, -11 + wind * 0.5);
      ctx.quadraticCurveTo(-14, -2, -9.5, 2);
      ctx.quadraticCurveTo(-7, -5, -4, -8);
      ctx.quadraticCurveTo(4, -7.5, 11, -6.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    default: {
      // Intern: Wild, windblown caffeinated Wall Street spikes!
      ctx.beginPath();
      ctx.moveTo(10.5, -7);
      ctx.lineTo(12, -13 + hairBounce * 0.4);
      ctx.lineTo(6, -13.5);
      ctx.lineTo(3, -20.5 + wind * 0.5 + hairBounce);
      ctx.lineTo(-2, -13.5);
      ctx.lineTo(-9.5, -21 - wind * 0.6 + hairBounce);
      ctx.lineTo(-9, -11.5);
      ctx.lineTo(-18, -13.5 + wind * 0.8 + hairBounce);
      ctx.lineTo(-12, -5.5);
      ctx.lineTo(-16, -1 - wind * 0.4);
      ctx.quadraticCurveTo(-10, 4, -7, 1.5);
      ctx.quadraticCurveTo(-4, -8, 10.5, -7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

export function drawGhostCharacter(ctx, opts = {}) {
  const {
    runCycle = 0,
    sliding = false,
    grounded = true,
    vy = 0,
    time = 0,
    dashing = false,
    scale = 1,
    silhouette = false,
    alpha = 1,
    floating = false,
  } = opts;
  const hover = floating ? Math.sin(time * 4.5) * 4.5 : grounded ? Math.abs(Math.sin(runCycle)) * -2.5 : 0;
  const wave = Math.sin(time * (floating ? 9 : 13)) * 3.2;

  ctx.save();
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Playable unlocked Ghost RUNS on the candles with crisp Wall Street legs & sneakers!
  // Racing Ghost rival (floating=true) floats smoothly through the air with zero legs!
  if (!floating && !silhouette) {
    if (grounded && !sliding) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, -1, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!sliding) {
      const s = grounded ? Math.sin(runCycle) : vy < 0 ? 0.65 : 0.35;
      const c = grounded ? Math.cos(runCycle) : 0.45;
      _drawLeg(ctx, -3.5, -20, -s * 0.72, Math.max(0.08, c * 0.8), '#0f172a', '#00e676', true);
      _drawLeg(ctx, 3.5, -20, s * 0.72, Math.max(0.08, -c * 0.8), '#1e293b', '#f8fafc', true);
    }
  }

  if (sliding) {
    ctx.translate(0, -14);
    ctx.rotate(-0.42);
  } else {
    ctx.translate(0, (floating ? -6 : -14) + hover);
    if (floating) ctx.rotate(0.14);
    else if (dashing) ctx.rotate(0.18);
  }

  // Soft spectral halo + gentle trailing wisps when floating in Ghost Mode
  if (!silhouette) {
    ctx.fillStyle = 'rgba(0, 230, 118, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, -30, 26, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    if (floating) {
      ctx.fillStyle = 'rgba(125, 211, 252, 0.28)';
      for (let wIdx = 1; wIdx <= 3; wIdx++) {
        const wy = -26 + Math.sin(time * 6 - wIdx * 0.9) * 5;
        ctx.beginPath();
        ctx.arc(-18 - wIdx * 11, wy, Math.max(2.5, 9 - wIdx * 2), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Classic wavy ghost sheet silhouette!
  ctx.beginPath();
  ctx.moveTo(-20, -24);
  ctx.bezierCurveTo(-22, -62, 22, -62, 20, -24);
  ctx.lineTo(22, -4 + wave * 0.4);
  ctx.quadraticCurveTo(14, 6 - wave * 0.5, 7, -3);
  ctx.quadraticCurveTo(0, 7 + wave * 0.6, -7, -3);
  ctx.quadraticCurveTo(-15, 6 - wave * 0.5, -22, -4);
  ctx.closePath();

  if (silhouette) {
    ctx.fillStyle = '#070b12';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Big bold '?' question mark inside black ghost silhouette!
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '900 28px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, -29);
    ctx.restore();
    return;
  }

  // Translucent spectral icy-white ghost body with cel-shade rim
  const gGrad = ctx.createLinearGradient(-18, -58, 18, 2);
  gGrad.addColorStop(0, '#f8feff');
  gGrad.addColorStop(0.65, '#c7f2ff');
  gGrad.addColorStop(1, '#7dd3fc');
  ctx.fillStyle = gGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.fillRect(-24, -62, 16, 74);
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Little floating ghost arms
  ctx.fillStyle = '#e0f7ff';
  ctx.beginPath();
  ctx.ellipse(17, -25, 7, 4.5, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wall Street Green Silk Tie fluttering on the Ghost!
  ctx.fillStyle = '#00e676';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(4, -22);
  ctx.quadraticCurveTo(-5, -16 + wave * 0.4, -14, -10 + wave);
  ctx.lineTo(-10, -6 + wave);
  ctx.quadraticCurveTo(-2, -11 + wave * 0.4, 7, -19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Iconic Glowing Dollar-Sign ($) Eyes!!
  ctx.fillStyle = '#06130c';
  ctx.beginPath();
  ctx.ellipse(-2, -37, 5.5, 7.2, 0, 0, Math.PI * 2);
  ctx.ellipse(10.5, -37, 5.5, 7.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#00e676';
  ctx.font = '900 12px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$', -2, -36.5);
  ctx.fillText('$', 10.5, -36.5);

  // Cheeky ghostly grin
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(4.5, -27, 4.5, 0.15, Math.PI - 0.15);
  ctx.stroke();

  ctx.restore();
}

export function renderInvestorPortrait(canvas, investor, locked = false) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const scale = Math.min(w / 68, h / 98);

  if (locked) {
    if (investor.isGhost) {
      ctx.save();
      ctx.translate(w * 0.52, h - 6);
      drawGhostCharacter(ctx, { time: 0, scale, silhouette: true });
      ctx.restore();
      return;
    }

    // Render exact character shape onto an offscreen canvas, then silhouette-fill solid black + outline + bold "?"!
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    octx.translate(w * 0.52, h - 6);
    drawInvestorCelShaded(octx, investor, {
      runCycle: 0.35,
      sliding: false,
      grounded: false,
      time: 0,
      scale,
    });

    // Subtle slate rim silhouette
    const rim = document.createElement('canvas');
    rim.width = w;
    rim.height = h;
    const rctx = rim.getContext('2d');
    rctx.drawImage(off, 0, 0);
    rctx.globalCompositeOperation = 'source-in';
    rctx.fillStyle = '#475569';
    rctx.fillRect(0, 0, w, h);

    // Pure black inner silhouette
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.globalCompositeOperation = 'source-in';
    octx.fillStyle = '#070b12';
    octx.fillRect(0, 0, w, h);

    ctx.save();
    for (const [ox, oy] of [[-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5]]) {
      ctx.drawImage(rim, ox, oy);
    }
    ctx.drawImage(off, 0, 0);

    // Crisp glowing "?" centered on the locked investor silhouette!
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#070b12';
    ctx.lineWidth = 4;
    ctx.font = '900 32px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText('?', w * 0.5, h * 0.52);
    ctx.fillText('?', w * 0.5, h * 0.52);
    ctx.restore();
    return;
  }

  // Vibrant Brawl-Stars-style Radial Character Spotlight Halo behind unlocked portraits!
  ctx.save();
  const spot = ctx.createRadialGradient(w * 0.5, h * 0.48, 4, w * 0.5, h * 0.48, w * 0.48);
  spot.addColorStop(0, `${investor.accent}44`);
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  ctx.save();
  ctx.translate(w * 0.52, h - 7);
  drawInvestorCelShaded(ctx, investor, {
    runCycle: 0.35,
    sliding: false,
    grounded: false,
    time: 0.35,
    scale: scale * 0.96,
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
  ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
  ctx.fill();

  if (investor.isGhost) {
    ctx.translate(w * 0.5, h * 0.92);
    drawGhostCharacter(ctx, { time: 0, scale: w / 64, silhouette: false });
  } else {
    const scale = w / 40;
    _drawSculptedHead(ctx, investor, investor.palette, w * 0.50, h * 0.58, {
      time: 0,
      vy: 0,
      dashing: false,
      celebrating: false,
      scale,
    });
  }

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
