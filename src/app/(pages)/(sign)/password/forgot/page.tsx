import ForgotPassForm from '@/app/components/sign/forgot-pass-form';

const ForgotPassword = async () => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-auto">
      <div className="flex flex-col gap-8 pt-20">
        <div className="flex flex-col gap-8 rounded-[16px] bg-white p-10 shadow-bold">
          <ForgotPassForm />
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
