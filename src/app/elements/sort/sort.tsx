import React from 'react';
import SortAsceding from '@/assets/icons/sort-ascending.svg';
import { Text, TextStyle } from '../typography/text';

const Sort = () => {
  return (
    <div className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary-50 px-3 py-2">
      <SortAsceding />
      <Text
        style={TextStyle.BodySmMedium}
        value="Sort: By A-Z"
        className="text-left text-primary-600"
      />
    </div>
  );
};

export default Sort;
