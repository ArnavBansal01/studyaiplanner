import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FocusState {
  timerMinutes: number;
  timerSeconds: number;
  isRunning: boolean;
  currentQuoteIndex: number;
  musicPlaying: boolean;
  setTimerMinutes: (minutes: number) => void;
  setTimerSeconds: (seconds: number) => void;
  setIsRunning: (running: boolean) => void;
  setCurrentQuoteIndex: (index: number) => void;
  setMusicPlaying: (playing: boolean) => void;
  resetTimer: () => void;
  decrementTimer: () => void;
}

export const useFocusStore = create<FocusState>(
  persist(
    (set) => ({
      timerMinutes: 25,
      timerSeconds: 0,
      isRunning: false,
      currentQuoteIndex: 0,
      musicPlaying: false,
      setTimerMinutes: (minutes) => set({ timerMinutes: minutes }),
      setTimerSeconds: (seconds) => set({ timerSeconds: seconds }),
      setIsRunning: (running) => set({ isRunning: running }),
      setCurrentQuoteIndex: (index) => set({ currentQuoteIndex: index }),
      setMusicPlaying: (playing) => set({ musicPlaying: playing }),
      resetTimer: () => set({ timerMinutes: 25, timerSeconds: 0, isRunning: false }),
      decrementTimer: () =>
        set((state) => {
          if (state.timerSeconds > 0) {
            return { timerSeconds: state.timerSeconds - 1 };
          }
          if (state.timerMinutes > 0) {
            return { timerMinutes: state.timerMinutes - 1, timerSeconds: 59 };
          }
          return { isRunning: false };
        }),
    }),
    {
      name: 'focus-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
