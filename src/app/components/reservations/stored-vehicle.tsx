import TextField from '@/app/elements/input/input';
import TextArea from '@/app/elements/textarea';
import { useFormContext } from 'react-hook-form';

const StoredVehicle = ({ index }: { index: number }) => {
  const {
    formState: { errors },
    register,
  } = useFormContext();

  const fieldPrefix = `vehicle[${index}]`;

  return (
    <div className="flex flex-col gap-4">
      <TextField
        maxLength={50}
        id="make"
        label="Make"
        isRequired
        error={
          Array.isArray(errors?.vehicle) && errors.vehicle[index]?.make?.message
            ? errors.vehicle[index].make.message
            : undefined
        }
        placeholder="Make"
        {...register(`${fieldPrefix}.make`)}
      />
      <TextField
        maxLength={50}
        id="Model"
        label="Model"
        isRequired
        error={
          Array.isArray(errors?.vehicle) &&
          errors.vehicle[index]?.model?.message
            ? errors.vehicle[index].model.message
            : undefined
        }
        placeholder="Model"
        {...register(`${fieldPrefix}.model`)}
      />
      <TextField
        id="vin"
        label="Vin"
        placeholder="Vin"
        maxLength={17}
        {...register(`${fieldPrefix}.vin`)}
      />
      <TextField
        maxLength={25}
        id="licensePlateNumber"
        label="License Plate Number"
        placeholder="License Plate Number"
        {...register(`${fieldPrefix}.licensePlateNumber`)}
      />
      <TextField
        maxLength={25}
        id="licensePlateState"
        label="License Plate State"
        placeholder="License Plate State"
        {...register(`${fieldPrefix}.licensePlateState`)}
      />
      <TextArea
        maxLength={255}
        id="Description"
        label="Description"
        placeholder="Description"
        {...register(`${fieldPrefix}.description`)}
      />
    </div>
  );
};

export default StoredVehicle;
