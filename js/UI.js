/**
 * UI Manager: handles all DOM overlays, menus, HUD updates, and button bindings.
 */
class UI {
  constructor(handlers) {
    this.handlers = handlers;

    this.hud = document.getElementById('hud');
    this.overlays = {
      MENU: document.getElementById('menu-main'),
      LEVELS: document.getElementById('menu-levels'),
      INSTRUCTIONS: document.getElementById('menu-instructions'),
      CONTROLS: document.getElementById('menu-controls'),
      CREDITS: document.getElementById('menu-credits'),
      PAUSED: document.getElementById('menu-pause'),
      VICTORY: document.getElementById('menu-victory'),
      DEFEAT: document.getElementById('menu-defeat')
    };

    this._bindButtons();
  }

  _bindButtons() {
    document.getElementById('btn-start').addEventListener('click', () => this.handlers.onStartLevel(1));
    document.getElementById('btn-level-select').addEventListener('click', () => this.showOverlay('LEVELS'));
    document.getElementById('btn-instructions').addEventListener('click', () => this.showOverlay('INSTRUCTIONS'));
    document.getElementById('btn-controls').addEventListener('click', () => this.showOverlay('CONTROLS'));
    document.getElementById('btn-credits').addEventListener('click', () => this.showOverlay('CREDITS'));

    document.getElementById('btn-play-l1').addEventListener('click', () => this.handlers.onStartLevel(1));
    document.getElementById('btn-play-l2').addEventListener('click', () => this.handlers.onStartLevel(2));

    document.querySelectorAll('.back-to-menu').forEach((btn) => {
      btn.addEventListener('click', () => this.showOverlay('MENU'));
    });

    document.getElementById('btn-pause-hud').addEventListener('click', () => this.handlers.onPause());
    document.getElementById('btn-restart-hud').addEventListener('click', () => this.handlers.onRestart());
    document.getElementById('btn-mute').addEventListener('click', (e) => {
      const muted = this.handlers.onToggleMute();
      e.target.textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-resume').addEventListener('click', () => this.handlers.onResume());
    document.getElementById('btn-restart-pause').addEventListener('click', () => this.handlers.onRestart());
    document.getElementById('btn-menu-pause').addEventListener('click', () => this.handlers.onMainMenu());

    document.getElementById('btn-next-level').addEventListener('click', () => this.handlers.onNextLevel());
    document.getElementById('btn-replay').addEventListener('click', () => this.handlers.onRestart());
    document.getElementById('btn-menu-victory').addEventListener('click', () => this.handlers.onMainMenu());

    document.getElementById('btn-restart-defeat').addEventListener('click', () => this.handlers.onRestart());
    document.getElementById('btn-menu-defeat').addEventListener('click', () => this.handlers.onMainMenu());
  }

  showOverlay(name) {
    Object.values(this.overlays).forEach((el) => el.classList.add('hidden'));
    if (name && this.overlays[name]) {
      this.overlays[name].classList.remove('hidden');
    }
    this.hud.classList.toggle('hidden', name !== null);
  }

  updateHUD(level, selectedStrip, selectedMirror, circuitStatus) {
    if (!level) return;
    document.getElementById('hud-level').textContent = level.name;
    document.getElementById('hud-objective').textContent = level.objective;

    if (selectedStrip) {
      document.getElementById('hud-temp').textContent = `${Math.round(selectedStrip.temperature)}°C`;
      document.getElementById('hud-target').textContent = `${selectedStrip.targetTemp}°C ±${selectedStrip.tolerance}°C`;
      const state = selectedStrip.getThermalState();
      const stateEl = document.getElementById('hud-thermal-state');
      stateEl.textContent = state;
      stateEl.className = `value state-badge ${state.toLowerCase()}`;
      document.getElementById('hud-bend').textContent = `${selectedStrip.bendAngle.toFixed(1)}°`;
      document.getElementById('hud-resin').textContent = `${Math.round(selectedStrip.hardening)}%`;
    }

    document.getElementById('hud-resin-wrap').style.display = level.hasResin ? 'flex' : 'none';
    document.getElementById('hud-mirror').textContent = selectedMirror ? `${Math.round(selectedMirror.targetAngle)}°` : '0°';
    document.getElementById('hud-circuit').textContent = `${circuitStatus.latchedCount} / ${circuitStatus.totalCount}`;
  }

  showVictory(level, timeFormatted) {
    document.getElementById('victory-level-name').textContent = `${level.name} — Complete`;
    document.getElementById('victory-time').textContent = timeFormatted;
    const nextBtn = document.getElementById('btn-next-level');
    nextBtn.style.display = level.id < 2 ? 'block' : 'none';
    this.showOverlay('VICTORY');
  }

  showDefeat(reason) {
    document.getElementById('defeat-reason').textContent = reason;
    this.showOverlay('DEFEAT');
  }
}
