// Particle Effects, Afterimages, and Floating Text System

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
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.9) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 40,
        size: size * (0.6 + Math.random() * 0.8),
        color,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        gravity: 540,
        shape: 'rect',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
      });
    }
  }

  dollarBurst(x, y, count = 6, color = '#00e676') {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 150 - 30,
        vy: -80 - Math.random() * 140,
        size: 13 + Math.random() * 5,
        color,
        life: 0.55 + Math.random() * 0.3,
        maxLife: 0.85,
        gravity: 220,
        shape: 'dollar',
        rot: (Math.random() - 0.5) * 0.4,
        vrot: (Math.random() - 0.5) * 2.5,
      });
    }
  }

  paperTrail(x, y) {
    this.particles.push({
      x,
      y,
      vx: -90 - Math.random() * 70,
      vy: -25 - Math.random() * 40,
      size: 6,
      color: 'rgba(235, 245, 255, 0.85)',
      life: 0.55,
      maxLife: 0.55,
      gravity: 75,
      shape: 'paper',
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 8,
    });
  }

  addFloatingText(x, y, text, color = '#00e676', scale = 1) {
    this.texts.push({
      x,
      y,
      vy: -78,
      text,
      color,
      scale,
      life: 0.95,
      maxLife: 0.95,
    });
  }

  addAfterimage(x, y, sliding, color = 'rgba(0, 212, 255, 0.45)') {
    this.afterimages.push({
      x,
      y,
      sliding,
      color,
      life: 0.22,
      maxLife: 0.22,
    });
  }

  update(dt, worldSpeed) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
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
        this.texts.splice(i, 1);
        continue;
      }
      t.y += t.vy * dt;
      t.vy *= 0.96;
    }

    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.life -= dt;
      if (a.life <= 0) {
        this.afterimages.splice(i, 1);
        continue;
      }
      a.x -= worldSpeed * dt;
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.rings.splice(i, 1);
        continue;
      }
      const p = 1 - r.life / r.maxLife;
      r.r = 8 + (r.maxR - 8) * p;
      r.x -= worldSpeed * 0.3 * dt;
    }
  }

  draw(ctx) {
    // Shockwave rings (Double Jump, Dash, Fever)
    for (const r of this.rings) {
      const alpha = Math.max(0, r.life / r.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 3.5 * alpha + 1;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r, r.r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Dash afterimages
    for (const a of this.afterimages) {
      const alpha = (a.life / a.maxLife) * 0.55;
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
    for (const p of this.particles) {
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
    for (const t of this.texts) {
      const alpha = Math.min(1, (t.life / t.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${Math.round(15 * t.scale)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(6, 10, 18, 0.9)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }
  }
}
