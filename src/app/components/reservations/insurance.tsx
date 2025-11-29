import { useInsurancesLazy } from '@/api/insurance/lazy';
import { useGetInsuranceSettings } from '@/api/insurance/settings-get';
import RadioButton from '@/app/elements/radio';
import SelectWrapper from '@/app/elements/select/select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import getCurrency from '@/helpers/getCurrency';
import { Controller, useFormContext } from 'react-hook-form';

const Insurance = ({ selectInsurance }: { selectInsurance: () => void }) => {
  const {
    register,
    watch,
    control,
    formState: { errors },
    setValue,
  } = useFormContext();

  const facility = watch('facilityIds');
  const selectedInsurance = watch('insuranceCompany');
  const insuranceProvider = watch('insuranceProvider');
  const isSelectedCompanyProvider = insuranceProvider == 'company';
  const currencyValue = getCurrency();

  const { data: insuranceSettings } = useGetInsuranceSettings({
    facilityId: facility.value,
  });
  const { data, isLoading, fetchNextPage, isFetchingNextPage } =
    useInsurancesLazy({
      pageSize: 10,
      facility: facility.value,
      isOnlyNames: false,
    });
  const insuranceCompaniesOptions = data?.pages.flatMap((page) => page.data);
  const insuranceCompanies = insuranceCompaniesOptions?.map((company) => ({
    value: company?.id,
    label: company?.name,
  }));

  const selectedInsuranceTiers = selectedInsurance
    ? [
        ...(insuranceCompaniesOptions
          ?.find((item) => item.id === selectedInsurance.value)
          ?.insuranceCompanyTiers.map((tier) => {
            return {
              ...tier,
              label: `${currencyValue}${tier.coverageAmount} Coverage / ${currencyValue}${tier.premiumAmount} Premium`,
            };
          }) || []),
      ]
    : [];

  const onChangeProvider = () => {
    setValue('insuranceCompany', null);
    setValue('insuranceTier', null);
    selectInsurance();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap">
        <div className="flex w-full flex-col gap-4">
          <span className="text-sm/[22.4px] font-medium text-gray-600">
            Insurance Provider <span className="text-red-600">*</span>
          </span>
          <div className="flex items-center space-x-3 border-b-gray-200">
            <Controller
              {...register('insuranceProvider')}
              control={control}
              render={({ field }) => (
                <RadioButton
                  id="company"
                  active={field.value === 'company'}
                  onClick={() => field.onChange('company')}
                />
              )}
            />
            <label htmlFor="company" className="cursor-pointer text-gray-600">
              Company’s Insurance
            </label>
          </div>
          {isSelectedCompanyProvider && (
            <div>
              <Controller
                {...register('insuranceCompany')}
                control={control}
                render={({ field }) => (
                  <SelectWrapper
                    {...field}
                    isClearable={false}
                    closeMenuOnSelect={true}
                    options={insuranceCompanies}
                    isLoading={isLoading || isFetchingNextPage}
                    placeholder="Select Insurance Company"
                    controlClassname="py-0 !min-h-[56.18px] bg-white"
                    label="Insurance"
                    isRequired
                    hasMore={true}
                    onChange={(e) => field.onChange(e)}
                    loadMore={fetchNextPage}
                    error={errors.insuranceCompanies?.message as string}
                  />
                )}
              />
              {selectedInsurance && (
                <div className="mt-4">
                  <span className="text-sm/[22.4px] font-medium text-gray-600">
                    Select the Tire
                    <span className="text-red-600"> *</span>
                  </span>
                  <div className="mb-3 mt-[10px] rounded-2xl border bg-white px-[14px]">
                    {selectedInsuranceTiers?.map((tier) => (
                      <div
                        key={tier.id}
                        className="flex items-center space-x-3 border-b-[1px] border-b-gray-200 py-4 last:border-none"
                      >
                        <Controller
                          {...register('insuranceTier')}
                          control={control}
                          render={({ field }) => (
                            <RadioButton
                              id={`tier.${tier.id}`}
                              active={field.value === tier.id}
                              onClick={() => {
                                field.onChange(tier.id);
                                selectInsurance();
                              }}
                            />
                          )}
                        />
                        <label
                          htmlFor={`tier.${tier.id}`}
                          className="flex cursor-pointer gap-1"
                        >
                          <Text
                            className="text-gray-600"
                            style={TextStyle.BodySmMedium}
                            value={`${currencyValue}${tier.coverageAmount} Coverage /`}
                          />
                          <Text
                            className="text-gray-400"
                            style={TextStyle.BodySmMedium}
                            value={`${currencyValue}${tier.premiumAmount} Premium`}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {insuranceSettings?.facility.declineInsurance && (
            <div className="flex items-center space-x-3 border-y border-b-gray-200 py-4">
              <Controller
                {...register('insuranceProvider')}
                control={control}
                render={({ field }) => (
                  <RadioButton
                    id="decline"
                    active={field.value === 'decline'}
                    onClick={() => {
                      field.onChange('decline');
                      onChangeProvider();
                    }}
                  />
                )}
              />
              <label htmlFor="decline" className="cursor-pointer text-gray-600">
                Decline Tenant Protection Insurance
              </label>
            </div>
          )}
          {insuranceSettings?.facility.externalInsurance && (
            <div className="flex items-center space-x-3 border-b-gray-200 pb-4">
              <Controller
                {...register('insuranceProvider')}
                control={control}
                render={({ field }) => (
                  <RadioButton
                    id="external"
                    active={field.value === 'external'}
                    onClick={() => {
                      field.onChange('external');
                      onChangeProvider();
                    }}
                  />
                )}
              />
              <label
                htmlFor="external"
                className="cursor-pointer text-gray-600"
              >
                Tenant has External Insurance
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Insurance;
