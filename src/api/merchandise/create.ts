import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_MERCHANDISE } from './path';
import Cookies from 'js-cookie';
import { IFacilityData } from '@/types/data-types/merchandise';

export interface IMerchandiseData {
  name: string;
  merchandiseImage: File[] | string;
  facilityData: IFacilityData[];
}

export const createMerchandise = async (data: IMerchandiseData) => {
  const companyId = Cookies.get('companyId') ?? '';

  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('merchandiseImage', data.merchandiseImage[0]);

  if (data.facilityData) {
    formData.append('facilityData', JSON.stringify(data.facilityData));
  }

  const result = await API.post(
    `${PATH_MERCHANDISE}/create/${companyId}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      params: {
        facilityIds: data.facilityData.map((facility) =>
          Number(facility.facilityId),
        ),
      },
    },
  );
  return result;
};

export const useCreateMerchandise = () => {
  return useMutation({
    mutationFn: (data: IMerchandiseData) => createMerchandise(data),
  });
};
