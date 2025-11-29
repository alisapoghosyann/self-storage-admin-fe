import {
  DecoratorNode,
  LexicalNode,
  NodeKey,
  SerializedLexicalNode,
} from 'lexical';
import { ReactNode } from 'react';

export type SerializedImageNode = SerializedLexicalNode & {
  src: string;
  altText: string;
  variable?: string;
  width?: number;
  height?: number;
};

export class ImageNode extends DecoratorNode<ReactNode> {
  __src: string;
  __altText: string;
  __variable?: string;
  __width?: number;
  __height?: number;

  static getType(): string {
    return 'image';
  }

  static clone(node: ImageNode): ImageNode {
    return new ImageNode(
      node.__src,
      node.__altText,
      node.__variable,
      node.__width,
      node.__height,
      node.__key,
    );
  }

  constructor(
    src: string,
    altText: string,
    variable?: string,
    width?: number,
    height?: number,
    key?: NodeKey,
  ) {
    super(key);
    this.__src = src;
    this.__altText = altText;
    this.__variable = variable;
    this.__width = width;
    this.__height = height;
  }

  static importJSON(serializedNode: SerializedImageNode): ImageNode {
    const { src, altText, variable, width, height } = serializedNode;
    return new ImageNode(src, altText, variable, width, height);
  }

  exportJSON(): SerializedImageNode {
    return {
      src: this.__src,
      altText: this.__altText,
      variable: this.__variable,
      width: this.__width,
      height: this.__height,
      type: 'image',
      version: 1,
    };
  }

  createDOM(): HTMLElement {
    const img = document.createElement('img');
    img.src = this.__src;
    img.alt = this.__altText;
    if (this.__width) img.width = this.__width;
    if (this.__height) img.height = this.__height;
    img.style.maxWidth = '100%';
    return img;
  }

  updateDOM(prevNode: ImageNode, dom: HTMLElement): boolean {
    const img = dom as HTMLImageElement;
    if (this.__src !== prevNode.__src) img.src = this.__src;
    if (this.__altText !== prevNode.__altText) img.alt = this.__altText;
    if (this.__width !== prevNode.__width) img.width = this.__width || 0;
    if (this.__height !== prevNode.__height) img.height = this.__height || 0;
    return true;
  }

  decorate(): ReactNode {
    return (
      <div>
        <img
          src={this.__src}
          alt={this.__altText}
          width={this.__width}
          height={this.__height}
          style={{ maxWidth: '100%' }}
        />
        {this.__variable && <span>{this.__variable}</span>}
      </div>
    );
  }
}

export function $createImageNode(
  src: string,
  altText: string,
  variable?: string,
  width?: number,
  height?: number,
): ImageNode {
  return new ImageNode(src, altText, variable, width, height);
}

export function $isImageNode(
  node: LexicalNode | null | undefined,
): node is ImageNode {
  return node instanceof ImageNode;
}
