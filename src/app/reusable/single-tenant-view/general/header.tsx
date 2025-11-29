import { Text, TextStyle } from '@/app/elements/typography/text';

const headerInfo = [
  { title: 'Outstanding Balance', value: 125, prefix: '$' },
  { title: 'Late Payment Number', value: 3 },
  { title: 'Deliquency Amount', value: 120 },
  { title: 'Total Spent', value: 2456, prefix: '$' },
];

const TenatModalHeader = () => {
  return (
    <div className="grid grid-cols-4 rounded-xl bg-white px-2 py-3">
      {headerInfo.map(({ title, value, prefix }) => {
        return (
          <div
            key={title}
            className="flex flex-col items-center border-r-2 last:border-0"
          >
            <Text
              style={TextStyle.BodySmMedium}
              value={title}
              className="whitespace-nowrap text-gray-400"
            />
            <Text
              style={TextStyle.BodyBaseLargeSemibold}
              value={`${prefix ?? ''}${value}`}
              className="mt-[2px] text-gray-900"
            />
          </div>
        );
      })}
    </div>
  );
};
export default TenatModalHeader;
