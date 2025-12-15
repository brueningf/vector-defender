import { Engine } from './engine';
import { Entity } from './entity';
import { Projectile } from './projectile';

export class Player extends Entity {
  private engine: Engine;
  private lastShot = 0;
  private fireRate = 0.2; // Seconds

  constructor(engine: Engine, parent: Element) {
    super('polygon', parent);
    this.engine = engine;
    
    // Triangle shape
    this.attr('points', '-15,-10 15,0 -15,10');
    this.element.classList.add('player-ship');
    
    this.x = 500;
    this.y = 400;
  }

  update(dt: number) {
    // Rotate to face mouse
    const dx = this.engine.mouseX - this.x;
    const dy = this.engine.mouseY - this.y;
    this.rotation = Math.atan2(dy, dx) * (180 / Math.PI);
    
    // Shoot?
    if (this.engine.isMouseDown) {
        if (this.lastShot >= this.fireRate) {
            this.shoot();
            this.lastShot = 0;
        }
    }
    this.lastShot += dt;
  }

  shoot() {
    const world = this.element.parentElement!;
    // Allow main game to hook into projectile creation? 

    const p = new Projectile(world, this.x, this.y, this.rotation);
    this.engine.addEntity(p);
  }
}
