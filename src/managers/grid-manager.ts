import {
  CellType,
  type GridCell,
  type GridConfig,
  type PathNode,
} from '../types/grid-types';

export class GridManager {
  private static instance: GridManager;
  private grid: GridCell[][];
  private config: GridConfig;
  private enemyPath: PathNode[];

  private constructor() {
    this.config = {
      rows: 12,
      cols: 16,
      cellSize: 40,
      offsetX: 80,
      offsetY: 60,
    };

    this.grid = [];
    this.enemyPath = [];

    this.initializeGrid();
  }

  static getInstance(): GridManager {
    if (!GridManager.instance) {
      GridManager.instance = new GridManager();
    }
    return GridManager.instance;
  }

  private initializeGrid(): void {
    this.grid = [];

    for (let row = 0; row < this.config.rows; row++) {
      this.grid[row] = [];

      for (let col = 0; col < this.config.cols; col++) {
        const cell: GridCell = {
          x: col,
          y: row,
          type: CellType.EMPTY,
          pixelX: this.config.offsetX + col * this.config.cellSize,
          pixelY: this.config.offsetY + row * this.config.cellSize,
          occupied: false,
        };

        this.grid[row][col] = cell;
      }
    }
  }

  pixelToGrid(pixelX: number, pixelY: number): { x: number; y: number } | null {
    const gridX = Math.floor(
      (pixelX - this.config.offsetX) / this.config.cellSize
    );
    const gridY = Math.floor(
      (pixelY - this.config.offsetY) / this.config.cellSize
    );

    if (this.isValidGridPosition(gridX, gridY)) {
      return {
        x: gridX,
        y: gridY,
      };
    }

    return null;
  }

  gridToPixel(x: number, y: number): { x: number; y: number } | null {
    if (!this.isValidGridPosition(x, y)) {
      return null;
    }
    return {
      x: this.config.offsetX + x * this.config.cellSize,
      y: this.config.offsetY + y * this.config.cellSize,
    };
  }

  isValidGridPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.config.cols && y >= 0 && y < this.config.rows;
  }

  getCell(x: number, y: number): GridCell | null {
    if (!this.isValidGridPosition(x, y)) {
      return null;
    }
    return this.grid[y][x];
  }

  setCellType(x: number, y: number, type: CellType): boolean {
    const cell = this.getCell(x, y);
    if (!cell) {
      return false;
    }

    cell.type = type;
    cell.occupied = type === CellType.TOWER || type === CellType.BLOCKED;
    return true;
  }

  canPlaceTower(x: number, y: number): boolean {
    const cell = this.getCell(x, y);

    return cell !== null && !cell.occupied && cell.type === CellType.EMPTY;
  }

  getCellsOfType(type: CellType): GridCell[] {
    const cells: GridCell[] = [];

    for (let row = 0; row < this.config.rows; row++) {
      for (let col = 0; col < this.config.cols; col++) {
        if ((this, this.grid[row][col].type === type)) {
          cells.push(this.grid[row][col]);
        }
      }
    }

    return cells;
  }

  setEnemyPath(path: PathNode[]): void {
    // Clear exising path
    this.getCellsOfType(CellType.PATH).forEach(cell => {
      cell.type = CellType.EMPTY;
    });

    this.enemyPath = path;

    path.forEach(node => {
      this.setCellType(node.x, node.y, CellType.PATH);
    });

    // Mark spawn and goal
    if (path.length > 0) {
      this.setCellType(path[0].x, path[0].y, CellType.SPAWN);
      this.setCellType(
        path[path.length - 1].x,
        path[path.length - 1].y,
        CellType.GOAL
      );
    }
  }

  getEnemyPath(): PathNode[] {
    return [...this.enemyPath];
  }

  getConfig(): GridConfig {
    return { ...this.config };
  }

  getGrid(): GridCell[][] {
    return this.grid.map(row => [...row]);
  }
}
