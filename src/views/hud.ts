import { View } from '../view';

export class HUD extends View {
  private scoreText: SVGTextElement;

  constructor(parent: Element) {
    super(parent);
    // Align left-ish or use existing CSS logic? 
    // The previous code grabbed #ui-layer text. We will make our own.
    // Note: HUD is always visible during playing so we might generally want it on.
    
    // Previous text was just sitting in UI layer.
    this.scoreText = this.createText(20, 40, 24, 'white', 'start');
  }

  update(score: number, lives: number) {
    this.scoreText.textContent = `Score: ${score} | Lives: ${lives}`;
  }
}
