// Giant Wall Street Bear Boss — Final 15-20s Gauntlet before the Wall Street Castle!

const INK = '#070c17';

export class GiantBearBoss {
  constructor() {
    this.reset();
  }

  reset() {
    this.active = false;
    this.defeated = false;
    this.x = 1400;
    this.y = 260;
    this.targetX = 900;
    this.enterProgress = 0;
    this.attackCooldown = 1.6;
    this.telegraphTimer = 0;
    this.telegraphType = null; // 'low_bomb' | 'high_beam'
    this.projectiles = [];
    this.roarFlash = 0;
  }

  activate(viewWidth, viewHeight) {
    if (this.active || this.defeated) return false;
    this.active = true;
    this.enterProgress = 0;
    this.x = viewWidth + 140;
    this.targetX = Math.max(viewWidth - 175, viewWidth * 0.72);
    this.y = viewHeight * 0.40;
    this.attackCooldown = 1.8;
    this.telegraphTimer = 0;
    this.telegraphType = null;
    this.projectiles = [];
    return true;
  }

  defeat(particles, sound) {
    if (!this.active) return false;
    this.active = false;
    this.defeated = true;
    this.projectiles = [];
    sound.smash();
    particles.shockwave(this.x, this.y, '#ff3d5a', 95);
    particles.burst(this.x, this.y, '#ff3d5a', 28, 340, 6);
    particles.dollarBurst(this.x, this.y, 12, '#00e676');
    particles.addFloatingText(this.x - 40, this.y - 40, '🐻 BEAR LIQUIDATED! +$5,000', '#00e676', 1.3);
    return true;
  }

  update(dt, viewWidth, viewHeight, broker, worldSpeed, sound, particles) {
    if (!this.active) return;

    this.targetX = Math.max(viewWidth - 170, viewWidth * 0.72);
    this.enterProgress = Math.min(1, this.enterProgress + dt * 1.4);
    this.x += (this.targetX - this.x) * Math.min(1, dt * 4.5);

    const desiredY = Math.max(135, Math.min(viewHeight * 0.56, broker.y - 95));
    this.y += (desiredY - this.y) * Math.min(1, dt * 2.5);

    if (this.roarFlash > 0) this.roarFlash = Math.max(0, this.roarFlash - dt * 2.5);

    // Attack cycle: telegraph 0.65s -> launch readable projectile!
    if (this.telegraphTimer > 0) {
      this.telegraphTimer -= dt;
      if (this.telegraphTimer <= 0) {
        this._fireAttack(broker, worldSpeed, sound);
        this.telegraphType = null;
        this.attackCooldown = 1.95;
      }
    } else if (this.enterProgress >= 0.85) {
      this.attackCooldown -= dt;
      if (this.attackCooldown <= 0) {
        this.telegraphType = Math.random() < 0.55 ? 'low_bomb' : 'high_beam';
        this.telegraphTimer = 0.65;
        this.roarFlash = 1.0;
        sound.phaseChange(true);
      }
    }

    // Update projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x -= p.vx * dt;
      p.rot += p.vrot * dt;
      if (p.x + p.w < -80 || p.smashed) {
        this.projectiles[i] = this.projectiles[this.projectiles.length - 1];
        this.projectiles.pop();
      }
    }
  }

  _fireAttack(broker, worldSpeed, sound) {
    const speed = Math.max(460, worldSpeed * 1.38);
    if (this.telegraphType === 'low_bomb') {
      // Low rolling Red Short Candle — JUMP over it!
      this.projectiles.push({
        type: 'low_bomb',
        x: this.x - 45,
        y: broker.y - 26,
        w: 32,
        h: 24,
        vx: speed,
        rot: 0,
        vrot: -8,
        smashed: false,
      });
    } else {
      // Head-height Red Margin Swipe — SLIDE under it!
      this.projectiles.push({
        type: 'high_beam',
        x: this.x - 50,
        y: broker.y - 58,
        w: 58,
        h: 20,
        vx: speed * 1.05,
        rot: 0,
        vrot: 0,
        smashed: false,
      });
    }
    sound.dash();
  }

  draw(ctx, time) {
    if (!this.active) return;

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
        ctx.font = '900 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PUT', 0, 1);
      } else {
        ctx.fillStyle = '#240912';
        ctx.strokeStyle = '#ff3d5a';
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
        ctx.fillText('SLIDE ↓', p.x + p.w * 0.5, p.y + 8);
      }
      ctx.restore();
    }

    // 2. Draw Cel-Shaded Giant Mecha-Bear Boss!
    const bob = Math.sin(time * 5) * 8;
    const bx = this.x;
    const by = this.y + bob;

    ctx.save();
    ctx.translate(bx, by);
    ctx.lineJoin = 'round';

    // Telegraph warning laser/exclamation!
    if (this.telegraphTimer > 0) {
      const warnY = this.telegraphType === 'low_bomb' ? 32 : -8;
      ctx.fillStyle = 'rgba(255, 61, 90, 0.22)';
      ctx.fillRect(-520, warnY - 12, 480, 24);
      ctx.fillStyle = '#ffd54f';
      ctx.font = '900 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(
        this.telegraphType === 'low_bomb' ? '⚠️ JUMP PUT BOMB!' : '⚠️ SLIDE MARGIN SWIPE!',
        -66,
        warnY + 4
      );
    }

    // Thruster flame under bear
    const flameH = 18 + Math.sin(time * 30) * 6;
    ctx.fillStyle = '#ff6d00';
    ctx.beginPath();
    ctx.moveTo(-22, 46);
    ctx.lineTo(0, 46 + flameH);
    ctx.lineTo(22, 46);
    ctx.closePath();
    ctx.fill();

    // Armored Bear Ears
    ctx.fillStyle = '#5c1f2e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-34, -44, 16, 0, Math.PI * 2);
    ctx.arc(34, -44, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Giant Bear Head / Body
    ctx.fillStyle = '#3d1622';
    ctx.beginPath();
    ctx.roundRect(-52, -48, 104, 96, 26);
    ctx.fill();
    // Cel-shade highlight slice
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#592032';
    ctx.fillRect(-52, -48, 34, 96);
    ctx.restore();
    ctx.stroke();

    // Snout
    ctx.fillStyle = '#753344';
    ctx.beginPath();
    ctx.ellipse(-18, 10, 26, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nose
    ctx.fillStyle = '#090e1a';
    ctx.beginPath();
    ctx.ellipse(-28, 3, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Roaring jagged jaw
    ctx.fillStyle = '#ff1744';
    ctx.beginPath();
    ctx.roundRect(-34, 16, 30, this.roarFlash > 0 ? 15 : 8, 4);
    ctx.fill();
    ctx.stroke();

    // Glowing Crimson Visor Eyes
    ctx.fillStyle = '#ff1744';
    ctx.beginPath();
    ctx.roundRect(-38, -22, 34, 14, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-32, -18, 10, 5);

    // Angry furrowed brow plate
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.moveTo(-42, -28);
    ctx.lineTo(-4, -18);
    ctx.lineTo(-4, -26);
    ctx.lineTo(-42, -35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Name tag above boss
    ctx.fillStyle = '#ff3d5a';
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MEGA BEAR BOSS', 0, -64);

    ctx.restore();
  }
}
