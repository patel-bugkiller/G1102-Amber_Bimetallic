/**
 * Centralized Input handler for keyboard and mouse.
 * Prevents default browser scrolling on gameplay keys.
 */
class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.mouseX = 0;
    this.mouseY = 0;
    this.callbacks = {
      onPrevMechanism: null,
      onNextMechanism: null,
      onActivateSwitch: null,
      onPause: null,
      onRestart: null,
      onClick: null
    };

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onMouseMove = this._handleMouseMove.bind(this);
    this._onMouseDown = this._handleMouseDown.bind(this);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    this.canvas.addEventListener('mousemove', this._onMouseMove);
    this.canvas.addEventListener('mousedown', this._onMouseDown);
  }

  _handleKeyDown(e) {
    const blockedKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', ' '];
    if (blockedKeys.includes(e.key) || blockedKeys.includes(e.code)) {
      e.preventDefault();
    }

    const code = e.code;
    if (!this.keys.has(code)) {
      if (code === 'KeyA' || code === 'ArrowLeft') {
        if (this.callbacks.onPrevMechanism) this.callbacks.onPrevMechanism();
      } else if (code === 'KeyD' || code === 'ArrowRight') {
        if (this.callbacks.onNextMechanism) this.callbacks.onNextMechanism();
      } else if (code === 'Space' || code === 'KeyE') {
        if (this.callbacks.onActivateSwitch) this.callbacks.onActivateSwitch();
      } else if (code === 'Escape') {
        if (this.callbacks.onPause) this.callbacks.onPause();
      } else if (code === 'KeyR') {
        if (this.callbacks.onRestart) this.callbacks.onRestart();
      }
    }

    this.keys.add(code);
  }

  _handleKeyUp(e) {
    this.keys.delete(e.code);
  }

  _getCanvasCoords(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  _handleMouseMove(e) {
    const pos = this._getCanvasCoords(e);
    this.mouseX = pos.x;
    this.mouseY = pos.y;
  }

  _handleMouseDown(e) {
    const pos = this._getCanvasCoords(e);
    if (this.callbacks.onClick) {
      this.callbacks.onClick(pos.x, pos.y);
    }
  }

  isHeating() {
    return this.keys.has('KeyW') || this.keys.has('ArrowUp');
  }

  isCooling() {
    return this.keys.has('KeyS') || this.keys.has('ArrowDown');
  }

  clearKeys() {
    this.keys.clear();
  }
}
