import SelectAddress from '@/app/reusable/address-dropdown';
import { IAddress } from '@/types/data-types/address';
import { useFormContext } from 'react-hook-form';

const FacilityAddressDropdown = () => {
  const {
    formState: { errors },
    trigger,
    setValue,
  } = useFormContext();

  const addressErrors = errors.facilityAddress;

  const handleChangeAddress = (value: IAddress | IAddress[] | null) => {
    setValue('facilityAddress', value);
  };

  return (
    <SelectAddress
      name="facilityAddress"
      onTrigger={() => trigger('facilityAddress')}
      onChange={handleChangeAddress}
      label="Facility Address"
      error={addressErrors?.message as string}
    />
  );
};

export default FacilityAddressDropdown;
