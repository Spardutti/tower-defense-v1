import {
  GAME_WIDTH,
  GAME_HEIGHT,
  CELL_SIZE,
  GRID_COLS,
  GRID_ROWS,
  GRID_COLOR,
  GRID_ALPHA,
} from '../constants/game-constants';

export class GridRenderer {
  private graphics: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene) {
    this.graphics = scene.add.graphics();
    this.drawGrid();
  }

  private drawGrid(): void {
    this.graphics.lineStyle(1, GRID_COLOR, GRID_ALPHA);

    // Draw vertical lines
    for (let x = 0; x <= GRID_COLS; x++) {
      const xPos = x * CELL_SIZE;
      this.graphics.moveTo(xPos, 0);
      this.graphics.lineTo(xPos, GAME_HEIGHT);
    }

    // Draw horizontal lines
    for (let y = 0; y <= GRID_ROWS; y++) {
      const yPos = y * CELL_SIZE;
      this.graphics.moveTo(0, yPos);
      this.graphics.lineTo(GAME_WIDTH, yPos);
    }

    this.graphics.strokePath();
  }

  destroy(): void {
    this.graphics.destroy();
  }
}