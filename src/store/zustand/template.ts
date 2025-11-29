import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ITemplateType } from '@/api/templates/interfaces';
import { optimizedStorage } from '../indexDb/json.storage';
import { ITemplateData } from '@/app/components/templates';
import { Facility } from '@/api/indexed-db/facilities/service';

interface TemplateState {
  currentTemplate: {
    id: string | null;
    jsonData: ITemplateData | null;
    name: string;
    type: ITemplateType;
    facilityIds: { value: number; label: string }[] | Facility[];
    isDirty: boolean;
  };
  setTemplate: (data: Partial<TemplateState['currentTemplate']>) => void;
  clearTemplate: () => void;
  markAsDirty: () => void;
}

export const useTemplateStore = create<TemplateState>()(
  persist(
    (set) => ({
      currentTemplate: {
        id: null,
        jsonData: null,
        name: '',
        type: 'agreement',
        isDirty: false,
        facilityIds: [],
      },
      setTemplate: (data) => {
        set((state) => ({
          currentTemplate: { ...state.currentTemplate, ...data },
        }));
      },
      clearTemplate: () => {
        set({
          currentTemplate: {
            id: null,
            jsonData: null,
            name: '',
            type: 'agreement',
            isDirty: false,
            facilityIds: [],
          },
        });
      },
      markAsDirty: () => {
        set((state) => ({
          currentTemplate: { ...state.currentTemplate, isDirty: true },
        }));
      },
    }),
    {
      name: 'template-storage',
      storage: createJSONStorage(() => optimizedStorage),
    },
  ),
);
