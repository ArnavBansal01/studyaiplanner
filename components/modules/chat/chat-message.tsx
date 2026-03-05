'use client';

import { ChatMessage as ChatMessageType } from '@/lib/stores/chat-store';
import { Brain, MessageCircle } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
  botType: 'doubt-bot' | 'consultant';
}

export function ChatMessage({ message, botType }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isBotDoubts = botType === 'doubt-bot';
  const BotIcon = isBotDoubts ? Brain : MessageCircle;
  const botColor = isBotDoubts
    ? 'bg-primary text-primary-foreground'
    : 'bg-secondary text-secondary-foreground';

  return (
    <div className={`flex gap-3 mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className={`${botColor} rounded-full p-2 flex-shrink-0 h-8 w-8 flex items-center justify-center`}>
          <BotIcon className="w-4 h-4" />
        </div>
      )}

      <div
        className={`max-w-xs lg:max-w-md rounded-lg px-4 py-2 text-sm ${
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-none'
            : isBotDoubts
              ? 'bg-muted text-foreground rounded-bl-none'
              : 'bg-card border border-border text-foreground rounded-bl-none'
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
