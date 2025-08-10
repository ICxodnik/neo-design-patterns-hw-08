import { DocNode } from '../interfaces/DocNode';
import { DocRenderer } from '../interfaces/DocRenderer';
import { RenderEventPublisher } from '../RenderEventPublisher';

export class Section implements DocNode {
  constructor(
    private title: string,
    private renderer: DocRenderer,
    private children: DocNode[] = [],
    private level: number = 1
  ) {}

  add(child: DocNode): void {
    this.children.push(child);
  }

  render(): string {
    const startTime = performance.now();
    const heading = this.renderer.renderHeader(this.level, this.title);
    let children = '';
    for (const child of this.children) {
      children += '\n' + child.render();
    }
    const result = `${heading}${children}`;
    const endTime = performance.now();
    const renderTime = endTime - startTime;

    RenderEventPublisher.notify({
      type: 'Section',
      content: this.title,
      level: this.level,
      renderTime,
    });

    return result;
  }
}
