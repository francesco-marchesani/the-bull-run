// Playable Wall Street Investor Protagonist (Cel-Shaded Art + Squash/Stretch Fluid Animations)

import { drawInvestorCelShaded, INVESTORS } from './investors.js?v=39';

export class Broker {
  constructor() {
    this.investor = INVESTORS[0];
    this.reset(200, 320);
  }

  setInvestor(investor) {
    this.investor = investor || INVESTORS[0];
  }

  reset(x, y) {
    this.baseX = x;
    this.x = x;
    this.y = y; // feet Y
    this.vy = 0;

    this.standWidth = 32;
    this.standHeight = 56;
    this.slideWidth = 48;
    this.slideHeight = 28;

    this.grounded = true;
    this.jumpsUsed = 0;
    this.maxJumps = 2;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    this.sliding = false;
    this.slideHold = false;
    this.slideTimer = 0;

    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashMaxCooldown = 2.4;

    this.runCycle = 0;
    this.flipAngle = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.celebrating = false;
    this.dead = false;
  }

  getHitbox() {
    const w = this.sliding ? this.slideWidth - 8 : this.standWidth - 6;
    const h = this.sliding ? this.slideHeight - 4 : this.standHeight - 6;
    return {
      x: this.x - w * 0.5,
      y: this.y - h,
      w,
      h,
    };
  }

  requestJump(sound, particles) {
    this.jumpBufferTimer = 0.14;
    return this._tryConsumeJump(sound, particles);
  }

  releaseJump() {
    if (this.vy < -280) {
      this.vy *= 0.64;
    }
  }

  _tryConsumeJump(sound, particles) {
    if (this.jumpBufferTimer <= 0) return false;

    const canGroundJump = this.grounded || this.coyoteTimer > 0;
    if (canGroundJump) {
      this.vy = -665;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.jumpsUsed = 1;
      this.sliding = false;
      this.flipAngle = 0;
      this.squashX = 0.82;
      this.squashY = 1.22;
      sound.jump();
      particles.burst(this.x, this.y, this.investor.accent, 7, 130, 3.5);
      return true;
    }

    if (this.jumpsUsed < this.maxJumps) {
      this.vy = -615;
      this.jumpsUsed = 2;
      this.jumpBufferTimer = 0;
      this.sliding = false;
      this.flipAngle = 0.01;
      this.squashX = 0.85;
      this.squashY = 1.18;
      sound.doubleJump();
      particles.shockwave(this.x, this.y, '#00d4ff', 44);
      particles.burst(this.x, this.y - 6, '#00d4ff', 10, 170, 3.5);
      return true;
    }

    return false;
  }

  startSlide(sound, particles) {
    this.slideHold = true;
    if (!this.grounded && this.dashTimer <= 0) {
      this.vy = Math.max(this.vy, 740);
    }
    if (!this.sliding) {
      this.sliding = true;
      this.slideTimer = 0.42;
      sound.slide();
      if (this.grounded) {
        particles.burst(this.x - 10, this.y, '#8ca0bc', 6, 110, 3);
      }
    }
  }

  endSlide() {
    this.slideHold = false;
  }

  triggerDash(sound, particles, diamondHandsActive) {
    if (this.dashCooldown > 0 || this.dashTimer > 0) return false;
    this.dashTimer = 0.28;
    const isGhost = this.investor.id === 'ghost';
    const isCathie = this.investor.id === 'wood';
    const isQuant = this.investor.id === 'quant';
    const baseCd = isGhost ? 2.16 : isCathie ? 2.21 : isQuant ? 2.28 : 2.4;
    this.dashMaxCooldown = diamondHandsActive ? baseCd * 0.55 : baseCd;
    this.dashCooldown = this.dashMaxCooldown;
    this.vy = 0;
    this.sliding = false;
    sound.dash();
    particles.shockwave(this.x, this.y - 26, '#00d4ff', 54);
    particles.burst(this.x - 12, this.y - 28, '#00d4ff', 14, 240, 4.5);
    particles.addFloatingText(this.x + 12, this.y - 66, 'BUY THE DIP!', '#00d4ff', 0.9);
    return true;
  }

  isDashing() {
    return this.dashTimer > 0;
  }

