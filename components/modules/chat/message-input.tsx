'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, Send } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function MessageInput({ onSendMessage, isLoading }: MessageInputProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!message.trim()) return;
    onSendMessage(message);
    setMessage('');
  };

  return (
    <div className="flex gap-2 pt-4 border-t border-border">
      <Input
        placeholder="Type your question or doubt..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        className="bg-background text-foreground border-border"
        disabled={isLoading}
      />
      <Button
        variant="outline"
        size="icon"
        title="Voice input (placeholder)"
        disabled={isLoading}
      >
        <Mic className="w-4 h-4" />
      </Button>
      <Button
        onClick={handleSend}
        disabled={!message.trim() || isLoading}
        className="bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Send className="w-4 h-4" />
      </Button>
    </div>
  );
}
