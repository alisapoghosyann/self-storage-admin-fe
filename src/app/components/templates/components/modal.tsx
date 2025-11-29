'use client';

import { ModalKey, ModalState } from '@/types/data-types/users';
import { useCallback, useEffect, useRef, useState } from 'react';
import CloseIcon from '../../../../assets/icons/close-icon.svg';
import ChevronLeftIcon from '../../../../assets/icons/chevron-left.svg';
import Button from '@/app/elements/button/button';
import TemplateCard from './card';
import AddTemplateCard from './add-template-card';
import { Facility } from '@/api/indexed-db/facilities/service';
import { useTemplateById, useTemplates } from '@/api/templates/get';
import { ITemplateType } from '@/api/templates/interfaces';
import Image from 'next/image';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useTemplateStore } from '@/store/zustand/template';
import { useRouter } from 'next/navigation';
import Spinner from '@/app/reusable/spinner';

interface IModalProps {
  modalState: ModalState;
  onClose: (key: ModalKey, value: boolean) => void;
  onAccept?: () => void;
  onDecline?: () => void;
  modalKey?: ModalKey;
  facilities?: Facility[];
  type: ITemplateType;
}

const Modal = ({
  modalState,
  onClose,
  modalKey = 'create',
  facilities,
  type,
}: IModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { data: facilityData } = useGetFacilities();
  const { updateFacility } = useFacilityStore();
  useEffect(() => {
    if (facilityData) {
      const data = facilityData?.map(({ id, name }) => ({ id, name }));
      updateFacility(data);
    }
  }, [facilityData, updateFacility]);

  const [localFacility, setLocalFacility] = useState('All');
  const [selectedTemplateId, setSelectedATemplateId] = useState<
    number | undefined
  >(undefined);
  const [pageByHeight, setPageByHeight] = useState(1);

  const { data: templateAllData, isPending } = useTemplates({
    page: `${pageByHeight}`,
    pageSize: '8',
    facilityIds: (localFacility === 'All'
      ? facilities
      : [localFacility]) as string[],
    type,
  });

  const { data: singleTemplateData, isPending: isPendingSingle } =
    useTemplateById(selectedTemplateId);
  const handleCloseModal = () => {
    setSelectedATemplateId(undefined);
    onClose(modalKey, false);
  };

  const handleScroll = useCallback(() => {
    if (!listRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;

    if (scrollTop + clientHeight >= scrollHeight - 100 && !isPending) {
      setPageByHeight((prev) => prev + 1);
    }
  }, [isPending]);

  useEffect(() => {
    const listElement = listRef.current;
    if (listElement) {
      listElement.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (listElement) {
        listElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [handleScroll]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        handleCloseModal();
      }
    };

    if (modalState?.create || modalState?.edit) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [modalState, handleCloseModal]);

  if (!facilities || !facilities.length) return null;
  if (!(modalState?.create || modalState?.edit)) return null;

  return (
    <div className="fixed inset-0 z-50 flex w-full items-center justify-center bg-black bg-opacity-50">
      <div
        ref={modalRef}
        className="relative w-[920px] rounded-lg bg-white shadow dark:bg-white"
      >
        {/* Modal header */}
        <div className="flex w-full items-center justify-between rounded-t px-6 pb-4 pt-6">
          <div>
            <h3 className="text-xl font-semibold">Add a New Template</h3>
            <span className="text-sm font-normal text-[#64748B]">
              Choose which template you'd like to have, review it and copy.
            </span>
          </div>
          <button
            type="button"
            className="ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg bg-transparent text-sm text-gray-400 hover:text-gray-900"
            onClick={handleCloseModal}
          >
            <CloseIcon />
          </button>
        </div>
        {!selectedTemplateId && (
          <>
            <div className="mx-6 flex gap-8 overflow-x-auto border-b border-t border-[#E5E7EB] py-4">
              {[{ id: 0, name: 'All' }, ...facilities].map((facility, i) => (
                <button
                  key={`tc_${i}_${facility.name}`}
                  onClick={() => {
                    setLocalFacility(facility.name);
                    setPageByHeight(1);
                  }}
                  className={`text-[#64748B] ${
                    facility.name === localFacility ? 'font-bold' : ''
                  }`}
                >
                  {facility.name}
                </button>
              ))}
            </div>
            <div className="pb-4 pt-6">
              <div className="flex flex-wrap items-center justify-start gap-4 px-6">
                <AddTemplateCard
                  handleSetCreateOptions={() => {
                    useTemplateStore.getState().setTemplate({
                      id: 'new',
                      name: '',
                      type: type, // from props
                      jsonData: null, // or default empty JSON structure
                    });

                    useTemplateStore.getState().markAsDirty();

                    handleCloseModal();
                    router.push('templates/new');
                  }}
                />
                {templateAllData &&
                  templateAllData.data.map((t, i) => (
                    <TemplateCard
                      id={t.id}
                      onClick={() => setSelectedATemplateId(t.id)}
                      key={`tc2_${i}_${t.id}`}
                      templateImage={t.templateImage}
                      type={t.type}
                      name={t.name}
                      updatedAt={t.updatedAt}
                      isDefault={false}
                    />
                  ))}
              </div>
            </div>
          </>
        )}
        {selectedTemplateId && singleTemplateData && (
          <div className="px-6">
            <div className="flex items-center border-t border-[#E5E7EB] pb-6 pt-[18px] text-[#475569]">
              <button
                className="text-gray-400"
                onClick={() => setSelectedATemplateId(undefined)}
              >
                <ChevronLeftIcon />
              </button>
              <span className="mx-1 font-semibold">
                {singleTemplateData?.name}
              </span>
              <span className="ml-1 font-medium">
                {new Date(singleTemplateData.updatedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex h-[456px] w-full items-center overflow-y-scroll rounded-lg border">
              <Image
                src={singleTemplateData.templateImage}
                alt={'Template Image'}
                className="mx-auto mt-[88%] w-full object-contain"
                width={565}
                height={830}
              />
            </div>
          </div>
        )}
        {selectedTemplateId && isPendingSingle && (
          <div className="flex min-h-[522px] items-center justify-center">
            <Spinner size="xl" />
          </div>
        )}
        <div className="flex items-end justify-end rounded-b p-4 md:p-5">
          <div className="flex items-end gap-4">
            <Button
              variant="tertiary-line"
              onClick={handleCloseModal}
              className="ml-auto border-gray-200 px-[28px] py-[13px] text-black"
            >
              Cancel
            </Button>
            {selectedTemplateId && (
              <Button
                variant="primary"
                className="ml-auto px-[28px] py-[13px]"
                disabled={isPendingSingle}
                onClick={() => {
                  if (!singleTemplateData) return;

                  useTemplateStore.getState().setTemplate({
                    id: `duplicate-${singleTemplateData.id}`,
                    name: singleTemplateData.name,
                    type: singleTemplateData.type,
                    jsonData: singleTemplateData.jsonFile,
                  });

                  useTemplateStore.getState().markAsDirty();
                  handleCloseModal();
                  router.push('templates/new');
                }}
              >
                Duplicate Template
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
