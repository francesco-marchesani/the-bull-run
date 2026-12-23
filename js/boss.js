// 5 Distinct Era-Themed Wall Street Chapter Bosses — Cel-Shaded Final Gauntlet before Wall Street Castle!

const INK = '#070c17';

export const BOSS_PRESETS = {
  iron_bear: {
    id: 'iron_bear',
    name: 'IRON BEAR 1929',
    subtitle: 'Art Deco Automaton — Jump CRASH Barrels & Slide TICKER Swipes!',
    body: '#5d4037',
    highlight: '#8d6e63',
    ear: '#a1887f',
    snout: '#d7ccc8',
    visor: '#ffd54f',
    accent: '#f5b041',
    flame: '#ffb74d',
    lowTag: 'CRASH',
    highTag: 'TICKER ↓',
    telegraphTime: 0.78,
    cooldown: 2.25,
    speedMult: 1.24,
    reward: 5000,
  },
  algo_bear: {
    id: 'algo_bear',
    name: 'BLACK MONDAY ALGO',
    subtitle: '1987 CRT Mainframe — Dodge PROGRAM SELL & MARGIN Beams!',
    body: '#263238',
    highlight: '#37474f',
    ear: '#ff7043',
    snout: '#455a64',
    visor: '#ff3d5a',
    accent: '#ff7043',
    flame: '#ff6d00',
    lowTag: 'ALGO',
    highTag: 'MARGIN ↓',
    telegraphTime: 0.70,
    cooldown: 2.05,
    speedMult: 1.32,
    reward: 7500,
  },
  subprime_bear: {
    id: 'subprime_bear',
    name: 'SUBPRIME LEVIATHAN',
    subtitle: '2008 Toxic CDO Titan — Dodge CDO Bombs & BAILOUT Swipes!',
    body: '#16324f',
    highlight: '#244e78',
    ear: '#00d4ff',
    snout: '#3b6d96',
    visor: '#00e5ff',
    accent: '#00d4ff',
    flame: '#00b0ff',
    lowTag: 'CDO',
    highTag: 'BAILOUT ↓',
    telegraphTime: 0.65,
    cooldown: 1.90,
    speedMult: 1.38,
    reward: 10000,
  },
  overlord_bear: {
    id: 'overlord_bear',
    name: 'HEDGE FUND OVERLORD',
    subtitle: '2021 Short-Squeeze Mecha — Dodge NAKED SHORTS & BUY HALTS!',
    body: '#2e1045',
    highlight: '#4c1d73',
    ear: '#d946ef',
    snout: '#6b21a8',
    visor: '#ff1744',
    accent: '#c084fc',
    flame: '#e879f9',
    lowTag: 'SHORT',
    highTag: 'HALT ↓',
    telegraphTime: 0.60,
    cooldown: 1.75,
    speedMult: 1.44,
    reward: 15000,
  },
  singularity_bear: {
    id: 'singularity_bear',
    name: 'SINGULARITY APEX BEAR',
    subtitle: 'FINAL BOSS — Quantum AI Gauntlet! Master Jump & Slide!',
    body: '#092420',
    highlight: '#11443c',
    ear: '#00e676',
    snout: '#195c51',
    visor: '#00e676',
    accent: '#ffd54f',
    flame: '#00e676',
    lowTag: 'QUANT',
    highTag: 'AI SWIPE ↓',
    telegraphTime: 0.56,
    cooldown: 1.58,
    speedMult: 1.50,
    reward: 25000,
  },
};

export class GiantBearBoss {
  constructor() {
    this.reset();
  }

  reset() {
    this.active = false;
    this.defeated = false;
    this.preset = BOSS_PRESETS.iron_bear;
    this.x = 1400;
    this.y = 260;
    this.targetX = 900;
    this.enterProgress = 0;
    this.attackCooldown = 1.6;
    this.telegraphTimer = 0;
    this.telegraphType = null; // 'low_bomb' | 'high_beam'
    this.projectiles = [];
    this.roarFlash = 0;
    this.attackCount = 0;
  }

