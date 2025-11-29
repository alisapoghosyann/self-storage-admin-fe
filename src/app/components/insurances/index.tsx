'use client';
import React, { Suspense } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import StandalonePagination from '@/app/reusable/pagination/standalone-pagination';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import { useInsurances } from '@/api/insurance';
import InsurancesList from './list';
import InsurancesHeader from './insurances';
import InsuranceDrawners from './drawners';
import { useModalState } from '@/hooks/useModalState';
import useGetAllParams from '@/hooks/useGetAllParams';

const InsuranceContent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data: insuranceResponse, isFetching: isPending } = useInsurances();
  const { page, pageSize } = useGetAllParams({ getFacilities: false });

  const insurances = insuranceResponse?.data || [];
  const totalPages = insuranceResponse?.totalPages || 1;
  const total = insuranceResponse?.total || 0;
  const permissionsList = insuranceResponse?.facilityList;
  const hasData = insurances && Object.keys(insurances).length > 0;

  return (
    <div className="flex flex-col">
      <InsurancesHeader
        permissionsList={permissionsList}
        toggleModal={toggleModal}
        total={total}
      />
      <InsuranceDrawners modalState={modalState} toggleModal={toggleModal} />
      <div className="flex items-center border-b border-t border-gray-100 px-6 py-5">
        <Text
          style={TextStyle.BodyBaseLargeSemibold}
          value="Insurance company name"
          className="w-[318px] text-gray-900"
        />
        <Text
          style={TextStyle.BodyBaseLargeSemibold}
          value="Facility Name(s)"
          className="text-gray-900"
        />
      </div>
      {isPending ? (
        <div className="mt-4">
          <Skeleton />
        </div>
      ) : hasData ? (
        <>
          <InsurancesList
            permissionsList={permissionsList}
            insurances={insurances}
            toggleModal={toggleModal}
          />

          <StandalonePagination
            total={total}
            currentPage={page ?? 1}
            totalPages={totalPages}
            pageSize={pageSize ?? 10}
          />
        </>
      ) : (
        <NoData />
      )}
    </div>
  );
};

const InsurancePage = () => (
  <Suspense fallback={<Skeleton />}>
    <InsuranceContent />
  </Suspense>
);

export default InsurancePage;
