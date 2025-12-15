import { Entity } from './entity';
import { Enemy } from './enemy';

export class Projectile extends Entity {
  private speed = 600;
  private vx: number;
  private vy: number;

  constructor(parent: Element, x: number, y: number, angleDeg: number) {
    super('line', parent);
    this.x = x;
    this.y = y;
    this.rotation = angleDeg;
    
    // Set visual props
    this.attr('x1', 0);
    this.attr('y1', 0);
    this.attr('x2', 10);
    this.attr('y2', 0);
    this.element.classList.add('projectile');
    
    // Calculate velocity vector
    const rad = angleDeg * (Math.PI / 180);
    this.vx = Math.cos(rad) * this.speed;
    this.vy = Math.sin(rad) * this.speed;
  }

  update(dt: number) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    
    // Bounds check (despawn if off screen)
    if (this.x < -100 || this.x > 1100 || this.y < -100 || this.y > 900) {
      this.destroy();
    }
  }
}
