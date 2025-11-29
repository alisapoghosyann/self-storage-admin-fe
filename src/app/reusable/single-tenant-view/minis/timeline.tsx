import { Text, TextStyle } from '@/app/elements/typography/text';
import TimelineIcon from '@/assets/icons/timeline-active.svg';

const Timeline = ({ label }: { label: string }) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex h-[37px] gap-2.5 border-b">
        <TimelineIcon />
        <Text style={TextStyle.Header5} value={label} />
      </div>
      <div></div>
    </div>
  );
};

export default Timeline;
