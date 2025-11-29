import {
  IRentalMerchandise,
  MerchandiseItem,
} from '@/types/data-types/reservations';
import { UseMutateAsyncFunction } from '@tanstack/react-query';

export const handleSaveMerchandise = async ({
  createRentalMerchandise,
  values,
  isForNextStep,
}: {
  createRentalMerchandise: UseMutateAsyncFunction<
    unknown,
    Error,
    IRentalMerchandise,
    unknown
  >;
  values: IRentalMerchandise;
  isForNextStep: boolean;
}) => {
  const requestData = {
    packageTypeId: values.packageType?.id,
    rentalId: values.rentalId,
    unitId: (values.unitId as { value: number })?.value,
    moveInDate: values.moveInDate,
    merchandises: values.merchandises?.map((item: MerchandiseItem) => {
      return {
        merchandiseId: item.id,
        count: item.count,
      };
    }),
  };

  const filteredData = Object.fromEntries(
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
  if (dataLength === 0 || (dataLength === 1 && 'rentalId' in filteredData)) {
    return;
  }

  const finalData = {
    isForNextStep,
    packageTypeId: filteredData.packageTypeId as number,
    rentalId: filteredData.rentalId as number,
    unitId: filteredData.unitId as number,
    moveInDate: filteredData.moveInDate as string,
    merchandises: filteredData.merchandises as {
      merchandiseId: number;
      count: number;
    }[],
  };

  try {
    await createRentalMerchandise(finalData);
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};
