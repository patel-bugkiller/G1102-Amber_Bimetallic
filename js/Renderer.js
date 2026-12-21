/**
 * Renderer: draws the amber cavern, industrial machinery, light beams,
 * bimetallic strips, mirrors, switches, circuit nodes, resin drips, and particles.
 */
class Renderer {
  constructor(ctx, width, height) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.ambientCrystals = [
      { x: 70, y: 150, r: 34 },
      { x: 1110, y: 180, r: 42 },
      { x: 1050, y: 610, r: 38 },
      { x: 90, y: 620, r: 30 },
      { x: 820, y: 140, r: 26 }
    ];
  }

  render(level, mirrorSystem, particles, selectedStrip, selectedSwitch) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    this._drawCavernBackground(ctx);
    if (!level) return;

    this._drawCircuitConnections(ctx, level);
    this._drawLightBeams(ctx, mirrorSystem.beamSegments);
    this._drawEmitters(ctx, level.emitters);
    this._drawMirrors(ctx, level.mirrors);
    this._drawSwitches(ctx, level.switches, selectedSwitch);
    this._drawThermalStrips(ctx, level.strips, selectedStrip);
    this._drawCircuitNodes(ctx, level.nodes);
    this._drawResinDrips(ctx, level.resinDrips);
    particles.render(ctx);
    this._drawBriefingBanner(ctx, level.briefing);
  }

  _drawCavernBackground(ctx) {
    const grad = ctx.createRadialGradient(
      this.width * 0.5, this.height * 0.45, 60,
      this.width * 0.5, this.height * 0.5, 760
    );
    grad.addColorStop(0, '#24170e');
    grad.addColorStop(0.6, '#130c08');
    grad.addColorStop(1, '#080504');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle industrial grid
    ctx.strokeStyle = 'rgba(255, 179, 44, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Glowing amber fossil formations
    for (const c of this.ambientCrystals) {
      const glow = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, c.r * 2.2);
      glow.addColorStop(0, 'rgba(255, 179, 44, 0.28)');
      glow.addColorStop(1, 'rgba(255, 179, 44, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(217, 119, 6, 0.45)';
      ctx.beginPath();
      ctx.moveTo(c.x, c.y - c.r);
      ctx.lineTo(c.x + c.r * 0.65, c.y + c.r * 0.4);
      ctx.lineTo(c.x - c.r * 0.65, c.y + c.r * 0.4);
      ctx.closePath();
      ctx.fill();
    }
  }

  _drawCircuitConnections(ctx, level) {
    for (const node of level.nodes) {
      for (const targetId of node.connections) {
        const target = level.nodes.find((n) => n.id === targetId);
        if (!target) continue;
        ctx.save();
        ctx.strokeStyle = node.latched ? '#22c55e' : 'rgba(184, 159, 133, 0.28)';
        ctx.lineWidth = node.latched ? 4 : 2;
        ctx.setLineDash(node.latched ? [] : [8, 6]);
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  _drawLightBeams(ctx, segments) {
    for (const seg of segments) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 195, 64, 0.28)';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();

      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawEmitters(ctx, emitters) {
    if (!emitters) return;
    for (const em of emitters) {
      ctx.save();
      ctx.fillStyle = '#3b2818';
      ctx.strokeStyle = '#ffb32c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(em.x, em.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.arc(em.x, em.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawMirrors(ctx, mirrors) {
    for (const mirror of mirrors) {
      const ep = mirror.getEndpoints();
      ctx.save();
      // Pivot mount
      ctx.fillStyle = '#291e16';
      ctx.beginPath();
      ctx.arc(mirror.x, mirror.y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Mirror surface
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ep.x1, ep.y1);
      ctx.lineTo(ep.x2, ep.y2);
      ctx.stroke();

      // Label
      ctx.fillStyle = '#f5e6d3';
      ctx.font = '12px Segoe UI';
      ctx.textAlign = 'center';
      ctx.fillText(`${mirror.label} (${Math.round(mirror.targetAngle)}°)`, mirror.x, mirror.y - 46);
      ctx.restore();
    }
  }

  _drawSwitches(ctx, switches, selectedSwitch) {
    for (const sw of switches) {
      ctx.save();
      ctx.fillStyle = sw.active ? '#d97706' : '#2c2017';
      ctx.strokeStyle = sw === selectedSwitch || sw.hovered ? '#ffd166' : '#b89f85';
      ctx.lineWidth = sw === selectedSwitch ? 3 : 2;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f5e6d3';
      ctx.font = 'bold 12px Segoe UI';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sw.label, sw.x, sw.y);
      ctx.restore();
    }
  }

  _drawThermalStrips(ctx, strips, selectedStrip) {
    for (const strip of strips) {
      const isSelected = strip === selectedStrip;
      const tip = strip.getTipPosition();
      const midX = (strip.x + tip.x) / 2;
      const midY = (strip.y + tip.y) / 2 - strip.bendAngle * 0.4;

      ctx.save();
      // Anchor base
      ctx.fillStyle = '#3f2e21';
      ctx.strokeStyle = isSelected ? '#ffb32c' : '#8b6f56';
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.fillRect(strip.x - 12, strip.y - 18, 24, 36);
      ctx.strokeRect(strip.x - 12, strip.y - 18, 24, 36);

      // Layer 1 (Brass - amber/gold)
      ctx.strokeStyle = strip.isLocked ? '#78350f' : '#f59e0b';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(strip.x, strip.y - 3);
      ctx.quadraticCurveTo(midX, midY - 3, tip.x, tip.y - 3);
      ctx.stroke();

      // Layer 2 (Invar - steel blue/grey)
      ctx.strokeStyle = strip.isLocked ? '#4b5563' : '#94a3b8';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(strip.x, strip.y + 4);
      ctx.quadraticCurveTo(midX, midY + 4, tip.x, tip.y + 4);
      ctx.stroke();

      // Thermal state indicator dot at tip
      const state = strip.getThermalState();
      ctx.fillStyle = state === 'CORRECT' ? '#22c55e' : state === 'OVERHEATED' ? '#ef4444' : '#60a5fa';
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 7, 0, Math.PI * 2);
      ctx.fill();

      // Label & Temp
      ctx.fillStyle = isSelected ? '#ffb32c' : '#f5e6d3';
      ctx.font = 'bold 12px Segoe UI';
      ctx.textAlign = 'center';
      ctx.fillText(
        `${strip.label}: ${Math.round(strip.temperature)}°C / ${strip.targetTemp}°C`,
        strip.x + strip.length * 0.5,
        strip.y - 30
      );

      if (strip.hardening > 0) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = '11px Segoe UI';
        ctx.fillText(`Hardening: ${Math.round(strip.hardening)}%`, strip.x + strip.length * 0.5, strip.y + 34);
      }
      ctx.restore();
    }
  }

  _drawCircuitNodes(ctx, nodes) {
    for (const node of nodes) {
      ctx.save();
      if (node.latched) {
        const glow = ctx.createRadialGradient(node.x, node.y, 4, node.x, node.y, node.radius * 2);
        glow.addColorStop(0, 'rgba(34, 197, 94, 0.45)');
        glow.addColorStop(1, 'rgba(34, 197, 94, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = node.latched ? '#166534' : '#1f1610';
      ctx.strokeStyle = node.latched ? '#22c55e' : node.thermalReady ? '#ffb32c' : '#78624d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f5e6d3';
      ctx.font = 'bold 12px Segoe UI';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, node.x, node.y);

      if (node.requiresLight) {
        ctx.font = '10px Segoe UI';
        ctx.fillStyle = node.litByBeam ? '#ffd166' : '#b89f85';
        ctx.fillText(node.litByBeam ? 'BEAM OK' : 'NEEDS BEAM', node.x, node.y + node.radius + 14);
      }
      ctx.restore();
    }
  }

  _drawResinDrips(ctx, drips) {
    if (!drips) return;
    for (const drip of drips) {
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.shadowColor = '#ffb32c';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(drip.x, drip.y, drip.radius, 0, Math.PI * 2);
      ctx.fill();

      // Teardrop tail
      ctx.beginPath();
      ctx.moveTo(drip.x - drip.radius * 0.7, drip.y);
      ctx.lineTo(drip.x, drip.y - drip.radius * 1.8);
      ctx.lineTo(drip.x + drip.radius * 0.7, drip.y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  _drawBriefingBanner(ctx, text) {
    if (!text) return;
    ctx.save();
    ctx.fillStyle = 'rgba(12, 9, 7, 0.75)';
    ctx.fillRect(20, this.height - 44, this.width - 40, 30);
    ctx.strokeStyle = 'rgba(255, 179, 44, 0.25)';
    ctx.strokeRect(20, this.height - 44, this.width - 40, 30);

    ctx.fillStyle = '#f5e6d3';
    ctx.font = '13px Segoe UI';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, this.width / 2, this.height - 29);
    ctx.restore();
  }
}
