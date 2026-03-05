'use client';

import { useState } from 'react';
import { useFocusStore } from '@/lib/stores/focus-store';
import { Button } from '@/components/ui/button';
import { Play, Pause, Music, Volume2 } from 'lucide-react';

export function MusicPlayer() {
  const { musicPlaying, setMusicPlaying } = useFocusStore();

  const playlists = [
    { id: 1, name: 'Lo-fi Study Beats', duration: '∞' },
    { id: 2, name: 'Classical Focus', duration: '∞' },
    { id: 3, name: 'Deep Focus', duration: '∞' },
  ];

  const [selectedPlaylist, setSelectedPlaylist] = useState(playlists[0]);

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-3">
        <Music className="w-5 h-5 text-primary" />
        <div>
          <p className="font-semibold text-foreground">{selectedPlaylist.name}</p>
          <p className="text-xs text-muted-foreground">Ambient Music</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => setMusicPlaying(!musicPlaying)}
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {musicPlaying ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Playing
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Play
            </>
          )}
        </Button>
        <Button variant="outline" size="icon">
          <Volume2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {playlists.map((playlist) => (
          <button
            key={playlist.id}
            onClick={() => setSelectedPlaylist(playlist)}
            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
              selectedPlaylist.id === playlist.id
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            {playlist.name}
          </button>
        ))}
      </div>
    </div>
  );
}
