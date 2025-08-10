import { GridCellType } from '../constants/game-constants';
import {
  TOWER_COLOR,
  TOWER_PREVIEW_ALPHA,
  TOWER_SIZE,
} from '../constants/tower-constants';
import { Tower } from '../entities/Tower';

import type { GridManager } from './GridManager';

export class TowerManager {
  private scene: Phaser.Scene;
  private gridManager: GridManager;
  private towers: Tower[] = [];
  private isPlacingTower: boolean = false;
  private towerPreview?: Phaser.GameObjects.Rectangle;

  constructor(scene: Phaser.Scene, gridManager: GridManager) {
    this.scene = scene;
    this.gridManager = gridManager;
    this.setUpTowerPreview();
    this.setupInput();
  }

  private setUpTowerPreview(): void {
    this.towerPreview = this.scene.add
      .rectangle(0, 0, TOWER_SIZE, TOWER_SIZE, TOWER_COLOR)
      .setAlpha(TOWER_PREVIEW_ALPHA)
      .setVisible(false);
  }

  private setupInput(): void {
    const keyT = this.scene.input.keyboard?.addKey('T');
    keyT?.on('down', () => {
      this.toggleTowerPlacement();
    });

    this.scene.input.on('pointerdown', this.handleClick);
  }

  private handleClick = (pointer: Phaser.Input.Pointer): void => {
    if (!this.isPlacingTower) {
      return;
    }

    const grid = this.gridManager.worldToGrid(pointer.x, pointer.y);
    if (this.canPlaceTower(grid.x, grid.y)) {
      this.placeTower(grid.x, grid.y);
    }
  };

  private toggleTowerPlacement(): void {
    this.isPlacingTower = !this.isPlacingTower;

    if (this.isPlacingTower) {
      this.towerPreview?.setVisible(true);
      this.scene.input.on('pointermove', this.updateTowerPreview);
    } else {
      this.towerPreview?.setVisible(false);
      this.scene.input.off('pointermove', this.updateTowerPreview);
    }
  }

  private updateTowerPreview = (pointer: Phaser.Input.Pointer): void => {
    const gridPos = this.gridManager.worldToGrid(pointer.x, pointer.y);
    const worldPos = this.gridManager.gridToWorld(gridPos.x, gridPos.y);

    this.towerPreview?.setPosition(worldPos.x, worldPos.y);

    const canPlace = this.canPlaceTower(gridPos.x, gridPos.y);
    this.towerPreview?.setFillStyle(canPlace ? TOWER_COLOR : 0xff0000);
  };

  private canPlaceTower(gridX: number, gridY: number): boolean {
    if (!this.gridManager.isValidCell(gridX, gridY)) {
      return false;
    }

    const cellType = this.gridManager.getCellType(gridX, gridY);
    return cellType === GridCellType.Empty;
  }

  private placeTower(gridX: number, gridY: number): void {
    const tower = new Tower(this.scene, gridX, gridY);
    this.towers.push(tower);

    this.gridManager.setCellType(gridX, gridY, GridCellType.Tower);
    this.toggleTowerPlacement();
  }

  update(): void {
    this.towers.forEach(tower => tower.update());
  }

  shutdown(): void {
    this.towers.forEach(tower => tower.destroy());
    this.towers = [];

    this.isPlacingTower = false;
    this.towerPreview?.setVisible(false);
    this.scene.input.off('pointerdown', this.handleClick);
    this.scene.input.off('pointermove', this.updateTowerPreview);
  }
}
