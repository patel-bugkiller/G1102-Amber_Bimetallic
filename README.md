# G1102: Amber Bimetallic

A 2D single-screen simulation game built from scratch with HTML5 Canvas, CSS3, and Vanilla JavaScript.

## Game Description

In fossilized amber caverns, you control bimetallic thermal strips, rotating 45° mirror panels, and electrical circuit latches. Heat and cool each strip to exact temperature thresholds while routing amber light beams and avoiding hardening resin drips.

## Gameplay Objective

- **Level 1 — Amber Awakening**: Heat Strip A to `120°C ±8°C` and rotate Mirror M1 to `45°` to engage both circuit latches.
- **Level 2 — The Hardening Depths**: Manage two thermal strips (`145°C ±6°C` and `175°C ±6°C`), align two mirrors (`M1` and `M2`), and avoid moving amber-resin drips that harden strips on contact.

## Technology Stack

- HTML5 Canvas
- CSS3
- Vanilla JavaScript (framework-free, modular architecture)
- Web Audio API (procedural sound effects, no external assets required)

## Project Structure

```
G1102-Amber_Bimetallic/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── js/
    ├── main.js
    ├── Game.js
    ├── Input.js
    ├── Renderer.js
    ├── UI.js
    ├── AudioManager.js
    ├── engine/
    │   ├── Collision.js
    │   ├── ParticleSystem.js
    │   └── Timer.js
    ├── entities/
    │   ├── CircuitNode.js
    │   ├── MirrorPanel.js
    │   ├── ResinDrip.js
    │   ├── Switch.js
    │   └── ThermalStrip.js
    ├── systems/
    │   ├── BimetallicSystem.js
    │   ├── CircuitSystem.js
    │   ├── MirrorSystem.js
    │   ├── ResinSystem.js
    │   └── ThermalSystem.js
    └── levels/
        ├── Level1.js
        ├── Level2.js
        └── LevelManager.js
```

## Controls

- `W` / `Arrow Up`: Increase heating on selected strip
- `S` / `Arrow Down`: Cool down selected strip
- `A` / `Arrow Left`: Select previous mechanism
- `D` / `Arrow Right`: Select next mechanism
- `Space` / `E`: Activate selected switch (rotates mirror 45°)
- `Mouse Click`: Select strip or toggle switch/mirror
- `R`: Restart current level
- `Esc`: Pause / Resume

## How to Run Locally

Open `index.html` directly in any modern desktop web browser (`file://`). No build step or server is required.

## Git Setup

```bash
git remote add origin https://github.com/patel-bugkiller/G1102-Amber_Bimetallic.git
git push -u origin main
```

## Known Limitations

- Terminal/Git CLI execution was unavailable in the current environment (`powershell` executable not found in `%PATH%`), so Git commits and remote push must be run manually in a local terminal.
