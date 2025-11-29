import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode } from '@lexical/code';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { ImageNode } from '../nodes/image-node';
import { MentionNode } from '../nodes/mention-node';
import { VariableNode } from '../nodes/variable-node';
import { MarkNode } from '../nodes/mark-node';
import { TextSizeNode } from '../nodes/text-size-node';

export const editorConfig = {
  namespace: 'MyEditor',
  theme: {
    text: {
      bold: 'font-bold',
      italic: 'italic',
      underline: 'underline',
    },
    list: {
      ul: 'list-disc pl-4',
      ol: 'list-decimal pl-4',
      listitem: 'ml-4',
    },
  },
  format: ['bold', 'italic', 'underline', 'strikethrough'],
  nodes: [
    HeadingNode,
    ListNode,
    ListItemNode,
    QuoteNode,
    CodeNode,
    CodeHighlightNode,
    TableNode,
    TableCellNode,
    TableRowNode,
    AutoLinkNode,
    LinkNode,
    ImageNode,
    MentionNode,
    VariableNode,
    MarkNode,
    TextSizeNode,
  ],
  onError(error: Error) {
    console.error(error);
  },
};
