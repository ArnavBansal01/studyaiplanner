import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Concept {
  id: string;
  title: string;
  explanation: string;
  imageUrl: string;
  isBookmarked: boolean;
}

interface VisualLearningState {
  searchHistory: string[];
  bookmarkedConcepts: Concept[];
  currentConcept: Concept | null;
  addToSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  addBookmark: (concept: Concept) => void;
  removeBookmark: (id: string) => void;
  setCurrentConcept: (concept: Concept | null) => void;
}

export const useVisualLearningStore = create<VisualLearningState>(
  persist(
    (set) => ({
      searchHistory: [],
      bookmarkedConcepts: [],
      currentConcept: null,
      addToSearchHistory: (query) =>
        set((state) => {
          const filtered = state.searchHistory.filter((q) => q !== query);
          return { searchHistory: [query, ...filtered].slice(0, 20) };
        }),
      clearSearchHistory: () => set({ searchHistory: [] }),
      addBookmark: (concept) =>
        set((state) => {
          const exists = state.bookmarkedConcepts.some((c) => c.id === concept.id);
          if (exists) return state;
          return {
            bookmarkedConcepts: [...state.bookmarkedConcepts, { ...concept, isBookmarked: true }],
          };
        }),
      removeBookmark: (id) =>
        set((state) => ({
          bookmarkedConcepts: state.bookmarkedConcepts.filter((c) => c.id !== id),
        })),
      setCurrentConcept: (concept) => set({ currentConcept: concept }),
    }),
    {
      name: 'visual-learning-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
