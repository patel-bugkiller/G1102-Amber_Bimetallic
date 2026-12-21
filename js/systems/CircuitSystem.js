/**
 * CircuitSystem: evaluates thermal & optical conditions for each circuit latch.
 */
class CircuitSystem {
  update(level, dt, particles, audio) {
    let latchedCount = 0;

    for (const node of level.nodes) {
      const strip = level.strips.find((s) => s.id === node.requiredStripId);
      node.thermalReady = strip ? strip.isWithinTolerance() : true;
      const lightReady = node.requiresLight ? node.litByBeam : true;

      const shouldLatch = node.thermalReady && lightReady;

      if (shouldLatch && !node.latched) {
        node.latched = true;
        audio.playLatchActivate();
        particles.burst(node.x, node.y, 16, {
          color: '#22c55e',
          speed: 75,
          maxLife: 0.65,
          size: 3
        });
      } else if (!shouldLatch && node.latched) {
        node.latched = false;
      }

      if (node.latched) {
        node.pulsePhase += dt * 4;
        latchedCount++;
      }
    }

    return {
      latchedCount,
      totalCount: level.nodes.length,
      allLatched: level.nodes.length > 0 && latchedCount === level.nodes.length
    };
  }
}
