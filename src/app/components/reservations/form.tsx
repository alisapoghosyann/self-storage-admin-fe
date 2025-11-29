'use client';

import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import MultiStepForm from '@/app/reusable/multi-step-form';
import FormPersist from '@/app/reusable/form-persist';
import { validationSchema } from './validation';
import { useChangeTenant } from '@/api/tenant/update';
import { useSearchParams } from 'next/navigation';
import SelectFacility from '@/app/reusable/facility-select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import XMarkIcon from '@/assets/icons/close.svg';
import { addParams } from '@/helpers/add-id-params';
import { useEffect, useRef, useState } from 'react';
import { formData } from './form-data';
import { getStoredItemsDetailsForm } from './get-stored-items-detail';
import { TypeVehicle } from '@/types/data-types/reservations';
import { useCreateRentalMerchandise } from '@/api/rental/merchandise';
import { useCreateRentalVehicle } from '@/api/rental/vehicle';
import { useCheckTenantVerefication } from '@/api/tenant/verefication';
import { useCreateContact } from '@/api/tenant/contact';
import { useReservationStore } from '@/store/zustand/reservations';
import { handleNext } from './form-step-submits/next-tenant';
import { handleNextForContacts } from './form-step-submits/next-contacts';
import { handleSaveMerchandise } from './form-step-submits/next-merchandise';
import { handleSendVerefication } from './form-step-submits/next-tenant-verefication';
import { handleSaveVehicle } from './form-step-submits/next-vehicle';
import { useSelectRentalInsurance } from '@/api/rental/insurance';
import { DEFAULT_PHONENUMBER } from '@/constants/data/tenant';
import RenatlFinish from './rental';
import RentalDocuments from './document';
import { useCheckingRental } from '@/api/rental/checking';
import { useGetDocumentsURl } from '@/api/tenant/get-sign-url';
import { useCheckPermissionsForRental } from '@/api/rental/check-permissions';
import { toast } from 'react-toastify';
import { Elements } from '@stripe/react-stripe-js';
import stripeClient from '@/helpers/stripePromise';
import { usePayByCard } from '@/api/payment/pay-by-card';
import Cookies from 'js-cookie';
import { CurrencyEnum } from '@/types/data-types/currency';

export interface IProduct {
  id: number;
  price: number;
  name: string;
}

type IStatus =
  | 'form'
  | 'checking-step-1'
  | 'checking-step-2'
  | 'checking-step-3'
  | 'document';

const ReservationForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const stripePromise = stripeClient();
  const [checkingSubmitRental, setCheckingSubmitRental] =
    useState<IStatus>('form');
  const reservationForm = JSON.parse(
    localStorage.getItem('reservationForm') || '{}',
  );

  const methods = useForm({
    defaultValues: {
      ...reservationForm,
      isBusinesAccount: false,
      phoneNumbers: reservationForm.phoneNumbers || DEFAULT_PHONENUMBER,
      vehicle: reservationForm.vehicle ?? [],
      contact: [
        {
          phoneNumbers: DEFAULT_PHONENUMBER,
          addresses: [{}],
        },
      ],
      sendingType: 'email',
      verificationType: 'Manual',
      payment: { method: 'Card' },
      currentStep: null,
    },
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
  });
  const searchParams = useSearchParams();

  const {
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = methods;

  const { append: appendVehicle, remove: removeVehicle } = useFieldArray({
    name: 'vehicle',
    control: methods.control,
  }) as {
    append: (item: TypeVehicle) => void;
    remove: (index: number) => void;
  };

  const { mutateAsync: changeTenant, isPending } = useChangeTenant({
    isFromTenant: false,
  });
  const { mutateAsync: createContact, isPending: isPendingContact } =
    useCreateContact();

  const {
    mutateAsync: checkPermissionsForRental,
    isPending: IsCheckingPermissionsForRental,
  } = useCheckPermissionsForRental();
  const {
    mutateAsync: createRentalMerchandise,
    isPending: IsPendingMerchandise,
  } = useCreateRentalMerchandise();
  const { mutateAsync: createRentalVehicle, isPending: IsPendingVehicle } =
    useCreateRentalVehicle();
  const { mutateAsync: checkVerefication, isPending: IsPendingVerefication } =
    useCheckTenantVerefication();
  const { mutateAsync: selectInsurance, isPending: IsPendingInsurance } =
    useSelectRentalInsurance();

  const { mutateAsync: sendPayment } = usePayByCard();
  const facilityId = searchParams.get('facilityId');
  const facilityName = searchParams.get('facilityName');
  const payment = watch('payment');
  const values = watch();
  const isValidFacility = facilityId && values.facilityIds;
  const { append: appendContact, remove: removeContact } = useFieldArray({
    name: 'contact',
    control: methods.control,
  });

  const handlePayment = async () => {
    const currency = Cookies.get('currency');
    const result = await sendPayment({
      rentalId: values.rentalId,
      facilityId: values.facilityIds.value,
      paymentMethodId: payment.card,
      currency: currency as CurrencyEnum,
      amount: values.payment.amount,
    });
    return result;
  };

  const handleAddVehicle = () => {
    appendVehicle({
      make: '',
      model: '',
      vin: '',
      licensePlateNumber: '',
      licensePlateState: '',
      description: '',
    });
  };

  const handleDeleteVehicle = (index: number) => {
    removeVehicle(index);
  };

  const handleAddContact = () => {
    appendContact({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumbers: [{}],
      address: [{}],
      note: '',
      gateAccessContactCode: '',
    });
  };
  const handleDeleteContact = (index: number) => {
    removeContact(index);
  };

  const storedItemsDetailsForm = getStoredItemsDetailsForm(
    watch(),
    errors,
    handleDeleteVehicle,
  );
  const { setIsPendingShown } = useReservationStore();

  const handleNextTenant = async (isForNextStep = true) => {
    setIsPendingShown(true);
    try {
      await handleNext({
        isForNextStep,
        createTenant: changeTenant,
        values: watch(),
        setValue,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);

      throw new Error(errorMessage);
    }
  };

  const handleNextContacts = async (isForNextStep = true) => {
    setIsPendingShown(true);
    await handleNextForContacts({
      isForNextStep,
      createContact,
      values: watch(),
    });
  };

  const handleNextMerchandise = async (isForNextStep = true) => {
    setIsPendingShown(true);
    await handleSaveMerchandise({
      isForNextStep,
      values: watch(),
      createRentalMerchandise,
    });
  };

  const handleNextVehicle = async (isForNextStep = true) => {
    setIsPendingShown(true);
    await handleSaveVehicle({
      isForNextStep,
      values: watch(),
      createRentalVehicle,
    });
  };

  const handleNextVerefication = async (isForNextStep: boolean = true) => {
    setIsPendingShown(true);
    return await handleSendVerefication({
      isForNextStep,
      values: watch(),
      checkVerefication,
      facilityIds: values?.facilityIds?.value,
    });
  };

  const handleNextInsurance = () => {
    selectInsurance({
      rentalId: watch('rentalId'),
      insuranceTierType: watch('insuranceProvider'),
      insuranceTierId: watch('insuranceTier') ?? null,
      isForNextStep: false,
    });
  };

  const data = formData({
    values: watch(),
    errors,
    handleNext: handleNextTenant,
    storedItemsDetailsForm,
    handleDeleteContact,
    handleAddContact,
    contact: watch('contact'),
    handleNextMerchandise,
    handleNextVehicle,
    handleNextVerefication,
    handleNextContacts,
    handleNextInsurance,
  });
  const previousStepValues = useRef<Record<number, string>>({});

  useEffect(() => {
    const interval = setInterval(async () => {
      const currentStep = watch('currentStep');
      if (currentStep !== null) {
        const currentValues = JSON.stringify(watch());
        if (previousStepValues.current[currentStep] !== currentValues) {
          previousStepValues.current[currentStep] = currentValues;
          setIsPendingShown(true);
          if (currentStep !== 5) {
            try {
              await data[currentStep].onNext(false);
            } catch (error) {
              const errorMessage =
                error instanceof Error
                  ? error.message
                  : 'An unknown error occurred';
              toast.error(errorMessage as string);

              throw new Error(errorMessage);
            }
          }
        }
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [values]);

  const isLoading =
    isPending ||
    IsPendingMerchandise ||
    IsPendingVehicle ||
    isPendingContact ||
    IsPendingVerefication ||
    IsPendingInsurance;

  const { mutateAsync: checkingRentalResult } = useCheckingRental();
  const { mutateAsync: getSignatureUrl } = useGetDocumentsURl();

  const setLoadingError = (message: string) => {
    setError('step', {
      type: 'custom',
      message,
    });
  };

  const onSubmit = async () => {
    setCheckingSubmitRental('checking-step-1');
    const checkingResult = await checkingRentalResult({
      rentalId: values.rentalId,
    });
    if (checkingResult.message !== 'Success') {
      return setLoadingError(checkingResult.message);
    }
    setCheckingSubmitRental('checking-step-2');
    const paymentResult = await handlePayment();
    if (typeof paymentResult == 'string') {
      return setLoadingError(paymentResult);
    }
    setCheckingSubmitRental('checking-step-3');
    const signatureUrl = await getSignatureUrl({
      tenantId: values.tenantId,
      rentalId: values.rentalId,
    });
    if (typeof signatureUrl == 'string') {
      return setLoadingError('Facility does not have a default template');
    }
    setValue('signatureData', signatureUrl);
    setCheckingSubmitRental('document');
  };

  return (
    <Elements stripe={stripePromise}>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full min-w-[477px] flex-col justify-between gap-2"
        >
          {checkingSubmitRental == 'form' ? (
            !isValidFacility ? (
              <div className="flex flex-col gap-4">
                <div className="border-b-200 flex items-center justify-between border-b pb-3 text-gray-900">
                  <Text
                    value="Choose Facility"
                    style={TextStyle.BodySmSemiBold}
                  />
                  <Button variant="ghost" className="p-0" onClick={onClose}>
                    <XMarkIcon aria-hidden="true" className="size-6" />
                  </Button>
                </div>
                <div className="flex h-full min-h-[calc(100vh-148px)] w-[477px] flex-col justify-between">
                  <SelectFacility
                    page="Reservation"
                    isMulti={false}
                    labelText="Select the facility for your reservation"
                    placeholder="Facility Name"
                    isEdit={isEdit}
                  />
                  <Button
                    type="button"
                    variant={
                      IsCheckingPermissionsForRental ? 'loading' : 'primary'
                    }
                    className="h-[48px] w-[92px] self-end px-7 py-2"
                    disabled={!values.facilityIds?.value}
                    onClick={async () => {
                      const result = await checkPermissionsForRental({
                        facilityId: values?.facilityIds?.value,
                      });
                      if (result) {
                        const facilityId = values?.facilityIds?.value;
                        if (facilityId) {
                          addParams(facilityId, searchParams, 'facilityId');
                        }
                      }
                    }}
                  >
                    Next
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <MultiStepForm
                  isEdit={false}
                  data={data}
                  page={`Reservation (${values.facilityIds.label || facilityName})`}
                  onClose={onClose}
                  isPending={isLoading}
                  hasDraft={true}
                  handleAdd={handleAddVehicle}
                />
                <FormPersist
                  formKey="reservationForm"
                  exclude={['isContinue']}
                />
              </>
            )
          ) : checkingSubmitRental.includes('checking') ? (
            <RenatlFinish
              step={+checkingSubmitRental.slice(-1)}
              error={(errors?.step?.message as string) ?? null}
              onClose={() => setCheckingSubmitRental('form')}
            />
          ) : (
            <RentalDocuments data={values.signatureData} onClose={onClose} />
          )}
        </form>
      </FormProvider>
    </Elements>
  );
};

export default ReservationForm;
