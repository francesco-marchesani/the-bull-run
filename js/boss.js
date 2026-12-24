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
    signature: 'crate_drop',
    sigWarn: '⚠️ FALLING CRASH CRATE!',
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
    signature: 'double_wave',
    sigWarn: '⚠️ DOUBLE ALGO WAVE!',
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
    signature: 'bubble_curse',
    sigWarn: '🧊 TOXIC CDO FREEZE!',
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
    signature: 'stomp_rocket',
    sigWarn: '🚀 STOMPABLE SHORT ROCKET!',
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
    signature: 'combo_volley',
    sigWarn: '⚡ QUANTUM JUMP → SLIDE!',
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
    this.exploding = false;
    this.explodeTimer = 0;
    this.explodeDetonated = false;
    this.subBlastTimer = 0;
    this.debris = [];
    this.flashRings = [];
    this.preset = BOSS_PRESETS.iron_bear;
    this.x = 1400;
    this.y = 260;
    this.targetX = 900;
    this.enterProgress = 0;
    this.attackCooldown = 1.6;
    this.telegraphTimer = 0;
    this.telegraphType = null; // 'low_bomb' | 'high_beam' | signature
    this.projectiles = [];
    this.pendingFollowups = [];
    this.freezeBeam = null;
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
    this.pendingFollowups = [];
    this.freezeBeam = null;
    this.attackCount = 0;
    return true;
  }

  defeat(particles, sound) {
    if (!this.active) return 0;
    const reward = this.preset.reward || 5000;
    this.active = false;
    this.defeated = true;
    this.exploding = true;
    this.explodeTimer = 0;
    this.explodeDetonated = false;
    this.subBlastTimer = 0;
    this.debris = [];
    this.flashRings = [];
    this.projectiles = [];
    this.pendingFollowups = [];
    this.freezeBeam = null;
    this.telegraphTimer = 0;
    this.telegraphType = null;
    this.roarFlash = 1.0;

    // Initial stagger impact hit!
    sound.hurt();
    particles.shockwave(this.x, this.y, '#ffd54f', 75);
    particles.burst(this.x, this.y, '#ff9100', 18, 240, 5);
    return reward;
  }

  updateExplosion(dt, particles, sound, onShake = null) {
    if (!this.exploding) return;
    this.explodeTimer += dt;

    // Stage 1 (0.0s – 1.05s): Violent Meltdown & Chain Mini-Explosions across the Boss!
    if (!this.explodeDetonated) {
      this.y -= 18 * dt;
      this.subBlastTimer -= dt;
      if (this.subBlastTimer <= 0) {
        this.subBlastTimer = 0.14;
        const ox = this.x + (Math.random() - 0.5) * 92;
        const oy = this.y + (Math.random() - 0.5) * 84;
        const cols = ['#ff3d5a', '#ff9100', '#ffd54f', '#ffffff'];
        const col = cols[Math.floor(Math.random() * cols.length)];
        this.flashRings.push({ x: ox, y: oy, r: 8, maxR: 34 + Math.random() * 18, life: 0.24, maxLife: 0.24, color: col });
        particles.burst(ox, oy, col, 9, 210, 4.5);
        if (sound) sound.hurt();
        if (onShake) onShake(6, 0.12);
      }

      // Stage 2 (1.05s): MASSIVE FINAL DETONATION + Flying Debris Chunks!
      if (this.explodeTimer >= 1.05) {
        this.explodeDetonated = true;
        const reward = this.preset.reward || 5000;
        if (sound) {
          if (typeof sound.bossExplode === 'function') sound.bossExplode();
          else sound.smash();
        }
        if (onShake) onShake(15, 0.42);

        this.flashRings.push({ x: this.x, y: this.y, r: 20, maxR: 175, life: 0.45, maxLife: 0.45, color: '#ffffff' });
        this.flashRings.push({ x: this.x, y: this.y, r: 12, maxR: 140, life: 0.55, maxLife: 0.55, color: '#ff9100' });
        particles.shockwave(this.x, this.y, '#ffd54f', 145);
        particles.shockwave(this.x, this.y, '#ff3d5a', 110);
        particles.shockwave(this.x, this.y, '#00e676', 85);
        particles.burst(this.x, this.y, '#ff3d5a', 36, 420, 6.5);
        particles.burst(this.x, this.y, '#ffd54f', 28, 360, 5.5);
        particles.dollarBurst(this.x, this.y, 18, '#00e676');
        particles.addFloatingText(
          this.x - 45,
          this.y - 46,
          `💥 ${this.preset.name} LIQUIDATED! +$${reward.toLocaleString()} 💥`,
          '#00e676',
          1.3
        );

        // Spawn 16 spinning cel-shaded armor debris pieces blasting outward!
        const palette = [this.preset.body, this.preset.accent, this.preset.visor, '#ff3d5a', '#ffd54f'];
        for (let i = 0; i < 16; i++) {
          const ang = (i / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
          const spd = 190 + Math.random() * 290;
          this.debris.push({
            x: this.x + (Math.random() - 0.5) * 40,
            y: this.y + (Math.random() - 0.5) * 40,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 120,
            w: 10 + Math.random() * 14,
            h: 8 + Math.random() * 12,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 18,
            color: palette[i % palette.length],
            life: 1.45,
            maxLife: 1.45,
          });
        }
      }
    }

    // Update expanding explosion fireballs
    for (let i = this.flashRings.length - 1; i >= 0; i--) {
      const f = this.flashRings[i];
      f.life -= dt;
      const p = 1 - Math.max(0, f.life / f.maxLife);
      f.r = f.maxR * p;
      if (f.life <= 0) this.flashRings.splice(i, 1);
    }

    // Update flying armor debris chunks
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.life -= dt;
      d.vy += 680 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.rot += d.vrot * dt;
      if (d.life <= 0) this.debris.splice(i, 1);
    }

    if (this.explodeDetonated && this.debris.length === 0 && this.flashRings.length === 0) {
      this.exploding = false;
    }
  }

  update(dt, viewWidth, viewHeight, broker, worldSpeed, sound, particles, market = null) {
    if (!this.active) return;

    const isNarrow = viewWidth < 680;
    this.targetX = isNarrow ? viewWidth - 88 : Math.max(viewWidth - 170, viewWidth * 0.72);
    this.enterProgress = Math.min(1, this.enterProgress + dt * 1.45);
    this.x += (this.targetX - this.x) * Math.min(1, dt * 4.5);

    const isPortrait = viewHeight > 900;
    const desiredY = Math.max(isPortrait ? viewHeight * 0.36 : 130, Math.min(viewHeight * 0.78, broker.y - 92));
    this.y += (desiredY - this.y) * Math.min(1, dt * 2.6);

    if (this.roarFlash > 0) this.roarFlash = Math.max(0, this.roarFlash - dt * 2.5);
    if (this.freezeBeam) {
      this.freezeBeam.life -= dt;
      if (this.freezeBeam.life <= 0) this.freezeBeam = null;
    }

    // Process staggered follow-up shots (e.g. Black Monday Double Wave & Singularity Jump->Slide Combo!)
    for (let i = this.pendingFollowups.length - 1; i >= 0; i--) {
      const f = this.pendingFollowups[i];
      f.delay -= dt;
      if (f.delay <= 0) {
        this.pendingFollowups.splice(i, 1);
        this._spawnSimpleShot(f.shotType, broker, worldSpeed, sound);
      }
    }

    if (this.telegraphTimer > 0) {
      this.telegraphTimer -= dt;
      if (this.telegraphTimer <= 0) {
        this._fireAttack(broker, worldSpeed, sound, particles, market);
        this.telegraphType = null;
        this.attackCooldown = this.preset.cooldown;
      }
    } else if (this.enterProgress >= 0.85) {
      this.attackCooldown -= dt;
      if (this.attackCooldown <= 0) {
        this.attackCount++;
        // Every 3rd attack unleashes the Chapter Boss's unique Signature Move!
        if (this.attackCount % 3 === 0 && this.preset.signature) {
          this.telegraphType = this.preset.signature;
        } else {
          this.telegraphType = this.attackCount % 2 === 1 ? 'low_bomb' : 'high_beam';
        }
        this.telegraphTimer = this.preset.telegraphTime;
        this.roarFlash = 1.0;
        sound.phaseChange(true);
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.type === 'crate') {
        p.x -= p.vx * dt;
        p.vy += p.gravity * dt;
        p.y += p.vy * dt;
        if (p.y + p.h > p.floorY) {
          p.y = p.floorY - p.h;
          p.vy = -Math.abs(p.vy) * 0.42;
        }
      } else {
        p.x -= p.vx * dt;
      }
      p.rot += p.vrot * dt;
      if (p.x + p.w < -110 || p.y > viewHeight + 90 || p.smashed) {
        this.projectiles[i] = this.projectiles[this.projectiles.length - 1];
        this.projectiles.pop();
      }
    }
  }

  _spawnSimpleShot(shotType, broker, worldSpeed, sound) {
    const speed = Math.max(430, worldSpeed * this.preset.speedMult);
    if (shotType === 'low_bomb') {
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
    } else if (shotType === 'high_beam') {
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

  _fireAttack(broker, worldSpeed, sound, particles = null, market = null) {
    const speed = Math.max(430, worldSpeed * this.preset.speedMult);
    const t = this.telegraphType;

    if (t === 'crate_drop') {
      // Ch.1 IRON BEAR 1929: Heavy falling wooden CRASH crate from the ceiling!
      const dropX = Math.min(this.x - 30, broker.x + 280);
      this.projectiles.push({
        type: 'crate',
        x: dropX,
        y: 26,
        w: 38,
        h: 34,
        vx: worldSpeed * 0.78,
        vy: 140,
        gravity: 920,
        floorY: broker.y + 4,
        rot: 0,
        vrot: -3.2,
        tag: 'CRASH',
        accent: '#f5b041',
        smashed: false,
      });
      sound.hurt();
      return;
    }

    if (t === 'double_wave') {
      // Ch.2 BLACK MONDAY ALGO: Staggered twin CRT ALGO pulses!
      this._spawnSimpleShot('low_bomb', broker, worldSpeed, sound);
      this.pendingFollowups.push({ delay: 0.44, shotType: 'low_bomb' });
      return;
    }

    if (t === 'bubble_curse') {
      // Ch.3 SUBPRIME LEVIATHAN: Toxic CDO Freeze Beam converts a candle ahead into a 0.10s Bubble Candle!
      let targetCandle = null;
      if (market && market.candles) {
        for (let i = 0; i < market.candles.length; i++) {
          const c = market.candles[i];
          if (!c.collapsed && !c.bubble && !c.bouncePad && !c.isVictoryRunway && c.x > broker.x + 170 && c.x < broker.x + 560) {
            targetCandle = c;
            break;
          }
        }
      }
      if (targetCandle) {
        const cx = targetCandle.x + (targetCandle.w || 120) * 0.5;
        targetCandle.bubble = true;
        targetCandle.bubbleTriggered = false;
        targetCandle.bubbleMax = 0.10;
        targetCandle.bubbleTimer = 0;
        targetCandle.collapsed = false;
        this.freezeBeam = {
          x1: this.x - 42,
          y1: this.y - 10,
          x2: cx,
          y2: targetCandle.topY,
          life: 0.42,
          maxLife: 0.42,
        };
        if (particles) {
          particles.shockwave(cx, targetCandle.topY, '#00e5ff', 58);
          particles.burst(cx, targetCandle.topY, '#00e5ff', 14, 210, 4);
          particles.addFloatingText(targetCandle.x + 20, targetCandle.topY - 26, '🧊 CDO FREEZE!', '#00e5ff', 1.05);
        }
        sound.shieldSave();
      } else {
        this._spawnSimpleShot('low_bomb', broker, worldSpeed, sound);
      }
      return;
    }

    if (t === 'stomp_rocket') {
      // Ch.4 HEDGE FUND OVERLORD: Stompable SHORT Rocket (Mario-style stomp bounce = +$1,000!)
      this.projectiles.push({
        type: 'stomp_rocket',
        x: this.x - 50,
        y: broker.y - 34,
        w: 56,
        h: 26,
        vx: speed * 0.92,
        rot: 0,
        vrot: 0,
        tag: 'STOMP ↓',
        accent: '#d946ef',
        stompable: true,
        smashed: false,
      });
      sound.dash();
      return;
    }

    if (t === 'combo_volley') {
      // Ch.5 SINGULARITY APEX BEAR: Rapid Jump -> Slide Quantum Combo!
      this._spawnSimpleShot('low_bomb', broker, worldSpeed, sound);
      this.pendingFollowups.push({ delay: 0.64, shotType: 'high_beam' });
      return;
    }

    this._spawnSimpleShot(t === 'low_bomb' ? 'low_bomb' : 'high_beam', broker, worldSpeed, sound);
  }

  draw(ctx, time, viewWidth = 1280) {
    if (!this.active && !this.exploding) return;

    const pset = this.preset;
    const isNarrow = viewWidth < 680;
    const bossScale = isNarrow ? 0.78 : 1.0;

    // 0. Draw Flying Armor Debris Chunks & Explosion Fireballs (Stage 1-3!)
    if (this.debris.length > 0) {
      for (let i = 0; i < this.debris.length; i++) {
        const d = this.debris[i];
        ctx.save();
        ctx.globalAlpha = Math.max(0, d.life / d.maxLife);
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.fillStyle = d.color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-d.w * 0.5, -d.h * 0.5, d.w, d.h, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    if (this.exploding && this.explodeDetonated) {
      this._drawFlashRings(ctx);
      return;
    }

    // 1. Draw Toxic CDO Freeze Beam (Ch.3 Subprime Leviathan signature!)
    if (this.freezeBeam) {
      const fb = this.freezeBeam;
      ctx.save();
      ctx.globalAlpha = Math.max(0, fb.life / fb.maxLife);
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fb.x1, fb.y1);
      ctx.lineTo(fb.x2, fb.y2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();
    }

    // 1b. Draw Boss Projectiles
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i];
      ctx.save();
      if (p.type === 'crate') {
        // Heavy Art Deco wooden CRASH crate
        ctx.translate(p.x + p.w * 0.5, p.y + p.h * 0.5);
        ctx.rotate(p.rot * 0.25);
        ctx.fillStyle = '#92400e';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h, 4);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-p.w * 0.4, -p.h * 0.4);
        ctx.lineTo(p.w * 0.4, p.h * 0.4);
        ctx.moveTo(p.w * 0.4, -p.h * 0.4);
        ctx.lineTo(-p.w * 0.4, p.h * 0.4);
        ctx.stroke();
        ctx.fillStyle = '#fef3c7';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRASH', 0, 1);
      } else if (p.type === 'stomp_rocket') {
        // Stompable Neon SHORT Rocket with bright green STOMP arrow!
        ctx.fillStyle = '#4c1d95';
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 10);
        ctx.fill();
        ctx.stroke();
        // Rocket nose & thruster flame
        ctx.fillStyle = '#ff9100';
        ctx.beginPath();
        ctx.moveTo(p.x + p.w, p.y + 5);
        ctx.lineTo(p.x + p.w + 14 + Math.sin(time * 40) * 4, p.y + p.h * 0.5);
        ctx.lineTo(p.x + p.w, p.y + p.h - 5);
        ctx.closePath();
        ctx.fill();
        // Green stomp target pad on top
        ctx.fillStyle = '#00e676';
        ctx.fillRect(p.x + 8, p.y - 3, p.w - 16, 4);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOMP ↓', p.x + p.w * 0.5, p.y + p.h * 0.5 + 1);
      } else if (p.type === 'low_bomb') {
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
    const bob = this.exploding ? 0 : Math.sin(time * 5) * 7;
    const shakeX = this.exploding ? (Math.random() - 0.5) * 18 : 0;
    const shakeY = this.exploding ? (Math.random() - 0.5) * 18 : 0;
    const meltdownSpin = this.exploding ? Math.sin(this.explodeTimer * 22) * 0.28 : 0;
    const swellScale = this.exploding ? bossScale * (1 + this.explodeTimer * 0.16) : bossScale;

    ctx.save();
    ctx.translate(this.x + shakeX, this.y + bob + shakeY);
    ctx.rotate(meltdownSpin);
    ctx.scale(swellScale, swellScale);
    ctx.lineJoin = 'round';

    // Compact non-invasive telegraph warning tucked cleanly beside the Boss!
    if (this.telegraphTimer > 0) {
      const isSig = this.telegraphType === pset.signature;
      const warnY = this.telegraphType === 'high_beam' ? -8 : 32;
      ctx.fillStyle = isSig ? 'rgba(0, 229, 255, 0.14)' : 'rgba(255, 61, 90, 0.14)';
      ctx.fillRect(-260, warnY - 7, 200, 14);
      ctx.fillStyle = isSig ? '#7df9ff' : '#ffd54f';
      ctx.font = '900 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      const sigShort =
        pset.signature === 'crate_drop'
          ? '⚠️ CRATE!'
          : pset.signature === 'double_wave'
          ? '⚠️ 2x JUMP!'
          : pset.signature === 'bubble_curse'
          ? '🧊 FREEZE!'
          : pset.signature === 'stomp_rocket'
          ? '🚀 STOMP ↓'
          : '⚡ JUMP→SLIDE';
      const warnText = isSig
        ? sigShort
        : this.telegraphType === 'low_bomb'
        ? '⚠️ JUMP ↑'
        : '⚠️ SLIDE ↓';
      ctx.fillText(warnText, -62, warnY + 4);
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

    // Glowing Visor Eyes (or Classic Dizzy "X X" Eyes during Meltdown Explosion!)
    if (this.exploding) {
      ctx.strokeStyle = '#ffd54f';
      ctx.lineWidth = 3.5;
      for (const ex of [-28, -10]) {
        ctx.beginPath();
        ctx.moveTo(ex - 5, -20); ctx.lineTo(ex + 5, -10);
        ctx.moveTo(ex + 5, -20); ctx.lineTo(ex - 5, -10);
        ctx.stroke();
      }
      // Flashing white/gold overload pulse overlay across body
      if (Math.floor(this.explodeTimer * 18) % 2 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.beginPath();
        ctx.roundRect(-52, -48, 104, 96, 20);
        ctx.fill();
      }
    } else if (pset.id === 'iron_bear') {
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
    ctx.fillStyle = this.exploding ? '#ffd54f' : pset.accent;
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(this.exploding ? '💥 MELTDOWN! 💥' : pset.name, 0, pset.id === 'iron_bear' ? -92 : -66);

    ctx.restore();
    this._drawFlashRings(ctx);
  }

  _drawFlashRings(ctx) {
    for (let i = 0; i < this.flashRings.length; i++) {
      const f = this.flashRings[i];
      const a = Math.max(0, f.life / f.maxLife);
      const rad = Math.max(1, Number.isFinite(f.r) ? f.r : 1);
      ctx.save();
      ctx.globalAlpha = a * 0.85;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
