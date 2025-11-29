import EmailIcon from '@/assets/icons/mail-active.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';

const Emails = ({ label }: { label: string }) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[37px] gap-2.5 border-b">
        <EmailIcon />
        <Text style={TextStyle.Header5} value={label} />
      </div>
      <div></div>
    </div>
  );
};

export default Emails;
