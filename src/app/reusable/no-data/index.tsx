import { Text, TextStyle } from '@/app/elements/typography/text';
import NoDataIcon from '@/assets/icons/no-data.svg';

function NoData() {
  return (
    <div className="flex flex-col items-center justify-center gap-7 py-20">
      <NoDataIcon />
      <Text
        style={TextStyle.BodyBaseLargeSemibold}
        className="text-gray-400"
        value="No Data"
      />
    </div>
  );
}

export default NoData;
