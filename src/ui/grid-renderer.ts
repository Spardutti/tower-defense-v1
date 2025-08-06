import type { Scene } from 'phaser';

import { GridManager } from '../managers/grid-manager';
import { CellType } from '../types/grid-types';

export class GridRenderer {
  private scene: Scene;
  private gridManager: GridManager;
  private gridGraphics!: Phaser.GameObjects.Graphics;
  private cellHighlights: Map<string, Phaser.GameObjects.Rectangle> = new Map();
  private cellBackgrounds: Map<string, Phaser.GameObjects.Rectangle> =
    new Map();
  private interactiveArea!: Phaser.GameObjects.Rectangle;

  constructor(scene: Scene) {
    this.scene = scene;
    this.gridManager = GridManager.getInstance();
  }

  renderGrid(): void {
    this.gridGraphics = this.scene.add.graphics();
    const config = this.gridManager.getConfig();

    const gridLineColor = 0x444444;
    const gridLineAlpha = 0.6;
    const gridLineWidth = 1;

    this.gridGraphics.lineStyle(gridLineWidth, gridLineColor, gridLineAlpha);

    for (let col = 0; col < config.cols; col++) {
      const x = config.offsetX + col * config.cellSize;
      this.gridGraphics.moveTo(x, config.offsetY);
      this.gridGraphics.lineTo(
        x,
        config.offsetY + config.rows * config.cellSize
      );
    }

    for (let row = 0; row < config.rows; row++) {
      const y = config.offsetY + row * config.cellSize;
      this.gridGraphics.moveTo(config.offsetX, y);
      this.gridGraphics.lineTo(
        config.offsetX + config.cols * config.cellSize,
        y
      );
    }

    this.gridGraphics.strokePath();
  }

  renderCellTypes(): void {
    const grid = this.gridManager.getGrid();

    grid.forEach(row => {
      row.forEach(cell => {
        if (cell.type !== CellType.EMPTY) {
          this.updateCellBackground(cell.x, cell.y, cell.type);
        }
      });
    });
  }

  private updateCellBackground(
    gridX: number,
    gridY: number,
    cellType: CellType
  ): void {
    const cellKey = `${gridX}-${gridY}`;
    const existingBackground = this.cellBackgrounds.get(cellKey);
    if (existingBackground) {
      existingBackground.destroy();
      this.cellBackgrounds.delete(cellKey);
    }

    if (cellType !== CellType.EMPTY) {
      const color = this.getCellColor(cellType);
      const background = this.renderCell(gridX, gridY, color, 0.7);
      this.cellBackgrounds.set(cellKey, background);
    }
  }

  private renderCell(
    gridX: number,
    gridY: number,
    color: number,
    alpha: number = 1
  ): Phaser.GameObjects.Rectangle {
    const config = this.gridManager.getConfig();
    const pixelX = config.offsetX + gridX * config.cellSize;
    const pixelY = config.offsetY + gridY * config.cellSize;

    const cellRect = this.scene.add.rectangle(
      pixelX + config.cellSize / 2,
      pixelY + config.cellSize / 2,
      config.cellSize - 2,
      config.cellSize - 2,
      color,
      alpha
    );

    return cellRect;
  }

  private getCellColor(cellType: CellType): number {
    switch (cellType) {
      case CellType.PATH:
        return 0x8b4513; // Brown path
      case CellType.SPAWN:
        return 0x00ff00; // Green spawn
      case CellType.GOAL:
        return 0xff0000; // Red goal
      case CellType.TOWER:
        return 0x4169e1; // Blue tower
      case CellType.BLOCKED:
        return 0x696969; // Gray blocked
      default:
        return 0x228b22;
    }
  }

  addGridInteractivity(): void {
    const config = this.gridManager.getConfig();

    const gridArea = this.scene.add.rectangle(
      config.offsetX + (config.cols * config.cellSize) / 2,
      config.offsetY + (config.rows * config.cellSize) / 2,
      config.cols * config.cellSize,
      config.rows * config.cellSize,
      0x000000,
      0
    );

    gridArea.setInteractive({ useHandCursor: true });

    gridArea.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.handleGridHover(pointer.x, pointer.y);
    });

    gridArea.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.handleGridClick(pointer.x, pointer.y);
    });

    gridArea.on('pointerup', () => {
      this.clearHoverHighlight();
    });
  }

  private handleGridHover(pixelX: number, pixelY: number): void {
    const gridPos = this.gridManager.pixelToGrid(pixelX, pixelY);
    if (gridPos) {
      this.showHoverHighlight(gridPos.x, gridPos.y);
    } else {
      this.clearHoverHighlight();
    }
  }

  private showHoverHighlight(gridX: number, gridY: number): void {
    this.clearHoverHighlight();

    const canPlace = this.gridManager.canPlaceTower(gridX, gridY);
    const hoverColor = canPlace ? 0x00ff00 : 0xff0000;

    const highlight = this.renderCell(gridX, gridY, hoverColor, 0.4);
    this.cellHighlights.set('hover', highlight);
  }

  private handleGridClick(pixelX: number, pixelY: number): void {
    const gridPos = this.gridManager.pixelToGrid(pixelX, pixelY);

    if (gridPos) {
      const cell = this.gridManager.getCell(gridPos.x, gridPos.y);
      console.log(`Clicked cell at grid (${gridPos.x}, ${gridPos.y}):`, cell);

      if (this.gridManager.canPlaceTower(gridPos.x, gridPos.y)) {
        this.gridManager.setCellType(gridPos.x, gridPos.y, CellType.TOWER);
        this.updateCellBackground(gridPos.x, gridPos.y, CellType.TOWER);
      }
    }
  }

  private clearHoverHighlight(): void {
    const hover = this.cellHighlights.get('hover');
    if (hover) {
      hover.destroy();
      this.cellHighlights.delete('hover');
    }
  }

  createSamplePath(): void {
    const samplePath = [
      {
        x: 0,
        y: 6,
      }, // Start left side
      {
        x: 4,
        y: 6,
      }, // Move right
      {
        x: 4,
        y: 2,
      }, // Move up
      {
        x: 8,
        y: 2,
      }, // Move right
      {
        x: 8,
        y: 9,
      }, // Move down
      {
        x: 12,
        y: 9,
      }, // Move right
      {
        x: 12,
        y: 5,
      }, // Move up
      {
        x: 15,
        y: 5,
      }, // Exit right side
    ];

    this.gridManager.setEnemyPath(samplePath);
  }

  destroy(): void {
    this.gridGraphics?.destroy();
    this.interactiveArea?.destroy();
    this.cellHighlights.forEach(highlight => highlight.destroy());
    this.cellBackgrounds.forEach(background => background.destroy());
    this.cellHighlights.clear();
    this.cellBackgrounds.clear();
  }
}
