'use client';

import { useEffect } from 'react';
import { BrainDump } from '@/components/modules/compiler/brain-dump';
import { TaskList } from '@/components/modules/compiler/task-list';
import { useStudyStore, Task } from '@/lib/stores/study-store';
import { mockMacroTasks } from '@/lib/mock-data';

export default function DashboardPage() {
  const { macroTasks, addMacroTask } = useStudyStore();

  // Initialize with mock data on first load
  useEffect(() => {
    if (macroTasks.length === 0) {
      mockMacroTasks.forEach((task) => {
        const recursiveTask: Task = {
          id: task.id,
          title: task.title,
          completed: task.completed,
          subTasks: convertSubTasksRecursive(task.subTasks || []),
        };
        addMacroTask(recursiveTask);
      });
    }
  }, []);

  return (
    <div className="p-6 space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Organize your learning with AI-powered task compilation and infinite nested task management.
        </p>
      </div>

      <div className="grid gap-6">
        <BrainDump />
        <TaskList />
      </div>
    </div>
  );
}

// Helper function to recursively convert old task structure to new recursive structure
function convertSubTasksRecursive(subTasks: any[]): Task[] {
  return subTasks.map((subTask) => ({
    id: subTask.id,
    title: subTask.title,
    completed: subTask.completed || false,
    subTasks: subTask.microTasks
      ? subTask.microTasks.map((micro: any) => ({
          id: micro.id,
          title: micro.title,
          completed: micro.completed || false,
          subTasks: [],
        }))
      : [],
  }));
}
