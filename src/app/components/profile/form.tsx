'use client';
import TextField from '@/app/elements/input/input';
import FlagIcon from '@/assets/icons/flag.svg';
import Button from '@/app/elements/button/button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validation';
const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = () => {};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-[671px] flex-col items-start gap-5"
    >
      <TextField
        {...register('firstName')}
        placeholder="Abel"
        id="firstName"
        label="First Name"
        isRequired
        className="w-full"
        error={errors.firstName?.message}
      />
      <TextField
        {...register('lastName')}
        placeholder="Adele"
        id="lastName"
        label="Last Name"
        className="w-full"
        error={errors.lastName?.message}
      />
      <TextField
        {...register('phoneNumber')}
        placeholder="+1 (818) 325 - 4780"
        id="phoneNumber"
        label="Phone Number"
        isRequired
        prefixIcon={<FlagIcon />}
        className="w-full"
        error={errors.phoneNumber?.message}
      />
      <div className="flex items-center gap-4 self-end">
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Update</Button>
      </div>
    </form>
  );
};

export default Form;
