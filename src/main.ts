import { Game, type Types } from 'phaser';

import { GAME_WIDTH, GAME_HEIGHT } from './constants/game-constants';
import { SceneRegistry } from './scenes/SceneRegistry';

import './style.css';

const config: Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  scene: SceneRegistry.getAllScenes(),
};

new Game(config);
