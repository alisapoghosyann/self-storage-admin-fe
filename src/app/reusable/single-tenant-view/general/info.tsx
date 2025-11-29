import { Text, TextStyle } from '@/app/elements/typography/text';
import VerifiedIcon from '@/assets/icons/verified.svg';
import PhoneIcon from '@/assets/icons/phone.svg';
import AddressIcon from '@/assets/icons/map-pin.svg';
import { twMerge } from 'tailwind-merge';
import Drawner from '../../drawner/drawner';
import { useModalState } from '@/hooks/useModalState';
import TenantDetail from './tenant-detail';
import Button from '@/app/elements/button/button';
import { useGetTenants } from '@/api/tenant/get';
import { useSearchParams } from 'next/navigation';
import Spinner from '../../spinner';
import { useState } from 'react';
import TenantVerefication from '@/app/components/reservations/tenant-verefication';
import PortalDrawer from './portal-drawner';
import { FormProvider, useForm } from 'react-hook-form';
import { handleSendVerefication } from '@/app/components/reservations/form-step-submits/next-tenant-verefication';
import { useCheckTenantVerefication } from '@/api/tenant/verefication';
import XMarkIcon from '@/assets/icons/close.svg';
import { toast } from 'react-toastify';
import TenantsForm from '@/app/components/tenants/form';
import { addParams } from '@/helpers/add-id-params';
import { IAddress } from '@/types/data-types/address';

const ContactField = ({
  Icon,
  field,
}: {
  Icon: React.ElementType;
  field?: string[] | undefined;
}) => {
  return (
    <div className="flex items-center">
      <Icon className="size-6 min-w-6" />
      <Text
        style={TextStyle.BodySmSemiBold}
        value={field?.length ? field?.join(', ') : '-'}
        className="ml-3 block w-full overflow-hidden text-ellipsis whitespace-nowrap text-gray-500"
      />
    </div>
  );
};

