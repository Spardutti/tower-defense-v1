import { CELL_SIZE } from '../constants/game-constants';

export class Tower {
  private scene: Phaser.Scene;
  private graphics: Phaser.GameObjects.Rectangle;
  private x: number;
  private y: number;

  constructor(scene: Phaser.Scene, gridX: number, gridY: number) {
    this.scene = scene;
    this.x = gridX * CELL_SIZE + CELL_SIZE / 2;
    this.y = gridY * CELL_SIZE + CELL_SIZE / 2;

    this.graphics = scene.add.rectangle(
      this.x,
      this.y,
      CELL_SIZE,
      CELL_SIZE,
      0x00ff00
    );
  }

  update() {}

  destroy(): void {
    this.graphics.destroy();
  }
}