  update(dt, worldSpeed, sound, particles, activePowerups) {
    const prevY = this.y;

    if (this.jumpBufferTimer > 0) this.jumpBufferTimer -= dt;
    if (this.coyoteTimer > 0) this.coyoteTimer -= dt;

    // Smoothly spring squash & stretch back to (1, 1)
    this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

    const invCdRate = this.investor.id === 'ghost' ? 1.1 : this.investor.id === 'wood' ? 1.08 : this.investor.id === 'quant' ? 1.05 : 1.0;
    const cdRate = (activePowerups.diamond > 0 ? 1.8 : 1.0) * invCdRate;
    if (this.dashCooldown > 0) {
      this.dashCooldown = Math.max(0, this.dashCooldown - dt * cdRate);
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.vy = 0;
      this.x = this.baseX + 34 * Math.sin((this.dashTimer / 0.28) * Math.PI);
      if (Math.random() < 0.75) {
        particles.addAfterimage(
          this.x,
          this.y,
          this.sliding,
          activePowerups.bull > 0 ? 'rgba(0, 230, 118, 0.55)' : 'rgba(0, 212, 255, 0.5)'
        );
      }
    } else {
      this.x += (this.baseX - this.x) * Math.min(1, dt * 12);
      // Apex Hang-Time: slightly lighter gravity near jump peak for crisp Mario/Celeste feel!
      const gravity = !this.grounded && Math.abs(this.vy) < 120 ? 1500 : 1820;
      this.vy += gravity * dt;
      this.y += this.vy * dt;
    }

    if (this.sliding) {
      this.slideTimer -= dt;
      if (this.slideTimer <= 0 && !this.slideHold) {
        this.sliding = false;
      }
    }

    if (this.grounded) {
      const prevStep = Math.floor(this.runCycle / Math.PI);
      this.runCycle += dt * (worldSpeed * 0.039);
      const nextStep = Math.floor(this.runCycle / Math.PI);
      // Spawn subtle tactile footstep dust puffs on every real stride contact!
      if (nextStep !== prevStep && !this.sliding && particles) {
        particles.burst(this.x - 6, this.y - 2, 'rgba(226, 232, 240, 0.55)', 3, 62, 2.4);
      }
      this.flipAngle = 0;
    } else if (this.flipAngle > 0) {
      this.flipAngle += dt * 13.5;
      if (this.flipAngle >= Math.PI * 2) {
        this.flipAngle = 0;
      }
    }

    if (activePowerups.bull > 0 && Math.random() < 0.45) {
      particles.addAfterimage(this.x, this.y, this.sliding, 'rgba(0, 230, 118, 0.45)');
    }

    this._tryConsumeJump(sound, particles);

    return prevY;
  }

  draw(ctx, time, activePowerups) {
    ctx.save();
    ctx.translate(this.x, this.y);

    // Bull Rush emerald aura
    if (activePowerups.bull > 0) {
      ctx.save();
      const pulse = 1 + Math.sin(time * 18) * 0.1;
      const grad = ctx.createRadialGradient(0, -28, 8, 0, -28, 48 * pulse);
      grad.addColorStop(0, 'rgba(0, 230, 118, 0.42)');
      grad.addColorStop(1, 'rgba(0, 230, 118, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, -28, 48 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Stop-Loss Shield crisp cel-shaded cyan barrier (zero shadowBlur!)
    if (activePowerups.shield > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, -28, 38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#00d4ff';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.arc(0, -28, 38, time * 2.5, time * 2.5 + Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // QE Magnet golden pulse rings
    if (activePowerups.magnet > 0) {
      ctx.save();
      const r = 24 + ((time * 70) % 34);
      ctx.strokeStyle = `rgba(255, 179, 0, ${1 - (r - 24) / 34})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -28, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Double-jump somersault
    if (this.flipAngle > 0) {
      ctx.translate(0, -28);
      ctx.rotate(this.flipAngle);
      ctx.translate(0, 28);
    }

    // Smooth squash/stretch (leg stride bob & torso lean handled inside the articulated rig!)
    ctx.scale(this.squashX, this.squashY);

    drawInvestorCelShaded(ctx, this.investor, {
      runCycle: this.runCycle,
      sliding: this.sliding,
      grounded: this.grounded,
      vy: this.vy,
      time,
      dashing: this.dashTimer > 0,
      celebrating: this.celebrating,
      scale: 1.06,
    });

    ctx.restore();
  }
}
