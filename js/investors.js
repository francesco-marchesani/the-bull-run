// 10 Playable Wall Street Investors — 1 Starter (Intern) + 9 Progressive Unlockables (up to $10M Warren!)

export const INVESTORS = [
  {
    id: 'intern',
    name: 'Intern',
    title: 'Coffee Runner',
    perkLabel: '+5% Hustle Earnings',
    accent: '#38bdf8',
    cost: 0,
    palette: {
      hair: '#4a3222',
      hairShadow: '#2b1b11',
      skin: '#f6cca8',
      skinShadow: '#d89f78',
      jacket: '#e2e8f0',       // rumpled white dress shirt (no suit jacket yet!)
      jacketShadow: '#cbd5e1',
      shirt: '#ffffff',
      tie: '#0ea5e9',          // crooked sky-blue intern tie
      pants: '#334155',
      shoe: '#0f172a',
      glasses: '#38bdf8',
      prop: '#92400e',         // steaming takeout coffee cup!
    },
    hairStyle: 'burry',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: true,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'retail',
    name: 'Retail',
    title: 'Reddit Ape',
    perkLabel: '+10% Dividends & Close Calls',
    accent: '#22c55e',
    cost: 60000,
    palette: {
      hair: '#3b2416',
      hairShadow: '#24140b',
      skin: '#f4c59f',
      skinShadow: '#d29a72',
      jacket: '#16a34a',       // bright green hoodie!
      jacketShadow: '#15803d',
      shirt: '#22c55e',
      tie: '#16a34a',
      pants: '#1e293b',
      shoe: '#f8fafc',         // white sneakers
      glasses: '#22c55e',
      prop: '#00e676',         // trading app smartphone!
    },
    hairStyle: 'cap',          // backwards red/green cap!
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: false,
    casual: true,
  },
  {
    id: 'quant',
    name: 'Jim',
    title: 'Medallion Quant',
    perkLabel: '+15% Dash & +10% Fever',
    accent: '#06b6d4',
    cost: 220000,
    palette: {
      hair: '#e2e8f0',       // iconic silver-white hair & neat white beard (Jim Simons!)
      hairShadow: '#94a3b8',
      skin: '#f5ccb0',
      skinShadow: '#d6a07c',
      jacket: '#1e293b',     // dark navy blazer over black turtleneck
      jacketShadow: '#0f172a',
      shirt: '#111827',
      tie: '#06b6d4',
      pants: '#1e293b',
      shoe: '#09090b',
      glasses: '#94a3b8',
      prop: '#06b6d4',       // glowing Medallion algo terminal!
    },
    hairStyle: 'dalio',
    hasGlasses: true,
    glassesStyle: 'round_gold',
    hasTie: false,
    hasStubble: false,
    hasWhiteBeard: true,
    casual: true,
  },
  {
    id: 'wood',
    name: 'Cathie',
    title: 'Disruptor',
    perkLabel: '+25% Dash & Bull Rush',
    accent: '#b388ff',
    cost: 650000,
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
      glasses: '#ff2e55',      // iconic red-rimmed glasses!
      prop: '#00d4ff',         // ARK innovation tablet!
    },
    hairStyle: 'wood',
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
    perkLabel: '+35% Smash & +20% Bear',
    accent: '#ff3d5a',
    cost: 1600000,
    palette: {
      hair: '#5c3a21',
      hairShadow: '#361f10',
      skin: '#f2c5a2',
      skinShadow: '#d09a75',
      jacket: '#4b5563',       // casual grey tee
      jacketShadow: '#323944',
      shirt: '#6b7280',
      tie: '#4b5563',
      pants: '#283140',
      shoe: '#141821',
      glasses: '#4b5563',
      prop: '#00e676',         // CDS terminal phone!
    },
    hairStyle: 'burry',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: true,
    casual: true,
  },
  {
    id: 'mellody',
    name: 'Mellody',
    title: 'Boardroom Boss',
    perkLabel: '+25% Yield & +15% Gains',
    accent: '#f472b6',
    cost: 3200000,
    palette: {
      hair: '#1c1917',
      hairShadow: '#0c0a09',
      skin: '#8d5524',
      skinShadow: '#6b3e18',
      jacket: '#f8fafc',       // crisp ivory executive blazer!
      jacketShadow: '#cbd5e1',
      shirt: '#f472b6',
      tie: '#f472b6',
      pants: '#1e293b',
      shoe: '#0f172a',
      glasses: '#ffd54f',
      prop: '#ffd54f',         // executive gold portfolio tablet!
    },
    hairStyle: 'wood',         // flowing dark executive waves + gold earring!
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'charlie',
    name: 'Charlie',
    title: 'The Partner',
    perkLabel: '+30% Close Call & +25% Yield',
    accent: '#a78bfa',
    cost: 5800000,
    palette: {
      hair: '#e2e8f0',
      hairShadow: '#94a3b8',
      skin: '#f5cbb0',
      skinShadow: '#d69f7d',
      jacket: '#374151',
      jacketShadow: '#1f2937',
      shirt: '#f8fafc',
      tie: '#3b82f6',
      pants: '#1f2937',
      shoe: '#0b0f18',
      glasses: '#78350f',
      prop: '#6366f1',
    },
    hairStyle: 'buffett',
    hasGlasses: true,
    glassesStyle: 'thick_tortoise',
    hasTie: true,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'nancy',
    name: 'Nancy',
    title: 'Capitol Alpha',
    perkLabel: '+35% Yield & +25% Fever Timing',
    accent: '#34d399',
    cost: 9500000,
    palette: {
      hair: '#5c3a21',         // polished chestnut bob!
      hairShadow: '#361f10',
      skin: '#f7d1b4',
      skinShadow: '#d9a480',
      jacket: '#f1f5f9',       // iconic crisp white Capitol blazer!
      jacketShadow: '#cbd5e1',
      shirt: '#ffffff',
      tie: '#f8fafc',
      pants: '#e2e8f0',
      shoe: '#1e293b',
      glasses: '#34d399',
      prop: '#00e676',         // glowing green NVDA Call Options sheet!
    },
    hairStyle: 'bob',          // tailored sleek bob + pearl necklace!
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'dalio',
    name: 'Ray',
    title: 'All Weather',
    perkLabel: 'Free Stop-Loss Shield & +20% Gains',
    accent: '#00d4ff',
    cost: 14000000,
    palette: {
      hair: '#cbd5e1',
      hairShadow: '#7e8fa6',
      skin: '#f2c39d',
      skinShadow: '#cf966c',
      jacket: '#1f2937',
      jacketShadow: '#111827',
      shirt: '#93c5fd',
      tie: '#60a5fa',
      pants: '#161e2b',
      shoe: '#0b0f18',
      glasses: '#cbd5e1',
      prop: '#f59e0b',
    },
    hairStyle: 'dalio',
    hasGlasses: false,
    glassesStyle: null,
    hasTie: false,
    hasStubble: false,
    casual: false,
  },
  {
    id: 'buffett',
    name: 'Warren',
    title: 'The Oracle',
    perkLabel: '+40% Yield, +30% Gains & Shield!',
    accent: '#00e676',
    cost: 20000000, // Ultimate Legend — ~20h total 100% completion economy!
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
      glasses: '#d4a359',
      prop: '#d90429',         // Cherry Coke can!
    },
    hairStyle: 'buffett',
    hasGlasses: true,
    glassesStyle: 'round_gold',
    hasTie: true,
    hasStubble: false,
    casual: false,
  },
];

