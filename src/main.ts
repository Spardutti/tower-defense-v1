import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'
import { Game, type Types } from 'phaser'
import { MainScene } from './scenes/main-scene.ts'

const config: Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: MainScene
}


 

const game = new Game(config)
console.log("🚀 ~ game initialized:", game.config)
