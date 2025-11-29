import Image from 'next/image';
import React from 'react';
import CheckBlue from '@/assets/icons/check-blue.svg';
import { twMerge } from 'tailwind-merge';
import Dropdown from '@/app/reusable/popover/dropdown';
import { VerticalGreyDotsIcon } from '@/assets/icons';
import { addParams } from '@/helpers/add-id-params';
import { useRouter, useSearchParams } from 'next/navigation';
import { ITemplateType } from '../interfaces/template.interface';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';

interface TemplateProps {
  id: number;
  name: string;
  templateImage: string;
  type: ITemplateType;
  updatedAt: Date;
  isDefault?: boolean;
  fromHome?: boolean;
  handleSetDefault?: (type: ITemplateType, templateId: number) => void;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  toggleModal?: (key: ModalKey, value: boolean | NoPermissionState) => void;
}

const TemplateCard: React.FC<TemplateProps> = ({
  id,
  templateImage,
  name,
  updatedAt,
  isDefault,
  fromHome,
  type,
  handleSetDefault,
  onClick,
  toggleModal,
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const items = [
    { title: 'Edit' },
    { title: 'Delete' },
    { title: 'Set Default' },
  ];
  const selectItems: {
    [key: string]: { onClick: () => void };
  } = {
    Delete: {
      onClick: () => {
        if (toggleModal) {
          toggleModal('delete', true);
          addParams(String(id), searchParams);
        }
      },
    },
    Edit: {
      onClick: () => {
        router.push(`templates/${id}`);
      },
    },
    ['Set Default']: {
      onClick: () => handleSetDefault && handleSetDefault(type, id),
    },
  };

  return (
    <div
      className={twMerge(
        'relative h-[220px] w-[205px] rounded-xl border transition hover:shadow-lg',
        fromHome && isDefault
          ? 'border-[#1F87C3] bg-[#EEF9FF]'
          : 'border-gray-300 bg-white',
      )}
      onClick={onClick}
    >
      {/* Top right check icon */}

      {fromHome && isDefault && (
        <div className="absolute right-2 top-2 rounded-full bg-white p-1 shadow-md">
          <CheckBlue />
        </div>
      )}

      {/* Image preview */}
      <div className="relative flex h-[150px] w-auto items-center overflow-hidden rounded-t-xl border">
        <Image
          src={templateImage}
          alt={'Upload Image'}
          className="absolute top-0 block h-auto w-full object-contain"
          width={1000}
          height={1500}
        />
      </div>

      {/* Document details */}
      <div className="flex max-w-[205px] justify-between p-3 text-left">
        <div>
          <p className="max-w-[140px] truncate text-sm font-semibold">{name}</p>
          <p className="mt-1 text-xs text-gray-500">
            Updated At: {new Date(updatedAt).toLocaleDateString()}
          </p>
        </div>
        <div>
          <Dropdown
            btnClassName="flex justify-end w-full"
            onClick={(title) => selectItems[title].onClick()}
            items={items}
            poper={
              <div className="justify-self-end rounded-xl p-3 hover:bg-primary-50">
                <VerticalGreyDotsIcon />
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
