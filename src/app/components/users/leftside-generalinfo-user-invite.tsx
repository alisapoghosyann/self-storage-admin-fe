import { Text, TextStyle } from '@/app/elements/typography/text';
import { useFormContext } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

const LeftSideGeneralInformationContent = () => {
  const { watch } = useFormContext();

  const userGeneralInformation = watch([
    'email',
    'firstName',
    'lastName',
    'jobTitle',
  ]);

  const userInfo = [
    'Email Address :',
    'First Name :',
    'Last Name :',
    'Job Title :',
  ];

  const phoneNumbers = watch('phoneNumbers');
  const isAtLeastOneValue = userGeneralInformation.some((value) => value);
  return isAtLeastOneValue ? (
    <div className="flex flex-col gap-2 rounded-b-2xl bg-gray-50 pb-5">
      {Object.values(userGeneralInformation).map((value, index) => {
        if (value) {
          return (
            <div
              key={index}
              className={twMerge('flex flex-col flex-nowrap gap-2 pl-11 pr-5')}
            >
              <div className="flex gap-1">
                <Text
                  className="text-gray-900"
                  value={userInfo[index]}
                  style={TextStyle.BodyBaseLargeSemibold}
                />
                <Text
                  className="max-w-[274px] truncate text-gray-600"
                  value={value}
                  style={TextStyle.BodyBaseLargeMedium}
                />
              </div>
            </div>
          );
        }
        return null;
      })}
      {Array.isArray(phoneNumbers) &&
        phoneNumbers.some(({ phoneNumber }) => phoneNumber) && (
          <div className="flex flex-nowrap gap-2 pl-11 pr-5">
            <Text
              style={TextStyle.BodyBaseLargeSemibold}
              className="text-nowrap text-gray-900"
              value={'Phone Number:'}
            />
            <Text
              style={TextStyle.BodyBaseLargeMedium}
              className="max-w-[264px] text-gray-600"
              value={phoneNumbers
                ?.map(({ phoneNumber }) => `${phoneNumber}`)
                .filter(Boolean)
                .join(', ')}
            />
          </div>
        )}
    </div>
  ) : null;
};

export default LeftSideGeneralInformationContent;
