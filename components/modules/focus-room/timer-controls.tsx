'use client';

import { useEffect, useState } from 'react';
import { useFocusStore } from '@/lib/stores/focus-store';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function TimerControls() {
  const { isRunning, setIsRunning, resetTimer, decrementTimer } = useFocusStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isRunning || !mounted) return;

    const interval = setInterval(() => {
      decrementTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, decrementTimer, mounted]);

  if (!mounted) {
    return <div className="flex justify-center gap-4 py-6" />;
  }

  return (
    <div className="flex justify-center gap-4 py-6">
      <Button
        onClick={() => setIsRunning(!isRunning)}
        className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 w-14 rounded-full p-0"
      >
        {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
      </Button>
      <Button
        onClick={resetTimer}
        variant="outline"
        className="h-14 w-14 rounded-full p-0"
      >
        <RotateCcw className="w-6 h-6" />
      </Button>
    </div>
  );
}
