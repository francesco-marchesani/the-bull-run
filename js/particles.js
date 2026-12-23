// High-Performance Particle, Afterimage, Shockwave & Floating Text System (Capped + O(1) Swap-Pop)

const MAX_PARTICLES = 110;
const MAX_TEXTS = 18;
const MAX_AFTERIMAGES = 14;
const MAX_RINGS = 10;

export class ParticleSystem {
  constructor() {
    this.particles = [];
    this.texts = [];
    this.afterimages = [];
    this.rings = [];
  }

  clear() {
    this.particles.length = 0;
    this.texts.length = 0;
    this.afterimages.length = 0;
    this.rings.length = 0;
  }

  shockwave(x, y, color = '#00d4ff', maxRadius = 46) {
    if (this.rings.length >= MAX_RINGS) this.rings.shift();
    this.rings.push({
      x,
      y,
      r: 8,
      maxR: maxRadius,
      color,
      life: 0.28,
      maxLife: 0.28,
    });
  }

  burst(x, y, color, count = 12, speed = 220, size = 4) {
    const budget = Math.min(count, MAX_PARTICLES - this.particles.length + 12);
    for (let i = 0; i < budget; i++) {
      if (this.particles.length >= MAX_PARTICLES) break;
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.9) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 40,
        size: size * (0.6 + Math.random() * 0.8),
        color,
        life: 0.35 + Math.random() * 0.3,
        maxLife: 0.65,
        gravity: 540,
        shape: 'rect',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
      });
    }
  }

  dollarBurst(x, y, count = 6, color = '#00e676') {
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= MAX_PARTICLES) break;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 150 - 30,
        vy: -80 - Math.random() * 140,
        size: 13 + Math.random() * 4,
        color,
        life: 0.52 + Math.random() * 0.25,
        maxLife: 0.77,
        gravity: 220,
        shape: 'dollar',
        rot: (Math.random() - 0.5) * 0.4,
        vrot: (Math.random() - 0.5) * 2.5,
      });
    }
  }

  paperTrail(x, y) {
    if (this.particles.length >= MAX_PARTICLES) return;
    this.particles.push({
      x,
      y,
      vx: -90 - Math.random() * 70,
      vy: -25 - Math.random() * 40,
      size: 6,
      color: 'rgba(235, 245, 255, 0.85)',
      life: 0.5,
      maxLife: 0.5,
      gravity: 75,
      shape: 'paper',
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 8,
    });
  }

  addFloatingText(x, y, text, color = '#00e676', scale = 1) {
    if (this.texts.length >= MAX_TEXTS) this.texts.shift();
    this.texts.push({
      x,
      y,
      vy: -78,
      text,
      color,
      scale,
      life: 0.9,
      maxLife: 0.9,
    });
  }

  addAfterimage(x, y, sliding, color = 'rgba(0, 212, 255, 0.45)') {
    if (this.afterimages.length >= MAX_AFTERIMAGES) this.afterimages.shift();
    this.afterimages.push({
      x,
      y,
      sliding,
      color,
      life: 0.2,
      maxLife: 0.2,
    });
  }

  update(dt, worldSpeed) {
    // O(1) swap-and-pop removal for particles (zero array shifting!)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles[i] = this.particles[this.particles.length - 1];
        this.particles.pop();
        continue;
      }
      p.x += (p.vx - worldSpeed * 0.22) * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.rot += p.vrot * dt;
    }

    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.life -= dt;
      if (t.life <= 0) {
        this.texts[i] = this.texts[this.texts.length - 1];
        this.texts.pop();
        continue;
      }
      t.y += t.vy * dt;
      t.vy *= Math.pow(0.96, dt * 60);
    }

    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.life -= dt;
      if (a.life <= 0) {
        this.afterimages[i] = this.afterimages[this.afterimages.length - 1];
        this.afterimages.pop();
        continue;
      }
      a.x -= worldSpeed * dt;
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.rings[i] = this.rings[this.rings.length - 1];
        this.rings.pop();
        continue;
      }
      const p = 1 - r.life / r.maxLife;
      r.r = 8 + (r.maxR - 8) * p;
      r.x -= worldSpeed * 0.3 * dt;
    }
  }

  draw(ctx) {
    // Shockwave rings
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      const alpha = Math.max(0, r.life / r.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 3.2 * alpha + 1;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r, r.r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Dash afterimages
    for (let i = 0; i < this.afterimages.length; i++) {
      const a = this.afterimages[i];
      const alpha = (a.life / a.maxLife) * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = a.color;
      const h = a.sliding ? 28 : 56;
      const w = a.sliding ? 48 : 28;
      ctx.beginPath();
      ctx.roundRect(a.x - w * 0.5, a.y - h, w, h, 8);
      ctx.fill();
      ctx.restore();
    }

    // Particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === 'dollar') {
        ctx.font = `900 ${Math.round(p.size)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0);
      } else if (p.shape === 'paper') {
        ctx.fillRect(-p.size * 0.7, -p.size * 0.45, p.size * 1.4, p.size * 0.9);
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
      }
      ctx.restore();
    }

    // Floating combat / dividend text
    for (let i = 0; i < this.texts.length; i++) {
      const t = this.texts[i];
      const alpha = Math.min(1, (t.life / t.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${Math.round(15 * t.scale)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(6, 10, 18, 0.92)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }
  }
}
