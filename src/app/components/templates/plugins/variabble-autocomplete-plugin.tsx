import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useState, useEffect, useRef } from 'react';
import {
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_NORMAL,
  KEY_DOWN_COMMAND,
  TextNode,
} from 'lexical';
import { $createVariableNode } from '../nodes/variable-node';
import { getVariablesByType } from '../constants/variables';

export const VariableAutocompletePlugin = () => {
  const [editor] = useLexicalComposerContext();
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredVariables, setFilteredVariables] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dropdownPosition, setDropdownPosition] = useState<{
    top: number;
    left: number;
  }>({ top: 0, left: 0 });

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return editor.registerTextContentListener(() => {
      editor.getEditorState().read(() => {
        const selection = $getSelection();

        if (!$isRangeSelection(selection)) return;

        const anchorNode = selection.anchor.getNode();
        const anchorText = anchorNode.getTextContent();

        if (anchorText.endsWith('$$')) {
          setShowDropdown(true);
          setFilteredVariables(getVariablesByType('agreement'));
          setSelectedIndex(0);
          updateDropdownPosition();
        }
      });
    });
  }, [editor]);

  useEffect(() => {
    return editor.registerCommand(
      KEY_DOWN_COMMAND,
      (event) => {
        if (showDropdown) {
          if (event.key === 'ArrowDown') {
            setSelectedIndex((prev) => (prev + 1) % filteredVariables.length);
            event.preventDefault();
            return true;
          }

          if (event.key === 'ArrowUp') {
            setSelectedIndex(
              (prev) =>
                (prev - 1 + filteredVariables.length) %
                filteredVariables.length,
            );
            event.preventDefault();
            return true;
          }

          if (event.key === 'Enter') {
            event.preventDefault();
            insertVariable(filteredVariables[selectedIndex]);
            return true;
          }
        }
        return false;
      },
      COMMAND_PRIORITY_NORMAL,
    );
  }, [editor, showDropdown, selectedIndex, filteredVariables]);

  const insertVariable = (variable: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const anchor = selection.anchor.getNode();
        if (anchor instanceof TextNode) {
          // Remove `$$`
          anchor.setTextContent(anchor.getTextContent().replace(/\$\$$/, ''));

          // Insert Variable Node
          const variableNode = $createVariableNode(variable);
          selection.insertNodes([variableNode]);
        }
      }
    });

    setShowDropdown(false);
  };

  const updateDropdownPosition = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    setDropdownPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
  };

  return (
    showDropdown && (
      <div
        ref={dropdownRef}
        style={{
          position: 'absolute',
          top: dropdownPosition.top - 310,
          left: dropdownPosition.left - 350,
          zIndex: 1000,
        }}
        className="rounded border bg-white p-2 shadow-md"
      >
        {filteredVariables.map((variable, index) => (
          <div
            key={variable}
            onClick={() => insertVariable(variable)}
            className={`cursor-pointer p-2 ${selectedIndex === index ? 'bg-gray-300' : ''}`}
          >
            {variable}
          </div>
        ))}
      </div>
    )
  );
};
