/**
 * MirrorPanel entity that rotates in exact 45-degree increments.
 */
class MirrorPanel {
  constructor(config) {
    this.id = config.id;
    this.label = config.label || config.id;
    this.x = config.x;
    this.y = config.y;
    this.length = config.length || 76;

    this.initialAngle = config.angle !== undefined ? config.angle : 0;
    this.targetAngle = this.initialAngle;
    this.currentAngle = this.initialAngle;
    this.rotationSpeed = 240; // degrees per second
  }

  reset() {
    this.targetAngle = this.initialAngle;
    this.currentAngle = this.initialAngle;
  }

  rotate45() {
    this.targetAngle = (this.targetAngle + 45) % 360;
  }

  update(dt) {
    let diff = this.targetAngle - this.currentAngle;
    if (diff < 0) diff += 360;
    if (diff > 0.2) {
      const step = this.rotationSpeed * dt;
      if (step >= diff) {
        this.currentAngle = this.targetAngle;
      } else {
        this.currentAngle = (this.currentAngle + step) % 360;
      }
    } else {
      this.currentAngle = this.targetAngle;
    }
  }

  getEndpoints() {
    const rad = (this.currentAngle * Math.PI) / 180;
    const half = this.length / 2;
    const dx = Math.cos(rad) * half;
    const dy = Math.sin(rad) * half;
    return {
      x1: this.x - dx,
      y1: this.y - dy,
      x2: this.x + dx,
      y2: this.y + dy
    };
  }

  /**
   * Returns unit normal vector for reflection calculation.
   */
  getNormal() {
    const rad = (this.currentAngle * Math.PI) / 180;
    return {
      nx: -Math.sin(rad),
      ny: Math.cos(rad)
    };
  }
}
