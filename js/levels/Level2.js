/**
 * Level 2: The Hardening Depths
 * Complex cavern with 2 thermal strips, 2 mirrors, 3 circuit nodes, and moving resin drips.
 */
function createLevel2() {
  return {
    id: 2,
    name: 'LEVEL 2: THE HARDENING DEPTHS',
    objective: 'Engage all 3 latches at exact heat thresholds while avoiding hardening resin drips.',
    briefing: 'Use A/D to switch between Strip A & Strip B. Align M1 & M2 to route the amber beam to N3.',
    hasResin: true,
    emitters: [
      { x: 130, y: 210, dx: 1, dy: 0 }
    ],
    strips: [
      new ThermalStrip({
        id: 'strip-a',
        label: 'Strip A',
        x: 170,
        y: 350,
        length: 135,
        targetTemp: 145,
        tolerance: 6,
        heatRate: 52,
        coolRate: 46
      }),
      new ThermalStrip({
        id: 'strip-b',
        label: 'Strip B',
        x: 620,
        y: 340,
        length: 135,
        targetTemp: 175,
        tolerance: 6,
        heatRate: 54,
        coolRate: 46
      })
    ],
    mirrors: [
      new MirrorPanel({
        id: 'mirror-1',
        label: 'M1',
        x: 440,
        y: 210,
        angle: 90
      }),
      new MirrorPanel({
        id: 'mirror-2',
        label: 'M2',
        x: 440,
        y: 470,
        angle: 0
      })
    ],
    switches: [
      new Switch({
        id: 'switch-1',
        label: 'S1',
        x: 550,
        y: 210,
        targetMirrorId: 'mirror-1'
      }),
      new Switch({
        id: 'switch-2',
        label: 'S2',
        x: 330,
        y: 470,
        targetMirrorId: 'mirror-2'
      })
    ],
    nodes: [
      new CircuitNode({
        id: 'node-1',
        label: 'N1',
        x: 240,
        y: 560,
        requiredStripId: 'strip-a',
        requiresLight: false,
        connections: ['node-2']
      }),
      new CircuitNode({
        id: 'node-2',
        label: 'N2',
        x: 680,
        y: 560,
        requiredStripId: 'strip-b',
        requiresLight: false,
        connections: ['node-3']
      }),
      new CircuitNode({
        id: 'node-3',
        label: 'N3',
        x: 880,
        y: 470,
        requiredStripId: 'strip-b',
        requiresLight: true,
        connections: []
      })
    ],
    resinDrips: [
      new ResinDrip({
        id: 'drip-1',
        x: 240,
        y: 95,
        speedY: 105,
        swayAmp: 35,
        swayFreq: 1.8,
        maxY: 680,
        hardeningAmount: 25
      }),
      new ResinDrip({
        id: 'drip-2',
        x: 690,
        y: 95,
        speedY: 125,
        swayAmp: 42,
        swayFreq: 2.2,
        phaseOffset: 1.5,
        maxY: 680,
        hardeningAmount: 25
      }),
      new ResinDrip({
        id: 'drip-3',
        x: 490,
        y: 95,
        speedY: 95,
        swayAmp: 20,
        swayFreq: 1.4,
        phaseOffset: 0.8,
        maxY: 680,
        hardeningAmount: 20
      })
    ]
  };
}