  activate(viewWidth, viewHeight, bossId = 'iron_bear') {
    if (this.active || this.defeated) return false;
    this.preset = BOSS_PRESETS[bossId] || BOSS_PRESETS.iron_bear;
    this.active = true;
    this.enterProgress = 0;
    this.x = viewWidth + 140;
    this.targetX = Math.max(viewWidth - 170, viewWidth * 0.72);
    this.y = viewHeight * 0.40;
    this.attackCooldown = 1.6;
    this.telegraphTimer = 0;
    this.telegraphType = null;
    this.projectiles = [];
    this.attackCount = 0;
    return true;
  }

  defeat(particles, sound) {
    if (!this.active) return 0;
    const reward = this.preset.reward || 5000;
    this.active = false;
    this.defeated = true;
    this.projectiles = [];
    sound.smash();
    particles.shockwave(this.x, this.y, this.preset.accent, 105);
    particles.burst(this.x, this.y, '#ff3d5a', 28, 340, 6);
    particles.dollarBurst(this.x, this.y, 14, '#00e676');
    particles.addFloatingText(
      this.x - 45,
      this.y - 42,
      `🐻 ${this.preset.name} LIQUIDATED! +$${reward.toLocaleString()}`,
      '#00e676',
      1.25
    );
    return reward;
  }

