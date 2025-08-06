import Phaser from "phaser";
import { ThemeManager } from "../managers/theme-manager";
import { UIFactory } from "../factories/ui-factory";



export class MainScene extends Phaser.Scene {
  private ui!: UIFactory;

  constructor() {
    super({ key: 'mainScene' });
  }

  preload() { }

  create() {
    this.ui = new UIFactory(this)
    const theme = ThemeManager.getInstance().getCurrentTheme();

    this.ui.createText(this.cameras.main.centerX, this.cameras.main.centerY + theme.layout.spacing.lg, 'Tower Defense', 'title').setOrigin(0.5, 1);
    this.ui.createButton(this.cameras.main.centerX, this.cameras.main.centerY + theme.layout.spacing.lg + theme.layout.spacing.md, 'Start', 'button', () => {
      this.startGame();
    });

  }

  private startGame() {
    console.log('start game')
  }
}

