'use client';

import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from '@headlessui/react';
import { Fragment, ReactNode } from 'react';
import { DropdownItemType } from '@/types/element-types/dropdown';
import DropdownItem from '@/app/elements/dropdown/dropdown-item';
import { twMerge } from 'tailwind-merge';

interface IDropdown {
  poper: ReactNode;
  items: DropdownItemType[];
  onClick: (title: string) => void;
  btnClassName?: string;
  position?: 'top' | 'bottom' | 'right';
  itemClassName?: string;
  callback?: (param: string) => void;
}

const positionStyles = {
  top: {
    enterFrom: 'translate-y-5',
    enterTo: '-translate-y-0',
    leaveFrom: '-translate-y-0',
    leaveTo: 'translate-y-50',
  },
  bottom: {
    enterFrom: '-translate-y-5',
    enterTo: 'translate-y-0',
    leaveFrom: 'translate-y-0',
    leaveTo: '-translate-y-5',
  },
  right: {
    enterFrom: '-translate-x-5',
    enterTo: 'translate-x-0',
    leaveFrom: 'translate-x-0',
    leaveTo: '-translate-x-5',
  },
};

const Dropdown = ({
  poper,
  items,
  onClick,
  callback,
  btnClassName,
  position = 'bottom',
  itemClassName,
}: IDropdown) => (
  <Menu as="div" className="relative">
    <div>
      <MenuButton
        as="div"
        className={twMerge(
          'cursor-pointer text-sm font-semibold text-black focus:outline-none',
          btnClassName,
        )}
      >
        {poper}
      </MenuButton>

      <Transition
        as={Fragment}
        enter="transition ease duration-300 transform"
        enterFrom={twMerge('opacity-0', positionStyles[position].enterFrom)}
        enterTo={twMerge('opacity-100', positionStyles[position].enterTo)}
        leave="transition ease duration-300 transform"
        leaveFrom={twMerge('opacity-100', positionStyles[position].leaveFrom)}
        leaveTo={twMerge('opacity-0', positionStyles[position].leaveTo)}
        afterLeave={() => {
          if (callback) callback('');
        }}
      >
        <MenuItems
          anchor={position}
          as="div"
          className={twMerge(
            'absolute z-50 my-2 !max-h-[250px] min-w-[106px] divide-y divide-white/5 rounded-xl !border-0 bg-white text-sm shadow-light !outline-none',
            itemClassName,
          )}
        >
          {items.map(({ title, Icon }, index) => (
            <MenuItem key={index} as="div">
              <DropdownItem
                onClick={() => {
                  onClick(title);
                }}
                title={title}
                Icon={Icon}
              />
            </MenuItem>
          ))}
        </MenuItems>
      </Transition>
    </div>
  </Menu>
);

export default Dropdown;
