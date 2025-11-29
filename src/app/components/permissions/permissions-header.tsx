import React from 'react';
import Search from '@/app/elements/search/search';
import ListInfo from '@/app/elements/list';

const PermissionsHeader = () => {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-5">
      <ListInfo title="Permissions are listed below." />
      <div className="flex gap-4">
        <Search />
      </div>
    </div>
  );
};

export default PermissionsHeader;
