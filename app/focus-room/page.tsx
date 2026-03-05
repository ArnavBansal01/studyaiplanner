'use client';

import { Timer } from '@/components/modules/focus-room/timer';
import { TimerControls } from '@/components/modules/focus-room/timer-controls';
import { MotivationalQuote } from '@/components/modules/focus-room/motivational-quote';
import { MusicPlayer } from '@/components/modules/focus-room/music-player';

export default function FocusRoomPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-12">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Focus Room</h1>
          <p className="text-muted-foreground">
            Distraction-free environment for deep work and focused studying
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-12">
          <Timer />
          <TimerControls />
        </div>

        <MotivationalQuote />

        <div className="grid md:grid-cols-2 gap-6">
          <MusicPlayer />
          <div className="bg-card border border-border rounded-lg p-6 text-center space-y-4">
            <p className="font-semibold text-foreground">Focus Tips</p>
            <ul className="text-sm text-muted-foreground space-y-2 text-left">
              <li>• Set clear study goals before starting</li>
              <li>• Silence notifications and close distracting tabs</li>
              <li>• Take notes while studying</li>
              <li>• Take breaks between sessions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
