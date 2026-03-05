'use client';

import { useFocusStore } from '@/lib/stores/focus-store';

export function Timer() {
  const { timerMinutes, timerSeconds } = useFocusStore();

  const displayMinutes = String(timerMinutes).padStart(2, '0');
  const displaySeconds = String(timerSeconds).padStart(2, '0');

  return (
    <div className="text-center space-y-4">
      <div className="text-8xl font-bold font-mono text-primary tracking-tight">
        {displayMinutes}:{displaySeconds}
      </div>
      <p className="text-lg text-muted-foreground">Pomodoro Timer</p>
    </div>
  );
}
