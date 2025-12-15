import { Entity } from './entity';
import { Projectile } from './projectile';

export class Enemy extends Entity {
  private speed = 100;
  public radius = 15;

  constructor(parent: Element, startX: number, startY: number) {
    super('circle', parent);
    this.x = startX;
    this.y = startY;
    
    this.attr('r', this.radius);
    this.element.classList.add('enemy');
  }

  update(dt: number) {
    // Move towards center (500, 400)
    const tx = 500;
    const ty = 400;
    
    const dx = tx - this.x;
    const dy = ty - this.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    if (dist < 5) {
      // Reached core - game over logic handled in main
      this.destroy();
      return;
    }
    
    this.x += (dx / dist) * this.speed * dt;
    this.y += (dy / dist) * this.speed * dt;
  }
}
