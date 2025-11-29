'use client';
import { useGetInsuranceSettings } from '@/api/insurance/settings-get';
import { useUpdateInsuranceSettings } from '@/api/insurance/settings-update';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { IInsuranceSettings } from '@/types/data-types/insurance';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import InsuranceOptions from './insurance-options';
import RadioInput from './insurance-radio';
import CustomNote from './insurance-note';
import Modal from '@/app/reusable/modal';
import Spinner from '@/app/reusable/spinner';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useSearchParams } from 'next/navigation';

const SelectWrapper = dynamic(() => import('@/app/elements/select/select'), {
  ssr: false,
});

const InsurancePolicyPage = () => {
  const { data: facilities } = useGetFacilities() || [];
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') ?? '';
  const facility = facilities?.find((item) => tab === item.name);
  const facilityId = String(facility?.id);

  const {
    data: insuranceSettings,
    isFetching,
    refetch,
  } = useGetInsuranceSettings({ facilityId });

  const { mutateAsync: updateSettings, isPending: isUpdating } =
    useUpdateInsuranceSettings();

  const { setValue, watch, handleSubmit } = useForm({
    mode: 'onBlur',
    defaultValues: {
      declineInsurance: false,
      externalInsurance: false,
    },
    values: {
      declineInsurance: insuranceSettings?.facility.declineInsurance as boolean,
      externalInsurance: insuranceSettings?.facility
        .externalInsurance as boolean,
    },
  });

  const [openModal, setOpenModal] = useState(false);

  const declineInsurance = watch('declineInsurance');
  const externalInsurance = watch('externalInsurance');

  const onSubmit = async ({
    declineInsurance,
    externalInsurance,
  }: {
    declineInsurance: boolean;
    externalInsurance: boolean;
  }) => {
    const data = {
      declineInsurance,
      externalInsurance,
    };

    await updateSettings({ data, facilityId });
    refetch();
  };

  const isActive =
    insuranceSettings?.facility.declineInsurance == declineInsurance &&
    insuranceSettings?.facility.externalInsurance == externalInsurance;

  const onChange = (
    key: keyof IInsuranceSettings['facility'],
    value: boolean,
  ) => {
    if (!insuranceSettings?.defaultInsuranceData && !value) {
      if (
        (key == 'declineInsurance' && !externalInsurance) ||
        (key == 'externalInsurance' && !declineInsurance)
      )
        return setOpenModal(true);
    }
    setValue(key, !value);
  };

  useEffect(() => {
    refetch();
  }, [tab]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex w-full justify-between gap-[30px]">
        <div className="flex w-full flex-col justify-between">
          <div className="flex w-full flex-col gap-2">
            <div className="flex flex-col justify-between">
              <Text
                style={TextStyle.Header5}
                value="Insurance Options for Tenants"
                className="text-gray-900"
              />
              <Text
                style={TextStyle.BodySmMedium}
                value="Review and select your preferred insurance options."
                className="text-gray-700"
              />
            </div>
            {isFetching && !insuranceSettings ? (
              <Spinner />
            ) : (
              <>
                <InsuranceOptions
                  value={watch('declineInsurance')}
                  title="Allow tenants to opt out of tenant protection insurance."
                  text="By selecting this option, tenants can decline tenant protection insurance. They are responsible for any damages or liabilities that would have been covered by the insurance."
                  onChange={(value) => onChange('declineInsurance', value)}
                />
                <InsuranceOptions
                  value={watch('externalInsurance')}
                  title="Allow tenants to use external insurance."
                  text="By selecting this option, you permit tenants to use their own external insurance for coverage instead of relying on the tenant protection insurance provided by your company."
                  onChange={(value) => onChange('externalInsurance', value)}
                />
                <CustomNote />
              </>
            )}
          </div>
          <div className="flex w-full justify-end">
            <Button
              disabled={isActive}
              type="submit"
              className="w-[92px] py-[13px]"
              variant={isUpdating || isFetching ? 'loading' : 'primary'}
            >
              Save
            </Button>
          </div>
        </div>
        <div className="min-w-[406px] rounded-2xl bg-white p-5 shadow-lg">
          <Text
            style={TextStyle.BodySmSemiBold}
            value="An example of what users will see"
            className="mb-4 border-b-[1px] pb-[17px] text-gray-900"
          />
          <SelectWrapper
            placeholder="Select Insurance Company"
            controlClassname="py-0 !min-h-[56.18px] bg-white"
            label="Insurance Company"
            isRequired={!declineInsurance || !externalInsurance}
          />
          <div className="flex h-[calc(100vh-450px)] flex-col">
            <span className="mb-4 mt-5 text-sm/[22.4px] font-medium text-gray-600">
              <span>Insurance </span>
              <span className="text-red-600">*</span>
            </span>
            <RadioInput id="1" coveragePrice="1,000" premiumPrice="2,000" />
            <RadioInput id="2" coveragePrice="5,000" premiumPrice="8,000" />
            <RadioInput id="3" coveragePrice="7,000" premiumPrice="10,000" />
            {declineInsurance ? (
              <RadioInput
                id="declineInsurance"
                text="Decline Tenant Protection Insurance"
              />
            ) : null}
            {externalInsurance ? (
              <RadioInput
                id="externalInsurance"
                text="Tenant has External Insurance"
              />
            ) : null}
          </div>
        </div>
      </div>
      <Modal
        isOpen={openModal}
        close={() => setOpenModal(false)}
        title="You can’t save those changes"
        boxClassName="w-[525px] p-6"
        hasCloseButton
      >
        <Text
          className="mt-4"
          value="Please select an insurance option. Tenants must either opt out of tenant
        protection insurance or have an insurance coverage in place."
          style={TextStyle.BodyBaseLarge}
        />
      </Modal>
    </form>
  );
};

export default InsurancePolicyPage;
