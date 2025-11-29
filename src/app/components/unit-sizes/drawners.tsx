import Drawner from '@/app/reusable/drawner/drawner';
import UnitSizesForm from './form';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import DeleteUnitSize from './delete';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import NoPermissionModal from '../facilities/no-permission-modal';

const UnitSizesDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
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
        value="Create Unit Size"
        onClose={onClose}
        isOpen={modalState.create}
        className="flex w-[477px] flex-col justify-between"
      >
        <UnitSizesForm onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Unit Size"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex w-[477px] flex-col justify-between"
      >
        <UnitSizesForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteUnitSize modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default UnitSizesDrawners;
