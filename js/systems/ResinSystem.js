/**
 * ResinSystem: updates moving resin drips, detects strip collisions, and tracks hardening.
 */
class ResinSystem {
  update(level, dt, particles, audio) {
    if (!level.resinDrips || level.resinDrips.length === 0) {
      return { blocked: false };
    }

    for (const drip of level.resinDrips) {
      drip.update(dt);

      for (const strip of level.strips) {
        const bounds = strip.getBounds();
        if (Collision.circleIntersectsRect(drip.x, drip.y, drip.radius, bounds.x, bounds.y, bounds.w, bounds.h)) {
          strip.hardening = Math.min(100, strip.hardening + drip.hardeningAmount);
          if (strip.hardening >= 100) {
            strip.isLocked = true;
          }
          audio.playResinHit();
          particles.burst(drip.x, drip.y, 10, {
            color: '#f59e0b',
            speed: 55,
            maxLife: 0.5,
            size: 3,
            gravity: 120
          });
          drip.reset();
        }
      }
    }

    const anyLocked = level.strips.some((s) => s.isLocked);
    return {
      blocked: anyLocked,
      reason: anyLocked ? 'A critical bimetallic strip was permanently hardened by amber resin.' : ''
    };
  }
}
