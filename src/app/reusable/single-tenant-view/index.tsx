import SingleTenantViewGeneral from './general';
import { Dispatch, SetStateAction, useState } from 'react';
import ReservationForm from '@/app/components/reservations/form';
import Drawner from '../drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const SingleTenantView = ({ isOpen, onClose, setIsOpen }: IProps) => {
  const searchParams = useSearchParams();
  const [showReservationForm, setShowReservationForm] = useState(false);
  const onCreateReservation = () => {
    setIsOpen(false);
    setShowReservationForm(true);
  };

  const handleCloseReservation = () => {
    setShowReservationForm(false);
    localStorage.removeItem('reservationForm');
    closeDrawner({ searchParams, param: ['facilityId', 'id'] });
  };
  return (
    <>
      <Drawner
        type="drawer"
        value={'Reservation Form'}
        onClose={handleCloseReservation}
        isOpen={showReservationForm}
        headerClassName="hidden"
        className="!mt-0 flex min-w-[477px] flex-col justify-between"
      >
        <ReservationForm onClose={onClose} />
      </Drawner>

      <Drawner
        type="drawer"
        value=""
        onClose={onClose}
        isOpen={isOpen}
        headerClassName="hidden"
        classNameForTransitionChild="p-0 bg-transparent"
        className="flex h-full items-start gap-[10px]"
      >
        <SingleTenantViewGeneral onCreateReservation={onCreateReservation} />
        <div id="drawer-portal-root" className="h-full rounded-2xl bg-white" />
      </Drawner>
    </>
  );
};

export default SingleTenantView;
