import { SCENE_KEYS } from '../constants/scene-keys';
import { UIFactory } from '../factories/ui-factory';

export class GameScene extends Phaser.Scene {
  private ui!: UIFactory;

  constructor() {
    super({ key: SCENE_KEYS.GAME_SCENE });
  }

  preload(): void {}

  create(): void {
    this.ui = new UIFactory(this);

    this.ui.createText(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      'Game',
      'title'
    );

    this.ui.createButton(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 100,
      'Back',
      'button',
      () => {
        this.backToMenu();
      }
    );
  }

  update(): void {}

  private backToMenu(): void {
    this.scene.start(SCENE_KEYS.MAIN_SCENE);
  }
}
