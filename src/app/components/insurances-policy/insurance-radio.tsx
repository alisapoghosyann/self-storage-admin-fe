import RadioButton from '@/app/elements/radio';
import { Text, TextStyle } from '@/app/elements/typography/text';
import getCurrency from '@/helpers/getCurrency';

const RadioInput = ({
  id,
  coveragePrice,
  premiumPrice,
  text,
}: {
  id: string;
  coveragePrice?: string;
  premiumPrice?: string;
  text?: string;
}) => {
  const currencyValue = getCurrency();

  return (
    <div className="flex h-[54px] items-center gap-3 border-b-[1px] last:border-none">
      <RadioButton id={id} active={false} onClick={() => {}} />
      <label htmlFor={id} className="flex cursor-pointer gap-1">
        {!text ? (
          <>
            <Text
              style={TextStyle.BodySmMedium}
              value={`${currencyValue}${coveragePrice} Coverage /`}
              className="text-gray-600"
            />
            <Text
              style={TextStyle.BodySmMedium}
              value={`${currencyValue}${premiumPrice} Premium`}
              className="text-gray-400"
            />
          </>
        ) : (
          <Text
            style={TextStyle.BodySmMedium}
            value={text}
            className="text-gray-600"
          />
        )}
      </label>
    </div>
  );
};

export default RadioInput;