export function getInvestorById(id) {
  return INVESTORS.find((inv) => inv.id === id) || INVESTORS[0];
}

const INK = '#090e1a';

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

  if (grounded) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 18, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawArticulatedLeg(ctx, -3, -23, strideBack, kneeBack, pal.jacketShadow, pal.shoe);

  const backArmAngle = celebrating
    ? -2.55 + Math.sin(time * 14) * 0.18
    : dashing
    ? -1.2
    : -strideFront * 0.95;
  _drawArticulatedArm(ctx, -4, -44, backArmAngle, pal.jacketShadow, pal.skinShadow, false, pal.prop, investor.id);

  _drawArticulatedLeg(ctx, 3, -23, strideFront, kneeFront, pal.pants, pal.shoe);

  // Torso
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

  // Warm cel-shaded cheek blush for friendly lively expression!
  if (investor.id === 'buffett' || investor.id === 'wood' || investor.id === 'nancy' || investor.id === 'mellody') {
    ctx.fillStyle = 'rgba(255, 105, 135, 0.28)';
    ctx.beginPath();
    ctx.ellipse(2.5, 2.2, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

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

    if (investor.id === 'wood') {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(1.5, -41, 2.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (investor.id === 'nancy') {
      // Iconic Capitol pearl necklace!
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      for (const px of [-2.5, 0.5, 3.5]) {
        ctx.beginPath();
        ctx.arc(px, -43.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (investor.id === 'mellody') {
      // Gold executive brooch pin
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      ctx.arc(-5, -39, 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (investor.id === 'intern') {
      // Intern ID lanyard badge!
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-2, -34, 6, 7);
      ctx.strokeRect(-2, -34, 6, 7);
    }
  } else {
    ctx.strokeStyle = pal.jacketShadow;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1, -46, 5.5, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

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

  const frontArmAngle = celebrating
    ? -2.75 - Math.sin(time * 14) * 0.18
    : dashing
    ? -0.95
    : strideFront * 0.78 + 0.28;
  _drawArticulatedArm(ctx, 4, -43, frontArmAngle, pal.jacket, pal.skin, true, pal.prop, investor.id);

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
    if (invId === 'intern') {
      // Takeout coffee cup with sleeve, white lid & tiny steam curl!
      ctx.beginPath();
      ctx.roundRect(0.5, 10, 7, 10, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.fillRect(1, 13.5, 6, 3.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 9.5, 8, 2.5);
    } else if (invId === 'buffett') {
      // Iconic red Cherry Coke can with silver lid & white stripe!
      ctx.beginPath();
      ctx.roundRect(1, 10, 6.8, 9.8, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(1.5, 13.8, 5.8, 2.2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(1.5, 10, 5.8, 2);
    } else if (invId === 'nancy') {
      // Glowing green CALL OPTIONS sheet!
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(0.5, 9.5, 8.5, 11, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      ctx.fillRect(2, 12, 5.5, 2.5);
      ctx.fillRect(2, 16, 4, 2);
    } else if (invId === 'dalio' || invId === 'charlie') {
      ctx.beginPath();
      ctx.roundRect(0.5, 9.5, 8, 11, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2.5, 12, 4, 2);
    } else {
      ctx.beginPath();
      ctx.roundRect(1, 9.5, 7.5, 10.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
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

  ctx.beginPath();
  if (investor.id === 'buffett' || investor.id === 'charlie') {
    ctx.ellipse(0, 0.5, 11.2, 10.8, 0, 0, Math.PI * 2);
  } else {
    ctx.arc(0, 0, 10.6, 0, Math.PI * 2);
  }
  ctx.fillStyle = pal.skin;
  ctx.fill();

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
  if (investor.hasWhiteBeard) {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(2.0, 7.5, 8.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Warm cel-shaded cheek blush for friendly lively expression!
  if (investor.id === 'buffett' || investor.id === 'wood' || investor.id === 'nancy' || investor.id === 'mellody') {
    ctx.fillStyle = 'rgba(255, 105, 135, 0.28)';
    ctx.beginPath();
    ctx.ellipse(2.5, 2.2, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyes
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

  // Glasses
  if (investor.glassesStyle === 'round_gold') {
    ctx.strokeStyle = pal.glasses;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(5.0, -1.0, 4.7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0.4, -1.5);
    ctx.lineTo(-2.5, -1.8);
    ctx.stroke();
  } else if (investor.glassesStyle === 'thick_tortoise') {
    // Charlie Munger's iconic thick dark-tortoise glasses!
    ctx.strokeStyle = pal.glasses;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.roundRect(0.8, -5.0, 8.6, 7.0, 2.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0.8, -2.0);
    ctx.lineTo(-2.5, -2.0);
    ctx.stroke();
  } else if (investor.glassesStyle === 'red_rect') {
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

  // Eyebrow
  ctx.strokeStyle = pal.hairShadow;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  if (investor.id === 'buffett') {
    ctx.moveTo(1.8, -6.4);
    ctx.quadraticCurveTo(5.0, -7.8, 8.2, -6.0);
  } else if (investor.id === 'burry') {
    ctx.moveTo(1.6, -5.6);
    ctx.lineTo(8.2, -4.2);
  } else {
    ctx.moveTo(2.0, -5.8);
    ctx.lineTo(8.0, celebrating ? -6.6 : -4.8);
  }
  ctx.stroke();

  // Mouth
  ctx.fillStyle = '#6b1d28';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  if (panicked) {
    ctx.beginPath();
    ctx.arc(4.8, 4.8, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (celebrating || investor.id === 'buffett') {
    ctx.beginPath();
    ctx.arc(4.8, 3.6, 3.3, 0.05, Math.PI - 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (investor.id === 'burry' || investor.id === 'charlie') {
    ctx.beginPath();
    ctx.moveTo(2.5, 4.8);
    ctx.lineTo(7.2, 4.4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(4.5, 3.6, 2.8, 0.1, Math.PI - 0.1);
    ctx.stroke();
  }

  // Hair / Headgear Styles
  ctx.fillStyle = pal.hair;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;

  if (investor.hairStyle === 'cap') {
    // Retail Trader: Backwards red/green cap!
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-0.5, -4, 10.5, Math.PI, Math.PI * 2);
    ctx.lineTo(10, -4);
    ctx.lineTo(-17, -4); // backwards brim!
    ctx.lineTo(-15, -7.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (investor.hairStyle === 'buffett') {
    // Warren & Charlie: Distinct high forehead with fluffy white side/back hair & thin top wisps
    ctx.beginPath();
    ctx.moveTo(0, -10.5);
    ctx.quadraticCurveTo(-5, -13.5 + hairBounce * 0.3, -10, -10.5 + wind * 0.35);
    ctx.quadraticCurveTo(-15, -7 + wind * 0.5, -13, -1);
    ctx.quadraticCurveTo(-14, 4, -8, 4);
    ctx.quadraticCurveTo(-6, 1, -5, -4);
    ctx.quadraticCurveTo(-4, -8, 0, -10.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = pal.hairShadow;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, -10.2);
    ctx.quadraticCurveTo(3, -12.4 + hairBounce * 0.3, 7.5, -9.2);
    ctx.stroke();
  } else if (investor.hairStyle === 'dalio') {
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
    ctx.strokeStyle = pal.hairShadow;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(4, -11);
    ctx.quadraticCurveTo(-3, -12, -10, -8);
    ctx.stroke();
  } else if (investor.hairStyle === 'bob') {
    // Nancy: Voluminous tailored chestnut bob with side-swept fringe & pearl earring
    ctx.beginPath();
    ctx.moveTo(9.8, -5.0);
    ctx.quadraticCurveTo(10.5, -14.2, 1.0, -14.8 + hairBounce * 0.3);
    ctx.quadraticCurveTo(-10.5, -15.2, -14.2, -4.5);
    ctx.quadraticCurveTo(-14.8, 5.5, -7.8, 8.5 + wind * 0.25);
    ctx.quadraticCurveTo(-4.8, 6.0, -4.8, -0.5);
    ctx.quadraticCurveTo(-1.5, -6.2, 9.8, -5.0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.quadraticCurveTo(1, -13, 6, -9.5);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-4.6, 4.2, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (investor.hairStyle === 'wood') {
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
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.arc(-4.5, 4.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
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
  // Generous headroom so hair & head are NEVER clipped on any character!
  const scale = Math.min(canvas.width / 66, canvas.height / 92);
  ctx.translate(canvas.width * 0.52, canvas.height - 6);
  drawInvestorCelShaded(ctx, investor, {
    runCycle: 0.35,
    sliding: false,
    grounded: false,
    time: 0,
    scale,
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
