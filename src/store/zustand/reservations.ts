import { create } from 'zustand';

interface IReservationStore {
  isDisabled: boolean;
  setIsDisabled: (value: boolean) => void;
  isPendingShown: boolean;
  setIsPendingShown: (value: boolean) => void;
}

export const useReservationStore = create<IReservationStore>((set) => ({
  isDisabled: false,
  setIsDisabled: (value) => set({ isDisabled: value }),
  isPendingShown: false,
  setIsPendingShown: (value) => set({ isPendingShown: value }),
}));
