'use client';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import AddIcon from '@/assets/icons/add.svg';
import { useFormContext } from 'react-hook-form';
import { useState } from 'react';
import { useCards } from '@/api/payment/cards';
import { useGetTotalOfRental } from '@/api/rental/total';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Spinner from '@/app/reusable/spinner';
import { months } from '@/constants/data/monts';
import SuffixFt from '@/app/elements/suffix-ft';
import { useCreateCardSetup } from '@/api/payment/create-card-setup';
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { useConfirmCardMethod } from '@/api/payment/confirm-card-method';
import { toast } from 'react-toastify';
import VisaIcon from '@/assets/icons/visa.svg';
import MasterCardIcon from '@/assets/icons/mastercard.svg';
import getCurrency from '@/helpers/getCurrency';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';

interface IErrorMessage {
  message: string;
}
interface PaymentError {
  cardNumber?: IErrorMessage;
  cvv?: IErrorMessage;
  expiry?: IErrorMessage;
  change?: IErrorMessage;
  checkNumber?: IErrorMessage;
  amount?: IErrorMessage;
  accountNumber?: IErrorMessage;
  routineNumber?: IErrorMessage;
  name?: IErrorMessage;
}
interface IOrderSummery {
  name: string;
  price?: number;
  count?: number;
  total: number;
}
const tabs = ['Card', 'Cash', 'Check', 'ACH'];
const OrderSummery = ({
  item,
  type,
}: {
  item: IOrderSummery;
  type: 'general' | 'title' | 'child';
}) => {
  const currencyValue = getCurrency();
  const isGeneral =
    type == 'general'
      ? TextStyle.BodyBaseLargeSemibold
      : TextStyle.BodyBaseLargeMedium;
  const className = {
    general: 'text-gray-900',
    title: 'text-gray-700',
    child: 'text-gray-500',
  };
  return (
    <div className="flex w-full justify-between">
      <Text
        style={isGeneral}
        className={className[type]}
        value={
          item.name +
          (item.count
            ? ` x ${item.count ?? 1}` +
              (item.count > 1
                ? `(${currencyValue}${((item.price || 0) / 100)?.toFixed(2)} each)`
                : '')
            : '')
        }
      />
      <Text
        style={isGeneral}
        className={className[type]}
        value={`${currencyValue}${(item.total / 100)?.toFixed(2)}`}
      />
    </div>
  );
};
const OrderSummerySection = ({
  title,
  list,
}: {
  title: string;
  list: IOrderSummery[];
}) => {
  return (
    <div className="gap flex flex-col gap-3">
      <Text
        style={TextStyle.BodyBaseLargeMedium}
        className="text-gray-700"
        value={title}
      />
      <div className="flex flex-col gap-2 pl-3">
        {list.map((item, idx) => (
          <OrderSummery key={idx} item={item} type="child" />
        ))}
      </div>
    </div>
  );
};

