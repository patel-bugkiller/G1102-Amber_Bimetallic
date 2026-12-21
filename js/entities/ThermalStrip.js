/**
 * Bimetallic Thermal Strip entity.
 * Models two bonded metal layers with different thermal expansion coefficients.
 */
class ThermalStrip {
  constructor(config) {
    this.id = config.id;
    this.label = config.label || config.id;
    this.x = config.x;
    this.y = config.y;
    this.length = config.length || 140;
    this.thickness = config.thickness || 14;

    // Thermal properties
    this.ambientTemp = config.ambientTemp !== undefined ? config.ambientTemp : 25;
    this.temperature = this.ambientTemp;
    this.minTemp = config.minTemp !== undefined ? config.minTemp : 10;
    this.maxTemp = config.maxTemp !== undefined ? config.maxTemp : 240;
    this.targetTemp = config.targetTemp;
    this.tolerance = config.tolerance || 8;
    this.heatRate = config.heatRate || 48;
    this.coolRate = config.coolRate || 42;

    // Bimetallic material properties (e.g., Brass vs Invar)
    this.alpha1 = config.alpha1 || 19e-6; // Top/left layer expansion coeff
    this.alpha2 = config.alpha2 || 1.2e-6; // Bottom/right layer expansion coeff
    this.maxBendAngle = config.maxBendAngle || 42; // degrees
    this.bendAngle = 0; // degrees

    // Resin hardening (0 to 100%)
    this.hardening = 0;
    this.isLocked = false;
    this.selected = false;
  }

  reset() {
    this.temperature = this.ambientTemp;
    this.bendAngle = 0;
    this.hardening = 0;
    this.isLocked = false;
  }

  getThermalState() {
    const diff = this.temperature - this.targetTemp;
    if (Math.abs(diff) <= this.tolerance) return 'CORRECT';
    return diff < 0 ? 'UNDERHEATED' : 'OVERHEATED';
  }

  isWithinTolerance() {
    return this.getThermalState() === 'CORRECT';
  }

  /**
   * Returns the tip position of the bent strip in world coordinates.
   */
  getTipPosition() {
    const rad = (this.bendAngle * Math.PI) / 180;
    return {
      x: this.x + Math.cos(rad) * this.length,
      y: this.y + Math.sin(rad) * this.length
    };
  }

  /**
   * Returns bounding box for resin collision and mouse picking.
   */
  getBounds() {
    const tip = this.getTipPosition();
    const minX = Math.min(this.x, tip.x) - 14;
    const maxX = Math.max(this.x, tip.x) + 14;
    const minY = Math.min(this.y, tip.y) - 18;
    const maxY = Math.max(this.y, tip.y) + 18;
    return {
      x: minX,
      y: minY,
      w: maxX - minX,
      h: maxY - minY
    };
  }
}
