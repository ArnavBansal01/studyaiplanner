import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Module = 'dashboard' | 'visual-learning' | 'doubt-bot' | 'consultant' | 'focus-room' | 'settings';

interface AppState {
  currentModule: Module;
  sidebarOpen: boolean;
  setCurrentModule: (module: Module) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>(
  persist(
    (set) => ({
      currentModule: 'dashboard',
      sidebarOpen: true,
      setCurrentModule: (module) => set({ currentModule: module }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'app-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
