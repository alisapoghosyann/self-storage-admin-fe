'use client';
import { useFacilities } from '@/api/facilities/lazy';
import {
  useGetAllFacilitiesFromDB,
  useGetFacilities,
} from '@/api/indexed-db/facilities';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Spinner from '@/app/reusable/spinner';
import { BREADCRUMBS } from '@/constants/header';
import { usePathname } from 'next/navigation';

const withoutFacilityPages = [
  'company-settings',
  'facilities',
  'transactions',
  'payment-dues',
];

const Breadcrumbs = () => {
  const pathname = usePathname();
  const route = pathname.split('/')[2] ?? pathname.split('/')[1];
  const { data: selectedFacilities, isFetching: isFetchingSelected } =
    useGetFacilities();
  const { data: cachedAllFacilities, isFetching } = useGetAllFacilitiesFromDB();
  const shouldFetchFromApi = !cachedAllFacilities?.length && !isFetching;

  const { data, isFetching: isFetchingAll } = useFacilities(
    {
      IsAllData: false,
    },
    shouldFetchFromApi,
  );
  const allFacilities = data?.data || cachedAllFacilities;
  const getFacilityLabel = () => {
    if (
      withoutFacilityPages.includes(route) ||
      !selectedFacilities ||
      selectedFacilities?.length === 0
    ) {
      return '';
    }
    if (selectedFacilities?.length === 1) {
      return `${selectedFacilities[0]?.name} | `;
    }
    if (allFacilities && selectedFacilities?.length === allFacilities?.length) {
      return `All ${allFacilities?.length} facilities | `;
    }

    return `${selectedFacilities?.length} facilities | `;
  };

  return (
    <div className="flex flex-col gap-1">
      {isFetchingSelected || isFetchingAll ? (
        <Spinner />
      ) : (
        <>
          <Text
            style={TextStyle.Header3}
            className="text-gray-900"
            value={BREADCRUMBS[route]?.title}
          />
          <span className="text-xs leading-[19px] text-gray-900">
            {getFacilityLabel()}
            <span className="text-gray-500">
              {BREADCRUMBS[route]?.description}
            </span>
          </span>
        </>
      )}
    </div>
  );
};

export default Breadcrumbs;
