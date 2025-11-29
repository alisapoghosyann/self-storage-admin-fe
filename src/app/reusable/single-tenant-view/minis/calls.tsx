import { Text, TextStyle } from '@/app/elements/typography/text';
import CallIcon from '@/assets/icons/phone-active.svg';

const Calls = ({ label }: { label: string }) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[37px] gap-2.5 border-b">
        <CallIcon />
        <Text style={TextStyle.Header5} value={label} />
      </div>
      <div></div>
    </div>
  );
};

export default Calls;
