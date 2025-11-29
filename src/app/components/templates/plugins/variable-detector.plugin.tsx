import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection, TextNode } from 'lexical';
import { useEffect } from 'react';
import { VariableNode } from '../nodes/variable-node';
import { IVariableProps } from './variable-toolbar';
import { getVariablesByType } from '../constants/variables';

// List of valid dynamic variables

export const VariableDetectionPlugin = ({ type }: IVariableProps) => {
  const [editor] = useLexicalComposerContext();
  const validVariables = getVariablesByType(type);

  useEffect(() => {
    const removeListener = editor.registerTextContentListener((text) => {
      // Find all variables in the text using regex
      const variableRegex = /\{\{(\w+)\}\}/g;
      let match;
      let lastIndex = 0;

      while ((match = variableRegex.exec(text)) !== null) {
        const variableName = match[1];

        if (validVariables.includes(variableName)) {
          const beforeText = text.substring(lastIndex, match.index);

          editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
              const anchorNode = selection.anchor.getNode();
              if (anchorNode instanceof TextNode) {
                const parent = anchorNode.getParent();

                const beforeTextNode = new TextNode(beforeText);
                parent?.append(beforeTextNode);

                const variableNode = new VariableNode(variableName);
                parent?.append(variableNode);

                lastIndex = variableRegex.lastIndex;
                parent?.selectEnd();
              }
            }
          });
        }
      }
    });

    return () => removeListener();
  }, [editor]);

  return null;
};
