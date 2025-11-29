import React from 'react';
import Button from '../button/button';
import { Text, TextStyle } from '../typography/text';

interface SelectAllProps {
  count: number;
  handleSelectAll: () => void;
  text?: string;
}

const SelectAll: React.FC<SelectAllProps> = ({
  count,
  handleSelectAll,
  text,
}) => {
  text = text ?? '';
  return (
    <div className="flex items-center gap-4">
      <Text
        value={`${count} selected`}
        style={TextStyle.BodyBaseLargeMedium}
        className="text-nowrap text-gray-400"
      />
      <Button onClick={handleSelectAll} variant="ghost">
        <Text
          style={TextStyle.BodyBaseLargeMedium}
          value={'Select all' + text}
          className="text-nowrap text-primary-600"
        />
      </Button>
    </div>
  );
};

export default SelectAll;
