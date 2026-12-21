/**
 * Level 1: Amber Awakening
 * Introductory single-screen cavern with 1 thermal strip, 1 rotating mirror, and 2 circuit nodes.
 */
function createLevel1() {
  return {
    id: 1,
    name: 'LEVEL 1: AMBER AWAKENING',
    objective: 'Heat Strip A to 120°C (±8°C) and rotate Mirror M1 to 45° to engage both latches.',
    briefing: 'Use W/S (or ↑/↓) to heat/cool the bimetallic strip. Click Switch S1 or press Space to rotate Mirror M1 by 45°.',
    hasResin: false,
    emitters: [
      { x: 140, y: 240, dx: 1, dy: 0 }
    ],
    strips: [
      new ThermalStrip({
        id: 'strip-a',
        label: 'Strip A',
        x: 180,
        y: 380,
        length: 145,
        targetTemp: 120,
        tolerance: 8
      })
    ],
    mirrors: [
      new MirrorPanel({
        id: 'mirror-1',
        label: 'M1',
        x: 440,
        y: 240,
        angle: 0
      })
    ],
    switches: [
      new Switch({
        id: 'switch-1',
        label: 'S1',
        x: 560,
        y: 240,
        targetMirrorId: 'mirror-1'
      })
    ],
    nodes: [
      new CircuitNode({
        id: 'node-1',
        label: 'N1',
        x: 260,
        y: 520,
        requiredStripId: 'strip-a',
        requiresLight: false,
        connections: ['node-2']
      }),
      new CircuitNode({
        id: 'node-2',
        label: 'N2',
        x: 440,
        y: 520,
        requiredStripId: 'strip-a',
        requiresLight: true,
        connections: []
      })
    ],
    resinDrips: []
  };
}
