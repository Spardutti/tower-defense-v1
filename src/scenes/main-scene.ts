import Phaser from "phaser";
import { ThemeManager } from "../managers/theme-manager";



export class MainScene extends Phaser.Scene {
  private themeManager!: ThemeManager;
  constructor() {
    super({ key: 'mainScene' });
  }

  preload() { }

  create() {
    this.themeManager = ThemeManager.getInstance();
    const theme = this.themeManager.getCurrentTheme();

    // Title
    this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, 'Tower Defense', theme.typography.title).setOrigin(0.5, 1);

    // Start Button
    const startButton = this.add.text(this.cameras.main.centerX, this.cameras.main.centerY + theme.layout.spacing.lg, 'Start', theme.typography.button).setOrigin(0.5, -1);
    startButton.setInteractive({ useHandCursor: true });

    startButton.on('pointerover', () => {
      startButton.setTint(theme.effects.buttonHoverTint);
    });
    startButton.on('pointerout', () => {
      startButton.clearTint();
    });

    startButton.on('pointerdown', () => {
      startButton.setTint(theme.effects.buttonPressTint);
      this.startGame()
    });

    startButton.on('pointerup', () => {
      startButton.clearTint();
    });
  }

  private startGame() {
    console.log('start game')
  }
}

