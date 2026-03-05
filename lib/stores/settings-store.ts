import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  enableTTS: boolean;
  enableSTT: boolean;
  enableNotifications: boolean;
  fontSize: 'small' | 'medium' | 'large';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setEnableTTS: (enabled: boolean) => void;
  setEnableSTT: (enabled: boolean) => void;
  setEnableNotifications: (enabled: boolean) => void;
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
}

export const useSettingsStore = create<SettingsState>(
  persist(
    (set) => ({
      theme: 'system',
      enableTTS: false,
      enableSTT: false,
      enableNotifications: true,
      fontSize: 'medium',
      setTheme: (theme) => set({ theme }),
      setEnableTTS: (enabled) => set({ enableTTS: enabled }),
      setEnableSTT: (enabled) => set({ enableSTT: enabled }),
      setEnableNotifications: (enabled) => set({ enableNotifications: enabled }),
      setFontSize: (size) => set({ fontSize: size }),
    }),
    {
      name: 'settings-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
