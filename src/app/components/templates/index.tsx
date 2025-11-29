'use client';
import React, { useEffect } from 'react';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import TemplateCard from './components/card';
import { ITemplateType } from '@/api/templates/interfaces';
import { useTemplates } from '@/api/templates/get';
import { useSearchParams } from 'next/navigation';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import Spinner from '@/app/reusable/spinner';
import AddTemplateCard from './components/add-template-card';
import Modal from './components/modal';
import { useFacilityStore } from '@/store/zustand/facility';
import { useChangeDefaultTemplate } from '@/api/templates/setDefault';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import Delete from '@/app/reusable/delete-content';
import { useDeleteTemplate } from '@/api/templates/delete';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';

interface ITemplateNode {
  children?: ITemplateNode[];
  direction?: 'ltr' | 'rtl' | null;
  format?: string;
  indent?: number;
  type: string;
  textFormat?: number;
  textStyle?: string;
}

export interface ITemplateData {
  root: ITemplateNode;
  version?: number;
}

export interface IEditorTemplate {
  jsonData?: ITemplateData;
  name: string;
  facilityTemplates: { id: number; name: string }[];
  variables: string[];
  type: ITemplateType;
}

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const queryClient = useQueryClient();
  const { data: facilityData } = useGetFacilities();
  const { updateFacility } = useFacilityStore();
  const { mutateAsync: deleteMutateAsync } = useDeleteTemplate();
  useEffect(() => {
    if (facilityData) {
      const data = facilityData?.map(({ id, name }) => ({ id, name }));
      updateFacility(data);
    }
  }, [facilityData, updateFacility]);

  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const pageSize = searchParams.get('pageSize') || '10';
  const name = searchParams.get('name') || undefined;
  const facility = searchParams.get('tab') || '';
  const type = (searchParams.get('type') as ITemplateType) || 'agreement';
  const { data: facilities } = useGetFacilities() || [];
  const { mutateAsync: changeDefaultTemplate, isPending: isPendingDefault } =
    useChangeDefaultTemplate() || [];
  const tabs = facilities?.flatMap(({ id }) => id) || [];
  const {
    data: templateAllData,
    isPending,
    isRefetching,
    refetch,
  } = useTemplates({
    page,
    pageSize,
    name,
    facilityIds: facility ? [facility] : tabs,
    type,
  });

  const handleSetDefault = async (type: ITemplateType, templateId: number) => {
    await changeDefaultTemplate({ data: { type }, templateId });
    refetch();
  };

  const closeModal = () => {
    toggleModal('delete', false);
    closeDrawner({ searchParams });
  };

  const handleDelete = async () => {
    const id = searchParams.get('id');
    if (id) {
      try {
        await deleteMutateAsync(id);
        toggleModal('delete', false);
        toast.success('Template deleted successfully');
        await queryClient.invalidateQueries([
          'templates',
        ] as InvalidateQueryFilters);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError?.response?.data?.message ||
            axiosError.message ||
            'An unknown error occurred',
        );
      }
    }
  };

  return (
    <>
      <div className="flex min-h-[800px] items-start rounded-2xl bg-white p-6 shadow-md">
        {(isPending || isRefetching || isPendingDefault) && (
          <div className="flex h-[760px] w-full items-center justify-center">
            <Spinner size="xl" />
          </div>
        )}
        {!(isPending || isRefetching || isPendingDefault) && (
          <div className="overflox-scroll flex w-full flex-wrap gap-4">
            <AddTemplateCard toggleModal={toggleModal} />
            {templateAllData &&
              templateAllData.data.map((t) => (
                <TemplateCard
                  id={t.id}
                  fromHome={true}
                  key={`${t.id}`}
                  templateImage={t.templateImage}
                  name={t.name}
                  type={t.type}
                  updatedAt={t.updatedAt}
                  isDefault={t.isDefault}
                  handleSetDefault={handleSetDefault}
                  toggleModal={toggleModal}
                />
              ))}
          </div>
        )}
      </div>
      <Modal
        modalState={modalState}
        onClose={() => toggleModal('create', false)}
        type={type}
        modalKey="create"
        facilities={facilities}
      />
      <Drawner
        type="modal"
        value="Delete Template"
        onClose={closeModal}
        isOpen={modalState.delete}
        classNameForChildren="mt-4"
      >
        <Delete
          isPending={isPending}
          onClick={handleDelete}
          onClose={closeModal}
          canDelete={true}
          alert="Are you sure you want to delete this template?"
        />
      </Drawner>
      {isPending ? <Skeleton /> : null}
    </>
  );
};

const TemplatesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default TemplatesPage;
