'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from '@/app/elements/input/input';
import LockIcon from '@/assets/icons/lock.svg';
import EmailIcon from '@/assets/icons/mail.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';
import EyeOnIcon from '@/assets/icons/eye-on.svg';
import CustomLink from '@/app/elements/link';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import LineText from '@/app/elements/typography/line-text';
import GoogleIcon from '@/assets/icons/google.svg';
import FacebookIcon from '@/assets/icons/facebook-.svg';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLogin } from '@/api/auth';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useWebSocketStore } from '@/store/zustand/websocket';

interface FormInputs {
  email: string;
  password: string;
}

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Incorrect password. Please try again.')
    .max(100, 'Incorrect password. Please try again.')
    .matches(/[A-Z]/, 'Incorrect password. Please try again.')
    .matches(/[a-z]/, 'Incorrect password. Please try again.')
    .matches(/[0-9]/, 'Incorrect password. Please try again.')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Incorrect password. Please try again.')
    .required('Password is required'),
});

const LoginForm = () => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>({
    resolver: yupResolver(validationSchema),
    mode: 'onSubmit',
  });
  const { connect } = useWebSocketStore();
  const { mutateAsync: loginAsync, isPending } = useLogin();
  const router = useRouter();

  const onSubmit = async (data: FormInputs) => {
    try {
      const loginResponse = await loginAsync(data);
      Object.keys(Cookies.get()).forEach((cookieName) => {
        Cookies.remove(cookieName, { path: '/' });
      });
      localStorage.clear();

      if (loginResponse?.accessToken && loginResponse?.refreshToken) {
        if (!Cookies.get('accessToken')) {
          Cookies.set('accessToken', loginResponse.accessToken);
        }
        if (!Cookies.get('refreshToken')) {
          Cookies.set('refreshToken', loginResponse.refreshToken);
        }
        if (loginResponse?.companyId) {
          Cookies.set('companyId', loginResponse.companyId);
        }
        if (loginResponse?.companyName) {
          Cookies.set('companyName', loginResponse.companyName);
        }
        if ('isAdmin' in loginResponse) {
          Cookies.set('isAdmin', loginResponse.isAdmin);
        }
        if (loginResponse?.currency) {
          Cookies.set('currency', loginResponse.currency);
        }

        connect(loginResponse.accessToken);
        const logo = (await loginResponse.companyLogo) ?? '';

        localStorage.setItem('logo', logo);
        router.push('/dashboard/tenants/');
      }
    } catch (err) {
      const error = err as Error;
      toast.error(error.message || 'Login failed');
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!isPasswordVisible);
  };

  return (
    <form
      className="flex w-[400px] flex-col gap-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <TextField
        {...register('email')}
        placeholder="Email"
        id="email"
        prefixIcon={<EmailIcon />}
        error={errors.email?.message}
      />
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
      <div className="flex justify-end">
        <CustomLink
          href="/password/forgot"
          label="Forgot Password?"
          className="text-end"
        />
      </div>
      <Button
        type="submit"
        variant={isPending ? 'loading' : 'primary'}
        className="mt-4 py-4"
        disabled={isPending}
      >
        <Text
          style={TextStyle.SubHeader}
          value="Sign In"
          className="text-white"
        />
      </Button>
      <div className="po pointer-events-none mt-8 opacity-30">
        <LineText label="Or sign in with" className="whitespace-nowrap" />
        <div className="mt-4 flex justify-between gap-4">
          <Button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-3 py-4"
            variant="secondary"
          >
            <GoogleIcon />
            <Text
              style={TextStyle.BodyBaseLargeSemibold}
              value="Google"
              className="text-900"
            />
          </Button>
          <Button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-3 py-4"
            variant="secondary"
          >
            <FacebookIcon />
            <Text
              style={TextStyle.BodyBaseLargeSemibold}
              value="Facebook"
              className="text-900"
            />
          </Button>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;
