import type { Scene } from "phaser";
import { ThemeManager } from "../managers/theme-manager";

export class UIFactory {
    private scene: Scene
    private themeManager: ThemeManager

    constructor(scene: Scene) {
        this.scene = scene;
        this.themeManager = ThemeManager.getInstance();
    }

    createText(
        x: number,
        y: number,
        text: string,
        styleKey: keyof typeof this.themeManager.typography,
        originX: number = 0.5, originY: number = 0.5,
    ): Phaser.GameObjects.Text {
        return this.scene.add.text(x, y, text, this.themeManager.typography[styleKey]).setOrigin(originX, originY);
    }

    createButton(
        x: number,
        y: number,
        text: string,
        styleKey: keyof typeof this.themeManager.typography,
        onClick: () => void,
    ): Phaser.GameObjects.Text {
        const button = this.createText(x, y, text, styleKey);

        button.setInteractive({ useHandCursor: true });

        button.on('pointerover', () => {
            button.setTint(this.themeManager.effects.buttonHoverTint);
        });

        button.on('pointerout', () => {
            button.clearTint();
        });

        button.on('pointerdown', () => {
            button.setTint(this.themeManager.effects.buttonPressTint);

        });
        button.on('pointerup', () => {
            button.clearTint();
            onClick()
        });
        return button;
    }
}