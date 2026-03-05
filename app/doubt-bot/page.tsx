'use client';

import { useEffect } from 'react';
import { ChatInterface } from '@/components/modules/chat/chat-interface';
import { useChatStore } from '@/lib/stores/chat-store';
import { mockDoubtBotMessages } from '@/lib/mock-data';

export default function DoubtBotPage() {
  const { doubtBotConversation, addMessageToDoubtBot } = useChatStore();

  useEffect(() => {
    if (doubtBotConversation.messages.length === 0) {
      mockDoubtBotMessages.forEach((msg) => addMessageToDoubtBot(msg));
    }
  }, []);

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Doubt Bot</h1>
        <p className="text-muted-foreground">
          Your AI-powered assistant for clarifying doubts and explaining difficult concepts.
        </p>
      </div>

      <ChatInterface
        botType="doubt-bot"
        title="Ask Your Doubts"
        description="I'm here to clarify any concept you're struggling with. Be specific for better explanations."
      />
    </div>
  );
}
