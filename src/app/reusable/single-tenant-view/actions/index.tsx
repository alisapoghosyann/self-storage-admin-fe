import CancelReservation from './cancel';

const ActionsTenant = ({
  rentalId,
  action,
  onClose,
}: {
  rentalId: number;
  action: string;
  onClose: () => void;
}) => {
  if (action === 'Cancel Reservation')
    return <CancelReservation rentalId={rentalId} onClose={onClose} />;
};
export default ActionsTenant;
