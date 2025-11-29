import { PermissionEntry } from '@/types/permissions';
import Cookies from 'js-cookie';
import { create } from 'zustand';

export interface IFacility {
  id: number;
  name: string;
  permissions?: string[];
}

interface IFacilityStore {
  facilityData: IFacility[] | null;
  updateFacility: (facilityData: IFacility[]) => void;
  facilityActionData: IFacility[] | null;
  updateFacilityActionData: (facilityData: IFacility[]) => void;
  updateFacilityWithActions: ({
    action,
    facilities,
    facilitiesWithActions,
  }: {
    action: string;
    facilities: IFacility[];
    facilitiesWithActions: PermissionEntry[];
  }) => void;
}

export const useFacilityStore = create<IFacilityStore>((set) => ({
  facilityData: null,
  updateFacility: (facilityData) => set({ facilityData }),
  facilityActionData: null,
  updateFacilityActionData: (facilityActionData) => set({ facilityActionData }),
  updateFacilityWithActions: ({
    action,
    facilities,
    facilitiesWithActions,
  }) => {
    const isAdmin = Cookies.get('isAdmin') === 'true';

    if (isAdmin) {
      set({ facilityData: facilities });
    } else {
      const availableFacilities = facilities.filter((f: IFacility) => {
        const matchingPermission = facilitiesWithActions.find(
          (perm) => perm.name === f.name,
        );
        return matchingPermission?.permissions.includes(action);
      });

      set({ facilityData: availableFacilities });
    }
  },
}));
