import { Text, TextStyle } from '@/app/elements/typography/text';
import { IUnitsListForRental } from '@/types/data-types/tenant';

interface IStatusList {
  [key: string]: {
    fill: string;
    color: string;
  };
}

const statusList: IStatusList = {
  Reserved: {
    fill: '#46ABE7',
    color: 'text-primary-400',
  },
  'Moved in': {
    fill: '#34D399',
    color: 'text-emerald-500',
  },
  'Scheduled move out': {
    fill: '#FFA500',
    color: 'text-orange-400',
  },
  succeeded: {
    fill: '#34D399',
    color: 'text-emerald-500 capitalize',
  },
  Draft: {
    fill: '#64748B',
    color: 'text-gray-500',
  },
  Upcoming: {
    fill: '#136DA2',
    color: 'text-primary-600',
  },
  Overdue: {
    fill: '#FFA500',
    color: 'text-orange-amber',
  },
  failed: {
    fill: '#ED4F9D',
    color: 'text-red-600',
  },
};

const Status = ({ status }: Pick<IUnitsListForRental, 'status'>) => (
  <div className="flex items-center gap-1">
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
      <circle cx="4" cy="4" r="4" fill={statusList[status].fill} />
    </svg>
    <Text
      className={statusList[status].color}
      style={TextStyle.BodyBaseLargeMedium}
      value={status}
    />
  </div>
);

export default Status;
