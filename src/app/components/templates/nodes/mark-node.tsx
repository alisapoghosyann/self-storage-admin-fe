import { EditorThemeClasses, SerializedTextNode, TextNode } from 'lexical';

interface SerializedMarkNode extends SerializedTextNode {
  type: 'mark';
  color: string;
  version: 1;
}

export class MarkNode extends TextNode {
  __color: string;

  static getType(): string {
    return 'mark';
  }

  static clone(node: MarkNode): MarkNode {
    return new MarkNode(node.__text, node.__color, node.__key);
  }

  constructor(text: string, color: string, key?: string) {
    super(text, key);
    this.__color = color;
  }

  static importJSON(serializedNode: SerializedMarkNode): MarkNode {
    const node = $createMarkNode(serializedNode.text, serializedNode.color);
    node.setFormat(serializedNode.format);
    node.setDetail(serializedNode.detail);
    node.setMode(serializedNode.mode);
    node.setStyle(serializedNode.style);
    return node;
  }

  exportJSON(): SerializedMarkNode {
    return {
      ...super.exportJSON(),
      type: 'mark',
      version: 1,
      color: this.__color,
    };
  }

  createDOM(config: {
    disableEvents: boolean | undefined;
    namespace: string;
    theme: EditorThemeClasses;
  }): HTMLElement {
    const dom = super.createDOM(config);
    dom.style.color = this.__color || 'inherit';
    return dom;
  }

  updateDOM(prevNode: MarkNode, dom: HTMLElement): boolean {
    if (prevNode.__color !== this.__color) {
      dom.style.color = this.__color || 'inherit';
    }
    return false;
  }

  setColor(color: string): void {
    const writable = this.getWritable();
    writable.__color = color;
  }

  getColor(): string {
    return this.__color;
  }
}

export function $createMarkNode(text: string, color: string): MarkNode {
  return new MarkNode(text, color);
}

export function $isMarkNode(
  node: TextNode | null | undefined,
): node is MarkNode {
  return node instanceof MarkNode;
}
