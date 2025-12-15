import { View } from '../view';

export class Start extends View {
  private title: SVGTextElement;
  private subTitle: SVGTextElement;

  constructor(parent: Element, startCallback: () => void) {
    super(parent);
    
    this.title = this.createText(500, 300, 60, 'white');
    this.title.textContent = 'VECTOR DEFENDER';
    
    this.subTitle = this.createText(500, 380, 24, '#aaa');
    
    // Add interactions
    this.group.setAttribute('cursor', 'pointer');
    this.group.addEventListener('click', () => startCallback());
    
    // Key listener is global in main, so purely visual here mostly, 
    // but the click handler is specific to this view logic.
  }

  update(highScore: number) {
    this.subTitle.textContent = `High Score: ${highScore} | Press Space to Start`;
  }
}
