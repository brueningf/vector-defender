import { Entity } from './entity';

export class Engine {
  private svg: SVGSVGElement;
  private lastTime: number = 0;
  protected entities: Entity[] = [];
  
  public getEntities(): Entity[] {
    return this.entities;
  }
  
  // Input State
  public mouseX: number = 0;
  public mouseY: number = 0;
  public isMouseDown: boolean = false;

  constructor() {
    this.svg = document.documentElement as unknown as SVGSVGElement;
    // Fallback if we are running in a dev/embedded mode where root isn't SVG
    if (this.svg.tagName !== 'svg') {
       const found = document.querySelector('svg');
       if (found) this.svg = found;
    }
    
    this.setupInput();
  }

  private setupInput() {
    // Convert screen coordinates to SVG coordinates
    const point = this.svg.createSVGPoint();

    this.svg.addEventListener('mousemove', (e) => {
      point.x = e.clientX;
      point.y = e.clientY;
      const cursor = point.matrixTransform(this.svg.getScreenCTM()!.inverse());
      this.mouseX = cursor.x;
      this.mouseY = cursor.y;
    });
    
    this.svg.addEventListener('mousedown', () => this.isMouseDown = true);
    this.svg.addEventListener('mouseup', () => this.isMouseDown = false);
    
    // Touch support basic
    this.svg.addEventListener('touchmove', (e) => {
      e.preventDefault();
      point.x = e.touches[0].clientX;
      point.y = e.touches[0].clientY;
      const cursor = point.matrixTransform(this.svg.getScreenCTM()!.inverse());
      this.mouseX = cursor.x;
      this.mouseY = cursor.y;
    }, { passive: false });
     this.svg.addEventListener('touchstart', (e) => {
       e.preventDefault(); // Prevent scrolling
       this.isMouseDown = true;
       // update pos
        point.x = e.touches[0].clientX;
        point.y = e.touches[0].clientY;
        const cursor = point.matrixTransform(this.svg.getScreenCTM()!.inverse());
        this.mouseX = cursor.x;
        this.mouseY = cursor.y;
     }, { passive: false });
     this.svg.addEventListener('touchend', () => this.isMouseDown = false);
  }

  public addEntity(entity: Entity) {
    this.entities.push(entity);
  }

  public start() {
    console.log('Engine started');
    window.requestAnimationFrame((time) => this.loop(time));
  }

  private loop(time: number) {
    const deltaTime = (time - this.lastTime) / 1000; // in seconds
    this.lastTime = time;

    this.update(deltaTime);
    this.render();

    window.requestAnimationFrame((t) => this.loop(t));
  }

  private update(dt: number) {
    // Filter out dead entities
    this.entities = this.entities.filter(e => !e.dead);
    
    // Update all
    for (const entity of this.entities) {
      entity.update(dt);
    }
    
    // Custom game update hook could go here
    this.onUpdate(dt);
  }

  private render() {
    for (const entity of this.entities) {
      entity.render();
    }
  }
  
  // Hook for main game logic
  public onUpdate(dt: number) {}
}
