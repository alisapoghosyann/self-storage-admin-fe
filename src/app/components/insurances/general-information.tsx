import TextField from '@/app/elements/input/input';
import SelectFacility from '@/app/reusable/facility-select';
import { useFormContext } from 'react-hook-form';

const GeneralInformation = ({ isEdit }: { isEdit?: boolean }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="flex flex-col gap-4">
      <SelectFacility page="Insurance" isEdit={isEdit} />
      <TextField
        id="name"
        {...register('name')}
        placeholder="Insurance Company Name"
        isRequired
        maxLength={50}
        label="Insurance Company Name"
        error={errors?.name?.message as string}
      />
    </div>
  );
};

export default GeneralInformation;
