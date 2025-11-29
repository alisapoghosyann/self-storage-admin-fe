import Drawner from '@/app/reusable/drawner/drawner';
import FeesForm from './form';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import NoPermissionModal from '../facilities/no-permission-modal';
import DeleteFee from './delete';

const FeesDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();

  const onClose = () => {
    toggleModal('create', false);
    closeDrawner({ searchParams });
    toggleModal('edit', false);
  };

  return (
    <>
      <Drawner
        type="drawer"
        value="Create New Fee"
        onClose={onClose}
        isOpen={modalState.create}
        className="!mt-0 flex max-h-[calc(100vh-90px)] w-[477px] flex-col justify-between"
      >
        <FeesForm onClose={onClose} />
      </Drawner>
      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />
      <Drawner
        type="drawer"
        value="Edit Fee"
        onClose={onClose}
        isOpen={modalState.edit}
        className="!mt-0 flex w-[477px] flex-col justify-between"
      >
        <FeesForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteFee modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default FeesDrawners;
