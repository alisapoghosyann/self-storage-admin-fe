import { FC, useState } from 'react';
import Accordion from '@/app/reusable/accordion';
import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/app/reusable/table/data-table';
import Tag from '@/app/elements/tags/tag';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import Cookies from 'js-cookie';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import {
  Insurance,
  InsuranceData,
  InsuranceTier,
} from '@/types/data-types/insurance';
import { addParams } from '@/helpers/add-id-params';
import { useSearchParams } from 'next/navigation';

import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';

interface UnitDimensionsFacility {
  facility: { id: number };
}
interface IgetFacilitiesWithEditPermission {
  facilityInsuranceCompanies: UnitDimensionsFacility[];
  hasMoreFacilities: boolean;
  inUse?: boolean;
}
import { useUpdateInsurance } from '@/api/insurance/update';
import { toast } from 'react-toastify';
import EllipsisTooltip from '@/app/reusable/elipsis-with-tooltip';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';
import { PermissionEntry } from '@/types/permissions';
import getCurrency from '@/helpers/getCurrency';

interface InsurancesListProps {
  insurances: Insurance[];
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
  permissionsList?: PermissionEntry[];
}

const InsurancesList: FC<InsurancesListProps> = ({
  insurances,
  toggleModal,
  permissionsList,
}) => {
  const searchParams = useSearchParams();
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();
  const currencyValue = getCurrency();

  const [defaultInsuranceId, setDefaultInsuranceId] = useState<
    number | boolean
  >(false);

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = row.facilityInsuranceCompanies.map(
      (item: { facility: { id: number } }) => String(item.facility.id),
    );
    const result = hasPermissionForAllFacilities({
      action: `Insurance ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Insurance',
      inUse: row.inUse,
    });
    return result;
  };

  const handleInsuranceAction = ({
    row,
    action,
  }: {
    row: Insurance;
    action: 'delete' | 'edit';
  }) => {
    const result = getFacilitiesWithPermission(
      row as IgetFacilitiesWithEditPermission,
      action as string,
    );
    if (result === 'full access') {
      addParams(String(row.id) || '', searchParams);
      toggleModal(action, true);
    }
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'coverageAmount',
      header: 'Coverage Amount',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[290px]',
      },
      cell: ({ row }) => {
        const data = (row.original as InsuranceTier).coverageAmount;
        return `${currencyValue}${data.toLocaleString()}`;
      },
    },
    {
      accessorKey: 'premiumAmount',
      header: 'Premium Amount',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[500px]',
      },
      cell: ({ row }) => {
        const data = (row.original as InsuranceTier).premiumAmount;
        return `${currencyValue}${data.toLocaleString()}`;
      },
    },
  ];
  const { mutateAsync: updateInsurance } = useUpdateInsurance();

  const selectItems: {
    [key: string]: { onClick: (row: Insurance) => void };
  } = {
    Delete: {
      onClick: (row) => {
        handleInsuranceAction({
          row,
          action: 'delete',
        });
      },
    },
    Edit: {
      onClick: (row) => {
        handleInsuranceAction({
          row,
          action: 'edit',
        });
      },
    },
    'Set As Default': {
      onClick: async (row) => {
        const data: InsuranceData = {
          facilityIds: [],
          name: row.name as string,
          isCompanyDefault: true,
          tiers: row.insuranceCompanyTiers,
        };
        try {
          await updateInsurance({ id: String(row.id), data });
          setDefaultInsuranceId(row.id);
        } catch {
          toast.error('Something went wrong. Please try again later.');
        }
      },
    },
    'Remove Default': {
      onClick: async (row) => {
        const data: InsuranceData = {
          facilityIds: [],
          name: row.name as string,
          isCompanyDefault: false,
          tiers: row.insuranceCompanyTiers,
        };
        try {
          await updateInsurance({ id: String(row.id), data });
          setDefaultInsuranceId(true);
        } catch {
          toast.error('Something went wrong. Please try again later.');
        }
      },
    },
  };
  const companyName = Cookies.get('companyName');

  return (
    <div className="mt-4 space-y-4">
      {insurances.map((insurance) => {
        const facilityNames = insurance.facilityInsuranceCompanies
          .filter((fic) => fic.facility !== null)
          .map((fic) => fic.facility?.name)
          .join(', ');

        const items = [
          { title: 'Edit' },
          (
            !defaultInsuranceId
              ? insurance.isCompanyDefault
              : defaultInsuranceId === insurance.id
          )
            ? { title: 'Remove Default' }
            : { title: 'Set As Default' },
          { title: 'Delete' },
        ];

        return (
          <Accordion
            key={insurance.id}
            hoverArrowStyles="bg-white"
            classNameForButton="bg-gray-50 py-2 rounded-b-none items-center"
            title={
              <div className="flex h-[48px] w-full items-center justify-between">
                <div className="flex items-center">
                  <div className="flex w-[318px] items-center">
                    {insurance.name.length > 33 ? (
                      <EllipsisTooltip
                        text={insurance.name}
                        className="w-72 cursor-pointer"
                      />
                    ) : (
                      <Text
                        value={insurance.name}
                        style={TextStyle.BodyBaseLargeMedium}
                        className="w-[318px] truncate text-gray-500"
                      />
                    )}
                  </div>
                  <div>
                    {facilityNames.length > 33 ? (
                      <EllipsisTooltip
                        text={getFacilitiesName(
                          insurance.facilityInsuranceCompanies,
                          insurance.hasMoreFacilities,
                        )}
                        className="w-[400px] cursor-pointer"
                      />
                    ) : (
                      <Text
                        value={getFacilitiesName(
                          insurance.facilityInsuranceCompanies,
                          insurance.hasMoreFacilities,
                        )}
                        style={TextStyle.BodyBaseLargeMedium}
                        className="text-gray-500"
                      />
                    )}
                  </div>
                </div>
                <div
                  className="mr-5 flex items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {(
                    !!defaultInsuranceId
                      ? defaultInsuranceId === insurance.id
                      : insurance.isCompanyDefault
                  ) ? (
                    <Tooltip
                      message={`This is the default Insurance company for ${companyName}.`}
                      tooltipClassName="w-[275px]"
                      textClassName="text-xs/[20px] font-medium"
                    >
                      <Tag className="mr-2 rounded-[30px]">Default</Tag>
                    </Tooltip>
                  ) : null}
                  <Dropdown
                    btnClassName="flex justify-end w-full"
                    onClick={(title) => selectItems[title].onClick(insurance)}
                    items={items}
                    poper={
                      <div className="justify-self-end rounded-xl p-3 hover:bg-white">
                        <ActionIcon />
                      </div>
                    }
                  />
                </div>
              </div>
            }
          >
            <DataTable
              columns={columns}
              data={insurance.insuranceCompanyTiers}
              tableClassName="w-[637px]"
            />
          </Accordion>
        );
      })}
    </div>
  );
};

export default InsurancesList;
