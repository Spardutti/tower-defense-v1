import { SCENE_KEYS } from '../constants/scene-keys';
import { UIFactory } from '../factories/ui-factory';
import { GridRenderer } from '../ui/grid-renderer';

export class GameScene extends Phaser.Scene {
  private ui!: UIFactory;
  private gridRenderer!: GridRenderer;

  constructor() {
    super({ key: SCENE_KEYS.GAME_SCENE });
  }

  preload(): void {}

  create(): void {
    this.ui = new UIFactory(this);
    this.gridRenderer = new GridRenderer(this);

    this.setUpGrid();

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

  private setUpGrid(): void {
    this.gridRenderer.createSamplePath();

    this.gridRenderer.renderGrid();
    this.gridRenderer.renderCellTypes();
    this.gridRenderer.addGridInteractivity();
  }
}
