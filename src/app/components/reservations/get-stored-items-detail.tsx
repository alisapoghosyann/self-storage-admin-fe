import { IVehicleData, TypeVehicle } from '@/types/data-types/reservations';
import StoredItemsDetails from './stored-items-details';
import StoredVehicle from './stored-vehicle';
import { FieldErrors } from 'react-hook-form';

export const getStoredItemsDetailsForm = (
  values: { vehicle: TypeVehicle[]; lienHolders: string },
  errors: FieldErrors,
  handleDeleteVehicle: (index: number) => void,
) => {
  const vehicles = values.vehicle || [];

  const data: IVehicleData[] = vehicles.map(
    (vehicle: TypeVehicle, index: number) => {
      const vehicleError =
        Array.isArray(errors?.vehicle) &&
        (errors?.vehicle[index]?.make ||
          errors?.vehicle[index]?.model ||
          errors?.vehicle[index]?.vin ||
          errors?.vehicle[index]?.licensePlateNumber ||
          errors?.vehicle[index]?.licensePlateState ||
          errors?.vehicle[index]?.description);

      return {
        title: vehicle?.make || `Vehicle ${index + 1}`,
        hasDelete: true,
        onDelete: () => handleDeleteVehicle(index),
        formComponent: <StoredVehicle key={index} index={index} />,
        error: vehicleError,
        info: [
          { title: 'Make', value: vehicle?.make },
          { title: 'Model', value: vehicle?.model },
          { title: 'Vin', value: vehicle?.vin },
          { title: 'License Plate Number', value: vehicle?.licensePlateNumber },
          { title: 'License Plate State', value: vehicle?.licensePlateState },
          { title: 'Description', value: vehicle?.description },
        ],
      };
    },
  );
  data.unshift({
    title: 'Lien Holders',
    formComponent: <StoredItemsDetails />,
    error: !!errors?.lienHolders,
    info: [{ title: 'Lien Holders', value: values.lienHolders }],
  });

  return data;
};
