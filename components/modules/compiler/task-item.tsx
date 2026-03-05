'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown, ChevronUp, Plus, Trash2, Sparkles, Youtube } from 'lucide-react';
import { useStudyStore, Task } from '@/lib/stores/study-store';

interface TaskItemProps {
  task: Task;
  taskPath: string[];
  depth: number;
}

export function TaskItem({ task, taskPath, depth }: TaskItemProps) {
  const [expanded, setExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const { toggleTask, deleteTask, addSubTask, updateTask } = useStudyStore();

  const hasSubTasks = task.subTasks.length > 0;
  const completedSubTasks = task.subTasks.filter((sub) => sub.completed).length;

  const handleAddSubTask = () => {
    const newSubTask: Task = {
      id: Date.now().toString(),
      title: 'New task',
      completed: false,
      subTasks: [],
    };
    addSubTask(taskPath, newSubTask);
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      updateTask(taskPath, { title: editTitle.trim() });
      setIsEditing(false);
    }
  };

  const handleBreakdownFurther = () => {
    const newSubTask: Task = {
      id: Date.now().toString(),
      title: 'Breakdown of: ' + task.title,
      completed: false,
      subTasks: [],
    };
    addSubTask(taskPath, newSubTask);
  };

  const indentClass = depth === 0 ? 'pl-0' : `pl-${Math.min(depth * 6, 48)}`;
  const containerClass = depth === 0 ? 'bg-card border border-border rounded-lg p-4' : '';

  return (
    <div className={`space-y-1 ${containerClass}`}>
      <div
        className={`flex items-center gap-2 pr-2 py-2 hover:bg-muted/30 rounded group transition-colors ${
          depth === 0 ? '' : indentClass
        }`}
      >
        {/* Expand/Collapse */}
        {hasSubTasks && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-muted rounded transition-colors"
            title={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>
        )}
        {!hasSubTasks && <div className="w-6" />}

        {/* Checkbox */}
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => toggleTask(taskPath)}
        />

        {/* Title - Editable */}
        {isEditing ? (
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveEdit();
              if (e.key === 'Escape') setIsEditing(false);
            }}
            autoFocus
            className="flex-1 h-8 text-sm"
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            className={`flex-1 cursor-pointer hover:bg-muted/30 px-2 py-1 rounded transition-colors ${
              task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
            } ${depth === 0 ? 'font-semibold' : 'text-sm'}`}
          >
            {task.title}
          </span>
        )}

        {/* Progress indicator for parent tasks */}
        {hasSubTasks && (
          <span className={`text-xs text-muted-foreground ${depth === 0 ? '' : 'text-xs'}`}>
            {completedSubTasks}/{task.subTasks.length}
          </span>
        )}

        {/* Breakdown Further (Sparkle) Icon */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBreakdownFurther}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          title="Breakdown further"
        >
          <Sparkles className="w-4 h-4 text-primary" />
        </Button>

        {/* YouTube Icon */}
        <Button
          variant="ghost"
          size="sm"
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          title="Find on YouTube"
        >
          <Youtube className="w-4 h-4 text-red-500" />
        </Button>

        {/* Delete */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => deleteTask(taskPath)}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          title="Delete task"
        >
          <Trash2 className="w-4 h-4 text-destructive" />
        </Button>
      </div>

      {/* Recursive Sub-tasks */}
      {expanded && hasSubTasks && (
        <div className="space-y-0">
          {task.subTasks.map((subTask) => (
            <TaskItem
              key={subTask.id}
              task={subTask}
              taskPath={[...taskPath, subTask.id]}
              depth={depth + 1}
            />
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleAddSubTask}
            className={`w-full justify-start text-muted-foreground hover:text-foreground ml-${Math.min((depth + 1) * 6, 48)} ${
              depth === 0 ? '' : 'text-xs'
            }`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      )}

      {/* Add first sub-task button for empty parents */}
      {expanded && !hasSubTasks && depth === 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleAddSubTask}
          className="w-full mt-2"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Sub Task
        </Button>
      )}
    </div>
  );
}

export function MacroTaskItem({ task, onDeleteMacro }: { task: Task; onDeleteMacro?: () => void }) {
  return <TaskItem task={task} taskPath={[task.id]} depth={0} />;
}
