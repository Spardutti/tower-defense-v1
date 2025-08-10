import {
  CELL_SIZE,
  GRID_COLS,
  GRID_ROWS,
  GridCellType,
} from '../constants/game-constants';

export class GridManager {
  private gridData: GridCellType[][] = [];

  constructor() {
    this.initializeGrid();
  }

  private initializeGrid(): void {
    for (let y = 0; y < GRID_ROWS; y++) {
      this.gridData[y] = [];
      for (let x = 0; x < GRID_COLS; x++) {
        this.setCellType(x, y, GridCellType.Empty);
      }
    }
  }

  public markPathCells(path: Phaser.Curves.Path): void {
    const pathLength = path.getLength();
    const samplePoints = Math.ceil(pathLength / 10);

    for (let i = 0; i <= samplePoints; i++) {
      const t = i / samplePoints;
      const point = path.getPoint(t);

      if (point) {
        const grid = this.worldToGrid(point.x, point.y);

        if (this.isValidCell(grid.x, grid.y)) {
          this.setCellType(grid.x, grid.y, GridCellType.Path);
        }
      }
    }
  }

  public isValidCell(x: number, y: number): boolean {
    return x >= 0 && x < GRID_COLS && y >= 0 && y < GRID_ROWS;
  }

  public getCellType(x: number, y: number): GridCellType | null {
    if (!this.isValidCell(x, y)) {
      return null;
    }
    return this.gridData[y][x];
  }

  public setCellType(x: number, y: number, type: GridCellType): void {
    if (this.isValidCell(x, y)) {
      this.gridData[y][x] = type;
    }
  }

  public worldToGrid(worldX: number, worldY: number): { x: number; y: number } {
    return {
      x: Math.floor(worldX / CELL_SIZE),
      y: Math.floor(worldY / CELL_SIZE),
    };
  }

  public gridToWorld(gridX: number, gridY: number): { x: number; y: number } {
    return {
      x: gridX * CELL_SIZE + CELL_SIZE / 2,
      y: gridY * CELL_SIZE + CELL_SIZE / 2,
    };
  }
}
