'use client';
import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import ForgotPasswordHeader from '@/app/elements/forgot-header';
import Spinner from '@/app/reusable/spinner';
import { useResendToken } from '@/api/auth/resend';
import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomLink from '@/app/elements/link';
import Button from '@/app/elements/button/button';
import { useForgotPassword } from '@/api/password';

const ExpiredLinkComponent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email') as string;
  const type = searchParams.get('type') as string;
  const resendMutation =
    type === 'account-creation' ? useResendToken() : useForgotPassword();

  const { mutateAsync } = resendMutation;

  const resend = async () => {
    try {
      await mutateAsync({ email });

      if (type === 'account-creation') {
        toast.success('The Invitation request sent successfully!');
        router.push('/login');
      } else {
        toast.success('Check your email for a reset link!');
      }
    } catch (err) {
      const error = err as Error;
      toast.error(
        error.message ||
          (type === 'account-creation'
            ? 'Account creation failed'
            : 'Failed to resend the email.'),
      );
    }
  };
  return (
    <div className="flex flex-col gap-8">
      <ForgotPasswordHeader
        alert="The link sent to your email has unfortunately expired."
        title="Expired Link"
      />
      <Button onClick={resend} variant="ghost">
        <Text
          style={TextStyle.BodyBaseBold}
          value="Request a New Invitation"
          className="flex cursor-pointer items-center justify-center text-primary-600"
        />
      </Button>
      <div className="flex items-center justify-center">
        <CustomLink
          href="/login"
          label="Back to Login"
          isArrow={true}
          className="flex items-center gap-1"
          textClassname="!text-gray-500 text-medium font-medium"
        />
      </div>
    </div>
  );
};

const ExpiredLinkSender = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <ExpiredLinkComponent />
    </Suspense>
  );
};

export default ExpiredLinkSender;
