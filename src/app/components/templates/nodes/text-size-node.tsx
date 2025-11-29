// nodes/text-size-node.ts
import { EditorThemeClasses, SerializedTextNode, TextNode } from 'lexical';

interface SerializedTextSizeNode extends SerializedTextNode {
  type: 'text-size';
  size: string;
  version: 1;
}

export class TextSizeNode extends TextNode {
  __size: string;

  static importJSON(serializedNode: SerializedTextSizeNode): TextSizeNode {
    const node = $createTextSizeNode(serializedNode.text, serializedNode.size);
    node.setFormat(serializedNode.format);
    node.setDetail(serializedNode.detail);
    node.setMode(serializedNode.mode);
    node.setStyle(serializedNode.style);
    return node;
  }

  exportJSON(): SerializedTextSizeNode {
    return {
      ...super.exportJSON(),
      type: 'text-size',
      version: 1,
      size: this.__size,
    };
  }

  static getType(): string {
    return 'text-size';
  }

  static clone(node: TextSizeNode): TextSizeNode {
    return new TextSizeNode(node.__text, node.__size, node.__key);
  }

  constructor(text: string, size: string, key?: string) {
    super(text, key);
    this.__size = size;
  }

  createDOM(config: {
    disableEvents?: boolean;
    namespace: string;
    theme: EditorThemeClasses;
  }): HTMLElement {
    const dom = super.createDOM(config);
    dom.style.fontSize = this.__size || 'inherit';
    return dom;
  }

  updateDOM(prevNode: TextSizeNode, dom: HTMLElement): boolean {
    if (prevNode.__size !== this.__size) {
      dom.style.fontSize = this.__size || 'inherit';
    }
    return false;
  }

  setSize(size: string): void {
    const writable = this.getWritable();
    writable.__size = size;
  }

  getSize(): string {
    return this.__size;
  }
}

export function $createTextSizeNode(text: string, size: string): TextSizeNode {
  return new TextSizeNode(text, size);
}

export function $isTextSizeNode(
  node: TextNode | null | undefined,
): node is TextSizeNode {
  return node instanceof TextSizeNode;
}
