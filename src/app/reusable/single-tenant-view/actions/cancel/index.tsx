import { useGetTotalOfRental } from '@/api/rental/total';
import Button from '@/app/elements/button/button';
import { FormProvider, useForm } from 'react-hook-form';
import RentalTotal from './total';
import Spinner from '@/app/reusable/spinner';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validation';
import ConfirmCancel from './confirm';
import { useCancelRental } from '@/api/rental-actions/cancel';

const CancelReservation = ({
  rentalId,
  onClose,
}: {
  rentalId: number;
  onClose: () => void;
}) => {
  const { mutateAsync } = useCancelRental();
  const { data: totalData, isLoading } = useGetTotalOfRental({ rentalId });
  const dataList: [string, { name: string; total: number }[]][] =
    Object.entries(totalData || {}).filter(([, value]) => Array.isArray(value));

  const methods = useForm({
    mode: 'onBlur',
    values: {
      step: 1,
      merchandise:
        totalData?.merchandise.map(({ id, total }) => ({
          id,
          amount: total / 100,
        })) || [],
      fees:
        totalData?.fees.map(({ id, total }) => ({
          id,
          amount: total / 100,
        })) || [],
      insurance:
        totalData?.insurance.map(({ total }) => ({
          amount: total / 100,
        })) || [],
      taxes: (totalData?.taxes ?? 0) / 100,
      rental: (totalData?.unit.total ?? 0) / 100,
    },
    resolver: yupResolver(schema),
  });
  const {
    handleSubmit,
    formState: { isValid },
    watch,
    setValue,
  } = methods;

  const isFirstStep = watch('step') === 1;

  const onSubmit = async ({
    merchandise,
    fees,
    insurance,
    taxes,
    rental,
  }: {
    merchandise?: { id: number; amount: number }[];
    fees?: { id: number; amount: number }[];
    insurance?: { amount: number }[];
    taxes?: number;
    rental?: number;
  }) => {
    if (isFirstStep) {
      return setValue('step', 2);
    }
    mutateAsync({
      merchandises: merchandise ?? [],
      fees: fees ?? [],
      insurance: insurance ?? [],
      taxes: taxes ?? 0,
      rental: rental ?? 0,
    });
  };

  const back = () => {
    if (isFirstStep) {
      onClose();
    } else setValue('step', 1);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex h-[calc(100vh-150px)] w-[432px] flex-col justify-between rounded-2xl bg-gray-50">
          {isLoading ? (
            <div className="flex h-full w-full items-center justify-center">
              <Spinner />
            </div>
          ) : (
            <>
              {isFirstStep ? (
                <RentalTotal totalData={totalData} dataList={dataList} />
              ) : (
                <ConfirmCancel rentalId={rentalId} />
              )}
            </>
          )}
          <div className="flex justify-end gap-4">
            <Button
              variant="secondary"
              className="h-12 w-[100px] border-primary-600 text-primary-600"
              onClick={back}
              type="button"
            >
              {isFirstStep ? 'Cancel' : 'Back'}
            </Button>
            <Button className="h-12 px-7" disabled={!isValid}>
              {isFirstStep ? 'Next' : 'Confirm'}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default CancelReservation;
