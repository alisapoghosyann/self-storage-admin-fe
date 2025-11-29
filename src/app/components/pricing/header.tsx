import { TabNameEnum } from '@/types/enums/enums';
import { useSearchParams } from 'next/navigation';
import TabSwitcher from '@/app/reusable/toggle';
import { ModalKey } from '@/types/data-types/users';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { PermissionEntry } from '@/types/permissions';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);
interface PricingHeaderProps {
  addPeriod: (period: string) => void;
  permissionsList?: PermissionEntry[];
  toggleModal: (key: ModalKey, value: boolean) => void;
  total: number;
}

const PricingHeader = ({
  addPeriod,
  permissionsList,
  toggleModal,
  total,
}: PricingHeaderProps) => {
  const searchParams = useSearchParams();

  const period = searchParams.get('period') || TabNameEnum.Monthly;
  return (
    <>
      <TableHeaderInfo
        showFilter={true}
        total={total}
        totalTitle="Pricing Group"
      >
        <div className="mr-4">
          <TabSwitcher
            tabs={[TabNameEnum.Monthly, TabNameEnum.Annual]}
            period={period}
            onClick={addPeriod}
          />
        </div>
        <div className="ml-4 lg:ml-0">
          <PermissionButton
            action="Pricing Create"
            modalKey="create"
            toggleModal={toggleModal}
            permissionsList={permissionsList}
          />
        </div>
      </TableHeaderInfo>
    </>
  );
};

export default PricingHeader;
