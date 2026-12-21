/**
 * LevelManager: handles level creation, switching, and unlock state.
 */
class LevelManager {
  constructor() {
    this.currentLevelIndex = 1;
    this.unlockedLevel = 2; // Both levels accessible from Level Selection
    this.currentLevel = null;
  }

  loadLevel(levelNumber) {
    this.currentLevelIndex = levelNumber;
    if (levelNumber === 2) {
      this.currentLevel = createLevel2();
    } else {
      this.currentLevel = createLevel1();
    }
    return this.currentLevel;
  }

  resetCurrentLevel() {
    return this.loadLevel(this.currentLevelIndex);
  }
}
