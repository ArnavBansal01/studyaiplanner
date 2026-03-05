'use client';

import { useStudyStore, Task } from '@/lib/stores/study-store';
import { ProgressBar } from './progress-bar';
import { MacroTaskItem } from './task-item';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

// Helper function to count all completed tasks recursively
function countCompletedTasks(tasks: Task[]): number {
  return tasks.reduce((count, task) => {
    return count + (task.completed ? 1 : 0) + countCompletedTasks(task.subTasks);
  }, 0);
}

// Helper function to count all tasks recursively
function countAllTasks(tasks: Task[]): number {
  return tasks.reduce((count, task) => {
    return count + 1 + countAllTasks(task.subTasks);
  }, 0);
}

export function TaskList() {
  const { macroTasks, clearAllTasks } = useStudyStore();

  const completedTasks = countCompletedTasks(macroTasks);
  const totalTasks = countAllTasks(macroTasks);

  if (macroTasks.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center space-y-4">
        <p className="text-muted-foreground">No tasks yet. Start with the brain dump above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProgressBar completed={completedTasks} total={totalTasks} />

      <div className="space-y-3">
        {macroTasks.map((task) => (
          <MacroTaskItem key={task.id} task={task} />
        ))}
      </div>

      {macroTasks.length > 0 && (
        <Button
          variant="outline"
          onClick={clearAllTasks}
          className="w-full text-destructive hover:text-destructive"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All Tasks
        </Button>
      )}
    </div>
  );
}
