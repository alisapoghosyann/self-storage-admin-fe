import TableHeaderInfo from '@/app/reusable/table-header-info';
import { ModalKey } from '@/types/data-types/users';
import { PermissionEntry } from '@/types/permissions';
import dynamic from 'next/dynamic';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

interface IInsurancesHeader {
  toggleModal: (key: ModalKey, value: boolean) => void;
  total: number;
  permissionsList?: PermissionEntry[];
}

const InsurancesHeader = ({
  permissionsList,
  toggleModal,
  total,
}: IInsurancesHeader) => {
  return (
    <TableHeaderInfo
      total={total}
      totalTitle={total === 1 ? 'Insurance Company' : 'Insurance Companie'}
    >
      <PermissionButton
        action="Insurance Create"
        modalKey="create"
        toggleModal={toggleModal}
        permissionsList={permissionsList}
      />
    </TableHeaderInfo>
  );
};

export default InsurancesHeader;
