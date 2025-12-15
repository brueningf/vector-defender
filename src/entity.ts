export class Entity {
  public element: SVGElement;
  public x: number = 0;
  public y: number = 0;
  public rotation: number = 0;
  public dead: boolean = false;

  constructor(tag: string, parent: Element) {
    this.element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    parent.appendChild(this.element);
  }

  update(dt: number) {
    // Override in subclasses
  }

  render() {
    // Sync DOM with state
    this.element.setAttribute('transform', 
      `translate(${this.x}, ${this.y}) rotate(${this.rotation})`
    );
  }

  destroy() {
    this.element.remove();
    this.dead = true;
  }
  
  // Helper
  attr(name: string, value: string | number) {
    this.element.setAttribute(name, String(value));
  }
}
