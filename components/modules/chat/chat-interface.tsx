'use client';

import { useEffect, useRef, useState } from 'react';
import { useChatStore, ChatMessage as ChatMessageType } from '@/lib/stores/chat-store';
import { ChatMessage } from './chat-message';
import { MessageInput } from './message-input';

interface ChatInterfaceProps {
  botType: 'doubt-bot' | 'consultant';
  title: string;
  description: string;
}

const botResponses = {
  'doubt-bot': [
    'Great question! Let me explain that concept more clearly...',
    'I understand your confusion. Here\'s a step-by-step breakdown...',
    'That\'s a common misconception! Here\'s the correct explanation...',
    'Excellent doubt! This is related to a fundamental concept in learning...',
  ],
  'consultant': [
    'I understand your situation. Here\'s a personalized study plan...',
    'Based on what you\'ve shared, I recommend focusing on these areas...',
    'That\'s a great observation! Let me help you structure your approach...',
    'I\'ve created an optimized schedule for your learning goals...',
  ],
};

export function ChatInterface({ botType, title, description }: ChatInterfaceProps) {
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addMessageToDoubtBot, addMessageToConsultant, doubtBotConversation, consultantConversation } = useChatStore();

  const conversation = botType === 'doubt-bot' ? doubtBotConversation : consultantConversation;
  const addMessage = botType === 'doubt-bot' ? addMessageToDoubtBot : addMessageToConsultant;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation.messages]);

  const handleSendMessage = async (text: string) => {
    // Add user message
    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };
    addMessage(userMessage);

    setIsLoading(true);

    // Simulate bot response delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Add bot response
    const responses = botResponses[botType];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const botMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      content: randomResponse,
      timestamp: Date.now(),
    };
    addMessage(botMessage);

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[600px] bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-bold text-foreground mb-1">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {conversation.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <div>
              <p className="text-muted-foreground mb-2">No messages yet</p>
              <p className="text-xs text-muted-foreground">
                Start the conversation by typing a question below
              </p>
            </div>
          </div>
        ) : (
          <>
            {conversation.messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} botType={botType} />
            ))}
            {isLoading && (
              <div className="flex gap-3 mb-4">
                <div className="bg-primary text-primary-foreground rounded-full p-2 flex-shrink-0 h-8 w-8 flex items-center justify-center">
                  <span className="text-xs">Bot</span>
                </div>
                <div className="max-w-xs lg:max-w-md rounded-lg px-4 py-2 bg-muted text-foreground">
                  <p className="text-sm">Thinking...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-border">
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
