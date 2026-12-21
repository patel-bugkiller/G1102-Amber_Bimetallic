/**
 * CircuitNode entity representing a circuit latch & optional optical sensor.
 */
class CircuitNode {
  constructor(config) {
    this.id = config.id;
    this.label = config.label || config.id;
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius || 22;

    // Activation requirements
    this.requiredStripId = config.requiredStripId || null;
    this.requiresLight = Boolean(config.requiresLight);

    // Runtime state
    this.litByBeam = false;
    this.thermalReady = false;
    this.latched = false;
    this.pulsePhase = 0;

    // Connected node IDs for visual circuit paths
    this.connections = config.connections || [];
  }

  reset() {
    this.litByBeam = false;
    this.thermalReady = false;
    this.latched = false;
    this.pulsePhase = 0;
  }
}
