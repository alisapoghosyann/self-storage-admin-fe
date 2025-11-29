import { ModalKey } from '@/types/data-types/users';
import React from 'react';

interface AddTemplateCardProps {
  toggleModal?: (key: ModalKey, value: boolean) => void;
  handleSetCreateOptions?: ({
    copiedTemplateId,
    setNew,
  }: {
    copiedTemplateId?: number;
    setNew?: true;
  }) => void;
}

const AddTemplateCard: React.FC<AddTemplateCardProps> = ({
  toggleModal,
  handleSetCreateOptions,
}) => {
  return (
    <button
      onClick={() =>
        toggleModal
          ? toggleModal('create', true)
          : handleSetCreateOptions && handleSetCreateOptions({ setNew: true })
      }
      className={
        'flex h-[220px] w-[205px] items-center justify-center rounded-xl border border-gray-300 bg-white transition hover:shadow-lg'
      }
    >
      <div className="flex flex-col justify-center text-base font-semibold text-[#475569]">
        <span>+ Add New</span>
        <span>Template</span>
      </div>
    </button>
  );
};

export default AddTemplateCard;