  update(dt, viewWidth, viewHeight, broker, worldSpeed, sound, particles) {
    if (!this.active) return;

    const isNarrow = viewWidth < 680;
    this.targetX = isNarrow ? viewWidth - 88 : Math.max(viewWidth - 170, viewWidth * 0.72);
    this.enterProgress = Math.min(1, this.enterProgress + dt * 1.45);
    this.x += (this.targetX - this.x) * Math.min(1, dt * 4.5);

    const desiredY = Math.max(130, Math.min(viewHeight * 0.54, broker.y - 92));
    this.y += (desiredY - this.y) * Math.min(1, dt * 2.6);

    if (this.roarFlash > 0) this.roarFlash = Math.max(0, this.roarFlash - dt * 2.5);

    if (this.telegraphTimer > 0) {
      this.telegraphTimer -= dt;
      if (this.telegraphTimer <= 0) {
        this._fireAttack(broker, worldSpeed, sound);
        this.telegraphType = null;
        this.attackCooldown = this.preset.cooldown;
      }
    } else if (this.enterProgress >= 0.85) {
      this.attackCooldown -= dt;
      if (this.attackCooldown <= 0) {
        this.attackCount++;
        // Deterministic alternating variety so players can read & rhythm-dodge!
        this.telegraphType = this.attackCount % 2 === 1 ? 'low_bomb' : 'high_beam';
        if (Math.random() < 0.25) {
          this.telegraphType = this.telegraphType === 'low_bomb' ? 'high_beam' : 'low_bomb';
        }
        this.telegraphTimer = this.preset.telegraphTime;
        this.roarFlash = 1.0;
        sound.phaseChange(true);
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x -= p.vx * dt;
      p.rot += p.vrot * dt;
      if (p.x + p.w < -90 || p.smashed) {
        this.projectiles[i] = this.projectiles[this.projectiles.length - 1];
        this.projectiles.pop();
      }
    }
  }

  _fireAttack(broker, worldSpeed, sound) {
    const speed = Math.max(430, worldSpeed * this.preset.speedMult);
    if (this.telegraphType === 'low_bomb') {
      this.projectiles.push({
        type: 'low_bomb',
        x: this.x - 45,
        y: broker.y - 26,
        w: 36,
        h: 24,
        vx: speed,
        rot: 0,
        vrot: -7.5,
        tag: this.preset.lowTag,
        accent: this.preset.accent,
        smashed: false,
      });
    } else {
      this.projectiles.push({
        type: 'high_beam',
        x: this.x - 52,
        y: broker.y - 58,
        w: 62,
        h: 20,
        vx: speed * 1.04,
        rot: 0,
        vrot: 0,
        tag: this.preset.highTag,
        accent: this.preset.accent,
        smashed: false,
      });
    }
    sound.dash();
  }

  draw(ctx, time, viewWidth = 1280) {
    if (!this.active) return;

    const pset = this.preset;
    const isNarrow = viewWidth < 680;
    const bossScale = isNarrow ? 0.78 : 1.0;

    // 1. Draw Boss Projectiles
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i];
      ctx.save();
      if (p.type === 'low_bomb') {
        ctx.translate(p.x + p.w * 0.5, p.y + p.h * 0.5);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#ff2448';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd54f';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.tag || 'PUT', 0, 1);
      } else {
        ctx.fillStyle = '#240912';
        ctx.strokeStyle = p.accent || '#ff3d5a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ff3d5a';
        ctx.fillRect(p.x + 4, p.y + p.h - 5, p.w - 8, 3);
        ctx.fillStyle = '#ffd6dd';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.tag || 'SLIDE ↓', p.x + p.w * 0.5, p.y + 8);
      }
      ctx.restore();
    }

    // 2. Draw Era-Specific Cel-Shaded Chapter Boss!
    const bob = Math.sin(time * 5) * 7;
    ctx.save();
    ctx.translate(this.x, this.y + bob);
    ctx.scale(bossScale, bossScale);
    ctx.lineJoin = 'round';

    // Telegraph laser warning lane
    if (this.telegraphTimer > 0) {
      const warnY = this.telegraphType === 'low_bomb' ? 32 : -8;
      ctx.fillStyle = 'rgba(255, 61, 90, 0.20)';
      ctx.fillRect(-520, warnY - 12, 480, 24);
      ctx.fillStyle = '#ffd54f';
      ctx.font = '900 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(
        this.telegraphType === 'low_bomb' ? `⚠️ JUMP ${pset.lowTag}!` : `⚠️ SLIDE ${pset.highTag}!`,
        -64,
        warnY + 4
      );
    }

    // Era-Specific Special Silhouettes & Animated Accessories behind/around each Bear Boss!
    if (pset.id === 'iron_bear') {
      // Rotating Art Deco Brass Shoulder Gears + Steam Puffs!
      for (const gx of [-56, 56]) {
        ctx.save();
        ctx.translate(gx, 4);
        ctx.rotate(time * (gx < 0 ? 2.6 : -2.6));
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let t = 0; t < 8; t++) {
          const a1 = (t * Math.PI) / 4;
          const a2 = a1 + Math.PI / 8;
          ctx.lineTo(Math.cos(a1) * 18, Math.sin(a1) * 18);
          ctx.lineTo(Math.cos(a2) * 12, Math.sin(a2) * 12);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Rising steam puffs
      ctx.fillStyle = 'rgba(255, 248, 225, 0.35)';
      for (let s = 0; s < 3; s++) {
        const st = (time * 1.4 + s * 0.33) % 1;
        ctx.beginPath();
        ctx.arc(46 + st * 14, -42 - st * 32, 6 + st * 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pset.id === 'subprime_bear') {
      // Orbiting Shattered Toxic CDO Glass Shards!
      for (let k = 0; k < 4; k++) {
        const ang = time * 2.4 + (k * Math.PI) / 2;
        const sx = Math.cos(ang) * 72;
        const sy = Math.sin(ang) * 44;
        ctx.fillStyle = k % 2 === 0 ? '#00e5ff' : '#ff3d5a';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 9);
        ctx.lineTo(sx + 7, sy);
        ctx.lineTo(sx, sy + 9);
        ctx.lineTo(sx - 7, sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (pset.id === 'overlord_bear') {
      // Twin Neon Shoulder Rocket Pods!
      for (const sx of [-60, 44]) {
        ctx.fillStyle = '#3b0764';
        ctx.strokeStyle = '#d946ef';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(sx, -20, 16, 36, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ff1744';
        ctx.fillRect(sx + 4, -14, 8, 6);
        ctx.fillRect(sx + 4, 2, 8, 6);
      }
    } else if (pset.id === 'singularity_bear') {
      // Dual Counter-Rotating Quantum AI Halos!
      ctx.save();
      ctx.rotate(time * 2.2);
      ctx.strokeStyle = '#00e676';
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.rotate(-time * 3.1);
      ctx.strokeStyle = '#ffd54f';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([8, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Thruster flame under boss
    const flameH = 18 + Math.sin(time * 30) * 6;
    ctx.fillStyle = pset.flame;
    ctx.beginPath();
    ctx.moveTo(-22, 46);
    ctx.lineTo(0, 46 + flameH);
    ctx.lineTo(22, 46);
    ctx.closePath();
    ctx.fill();

    // Ears
    ctx.fillStyle = pset.ear;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-34, -44, 15, 0, Math.PI * 2);
    ctx.arc(34, -44, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Era-Specific Headgear
    if (pset.id === 'iron_bear') {
      // Art Deco Wall Street Top Hat!
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(-32, -56, 64, 8);
      ctx.strokeRect(-32, -56, 64, 8);
      ctx.fillRect(-20, -82, 40, 28);
      ctx.strokeRect(-20, -82, 40, 28);
      ctx.fillStyle = '#f5b041';
      ctx.fillRect(-20, -64, 40, 6);
    } else if (pset.id === 'algo_bear') {
      // 1987 Twin CRT Antennas
      ctx.strokeStyle = '#ff7043';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-16, -48); ctx.lineTo(-26, -74);
      ctx.moveTo(16, -48); ctx.lineTo(26, -74);
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      ctx.beginPath();
      ctx.arc(-26, -74, 4.5, 0, Math.PI * 2);
      ctx.arc(26, -74, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (pset.id === 'overlord_bear') {
      // Neon Crown Horns
      ctx.fillStyle = '#d946ef';
      ctx.beginPath();
      ctx.moveTo(-26, -46); ctx.lineTo(-16, -74); ctx.lineTo(-4, -46);
      ctx.moveTo(26, -46); ctx.lineTo(16, -74); ctx.lineTo(4, -46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Main Armored Head / Torso
    ctx.fillStyle = pset.body;
    ctx.beginPath();
    ctx.roundRect(-52, -48, 104, 96, pset.id === 'algo_bear' ? 12 : 26);
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = pset.highlight;
    ctx.fillRect(-52, -48, 34, 96);
    // Cracked glass lines for Subprime Leviathan
    if (pset.id === 'subprime_bear') {
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(18, -44); ctx.lineTo(6, -10); ctx.lineTo(26, 18); ctx.lineTo(14, 42);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Snout
    ctx.fillStyle = pset.snout;
    ctx.beginPath();
    ctx.ellipse(-18, 10, 26, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nose
    ctx.fillStyle = '#090e1a';
    ctx.beginPath();
    ctx.ellipse(-28, 3, 8.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Roaring jaw
    ctx.fillStyle = '#ff1744';
    ctx.beginPath();
    ctx.roundRect(-34, 16, 30, this.roarFlash > 0 ? 15 : 8, 4);
    ctx.fill();
    ctx.stroke();

    // Glowing Visor Eyes (or Golden Monocle on Iron Bear!)
    if (pset.id === 'iron_bear') {
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      ctx.arc(-26, -15, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-28, -15, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = pset.visor;
      ctx.beginPath();
      ctx.roundRect(-38, -22, 34, 14, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-32, -18, 10, 5);
    }

    // Angry furrowed brow plate
    ctx.fillStyle = pset.accent;
    ctx.beginPath();
    ctx.moveTo(-42, -28);
    ctx.lineTo(-4, -18);
    ctx.lineTo(-4, -26);
    ctx.lineTo(-42, -35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Name tag above boss
    ctx.fillStyle = pset.accent;
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pset.name, 0, pset.id === 'iron_bear' ? -92 : -66);

    ctx.restore();
  }
}
