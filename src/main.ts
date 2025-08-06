import './style.css';
import { Game, type Types } from 'phaser';

import { GameScene } from './scenes/game-scene.ts';
import { MainScene } from './scenes/main-scene.ts';

const config: Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [MainScene, GameScene],
};

const game = new Game(config);
console.log('🚀 ~ game initialized:', game.config);
