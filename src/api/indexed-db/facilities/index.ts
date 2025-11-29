import {
  InvalidateQueryFilters,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  saveSelectedFacilities as saveFacilitiesToDB,
  getSelectedFacilities as getFacilitiesFromDB,
  clearSelectedFacilities as clearFacilitiesFromDB,
  Facility,
  getAllFacilitiesFromDB,
  saveAllFacilitiesToDB,
} from './service';

const FACILITIES_QUERY_KEY = 'selectedFacilities';
const FACILITIES_ALL_QUERY_KEY = 'allFacilities';

export const useSaveFacilities = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, Facility[]>({
    mutationFn: saveFacilitiesToDB,
    onSuccess: () => {
      queryClient.invalidateQueries([
        FACILITIES_QUERY_KEY,
      ] as InvalidateQueryFilters);
    },
  });
};
export const useGetAllFacilitiesFromDB = () => {
  return useQuery<Facility[] | null, Error>({
    queryKey: [FACILITIES_ALL_QUERY_KEY],
    queryFn: getAllFacilitiesFromDB,
  });
};
export const useSaveAllFacilitiesToDB = () => {
  return useMutation<void, Error, Facility[]>({
    mutationFn: saveAllFacilitiesToDB,
  });
};
export const useGetFacilities = () => {
  return useQuery<Facility[], Error>({
    queryKey: [FACILITIES_QUERY_KEY],
    queryFn: getFacilitiesFromDB,
  });
};

export const useClearFacilities = () => {
  return useMutation<void, Error>({
    mutationFn: clearFacilitiesFromDB,
  });
};
