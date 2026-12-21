/**
 * Moving Amber-Resin Drip hazard entity (used in Level 2).
 */
class ResinDrip {
  constructor(config) {
    this.id = config.id;
    this.startX = config.x;
    this.startY = config.y;
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius || 10;
    this.speedY = config.speedY || 110;
    this.swayAmp = config.swayAmp || 0;
    this.swayFreq = config.swayFreq || 2;
    this.maxY = config.maxY || 720;
    this.time = config.phaseOffset || 0;
    this.hardeningAmount = config.hardeningAmount || 25;
  }

  reset() {
    this.x = this.startX;
    this.y = this.startY;
    this.time = 0;
  }

  update(dt) {
    this.time += dt;
    this.y += this.speedY * dt;
    this.x = this.startX + Math.sin(this.time * this.swayFreq) * this.swayAmp;

    if (this.y - this.radius > this.maxY) {
      this.y = this.startY;
    }
  }
}
