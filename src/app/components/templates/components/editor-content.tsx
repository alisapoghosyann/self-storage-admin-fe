'use client';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
  LexicalEditor,
  SerializedEditorState,
  SerializedLexicalNode,
} from 'lexical';
import { useEffect } from 'react';
import { ITemplateData } from '..';
interface IEditorContentProps {
  templateData: ITemplateData | null;
  setEditorInstance: (editor: LexicalEditor) => void;
}

export function EditorContent({
  templateData,
  setEditorInstance,
}: IEditorContentProps) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (editor) {
      setEditorInstance(editor);

      if (templateData) {
        try {
          const editorState = editor.parseEditorState(
            templateData as SerializedEditorState<SerializedLexicalNode>,
          );
          editor.setEditorState(editorState);
        } catch (error) {
          console.error('Error parsing template JSON:', error);
        }
      }
    }
  }, [editor, templateData, setEditorInstance]);

  return null;
}
