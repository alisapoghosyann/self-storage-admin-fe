import SignatureIcon from '@/assets/icons/hugeicons_signature.svg';
import DownloadIcon from '@/assets/icons/download-primary.svg';
import { IUnitsListForRental } from '@/types/data-types/tenant';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import PortalDrawer from './portal-drawner';
import { FormProvider, useForm } from 'react-hook-form';
import RentalDocuments from '@/app/components/reservations/document';
import XMarkIcon from '@/assets/icons/close.svg';
import { useState } from 'react';
import { useGetDocumentsURl } from '@/api/tenant/get-sign-url';
import { toast } from 'react-toastify';
import Spinner from '../../spinner';
import { useImageByName } from '@/api/file/image';
import getCurrency from '@/helpers/getCurrency';

const UnitListItems = ({
  info,
  isEdit = false,
}: {
  info: IUnitsListForRental;
  isEdit?: boolean;
}) => {
  const currencyValue = getCurrency();

  return (
    <div className="flex flex-col gap-1">
      <Item label="Moved In" value={info.movedIn} isEdit={isEdit} />
      <Item label="Rental Number" value={info.rentalNumber} isEdit={isEdit} />
      <Item
        label="Rental Agreement"
        value={info.rentalAgreement}
        isEdit={isEdit}
        isAgreement={true}
        sign={info.sign}
        tenantId={info.tenantId}
        rentalId={info.rentalId}
        docName={info.verifiedDocName}
      />
      <Item label="Rental Source" value={info.rentalSource} isEdit={isEdit} />
      <Item label="Billing Cycle" value={info.billingCycle} isEdit={isEdit} />
      <Item label="Autopay" value={info.autopay} isEdit={isEdit} />
      <Item label="Autopay Method" value={info.autopayMethod} isEdit={isEdit} />
      <Item
        label="Rate"
        value={`${currencyValue}${Number(info.rate).toFixed(2)}`}
        isEdit={isEdit}
      />
      <Item
        label="Next Rate Change"
        value={info.nextRateChange}
        isEdit={isEdit}
      />
      <InsuranceItem insurance={info.insurance || null} />
      <ContactsItem contacts={info.contacts || []} />
      <Item label="Lien Holders" value={info.lienHolders} isEdit={isEdit} />
      <Item
        label="Stored Vehicles"
        value={info.storedVehicles}
        isEdit={isEdit}
      />
    </div>
  );
};

const Item = ({
  label,
  value,
  isEdit,
  isAgreement = false,
  sign = false,
  tenantId,
  rentalId,
  docName,
}: {
  label: string;
  value: string | null;
  isEdit: boolean;
  isAgreement?: boolean;
  sign?: boolean;
  tenantId?: number;
  rentalId?: number;
  docName?: string;
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const methods = useForm({
    mode: 'onBlur',
  });
  const { mutateAsync: getSignatureUrl, isPending } = useGetDocumentsURl();
  const { data: document } = useImageByName(docName);
  const { handleSubmit, setValue, watch } = methods;
  const data = watch('signatureData');
  const onSubmit = () => {};
  const onClose = () => setIsDrawerOpen(false);
  const displayValue = value ?? '-';

  const handleAskToSign = async () => {
    const signatureUrl = await getSignatureUrl({
      tenantId: tenantId || 0,
      rentalId: rentalId || 0,
    });
    if (typeof signatureUrl == 'string') {
      return toast.error('Facility does not have a default template');
    }
    setValue('signatureData', signatureUrl);
    setValue('rentalId', rentalId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="flex w-full">
      <Text
        className="w-1/2 capitalize text-gray-800"
        value={label}
        style={TextStyle.BodySmMedium}
      />
      <div className="group flex w-1/2 items-start justify-between">
        <div className="flex items-center gap-1">
          <Text
            className="text-gray-600"
            value={displayValue}
            style={TextStyle.BodySmRegular}
          />
          {isAgreement && sign ? <SignatureIcon /> : null}
        </div>
        {isEdit && typeof value !== 'object' ? (
          <Button
            type="button"
            className="hidden group-hover:block"
            variant="ghost"
          >
            <Text
              className="leading-normal text-primary-400"
              value={value ? 'Edit' : 'Add'}
              style={TextStyle.BodySmMedium}
            />
          </Button>
        ) : null}
        {isAgreement && !isPending ? (
          sign && document ? (
            <a href={document} download className="hidden group-hover:block">
              <DownloadIcon />
            </a>
          ) : (
            <Button
              variant="ghost"
              type="button"
              onClick={handleAskToSign}
              className="hidden p-0 group-hover:block"
            >
              <Text
                className="leading-normal text-primary-400"
                value="Ask to Sign"
                style={TextStyle.BodySmMedium}
              />
            </Button>
          )
        ) : null}
        {isPending && <Spinner />}
      </div>
      {isDrawerOpen && (
        <PortalDrawer>
          <FormProvider {...methods}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex h-full max-w-[477px] flex-col justify-between gap-2 p-6"
            >
              <div className="border-b-200 flex items-center justify-between border-b pb-3 text-gray-900">
                <Text value="Document" style={TextStyle.BodySmSemiBold} />
                <Button
                  variant="ghost"
                  className="p-0"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  <XMarkIcon aria-hidden="true" className="size-6" />
                </Button>
              </div>
              <RentalDocuments data={data} onClose={onClose} hasTitle={false} />
            </form>
          </FormProvider>
        </PortalDrawer>
      )}
    </div>
  );
};

const InsuranceItem = ({
  insurance,
}: {
  insurance: { safestor: number; premium: number } | null;
}) => {
  const currencyValue = getCurrency();
  if (!insurance) return null;

  return (
    <div className="flex w-full">
      <Text
        className="w-1/2 capitalize text-gray-800"
        value="Insurance"
        style={TextStyle.BodySmMedium}
      />
      <div className="flex w-1/2 flex-col">
        <Text
          className="text-gray-600"
          value={`Safestor | ${currencyValue}${Number(insurance?.safestor).toFixed(2)}`}
          style={TextStyle.BodySmRegular}
        />
        <Text
          className="text-gray-600"
          value={`Premium ${currencyValue}${Number(insurance?.premium).toFixed(2)}/mo`}
          style={TextStyle.BodySmallRegular}
        />
      </div>
    </div>
  );
};

const ContactsItem = ({
  contacts,
}: {
  contacts: { firstname: string; lastname: string }[];
}) => {
  if (!contacts || !Array.isArray(contacts)) return null;

  return (
    <div className="flex w-full">
      <Text
        className="w-1/2 capitalize text-gray-800"
        value="Contacts"
        style={TextStyle.BodySmMedium}
      />
      <div className="flex w-1/2 flex-col gap-1">
        {contacts.map((c, i) => (
          <Text
            key={i}
            className="text-gray-600"
            value={`${c.firstname} ${c.lastname}`.trim()}
            style={TextStyle.BodySmRegular}
          />
        ))}
      </div>
    </div>
  );
};

export default UnitListItems;
