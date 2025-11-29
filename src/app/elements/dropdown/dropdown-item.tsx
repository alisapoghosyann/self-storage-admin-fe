import { DropdownItemType } from '@/types/element-types/dropdown';
import { Text, TextStyle } from '../typography/text';
import { useSearchParams } from 'next/navigation';
import { twMerge } from 'tailwind-merge';

interface IDropdownItem extends DropdownItemType {
  onClick: (title: string) => void;
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const DropdownItem = ({ title, onClick, Icon }: IDropdownItem) => {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || '';
  return (
    <div
      onClick={() => onClick(title)}
      className={twMerge(
        'flex cursor-pointer items-center gap-3 px-6 py-3 transition hover:bg-primary-50',
        tab === title ? 'bg-primary-50' : '',
      )}
    >
      {Icon ? <Icon /> : null}
      <Text
        style={TextStyle.BodySmMedium}
        value={title}
        className="text-gray-500"
      />
    </div>
  );
};

export default DropdownItem;
