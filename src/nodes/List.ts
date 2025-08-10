import { DocNode } from '../interfaces/DocNode';
import { DocRenderer } from '../interfaces/DocRenderer';
import { RenderEventPublisher } from '../RenderEventPublisher';

export class List implements DocNode {
  constructor(
    private items: string[],
    private renderer: DocRenderer
  ) {}
  render(): string {
    const startTime = performance.now();
    const content = this.renderer.renderList(this.items);
    const endTime = performance.now();
    const renderTime = endTime - startTime;

    RenderEventPublisher.notify({
      type: 'List',
      items: this.items,
      content,
      renderTime,
    });

    return content;
  }
}
