import Drawner from '@/app/reusable/drawner/drawner';
import MerchandiseForm from './form';
import DeleteMerchandise from './delete';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import NoPermissionModal from '../facilities/no-permission-modal';

const MerchandiseDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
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
        value="Create Merchandise"
        onClose={onClose}
        isOpen={modalState.create}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <MerchandiseForm onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Merchandise"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <MerchandiseForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteMerchandise modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default MerchandiseDrawners;
