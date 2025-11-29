import { IStoredItemsDetails, Values } from '@/types/data-types/reservations';
import { UseMutateAsyncFunction } from '@tanstack/react-query';

export const handleSaveVehicle = async ({
  createRentalVehicle,
  values,
  isForNextStep,
}: {
  createRentalVehicle: UseMutateAsyncFunction<
    unknown,
    Error,
    IStoredItemsDetails,
    unknown
  >;
  values: Values;
  isForNextStep: boolean;
}) => {
  const requestData = {
    rentalId: values.rentalId,
    isForNextStep,
    lienHolders: values.lienHolders ? [values.lienHolders] : [],
    storedVehicles: values.vehicle?.map((vehicle) => ({
      make: vehicle.make,
      model: vehicle.model,
      vin: vehicle.vin,
      licensePlateNumber: vehicle.licensePlateNumber,
      licenseState: vehicle.licensePlateState,
      description: vehicle.description,
    })),
  };
  const filteredData: IStoredItemsDetails = Object.fromEntries(
    Object.entries(requestData).filter(([_, value]) => {
      if (typeof value === 'string') {
        return value !== '';
      } else if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value != null;
    }),
  );

  const dataLength = Object.keys(filteredData).length;
  if (dataLength <= 2) {
    return;
  }
  try {
    await createRentalVehicle(filteredData);
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};
