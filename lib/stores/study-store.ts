import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  subTasks: Task[];
}

export type MacroTask = Task;
export type SubTask = Task;
export type MicroTask = Task;

interface StudyState {
  brainDump: string;
  macroTasks: Task[];
  setBrainDump: (text: string) => void;
  addMacroTask: (task: Task) => void;
  addSubTask: (taskPath: string[], subTask: Task) => void;
  updateTask: (taskPath: string[], updates: Partial<Task>) => void;
  deleteTask: (taskPath: string[]) => void;
  toggleTask: (taskPath: string[]) => void;
  clearAllTasks: () => void;
}

// Helper function to navigate and update nested tasks
function updateTaskAtPath(tasks: Task[], path: string[], update: (task: Task) => Task): Task[] {
  if (path.length === 0) return tasks;
  
  return tasks.map((task) => {
    if (task.id === path[0]) {
      if (path.length === 1) {
        return update(task);
      }
      return {
        ...task,
        subTasks: updateTaskAtPath(task.subTasks, path.slice(1), update),
      };
    }
    return task;
  });
}

export const useStudyStore = create<StudyState>(
  persist(
    (set) => ({
      brainDump: '',
      macroTasks: [],
      setBrainDump: (text) => set({ brainDump: text }),
      addMacroTask: (task) =>
        set((state) => ({
          macroTasks: [...state.macroTasks, task],
        })),
      addSubTask: (taskPath, subTask) =>
        set((state) => ({
          macroTasks: updateTaskAtPath(state.macroTasks, taskPath, (task) => ({
            ...task,
            subTasks: [...task.subTasks, subTask],
          })),
        })),
      updateTask: (taskPath, updates) =>
        set((state) => ({
          macroTasks: updateTaskAtPath(state.macroTasks, taskPath, (task) => ({
            ...task,
            ...updates,
          })),
        })),
      deleteTask: (taskPath) =>
        set((state) => {
          if (taskPath.length === 1) {
            return {
              macroTasks: state.macroTasks.filter((t) => t.id !== taskPath[0]),
            };
          }
          return {
            macroTasks: updateTaskAtPath(
              state.macroTasks,
              taskPath.slice(0, -1),
              (task) => ({
                ...task,
                subTasks: task.subTasks.filter((sub) => sub.id !== taskPath[taskPath.length - 1]),
              })
            ),
          };
        }),
      toggleTask: (taskPath) =>
        set((state) => ({
          macroTasks: updateTaskAtPath(state.macroTasks, taskPath, (task) => ({
            ...task,
            completed: !task.completed,
          })),
        })),
      clearAllTasks: () => set({ macroTasks: [], brainDump: '' }),
    }),
    {
      name: 'study-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
);
