// Game dimensions
export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 800;
export const GAME_CENTER_X = GAME_WIDTH / 2;
export const GAME_CENTER_Y = GAME_HEIGHT / 2;

// Grid configuration
export const CELL_SIZE = 25;
export const GRID_COLS = GAME_WIDTH / CELL_SIZE; // 32
export const GRID_ROWS = GAME_HEIGHT / CELL_SIZE; // 32

// Enemy configuration
export const ENEMIES_SPAWN_COUNT = 10;
export const ENEMY_WIDTH = 15;
export const ENEMY_HEIGHT = 20;
export const ENEMY_SPEED = 0.002;
export const ENEMY_COLOR = 0xff0000;
export const ENEMY_SPAWN_DELAY = 1000;

// Grid colors
export const GRID_COLOR = 0x00ff00;
export const GRID_ALPHA = 0.5;
export const PATH_COLOR = 0xffffff;
export const PATH_ALPHA = 0.5;
export const PATH_LINE_WIDTH = 2;

// Grid cell types
export enum GridCellType {
  Empty = 'empty',
  Path = 'path',
  Tower = 'tower',
}

// Scene keys
export const SCENES = { MAIN: 'main-scene' } as const;
