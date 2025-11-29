'use client';
import Drawner from '@/app/reusable/drawner/drawner';
import PricingGroupForm from './form';
import { useSearchParams } from 'next/navigation';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import DeletePricingGroup from './delete';
import NoPermissionModal from '../facilities/no-permission-modal';

const PricingDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();

  const onClose = () => {
    toggleModal('create', false);
    toggleModal('edit', false);
    closeDrawner({ searchParams });
  };

  return (
    <>
      <Drawner
        value="Create Pricing Group"
        onClose={onClose}
        isOpen={modalState.create}
        className="flex w-[477px] flex-col justify-between"
      >
        <PricingGroupForm onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Pricing Group"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex w-[477px] flex-col justify-between"
      >
        <PricingGroupForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeletePricingGroup modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default PricingDrawners;
