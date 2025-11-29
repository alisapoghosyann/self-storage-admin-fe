import React from 'react';
import TabButton from '../tab-btn';

type TabSwitcherProps = {
  tabs: string[];
  period: string;
  onClick: (newPeriod: string) => void;
};

const TabSwitcher: React.FC<TabSwitcherProps> = ({ tabs, period, onClick }) => {
  return (
    <div className="inline-flex h-full w-full rounded-xl border border-gray-200 bg-gray-100 p-1">
      {tabs.map((tab) => (
        <TabButton
          key={tab}
          value={tab}
          onClick={onClick}
          isActive={period === tab}
        />
      ))}
    </div>
  );
};

export default TabSwitcher;
