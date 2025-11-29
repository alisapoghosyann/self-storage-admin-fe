'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from '@/app/elements/input/input';
import LockIcon from '@/assets/icons/lock.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';
import EyeOnIcon from '@/assets/icons/eye-on.svg';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';
import { useRegisterUser } from '@/api/users/register';
import { useLogout } from '@/api/auth/logout';

interface FormInputs {
  password: string;
  confirmPassword: string;
}

export const passwordErrorText =
  'Password must be at least 8 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%^&*(),.?":{}|<>).';

const validationSchema: yup.ObjectSchema<{
  password: string;
  confirmPassword: string;
}> = yup.object().shape({
  password: yup
    .string()
    .min(8, passwordErrorText)
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/,
      passwordErrorText,
    )
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

const CreateAccountForm = () => {
  const { mutateAsync: logout } = useLogout();
  const router = useRouter();
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const params = useSearchParams();
  const hash = params.get('hash') as string;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>({
    resolver: yupResolver(validationSchema),
  });
  const { mutateAsync, isPending } = useRegisterUser();

  const onSubmit = async (data: FormInputs) => {
    try {
      await mutateAsync({ password: data.password, resetHash: hash });
      await logout(undefined);
      toast.success('Account created successfully!');
      router.replace('/login');
    } catch (err) {
      const error = err as Error;
      toast.error(error.message || 'Account creation failed');
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!isPasswordVisible);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordVisible(!isConfirmPasswordVisible);
  };

  return (
    <form
      className="flex w-[400px] flex-col gap-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="relative">
        <TextField
          {...register('password')}
          placeholder="Password"
          id="password"
          prefixIcon={<LockIcon />}
          type={isPasswordVisible ? 'text' : 'password'}
          suffixIcon={
            <Button
              type="button"
              variant="ghost"
              onClick={togglePasswordVisibility}
              className="p-0"
            >
              {!isPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
            </Button>
          }
          error={errors.password?.message}
        />
      </div>
      <div className="relative">
        <TextField
          {...register('confirmPassword')}
          placeholder="Confirm Password"
          id="confirmPassword"
          prefixIcon={<LockIcon />}
          type={isConfirmPasswordVisible ? 'text' : 'password'}
          suffixIcon={
            <Button
              type="button"
              variant="ghost"
              onClick={toggleConfirmPasswordVisibility}
              className="p-0"
            >
              {!isConfirmPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
            </Button>
          }
          error={errors.confirmPassword?.message}
        />
      </div>
      <Button
        type="submit"
        variant={isPending ? 'loading' : 'primary'}
        className="mt-4 flex items-center justify-center py-4"
      >
        <Text
          style={TextStyle.SubHeader}
          value="Create"
          className="text-white"
        />
      </Button>
    </form>
  );
};

export default CreateAccountForm;
