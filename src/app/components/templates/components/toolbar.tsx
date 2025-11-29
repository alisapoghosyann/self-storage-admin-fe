// components/editor/Toolbar.tsx
import {
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  ElementFormatType,
  $getSelection,
  $isRangeSelection,
  SELECTION_CHANGE_COMMAND,
  COMMAND_PRIORITY_LOW,
  INSERT_TAB_COMMAND,
  $isTextNode,
  TextNode,
  LexicalEditor,
  $getRoot,
} from 'lexical';
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  $isListNode,
  $insertList,
  $isListItemNode,
  $removeList,
} from '@lexical/list';
import {
  UnorderedListIcon,
  OrderedListIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  TextAlignCenterIcon,
  TextAlignEndIcon,
  TextAlignStartIcon,
  StrikethroughIcon,
  IndentIcon,
} from '@/assets/icons';
import { useState, useEffect } from 'react';
import Button from '@/app/elements/button/button';
import { useRouter } from 'next/navigation';

interface IToolbar {
  editor: LexicalEditor;
  isCreate: boolean;
}

export function Toolbar({ editor, isCreate }: IToolbar) {
  const router = useRouter();
  const [fontFamily, setFontFamily] = useState('Poppins');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [activeListType, setActiveListType] = useState<string | null>(null);
  const [textSize, setTextSize] = useState('16px');

  const handleClearAll = () => {
    if (isCreate) {
      editor.update(() => {
        const root = $getRoot();
        root.clear();
      });
    } else {
      router.push('/dashboard/templates');
    }
  };

  const applyFontFamily = (font: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        selection.getNodes().forEach((node) => {
          if ($isTextNode(node)) {
            const currentStyles = node.getStyle();
            const styleObject: Record<string, string> = {};

            currentStyles.split(';').forEach((style) => {
              const [key, value] = style.split(':').map((s) => s.trim());
              if (key && value) styleObject[key] = value;
            });

            styleObject['font-family'] = font;

            const newStyle = Object.entries(styleObject)
              .map(([key, value]) => `${key}: ${value}`)
              .join('; ');

            node.setStyle(newStyle);
          }
        });
      }
    });
  };

  const applyTextSize = (size: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const nodes = selection.getNodes();

        nodes.forEach((node) => {
          if ($isTextNode(node)) {
            const currentStyles = node.getStyle();
            const styleObject: Record<string, string> = {};

            currentStyles.split(';').forEach((style) => {
              const trimmed = style.trim();
              if (trimmed) {
                const [key, value] = trimmed.split(':').map((s) => s.trim());
                if (key && value) {
                  styleObject[key] = value;
                }
              }
            });

            styleObject['font-size'] = size;

            const newStyle = Object.entries(styleObject)
              .map(([key, value]) => `${key}: ${value}`)
              .join('; ');

            node.setStyle(newStyle);
          }
        });
      }
    });
  };

  const updateToolbar = () => {
    editor.getEditorState().read(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        setIsBold(selection.hasFormat('bold'));
        setIsItalic(selection.hasFormat('italic'));
        setIsUnderline(selection.hasFormat('underline'));
        setIsStrikethrough(selection.hasFormat('strikethrough'));
      }
    });
  };

  const toggleList = (listType: 'bullet' | 'number') => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const anchorNode = selection.anchor.getNode();
        let parent = anchorNode.getParent();

        if ($isListItemNode(parent)) {
          parent = parent.getParent();
        }

        if ($isListNode(parent)) {
          const currentListType = parent.getListType();

          if (
            (currentListType === 'bullet' && listType === 'bullet') ||
            (currentListType === 'number' && listType === 'number')
          ) {
            $removeList();
            setActiveListType(null);
          } else {
            const newListType = listType === 'bullet' ? 'bullet' : 'number';
            $insertList(newListType);
            setActiveListType(newListType === 'bullet' ? 'ul' : 'ol');
          }
        } else {
          const newListType = listType === 'bullet' ? 'bullet' : 'number';
          $insertList(newListType);
          setActiveListType(newListType === 'bullet' ? 'ul' : 'ol');
        }
      }
    });
  };

  const updateLists = () => {
    editor.getEditorState().read(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) {
        return false;
      }

      editor.registerCommand(
        INSERT_UNORDERED_LIST_COMMAND,
        () => {
          $insertList('bullet');
          return true;
        },
        COMMAND_PRIORITY_LOW,
      );

      editor.registerCommand(
        INSERT_ORDERED_LIST_COMMAND,
        () => {
          $insertList('number');
          return true;
        },
        COMMAND_PRIORITY_LOW,
      );

      const anchorNode = selection.anchor.getNode();
      const parent = anchorNode.getParent();

      if ($isListNode(parent)) {
        editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left');
        setActiveListType(parent.getTag());
      } else {
        setActiveListType(null);
      }
    });
  };

  useEffect(() => {
    const unregisterSelectionChange = editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => {
        updateToolbar();
        updateLists();
        return false;
      },
      COMMAND_PRIORITY_LOW,
    );

    const unregisterNodeTransform = editor.registerNodeTransform(
      TextNode,
      (textNode) => {
        if (!textNode.getStyle()) {
          textNode.setStyle(`font-size: ${textSize}`);
        }
      },
    );

    return () => {
      unregisterSelectionChange();
      unregisterNodeTransform();
    };
  }, [editor, textSize]);

  const formatElement = (format: ElementFormatType) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        // First try to format the containing block element
        editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, format);

        // If nothing was formatted (single line), apply to text nodes directly
        const nodes = selection.getNodes();

        nodes.forEach((node) => {
          const parent = node.getParent();
          if ($isTextNode(node) || (parent && $isTextNode(parent))) {
            const target = $isTextNode(node) ? node : parent;
            if (target) {
              const currentStyles = target.getStyle();
              const styleObject: Record<string, string> = {};

              currentStyles.split(';').forEach((style) => {
                const trimmed = style.trim();
                if (trimmed) {
                  const [key, value] = trimmed.split(':').map((s) => s.trim());
                  if (key && value) styleObject[key] = value;
                }
              });

              // Convert format to text-align style
              styleObject['text-align'] = format;

              const newStyle = Object.entries(styleObject)
                .map(([key, value]) => `${key}: ${value}`)
                .join('; ');

              target.setStyle(newStyle);
            }
          }
        });

        // If we formatted text nodes, mark the selection as formatted
      }
    });
  };

  return (
    <div className="fixed left-[250px] top-[84px] z-50 mx-auto flex w-full justify-between gap-2 border bg-white p-2">
      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}
          className={`rounded p-2 hover:bg-gray-200 ${isBold ? 'bg-gray-300' : ''}`}
          aria-label="Bold"
        >
          <BoldIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}
          className={`rounded p-2 hover:bg-gray-200 ${isItalic ? 'bg-gray-300' : ''}`}
          aria-label="Italic"
        >
          <ItalicIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() =>
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough')
          }
          className={`rounded p-2 hover:bg-gray-200 ${isStrikethrough ? 'bg-gray-300' : ''}`}
          aria-label="Strikethrough"
        >
          <StrikethroughIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() =>
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')
          }
          className={`rounded p-2 hover:bg-gray-200 ${isUnderline ? 'bg-gray-300' : ''}`}
          aria-label="Underline"
        >
          <UnderlineIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.dispatchCommand(INSERT_TAB_COMMAND, undefined)}
          className="rounded p-2 hover:bg-gray-200"
          aria-label="Insert Tab"
        >
          <IndentIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => formatElement('left')}
          className="rounded p-2 hover:bg-gray-200"
          aria-label="Align Left"
        >
          <TextAlignStartIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => formatElement('center')}
          className="rounded p-2 hover:bg-gray-200"
          aria-label="Align Center"
        >
          <TextAlignCenterIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => formatElement('right')}
          className="rounded p-2 hover:bg-gray-200"
          aria-label="Align Right"
        >
          <TextAlignEndIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => toggleList('bullet')}
          className={`rounded p-2 hover:bg-gray-200 ${
            activeListType === 'ul' ? 'bg-gray-300' : ''
          }`}
          aria-label="Bullet List"
        >
          <UnorderedListIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => toggleList('number')}
          className={`rounded p-2 hover:bg-gray-200 ${
            activeListType === 'ol' ? 'bg-gray-300' : ''
          }`}
          aria-label="Numbered List"
        >
          <OrderedListIcon size={16} />
        </button>
        <select
          value={textSize}
          onChange={(e) => {
            setTextSize(e.target.value);
            applyTextSize(e.target.value);
          }}
          className="rounded bg-transparent p-2 text-center hover:bg-gray-200"
        >
          <option value="12px">Extra Small</option>
          <option value="14px">Small</option>
          <option value="16px">Regular</option>
          <option value="18px">Medium</option>
          <option value="20px">Large</option>
          <option value="24px">Extra Large</option>
          <option value="32px">XX Large</option>
        </select>
        <select
          value={fontFamily}
          onChange={(e) => {
            const selectedFont = e.target.value;
            setFontFamily(selectedFont);
            applyFontFamily(selectedFont);
          }}
          className="rounded bg-transparent p-2 text-center hover:bg-gray-200"
        >
          <option value="Poppins">Poppins</option>
          <option value="Helvetica">Helvetica</option>
          <option value="Roboto">Roboto</option>
        </select>
      </div>
      <div className="flex gap-5">
        <Button
          className="whitespace-nowrap px-[28px] py-[13px]"
          type="button"
          variant="secondary"
          onClick={handleClearAll}
        >
          {isCreate ? 'Clear All' : 'Cancel'}
        </Button>
        <Button className="mr-[250px] px-[28px] py-[13px]" type="submit">
          {isCreate ? 'Create' : 'Save'}
        </Button>
      </div>
    </div>
  );
}
