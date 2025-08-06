import { defaultTheme, type ThemeConfig } from "../config/theme";

export class ThemeManager {
    private static instace: ThemeManager;
    private currentTheme: ThemeConfig;

    constructor() {
        this.currentTheme = defaultTheme;
    }

    static getInstance(): ThemeManager {
        if (!ThemeManager.instace) {
            ThemeManager.instace = new ThemeManager();
        }
        return ThemeManager.instace;
    }

    getCurrentTheme(): ThemeConfig {
        return this.currentTheme;
    }

    setCurrentTheme(theme: ThemeConfig) {
        this.currentTheme = theme;
    }

    getColors() {
        return this.currentTheme.colors;
    }

    get typography() {
        return this.currentTheme.typography;
    }

    get layout() {
        return this.currentTheme.layout;
    }

    get effects() {
        return this.currentTheme.effects;
    }
}