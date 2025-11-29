import React from 'react';
import Search from '@/app/elements/search/search';
import Tabs from '@/app/elements/tabs';
import Button from '@/app/elements/button/button';

const InsurancesHeader = () => {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-5">
      <Tabs />
      <div className="flex gap-4">
        <Search />
        <Button type="button">Create</Button>
      </div>
    </div>
  );
};

export default InsurancesHeader;
