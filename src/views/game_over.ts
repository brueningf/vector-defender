import { View } from '../view';

export class GameOver extends View {
  private title: SVGTextElement;
  private subTitle: SVGTextElement;

  constructor(parent: Element, restartCallback: () => void) {
    super(parent);
    
    this.title = this.createText(500, 300, 60, 'white');
    this.title.textContent = 'GAME OVER';
    
    this.subTitle = this.createText(500, 380, 24, '#aaa');
    
    this.group.setAttribute('cursor', 'pointer');
    this.group.addEventListener('click', () => restartCallback());
  }

  update(score: number, highScore: number, isNewHigh: boolean) {
    const highMsg = isNewHigh ? 'NEW HIGH SCORE!' : `High Score: ${highScore}`;
    this.subTitle.textContent = `Score: ${score} | ${highMsg} | Press Space`;
  }
}
