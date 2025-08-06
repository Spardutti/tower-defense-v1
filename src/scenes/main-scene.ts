import Phaser from 'phaser';

import { SCENE_KEYS } from '../constants/scene-keys';
import { UIFactory } from '../factories/ui-factory';
import { ThemeManager } from '../managers/theme-manager';

export class MainScene extends Phaser.Scene {
  private ui!: UIFactory;

  constructor() {
    super({ key: SCENE_KEYS.MAIN_SCENE });
  }

  preload(): void {}

  create(): void {
    this.ui = new UIFactory(this);
    const theme = ThemeManager.getInstance().getCurrentTheme();

    this.ui
      .createText(
        this.cameras.main.centerX,
        this.cameras.main.centerY + theme.layout.spacing.lg,
        'Tower Defense',
        'title'
      )
      .setOrigin(0.5, 1);
    this.ui.createButton(
      this.cameras.main.centerX,
      this.cameras.main.centerY +
        theme.layout.spacing.lg +
        theme.layout.spacing.md,
      'Start',
      'button',
      () => {
        this.startGame();
      }
    );
  }

  private startGame(): void {
    this.scene.start(SCENE_KEYS.GAME_SCENE);
  }
}
