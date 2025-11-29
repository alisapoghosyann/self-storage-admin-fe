'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import TextField from '@/app/elements/input/input';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import EmailIcon from '@/assets/icons/mail.svg';
import CustomLink from '@/app/elements/link';
import { useForgotPassword } from '@/api/password';
import { toast } from 'react-toastify';
import ForgotPasswordHeader from '@/app/elements/forgot-header';

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
});

const ForgotPassForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const { mutateAsync, isPending, isSuccess } = useForgotPassword();

  const onSubmit = async (data: { email: string }) => {
    try {
      await mutateAsync(data);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';

      toast.error(errorMessage as string);
    }
  };

  return (
    <>
      <ForgotPasswordHeader
        alert={
          isSuccess
            ? 'Thanks! An email has been sent to verify that you own the account.'
            : 'Enter your email address so that we can send you a password reset link.'
        }
        title={isSuccess ? 'Check your email!' : 'Forgot your password?'}
      />
      <form
        className="flex w-[400px] flex-col gap-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        {!isSuccess ? (
          <>
            <TextField
              labelClassName="text-gray-500"
              label="Email Address"
              {...register('email')}
              placeholder="Email"
              id="email"
              prefixIcon={<EmailIcon />}
              error={errors.email?.message}
            />
            <Button
              type="submit"
              variant={isPending ? 'loading' : 'primary'}
              className="mt-4 py-4"
              disabled={isPending}
            >
              <Text
                style={TextStyle.SubHeader}
                value="Send Email"
                className="text-white"
              />
            </Button>
          </>
        ) : (
          <Text
            style={TextStyle.SubHeader}
            value="Open email inbox"
            className="flex items-center justify-center text-primary-600"
          />
        )}
        <div className="flex items-center justify-center">
          <CustomLink
            href="/login"
            label="Back to Sign In"
            isArrow={true}
            className="flex items-center gap-1"
            textClassname="!text-gray-500 text-medium font-medium"
          />
        </div>
      </form>
    </>
  );
};

export default ForgotPassForm;
