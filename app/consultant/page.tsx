'use client';

import { useEffect } from 'react';
import { ChatInterface } from '@/components/modules/chat/chat-interface';
import { useChatStore } from '@/lib/stores/chat-store';
import { mockConsultantMessages } from '@/lib/mock-data';

export default function ConsultantPage() {
  const { consultantConversation, addMessageToConsultant } = useChatStore();

  useEffect(() => {
    if (consultantConversation.messages.length === 0) {
      mockConsultantMessages.forEach((msg) => addMessageToConsultant(msg));
    }
  }, []);

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Study Consultant</h1>
        <p className="text-muted-foreground">
          Your personalized study planning assistant. Get guidance on creating effective study schedules and strategies.
        </p>
      </div>

      <ChatInterface
        botType="consultant"
        title="Study Planning & Guidance"
        description="Tell me about your learning goals and I'll help you create an optimized study plan."
      />
    </div>
  );
}
