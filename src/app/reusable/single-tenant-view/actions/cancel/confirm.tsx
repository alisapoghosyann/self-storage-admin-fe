import { Text, TextStyle } from '@/app/elements/typography/text';
import React from 'react';

const infoList = [
  'We will send an email to tenant about reservation cancellation.',
  'You can not reactivate the canceled reservation.',
  'The reservation will remain in the list as “Canceled” Reservation.',
  'A refund will be issued after the reservation is canceled.',
];

const Informations = ({ info }: { info: string }) => (
  <div className="w-full gap-4 border-l-4 border-l-primary-600 bg-primary-50 px-3 py-1.5">
    <Text
      style={TextStyle.BodyBaseLarge}
      value={info}
      className="text-gray-600"
    />
  </div>
);

const ConfirmCancel = ({ rentalId }: { rentalId: number }) => {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full gap-1">
        <Text
          style={TextStyle.BodySmRegular}
          value="Are you sure you want to cancel"
          className="text-gray-900"
        />
        <Text
          style={TextStyle.BodySmSemiBold}
          value={`#${rentalId}`}
          className="text-primary-600"
        />
        <Text
          style={TextStyle.BodySmRegular}
          value="reservation?"
          className="text-gray-900"
        />
      </div>

      {infoList.map((info, idx) => (
        <Informations key={idx} info={info} />
      ))}
    </div>
  );
};

export default ConfirmCancel;
