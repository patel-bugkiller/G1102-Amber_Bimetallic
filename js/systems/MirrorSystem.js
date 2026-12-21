/**
 * MirrorSystem: animates mirror panels and traces light beams with reflections.
 */
class MirrorSystem {
  constructor() {
    this.beamSegments = [];
  }

  update(level, dt) {
    for (const mirror of level.mirrors) {
      mirror.update(dt);
    }

    // Reset beam illumination on circuit nodes
    for (const node of level.nodes) {
      node.litByBeam = false;
    }

    this.beamSegments = [];
    if (!level.emitters) return;

    for (const emitter of level.emitters) {
      this._traceRay(emitter.x, emitter.y, emitter.dx, emitter.dy, level, 0);
    }
  }

  _traceRay(ox, oy, dx, dy, level, depth) {
    if (depth > 6) return;

    let closestT = 1600;
    let hitType = null;
    let hitObj = null;
    let hitPoint = { x: ox + dx * closestT, y: oy + dy * closestT };

    // Check mirror intersections
    for (const mirror of level.mirrors) {
      const ep = mirror.getEndpoints();
      const res = Collision.raySegment(ox, oy, dx, dy, ep.x1, ep.y1, ep.x2, ep.y2);
      if (res && res.t < closestT) {
        closestT = res.t;
        hitType = 'mirror';
        hitObj = mirror;
        hitPoint = { x: res.x, y: res.y };
      }
    }

    // Check circuit node sensor intersections
    for (const node of level.nodes) {
      if (!node.requiresLight) continue;
      // Approximate node as a small target segment perpendicular to ray
      const res = Collision.raySegment(
        ox, oy, dx, dy,
        node.x - node.radius, node.y,
        node.x + node.radius, node.y
      );
      const resV = Collision.raySegment(
        ox, oy, dx, dy,
        node.x, node.y - node.radius,
        node.x, node.y + node.radius
      );
      const hit = res || resV;
      if (hit && hit.t < closestT) {
        closestT = hit.t;
        hitType = 'node';
        hitObj = node;
        hitPoint = { x: hit.x, y: hit.y };
      }
    }

    this.beamSegments.push({ x1: ox, y1: oy, x2: hitPoint.x, y2: hitPoint.y });

    if (hitType === 'node' && hitObj) {
      hitObj.litByBeam = true;
    } else if (hitType === 'mirror' && hitObj) {
      const { nx, ny } = hitObj.getNormal();
      const dot = dx * nx + dy * ny;
      const rx = dx - 2 * dot * nx;
      const ry = dy - 2 * dot * ny;
      const len = Math.hypot(rx, ry) || 1;
      this._traceRay(hitPoint.x, hitPoint.y, rx / len, ry / len, level, depth + 1);
    }
  }
}