const Payment = () => {
  const currencyValue = getCurrency();
  const { mutateAsync: confirmCardMethod, isPending: isPendingCardSetup } =
    useConfirmCardMethod();
  const { mutateAsync: createCardSetup } = useCreateCardSetup();
  const stripe = useStripe();
  const elements = useElements();
  const cardNumberElement = elements?.getElement(CardNumberElement);
  const [addNew, setAddNew] = useState(false);
  const {
    register,
    setValue,
    watch,
    resetField,
    formState: { errors },
  } = useFormContext();
  const { data: cardsData, refetch: refetchCards } = useCards({
    tenantId: watch('tenantId'),
  });
  const payment = watch('payment');
  const values = watch();
  const setTotal = (total: number) => {
    setValue('payment.total', total);
  };

  const { data: totalData, isFetching } = useGetTotalOfRental({
    rentalId: values.rentalId,
    merchandises: values.merchandises,
    insuranceProvider: values.insuranceProvider,
    insuranceTier: values.insuranceTier,
    packageType: values.packageType,
    moveInDate: values.moveInDate,
    setTotal,
  });
  const getRentalInfo = ({
    moveInDate,
    moveOutDate,
  }: {
    moveInDate: string;
    moveOutDate: string;
  }) => {
    const reservdDay = new Date(moveInDate);
    const lastDayOnMonth = new Date(moveOutDate);
    const reservdMonth = months[reservdDay.getMonth()];

    return `Rental (${reservdMonth} ${reservdDay.getDate()} - ${reservdMonth} ${lastDayOnMonth.getDate()})`;
  };
  const rental = getRentalInfo({
    moveInDate: totalData?.unit.moveInDate ?? '',
    moveOutDate: totalData?.unit.moveOutDate ?? '',
  });

  const onAddPaymentCard = async () => {
    const reqData = {
      email: watch('email'),
      websiteId: 0,
    };
    const data = await createCardSetup(reqData);
    if (data) {
      setValue('stripeCustomerId', data.customerId);
      setValue('stripeClientSecret', data.clientSecret);
      setAddNew(true);
    }
  };

  const savePaymentCard = async () => {
    const clientSecret = watch('stripeClientSecret');
    const email = watch('email');

    if (!stripe || !cardNumberElement) return;

    const result = await stripe.confirmCardSetup(clientSecret, {
      payment_method: {
        card: cardNumberElement,
        billing_details: { email },
      },
    });

    if (result.error) {
      toast.error(result.error.message);
    } else {
      const response = await confirmCardMethod({
        tenantId: watch('tenantId'),
        stripeCustomerId: watch('stripeCustomerId'),
        stripePaymentMethodId: result.setupIntent.payment_method,
      });

      if (!response) return toast.error('Something went wrong in saving card');

      refetchCards();
      setAddNew(false);
    }
  };

  const stripeStyleOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#0f172a',
        '::placeholder': {
          color: '#94a3b8',
        },
      },
    },
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
          <span className="text-base font-semibold text-gray-600">
            Order Summary
          </span>
          <hr />
          {!isFetching ? (
            <>
              <OrderSummery
                item={{
                  name: rental,
                  total: totalData?.unit.total ?? 0,
                }}
                type="title"
              />
              {totalData?.merchandise.length ? (
                <OrderSummerySection
                  title="Merchandise"
                  list={totalData?.merchandise}
                />
              ) : null}
              {totalData?.fees.length ? (
                <OrderSummerySection title="Fees" list={totalData?.fees} />
              ) : null}
              {totalData?.insurance.length ? (
                <OrderSummerySection
                  title="Tenant Protection"
                  list={totalData?.insurance}
                />
              ) : null}
              <hr />
              <div className="flex flex-col gap-2">
                <OrderSummery
                  item={{
                    name: 'Total before taxes',
                    total: totalData?.totalBeforeTaxes ?? 0,
                  }}
                  type="general"
                />
                <OrderSummery
                  item={{
                    name: 'Taxes',
                    total: totalData?.taxes ?? 0,
                  }}
                  type="child"
                />
              </div>
              <hr />
              <div>
                <OrderSummery
                  item={{ name: 'Total', total: totalData?.total ?? 0 }}
                  type="general"
                />
              </div>
            </>
          ) : (
            <div className="my-10 flex w-full items-center justify-center">
              <Spinner />
            </div>
          )}
        </div>
        <TextField
          {...register('payment.amount')}
          placeholder="Amount"
          id="amount"
          label="Will be Paid"
          className="w-full"
          labelClassName="mb-1"
          isRequired
          error={errors?.amount?.message as string}
          suffixIcon={<SuffixFt text={currencyValue} />}
          withController
          onChange={(e, field) => {
            const value = formatNotWholeNumbers(e.target.value);
            return !value ? (value === '' ? value : field?.value) : value;
          }}
        />
        <div className="flex w-full flex-col gap-4">
          <div>
            <span className="font-semibold text-gray-600">Payment Method</span>
            <span className="text-red-600">*</span>
          </div>
          <div className="flex w-full justify-between rounded-xl border border-gray-200 bg-gray-100 p-2">
            {tabs.map((tab) => (
              <Button
                variant="ghost"
                key={tab}
                type="button"
                {...register('payment.method')}
                onClick={() => {
                  resetField('payment', {
                    keepError: false,
                    defaultValue: { total: totalData?.total ?? 0 },
                  });
                  return setValue('payment.method', tab);
                }}
                className={`flex w-1/4 items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 transition ${
                  payment.method === tab
                    ? 'bg-white font-semibold text-blue-sky-dark'
                    : 'text-gray-500'
                }`}
              >
                {tab}
                {tab === 'Card' && cardsData?.length ? (
                  <span className="text-base font-normal text-gray-400">
                    &nbsp; ({cardsData.length})
                  </span>
                ) : (
                  ''
                )}
              </Button>
            ))}
          </div>
          {payment.method === 'Card' && (
            <>
              <div className="flex items-center gap-2 space-x-3 overflow-x-scroll pb-1">
                <Button
                  variant="light"
                  type="button"
                  className="flex min-h-[51px] min-w-[197px] items-center justify-center rounded-lg bg-primary-100"
                  onClick={onAddPaymentCard}
                >
                  <AddIcon className="text-blue-500" />
                  <Text
                    style={TextStyle.BodyBaseLargeMedium}
                    value="Add New Card"
                    className="text-primary-600"
                  />
                </Button>
                <div className="flex w-[441px] gap-2">
                  {cardsData && cardsData.length
                    ? cardsData.map((card) => {
                        return (
                          <Button
                            variant="ghost"
                            key={card.id}
                            type="button"
                            onClick={() => setValue('payment.card', card.id)}
                            className={`flex h-[51px] min-w-max items-center gap-2 rounded-lg bg-white px-4 py-2 transition hover:shadow-md ${
                              values.payment &&
                              values.payment.card &&
                              payment.card === card.id
                                ? 'border-[1px] border-blue-sky-dark'
                                : 'bg-white'
                            }`}
                          >
                            {card.brand === 'visa' ? (
                              <VisaIcon />
                            ) : (
                              <MasterCardIcon />
                            )}
                            <span className="whitespace-nowrap font-medium text-gray-700">
                              **** {card.last4}
                            </span>
                          </Button>
                        );
                      })
                    : null}
                </div>
              </div>
              {addNew && (
                <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
                  <label className="flex flex-col gap-2">
                    <Text
                      style={TextStyle.BodySmMedium}
                      value="Card Number"
                      className="text-gray-600"
                    />
                    <CardNumberElement
                      onLoadError={() => {
                        toast.error('Error loading card number input');
                      }}
                      className="h-12 w-full rounded-lg border border-gray-200 px-3 py-[14.2px]"
                      options={{
                        ...stripeStyleOptions,
                        placeholder: 'Card Number',
                        disableLink: true,
                      }}
                    />
                  </label>
                  <div className="flex w-full gap-4">
                    <label className="flex w-1/2 flex-col gap-2">
                      <Text
                        style={TextStyle.BodySmMedium}
                        value="Expiry"
                        className="text-gray-600"
                      />
                      <CardExpiryElement
                        className="h-12 w-full rounded-lg border border-gray-200 px-3 py-[14.2px]"
                        options={{
                          ...stripeStyleOptions,
                          placeholder: 'Expiry',
                        }}
                      />
                    </label>
                    <label className="flex w-1/2 flex-col gap-2">
                      <Text
                        style={TextStyle.BodySmMedium}
                        value="CVV"
                        className="text-gray-600"
                      />
                      <CardCvcElement
                        className="h-12 w-full rounded-lg border border-gray-200 px-3 py-[14.2px]"
                        options={{ ...stripeStyleOptions, placeholder: 'CVV' }}
                      />
                    </label>
                  </div>
                  <div className="flex w-full items-center justify-end">
                    <Button
                      type="button"
                      className="mt-3"
                      onClick={savePaymentCard}
                      variant={
                        isPendingCardSetup
                          ? 'loading'
                          : !stripe || !cardNumberElement
                            ? 'disabled'
                            : 'primary'
                      }
                    >
                      Save
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
          {payment.method === 'Cash' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.change')}
                inputClassName="h-12"
                id="change"
                label="Cash Given"
                placeholder="Cash Given"
                error={(errors?.payment as PaymentError)?.change?.message}
              />
              <div className="flex w-full justify-between text-gray-600">
                <span>Change:</span>
                <span>
                  ${totalData ? (totalData.total / 100).toFixed(2) : 0}
                </span>
              </div>
            </div>
          )}
          {payment.method === 'Check' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.checkNumber')}
                inputClassName="h-12"
                id="checkNumber"
                label="Check Number"
                placeholder="Check Number"
                error={(errors?.payment as PaymentError)?.checkNumber?.message}
              />
            </div>
          )}
          {payment.method === 'ACH' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.accountNumber')}
                inputClassName="h-12"
                id="accountNumber"
                label="Account Number"
                placeholder="Account Number"
                error={
                  (errors?.payment as PaymentError)?.accountNumber?.message
                }
              />
              <TextField
                {...register('payment.routineNumber')}
                inputClassName="h-12"
                id="routineNumber"
                label="Routing Number"
                placeholder="Routing Number"
                error={
                  (errors?.payment as PaymentError)?.routineNumber?.message
                }
              />
              <TextField
                {...register('payment.name')}
                inputClassName="h-12"
                id="name"
                label="Name"
                placeholder="Name"
                error={(errors?.payment as PaymentError)?.name?.message}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
