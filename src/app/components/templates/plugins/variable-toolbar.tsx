import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useState } from 'react';
import { $createVariableNode } from '../nodes/variable-node';
import { $getSelection, $isRangeSelection } from 'lexical';
import { ITemplateType } from '../interfaces/template.interface';
import { getVariablesByType } from '../constants/variables';

export interface IVariableProps {
  type: ITemplateType;
}

export const VariableToolbar = ({ type }: IVariableProps) => {
  const variables = getVariablesByType(type);
  const [editor] = useLexicalComposerContext();
  const [selectedVariable, setSelectedVariable] = useState('');

  const insertVariable = () => {
    if (!selectedVariable) return;

    editor.update(() => {
      const selection = $getSelection();

      if ($isRangeSelection(selection)) {
        const variableNode = $createVariableNode(selectedVariable);
        selection.insertNodes([variableNode]); // Insert at selection
      }
    });

    setSelectedVariable(''); // Reset selection
  };

  return (
    <div className="flex space-x-2 border-b pb-2">
      <select
        value={selectedVariable}
        onChange={(e) => setSelectedVariable(e.target.value)}
        className="rounded border px-2"
      >
        <option value="">Insert Variable</option>
        {variables.map((varName) => (
          <option key={varName} value={varName}>
            {varName}
          </option>
        ))}
      </select>
      <button
        onClick={insertVariable}
        disabled={!selectedVariable}
        className="rounded border bg-blue-500 px-2 text-white"
      >
        Insert
      </button>
    </div>
  );
};
