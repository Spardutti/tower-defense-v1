import {
  CELL_SIZE,
  PATH_ALPHA,
  PATH_COLOR,
  PATH_LINE_WIDTH,
} from '../constants/game-constants';

export class PathManager {
  private path: Phaser.Curves.Path;
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.path = this.createPath();
    this.visualizePath();
  }

  private createPath(): Phaser.Curves.Path {
    const pathWaypoints: Array<[number, number]> = [
      [1, 12], // Start
      [8, 12], // Right
      [8, 6], // Up
      [16, 6], // Right
      [16, 18], // Down
      [24, 18], // Right
      [24, 12], // Up
      [30, 12], // Right to end
    ];

    return this.createPathFromWaypoints(pathWaypoints);
  }

  private createPathFromWaypoints(
    waypoints: Array<[number, number]>
  ): Phaser.Curves.Path {
    if (waypoints.length === 0) {
      throw new Error('Path must have at least one waypoint');
    }

    const [startX, startY] = waypoints[0];
    const startWolrd = this.gridToWorld(startX, startY);
    const path = new Phaser.Curves.Path(startWolrd.x, startWolrd.y);

    for (let i = 1; i < waypoints.length; i++) {
      const [gridX, gridY] = waypoints[i];
      const worldPos = this.gridToWorld(gridX, gridY);
      path.lineTo(worldPos.x, worldPos.y);
    }
    return path;
  }

  private visualizePath(): void {
    const graphics = this.scene.add.graphics();
    graphics.lineStyle(PATH_LINE_WIDTH, PATH_COLOR, PATH_ALPHA);
    this.path.draw(graphics);
  }

  private gridToWorld(gridX: number, gridY: number): { x: number; y: number } {
    return {
      x: gridX * CELL_SIZE + CELL_SIZE / 2,
      y: gridY * CELL_SIZE + CELL_SIZE / 2,
    };
  }

  public getPath(): Phaser.Curves.Path {
    return this.path;
  }
}
