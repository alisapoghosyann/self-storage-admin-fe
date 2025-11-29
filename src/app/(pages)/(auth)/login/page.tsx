import LoginForm from '@/app/components/sign/sign-in-form';
import { Text, TextStyle } from '@/app/elements/typography/text';

const LoginPage = () => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-auto">
      <div className="flex flex-col gap-8 pt-20">
        <div className="flex flex-col gap-3">
          <Text
            style={TextStyle.Header3}
            className="text-gray-900"
            value="Sign In to your Account"
          />
          <Text
            style={TextStyle.BodySmRegular}
            className="text-gray-500"
            value="Welcome back! Please, enter your details."
          />
        </div>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
