'use client';

import { useState } from 'react';
import { useStudyStore } from '@/lib/stores/study-store';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles } from 'lucide-react';

export function BrainDump() {
  const { brainDump, setBrainDump, addMacroTask } = useStudyStore();
  const [isCompiling, setIsCompiling] = useState(false);

  const handleCompile = async () => {
    if (!brainDump.trim()) return;

    setIsCompiling(true);

    // Simulate AI compilation delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simple parsing: split by newlines and create tasks
    const lines = brainDump
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length > 0) {
      const newMacroTask = {
        id: Date.now().toString(),
        title: lines[0],
        completed: false,
        subTasks: lines.slice(1).map((line, idx) => ({
          id: `${Date.now()}-${idx}`,
          title: line,
          completed: false,
          microTasks: [],
        })),
      };

      addMacroTask(newMacroTask);
      setBrainDump('');
    }

    setIsCompiling(false);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Brain Dump</h2>
        <p className="text-sm text-muted-foreground">
          Write your raw thoughts, topics to study, or anything on your mind. We'll organize it into structured tasks.
        </p>
      </div>

      <Textarea
        placeholder="Write your thoughts here... e.g., Learn React hooks&#10;Practice useEffect patterns&#10;Build a todo app&#10;Study TypeScript generics"
        value={brainDump}
        onChange={(e) => setBrainDump(e.target.value)}
        className="min-h-[150px] bg-background text-foreground border-border"
      />

      <Button
        onClick={handleCompile}
        disabled={!brainDump.trim() || isCompiling}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        {isCompiling ? 'Compiling...' : 'Compile to Tasks'}
      </Button>
    </div>
  );
}
