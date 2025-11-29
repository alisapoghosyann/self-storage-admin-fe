import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import { ReactNode, useState } from 'react';
import MoreIcon from '@/assets/icons/dots.svg';
import ArrowIcon from '@/assets/icons/chevron-bottom.svg';
import Dropdown from '../../popover/dropdown';
import { IUnitsListForRental } from '@/types/data-types/tenant';
import Image from 'next/image';
import UnitListItems from './unit-list-item';
import Status from './status';
import userImg from '@/assets/images/avatar.png';
import Button from '@/app/elements/button/button';
import getCurrency from '@/helpers/getCurrency';
import {
  rentalActions,
  RentalActionsEnum,
} from '@/constants/data/rental-actions';

const SingleItem = ({
  label,
  value,
}: {
  label: string;
  value: IUnitsListForRental | string | number | null;
}) => {
  return (
    <div className="flex w-full">
      <Text
        className="w-1/2 capitalize text-gray-800"
        value={label}
        style={TextStyle.BodySmMedium}
      />
      <Text
        className="w-1/2 text-gray-600"
        value={(value as ReactNode) ?? '-'}
        style={TextStyle.BodySmRegular}
      />
    </div>
  );
};

const SingleRental = ({
  info,
  onActionSelect,
}: {
  info: IUnitsListForRental;
  onActionSelect: (rentalId: number, action: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const currencyValue = getCurrency();

  return (
    <div
      className={twMerge(
        'flex w-full flex-col rounded-2xl border border-primary-300 p-4 transition-all',
        open ? 'bg-gray-50' : 'bg-white',
      )}
    >
      <div className="mb-2 flex w-full items-start justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex gap-1">
            <Status status={info.status} />
            <Text
              className="text-primary-600"
              style={TextStyle.BodyBaseLargeSemibold}
              value={info.name}
            />
          </div>
          <div className="flex w-full flex-col border-b-2 border-b-white">
            <Text
              className="text-gray-500"
              style={TextStyle.BodySmMedium}
              value={info.size}
            />
          </div>
        </div>
        <div className="flex w-[72px] items-center justify-end gap-[10px]">
          {info.status !== RentalActionsEnum.CANCELED ? (
            <Dropdown
              btnClassName="flex justify-end w-full"
              onClick={(title) => {
                onActionSelect(info.rentalId, title);
              }}
              items={rentalActions[
                info.status as keyof typeof rentalActions
              ].filter((item) => {
                const normalize = (str: string) =>
                  str?.toLowerCase()?.replace(/d\b/g, '')?.trim();

                return normalize(item.title) !== normalize(info.status);
              })}
              poper={
                <div className="justify-self-end rounded-xl hover:bg-white">
                  <MoreIcon />
                </div>
              }
            />
          ) : null}
          <Button
            variant="ghost"
            type="button"
            onClick={() => setOpen(!open)}
            className={twMerge(
              'flex items-center justify-center rounded-2xl p-0 transition-transform',
              open ? 'rotate-180' : '',
            )}
          >
            <ArrowIcon />
          </Button>
        </div>
      </div>

      <div className="w-full">
        {open ? (
          <UnitListItems info={info} isEdit={false} />
        ) : (
          <div className="flex flex-col gap-[2px]">
            <SingleItem label="Moved In" value={info.movedIn} />
            <SingleItem label="Rental Number" value={info.rentalNumber} />
            <SingleItem
              label="Rate"
              value={`${currencyValue}${Number(info.rate).toFixed(2)}`}
            />
          </div>
        )}
      </div>
      <Image src={userImg} alt="User Image" width={40} height={40} />
    </div>
  );
};

export default SingleRental;
