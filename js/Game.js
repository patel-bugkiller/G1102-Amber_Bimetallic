/**
 * Game: main controller, state machine, and requestAnimationFrame loop.
 */
class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.state = 'MENU'; // MENU, PLAYING, PAUSED, VICTORY, DEFEAT
    this.lastTime = 0;
    this.rafId = null;

    this.timer = new Timer();
    this.particles = new ParticleSystem();
    this.audio = new AudioManager();
    this.levelManager = new LevelManager();

    this.thermalSystem = new ThermalSystem();
    this.bimetallicSystem = new BimetallicSystem();
    this.mirrorSystem = new MirrorSystem();
    this.circuitSystem = new CircuitSystem();
    this.resinSystem = new ResinSystem();

    this.renderer = new Renderer(this.ctx, this.canvas.width, this.canvas.height);
    this.input = new Input(this.canvas);

    this.selectedStripIndex = 0;
    this.selectedSwitchIndex = 0;

    this.ui = new UI({
      onStartLevel: (num) => this.startLevel(num),
      onPause: () => this.togglePause(),
      onResume: () => this.resume(),
      onRestart: () => this.restartLevel(),
      onNextLevel: () => this.startLevel(2),
      onMainMenu: () => this.goToMenu(),
      onToggleMute: () => this.audio.toggleMute()
    });

    this._bindInputCallbacks();
    this.ui.showOverlay('MENU');
    this._startLoop();
  }

  _bindInputCallbacks() {
    this.input.callbacks.onPrevMechanism = () => {
      if (this.state !== 'PLAYING') return;
      const level = this.levelManager.currentLevel;
      if (!level || level.strips.length === 0) return;
      this.selectedStripIndex = (this.selectedStripIndex - 1 + level.strips.length) % level.strips.length;
      if (level.switches.length > 0) {
        this.selectedSwitchIndex = this.selectedStripIndex % level.switches.length;
      }
    };

    this.input.callbacks.onNextMechanism = () => {
      if (this.state !== 'PLAYING') return;
      const level = this.levelManager.currentLevel;
      if (!level || level.strips.length === 0) return;
      this.selectedStripIndex = (this.selectedStripIndex + 1) % level.strips.length;
      if (level.switches.length > 0) {
        this.selectedSwitchIndex = this.selectedStripIndex % level.switches.length;
      }
    };

    this.input.callbacks.onActivateSwitch = () => {
      if (this.state !== 'PLAYING') return;
      const sw = this.getSelectedSwitch();
      if (sw) this._activateSwitch(sw);
    };

    this.input.callbacks.onPause = () => {
      if (this.state === 'PLAYING' || this.state === 'PAUSED') {
        this.togglePause();
      }
    };

    this.input.callbacks.onRestart = () => {
      if (this.state === 'PLAYING' || this.state === 'PAUSED' || this.state === 'DEFEAT') {
        this.restartLevel();
      }
    };

    this.input.callbacks.onClick = (x, y) => {
      if (this.state !== 'PLAYING') return;
      const level = this.levelManager.currentLevel;
      if (!level) return;

      // Check switch clicks
      for (let i = 0; i < level.switches.length; i++) {
        const sw = level.switches[i];
        if (Collision.pointInCircle(x, y, sw.x, sw.y, sw.radius + 6)) {
          this.selectedSwitchIndex = i;
          this._activateSwitch(sw);
          return;
        }
      }

      // Check mirror direct clicks
      for (const mirror of level.mirrors) {
        if (Collision.pointInCircle(x, y, mirror.x, mirror.y, 40)) {
          mirror.rotate45();
          this.audio.playMirrorRotate();
          return;
        }
      }

      // Check thermal strip clicks
      for (let i = 0; i < level.strips.length; i++) {
        const b = level.strips[i].getBounds();
        if (Collision.pointInRect(x, y, b.x - 10, b.y - 10, b.w + 20, b.h + 20)) {
          this.selectedStripIndex = i;
          return;
        }
      }
    };
  }

  _activateSwitch(sw) {
    const level = this.levelManager.currentLevel;
    if (!level) return;
    sw.toggle();
    this.audio.playSwitch();
    const mirror = level.mirrors.find((m) => m.id === sw.targetMirrorId);
    if (mirror) {
      mirror.rotate45();
      this.audio.playMirrorRotate();
    }
  }

  getSelectedStrip() {
    const level = this.levelManager.currentLevel;
    if (!level || level.strips.length === 0) return null;
    return level.strips[this.selectedStripIndex] || level.strips[0];
  }

  getSelectedSwitch() {
    const level = this.levelManager.currentLevel;
    if (!level || level.switches.length === 0) return null;
    return level.switches[this.selectedSwitchIndex] || level.switches[0];
  }

  getSelectedMirror() {
    const level = this.levelManager.currentLevel;
    const sw = this.getSelectedSwitch();
    if (!level || !sw) return null;
    return level.mirrors.find((m) => m.id === sw.targetMirrorId) || level.mirrors[0];
  }

  startLevel(levelNumber) {
    this.levelManager.loadLevel(levelNumber);
    this.selectedStripIndex = 0;
    this.selectedSwitchIndex = 0;
    this.particles.clear();
    this.input.clearKeys();
    this.timer.reset();
    this.timer.start();
    this.state = 'PLAYING';
    this.ui.showOverlay(null);
  }

  restartLevel() {
    this.startLevel(this.levelManager.currentLevelIndex);
  }

  togglePause() {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      this.timer.stop();
      this.ui.showOverlay('PAUSED');
    } else if (this.state === 'PAUSED') {
      this.resume();
    }
  }

  resume() {
    if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      this.timer.start();
      this.ui.showOverlay(null);
    }
  }

  goToMenu() {
    this.state = 'MENU';
    this.timer.stop();
    this.particles.clear();
    this.ui.showOverlay('MENU');
  }

  _startLoop() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this._update(dt);
      this._render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _update(dt) {
    const level = this.levelManager.currentLevel;
    if (this.state !== 'PLAYING' || !level) return;

    this.timer.update(dt);

    // Update hover state on switches
    for (const sw of level.switches) {
      sw.hovered = Collision.pointInCircle(this.input.mouseX, this.input.mouseY, sw.x, sw.y, sw.radius + 6);
    }

    const selectedStrip = this.getSelectedStrip();
    this.thermalSystem.update(level.strips, selectedStrip, this.input, dt, this.particles, this.audio);
    this.bimetallicSystem.update(level.strips, dt);
    this.mirrorSystem.update(level, dt);

    const resinStatus = this.resinSystem.update(level, dt, this.particles, this.audio);
    if (resinStatus.blocked) {
      this.state = 'DEFEAT';
      this.timer.stop();
      this.audio.playDefeat();
      this.ui.showDefeat(resinStatus.reason);
      return;
    }

    const circuitStatus = this.circuitSystem.update(level, dt, this.particles, this.audio);
    this.particles.update(dt);
    this.ui.updateHUD(level, selectedStrip, this.getSelectedMirror(), circuitStatus);

    if (circuitStatus.allLatched) {
      this.state = 'VICTORY';
      this.timer.stop();
      this.audio.playVictory();
      this.ui.showVictory(level, this.timer.getFormatted());
    }
  }

  _render() {
    this.renderer.render(
      this.levelManager.currentLevel,
      this.mirrorSystem,
      this.particles,
      this.getSelectedStrip(),
      this.getSelectedSwitch()
    );
  }
}
