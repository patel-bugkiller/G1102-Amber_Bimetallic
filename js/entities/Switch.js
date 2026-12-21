/**
 * Interactive Switch entity linked to a MirrorPanel.
 */
class Switch {
  constructor(config) {
    this.id = config.id;
    this.label = config.label || config.id;
    this.x = config.x;
    this.y = config.y;
    this.radius = config.radius || 20;
    this.targetMirrorId = config.targetMirrorId;
    this.active = false;
    this.hovered = false;
    this.selected = false;
  }

  reset() {
    this.active = false;
    this.hovered = false;
    this.selected = false;
  }

  toggle() {
    this.active = !this.active;
  }
}
