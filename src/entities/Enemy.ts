import { ENEMY_SPEED } from '../constants/game-constants';

export class Enemy extends Phaser.GameObjects.Rectangle {
  private path: Phaser.Curves.Path;
  private pathProgress: number = 0;
  private speed: number = ENEMY_SPEED;
  private previousPoint: { x: number; y: number } | null = null;

  constructor(
    scene: Phaser.Scene,
    path: Phaser.Curves.Path,
    width: number,
    height: number,
    color: number
  ) {
    const startPoint = path.getStartPoint();
    super(scene, startPoint.x, startPoint.y, width, height, color);

    this.path = path;
    this.previousPoint = {
      x: startPoint.x,
      y: startPoint.y,
    };

    scene.add.existing(this);
  }

  update() {
    this.pathProgress += this.speed;

    if (this.pathProgress >= 1) {
      this.destroy();
      return;
    }

    const point = this.path.getPoint(this.pathProgress);
    if (point && this.previousPoint) {
      // Calculate movement direction
      const dx = point.x - this.previousPoint.x;
      const dy = point.y - this.previousPoint.y;

      // Update rotation based on movement direction
      if (Math.abs(dx) > Math.abs(dy)) {
        // Moving primarily horizontally - rotate to 0°
        this.setRotation(0);
      } else if (Math.abs(dy) > 0.01) {
        // Moving primarily vertically - rotate to 90° (in radians)
        this.setRotation(Math.PI / 2);
      }

      // Update position
      this.x = point.x;
      this.y = point.y;

      // Store current point as previous for next frame
      this.previousPoint = {
        x: point.x,
        y: point.y,
      };
    }
  }
}
