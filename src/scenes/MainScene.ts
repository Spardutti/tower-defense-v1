import { SCENES } from '../constants/game-constants';
import { EnemyManager } from '../managers/EnemyManager';
import { GridManager } from '../managers/GridManager';
import { PathManager } from '../managers/PathManager';
import { TowerManager } from '../managers/TowerManager';
import { GridRenderer } from '../ui/GridRenderer';

export class MainScene extends Phaser.Scene {
  private gridManager!: GridManager;
  private pathManager!: PathManager;
  private enemyManager!: EnemyManager;
  private towerManager!: TowerManager;

  constructor() {
    super(SCENES.MAIN);
  }
  preload(): void {}

  create(): void {
    this.gridManager = new GridManager();
    this.pathManager = new PathManager(this);

    this.gridManager.markPathCells(this.pathManager.getPath());

    new GridRenderer(this);

    this.enemyManager = new EnemyManager(this, this.pathManager.getPath());
    this.towerManager = new TowerManager(this, this.gridManager);

    this.setupDebugInput();
  }

  private setupDebugInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const gridPos = this.gridManager.worldToGrid(pointer.x, pointer.y);
      const cellType = this.gridManager.getCellType(gridPos.x, gridPos.y);
      console.log(`Clicked cell [${gridPos.x}, ${gridPos.y}]: ${cellType}`);
    });
  }

  update(): void {
    // Clean up destroyed enemies
    this.enemyManager.update();
    this.towerManager.update();
  }

  shutdown(): void {
    this.enemyManager.shutdown();
    this.towerManager.shutdown();
  }

  destroy(): void {
    this.shutdown();
  }
}
