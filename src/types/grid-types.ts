export enum CellType {
  EMPTY = 'empty',
  TOWER = 'tower',
  PATH = 'path',
  SPAWN = 'spawn',
  GOAL = 'goal',
  BLOCKED = 'blocked',
}

export interface GridCell {
  x: number;
  y: number;
  type: CellType;
  pixelY: number;
  pixelX: number;
  occupied: boolean;
  towerId?: string;
}

export interface GridConfig {
  rows: number;
  cols: number;
  cellSize: number;
  offsetX: number;
  offsetY: number;
}

export interface PathNode {
  x: number;
  y: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}
