export abstract class View {
  protected group: SVGGElement;

  constructor(parent: Element) {
    this.group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    parent.appendChild(this.group);
    this.hide();
  }

  show() {
    this.group.style.display = 'block';
  }

  hide() {
    this.group.style.display = 'none';
  }

  // Optional hook when view is shown
  onShow(data?: any): void {}

  // Helper for creating text
  protected createText(x: number, y: number, size: number, color: string, anchor: string = 'middle'): SVGTextElement {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x.toString());
    text.setAttribute('y', y.toString());
    text.setAttribute('text-anchor', anchor);
    text.setAttribute('fill', color);
    text.setAttribute('font-size', size.toString());
    text.setAttribute('font-family', 'monospace');
    this.group.appendChild(text);
    return text;
  }
}
