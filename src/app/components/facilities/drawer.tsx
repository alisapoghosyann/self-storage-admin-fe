import Drawner from '@/app/reusable/drawner/drawner';
import { useSearchParams } from 'next/navigation';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import DeleteFacility from './delete';
import CreateFacility from './create';
import SiteForm from './site-form';

const FacilityDrawner = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();
  const onClose = () => {
    closeDrawner({ searchParams, param: 'facilityId' });
    toggleModal('create', false);
    toggleModal('edit', false);
    toggleModal('view', false);
  };
  return (
    <>
      <Drawner
        value="Create Facility"
        className="scrollbar-none overflow-y-auto"
        headerClassName="w-[477px]"
        onClose={onClose}
        isOpen={modalState.create}
      >
        <CreateFacility onClose={onClose} isCreate={true} />
      </Drawner>
      <Drawner
        value="Edit Facility"
        className="scrollbar-none overflow-y-auto"
        headerClassName="w-[477px]"
        onClose={onClose}
        isOpen={modalState.edit}
      >
        <CreateFacility onClose={onClose} isCreate={false} isEdit={true} />
      </Drawner>
      <DeleteFacility modalState={modalState} toggleModal={toggleModal} />
      <Drawner
        value="Set Website"
        classNameForTransitionChild="p-0"
        headerClassName="w-[477px] mx-6 hidden"
        onClose={onClose}
        isOpen={modalState.view}
      >
        <SiteForm onClose={onClose} />
      </Drawner>
    </>
  );
};

export default FacilityDrawner;
