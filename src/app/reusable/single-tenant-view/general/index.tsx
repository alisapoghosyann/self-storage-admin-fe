import TenantFinances from './finanances';
import TenantInfo from './info';
import Rental from './rental';

const SingleTenantViewGeneral = ({
  onCreateReservation,
}: {
  onCreateReservation: () => void;
}) => (
  <div className="h-full w-[831px] rounded-2xl bg-gray-50 p-6">
    <div className="grid grid-cols-2 gap-5 pt-4">
      <div className="flex flex-col gap-5">
        <TenantInfo />
        <TenantFinances />
      </div>
      <Rental onCreateReservation={onCreateReservation} />
    </div>
  </div>
);

export default SingleTenantViewGeneral;
