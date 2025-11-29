import { Text, TextStyle } from '@/app/elements/typography/text';
import ListIcon from '@/assets/icons/list.svg';

interface IListInfo {
  title: string;
}

const ListInfo = ({ title }: IListInfo) => {
  return (
    <div className="flex items-center gap-2">
      <ListIcon />
      <Text
        value={title}
        style={TextStyle.BodyBaseLargeMedium}
        className="text-gray-500"
      />
    </div>
  );
};

export default ListInfo;
