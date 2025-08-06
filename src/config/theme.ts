export interface ThemeConfig {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: {
            primary: string;
            secondary: string;
            disabled: string;
        };
        ui: {
            buttonHover: string;
            buttonPressed: string;
            border: string;
        };
    };
    typography: {
        title: Phaser.Types.GameObjects.Text.TextStyle;
        subtitle: Phaser.Types.GameObjects.Text.TextStyle;
        button: Phaser.Types.GameObjects.Text.TextStyle;
        body: Phaser.Types.GameObjects.Text.TextStyle;
    };
    layout: {
        centerX: number;
        centerY: number;
        spacing: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
            xl: number;
        };
    };
    effects: {
        buttonHoverTint: number;
        buttonPressTint: number;
        transitionDuration: number;
    };
}

export const defaultTheme: ThemeConfig = {
    colors: {
        primary: '#ffffff',
        secondary: '#646cff',
        accent: '#ffd700',
        background: '#242424',
        text: {
            primary: '#ffffff',
            secondary: '#cccccc',
            disabled: '#666666'
        },
        ui: {
            buttonHover: '#535bf2',
            buttonPressed: '#404099',
            border: '#646cff'
        }
    },
    typography: {
        title: {
            fontSize: '48px',
            fontFamily: 'Arial, sans-serif',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2,
            shadow: {
                offsetX: 2,
                offsetY: 2,
                color: '#000000',
                blur: 4,
            }
        },
        subtitle: {
            fontSize: '24px',
            fontFamily: 'Arial, sans-serif',
            color: '#cccccc'
        },
        button: {
            fontSize: '24px',
            fontFamily: 'Arial, sans-serif',
            color: '#646cff',
            stroke: '#ffffff',
            strokeThickness: 1
        },
        body: {
            fontSize: '16px',
            fontFamily: 'Arial, sans-serif',
            color: '#ffffff'
        }
    },
    layout: {
        centerX: 400,
        centerY: 300,
        spacing: {
            xs: 8,
            sm: 16,
            md: 24,
            lg: 32,
            xl: 48
        }
    },
    effects: {
        buttonHoverTint: 0xffff00,
        buttonPressTint: 0xff6600,
        transitionDuration: 150
    }
};