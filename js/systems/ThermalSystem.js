/**
 * ThermalSystem: updates strip temperatures from player heating/cooling and ambient dissipation.
 */
class ThermalSystem {
  update(strips, selectedStrip, input, dt, particles, audio) {
    for (const strip of strips) {
      if (strip.isLocked) continue;

      const mobility = Math.max(0.1, 1 - strip.hardening / 100);
      let activeControl = false;

      if (strip === selectedStrip) {
        if (input.isHeating()) {
          strip.temperature += strip.heatRate * mobility * dt;
          activeControl = true;
          audio.playHeatTick(true);
          if (Math.random() < 0.35) {
            const tip = strip.getTipPosition();
            particles.emit(tip.x, tip.y, {
              color: '#ff8c1a',
              speed: 25,
              maxLife: 0.45,
              size: 2.5,
              gravity: -30
            });
          }
        } else if (input.isCooling()) {
          strip.temperature -= strip.coolRate * mobility * dt;
          activeControl = true;
          audio.playHeatTick(false);
          if (Math.random() < 0.35) {
            const tip = strip.getTipPosition();
            particles.emit(tip.x, tip.y, {
              color: '#7dd3fc',
              speed: 20,
              maxLife: 0.4,
              size: 2.2,
              gravity: 15
            });
          }
        }
      }

      // Gentle ambient drift toward ambientTemp when not actively heated/cooled
      if (!activeControl) {
        const diff = strip.ambientTemp - strip.temperature;
        strip.temperature += diff * 0.08 * dt;
      }

      strip.temperature = Math.max(strip.minTemp, Math.min(strip.maxTemp, strip.temperature));
    }
  }
}
