import passwordAvatar from '@/assets/images/forgot-password.png';
import Image from 'next/image';
import { Text, TextStyle } from '../typography/text';

interface IForgotPasswordHeader {
  title: string;
  alert: string;
}
const ForgotPasswordHeader = ({ title, alert }: IForgotPasswordHeader) => {
  return (
    <div className="flex max-w-[404px] flex-col items-center gap-8">
      <Image src={passwordAvatar} alt="avatar" />
      <div>
        <Text
          style={TextStyle.Header3}
          value={title}
          className="text-center text-gray-900"
        />
        <Text
          style={TextStyle.BodySmRegular}
          value={alert}
          className="mt-3 text-center text-gray-500"
        />
      </div>
    </div>
  );
};

export default ForgotPasswordHeader;
