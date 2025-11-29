import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import DeleteInsurance from './delete';
import InsuranceForm from './form';
import NoPermissionModal from '../facilities/no-permission-modal';

const InsuranceDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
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
        value="Create Insurance"
        onClose={onClose}
        isOpen={modalState.create}
        headerClassName="hidden"
        className="flex min-w-[477px] flex-col justify-between"
      >
        <InsuranceForm onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Insurance"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <InsuranceForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteInsurance modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default InsuranceDrawners;
