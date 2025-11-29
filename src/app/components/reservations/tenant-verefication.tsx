import SelectDate from '@/app/elements/date';
import FileUpload from '@/app/reusable/file/file-upload';
import LinkInput from '@/app/reusable/link';
import { useFieldArray, useFormContext } from 'react-hook-form';
import TabComponent from '../filters/tab-component';
import { useState } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import FileBox from '@/app/elements/document';
import { useCheckTenantVerefication } from '@/api/tenant/verefication';
import { useGetDocuments } from '@/api/tenant/document-get';
import {
  IResponseVereficationDocumentData,
  IVereficationDocument,
} from '@/types/data-types/reservations';
import { useCheckTenantModalManualVerefication } from '@/api/tenant/sendURL';
import { useCheckTenantModalAutomatedVerefication } from '@/api/stripe/sendURL';
import { useGetManualVerificationLink } from '@/api/tenant/link-get';
import { useGetAutomatedVerificationLink } from '@/api/stripe/link-get';
import { toast } from 'react-toastify';
import { handleSendVerefication } from './form-step-submits/next-tenant-verefication';
import SendVerificationLinkModal from '@/app/reusable/send-verification-link';

const TenantVerefication = () => {
  const { setValue, getValues, control, watch } = useFormContext();
  const values = getValues();
  const fileList = watch('verificationDocument') || [];
  const automatedLink = watch('verificationUrl');
  const tenantId: string = values.tenantId;

  const { update, append, remove } = useFieldArray({
    name: 'verificationDocument',
    control: control,
  });

  const [isModalOpen, setModalOpen] = useState(false);
  const [isdatepickerOpen, setIsdatepickerOpen] = useState(false);

  const selectedDate = watch('dateOfBirth');
  const getDocumentData = (data: {
    automatedVerificationId: string | null;
    documents: IVereficationDocument[];
  }) => {
    setValue('verificationDocument', data.documents);
    setValue('automatedVerificationId', data.automatedVerificationId);
  };
  const getManualVerificationLink = (link: string) => {
    setValue('manualVerificationUrl', link);
  };
  const getAutomatedVerificationLink = (link: string) => {
    setValue('verificationUrl', link);
  };
  useGetDocuments({
    facilityIds: values?.facilityIds?.value,
    tenantId,
    getDocumentData,
  });
  useGetManualVerificationLink({
    facilityIds: values?.facilityIds?.value,
    tenantId,
    getManualVerificationLink,
  });
  useGetAutomatedVerificationLink({ tenantId, getAutomatedVerificationLink });

  const { mutateAsync: checkModalManualVerefication } =
    useCheckTenantModalManualVerefication();
  const { mutateAsync: checkModalAutomatedVerefication } =
    useCheckTenantModalAutomatedVerefication();
  const { mutateAsync: checkVerefication } = useCheckTenantVerefication();

  const handleDateChange = (date: Date | null) => {
    setValue('dateOfBirth', date);
  };
  const handleFileChange = async (file: File[]) => {
    const newFile = {
      id: null,
      name: file[0].name,
      documentSize: (file[0].size / (1024 * 1024)).toFixed(2),
    };
    append(newFile);
    const data = {
      verificationDocument: file,
      tenantId: values.tenantId,
      verificationType: values.verificationType,
    };
    try {
      const result = (await handleSendVerefication({
        checkVerefication,
        isForNextStep: false,
        values: data,
        facilityIds: values?.facilityIds?.value,
      })) as IResponseVereficationDocumentData;

      update(fileList.length, result.newDocumentData[0]);
    } catch {
      toast.error('Something went wrong');
      remove(fileList.length);
    }
  };
  const handelFileRemove = async (id: number, idx: number) => {
    const data = {
      documentsToRemove: [id],
      tenantId: values.tenantId,
      verificationType: values.verificationType,
    };
    await handleSendVerefication({
      checkVerefication,
      isForNextStep: false,
      values: data,
      facilityIds: values?.facilityIds?.value,
    });
    remove(idx);
  };

  const sendVerefication = async () => {
    if (values.sendingType == 'email' && !values.verefyEmail) {
      return;
    }
    if (values.sendingType == 'phoneNumber' && !values.verefyPhone) {
      return;
    }
    const formatedPhoneNumber: string = !!values.verefyPhone
      ? values.verefyPhone
          .replace('(', '')
          .replace(')', '')
          .replace('-', '')
          .replace(/\s/g, '')
      : null;
    if (values.verificationType == 'Manual') {
      const data = {
        tenantId: values.tenantId,
        email: values.verefyEmail ? values.verefyEmail : null,
        phoneNumber: formatedPhoneNumber,
        sendingType: values.sendingType,
      };
      await checkModalManualVerefication(data);
    } else {
      const data = {
        email: !!values.verefyEmail ? values.verefyEmail : null,
        phoneNumber: formatedPhoneNumber,
        sendingType: values.sendingType as string,
        verificationUrl: values.verificationUrl as string,
        fullName: `${values.firstName} ${values.lastName}`,
      };
      await checkModalAutomatedVerefication(data);
    }
    setModalOpen(false);
    setValue('verefyEmail', '');
    setValue('verefyPhone', '');
  };

  return (
    <>
      <div className="flex w-full flex-col gap-4">
        <SelectDate
          id="dateOfBirth"
          isRequired={true}
          date={selectedDate}
          placeholder="Date of Birth"
          label="Date of Birth"
          onChange={handleDateChange}
          setIsdatepickerOpen={setIsdatepickerOpen}
          mode="dob"
          inputClassName="h-14 text-base/[24px]"
        />
        <div className="flex flex-col gap-5">
          <TabComponent
            isRequired
            fields={[
              {
                name: 'Manual Verification',
                value: 'Manual',
              },
              {
                name: 'Automated Verification',
                value: 'Automated',
              },
            ]}
            labelName="Tenant Verification"
            controllerName="verificationType"
          />
          {getValues('verificationType') == 'Automated' ? (
            <>
              {values.automatedVerificationId ? (
                <Text
                  style={TextStyle.BodySmallRegular}
                  value="Your identity has been successfully verified"
                  className="text-green-500"
                />
              ) : null}
              <LinkInput
                label="Verification Link"
                link={automatedLink}
                id="tenantUploadLink"
                onClick={() => setModalOpen(true)}
              />
            </>
          ) : (
            <>
              <FileUpload
                acceptedTypes={{
                  'application/pdf': [],
                }}
                maxFiles={20}
                onFilesChange={handleFileChange}
                className={twMerge(
                  'max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden',
                  isdatepickerOpen
                    ? 'pointer-events-none'
                    : 'pointer-events-auto',
                )}
                placeholder="Upload or Browse Documents"
                value="Upload Verification Documents"
                customText="PDF"
              />
              {fileList.length > 0 && (
                <div className="flex flex-col gap-2">
                  <Text
                    style={TextStyle.BodySmMedium}
                    value="Upload Documents"
                    className="text-gray-600"
                  />
                  {fileList.map(
                    (
                      file: {
                        id: number;
                        documentSize: number;
                        name: string;
                      },
                      index: number,
                    ) => (
                      <FileBox
                        key={index}
                        idx={index}
                        fileName={file.name}
                        documentSize={file.documentSize}
                        id={file.id}
                        onRemove={handelFileRemove}
                      />
                    ),
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {isModalOpen && (
        <SendVerificationLinkModal
          isOpen={isModalOpen}
          onSubmit={sendVerefication}
          onClose={() => setModalOpen(false)}
          title="Automated Verification"
          subtitle="Select how you would like to send a verification link."
        />
      )}
    </>
  );
};

export default TenantVerefication;
