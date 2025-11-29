import Drawner from '@/app/reusable/drawner/drawner';
import DimensionsForm from './form';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import DeleteDimension from './delete';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import NoPermissionModal from '../facilities/no-permission-modal';

const DimensionsDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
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
        value="Create Dimension"
        onClose={onClose}
        isOpen={modalState.create}
        className="!mt-0 flex w-[477px] flex-col justify-between"
      >
        <DimensionsForm onClose={onClose} />
      </Drawner>
      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />
      <Drawner
        type="drawer"
        value="Edit Dimension"
        onClose={onClose}
        isOpen={modalState.edit}
        className="!mt-0 flex w-[477px] flex-col justify-between"
      >
        <DimensionsForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteDimension modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default DimensionsDrawners;
