/**
 * Timer utility for tracking elapsed level time and cooldowns.
 */
class Timer {
  constructor() {
    this.elapsed = 0;
    this.running = false;
  }

  start() {
    this.running = true;
  }

  stop() {
    this.running = false;
  }

  reset() {
    this.elapsed = 0;
  }

  update(dt) {
    if (this.running) {
      this.elapsed += dt;
    }
  }

  getFormatted() {
    return `${this.elapsed.toFixed(1)}s`;
  }
}
