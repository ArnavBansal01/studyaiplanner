import { MacroTask } from './stores/study-store';
import { Concept } from './stores/visual-learning-store';
import { ChatMessage } from './stores/chat-store';

export const mockMacroTasks: MacroTask[] = [
  {
    id: '1',
    title: 'Learn React Fundamentals',
    completed: false,
    subTasks: [
      {
        id: '1-1',
        title: 'Understanding Components',
        completed: true,
        microTasks: [
          { id: '1-1-1', title: 'Functional vs Class Components', completed: true },
          { id: '1-1-2', title: 'Props and State', completed: true },
          { id: '1-1-3', title: 'Lifecycle Methods', completed: false },
        ],
      },
      {
        id: '1-2',
        title: 'Hooks Deep Dive',
        completed: false,
        microTasks: [
          { id: '1-2-1', title: 'useState Hook', completed: true },
          { id: '1-2-2', title: 'useEffect Hook', completed: false },
          { id: '1-2-3', title: 'Custom Hooks', completed: false },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Master TypeScript',
    completed: false,
    subTasks: [
      {
        id: '2-1',
        title: 'Type Basics',
        completed: false,
        microTasks: [
          { id: '2-1-1', title: 'Primitive Types', completed: false },
          { id: '2-1-2', title: 'Interfaces and Types', completed: false },
          { id: '2-1-3', title: 'Generics', completed: false },
        ],
      },
    ],
  },
];

export const mockConcepts: Concept[] = [
  {
    id: 'c1',
    title: 'Photosynthesis',
    explanation: `Photosynthesis is a biochemical process where plants convert light energy into chemical energy stored in glucose molecules.

**Key Steps:**
- Light-dependent reactions occur in the thylakoid membrane
- Light-independent reactions (Calvin Cycle) occur in the stroma
- Water molecules are split, releasing oxygen as a byproduct
- Glucose is produced from carbon dioxide

**Importance:**
- Produces oxygen for cellular respiration
- Creates glucose for plant growth
- Foundation of most food chains on Earth`,
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=400&fit=crop',
    isBookmarked: false,
  },
  {
    id: 'c2',
    title: 'Mitochondria Function',
    explanation: `Mitochondria is often called the "powerhouse of the cell" because it produces ATP through cellular respiration.

**Structure:**
- Double membrane (outer and inner)
- Contains cristae (folds in inner membrane)
- Houses its own DNA and ribosomes

**Function:**
- Oxidizes glucose to produce ATP
- Regulates cellular calcium
- Participates in cell signaling
- Involved in programmed cell death`,
    imageUrl: 'https://images.unsplash.com/photo-1535720539519-efeed376f5e7?w=500&h=400&fit=crop',
    isBookmarked: false,
  },
];

export const mockDoubtBotMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'bot',
    content: 'Hello! I\'m your Doubt Bot. I\'m here to help clarify any doubts or concepts you\'re struggling with. What would you like to understand better?',
    timestamp: Date.now() - 5000,
  },
];

export const mockConsultantMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'bot',
    content: 'Hi! I\'m your Study Consultant. I can help you create effective study plans, manage your time, and optimize your learning strategy. How can I assist you today?',
    timestamp: Date.now() - 5000,
  },
];

export const motivationalQuotes = [
  'The only way to do great work is to love what you do. - Steve Jobs',
  'Success is not final, failure is not fatal. - Winston Churchill',
  'Education is the most powerful weapon which you can use to change the world. - Nelson Mandela',
  'The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt',
  'It is during our darkest moments that we must focus to see the light. - Aristotle',
  'The only impossible journey is the one you never begin. - Tony Robbins',
  'Knowledge is power. - Francis Bacon',
  'The way to get started is to quit talking and begin doing. - Walt Disney',
  'Do not watch the clock; do what it does. Keep going. - Sam Levenson',
  'The expert in anything was once a beginner. - Helen Hayes',
];
