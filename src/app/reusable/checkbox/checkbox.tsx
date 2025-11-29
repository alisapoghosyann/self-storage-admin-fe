import { Checkbox } from '@headlessui/react';
import CheckIcon from '@/assets/icons/check.svg';
import { ICheck } from '@/types/element-types/check';
import { twMerge } from 'tailwind-merge';
import MinusIcon from '@/assets/icons/minus.svg';

const CustomCheckbox = ({
  enabled,
  onChange,
  className,
  isSelectedNotAll = false,
  ...props
}: ICheck) => {
  return (
    <Checkbox
      {...props}
      checked={enabled || isSelectedNotAll}
      onChange={onChange}
      className={twMerge(
        'group flex size-5 cursor-pointer items-center justify-center rounded-[4px] border transition data-[checked]:border-none data-[checked]:border-gray-200 data-[checked]:bg-primary-600',
        className,
      )}
    >
      {isSelectedNotAll ? (
        <MinusIcon />
      ) : enabled ? (
        <CheckIcon className="text-white" />
      ) : null}
    </Checkbox>
  );
};
export default CustomCheckbox;
