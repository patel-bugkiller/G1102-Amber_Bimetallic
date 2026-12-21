/**
 * Bounded particle system for heat sparks, cooling mist, resin splashes, and ambient dust.
 */
class ParticleSystem {
  constructor(maxParticles = 240) {
    this.maxParticles = maxParticles;
    this.particles = [];
  }

  emit(x, y, options = {}) {
    if (this.particles.length >= this.maxParticles) {
      this.particles.shift();
    }
    const angle = options.angle !== undefined ? options.angle : Math.random() * Math.PI * 2;
    const speed = options.speed !== undefined ? options.speed : 20 + Math.random() * 40;
    this.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: options.maxLife || 0.6 + Math.random() * 0.5,
      size: options.size || 2 + Math.random() * 3,
      color: options.color || '#ffb32c',
      gravity: options.gravity !== undefined ? options.gravity : 0
    });
  }

  burst(x, y, count, options = {}) {
    for (let i = 0; i < count; i++) {
      this.emit(x, y, options);
    }
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  render(ctx) {
    for (const p of this.particles) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  clear() {
    this.particles.length = 0;
  }
}
