/**
 * BimetallicSystem: computes differential thermal expansion and bending angle.
 * Formula: deltaEpsilon = (alpha1 - alpha2) * (T - T_ambient)
 * Curvature kappa ~ (6 * deltaEpsilon) / thickness
 * Angle = clamp(kappa * length * scale, -maxBendAngle, maxBendAngle)
 */
class BimetallicSystem {
  update(strips, dt) {
    for (const strip of strips) {
      if (strip.isLocked) continue;

      const deltaT = strip.temperature - strip.ambientTemp;
      const deltaAlpha = strip.alpha1 - strip.alpha2;
      const deltaEpsilon = deltaAlpha * deltaT;

      // Convert differential strain into bending angle in degrees
      const curvature = (6 * deltaEpsilon) / (strip.thickness * 0.001);
      const rawAngle = (curvature * strip.length * 0.015) * (180 / Math.PI);
      const targetAngle = Math.max(-strip.maxBendAngle, Math.min(strip.maxBendAngle, rawAngle));

      // Hardening slows mechanical response
      const responseFactor = Math.max(0.08, 1 - strip.hardening / 100);
      strip.bendAngle += (targetAngle - strip.bendAngle) * Math.min(1, 8 * responseFactor * dt);
    }
  }
}
