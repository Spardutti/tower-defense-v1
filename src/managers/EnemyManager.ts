import {
  ENEMIES_SPAWN_COUNT,
  ENEMY_COLOR,
  ENEMY_HEIGHT,
  ENEMY_SPAWN_DELAY,
  ENEMY_WIDTH,
} from '../constants/game-constants';
import { Enemy } from '../entities/Enemy';

export class EnemyManager {
  private scene: Phaser.Scene;
  private enemies: Enemy[] = [];
  private spawnTimer?: Phaser.Time.TimerEvent;
  private enemiesSpawned: number = 0;
  private path: Phaser.Curves.Path;

  constructor(scene: Phaser.Scene, path: Phaser.Curves.Path) {
    this.scene = scene;
    this.path = path;
    this.sratSpawning();
  }

  private sratSpawning(): void {
    // spawn first enemy
    this.spawnEnemy();

    // add enemies periodically
    this.spawnTimer = this.scene.time.addEvent({
      delay: ENEMY_SPAWN_DELAY,
      callback: () => {
        this.spawnEnemy();

        if (this.enemiesSpawned >= ENEMIES_SPAWN_COUNT) {
          this.spawnTimer?.destroy();
        }
      },
      callbackScope: this,
      loop: true,
    });
  }

  private spawnEnemy(): void {
    const enemy = new Enemy(
      this.scene,
      this.path,
      ENEMY_WIDTH,
      ENEMY_HEIGHT,
      ENEMY_COLOR
    );

    this.enemies.push(enemy);
    this.enemiesSpawned++;
  }

  public update(): void {
    // Clean up destroyed enemies
    this.enemies = this.enemies.filter(enemy => enemy.active);

    // Update enemies
    this.enemies.forEach(enemy => enemy.update());
  }

  public shutdown(): void {
    this.spawnTimer?.destroy();
    this.spawnTimer = undefined;

    // Clean up enemies
    this.enemies.forEach(enemy => enemy.destroy());
    this.enemies = [];

    this.enemiesSpawned = 0;
  }
}
