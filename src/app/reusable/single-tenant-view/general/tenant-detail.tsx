'use client';
import { useState } from 'react';
import VerifiedIcon from '@/assets/icons/verified.svg';
import EmailIcon from '@/assets/icons/mail.svg';
import PhoneIcon from '@/assets/icons/phone.svg';
import LocationIcon from '@/assets/icons/map-pin.svg';
import BusinessIcon from '@/assets/icons/briefcase.svg';
import BirthdayIcon from '@/assets/icons/cake.svg';
import EditIcon from '@/assets/icons/edit.svg';
import CopyIcon from '@/assets/icons/copy.svg';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { PhoneNumber } from '@/types/data-types/phone-number';
import TextArea from '@/app/elements/textarea';
import { TransformedTenantFormValues } from '@/types/data-types/tenant';
import { IAddress } from '@/types/data-types/address';

const TenantDetail = ({
  data,
  onClose,
  handleOpenTenantsForm,
}: {
  data: TransformedTenantFormValues;
  onClose: () => void;
  handleOpenTenantsForm: () => void;
}) => {
  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value);
  };
  const {
    firstName,
    lastName,
    email,
    yearsOld,
    dateOfBirth,
    verified: isVerified,
    phoneNumbers = [],
    facilityAddresses = [],
    businessName,
  } = data;

  const fullName = `${firstName} ${lastName}`;

  const [isEditingNote, setIsEditingNote] = useState(false);
  const [note, setNote] = useState(
    'The customer is very sensitive about XXX informations',
  );
  const onBlur = () => {
    if (!note?.length) {
      setNote('The customer is very sensitive about XXX informations');
    }
    setIsEditingNote(false);
  };

  const handleEditInformation = () => {
    onClose();
    handleOpenTenantsForm();
  };
  return (
    <div className="m-4 mx-auto max-w-md bg-white">
      <div className="max-h-[calc(100vh-200px)] overflow-auto pr-1">
        <div>
          <div className="flex items-center gap-2">
            <Text
              style={TextStyle.BodyBaseBold}
              value={fullName}
              className="text-gray-800"
            />
            <Text
              style={TextStyle.BodySmallRegular}
              value={`(${yearsOld ?? '-'} y/o)`}
              className="max-w-[226px] text-gray-400"
            />
            {isVerified && <VerifiedIcon />}
            <Button
              type="button"
              variant="ghost"
              className="p-0"
              onClick={handleEditInformation}
            >
              <EditIcon />
            </Button>
          </div>
        </div>

        <div className="my-4 space-y-4 rounded-xl bg-gray-50 px-3 py-4">
          <div className="flex items-start gap-2">
            <EmailIcon />
            <div className="flex w-full justify-between">
              <Text
                style={TextStyle.BodySmallRegular}
                value="Email Address"
                className="text-gray-400"
              />
              <div
                onClick={() => copyToClipboard(email)}
                className="group flex cursor-pointer items-center gap-1"
              >
                <div className="flex max-w-[226px] items-center gap-1">
                  <Text
                    style={TextStyle.BodySmMedium}
                    value={email}
                    className="text-end text-gray-800"
                  />
                </div>
                <CopyIcon className="hidden group-hover:block" />
              </div>
            </div>
          </div>

          {phoneNumbers?.length > 0 && (
            <div className="flex items-start gap-2">
              <PhoneIcon />
              <div className="flex w-full justify-between">
                <Text
                  style={TextStyle.BodySmallRegular}
                  value="Phone Numbers"
                  className="text-gray-400"
                />
                <div className="flex flex-col items-end space-y-1">
                  {phoneNumbers.map((phone: PhoneNumber, idx: number) => (
                    <div
                      key={idx}
                      className="group flex cursor-pointer items-center gap-1"
                      onClick={() =>
                        phone?.phoneNumber && phone?.phoneCountryCode
                          ? copyToClipboard(
                              `+${phone?.phoneCountryCode}-${phone.phoneNumber}`,
                            )
                          : {}
                      }
                    >
                      <Text
                        style={TextStyle.BodySmMedium}
                        value={
                          phone?.phoneNumber && phone?.phoneCountryCode
                            ? `+${phone?.phoneCountryCode}-${phone.phoneNumber}`
                            : '-'
                        }
                        className="text-gray-800"
                      />
                      {phone?.phoneNumber ? (
                        <CopyIcon className="hidden group-hover:block" />
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {facilityAddresses?.length > 0 && (
            <div className="flex items-start gap-2">
              <LocationIcon />
              <div className="flex w-full justify-between">
                <Text
                  style={TextStyle.BodySmallRegular}
                  value="Addresses"
                  className="text-gray-400"
                />
                <div className="space-y-1">
                  {facilityAddresses.map((address: IAddress, idx: number) => (
                    <div
                      key={idx}
                      onClick={() => copyToClipboard(address?.streetAddress)}
                      className="group flex cursor-pointer items-center gap-1"
                    >
                      <div className="flex max-w-[226px] items-center gap-1">
                        <Text
                          style={TextStyle.BodySmMedium}
                          value={address.streetAddress || '-'}
                          className="text-end text-gray-800"
                        />
                      </div>
                      <CopyIcon className="hidden group-hover:block" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2">
            <BusinessIcon />
            <div className="flex w-full justify-between">
              <Text
                style={TextStyle.BodySmallRegular}
                value="Business Account"
                className="text-gray-400"
              />
              <div
                className="group flex cursor-pointer items-center gap-1"
                onClick={() =>
                  businessName?.label
                    ? copyToClipboard(businessName?.label)
                    : {}
                }
              >
                <Text
                  style={TextStyle.BodySmMedium}
                  value={businessName?.label || '-'}
                  className="text-gray-800"
                />
                {businessName?.label ? (
                  <CopyIcon className="hidden group-hover:block" />
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <BirthdayIcon />
            <div className="flex w-full justify-between">
              <Text
                style={TextStyle.BodySmallRegular}
                value="Birth Date"
                className="text-gray-400"
              />
              <div
                className="group flex cursor-pointer items-center gap-1"
                onClick={() =>
                  dateOfBirth
                    ? copyToClipboard(
                        new Date(dateOfBirth).toLocaleDateString('en-US', {
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric',
                        }),
                      )
                    : {}
                }
              >
                <Text
                  style={TextStyle.BodySmMedium}
                  value={
                    dateOfBirth
                      ? new Date(dateOfBirth).toLocaleDateString('en-US', {
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric',
                        })
                      : '-'
                  }
                  className="text-gray-800"
                />
                {dateOfBirth ? (
                  <CopyIcon className="hidden group-hover:block" />
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4 rounded-xl bg-gray-50 p-4">
          <Text
            style={TextStyle.BodySmallRegular}
            value="Notes"
            className="mb-1 text-gray-400"
          />
          {isEditingNote ? (
            <TextArea
              id="tenant-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onBlur={onBlur}
              autoFocus
            />
          ) : (
            <div
              className="group flex cursor-pointer items-center gap-1"
              onClick={() => setIsEditingNote(true)}
            >
              <Text
                style={TextStyle.BodySmMedium}
                value={note}
                className="text-gray-800"
              />
            </div>
          )}
        </div>
      </div>

      <div className="text-right">
        <Button type="button" variant="secondary" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
};

export default TenantDetail;
