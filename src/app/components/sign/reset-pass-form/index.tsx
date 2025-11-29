'use client';
import TextField from '@/app/elements/input/input';
import { useForm } from 'react-hook-form';
import LockIcon from '@/assets/icons/lock.svg';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ForgotPasswordHeader from '@/app/elements/forgot-header';
import EyeIcon from '@/assets/icons/eye-off.svg';
import EyeOnIcon from '@/assets/icons/eye-on.svg';
import { useState } from 'react';
import { useResetPassword } from '@/api/password/reset-password';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';
import { passwordErrorText } from '../create';

const validationSchema = yup.object().shape({
  password: yup
    .string()
    .min(8, passwordErrorText)
    .max(100, passwordErrorText)
    .matches(/[A-Z]/, passwordErrorText)
    .matches(/[a-z]/, passwordErrorText)
    .matches(/[0-9]/, passwordErrorText)
    .matches(/[!@#$%^&*(),.?":{}|<>]/, passwordErrorText)
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], "Passwords doesn't match.")
    .required('Confirm Password is required'),
});

const ResetPassForm = () => {
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const { mutateAsync, isPending, isSuccess } = useResetPassword();

  const router = useRouter();
  const searchParams = useSearchParams();
  const param = searchParams.toString();

  if (!param.includes('resetHash')) {
    router.push('/login');
    return null;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data: { password: string }) => {
    try {
      await mutateAsync({ password: data.password, resetHash: param });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';

      toast.error(errorMessage as string);
    }
  };
  const toggleNewPasswordVisibility = () => {
    setIsNewPasswordVisible(!isNewPasswordVisible);
  };

  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
  };

  return (
    <>
      <ForgotPasswordHeader
        alert={
          isSuccess
            ? 'You have successfully completed your password reset.'
            : 'You are now ready to set your new password'
        }
        title={isSuccess ? 'Password changed!' : 'Reset Password'}
      />
      {isSuccess ? (
        <Button
          type="button"
          onClick={() => router.push('/login')}
          className="mt-4 py-4"
        >
          <Text
            style={TextStyle.SubHeader}
            value="Sign In Now"
            className="text-white"
          />
        </Button>
      ) : (
        <form
          className="flex w-[400px] flex-col gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextField
            labelClassName="text-gray-500"
            label="New Password"
            {...register('password')}
            placeholder="New Password"
            id="newPassword"
            prefixIcon={<LockIcon />}
            error={errors.password?.message}
            type={isNewPasswordVisible ? 'text' : 'password'}
            suffixIcon={
              <Button
                type="button"
                variant="ghost"
                onClick={toggleNewPasswordVisibility}
              >
                {!isNewPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
              </Button>
            }
          />

          <TextField
            labelClassName="text-gray-500"
            label="Confirm Password"
            {...register('confirmPassword')}
            placeholder="Confirm Password"
            id="confirmPassword"
            prefixIcon={<LockIcon />}
            error={errors.confirmPassword?.message}
            type={isConfirmPasswordVisible ? 'text' : 'password'}
            suffixIcon={
              <Button
                type="button"
                variant="ghost"
                onClick={toggleConfirmPasswordVisibility}
              >
                {!isConfirmPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
              </Button>
            }
          />

          <Button
            variant={isPending ? 'loading' : 'primary'}
            type="submit"
            className="mt-4 py-4"
          >
            <Text
              style={TextStyle.SubHeader}
              value="Confirm"
              className="text-white"
            />
          </Button>
        </form>
      )}
    </>
  );
};

export default ResetPassForm;
