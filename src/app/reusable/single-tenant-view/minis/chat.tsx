import ChatIcon from '@/assets/icons/chat-active.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';

const Chat = ({ label }: { label: string }) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[37px] gap-2.5 border-b">
        <ChatIcon />
        <Text style={TextStyle.Header5} value={label} />
      </div>
      <div></div>
    </div>
  );
};

export default Chat;
