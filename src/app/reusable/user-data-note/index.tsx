import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';

interface IUserDataNote {
  message: string;
  name: string;
  age: string;
  email: string;
  howManyYearsCustumer?: string;
  handleContinue?: () => void;
  handleCancel?: () => void;
}

function UserDataNote({
  message,
  name,
  age,
  email,
  howManyYearsCustumer,
  handleContinue,
  handleCancel,
}: IUserDataNote) {
  return (
    <div className="flex flex-col items-end gap-4 rounded-[12px] border border-primary-200 bg-primary-50 p-4">
      <Text style={TextStyle.BodyBaseLargeMedium} value={message} />
      <div className="flex h-[102px] w-full flex-col rounded-[12px] bg-white p-2">
        <div className="mb-2 flex border-b pb-2">
          <Text style={TextStyle.BodySmSemiBold} value={name} />
          {age ? (
            <Text
              className="ml-1 text-gray-400"
              style={TextStyle.BodySmSemiBold}
              value={`(${age} y/o)`}
            />
          ) : null}
        </div>
        <div className="flex flex-col">
          <Text
            className="text-gray-600"
            style={TextStyle.BodySmMedium}
            value={email}
          />
          {howManyYearsCustumer && (
            <Text
              className="text-gray-400"
              style={TextStyle.BodySmMedium}
              value={`Has been a customer for ${howManyYearsCustumer} years`}
            />
          )}
        </div>
      </div>
      <div>
        <Button
          type="button"
          onClick={handleCancel}
          variant="secondary"
          className="text-xs/[20px] font-bold"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleContinue}
          className="ml-3 text-xs/[20px] font-bold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

export default UserDataNote;
