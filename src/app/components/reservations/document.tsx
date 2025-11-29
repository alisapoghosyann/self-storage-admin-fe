import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import LinkInput from '@/app/reusable/link';
import SendVerificationLinkModal from '@/app/reusable/send-verification-link';
import TabSwitcher from '@/app/reusable/toggle';
import Image from 'next/image';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import SignatureModal from './signature';
import { IGetSignUrl } from '@/types/data-types/tenant';
import { useSentSignUrl } from '@/api/tenant/send-sign-url';
import { useGetSignature } from '@/api/e-sign';

const RentalDocuments = ({
  data,
  onClose,
  hasTitle = true,
}: {
  data: IGetSignUrl | null;
  onClose: () => void;
  hasTitle?: boolean;
}) => {
  if (!data) return;
  const { watch, control } = useFormContext();
  const [isModalOpen, setModalOpen] = useState({
    sendVerification: false,
    iframe: false,
  });
  const values = watch();
  const { mutateAsync } = useSentSignUrl();
  const { data: signatureData } = useGetSignature({
    rentalId: values.rentalId,
  });

  const isCompleted = signatureData?.eSignerStatus == 'completed';

  return (
    <>
      <div className="flex h-full flex-col items-end justify-between">
        <div className="flex w-full flex-col items-end gap-4">
          {hasTitle ? (
            <Text
              style={TextStyle.BodySmSemiBold}
              value="Documents"
              className="w-full border-b pb-4"
            />
          ) : null}
          <div className="flex w-full flex-col gap-2">
            <div className="flex gap-1">
              <Text
                className="text-gray-600"
                style={TextStyle.BodySmMedium}
                value="Document Signature"
              />
              <span className="text-red-600">*</span>
            </div>
            <div className="h-14">
              <Controller
                name="signature"
                control={control}
                render={({ field }) => (
                  <TabSwitcher
                    tabs={['On-Site Signature', 'Signature Request']}
                    period={
                      field.value ? 'Signature Request' : 'On-Site Signature'
                    }
                    onClick={(value) =>
                      field.onChange(value === 'Signature Request')
                    }
                  />
                )}
              />
            </div>
          </div>
          {!watch('signature') ? (
            <div className="flex max-h-[calc(100vh-320px)] w-full flex-col items-center overflow-auto">
              <Image
                src={data.templateImage}
                alt="Document Image"
                width={447}
                height={632}
                className="rounded-xl p-4"
              />
              <div className="flex w-full justify-end pr-2">
                <Button
                  onClick={() =>
                    setModalOpen(() => ({
                      ...isModalOpen,
                      iframe: true,
                    }))
                  }
                  variant="light"
                  type="button"
                  className="h-12 w-[88px]"
                >
                  Sign
                </Button>
              </div>
            </div>
          ) : (
            <LinkInput
              label="Signature Link"
              link={data.resultData.url}
              id="signatureLink"
              onClick={() =>
                setModalOpen(() => ({
                  ...isModalOpen,
                  sendVerification: true,
                }))
              }
            />
          )}
        </div>
        <Button
          type="button"
          disabled={!isCompleted}
          onClick={onClose}
          className="h-12 w-[106px]"
        >
          Create
        </Button>
      </div>
      <SendVerificationLinkModal
        isOpen={isModalOpen.sendVerification}
        onSubmit={async () => {
          await mutateAsync({
            tenantId: values.tenantId,
            rentalId: values.rentalId,
            data: {
              email: values.verefyEmail,
              phoneNumber: values.verefyPhone,
              sendingType: values.sendingType,
              signUrl: data.resultData.url,
            },
          });
          setModalOpen(() => ({ ...isModalOpen, sendVerification: false }));
        }}
        onClose={() =>
          setModalOpen(() => ({ ...isModalOpen, sendVerification: false }))
        }
        title="Agreement Signature"
        subtitle="Select how you would like to sent a agreement signature link."
      />
      <SignatureModal
        url={data.resultData.url ?? ''}
        isOpen={isModalOpen.iframe}
        close={() => {
          setModalOpen(() => ({ ...isModalOpen, iframe: false }));
        }}
      />
    </>
  );
};

export default RentalDocuments;