const TenantInfo = () => {
  const { modalState, toggleModal } = useModalState();
  const [isVerificationDrawerOpen, setIsVerificationDrawerOpen] =
    useState(false);
  const [isTenantDrawerOpen, setisTenantDrawerOpen] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '';
  const {
    data: tenantData,
    isPending: isTenantLoading,
    refetch,
  } = useGetTenants({
    id: id,
  });
  const methods = useForm({
    mode: 'onBlur',
    values: {
      ...tenantData,
      verificationDocument: tenantData?.verificationDocument,
      verificationType: tenantData?.verificationType || 'Manual',
      dateOfBirth: tenantData?.dateOfBirth || new Date(1990, 0, 1),
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
    watch,
    getValues,
  } = methods;
  const document = watch('verificationDocument');

  const { mutateAsync: checkVerefication, isPending: IsPendingVerefication } =
    useCheckTenantVerefication();
  if (isTenantLoading || !tenantData) return null;

  const {
    tenantId,
    firstName,
    lastName,
    email,
    yearsOld,
    yearRegistered,
    phoneNumbers,
    facilityAddress,
    verified: isVerified,
    facilityIds,
  } = tenantData;

  const values = getValues();

  const fullName = `${firstName} ${lastName}`;

  const onSubmit = async () => {
    await handleSendVerefication({
      values: { ...values, tenantId: String(tenantId) || id },
      facilityIds: facilityIds.value,
      isForNextStep: true,
      checkVerefication,
    });
    toast.success('Successfully sent');
    refetch();
    setIsVerificationDrawerOpen(false);
  };

  const handleOpenTenantsForm = () => {
    addParams(String(facilityIds.value), searchParams, 'facilityId', true);
    localStorage.setItem('tenantsForm', JSON.stringify(tenantData));
    setisTenantDrawerOpen(true);
  };
  return (
    <div className="divide- gray-200 divide-y rounded-2xl bg-white p-5">
      {isTenantLoading ? (
        <div className="flex min-h-[320px] items-center justify-center py-10">
          <Spinner />
        </div>
      ) : (
        <>
          <div
            className={twMerge(
              'flex items-center gap-2 pb-2.5',
              isVerified ? '' : 'group',
            )}
          >
            <Text
              style={TextStyle.Header4}
              className="text-gray-900"
              value={fullName}
            />
            <Text
              style={TextStyle.Header4}
              className="whitespace-nowrap text-gray-400"
              value={`${yearsOld ?? '-'} y/o`}
            />
            {isVerified ? (
              <VerifiedIcon />
            ) : (
              <Button
                onClick={() => setIsVerificationDrawerOpen(true)}
                type="button"
                variant="ghost"
                className="hidden p-0 group-hover:block"
              >
                <Text
                  value="Ask to Verify Identity"
                  style={TextStyle.BodySmMedium}
                  className="whitespace-nowrap text-primary-600"
                />
              </Button>
            )}
          </div>
          <div className="flex flex-col gap-3 py-3">
            <Text
              style={TextStyle.BodyBaseLargeMedium}
              value={email}
              className="text-gray-600"
            />
            <Text
              style={TextStyle.BodySmMedium}
              value={`Has been a customer since ${new Date(
                yearRegistered,
              ).getFullYear()}`}
              className="text-gray-400"
            />
            <ContactField
              Icon={AddressIcon}
              field={facilityAddress?.map(
                (elem) => (elem as IAddress)?.streetAddress,
              )}
            />
            <ContactField
              Icon={PhoneIcon}
              field={phoneNumbers?.map(
                (elem) =>
                  `+${elem.phoneCountryCode}-${elem?.phoneNumber}` || '',
              )}
            />
          </div>
          <div className="pt-3">
            <Text
              style={TextStyle.BodySmRegular}
              value="Notes: The customer is very sensitive about XXX informations"
              className="text-gray-500"
            />
            <button
              className="mt-2"
              onClick={() => toggleModal('details', true)}
            >
              <Text
                className="whitespace-nowrap text-primary-600"
                style={TextStyle.BodySmSemiBold}
                value="View Details"
              />
            </button>
          </div>
          {isVerificationDrawerOpen && (
            <PortalDrawer>
              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex h-full min-w-[477px] flex-col justify-between gap-2 p-6"
                >
                  <div className="flex flex-col gap-0">
                    <div className="border-b-200 flex items-center justify-between border-b pb-3 text-gray-900">
                      <Text
                        value="Tenant Verification"
                        style={TextStyle.BodySmSemiBold}
                      />
                      <Button
                        variant="ghost"
                        className="p-0"
                        onClick={() => setisTenantDrawerOpen(false)}
                      >
                        <XMarkIcon aria-hidden="true" className="size-6" />
                      </Button>
                    </div>
                    <TenantVerefication />
                  </div>

                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      className="flex w-[109px] items-center justify-center py-4"
                      variant={
                        IsPendingVerefication
                          ? 'loading'
                          : !isValid || !document || !document.length
                            ? 'disabled'
                            : 'primary'
                      }
                      disabled={
                        IsPendingVerefication ||
                        !isValid ||
                        !document ||
                        !document.length
                      }
                    >
                      Confirm
                    </Button>
                  </div>
                </form>
              </FormProvider>
            </PortalDrawer>
          )}
          <Drawner
            type="modal"
            value="Tenant Details"
            onClose={() => toggleModal('details', false)}
            isOpen={modalState.details}
            className="!mt-0 flex max-h-[95vh] min-w-[477px] flex-col justify-between"
          >
            <TenantDetail
              data={tenantData}
              handleOpenTenantsForm={handleOpenTenantsForm}
              onClose={() => toggleModal('details', false)}
            />
          </Drawner>
        </>
      )}
      {isTenantDrawerOpen && (
        <PortalDrawer>
          <div className="flex h-full min-w-[477px] flex-col justify-between gap-2 p-6">
            <TenantsForm onClose={() => setisTenantDrawerOpen(false)} isEdit />
          </div>
        </PortalDrawer>
      )}
    </div>
  );
};

export default TenantInfo;
