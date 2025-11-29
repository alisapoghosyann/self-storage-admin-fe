import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import TenantsForm from './form';
import { PermissionEntry } from '@/types/permissions';

interface ITenantsProps extends DrawnersProps {
  permissionsList?: PermissionEntry[];
}

const TenantsDrawners = ({ modalState, toggleModal }: ITenantsProps) => {
  const searchParams = useSearchParams();
  const facilityId = searchParams.get('facilityId');
  const onClose = () => {
    toggleModal('create', false);
    toggleModal('edit', false);
    localStorage.removeItem('tenantsForm');
    localStorage.removeItem('reservationForm');
    closeDrawner({ searchParams, param: ['facilityId', 'id'] });
  };

  return (
    <>
      <Drawner
        type="drawer"
        value={facilityId ? 'Choose Facility' : 'Create Tenants'}
        onClose={onClose}
        isOpen={modalState.create}
        headerClassName="hidden"
        className="!mt-0 flex min-w-[477px] flex-col justify-between"
      >
        <TenantsForm onClose={onClose} />
      </Drawner>
      <Drawner
        type="drawer"
        value={facilityId ? 'Choose Facility' : 'Edit Tenants'}
        onClose={onClose}
        isOpen={modalState.edit}
        headerClassName="hidden"
        className="!mt-0 flex min-w-[477px] flex-col justify-between"
      >
        <TenantsForm onClose={onClose} isEdit={true} />
      </Drawner>
    </>
  );
};

export default TenantsDrawners;
