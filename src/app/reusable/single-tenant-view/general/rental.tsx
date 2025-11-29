'use client';

import React, { useRef, useState } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { IUnitsListForRental } from '@/types/data-types/tenant';
import SingleRental from './single-rental';
import { useRentalsLazy } from '@/api/rental/lazy';
import { useSearchParams } from 'next/navigation';
import Spinner from '../../spinner';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import Toggle from '../../switch/toggle';
import { toCamelCase } from '@/helpers/convert-camelcase';
import PortalDrawer from './portal-drawner';
import ActionsTenant from '../actions';
import XMarkIcon from '@/assets/icons/close.svg';

const Rental = ({
  onCreateReservation,
}: {
  onCreateReservation: () => void;
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '';
  const { data: facilitiesData } = useGetFacilities();
  const facilityIds = facilitiesData?.map(({ id }) => String(id));
  const [showDraft, setShowDraft] = useState(false);
  const [showAction, setShowAction] = useState<{
    rentalId: number | null;
    action: string | null;
  }>({
    rentalId: null,
    action: null,
  });
  const { data, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useRentalsLazy({
      id,
      pageSize: 10,
      facility: facilityIds || '',
      isDraft: showDraft,
    });

  const rentalData = data?.pages.flatMap((page) => page.data);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || isFetchingNextPage || !hasNextPage) return;

    const scrollBottom = el.scrollTop + el.clientHeight;
    const scrollHeight = el.scrollHeight;

    if (scrollHeight - scrollBottom < 100) {
      fetchNextPage();
    }
  };
  if (isPending || !data) {
    return (
      <div className="flex h-[calc(100vh-120px)] items-center justify-center bg-white">
        <Spinner />
      </div>
    );
  }

  const transformedUnitsList: IUnitsListForRental[] =
    rentalData?.map((rental) => ({
      name: rental.storageUnit?.name || 'N/A',
      status:
        rental.status === 'completed' ? 'Reserved' : toCamelCase(rental.status),
      size:
        rental.storageUnit?.doorWidth && rental.storageUnit?.doorHeight
          ? `${rental.storageUnit.doorWidth}x${rental.storageUnit.doorHeight}x8`
          : null,
      movedIn: rental.scheduledMoveInDate
        ? new Date(rental.scheduledMoveInDate).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          })
        : null,
      sign: rental?.eSignature?.isCompleted,
      eSignature: rental?.eSignature,
      verifiedDocName: rental?.verifiedDocName,
      rentalAgreement: `#${rental.id}`,
      rentalNumber: `#${rental.id}`,
      rentalSource: rental.source || null,
      billingCycle: rental.billingCycle || 'N/A',
      autopay: rental.autoPayDate || 'N/A',
      autopayMethod: rental.autoPayMethod || 'N/A',
      rate: rental.rentalInsurance?.[0]?.premiumAmount || null,
      nextRateChange: rental.nextRateChangeDate
        ? new Date(rental.nextRateChangeDate).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          })
        : 'Not scheduled',
      insurance: rental.rentalInsurance?.[0]
        ? {
            premium: rental.rentalInsurance[0].premiumAmount,
            safestor: rental.rentalInsurance[0].coverageAmount,
          }
        : null,
      contacts: rental.tenantContacts.map((c) => ({
        firstname: c?.firstName || '',
        lastname: c?.lastName || '',
      })),
      lienHolders: rental.lienHolders || null,
      storedVehicles:
        rental.storedVehicles.length > 0
          ? rental.storedVehicles.map((v) => v.model).join(', ')
          : null,
      tenantId: rental.tenantId,
      rentalId: rental.id,
    })) || [];

  return (
    <>
      <div className="flex h-[calc(100vh-120px)] flex-col rounded-2xl bg-white p-5">
        <div className="mb-6 flex w-full items-center justify-between border-b border-b-gray-200 pb-3">
          <Text className="text" style={TextStyle.Header5} value="Rentals" />
          <Button onClick={onCreateReservation}>Create Reservation</Button>
        </div>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex h-full flex-col gap-3 overflow-y-auto pb-1 pr-1"
        >
          <div className="flex items-center gap-[10px]">
            <Toggle
              enabled={showDraft}
              onChange={() => setShowDraft((prev) => !prev)}
            />
            <Text
              value="Show Drafts"
              style={TextStyle.BodyBaseLargeMedium}
              className="text-gray-900"
            />
          </div>
          {!rentalData?.length ? (
            <Text
              value="No Reservation found"
              className="text-gray-500"
              style={TextStyle.BodyBaseLargeSemibold}
            />
          ) : (
            transformedUnitsList.map((info, idx) => (
              <SingleRental
                key={idx}
                info={info}
                onActionSelect={(rentalId: number, action: string) => {
                  setShowAction({ rentalId, action });
                }}
              />
            ))
          )}
          {isFetchingNextPage && (
            <div className="flex justify-center py-4">
              <Spinner />
            </div>
          )}
        </div>
      </div>
      {showAction.rentalId && showAction.action ? (
        <PortalDrawer>
          <div className="flex h-full w-[477px] flex-col justify-between gap-2 rounded-2xl bg-gray-50 p-6">
            <div className="border-b-200 flex items-center justify-between border-b pb-3 text-gray-900">
              <Text
                value="Cancel Reservation"
                style={TextStyle.BodySmSemiBold}
              />
              <Button
                variant="ghost"
                className="p-0"
                onClick={() => setShowAction({ rentalId: null, action: null })}
              >
                <XMarkIcon aria-hidden="true" className="size-6" />
              </Button>
            </div>
            <ActionsTenant
              rentalId={showAction.rentalId}
              action={showAction.action}
              onClose={() => setShowAction({ rentalId: null, action: null })}
            />
          </div>
        </PortalDrawer>
      ) : null}
    </>
  );
};

export default Rental;
