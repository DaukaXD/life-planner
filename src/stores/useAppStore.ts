import { create } from 'zustand';
import type { MainTab, OverlayScreen } from '../types/models';
import { format } from 'date-fns';

interface AppState {
  activeTab: MainTab;
  activeOverlay: OverlayScreen;
  quickAddOpen: boolean;
  selectedDate: string;
  setActiveTab: (tab: MainTab) => void;
  openOverlay: (overlay: OverlayScreen) => void;
  closeOverlay: () => void;
  setQuickAddOpen: (open: boolean) => void;
  setSelectedDate: (date: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'day',
  activeOverlay: 'none',
  quickAddOpen: false,
  selectedDate: format(new Date(), 'yyyy-MM-dd'),
  setActiveTab: (tab) => set({ activeTab: tab, activeOverlay: 'none' }),
  openOverlay: (overlay) => set({ activeOverlay: overlay }),
  closeOverlay: () => set({ activeOverlay: 'none' }),
  setQuickAddOpen: (open) => set({ quickAddOpen: open }),
  setSelectedDate: (date) => set({ selectedDate: date }),
}));