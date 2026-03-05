import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
}

interface ChatConversation {
  messages: ChatMessage[];
}

interface ChatState {
  doubtBotConversation: ChatConversation;
  consultantConversation: ChatConversation;
  addMessageToDoubtBot: (message: ChatMessage) => void;
  addMessageToConsultant: (message: ChatMessage) => void;
  clearDoubtBotConversation: () => void;
  clearConsultantConversation: () => void;
}

export const useChatStore = create<ChatState>(
  persist(
    (set) => ({
      doubtBotConversation: { messages: [] },
      consultantConversation: { messages: [] },
      addMessageToDoubtBot: (message) =>
        set((state) => ({
          doubtBotConversation: {
            messages: [...state.doubtBotConversation.messages, message],
          },
        })),
      addMessageToConsultant: (message) =>
        set((state) => ({
          consultantConversation: {
            messages: [...state.consultantConversation.messages, message],
          },
        })),
      clearDoubtBotConversation: () =>
        set({
          doubtBotConversation: { messages: [] },
        }),
      clearConsultantConversation: () =>
        set({
          consultantConversation: { messages: [] },
        }),
    }),
    {
      name: 'chat-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
