import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import CreateStoragePackages from './create';
import DeletePackage from './delete';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import NoPermissionModal from '../facilities/no-permission-modal';

const PackagesDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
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
        value="Create Package"
        onClose={onClose}
        isOpen={modalState.create}
        className="!lex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <CreateStoragePackages onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Package"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <CreateStoragePackages onClose={onClose} isEdit={true} />
      </Drawner>

      <DeletePackage modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default PackagesDrawners;
