import { ScoreManager } from './score_manager';
import { Engine } from './engine';
import { Player } from './player';
import { Enemy } from './enemy';
import { Projectile } from './projectile';
import { Start } from './views/start';
import { GameOver } from './views/game_over';
import { HUD } from './views/hud';
import { Router } from './router';

enum GameState {
  START,
  PLAYING,
  GAME_OVER
}

class Game extends Engine {
  private player!: Player;
  private spawnTimer = 0;
  private score = 0;
  private lives = 3;
  private state: GameState = GameState.START;
  
  private worldLayer: Element;
  private uiLayer: Element;
  
  private router: Router;
  private startView: Start;
  private gameOverView: GameOver;
  private hudView: HUD;
  
  private scoreManager: ScoreManager;

  constructor() {
    super();
    this.worldLayer = document.getElementById('world')!;
    this.uiLayer = document.getElementById('ui-layer')!;
    
    this.scoreManager = new ScoreManager();
    this.router = new Router();
    
    // Initialize Views
    this.startView = new Start(this.uiLayer, () => this.startGame());
    this.gameOverView = new GameOver(this.uiLayer, () => this.startGame());
    this.hudView = new HUD(this.uiLayer);
    
    // Register
    this.router.register('START', this.startView);
    this.router.register('GAME_OVER', this.gameOverView);
    this.router.register('HUD', this.hudView);
    
    // Global Input Hook for Space to Start/Restart
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
          if (this.state === GameState.START || this.state === GameState.GAME_OVER) {
              this.startGame();
          }
      }
    });

    this.showStartScreen();
  }

  private showStartScreen() {
    this.state = GameState.START;
    this.clearGame();
    
    // Switch to Start View via Router
    this.router.switch('START');
    // We can update the view manually if needed, or pass data via router if view handled it
    this.startView.update(this.scoreManager.getHighScore());
  }

  private showGameOver() {
    this.state = GameState.GAME_OVER;
    
    const isNewHigh = this.score > this.scoreManager.getHighScore();
    this.scoreManager.saveHighScore(this.score);
    
    // Switch via Router
    this.router.switch('GAME_OVER');
    this.gameOverView.update(this.score, this.scoreManager.getHighScore(), isNewHigh);
  }

  private startGame() {
    this.state = GameState.PLAYING;
    this.score = 0;
    this.lives = 3;
    this.spawnTimer = 0;
    
    this.router.switch('HUD');
    
    this.clearGame();
    this.updateUI();

    // Create Player
    this.player = new Player(this, this.worldLayer);
    this.addEntity(this.player);
  }
  
  private clearGame() {
    const all = this.getEntities();
    for (const e of all) e.destroy();
  }
  
  private updateUI() {
    this.hudView.update(this.score, this.lives);
  }

  public onUpdate(dt: number) {
    if (this.state !== GameState.PLAYING) return;
  
    // Spawner
    this.spawnTimer += dt;
    if (this.spawnTimer > 1.5) {
      this.spawnEnemy();
      this.spawnTimer = 0;
    }
    
    // Collision Detection
    const entities = this.getEntities();
    const enemies = entities.filter(e => e instanceof Enemy) as Enemy[];
    const projectiles = entities.filter(e => e instanceof Projectile) as Projectile[];
    
    // 1. Projectile vs Enemy
    for (const p of projectiles) {
      for (const e of enemies) {
        if (e.dead) continue; // Already hit
        
        const dx = p.x - e.x;
        const dy = p.y - e.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < e.radius + 5) {
          e.destroy();
          p.destroy();
          this.score += 100;
          this.updateUI();
          break; 
        }
      }
    }
    
    // 2. Enemy vs Player
    for (const e of enemies) {
       if (e.dead) continue;
       
       const dx = e.x - this.player.x;
       const dy = e.y - this.player.y;
       const dist = Math.sqrt(dx*dx + dy*dy);
       
       // Player is roughly 15 radius
       if (dist < e.radius + 15) {
          e.destroy();
          this.lives--;
          this.updateUI();
          
          if (this.lives <= 0) {
             this.player.destroy();
             this.showGameOver();
          }
       }
    }
  }
  
  spawnEnemy() {
    const side = Math.floor(Math.random() * 4);
    let x=0, y=0;
    if (side === 0) { x = Math.random() * 1000; y = -50; } // Top
    else if (side === 1) { x = 1050; y = Math.random() * 800; } // Right
    else if (side === 2) { x = Math.random() * 1000; y = 850; } // Bottom
    else { x = -50; y = Math.random() * 800; } // Left
    
    const e = new Enemy(this.worldLayer, x, y);
    this.addEntity(e);
  }
}

// Start
const game = new Game();
game.start();
