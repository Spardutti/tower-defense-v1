import { SCENES } from '../constants/game-constants';

import { MainScene } from './MainScene';

export class SceneRegistry {
  private static scenes = new Map<string, typeof Phaser.Scene>([
    [SCENES.MAIN, MainScene],
  ]);

  static getAllScenes(): (typeof Phaser.Scene)[] {
    return Array.from(this.scenes.values());
  }

  static getScene(key: string): typeof Phaser.Scene | undefined {
    return this.scenes.get(key);
  }

  static registerScene(key: string, scene: typeof Phaser.Scene): void {
    this.scenes.set(key, scene);
  }
}

export { MainScene };
